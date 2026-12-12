import { readFileSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { inspectStructuredDataOutput } from './structured-data-output.mjs';

const origin = 'https://www.example.com';
const schema = (type, fields = {}) => ({ '@context': 'https://schema.org', '@type': type, ...fields });
const jsonLd = document => '<script type="application/ld+json">' + JSON.stringify(document) + '</script>';
const siteGraph = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': origin + '/#website',
      url: origin + '/',
      name: 'DigDevBox',
      description: 'Practical online tools for developers.',
      inLanguage: 'en',
    },
    {
      '@type': 'Organization',
      '@id': origin + '/#organization',
      name: 'DigDevBox',
      url: origin + '/',
      logo: { '@type': 'ImageObject', url: origin + '/og-image.jpg' },
    },
  ],
};
const canonical = route => '<link rel="canonical" href="' + origin + route + '">';

function toolDocuments(route = '/text-statistics/') {
  return [
    schema('SoftwareApplication', {
      name: 'Text Statistics',
      url: origin + route,
      description: 'Count characters, words and lines in text.',
      applicationCategory: 'DeveloperApplication',
      operatingSystem: 'Any',
      browserRequirements: 'Requires JavaScript',
      offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    }),
    schema('BreadcrumbList', {
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Text Statistics', item: origin + route },
      ],
    }),
  ];
}

function guideDocuments(route = '/guides/text-statistics/', toolRoute = '/text-statistics/') {
  return [
    schema('Article', {
      headline: 'Text Statistics — User Guide',
      description: 'Learn how to inspect text metrics.',
      inLanguage: 'en',
      about: { '@type': 'SoftwareApplication', name: 'Text Statistics', url: origin + toolRoute },
      url: origin + route,
      mainEntityOfPage: { '@type': 'WebPage', '@id': origin + route },
    }),
    schema('BreadcrumbList', {
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Home', item: origin + '/' },
        { '@type': 'ListItem', position: 2, name: 'Text Statistics', item: origin + toolRoute },
        { '@type': 'ListItem', position: 3, name: 'User Guide', item: origin + route },
      ],
    }),
  ];
}

function faqDocument(question, answer) {
  return schema('FAQPage', {
    mainEntity: [{
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    }],
  });
}

function page(file, route, body, documents = [], extras = '') {
  return {
    file,
    html: '<html><head>' + canonical(route) + extras + '</head><body>' + body
      + jsonLd(siteGraph) + documents.map(jsonLd).join('') + '</body></html>',
  };
}

function inspect(pages) {
  return inspectStructuredDataOutput(
    pages,
    [origin + '/', origin + '/text-statistics/', origin + '/faq/'],
    origin,
  );
}

