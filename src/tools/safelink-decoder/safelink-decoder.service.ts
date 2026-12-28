const SAFE_LINKS_HOST_SUFFIX = '.safelinks.protection.outlook.com';
const MAX_NESTED_SAFE_LINKS = 5;

function getSafeLinksDestination(value: string): string | null {
  let wrapper: URL;

  try {
    wrapper = new URL(value.trim().replace(/&amp;/g, '&'));
  }
  catch {
    return null;
  }

  const hostname = wrapper.hostname.toLowerCase();
  const isOutlookSafeLinksHost = hostname.length > SAFE_LINKS_HOST_SUFFIX.length
    && hostname.endsWith(SAFE_LINKS_HOST_SUFFIX);

  if (!isOutlookSafeLinksHost) {
    return null;
  }

  if (wrapper.protocol !== 'https:') {
    throw new Error('Invalid SafeLinks URL provided');
  }

  const destination = wrapper.searchParams.get('url');

  if (!destination) {
    throw new Error('SafeLinks URL is missing its destination URL');
  }

  return destination;
}

export interface SafeLinksTargetDetails {
  url: string
  scheme: 'http' | 'https'
  host: string
  depth: number
}

export function inspectSafeLinksURL(safeLinksUrl: string): SafeLinksTargetDetails {
  let destination = getSafeLinksDestination(safeLinksUrl);

  if (!destination) {
    throw new Error('Invalid SafeLinks URL provided');
  }

  let depth = 1;

  while (depth < MAX_NESTED_SAFE_LINKS) {
    const nestedDestination = getSafeLinksDestination(destination);

    if (!nestedDestination) {
      break;
    }

    destination = nestedDestination;
    depth += 1;
  }

  if (getSafeLinksDestination(destination)) {
    throw new Error(`SafeLinks nesting exceeds the maximum of ${MAX_NESTED_SAFE_LINKS} layers`);
  }

  let parsedDestination: URL;

  try {
    parsedDestination = new URL(destination);
  }
  catch {
    throw new Error('SafeLinks destination is not a valid absolute URL');
  }

  if (!['http:', 'https:'].includes(parsedDestination.protocol)) {
    throw new Error('SafeLinks destination must use HTTP or HTTPS');
  }

  return {
    url: destination,
    scheme: parsedDestination.protocol.slice(0, -1) as 'http' | 'https',
    host: parsedDestination.host,
    depth,
  };
}

export function decodeSafeLinksURL(safeLinksUrl: string): string {
  return inspectSafeLinksURL(safeLinksUrl).url;
}

export interface SafeLinksBatchResult {
  line: number
  input: string
  decodedUrl: string | null
  error: string | null
  scheme: 'http' | 'https' | null
  host: string | null
  depth: number | null
}

/**
 * Decode one Safe Links wrapper per non-empty line.
 * Blank lines are ignored, source line numbers are preserved, and one invalid
 * wrapper never prevents other rows from being decoded. Result metadata describes
 * the decoded URL only; it is not a destination reputation or safety assessment.
 */
export function decodeSafeLinksBatch(input: string): SafeLinksBatchResult[] {
  return input
    .split(/\r?\n/)
    .map((value, index) => ({ line: index + 1, input: value.trim() }))
    .filter(row => row.input.length > 0)
    .map(({ line, input: value }) => {
      try {
        const result = inspectSafeLinksURL(value);

        return {
          line,
          input: value,
          decodedUrl: result.url,
          error: null,
          scheme: result.scheme,
          host: result.host,
          depth: result.depth,
        };
      }
      catch (error) {
        return {
          line,
          input: value,
          decodedUrl: null,
          error: error instanceof Error ? error.message : String(error),
          scheme: null,
          host: null,
          depth: null,
        };
      }
    });
}

export interface SafeLinksMessageResult extends SafeLinksBatchResult {
  occurrence: number
  column: number
  offset: number
}

