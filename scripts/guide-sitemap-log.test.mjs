import { readFile } from 'node:fs/promises';
import { describe, expect, it } from 'vitest';
import { formatGuideSitemapLog } from './guide-sitemap-log.mjs';

describe('formatGuideSitemapLog', () => {
  it('reports only aggregate counts, not route names or per-guide ratios', () => {
    const output = formatGuideSitemapLog({
      generated: 4,
      included: 1,
      minNovelRatio: 0.3,
      excludedDetails: [
        { route: '/guides/private-alpha', path: 'https://example.com/guides/private-alpha/', novelRatio: 0.217, reason: 'novelty' },
        { route: '/guides/private-beta', path: 'https://example.com/guides/private-beta/', novelRatio: 0.914, reason: 'shape' },
        { route: '/guides/private-gamma', path: 'https://example.com/guides/private-gamma/', novelRatio: 0.121, reason: 'shape+novelty' },
      ],
    });

    expect(output).toContain('1/4 included');
    expect(output).toContain('3 excluded');
    expect(output).toContain('shape-only 1');
    expect(output).toContain('novelty-only 1');
    expect(output).toContain('both 1');
    expect(output).toContain('novelty threshold 30%');
    expect(output).not.toContain('/guides/');
    expect(output).not.toContain('private-alpha');
    expect(output).not.toContain('21.7%');
    expect(output).not.toContain('91.4%');
    expect(output).not.toContain('12.1%');
  });

  it('rejects inconsistent totals and unknown exclusion reasons', () => {
    expect(() => formatGuideSitemapLog({
      generated: 4,
      included: 2,
      minNovelRatio: 0.3,
      excludedDetails: [{ reason: 'novelty' }],
    })).toThrow(/included \+ excluded/);

    expect(() => formatGuideSitemapLog({
      generated: 2,
      included: 1,
      minNovelRatio: 0.3,
      excludedDetails: [{ reason: 'other' }],
    })).toThrow(/unknown exclusion reason/);
  });

  it('keeps the build wired to aggregate-only logging and removes the old detail log', async () => {
    const source = await readFile(new URL('./build-seo.mjs', import.meta.url), 'utf8');

    expect(source).toContain("formatGuideSitemapLog({");
    expect(source).not.toContain('[guides] 信息增量实测：min ');
    expect(source).not.toContain('暂不收录清单(带实测值与原因)');
    expect(source).not.toContain('excludedDetail.map(e => `${e.route.replace');
  });
});
