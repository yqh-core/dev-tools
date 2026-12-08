function readAttribute(tag, name) {
  const match = tag.match(new RegExp("(?:^|\\s)" + name + "\\s*=\\s*([\"'])(.*?)\\1", "i"));
  return match?.[2] ?? null;
}

function routeFromFile(file) {
  const normalized = String(file ?? '').replace(/\\/g, '/');
  if (normalized === 'index.html') return '/';
  if (normalized.endsWith('/index.html')) return '/' + normalized.slice(0, -'index.html'.length);
  return '/' + normalized;
}

function decodeHtmlEntities(value) {
  return String(value ?? '').replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos|nbsp);/gi, (entity, token) => {
    const lower = token.toLowerCase();
    if (lower === 'amp') return '&';
    if (lower === 'lt') return '<';
    if (lower === 'gt') return '>';
    if (lower === 'quot') return '"';
    if (lower === 'apos') return "'";
    if (lower === 'nbsp') return ' ';
    const codePoint = lower.startsWith('#x') ? Number.parseInt(lower.slice(2), 16) : Number.parseInt(lower.slice(1), 10);
    if (!Number.isInteger(codePoint) || codePoint < 0 || codePoint > 0x10ffff) return entity;
    try { return String.fromCodePoint(codePoint); } catch { return entity; }
  });
}

