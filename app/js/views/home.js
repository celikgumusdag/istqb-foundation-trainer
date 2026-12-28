import { CHAPTERS, LOS, EXAM, chapterTotal, chapterOf } from '../data/syllabus.js';
import { LESSONS } from '../data/lessons.js';
import { mastery, status, dayNumber, dueCards, FIXED_EXAMS } from '../engine.js';
import { GLOSSARY } from '../data/glossary.js';
import { state, persistent, backup, restore, reset } from '../store.js';
import { sectionOf } from './learn.js';
import { examName, bestScore, examMeter } from './exam.js';
import { art } from '../art.js';
import { plural, chev, segments, pips } from '../ui.js';

let ask = false, note = '', front = 0;
const los = n => Object.keys(LOS).filter(lo => chapterOf(lo) === n);
const states = n => los(n).map(lo => status(state.los[lo]));
const secure = n => states(n).filter(s => s === 'secure').length;
const firstOpen = n => LESSONS[n].findIndex((_, i) => !state.read[`${n}.${i}`]);
/** The chapter to put on top: the first with unread notes, else the weakest one. */
const suggested = m => CHAPTERS.find(c => firstOpen(c.n) >= 0)?.n || CHAPTERS.reduce((a, c) => m[c.n] < m[a.n] ? c : a).n;

