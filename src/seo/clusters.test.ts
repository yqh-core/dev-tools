import { describe, expect, it } from 'vitest';

import { STANDALONE_ALLOWLIST, clusterOf, resolveRelated, resolveWorkflow } from './clusters';

interface Tool { path: string; category: string }

const tools: Tool[] = [
  { path: '/regex-tester', category: 'Development' },
  { path: '/regex-memo', category: 'Development' },
  { path: '/text-replacer', category: 'Text' },
  { path: '/case-converter', category: 'Text' },
  { path: '/fullwidth-converter', category: 'Text' },
  { path: '/list-converter', category: 'Text' },
  { path: '/string-obfuscator', category: 'Text' },
  { path: '/text-statistics', category: 'Text' },
  { path: '/date-converter', category: 'Converter' },
  { path: '/unix-timestamp-converter', category: 'Converter' },
  { path: '/eta-calculator', category: 'Development' },
  { path: '/chronometer', category: 'Development' },
  { path: '/jwt-parser', category: 'Development' },
  { path: '/base64-string-converter', category: 'Converter' },
  { path: '/base64-file-converter', category: 'Converter' },
  { path: '/text-to-unicode', category: 'Text' },
  { path: '/text-to-binary', category: 'Text' },
  { path: '/text-to-nato-alphabet', category: 'Text' },
  { path: '/morse-code-converter', category: 'Text' },
  { path: '/numeronym-generator', category: 'Text' },
  { path: '/ascii-text-drawer', category: 'Text' },
  { path: '/emoji-picker', category: 'Text' },
  { path: '/category-only-a', category: 'Standalone' },
  { path: '/category-only-b', category: 'Standalone' },
];

