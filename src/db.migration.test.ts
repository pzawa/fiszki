import 'fake-indexeddb/auto';
import Dexie from 'dexie';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { IRREGULAR_VERBS_PACK, SEED_WORD_PACKS, WORD_PACKS } from './packs';
import { SEED_CATEGORIES } from './seed';
import { EXAMPLES, exampleFor } from './examples';
import { EXAMPLE_TRANSLATIONS } from './translations';

async function loadApp() {
  vi.resetModules();
  const mod = await import('./db');
  await mod.db.open();
  return mod.db;
}

beforeEach(async () => {
  await Dexie.delete('fiszki');
});

afterEach(async () => {
  const { db } = await import('./db');
  db.close();
});

describe('migracja v3 → v4', () => {
  it('zachowuje stare słówka i kategorie, dopisuje 5 nowych kategorii na końcu', async () => {
    // Stara wersja aplikacji (schemat v3) z danymi użytkowniczki.
    const old = new Dexie('fiszki');
    old.version(3).stores({ categories: '++id, name, position', words: '++id, categoryId, due', meta: 'key' });
    await old.open();
    const catId = (await old.table('categories').add({ name: 'Moje', position: 41, createdAt: 1 })) as number;
    await old.table('categories').add({ name: 'UI i UX', position: 42, createdAt: 2 }); // już istnieje u niej
    const uxId = (await old.table('categories').where('name').equals('UI i UX').first()).id;
    await old.table('words').bulkAdd([
      { categoryId: catId, en: 'cat', pl: 'kot', interval: 6, ease: 2.6, due: 123, reps: 3, lapses: 1, createdAt: 5 },
      { categoryId: uxId, en: 'Wireframe', pl: 'moja makieta', interval: 1, ease: 2.5, due: 9, reps: 1, lapses: 0, createdAt: 6 },
    ]);
    await old.table('meta').put({ key: 'lastBackupAt', value: 42 });
    old.close();

    const db = await loadApp();
    expect(db.verno).toBe(7);

    // Stare dane bez zmian.
    const cat = await db.words.where('en').equals('cat').first().catch(() => undefined);
    const words = await db.words.toArray();
    expect(cat ?? words.find((w) => w.en === 'cat')).toMatchObject({ pl: 'kot', interval: 6, reps: 3, lapses: 1, due: 123 });
    expect(await db.meta.get('lastBackupAt')).toEqual({ key: 'lastBackupAt', value: 42 });

    // Nowe kategorie po istniejących; istniejąca „UI i UX” nie jest dublowana.
    const cats = await db.categories.orderBy('position').toArray();
    expect(cats.filter((c) => c.name === 'UI i UX')).toHaveLength(1);
    const newNames = WORD_PACKS.map((p) => p.name).filter((n) => n !== 'UI i UX');
    // v4 dopisuje 4 brakujące kategorie, potem v5 „Czasowniki nieregularne”.
    expect(cats.slice(-5).map((c) => c.name)).toEqual([...newNames, IRREGULAR_VERBS_PACK.name]);
    expect(cats.slice(-5).map((c) => c.position)).toEqual([43, 44, 45, 46, 47]);
    // Startowych kategorii nie było w tej bazie – v5 ich nie zakłada.
    expect(cats.find((c) => c.name === 'Cześć!')).toBeUndefined();

    // Słówka z list: wszystkie w nowych kategoriach, w „UI i UX” bez duplikatu „wireframe”.
    for (const pack of WORD_PACKS) {
      const c = cats.find((x) => x.name === pack.name)!;
      const inCat = await db.words.where('categoryId').equals(c.id).toArray();
      if (pack.name === 'UI i UX') {
        expect(inCat).toHaveLength(pack.words.length);
        expect(inCat.find((w) => w.en.toLowerCase() === 'wireframe')?.pl).toBe('moja makieta');
      } else {
        expect(inCat).toHaveLength(pack.words.length);
        expect(inCat.every((w) => w.reps === 0 && w.interval === 0 && w.ease === 2.5)).toBe(true);
      }
    }
    const focus = words.find((w) => w.en === 'focus');
    expect(focus?.pronunciation).toBe('FOŁ-kus');
  });

  it('nowa instalacja: 40 kategorii startowych ze słówkami + 5 gotowych + czasowniki', async () => {
    const db = await loadApp();
    const cats = await db.categories.orderBy('position').toArray();
    expect(cats).toHaveLength(SEED_CATEGORIES.length + WORD_PACKS.length + 1);
    expect(cats.slice(-6).map((c) => c.name)).toEqual([...WORD_PACKS.map((p) => p.name), IRREGULAR_VERBS_PACK.name]);
    const all = [...WORD_PACKS, ...SEED_WORD_PACKS, IRREGULAR_VERBS_PACK];
    expect(await db.words.count()).toBe(all.reduce((n, p) => n + p.words.length, 0));
    const hello = cats.find((c) => c.name === 'Cześć!')!;
    expect(await db.words.where('categoryId').equals(hello.id).count()).toBe(50);
    // v6 przy nowej instalacji: każde gotowe słówko ma przykładowe zdanie.
    const words = await db.words.toArray();
    expect(words.filter((w) => !w.example)).toEqual([]);
    // v7 przy nowej instalacji: każde przykładowe zdanie ma polskie tłumaczenie.
    expect(words.filter((w) => !w.exampleTranslation)).toEqual([]);
  });
});

