import test from 'node:test';
import assert from 'node:assert/strict';
import { CHAPTERS, LOS, EXAM, chapterTotal, kOf, chapterOf } from '../app/js/data/syllabus.js';
import { QUESTIONS } from '../app/js/data/questions.js';
import { LESSONS } from '../app/js/data/lessons.js';
import { GLOSSARY } from '../app/js/data/glossary.js';
import * as G from '../app/js/generators.js';
import * as E from '../app/js/engine.js';

const rng = s => () => (s = (s * 16807) % 2147483647) / 2147483647;

test('blueprint adds up to the official 40', () => {
  assert.deepEqual(CHAPTERS.map(chapterTotal), [8, 6, 4, 11, 9, 2]);
  const k = n => CHAPTERS.reduce((a, c) => a + (c.blueprint[n] || 0), 0);
  assert.deepEqual([k(1), k(2), k(3)], [8, 24, 8]);
  assert.equal(CHAPTERS.reduce((a, c) => a + chapterTotal(c), 0), EXAM.total);
  assert.equal(Object.keys(LOS).length, 64);
});
test('every objective has a lesson and at least two questions', () => {
  const taught = Object.values(LESSONS).flat().flatMap(s => s.los);
  for (const lo of Object.keys(LOS)) {
    assert.equal(taught.filter(x => x === lo).length, 1, 'lesson ' + lo);
    assert.ok(QUESTIONS.filter(q => q.lo === lo).length >= 2, 'questions ' + lo);
  }
});
test('questions are well formed', () => {
  for (const q of QUESTIONS) {
    const all = [...q.right, ...q.wrong];
    assert.ok(LOS[q.lo], q.id); assert.equal(new Set(all).size, all.length, q.id);
    assert.equal(q.wrong.length, 3, q.id); assert.ok(q.e.length > 15, q.id);
    if (q.right.length > 1) assert.match(q.q, /TWO/, q.id);
  }
  assert.equal(new Set(QUESTIONS.map(q => q.q)).size, QUESTIONS.length);
  assert.equal(new Set(GLOSSARY.map(g => g[0])).size, GLOSSARY.length);
});
test('generators always give one right and three distinct wrong options', () => {
  const r = rng(42);
  for (const d of G.DRILLS) for (let i = 0; i < 3000; i++) {
    const q = d.make(r), all = [...q.right, ...q.wrong];
    assert.equal(all.length, 4, d.id); assert.equal(new Set(all).size, 4, d.id + JSON.stringify(q));
    assert.equal(q.lo, E.GEN_LO[d.id]); assert.ok(!/NaN|undefined|Infinity/.test(JSON.stringify(q)), d.id);
  }
});
test('boundary sets follow the syllabus definition', () => {
  assert.deepEqual([...G.bva2(1, 30)], [0, 1, 30, 31]);
  assert.deepEqual([...G.bva3(10, 20)].sort((a, b) => a - b), [8, 9, 10, 11, 19, 20, 21, 22]);
});
test('exams follow the blueprint and can be scored', () => {
  const r = rng(7);
  for (let n = 0; n < 300; n++) {
    const ex = E.buildExam({}, r), qs = ex.map(E.questionOf);
    assert.equal(ex.length, 40);
    for (const c of CHAPTERS) for (const [k, need] of Object.entries(c.blueprint))
      assert.equal(qs.filter(q => chapterOf(q.lo) === c.n && kOf(q.lo) === +k).length, need);
    assert.equal(new Set(qs.map(q => q.id || q.q)).size, 40);
    ex.forEach((it, i) => { it.ans = i < 26 ? E.optionsOf(it).filter(o => o.ok).map(o => o.i) : []; });
    assert.equal(E.score(ex).right, 26); assert.equal(E.score(ex).passed, true);
    ex[0].ans = []; assert.equal(E.score(ex).passed, false);
  }
});
test('unseen questions come first in the next exam', () => {
  const r = rng(3), seen = {};
  const a = E.buildExam({}, r); a.forEach(i => i.id && (seen[i.id] = { n: 1 }));
  const repeat = E.buildExam(seen, r).filter(i => seen[i.id]);
  assert.ok(repeat.length <= 1, 'repeats ' + repeat.length);
});
test('spaced repetition moves boxes', () => {
  assert.deepEqual(E.reviewCard(undefined, true, 100), { box: 1, due: 101 });
  assert.deepEqual(E.reviewCard({ box: 4 }, true, 100), { box: 4, due: 121 });
  assert.deepEqual(E.reviewCard({ box: 3 }, false, 100), { box: 0, due: 100 });
});
test('right answers are not given away by length', () => {
  const single = QUESTIONS.filter(q => q.right.length === 1);
  const longest = single.filter(q => q.right[0].length > Math.max(...q.wrong.map(w => w.length))).length;
  console.log('bank', QUESTIONS.length, 'right is longest', longest, 'of', single.length);
  for (const f of [q => !q.exam && !q.practice, q => q.exam, q => q.practice]) {
    const s = single.filter(f);
    assert.ok(s.filter(q => q.right[0].length > Math.max(...q.wrong.map(w => w.length))).length / s.length <= .3);
  }
});

