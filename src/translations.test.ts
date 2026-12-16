import { describe, expect, it } from 'vitest';
import { EXAMPLES, exampleFor } from './examples';
import { EXAMPLE_TRANSLATIONS } from './translations';

describe('tłumaczenia przykładowych zdań', () => {
  it('każde gotowe zdanie ma tłumaczenie', () => {
    const missing = [...EXAMPLES].flatMap(([cat, words]) =>
      [...words.keys()].filter((en) => !exampleFor(EXAMPLE_TRANSLATIONS, cat, en)).map((en) => `${cat}: ${en}`),
    );
    expect(missing).toEqual([]);
  });

  it('każde tłumaczenie pasuje do istniejącego zdania', () => {
    const extra = [...EXAMPLE_TRANSLATIONS].flatMap(([cat, words]) =>
      [...words.keys()].filter((en) => !exampleFor(EXAMPLES, cat, en)).map((en) => `${cat}: ${en}`),
    );
    expect(extra).toEqual([]);
  });

  it('tłumaczenia są pełnymi zdaniami, różnymi od oryginału', () => {
    for (const [cat, words] of EXAMPLE_TRANSLATIONS) {
      for (const [en, pl] of words) {
        expect(pl.split(/\s+/).length, `${cat}: ${en}`).toBeGreaterThanOrEqual(3);
        expect(pl, `${cat}: ${en}`).not.toMatch(/[|`]/);
        expect(pl, `${cat}: ${en}`).not.toBe(exampleFor(EXAMPLES, cat, en));
      }
    }
  });
});