function markdownText(value) {
  const tick = String.fromCharCode(96);
  const inlineCode = new RegExp(tick + '{1,3}([^' + tick + ']*?)' + tick + '{1,3}', 'g');
  return String(value ?? '')
    .replace(/!\[([\s\S]*?)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
    .replace(/<https?:\/\/[^>]+>/g, '')
    .replace(inlineCode, '$1')
    .replace(/\*\*([^*]+)\*\*/g, '$1')
    .replace(/__([^_]+)__/g, '$1')
    .replace(/~~([^~]+)~~/g, '$1')
    .replace(/(^|\s)[*_]([^*_]+)[*_](?=\s|$)/g, '$1$2')
    .replace(/\\([\\*_{}\[\]()#+\-.!])/g, '$1');
}

function normalizeVisibleText(value, markdown = false) {
  const source = markdown ? markdownText(value) : value;
  // JSON-LD strings are source text, not HTML: preserve literal entity spellings
  // such as "&amp;" while the rendered HTML side is decoded exactly once.
  return String(source ?? '').normalize('NFC').replace(/[\s\u00a0\u200b]+/g, '').trim();
}
function visibleHtmlText(html) {
  const withoutNonContent = String(html ?? '')
    .replace(/<!--[\s\S]*?-->/g, '')
    .replace(/<head\b[^>]*>[\s\S]*?<\/head\s*>/gi, ' ')
    .replace(/<(script|style|noscript|template)\b[^>]*>[\s\S]*?<\/\1\s*>/gi, ' ');
  const text = withoutNonContent.replace(/<[^>]*>/g, ' ');
  return normalizeVisibleText(decodeHtmlEntities(text));
}
function extractCanonical(html, route, origin, failures, label) {
  const tags = [...html.matchAll(/<link\b[^>]*>/gi)]
    .map(match => match[0])
    .filter(tag => (readAttribute(tag, 'rel') ?? '').toLowerCase().split(/\s+/).includes('canonical'));
  if (tags.length !== 1) {
    failures.push(label + ' must contain exactly one canonical link (found ' + tags.length + ')');
    return null;
  }
  const href = readAttribute(tags[0], 'href');
  if (!href) {
    failures.push(label + ' canonical link is missing href');
    return null;
  }
  let canonical;
  try { canonical = new URL(href); } catch {
    failures.push(label + ' canonical URL is not absolute: ' + href);
    return null;
  }
  if (canonical.origin !== origin || canonical.pathname !== route || canonical.search || canonical.hash || canonical.href !== href) {
    failures.push(label + ' canonical URL does not resolve to its generated route: ' + href);
    return null;
  }
  return href;
}

function isSchemaContext(context) {
  return context === 'https://schema.org' || context === 'https://schema.org/';
}

function parseJsonLd(html, label, failures) {
  const scripts = [...String(html ?? '').matchAll(/<script\b[^>]*>/gi)];
  const documents = [];
  let scriptIndex = 0;
  for (const match of scripts) {
    const type = readAttribute(match[0], 'type')?.split(';')[0].trim().toLowerCase();
    if (type !== 'application/ld+json') continue;
    scriptIndex += 1;
    const scriptLabel = label + ' JSON-LD script #' + scriptIndex;
    const contentStart = match.index + match[0].length;
    const closing = String(html).slice(contentStart).match(/^[\s\S]*?<\/script\s*>/i);
    if (!closing) {
      failures.push(scriptLabel + ' is not closed');
      continue;
    }
    const raw = closing[0].replace(/<\/script\s*>$/i, '').trim();
    if (!raw) {
      failures.push(scriptLabel + ' is empty');
      continue;
    }
    let parsed;
    try { parsed = JSON.parse(raw); } catch (error) {
      failures.push(scriptLabel + ' is invalid JSON: ' + error.message);
      continue;
    }
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) {
      failures.push(scriptLabel + ' must be a JSON object');
      continue;
    }
    if (!isSchemaContext(parsed['@context'])) {
      failures.push(scriptLabel + ' has an invalid Schema.org @context');
      continue;
    }

    // JSON-LD may use a top-level @graph container. Its nodes inherit the
    // script-level @context and must be validated as individual entities.
    const nodes = Object.prototype.hasOwnProperty.call(parsed, '@graph') ? parsed['@graph'] : [parsed];
    if (!Array.isArray(nodes) || nodes.length === 0) {
      failures.push(scriptLabel + ' @graph must be a non-empty array when present');
      continue;
    }
    for (const [nodeIndex, node] of nodes.entries()) {
      const nodeLabel = nodes.length > 1 ? scriptLabel + ' graph node #' + (nodeIndex + 1) : scriptLabel;
      if (!node || typeof node !== 'object' || Array.isArray(node)) {
        failures.push(nodeLabel + ' must be a JSON object');
        continue;
      }
      if (!isSchemaContext(node['@context'] ?? parsed['@context'])) {
        failures.push(nodeLabel + ' has an invalid inherited Schema.org @context');
        continue;
      }
      if (typeof node['@type'] !== 'string' || !node['@type'].trim()) {
        failures.push(nodeLabel + ' has no single @type');
        continue;
      }
      documents.push({ ...node, '@context': node['@context'] ?? parsed['@context'] });
    }
  }
  return documents;
}
function validateBreadcrumbs(document, expectedItems, canonical, label, failures) {
  const items = document?.itemListElement;
  if (!Array.isArray(items) || items.length !== expectedItems.length) {
    failures.push(label + ' BreadcrumbList must contain exactly ' + expectedItems.length + ' ListItem entries');
    return;
  }
  for (let index = 0; index < expectedItems.length; index += 1) {
    const item = items[index];
    if (!item || item['@type'] !== 'ListItem' || item.position !== index + 1
      || typeof item.name !== 'string' || !item.name.trim()) {
      failures.push(label + ' BreadcrumbList item ' + (index + 1) + ' has an invalid type, position or name');
      continue;
    }
    if (item.item !== expectedItems[index]) {
      failures.push(label + ' BreadcrumbList item ' + (index + 1) + ' must reference ' + expectedItems[index]);
    }
  }
  if (items.length > 0 && items[items.length - 1]?.item !== canonical) {
    failures.push(label + ' BreadcrumbList final item must reference the page canonical');
  }
}

function validateFaqPage(document, visibleText, label, failures, markdownAnswers = false) {
  const questions = document?.mainEntity;
  if (!Array.isArray(questions) || questions.length === 0) {
    failures.push(label + ' FAQPage mainEntity must be a non-empty array');
    return;
  }
  for (let index = 0; index < questions.length; index += 1) {
    const question = questions[index];
    const prefix = label + ' FAQ question #' + (index + 1);
    if (!question || question['@type'] !== 'Question' || typeof question.name !== 'string' || !question.name.trim()) {
      failures.push(prefix + ' has an invalid Question shape');
      continue;
    }
    const answer = question.acceptedAnswer;
    if (!answer || answer['@type'] !== 'Answer' || typeof answer.text !== 'string' || !answer.text.trim()) {
      failures.push(prefix + ' has an invalid acceptedAnswer shape');
      continue;
    }
    if (!visibleText.includes(normalizeVisibleText(question.name))) failures.push(prefix + ' is not present in rendered page text');
    if (!visibleText.includes(normalizeVisibleText(answer.text, markdownAnswers))) failures.push(prefix + ' answer is not present in rendered page text');
  }
}

function validateSiteEntities(byType, origin, label, failures) {
  const website = byType.get('WebSite');
  const organization = byType.get('Organization');
  if (!website) {
    failures.push(label + ' must include the shared WebSite entity from the site-level @graph');
  } else if (website['@id'] !== origin + '/#website' || website.url !== origin + '/'
    || website.name !== 'DigDevBox' || typeof website.description !== 'string' || !website.description.trim()) {
    failures.push(label + ' shared WebSite entity has invalid identity or homepage references');
  }
  if (!organization) {
    failures.push(label + ' must include the shared Organization entity from the site-level @graph');
  } else if (organization['@id'] !== origin + '/#organization' || organization.url !== origin + '/'
    || organization.name !== 'DigDevBox' || organization.logo?.['@type'] !== 'ImageObject'
    || typeof organization.logo?.url !== 'string' || !organization.logo.url.startsWith(origin + '/')) {
    failures.push(label + ' shared Organization entity has invalid identity, homepage or logo references');
  }
}

function validateSoftwareApplication(document, canonical, label, failures) {
  if (typeof document.name !== 'string' || !document.name.trim()) failures.push(label + ' SoftwareApplication is missing name');
  if (typeof document.description !== 'string' || !document.description.trim()) failures.push(label + ' SoftwareApplication is missing description');
  if (document.url !== canonical) failures.push(label + ' SoftwareApplication.url must match the page canonical');
  if (document.applicationCategory !== 'DeveloperApplication' || document.operatingSystem !== 'Any'
    || typeof document.browserRequirements !== 'string' || !document.browserRequirements.trim()) {
    failures.push(label + ' SoftwareApplication has an incomplete current application descriptor');
  }
  const offer = document.offers;
  if (!offer || offer['@type'] !== 'Offer' || String(offer.price) !== '0' || offer.priceCurrency !== 'USD') {
    failures.push(label + ' SoftwareApplication offers must describe the current free USD offer');
  }
}

function validateArticle(document, canonical, toolUrl, label, failures) {
  if (typeof document.headline !== 'string' || !document.headline.trim()) failures.push(label + ' Article is missing headline');
  if (typeof document.description !== 'string' || !document.description.trim()) failures.push(label + ' Article is missing description');
  if (typeof document.inLanguage !== 'string' || !document.inLanguage.trim()) failures.push(label + ' Article is missing inLanguage');
  if (document.url !== canonical || document.mainEntityOfPage?.['@id'] !== canonical) {
    failures.push(label + ' Article URL and mainEntityOfPage.@id must match the page canonical');
  }
  if (document.about?.['@type'] !== 'SoftwareApplication' || document.about.url !== toolUrl
    || typeof document.about.name !== 'string' || !document.about.name.trim()) {
    failures.push(label + ' Article.about must reference its real parent tool page');
  }
}

/**
 * Validate the currently emitted JSON-LD against generated route HTML.
 * This is deliberately a narrow integrity check, not a general Schema.org validator.
 *
 * @param {{file: string, html: string}[]} pages
 * @param {string[]} sitemapUrls
 * @param {string} origin
 * @returns {{checked: number, failures: string[]}}
 */
export function inspectStructuredDataOutput(pages, sitemapUrls, origin) {
  const failures = [];
  let canonicalOrigin;
  try { canonicalOrigin = new URL(origin).origin; } catch {
    return { checked: 0, failures: ['SITE_ORIGIN is not a valid absolute URL'] };
  }
  if (!Array.isArray(pages) || pages.length === 0) {
    return { checked: 0, failures: ['no generated HTML pages were supplied for structured-data validation'] };
  }

  const sitemapPaths = new Set();
  for (const rawUrl of sitemapUrls ?? []) {
    try {
      const url = new URL(rawUrl);
      if (url.origin === canonicalOrigin) sitemapPaths.add(url.pathname);
    } catch {
      // Sitemap URL validation has its own fail-closed gate.
    }
  }

  let checked = 0;
  for (const page of pages) {
    const file = String(page?.file ?? '');
    const html = String(page?.html ?? '');
    if (!file || !html) {
      failures.push('generated HTML page is missing its file path or content');
      continue;
    }
    checked += 1;
    const route = routeFromFile(file);
    const label = route + ' (' + file + ')';
    const documents = parseJsonLd(html, label, failures);
    const types = documents.map(document => document['@type']);
    const duplicates = types.filter((type, index) => types.indexOf(type) !== index);
    for (const type of new Set(duplicates)) failures.push(label + ' contains duplicate JSON-LD @type ' + type);

    const globalTypes = new Set(['WebSite', 'Organization']);
    const pageTypes = types.filter(type => !globalTypes.has(type));
    const allowedTypes = new Set([...globalTypes, 'SoftwareApplication', 'BreadcrumbList', 'Article', 'FAQPage']);
    for (const type of types) {
      if (!allowedTypes.has(type)) failures.push(label + ' emits an unsupported current-page schema type: ' + type);
    }
    const byType = new Map(documents.map(document => [document['@type'], document]));
    const visibleText = visibleHtmlText(html);
    const isGuide = route.startsWith('/guides/');
    const isTool = /class=["'][^"']*\bdd-tool-seo\b[^"']*["']/i.test(html);
    const isSiteFaq = route === '/faq/';

    // Cloudflare Pages serves public/404.html as a standalone noindex fallback,
    // not as one of build-seo.mjs's generated site routes. It has no shared graph
    // by design and must remain free of page-level structured data.
    if (route === '/404.html') {
      if (!/<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
        failures.push(label + ' fallback page must retain its noindex robots directive');
      }
      if (documents.length > 0) {
        failures.push(label + ' noindex 404 fallback must not emit JSON-LD');
      }
      continue;
    }

    validateSiteEntities(byType, canonicalOrigin, label, failures);

    if (!isGuide && !isTool && !isSiteFaq) {
      if (pageTypes.length > 0) failures.push(label + ' must not emit page-level JSON-LD for a static page or app shell');
      if (sitemapPaths.has(route) && /<meta\b[^>]*name=["']robots["'][^>]*content=["'][^"']*noindex/i.test(html)) {
        failures.push(label + ' is listed in the sitemap while its robots metadata declares noindex');
      }
      continue;
    }

    const canonical = extractCanonical(html, route, canonicalOrigin, failures, label);
    if (isGuide) {
      if (!byType.has('Article') || !byType.has('BreadcrumbList')) failures.push(label + ' guide pages require Article and BreadcrumbList JSON-LD');
      if (byType.has('SoftwareApplication')) failures.push(label + ' guide pages must not emit SoftwareApplication JSON-LD');
      if (pageTypes.length !== (byType.has('FAQPage') ? 3 : 2)) failures.push(label + ' guide page contains an unexpected page-level JSON-LD type combination');
      if (canonical) {
        const toolPath = route.replace(/^\/guides/, '').replace(/\/$/, '') + '/';
        const toolUrl = canonicalOrigin + toolPath;
        if (byType.has('Article')) validateArticle(byType.get('Article'), canonical, toolUrl, label, failures);
        if (byType.has('BreadcrumbList')) validateBreadcrumbs(byType.get('BreadcrumbList'), [canonicalOrigin + '/', toolUrl, canonical], canonical, label, failures);
      }
    } else if (isTool) {
      if (!byType.has('SoftwareApplication') || !byType.has('BreadcrumbList')) failures.push(label + ' tool pages require SoftwareApplication and BreadcrumbList JSON-LD');
      if (byType.has('Article')) failures.push(label + ' tool pages must not emit Article JSON-LD');
      if (pageTypes.length !== (byType.has('FAQPage') ? 3 : 2)) failures.push(label + ' tool page contains an unexpected page-level JSON-LD type combination');
      if (canonical) {
        if (byType.has('SoftwareApplication')) validateSoftwareApplication(byType.get('SoftwareApplication'), canonical, label, failures);
        if (byType.has('BreadcrumbList')) validateBreadcrumbs(byType.get('BreadcrumbList'), [canonicalOrigin + '/', canonical], canonical, label, failures);
      }
    } else {
      if (!byType.has('FAQPage') || pageTypes.length !== 1) failures.push(label + ' site FAQ page must emit exactly one FAQPage in addition to shared site entities');
    }

    if (byType.has('FAQPage')) validateFaqPage(byType.get('FAQPage'), visibleText, label, failures, isSiteFaq);
  }

  return { checked, failures };
}