describe('inspectStructuredDataOutput', () => {
  it('accepts a tool page with its current SoftwareApplication and two-level breadcrumb', () => {
    const result = inspect([
      page('text-statistics/index.html', '/text-statistics/', '<article class="dd-tool-seo"><h1>Text Statistics</h1></article>', toolDocuments()),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('accepts a tool FAQ only when its question and answer are present in the rendered text', () => {
    const question = 'Does it count Unicode characters?';
    const answer = 'Yes. It reports grapheme clusters, code points and UTF-8 bytes.';
    const result = inspect([
      page(
        'text-statistics/index.html',
        '/text-statistics/',
        '<article class="dd-tool-seo"><h1>Text Statistics</h1><details><summary>' + question + '</summary><p>' + answer + '</p></details></article>',
        [...toolDocuments(), faqDocument(question, answer)],
      ),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('accepts a guide Article with its real parent tool and three-level breadcrumb', () => {
    const result = inspect([
      page(
        'guides/text-statistics/index.html',
        '/guides/text-statistics/',
        '<article><h1>Text Statistics — User Guide</h1><nav><a>Home</a><a>Text Statistics</a></nav></article>',
        guideDocuments(),
      ),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('accepts a guide FAQ when the full question and answer remain in the article HTML', () => {
    const question = 'When should I use a byte limit?';
    const answer = 'Use a byte limit when an external service enforces a payload size.';
    const docs = [...guideDocuments(), faqDocument(question, answer)];
    const result = inspect([
      page(
        'guides/text-statistics/index.html',
        '/guides/text-statistics/',
        '<article><h1>Text Statistics — User Guide</h1><section><dt>' + question + '</dt><dd>' + answer + '</dd></section></article>',
        docs,
      ),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('preserves literal HTML entity and markup examples in plain-text guide FAQs', () => {
    const question = 'What is the difference between named and numeric entities?';
    const answer = 'Named ones (&amp;, &lt;) are readable; numeric ones (&#38;, &#x26;) work for every character. Literal tags such as <strong> stay text here.';
    const escapeText = value => String(value).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;').replace(/'/g, '&#39;');
    const body = '<article><h1>HTML Entities Guide</h1><dl><dt>' + escapeText(question) + '</dt><dd>' + escapeText(answer) + '</dd></dl></article>';
    const result = inspect([
      page(
        'guides/html-entities/index.html',
        '/guides/html-entities/',
        body,
        [...guideDocuments('/guides/html-entities/', '/html-entities/'), faqDocument(question, answer)],
      ),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('accepts the site FAQ when Markdown links resolve to the visible link label', () => {
    const question = 'Where is the privacy policy?';
    const answer = 'Read the [privacy policy](/privacy/) for the full details.';
    const body = '<section><h2>' + question + '</h2><p>Read the <a href="/privacy/">privacy policy</a> for the full details.</p></section>';
    const result = inspect([
      page('faq/index.html', '/faq/', body, [faqDocument(question, answer)]),
    ]);
    expect(result).toEqual({ checked: 1, failures: [] });
  });

  it('rejects malformed or empty JSON-LD payloads', () => {
    const malformed = {
      file: 'text-statistics/index.html',
      html: '<html><head>' + canonical('/text-statistics/') + '</head><body><article class="dd-tool-seo"></article><script type="application/ld+json">{bad json}</script></body></html>',
    };
    const empty = {
      file: 'text-statistics/index.html',
      html: '<html><head>' + canonical('/text-statistics/') + '</head><body><article class="dd-tool-seo"></article><script type="application/ld+json"> </script></body></html>',
    };
    const malformedResult = inspect([malformed]);
    const emptyResult = inspect([empty]);
    expect(malformedResult.failures.join('\n')).toContain('invalid JSON');
    expect(emptyResult.failures.join('\n')).toContain('is empty');
  });

  it('rejects invalid context and duplicate page-level schema types', () => {
    const docs = toolDocuments();
    docs[0]['@context'] = 'https://example.org/schema';
    docs.push(docs[1]);
    const result = inspect([
      page('text-statistics/index.html', '/text-statistics/', '<article class="dd-tool-seo"></article>', docs),
    ]);
    expect(result.failures.join('\n')).toContain('invalid Schema.org @context');
    expect(result.failures.join('\n')).toContain('duplicate JSON-LD @type BreadcrumbList');
  });

  it('rejects missing required types and broken canonical or breadcrumb references', () => {
    const missing = inspect([
      page('text-statistics/index.html', '/text-statistics/', '<article class="dd-tool-seo"></article>', [toolDocuments()[1]]),
    ]);
    const documents = toolDocuments();
    documents[0].url = origin + '/wrong/';
    documents[1].itemListElement[1].item = origin + '/wrong/';
    const broken = inspect([
      page('text-statistics/index.html', '/text-statistics/', '<article class="dd-tool-seo"></article>', documents),
    ]);
    expect(missing.failures.join('\n')).toContain('require SoftwareApplication and BreadcrumbList');
    expect(broken.failures.join('\n')).toContain('SoftwareApplication.url must match');
    expect(broken.failures.join('\n')).toContain('BreadcrumbList item 2 must reference');
  });

  it('rejects a guide with a wrong parent-tool breadcrumb or Article URL', () => {
    const docs = guideDocuments();
    docs[0].mainEntityOfPage['@id'] = origin + '/wrong/';
    docs[1].itemListElement[1].item = origin + '/other-tool/';
    const result = inspect([
      page('guides/text-statistics/index.html', '/guides/text-statistics/', '<article><h1>Text Statistics guide</h1></article>', docs),
    ]);
    expect(result.failures.join('\n')).toContain('Article URL and mainEntityOfPage.@id');
    expect(result.failures.join('\n')).toContain('BreadcrumbList item 2 must reference');
  });

  it('does not treat FAQ text in document metadata as visible body content', () => {
    const question = 'Is the FAQ answer displayed?';
    const answer = 'This sentence belongs in the visible FAQ body.';
    const html = '<html><head>' + canonical('/faq/') + '<title>' + question + answer + '</title></head><body><p>Other body content.</p></body></html>';
    const result = inspect([{ file: 'faq/index.html', html: html.replace('</body>', jsonLd(faqDocument(question, answer)) + '</body>') }]);
    expect(result.failures.join('\n')).toContain('is not present in rendered page text');
    expect(result.failures.join('\n')).toContain('answer is not present in rendered page text');
  });

  it('rejects FAQ entries with malformed answer shape or text absent from the page', () => {
    const invalidShape = faqDocument('Visible question?', 'Visible answer.');
    invalidShape.mainEntity[0].acceptedAnswer = { '@type': 'Question', text: 'Visible answer.' };
    const resultShape = inspect([
      page('faq/index.html', '/faq/', '<h2>Visible question?</h2><p>Visible answer.</p>', [invalidShape]),
    ]);
    const resultInvisible = inspect([
      page('faq/index.html', '/faq/', '<h2>Different question</h2><p>Different answer</p>', [faqDocument('Hidden question?', 'Hidden answer.')]),
    ]);
    expect(resultShape.failures.join('\n')).toContain('invalid acceptedAnswer shape');
    expect(resultInvisible.failures.join('\n')).toContain('is not present in rendered page text');
    expect(resultInvisible.failures.join('\n')).toContain('answer is not present in rendered page text');
  });

  it('rejects indexable-page schema on a noindex app shell and accepts schema-free static pages', () => {
    const noindexShell = {
      file: 'api-studio/index.html',
      html: '<html><head><meta name="robots" content="noindex,follow"></head><body><div id="app"></div>' + jsonLd(siteGraph) + jsonLd(schema('FAQPage', { mainEntity: [] })) + '</body></html>',
    };
    const staticPage = {
      file: 'about/index.html',
      html: '<html><head>' + canonical('/about/') + '</head><body><h1>About</h1>' + jsonLd(siteGraph) + '</body></html>',
    };
    const result = inspect([noindexShell, staticPage]);
    expect(result.failures.join('\n')).toContain('must not emit page-level JSON-LD for a static page or app shell');
    expect(result.failures).toHaveLength(1);
    expect(result.checked).toBe(2);
  });

  it('accepts the existing shared WebSite and Organization @graph on static and noindex pages', () => {
    const staticPage = {
      file: 'about/index.html',
      html: '<html><head>' + canonical('/about/') + '</head><body><h1>About</h1>' + jsonLd(siteGraph) + '</body></html>',
    };
    const appShell = {
      file: 'api-studio/index.html',
      html: '<html><head><meta name="robots" content="noindex,follow"></head><body><div id="app"></div>' + jsonLd(siteGraph) + '</body></html>',
    };
    expect(inspectStructuredDataOutput([staticPage, appShell], [], origin)).toEqual({ checked: 2, failures: [] });
  });

  it('accepts the standalone noindex 404 fallback without the shared site graph', () => {
    const fallback = {
      file: '404.html',
      html: '<html><head><meta name="robots" content="noindex"><title>404 - Page not found</title></head><body><h1>Page not found</h1></body></html>',
    };
    expect(inspectStructuredDataOutput([fallback], [], origin)).toEqual({ checked: 1, failures: [] });
  });

  it('rejects JSON-LD added to the standalone noindex 404 fallback', () => {
    const fallback = {
      file: '404.html',
      html: '<html><head><meta name="robots" content="noindex"></head><body><h1>Page not found</h1>' + jsonLd(siteGraph) + '</body></html>',
    };
    expect(inspectStructuredDataOutput([fallback], [], origin).failures).toEqual([
      '/404.html (404.html) noindex 404 fallback must not emit JSON-LD',
    ]);
  });

  it('ignores commented and noscript-only canonical, robots, tool-marker and JSON-LD examples', () => {
    const valid = page(
      'text-statistics/index.html',
      '/text-statistics/',
      '<article class="dd-tool-seo"><h1>Text Statistics</h1></article>'
        + '<!-- <link rel="canonical" href="' + origin + '/wrong/">'
        + '<meta name="robots" content="noindex">'
        + '<article class="dd-tool-seo"></article>'
        + '<script type="application/ld+json">{not valid JSON}</script> -->'
        + '<noscript>'
        + '<link rel="canonical" href="' + origin + '/wrong-noscript/">'
        + '<meta name="robots" content="noindex">'
        + '<article class="dd-tool-seo"></article>'
        + '<script type="application/ld+json">{not valid JSON}</script>'
        + '</noscript>',
      toolDocuments(),
    );
    expect(inspect([valid])).toEqual({ checked: 1, failures: [] });
  });

  it('does not classify a static page as a tool from a commented-out tool marker', () => {
    const documents = toolDocuments('/about/');
    const html = page(
      'about/index.html',
      '/about/',
      '<h1>About DigDevBox</h1><!-- <article class="dd-tool-seo"></article> -->',
      documents,
    );
    const result = inspect([html]);
    expect(result.failures.join('\\n')).toContain('must not emit page-level JSON-LD for a static page or app shell');
  });

  it('ignores JSON-LD-looking script markup inside comments on the standalone 404 fallback', () => {
    const fallback = {
      file: '404.html',
      html: '<html><head><meta name="robots" content="noindex"></head><body>'
        + '<h1>Page not found</h1>'
        + '<!-- <script type="application/ld+json">{not valid JSON}</script> -->'
        + '</body></html>',
    };
    expect(inspectStructuredDataOutput([fallback], [], origin)).toEqual({ checked: 1, failures: [] });
  });

  it('fails closed when the generated page list is empty', () => {
    expect(inspectStructuredDataOutput([], [], origin).failures).toEqual([
      'no generated HTML pages were supplied for structured-data validation',
    ]);
  });
});


describe('standalone 404 fallback copy and recovery path', () => {
  const fallback = readFileSync(new URL('../public/404.html', import.meta.url), 'utf8');

  it('keeps the 404 noindex and does not advertise an unsupported tool count', () => {
    expect(fallback).toMatch(/<meta name="robots" content="noindex"\s*\/>/i);
    expect(fallback).toMatch(/<meta name="description" content="[^"]+"\s*\/>/i);
    expect(fallback).not.toMatch(/100\+|free online developer tools/i);
    expect(fallback).not.toMatch(/<link\b[^>]*rel=["']canonical["']/i);
    expect(fallback).toMatch(/<h1>Page not found<\/h1>/i);
  });

  it('provides a direct homepage recovery link with clear action text', () => {
    expect(fallback).toMatch(/<a class="btn" href="\/">Browse developer tools<\/a>/i);
    expect(fallback).toMatch(/<a class="sub" href="\/about\/">About DigDevBox<\/a>/i);
  });
});