test('the fixed exams follow the blueprint and never overlap', () => {
  const all = [];
  for (let n = 1; n <= E.FIXED_EXAMS; n++) {
    const qs = E.fixedQuestions(n); all.push(...qs);
    assert.equal(qs.length, 40);
    for (const c of CHAPTERS) for (const [k, need] of Object.entries(c.blueprint))
      assert.equal(qs.filter(q => chapterOf(q.lo) === c.n && kOf(q.lo) === +k).length, need);
    assert.ok(new Set(qs.map(q => q.lo)).size >= 36, 'objectives ' + new Set(qs.map(q => q.lo)).size);
  }
  assert.equal(new Set(all.map(q => q.id)).size, 40 * E.FIXED_EXAMS);
});
test('objective status', () => {
  assert.deepEqual([undefined, [1], [1, 1], [1, 0], [0, 0, 1]].map(h => E.status(h)), ['none', 'started', 'secure', 'review', 'started']);
});

test('every bank question explains each wrong option', () => {
  for (const q of QUESTIONS) assert.ok(q.x?.length === 3 && q.x.every(t => t.length > 5), 'reasons ' + q.id);
});
test('exams and practice do not share questions', () => {
  const exam = new Set(Array.from({ length: E.FIXED_EXAMS }, (_, i) => E.fixedQuestions(i + 1)).flat().map(q => q.id));
  assert.ok(E.PRACTICE.every(q => !exam.has(q.id)));
  for (const lo of Object.keys(LOS)) assert.ok(E.PRACTICE.filter(q => q.lo === lo).length >= 3, 'practice ' + lo);
  for (const it of E.buildExam({}, rng(11))) assert.ok(!exam.has(it.id));
});
test('each numbered exam has long, matching and multiple-answer questions', () => {
  for (let n = 1; n <= E.FIXED_EXAMS; n++) {
    const qs = E.fixedQuestions(n);
    assert.ok(qs.filter(q => q.q.replace(/<[^>]+>/g, ' ').split(/\s+/).length >= 45).length >= 8, 'long ' + n);
    assert.ok(qs.filter(q => q.right.length > 1).length >= 1, 'select two ' + n);
    assert.ok(qs.filter(q => q.q.startsWith('Match')).length >= 1, 'matching ' + n);
  }
});
test('glossary has the syllabus keywords added for chapters 1 to 5', () => {
  const have = new Set(GLOSSARY.map(g => g[0].toLowerCase()));
  for (const t of ['quality', 'testing', 'test analysis', 'test level', 'formal review', 'test technique', 'risk management', 'defect report', 'test strategy'])
    assert.ok(have.has(t), t);
});
test('every section of the notes has a worked example', async () => {
  const { EXAMPLES } = await import('../app/js/data/examples.js');
  const keys = Object.entries(LESSONS).flatMap(([n, s]) => s.map((_, i) => `${n}.${i}`));
  assert.deepEqual(Object.keys(EXAMPLES).sort(), keys.sort());
  for (const [title, steps] of Object.values(EXAMPLES)) assert.ok(title && steps.length >= 3, title);
});
