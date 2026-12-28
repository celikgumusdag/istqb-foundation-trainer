import { expect, test } from '@playwright/test';

const saved = page => page.evaluate(() => JSON.parse(localStorage['ctfl-trainer']));
const fits = async page => expect(await page.evaluate(() => document.documentElement.scrollWidth - innerWidth)).toBeLessThanOrEqual(0);

let errors;
test.beforeEach(({ page }) => {
  errors = [];
  page.on('pageerror', e => errors.push(String(e)));
  page.on('console', m => m.type() === 'error' && errors.push(m.text()));
});
test.afterEach(() => expect(errors).toEqual([]));

test('every page fits the screen', async ({ page }) => {
  for (const hash of ['home', 'learn', 'practice', 'exam', 'cards', 'cards-review', 'cards-quiz', ...[5, 4, 3, 5, 5, 2].flatMap((n, c) => Array.from({ length: n }, (_, i) => `learn-${c + 1}-${i + 1}`))]) {
    await page.goto(`/#${hash}`);
    await expect(page.locator('h1').first()).toBeAttached();
    if (hash.startsWith('learn-')) await expect(page.locator('.case li').first()).toBeVisible();
    await fits(page);
  }
});

test('no question table is cut off', async ({ page }) => {
  await page.goto('/#practice');
  await page.click('#d-transitions');
  const cut = await page.evaluate(async () => {
    const { QUESTIONS } = await import('./js/data/questions.js');
    const { DRILLS } = await import('./js/generators.js');
    const stem = document.querySelector('.stem');
    const all = [...QUESTIONS, ...DRILLS.flatMap(d => Array.from({ length: 60 }, () => ({ id: d.id, ...d.make(Math.random) })))];
    return all.filter(q => {
      if (!q.q.includes('<table')) return false;
      stem.innerHTML = q.q;
      const box = stem.querySelector('.scroll');
      return box.scrollWidth > box.clientWidth + 1;
    }).map(q => q.id);
  });
  expect(cut).toEqual([]);
});

test('practice explains every option and remembers the answer', async ({ page }) => {
  await page.goto('/#practice');
  await page.click('#go');
  for (let i = 0; await page.locator('#check').isDisabled(); i++) await page.click(`#o${i}`);
  await page.click('#check');
  await expect(page.locator('#why')).toBeVisible();
  await expect(page.locator('.opts .reason')).toHaveCount(3);
  await page.reload();
  await expect(page.locator('#why')).toBeVisible();
  expect(Object.keys((await saved(page)).seen)).toHaveLength(1);
});

test('a perfect practice exam scores 40 of 40', async ({ page }) => {
  await page.goto('/#exam');
  await page.click('#begin-2');
  await page.evaluate(async () => {
    const { optionsOf } = await import('./js/engine.js');
    const s = JSON.parse(localStorage['ctfl-trainer']);
    for (const it of s.exam.items) it.ans = optionsOf(it).filter(o => o.ok).map(o => o.i);
    localStorage['ctfl-trainer'] = JSON.stringify(s);
  });
  await page.reload();
  await page.click('[data-act=submit]');
  await page.click('#yes');
  await expect(page.locator('#score')).toHaveText('40 of 40');
  await expect(page.getByText('None, all 40 were new to you')).toBeVisible();
  await fits(page);
});

test('an exam ends when the time is up', async ({ page }) => {
  await page.goto('/#exam');
  await page.click('#begin-1');
  await page.evaluate(() => {
    const s = JSON.parse(localStorage['ctfl-trainer']);
    s.exam.end = Date.now() - 5;
    localStorage['ctfl-trainer'] = JSON.stringify(s);
  });
  await page.reload();
  await expect(page.locator('#score')).toHaveText('0 of 40');
});

test('glossary: search and term quiz', async ({ page }) => {
  await page.goto('/#cards');
  await page.fill('#find', 'defect');
  await expect(page.locator('#terms mark').first()).toBeVisible();
  await page.goto('/#cards-quiz');
  await page.click('#o0');
  await expect(page.locator('.opts .good')).toHaveCount(1);
  await expect(page.locator('.round')).toContainText('of 1 correct');
  await page.click('#next');
  await expect(page.locator('.opts .good')).toHaveCount(0);
});

test('works offline after the first visit', async ({ page, context }) => {
  await page.goto('/');
  await page.evaluate(() => navigator.serviceWorker.ready);
  await context.setOffline(true);
  await page.reload();
  await page.goto('/#cards');
  await expect(page.locator('#terms dt').first()).toBeVisible();
  await context.setOffline(false);
});
