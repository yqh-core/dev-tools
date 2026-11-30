const BUILD_SHA_PATTERN = /^[a-f0-9]{40}$/i;

export function injectBuildMarker(html, rawSha) {
  const source = String(html ?? '');
  const sha = typeof rawSha === 'string' ? rawSha.trim() : '';
  if (!BUILD_SHA_PATTERN.test(sha)) return source;

  const marker = '<meta name="digdevbox-build-sha" content="' + sha + '">';
  const existing = /<meta\b(?=[^>]*\bname=["']digdevbox-build-sha["'])[^>]*>/i;
  if (existing.test(source)) return source.replace(existing, marker);

  if (!/<head\b[^>]*>/i.test(source)) {
    throw new Error('Cannot inject the DigDevBox build marker: the HTML document has no <head> element.');
  }
  return source.replace(/<head\b[^>]*>/i, opening => opening + '\n      ' + marker);
}

export function readBuildSha(html) {
  const match = String(html ?? '').match(
    /<meta\b(?=[^>]*\bname=["']digdevbox-build-sha["'])(?=[^>]*\bcontent=["']([a-f0-9]{40})["'])[^>]*>/i,
  );
  return match?.[1] ?? '';
}

export function readHomeHeroTitle(html) {
  const match = String(html ?? '').match(
    /<h1\b(?=[^>]*class=["'][^"']*\bhome-hero-title\b[^"']*["'])[^>]*>([\s\S]*?)<\/h1>/i,
  );
  if (!match) return '';
  return match[1]
    .replace(/<!--[\s\S]*?-->/g, ' ')
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;|&#160;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;|&apos;/gi, "'")
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/\s+/g, ' ')
    .trim();
}
