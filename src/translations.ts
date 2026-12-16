import { parseExamples, type ExampleSections } from './examples';
import { TRANSLATIONS_SEED_1 } from './translations/seed-1';
import { TRANSLATIONS_SEED_2 } from './translations/seed-2';
import { TRANSLATIONS_SEED_3 } from './translations/seed-3';
import { TRANSLATIONS_SEED_4 } from './translations/seed-4';
import { TRANSLATIONS_SEED_5 } from './translations/seed-5';
import { TRANSLATIONS_IRREGULAR_VERBS } from './translations/irregular-verbs';
import { TRANSLATIONS_WCAG } from './translations/wcag';
import { TRANSLATIONS_AI } from './translations/ai';
import { TRANSLATIONS_FRONTEND } from './translations/frontend';
import { TRANSLATIONS_UX } from './translations/ux';
import { TRANSLATIONS_CLAUDE_CODE } from './translations/claude-code';

/**
 * Polskie tłumaczenia przykładowych zdań z `examples.ts` (v7). Ten sam format i klucz:
 * linia `## Nazwa kategorii`, pod nią `angielski | tłumaczenie zdania`.
 * Nie zmieniaj tych list po publikacji – poprawki to nowa wersja bazy (patrz CLAUDE.md).
 */
export const EXAMPLE_TRANSLATIONS: ExampleSections = parseExamples(
  [
    TRANSLATIONS_SEED_1,
    TRANSLATIONS_SEED_2,
    TRANSLATIONS_SEED_3,
    TRANSLATIONS_SEED_4,
    TRANSLATIONS_SEED_5,
    TRANSLATIONS_IRREGULAR_VERBS,
    TRANSLATIONS_WCAG,
    TRANSLATIONS_AI,
    TRANSLATIONS_FRONTEND,
    TRANSLATIONS_UX,
    TRANSLATIONS_CLAUDE_CODE,
  ].join('\n'),
);
