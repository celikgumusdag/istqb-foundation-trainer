import { questionOf, optionsOf, isRight } from './engine.js';
import { LOS, kOf, chapterOf } from './data/syllabus.js';
import { rangeLine } from './art.js';
import { state } from './store.js';

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
export const meter = x => `<div class="meter"><i style="width:${Math.round(x * 100)}%"></i></div>`;
export const plural = (n, w) => `${n} ${w}${n === 1 ? '' : 's'}`;
export const clock = ms => { const s = Math.max(0, Math.ceil(ms / 1000)); return `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`; };
export const chip = (act, val, on, label) => `<button id="${act}-${val}" data-act="${act}" data-v="${val}" aria-pressed="${on}">${label}</button>`;
export const chev = '<svg class="chev" viewBox="0 0 24 24" aria-hidden="true"><path d="M9 5l7 7-7 7"/></svg>';
export const close = '<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l14 14M19 5L5 19"/></svg>';
export const day = t => new Date(t).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });

/** Readiness as 40 segments: reached, still needed for the pass mark, and the rest. */
export const segments = (n, pass = 26) => `<div class="segs" role="img" aria-label="${n} of 40 points, pass mark ${pass}">${Array.from({ length: 40 }, (_, i) => `<i class="${i < n ? 'on' : i < pass ? 'need' : ''}"></i>`).join('')}</div>`;
export const pips = list => `<span class="pips" aria-hidden="true">${list.map(s => `<i class="pip ${s}"></i>`).join('')}</span>`;
export const chapterIn = it => chapterOf(questionOf(it).lo);

/** Question card with lettered options below. With reveal on, options are locked and the card explains. */
export function questionHtml(it, { reveal = false, meta = true, key = 'o' } = {}) {
  const q = questionOf(it);
  return `<div class="qcard ${meta || reveal ? 'ch' + chapterOf(q.lo) : ''}">${meta ? `<p class="meta">FL-${q.lo} ${LOS[q.lo][1]} (K${kOf(q.lo)})</p>` : ''}<div class="stem">${q.q}</div>${reveal ? whyHtml(it, key === 'o' ? 'why' : '') : ''}</div>
  <div class="opts ${q.right.length > 1 ? 'multi' : ''}" role="group" aria-label="Answers">${optionsOf(it).map((o, n) => {
    const on = it.ans.includes(o.i), cls = reveal ? (o.ok ? 'good' : on ? 'bad' : '') : '';
    const tag = !reveal ? '' : o.ok ? 'Correct' : on ? 'Your answer' : '';
    return `<button id="${key}${n}" class="${cls}" data-act="answer" data-v="${o.i}" aria-pressed="${on}" ${reveal ? 'disabled' : ''}><span class="b">${'ABCDE'[n]}</span><span>${o.text}${reveal && q.x && !o.ok ? `<small class="reason">${q.x[o.i - q.right.length]}</small>` : ''}</span>${tag ? `<em>${tag}</em>` : ''}</button>`;
  }).join('')}</div>`;
}
export const whyHtml = (it, id = '') => `<div class="why ${isRight(it) ? '' : 'x'}" ${id ? `id="${id}" role="status"` : ''}><b class="v">${isRight(it) ? 'Correct' : it.ans.length ? 'Incorrect' : 'Not answered'}</b>${questionOf(it).f ? rangeLine(questionOf(it).f) : ''}<p>${questionOf(it).e}</p></div>`;

export function toggleAnswer(it, i) {
  const max = questionOf(it).right.length;
  if (max === 1) it.ans = [i];
  else if (it.ans.includes(i)) it.ans = it.ans.filter(x => x !== i);
  else if (it.ans.length < max) it.ans = [...it.ans, i];
}
export const markBtn = it => it.id ? `<button id="mark" class="link" data-act="mark" data-v="${it.id}" aria-pressed="${!!state.marks[it.id]}" aria-label="Bookmark question"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M6 3h12v18l-6-5-6 5z"/></svg></button>` : '';