describe('migracja v4 → v5', () => {
  it('dopisuje po 50 słówek do istniejących startowych kategorii, nie przywraca usuniętych', async () => {
    // Wersja v4: startowe kategorie (bez „Hotel” – usunięta), własne słówko w „Cześć!”, 5 gotowych kategorii.
    const old = new Dexie('fiszki');
    old.version(4).stores({ categories: '++id, name, position', words: '++id, categoryId, due', meta: 'key' });
    await old.open();
    const seeds = SEED_CATEGORIES.filter((c) => c.name !== 'Hotel');
    await old.table('categories').bulkAdd(seeds.map((c, i) => ({ ...c, position: i + 1, createdAt: 1 })));
    const n = seeds.length;
    await old
      .table('categories')
      .bulkAdd(WORD_PACKS.map((p, i) => ({ name: p.name, description: p.description, position: n + i + 1, createdAt: 2 })));
    const helloId = (await old.table('categories').where('name').equals('Cześć!').first()).id;
    await old.table('words').add({
      categoryId: helloId, en: 'Hello', pl: 'moje cześć', interval: 3, ease: 2.7, due: 77, reps: 2, lapses: 0, createdAt: 3,
    });
    old.close();

    const db = await loadApp();
    expect(db.verno).toBe(7);
    const cats = await db.categories.orderBy('position').toArray();

    expect(cats.find((c) => c.name === 'Hotel')).toBeUndefined();
    expect(cats.at(-1)).toMatchObject({ name: IRREGULAR_VERBS_PACK.name, position: n + WORD_PACKS.length + 1 });

    const hello = await db.words.where('categoryId').equals(helloId).toArray();
    expect(hello).toHaveLength(50); // 49 nowych + jej „Hello” (bez duplikatu)
    expect(hello.find((w) => w.en === 'Hello')).toMatchObject({ pl: 'moje cześć', reps: 2, due: 77 });

    const sport = cats.find((c) => c.name === 'Sport')!;
    expect(await db.words.where('categoryId').equals(sport.id).count()).toBe(50);

    const verbs = await db.words.where('categoryId').equals(cats.at(-1)!.id).toArray();
    expect(verbs.find((w) => w.en === 'go – went – gone')).toMatchObject({ pl: 'iść, jechać' });
  });
});

