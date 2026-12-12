import { describe, expect, it } from 'vitest';
import { loadGuides } from '@/tools/guides';

describe('YAML and TOML converter guide accuracy', () => {
  it('keeps the YAML-to-TOML input model and conversion limits explicit in both languages', async () => {
    const [en, zh] = await Promise.all([loadGuides('en'), loadGuides('zh')]);
    const english = en['/yaml-to-toml'];
    const chinese = zh['/yaml-to-toml'];

    expect(english.notes?.join(' ')).toContain('has no null value');
    expect(english.notes?.join(' ')).toContain('YAML comments');
    expect(english.faqs?.length).toBe(3);
    expect(chinese.notes?.join(' ')).toContain('没有 null 类型');
    expect(chinese.notes?.join(' ')).toContain('YAML 注释');
    expect(chinese.faqs?.length).toBe(english.faqs?.length);
  });

  it('explains that TOML comments and source formatting are not preserved by YAML output', async () => {
    const [en, zh] = await Promise.all([loadGuides('en'), loadGuides('zh')]);
    const english = en['/toml-to-yaml'];
    const chinese = zh['/toml-to-yaml'];

    expect(english.notes?.join(' ')).toContain('TOML comments');
    expect(english.notes?.join(' ')).toContain('arrays of tables');
    expect(english.faqs?.length).toBe(3);
    expect(chinese.notes?.join(' ')).toContain('TOML 注释');
    expect(chinese.notes?.join(' ')).toContain('表数组');
    expect(chinese.faqs?.length).toBe(english.faqs?.length);
  });
});
