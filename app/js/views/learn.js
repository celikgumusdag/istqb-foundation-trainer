import { CHAPTERS, LOS, chapterTotal, kOf } from '../data/syllabus.js';
import { LESSONS } from '../data/lessons.js';
import { EXAMPLES } from '../data/examples.js';
import { FIGURES } from '../figures.js';
import { state } from '../store.js';
import { startPractice } from './practice.js';
import { art } from '../art.js';
import { plural } from '../ui.js';

const tick = '<svg viewBox="0 0 24 24" role="img" aria-label="Read"><path d="M4 13l5 5L20 6"/></svg>';
const example = key => { const [title, steps] = EXAMPLES[key]; return `<section class="case"><h3><small>Worked example</small>${title}</h3><ol>${steps.map(t => `<li>${t}</li>`).join('')}</ol></section>`; };
/** Route part "chapter-section" where an objective is taught. */
export const sectionOf = lo => `${lo[0]}-${LESSONS[lo[0]].findIndex(s => s.los.includes(lo)) + 1}`;

/** #learn lists chapters, #learn-4 opens a chapter, #learn-4-2 its second section. */
export function view(n, part = 1) {
  const c = CHAPTERS[n - 1];
  if (!c) return `<div class="wrap"><div class="head"><h1>Study</h1><p>Concise notes for all 64 learning objectives, in syllabus order. Chapters 4 and 5 carry half of the points.</p></div>
    <div class="lib">${CHAPTERS.map(c => { const S = LESSONS[c.n], read = S.filter((_, i) => state.read[`${c.n}.${i}`]).length;
      return `<a class="book ch${c.n}" href="#learn-${c.n}">${art(c.n)}<b>${c.n}</b><span><strong>${c.title}</strong>${plural(chapterTotal(c), 'exam question')}, ${read} of ${S.length} sections read</span></a>`; }).join('')}</div>
    <section><h2>What the K-levels ask of you</h2><table class="t"><tr><th>Level</th><th>What you do in the exam</th><th>Questions</th></tr><tr><td><b>K1</b></td><td>Remember: recognize or recall a term or fact</td><td>8</td></tr><tr><td><b>K2</b></td><td>Understand: explain, compare, classify, give examples</td><td>24</td></tr><tr><td><b>K3</b></td><td>Apply: use a technique on a given case, often with a calculation</td><td>8</td></tr></table></section></div>`;
  const S = LESSONS[n], i = Math.min(S.length, Math.max(1, +part || 1)) - 1, s = S[i], end = i === S.length - 1;
  return `<div class="wrap mid ch${n}"><div class="cover">${art(n)}<a class="back" href="#learn">All chapters</a><h1>${c.title}</h1><p>Chapter ${n}, ${chapterTotal(c)} of 40 exam questions: ${Object.entries(c.blueprint).map(([k, v]) => `${v} at K${k}`).join(', ')}</p></div>
  <div class="tabs" role="navigation" aria-label="Sections">${S.map((x, k) => `<a href="#learn-${n}-${k + 1}" ${k === i ? 'aria-current="true"' : ''}>${x.t}${state.read[`${n}.${k}`] ? tick : ''}</a>`).join('')}</div>
  <article class="note"><h2>${s.t}</h2><ul>${s.p.map(p => `<li><span>${p.replaceAll('. <b>', '.</span><span><b>')}</span></li>`).join('')}</ul>${FIGURES[`${n}.${i}`] || ''}${example(`${n}.${i}`)}
  <div class="tip"><b>Common exam mistake</b>${s.trap}</div>
  <div class="row"><button id="section" class="main" data-act="section" data-v="${s.los.join(',')}">Practice this section</button>${end && +n === 6 ? '<a class="btn" href="#exam">Go to practice exams</a>' : `<button id="onward" data-act="onward" data-v="${n}.${i}">${end ? 'Next chapter' : 'Next section'}</button>`}</div>
  <details><summary>Learning objectives covered</summary><div class="los" style="padding-bottom:14px">${s.los.map(l => `<span>FL-${l} (K${kOf(l)}) ${LOS[l][1]}</span>`).join('')}</div></details></article></div>`;
}
const markRead = lo => { const [n, i] = sectionOf(lo).split('-'); state.read[`${n}.${i - 1}`] = 1; };
export const actions = {
  onward: v => { const [n, i] = v.split('.').map(Number); state.read[v] = 1; location.hash = i + 1 < LESSONS[n].length ? `learn-${n}-${i + 2}` : `learn-${n + 1}`; },
  section: v => { const los = v.split(','); markRead(los[0]); startPractice(q => los.includes(q.lo), 99); location.hash = 'practice'; },
};
