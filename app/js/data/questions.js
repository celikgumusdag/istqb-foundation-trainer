import c1 from './questions-1.js';
import c2 from './questions-2.js';
import c3 from './questions-3.js';
import c4 from './questions-4.js';
import c5 from './questions-5.js';
import c6 from './questions-6.js';
import extra from './questions-7.js';
import why1 from './why-1.js';
import why2 from './why-2.js';
import plus from './exam-plus.js';
import p1 from './practice-1.js';
import p2 from './practice-2.js';
import p3 from './practice-3.js';
import p4 from './practice-4.js';
import p5 from './practice-5.js';
import p6 from './practice-6.js';
import p7 from './practice-7.js';

// Ids are the objective plus a running number and are saved on the device: only ever append to this list.
const seen = {}, why = { ...why1, ...why2 };
const add = (x, more) => {
  seen[x.l] = (seen[x.l] || 0) + 1;
  const id = `${x.l}-${seen[x.l]}`;
  return { id, lo: x.l, q: x.q, right: x.a, wrong: x.w, e: x.e, x: x.x || why[id], ...(x.f && { f: x.f }), ...more };
};
export const QUESTIONS = [
  ...[c1, c2, c3, c4, c5, c6, extra].flat().map(x => add(x)),
  ...plus.flatMap((list, i) => list.map(x => add(x, { exam: i + 1 }))),
  ...[p1, p2, p3, p4, p5, p6, p7].flat().map(x => add(x, { practice: true })),
];
export const byId = Object.fromEntries(QUESTIONS.map(q => [q.id, q]));