describe('migracja v5 → v6', () => {
  it('dopisuje przykładowe zdania tylko tam, gdzie ich nie ma; nie rusza jej przykładów ani postępów', async () => {
    const old = new Dexie('fiszki');
    old.version(5).stores({ categories: '++id, name, position', words: '++id, categoryId, due', meta: 'key' });
    await old.open();
    const helloId = (await old.table('categories').add({ name: 'Cześć!', position: 1, createdAt: 1 })) as number;
    const verbsId = (await old.table('categories').add({ name: 'Czasowniki nieregularne', position: 2, createdAt: 1 })) as number;
    const ownId = (await old.table('categories').add({ name: 'Moje', position: 3, createdAt: 1 })) as number;
    const base = { interval: 4, ease: 2.4, due: 99, reps: 3, lapses: 1, createdAt: 5 };
    await old.table('words').bulkAdd([
      { ...base, categoryId: helloId, en: 'hello', pl: 'cześć' },
      { ...base, categoryId: helloId, en: 'Goodbye', pl: 'do widzenia', example: 'Moje własne zdanie.' },
      { ...base, categoryId: helloId, en: 'hi', pl: 'hej', example: '   ' },
      { ...base, categoryId: verbsId, en: 'go – went – gone', pl: 'iść' },
      { ...base, categoryId: ownId, en: 'hello', pl: 'cześć' }, // własna kategoria – brak gotowych zdań
    ]);
    old.close();

    const db = await loadApp();
    expect(db.verno).toBe(7);
    const words = await db.words.toArray();
    const find = (cat: number, en: string) => words.find((w) => w.categoryId === cat && w.en === en)!;

    expect(find(helloId, 'hello').example).toMatch(/hello/i);
    expect(find(helloId, 'hello')).toMatchObject({ pl: 'cześć', interval: 4, reps: 3, lapses: 1, due: 99 });
    expect(find(helloId, 'Goodbye').example).toBe('Moje własne zdanie.');
    expect(find(helloId, 'hi').example?.trim()).not.toBe('');
    expect(find(verbsId, 'go – went – gone').example).toMatch(/went/);
    expect(find(ownId, 'hello').example).toBeUndefined();
    expect(words).toHaveLength(5); // v6 nie dodaje słówek
  });
});

describe('migracja v6 → v7', () => {
  it('dopisuje tłumaczenia tylko do niezmienionych gotowych zdań; nie rusza jej danych', async () => {
    const old = new Dexie('fiszki');
    old.version(6).stores({ categories: '++id, name, position', words: '++id, categoryId, due', meta: 'key' });
    await old.open();
    const helloId = (await old.table('categories').add({ name: 'Cześć!', position: 1, createdAt: 1 })) as number;
    const ownId = (await old.table('categories').add({ name: 'Moje', position: 2, createdAt: 1 })) as number;
    const base = { interval: 4, ease: 2.4, due: 99, reps: 3, lapses: 1, createdAt: 5 };
    const stock = exampleFor(EXAMPLES, 'Cześć!', 'hello')!;
    await old.table('words').bulkAdd([
      { ...base, categoryId: helloId, en: 'hello', pl: 'cześć', example: stock },
      { ...base, categoryId: helloId, en: 'Goodbye', pl: 'do widzenia', example: 'My own goodbye sentence.' },
      { ...base, categoryId: helloId, en: 'hi', pl: 'hej', example: exampleFor(EXAMPLES, 'Cześć!', 'hi'), exampleTranslation: 'Moje tłumaczenie.' },
      { ...base, categoryId: helloId, en: 'bye', pl: 'pa' },
      { ...base, categoryId: ownId, en: 'hello', pl: 'cześć', example: stock },
    ]);
    old.close();

    const db = await loadApp();
    expect(db.verno).toBe(7);
    const words = await db.words.toArray();
    const find = (cat: number, en: string) => words.find((w) => w.categoryId === cat && w.en === en)!;

    expect(find(helloId, 'hello')).toMatchObject({
      example: stock,
      exampleTranslation: exampleFor(EXAMPLE_TRANSLATIONS, 'Cześć!', 'hello'),
      pl: 'cześć',
      interval: 4,
      reps: 3,
      due: 99,
    });
    expect(find(helloId, 'hello').exampleTranslation).toMatch(/przywitała/i);
    expect(find(helloId, 'Goodbye').exampleTranslation).toBeUndefined(); // jej własne zdanie
    expect(find(helloId, 'hi').exampleTranslation).toBe('Moje tłumaczenie.');
    expect(find(helloId, 'bye').exampleTranslation).toBeUndefined(); // brak zdania
    expect(find(ownId, 'hello').exampleTranslation).toBeUndefined(); // własna kategoria
    expect(words).toHaveLength(5);
  });
});