describe('resolveRelated — cross-task cluster membership', () => {
  it('keeps Regex Tester recommendations inside its task cluster instead of filling with broad category neighbours', () => {
    const related = resolveRelated({
      path: '/regex-tester',
      category: 'Development',
      tools,
    }).map(tool => tool.path);

    expect(related).toEqual(['/regex-memo', '/text-replacer']);
    expect(related).not.toContain('/git-memo');
    expect(related).not.toContain('/random-port-generator');
    expect(related).not.toContain('/crontab-generator');
    expect(related).not.toContain('/json-viewer');
  });

  it('links Text Replacer back to Regex Tester without changing its primary text workflow', () => {
    const related = resolveRelated({
      path: '/text-replacer',
      category: 'Text',
      tools,
    }).map(tool => tool.path);

    expect(related).toContain('/regex-tester');
    expect(related).not.toContain('/text-replacer');
    expect(clusterOf('/text-replacer')?.id).toBe('text-transform');

    const workflow = resolveWorkflow({ path: '/text-replacer', tools });
    expect(workflow.map(item => item.item.path)).toEqual([
      '/case-converter',
      '/fullwidth-converter',
      '/text-replacer',
      '/list-converter',
      '/string-obfuscator',
      '/text-statistics',
    ]);
    expect(workflow.some(item => item.item.path === '/regex-tester')).toBe(false);
  });

  it('aggregates overlapping clusters in deterministic order and removes duplicates', () => {
    const related = resolveRelated({
      path: '/base64-string-converter',
      category: 'Converter',
      tools,
      max: 6,
    }).map(tool => tool.path);

    expect(related.slice(0, 3)).toEqual([
      '/jwt-parser',
      '/date-converter',
      '/unix-timestamp-converter',
    ]);
    expect(related).toContain('/base64-file-converter');
    expect(new Set(related).size).toBe(related.length);
  });

  it('allows a sparse task cluster to return fewer than max instead of adding weak category matches', () => {
    const related = resolveRelated({
      path: '/regex-tester',
      category: 'Development',
      tools,
      max: 6,
    });

    expect(related.map(tool => tool.path)).toEqual(['/regex-memo', '/text-replacer']);
    expect(related).toHaveLength(2);
  });

  it('connects Emoji Picker with Unicode code-point conversion inside the text-encoding task', () => {
    const expected = [
      '/text-to-unicode',
      '/text-to-binary',
      '/text-to-nato-alphabet',
      '/morse-code-converter',
      '/numeronym-generator',
      '/ascii-text-drawer',
    ];
    const related = resolveRelated({
      path: '/emoji-picker',
      category: 'Text',
      tools,
    }).map(tool => tool.path);

    expect(related).toEqual(expected);
    expect(resolveRelated({
      path: '/text-to-unicode',
      category: 'Text',
      tools,
    }).map(tool => tool.path)).toContain('/emoji-picker');
    expect(clusterOf('/emoji-picker')?.id).toBe('text-encoding');
    expect(clusterOf('/text-to-unicode')?.id).toBe('text-encoding');
    expect(resolveWorkflow({ path: '/emoji-picker', tools }).map(item => item.item.path)).toEqual([
      '/text-to-unicode',
      '/text-to-binary',
      '/text-to-nato-alphabet',
      '/morse-code-converter',
      '/numeronym-generator',
      '/ascii-text-drawer',
      '/emoji-picker',
    ]);
  });

  it('makes Date the primary workflow for date tools while retaining JWT cross-links', () => {
    expect(clusterOf('/date-converter')?.id).toBe('date');
    expect(clusterOf('/unix-timestamp-converter')?.id).toBe('date');
    expect(clusterOf('/jwt-parser')?.id).toBe('jwt');

    const dateWorkflow = resolveWorkflow({ path: '/date-converter', tools });
    expect(dateWorkflow.map(item => item.item.path)).toEqual([
      '/date-converter',
      '/unix-timestamp-converter',
      '/eta-calculator',
      '/chronometer',
    ]);
    expect(resolveWorkflow({ path: '/unix-timestamp-converter', tools })
      .map(item => item.item.path)).toEqual([
      '/date-converter',
      '/unix-timestamp-converter',
      '/eta-calculator',
      '/chronometer',
    ]);

    const dateRelated = resolveRelated({
      path: '/date-converter',
      category: 'Converter',
      tools,
    }).map(tool => tool.path);
    expect(dateRelated).toContain('/jwt-parser');
    expect(dateRelated).toContain('/unix-timestamp-converter');

    const jwtRelated = resolveRelated({
      path: '/jwt-parser',
      category: 'Development',
      tools,
    }).map(tool => tool.path);
    expect(jwtRelated).toContain('/date-converter');
    expect(jwtRelated).toContain('/unix-timestamp-converter');
  });

  it('does not manufacture same-category links for explicitly standalone tools', () => {
    const standaloneTools: Tool[] = [
      { path: '/keycode-info', category: 'Web' },
      { path: '/og-meta-generator', category: 'Web' },
      { path: '/url-encoder', category: 'Web' },
      { path: '/html-entities', category: 'Web' },
      { path: '/today-in-history', category: 'Network' },
      { path: '/ipv4-subnet-calculator', category: 'Network' },
      { path: '/random-port-generator', category: 'Development' },
      { path: '/git-memo', category: 'Development' },
      { path: '/crontab-generator', category: 'Development' },
    ];

    expect([...STANDALONE_ALLOWLIST]).toEqual([
      '/keycode-info',
      '/og-meta-generator',
      '/today-in-history',
      '/random-port-generator',
    ]);

    for (const path of STANDALONE_ALLOWLIST) {
      const category = standaloneTools.find(tool => tool.path === path)?.category;
      expect(category, `test fixture must contain the standalone route: ${path}`).toBeTruthy();
      expect(resolveRelated({
        path,
        category: category!,
        tools: standaloneTools,
      })).toEqual([]);
    }
  });

  it('keeps category fallback when a tool does not belong to any cluster', () => {
    const related = resolveRelated({
      path: '/category-only-a',
      category: 'Standalone',
      tools,
      max: 2,
    }).map(tool => tool.path);

    expect(related).toEqual(['/category-only-b']);
  });

  it('respects the configured maximum across all cluster memberships', () => {
    const related = resolveRelated({
      path: '/text-replacer',
      category: 'Text',
      tools,
      max: 3,
    });

    expect(related).toHaveLength(3);
    expect(new Set(related.map(tool => tool.path)).size).toBe(3);
  });
});