const place = n => { const d = (n - front + 6) % 6; return `--d:${d};--k:${Math.abs(n - front)}`; };
const kind = n => { const d = (n - front + 6) % 6; return d === 0 ? 'front' : d === 5 ? 'gone' : d > 2 ? 'under' : ''; };
function card({ n, title }) {
  const i = Math.max(0, firstOpen(n)), all = firstOpen(n) < 0, begun = LESSONS[n].some((_, k) => state.read[`${n}.${k}`]) || states(n).some(s => s !== 'none');
  return `<article class="dcard ch${n} ${kind(n)}" id="dc${n}" style="${place(n)}"><button class="spine" data-act="pick" data-v="${n}" aria-label="Show chapter ${n}, ${title}"><b>${n}</b><span class="vt">${title}</span>${pips(states(n))}${art(n)}</button>
  <div class="face"><p>Chapter ${n}, ${title}</p><h2>${LESSONS[n][i].t}</h2>${art(n)}<div class="low"><p>${secure(n)} of ${los(n).length} objectives secure</p>${pips(states(n))}<a class="btn" href="#learn-${n}-${i + 1}">${all ? 'Read again' : begun ? 'Continue studying' : 'Start studying'}${chev}</a></div></div></article>`;
}
export function view() {
  const m = mastery(state.los), used = Object.keys(state.los).length;
  if (!front) front = suggested(m);
  const sum = CHAPTERS.reduce((a, c) => a + Math.round(m[c.n] * chapterTotal(c)), 0), left = EXAM.pass - sum;
  const running = state.exam && !state.exam.done ? ['#exam', `Continue ${examName(state.exam.key).toLowerCase()}`] : state.practice && !state.practice.done ? ['#practice', 'Continue your questions'] : null;
  const weak = Object.keys(LOS).filter(lo => status(state.los[lo]) === 'review'), due = dueCards(state.cards, GLOSSARY.map(g => g[0]), dayNumber()).length;
  const count = s => Object.keys(LOS).filter(lo => status(state.los[lo]) === s).length;
  const nextExam = Array.from({ length: FIXED_EXAMS }, (_, i) => i + 1).find(k => bestScore(k) == null) || 0;
  return `<div class="wrap home"><section class="ready"><h1>${!used ? 'Prepare for the ISTQB® Foundation Level exam' : left > 0 ? `${plural(left, 'point')} to the pass mark` : 'You are past the pass mark'}</h1>
    ${segments(sum)}<div class="ends"><span><b>${sum} of 40</b> points ready</span><span class="pm">Pass mark 26</span></div>${used ? '' : '<p class="soft">Builds up as you answer questions.</p>'}</section>
  ${running ? `<a class="btn main resume" href="${running[0]}">${running[1]}${chev}</a>` : ''}
  <section class="deck" id="deck" data-swipe aria-label="Chapter cards">${CHAPTERS.map(card).join('')}</section>
  <section class="sums"><h2>Objectives secure, by chapter</h2><div class="chips">${CHAPTERS.map(c => `<button id="chip${c.n}" class="ch${c.n}" data-act="pick" data-v="${c.n}" aria-pressed="${c.n === front}" aria-label="Chapter ${c.n}, ${c.title}: ${secure(c.n)} of ${los(c.n).length} secure"><span><b>${c.n}</b><i class="mini"><i style="width:${secure(c.n) / los(c.n).length * 100}%"></i></i></span>${secure(c.n)}/${los(c.n).length}</button>`).join('')}</div>
   <p class="key">${[['secure', 'Secure'], ['review', 'Needs review'], ['started', 'Started'], ['none', 'Not practiced']].map(([s, t]) => `<span><i class="pip ${s}"></i>${t} <b>${count(s)}</b></span>`).join('')}</p></section>
  <div class="cols"><section><h2>Practice exams</h2><div class="slim">${Array.from({ length: FIXED_EXAMS }, (_, i) => i + 1).map(k => { const b = bestScore(k); return `<a class="xcard" href="#exam"><b>Practice exam ${k}</b>${b == null ? '<span class="big0">–</span>' : `<span class="big0">${b}<small>/40</small></span>`}${examMeter(b)}<span class="${b == null ? 'soft' : b >= EXAM.pass ? 'pass' : 'fail'}">${b == null ? 'Not taken' : b >= EXAM.pass ? 'Passed' : 'Not passed'}</span></a>`; }).join('')}</div></section>
  <section><h2>Next steps</h2><ul class="list">
   ${weak.length ? `<li><a class="go" href="#learn-${sectionOf(weak[0])}"><span class="grow"><b>Review ${plural(weak.length, 'objective')}</b><small>Start with ${LOS[weak[0]][1]}</small></span>${chev}</a></li>` : ''}
   <li><a class="go" href="#exam"><span class="grow"><b>${nextExam ? `Take practice exam ${nextExam}` : 'Take a random exam'}</b><small>40 questions, pass mark 26</small></span>${chev}</a></li>
   <li><a class="go" href="#cards-review"><span class="grow"><b>Review glossary terms</b><small>${due ? `${plural(due, 'term')} due today` : 'Nothing due today'}</small></span>${chev}</a></li></ul></section></div>
  <section>${persistent ? '' : '<p class="soft" style="margin-bottom:8px">This browser blocks storage, so progress is lost when you close the page. Copy a backup code first.</p>'}
   <details><summary>Transfer or reset progress</summary><div style="padding:8px 0 20px;display:grid;gap:14px;justify-items:start">
    <button id="copy" data-act="copy">Copy backup code</button><label for="code">Paste a backup code from another device</label><textarea id="code" rows="3"></textarea><button id="restore" data-act="restore">Restore</button>
    ${ask ? `<div class="ask"><b>Delete all progress on this device?</b>This cannot be undone.<div class="row"><button class="main" id="reset-yes" data-act="reset-yes">Delete progress</button><button id="reset-no" data-act="reset-no">Keep it</button></div></div>` : '<button id="reset" data-act="reset">Reset progress</button>'}
   </div></details><p role="status">${note}</p></section>
  <p class="foot">Unofficial study aid, not affiliated with ISTQB®. Original questions based on the CTFL v4.0.1 syllabus.</p></div>`;
}
/** Move the deck in place, so the cards can slide instead of being redrawn. */
function pick(n) {
  front = n;
  for (const c of CHAPTERS) {
    const el = document.getElementById(`dc${c.n}`); el.className = `dcard ch${c.n} ${kind(c.n)}`; el.style.cssText = place(c.n);
    document.getElementById(`chip${c.n}`).setAttribute('aria-pressed', c.n === n);
  }
  return 'skip';
}
export const actions = {
  pick: v => pick(+v), swipe: v => pick((front - 1 + +v + 6) % 6 + 1),
  copy: async () => { try { await navigator.clipboard.writeText(backup()); note = 'Backup code copied.'; } catch { note = 'Copying was blocked. Select the code in the box above and copy it yourself.'; queueMicrotask(() => { const t = document.getElementById('code'); if (t) { t.closest('details').open = true; t.value = backup(); } }); } },
  restore: () => { note = restore(document.getElementById('code').value) ? 'Progress restored.' : 'That is not a valid backup code. Nothing was changed.'; front = 0; },
  reset: () => { ask = true; }, 'reset-no': () => { ask = false; }, 'reset-yes': () => { ask = false; reset(); front = 0; note = 'Progress deleted.'; },
};
export const leave = () => { ask = false; note = ''; front = 0; };
