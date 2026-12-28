const SAFE_LINKS_HOST_SUFFIX = '.safelinks.protection.outlook.com';
const MAX_NESTED_SAFE_LINKS = 5;
const MAX_MESSAGE_LENGTH = 100_000;
const MAX_MESSAGE_CANDIDATES = 100;
const MAX_MESSAGE_CANDIDATE_LENGTH = 8_192;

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
  /** Stable per-occurrence identity; multiple links may share one source line. */
  occurrenceId?: string
  /** 1-based source column and zero-based UTF-16 code-unit offsets. */
  column?: number
  sourceStart?: number
  sourceEnd?: number
}

export interface SafeLinksMessageExtraction {
  results: SafeLinksBatchResult[]
  error: string | null
}

function sourcePosition(input: string, offset: number): { line: number; column: number } {
  const before = input.slice(0, offset);
  const lineBreaks = before.match(/\r\n|\r|\n/g) ?? [];
  const lastLineBreak = Math.max(before.lastIndexOf('\n'), before.lastIndexOf('\r'));

  return {
    line: lineBreaks.length + 1,
    column: offset - lastLineBreak,
  };
}

function trimMessagePunctuation(value: string): string {
  let candidate = value.replace(/[.,;!]+$/g, '');

  // Remove only unmatched closing delimiters. Balanced URL punctuation stays intact.
  for (const [open, close] of [['(', ')'], ['[', ']'], ['{', '}']]) {
    while (candidate.endsWith(close)) {
      const opens = candidate.split(open).length - 1;
      const closes = candidate.split(close).length - 1;

      if (closes <= opens) {
        break;
      }

      candidate = candidate.slice(0, -1);
    }
  }

  return candidate;
}

/**
 * Extract Outlook Safe Links from pasted message text. Treats HTML as inert text:
 * no DOM parsing/rendering, resource loading, network requests, navigation or telemetry.
 * Offsets are JavaScript UTF-16 code-unit offsets.
 */
export function extractSafeLinksFromMessage(input: string): SafeLinksMessageExtraction {
  if (input.length > MAX_MESSAGE_LENGTH) {
    return {
      results: [],
      error: `Message is too large. Limit: ${MAX_MESSAGE_LENGTH.toLocaleString('en-US')} characters.`,
    };
  }

  const starts = [...input.matchAll(/https?:\\/\\/[a-z0-9.-]+\\.safelinks\\.protection\\.outlook\\.com(?=[:/?#\\s<>\"'&;,.!?)]|$)/gi)];

  if (starts.length > MAX_MESSAGE_CANDIDATES) {
    return {
      results: [],
      error: `Too many Outlook Safe Links found. Limit: ${MAX_MESSAGE_CANDIDATES} links per message.`,
    };
  }

  const results: SafeLinksBatchResult[] = [];

  starts.forEach((match, index) => {
    const sourceStart = match.index ?? 0;
    const nextStart = starts[index + 1]?.index ?? input.length;
    const remainder = input.slice(sourceStart);
    const delimiter = remainder.search(/[\s<>"']/);
    const tokenEnd = delimiter === -1 ? input.length : sourceStart + delimiter;
    const sourceEnd = Math.min(tokenEnd, nextStart);
    const candidate = trimMessagePunctuation(input.slice(sourceStart, sourceEnd));
    const position = sourcePosition(input, sourceStart);
    const common = {
      line: position.line,
      column: position.column,
      sourceStart,
      sourceEnd: sourceStart + candidate.length,
      occurrenceId: `${sourceStart}:${index}`,
      input: candidate,
    };

    if (candidate.length > MAX_MESSAGE_CANDIDATE_LENGTH) {
      results.push({
        ...common,
        input: candidate.slice(0, 160),
        decodedUrl: null,
        error: `Safe Links URL exceeds the ${MAX_MESSAGE_CANDIDATE_LENGTH.toLocaleString('en-US')} character limit.`,
        scheme: null,
        host: null,
        depth: null,
      });
      return;
    }

    try {
      const details = inspectSafeLinksURL(candidate);

      results.push({
        ...common,
        decodedUrl: details.url,
        error: null,
        scheme: details.scheme,
        host: details.host,
        depth: details.depth,
      });
    }
    catch (error) {
      results.push({
        ...common,
        decodedUrl: null,
        error: error instanceof Error ? error.message : String(error),
        scheme: null,
        host: null,
        depth: null,
      });
    }
  });

  return { results, error: null };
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