const MAX_MESSAGE_TEXT_LENGTH = 1_000_000;
const MAX_MESSAGE_LINKS = 200;
const MAX_MESSAGE_URL_LENGTH = 8_192;

function isOutlookSafeLinksCandidate(value: string): boolean {
  try {
    const parsed = new URL(value.replace(/&amp;/g, '&'));
    const hostname = parsed.hostname.toLowerCase();

    return hostname.length > SAFE_LINKS_HOST_SUFFIX.length
      && hostname.endsWith(SAFE_LINKS_HOST_SUFFIX);
  }
  catch {
    return false;
  }
}

function trimMessageURL(value: string): string {
  let candidate = value.replace(/[.,;!?]+$/, '');

  for (const [opening, closing] of [['(', ')'], ['[', ']'], ['{', '}']]) {
    while (candidate.endsWith(closing)) {
      const openCount = candidate.split(opening).length - 1;
      const closeCount = candidate.split(closing).length - 1;

      if (closeCount <= openCount) {
        break;
      }

      candidate = candidate.slice(0, -1);
    }
  }

  return candidate;
}

/**
 * Extract and decode Outlook Safe Links from pasted message text.
 * Input is treated as inert text: this function never parses or renders HTML,
 * performs network requests, follows redirects, or navigates to any URL.
 * Duplicate occurrences are preserved with their original source positions.
 */
export function extractSafeLinksFromMessage(input: string): SafeLinksMessageResult[] {
  if (input.length > MAX_MESSAGE_TEXT_LENGTH) {
    return [{
      line: 1,
      column: 1,
      offset: 0,
      occurrence: 1,
      input: '',
      decodedUrl: null,
      error: `Message text exceeds the maximum size of ${MAX_MESSAGE_TEXT_LENGTH.toLocaleString()} characters`,
      scheme: null,
      host: null,
      depth: null,
    }];
  }

  const matches: Array<{ input: string; offset: number }> = [];
  const urlPattern = /https:\/\/[^\s<>"']+/gi;

  while (true) {
    const match = urlPattern.exec(input);

    if (!match) {
      break;
    }

    const candidate = trimMessageURL(match[0]);

    if (!candidate || !isOutlookSafeLinksCandidate(candidate)) {
      continue;
    }

    matches.push({ input: candidate, offset: match.index });

    if (matches.length > MAX_MESSAGE_LINKS) {
      return [{
        line: 1,
        column: 1,
        offset: 0,
        occurrence: 1,
        input: '',
        decodedUrl: null,
        error: `Message contains more than the maximum of ${MAX_MESSAGE_LINKS} Outlook Safe Links URLs`,
        scheme: null,
        host: null,
        depth: null,
      }];
    }
  }

  return matches.map(({ input: value, offset }, index) => {
    const before = input.slice(0, offset);
    const line = (before.match(/\r\n|\r|\n/g) || []).length + 1;
    const lastLineBreak = Math.max(before.lastIndexOf('\n'), before.lastIndexOf('\r'));
    const column = offset - lastLineBreak;

    if (value.length > MAX_MESSAGE_URL_LENGTH) {
      return {
        line,
        column,
        offset,
        occurrence: index + 1,
        input: value,
        decodedUrl: null,
        error: `Safe Links URL exceeds the maximum length of ${MAX_MESSAGE_URL_LENGTH.toLocaleString()} characters`,
        scheme: null,
        host: null,
        depth: null,
      };
    }

    try {
      const result = inspectSafeLinksURL(value);

      return {
        line,
        column,
        offset,
        occurrence: index + 1,
        input: value,
        decodedUrl: result.url,
        error: null,
        scheme: result.scheme,
        host: result.host,
        depth: result.depth,
      };
    }
    catch (error) {
      return {
        line,
        column,
        offset,
        occurrence: index + 1,
        input: value,
        decodedUrl: null,
        error: error instanceof Error ? error.message : String(error),
        scheme: null,
        host: null,
        depth: null,
      };
    }
  });
}
