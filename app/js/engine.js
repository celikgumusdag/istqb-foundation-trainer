// Pure rules: exam composition, scoring, mastery and spaced repetition. No DOM, no storage.
import { CHAPTERS, EXAM, LOS, kOf, chapterOf } from './data/syllabus.js';
import { QUESTIONS, byId } from './data/questions.js';
import { DRILLS } from './generators.js';

export const shuffle = (xs, r = Math.random) => {
  xs = [...xs];
  for (let i = xs.length - 1; i > 0; i--) { const j = Math.floor(r() * (i + 1)); [xs[i], xs[j]] = [xs[j], xs[i]]; }
  return xs;
};

/** A session item: a bank question (by id) or a generated one (stored whole), with a fixed option order. */
export const toItem = (q, r) => ({
  ...(q.id ? { id: q.id } : { gen: q }),
  order: shuffle([...q.right, ...q.wrong].map((_, i) => i), r), ans: [], flag: false,
});
export const questionOf = it => it.gen || byId[it.id];
export const optionsOf = it => { const q = questionOf(it), all = [...q.right, ...q.wrong]; return it.order.map(i => ({ i, text: all[i], ok: i < q.right.length })); };
export const isRight = it => { const n = questionOf(it).right.length; return it.ans.length === n && it.ans.every(i => i < n); };

/** 40 questions following the official chapter and K-level distribution, spread over objectives, least-seen first. */
export function buildExam(seen = {}, r = Math.random) {
  const out = [];
  for (const c of CHAPTERS) for (const [k, need] of Object.entries(c.blueprint)) {
    const los = shuffle(Object.keys(LOS).filter(lo => chapterOf(lo) === c.n && kOf(lo) === +k), r);
    const count = q => seen[q.id]?.n || 0;
    const pools = los.map(lo => shuffle(PRACTICE.filter(q => q.lo === lo), r).sort((a, b) => count(a) - count(b)));
    pools.sort((a, b) => count(a[0]) - count(b[0]));
    const chosen = [];
    for (let i = 0; chosen.length < need; i++) {
      const pool = pools[i % pools.length], q = pool[Math.floor(i / pools.length)];
      if (!q) continue;
      const drills = DRILLS.filter(d => GEN_LO[d.id] === q.lo);
      chosen.push(+k === 3 && drills.length && r() < .5 ? drills[Math.floor(r() * drills.length)].make(r) : q);
    }
    out.push(...chosen);
  }
  return shuffle(out, r).map(q => toItem(q, r));
}
export const GEN_LO = { partitions: '4.2.1', boundaries: '4.2.2', 'decision-table': '4.2.3', transitions: '4.2.4', 'three-point': '5.1.4', extrapolation: '5.1.4', prioritization: '5.1.5' };

/** The numbered practice exams are fixed, follow the same blueprint and never share a question. */
export const FIXED_EXAMS = 4;
export function fixedQuestions(n) {
  return FIXED[n - 1];
}
const nth = q => +q.id.split('-')[1];
/** Each exam takes its own long questions first and fills the remaining places from its slice of the basic bank. */
const FIXED = Array.from({ length: FIXED_EXAMS }, (_, i) => CHAPTERS.flatMap(c => Object.entries(c.blueprint).flatMap(([k, need]) => {
  const fits = q => chapterOf(q.lo) === c.n && kOf(q.lo) === +k;
  const own = QUESTIONS.filter(q => q.exam === i + 1 && fits(q));
  const slice = QUESTIONS.filter(q => !q.exam && !q.practice && fits(q)).sort((a, b) => nth(a) - nth(b)).slice(i * need, (i + 1) * need);
  const covered = q => own.some(o => o.lo === q.lo);
  return [...own, ...slice.filter(q => !covered(q)), ...slice.filter(covered)].slice(0, need);
})).sort((a, b) => a.lo.localeCompare(b.lo)));
const inExam = new Set(FIXED.flat().map(q => q.id));
/** Everything that is in no numbered exam. Practice and the random exam use only this, so the exams stay unseen. */
export const PRACTICE = QUESTIONS.filter(q => !inExam.has(q.id));

export const buildFixed = n => fixedQuestions(n).map(q => toItem(q));

export function score(items) {
  const chapters = Object.fromEntries(CHAPTERS.map(c => [c.n, { right: 0, total: 0 }]));
  const levels = { 1: { right: 0, total: 0 }, 2: { right: 0, total: 0 }, 3: { right: 0, total: 0 } };
  let right = 0;
  for (const it of items) { const k = levels[kOf(questionOf(it).lo)]; k.total++; if (isRight(it)) k.right++; const c = chapters[chapterOf(questionOf(it).lo)]; c.total++; if (isRight(it)) { c.right++; right++; } }
  return { right, total: items.length, passed: right >= EXAM.pass, chapters, levels };
}

/** Share of a chapter's objectives whose recent answers are mostly right; untouched objectives count as 0. */
export function mastery(los) {
  const of = lo => { const h = los[lo] || []; return h.length ? h.reduce((a, b) => a + b, 0) / Math.max(2, h.length) : 0; };
  return Object.fromEntries(CHAPTERS.map(c => {
    const keys = Object.keys(LOS).filter(lo => chapterOf(lo) === c.n);
    return [c.n, keys.reduce((a, lo) => a + of(lo), 0) / keys.length];
  }));
}

/** Coverage status of one objective from its last four results. */
export function status(h = []) {
  if (!h.length) return 'none';
  if (!h.at(-1)) return 'review';
  return h.length > 1 && h.reduce((a, b) => a + b, 0) / h.length >= .75 ? 'secure' : 'started';
}

export const LEITNER_DAYS = [0, 1, 3, 7, 21];
export function reviewCard(card, knew, today) {
  const box = knew ? Math.min((card?.box ?? 0) + 1, 4) : 0;
  return { box, due: today + LEITNER_DAYS[box] };
}
export const dueCards = (cards, terms, today) => terms.filter(t => !cards[t] || cards[t].due <= today);
export const dayNumber = (d = new Date()) => Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5);
