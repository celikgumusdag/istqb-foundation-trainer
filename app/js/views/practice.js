import { CHAPTERS, chapterOf } from '../data/syllabus.js';
import { QUESTIONS } from '../data/questions.js';
import { DRILLS } from '../generators.js';
import { shuffle, toItem, questionOf, isRight, GEN_LO, PRACTICE } from '../engine.js';
import { state, record } from '../store.js';
import { questionHtml, toggleAnswer, chip, markBtn, meter, plural, close, chapterIn } from '../ui.js';

const FROM = { all: ['All questions', () => true], new: ['Not answered yet', q => !state.seen[q.id]], wrong: ['Incorrect', q => state.seen[q.id]?.ok === 0], saved: ['Bookmarked', q => state.marks[q.id]] };
// New questions come from the practice pool only; mistakes and bookmarks may also come from exams already sat.
const pool = from => from === 'wrong' || from === 'saved' ? QUESTIONS : PRACTICE;
const inScope = q => !state.set.scope.length || state.set.scope.includes(chapterOf(q.lo));

export function startPractice(filter, count, from = PRACTICE) {
  // Least-seen questions first, so repeated sessions work through the whole bank.
  const qs = shuffle(from.filter(filter)).sort((a, b) => (state.seen[a.id]?.n || 0) - (state.seen[b.id]?.n || 0)).slice(0, count);
  if (qs.length) state.practice = { items: shuffle(qs).map(q => toItem(q)), i: 0, done: false };
}
export function startDrill(id) { state.practice = { drill: id, items: [toItem(DRILLS.find(d => d.id === id).make(Math.random))], i: 0, done: false }; }

const setup = () => {
  const s = state.set, n = Object.fromEntries(Object.entries(FROM).map(([k, [, f]]) => [k, pool(k).filter(q => inScope(q) && f(q)).length]));
  return `<div class="wrap mid"><div class="head"><h1>Practice questions</h1><p>Original exam-style questions, explained option by option. The numbered exams use their own questions, so practice does not spoil them.</p></div><div class="stack">
  <fieldset><legend>Chapters</legend><div class="tiles">${CHAPTERS.map(c => `<button id="scope-${c.n}" class="ch${c.n}" data-act="scope" data-v="${c.n}" aria-pressed="${!s.scope.length || s.scope.includes(c.n)}"><b>${c.n}</b><span>${c.title}<small>${PRACTICE.filter(q => chapterOf(q.lo) === c.n).length} questions</small></span></button>`).join('')}</div></fieldset>
  <fieldset><legend>Selection</legend><div class="seg">${Object.entries(FROM).map(([k, [t]]) => chip('from', k, s.from === k, `${t} (${n[k]})`)).join('')}</div></fieldset>
  <fieldset><legend>Number of questions</legend><div class="seg">${[10, 20, 40, 999].map(x => chip('count', x, s.count === x, x === 999 ? 'All' : x)).join('')}</div></fieldset>
  ${n[s.from] ? `<div><button id="go" class="main" data-act="go">Start ${plural(Math.min(s.count, n[s.from]), 'question')}</button></div>` : `<p>${{ all: '', new: 'You have answered every question in these chapters.', wrong: 'No open mistakes in these chapters.', saved: 'No bookmarks yet. Use the bookmark on a question to keep it for later.' }[s.from]}</p>`}
  <section><h2>Calculation exercises</h2><p class="sub">Eight exam questions are at K3 and ask you to apply a technique. These exercises use new numbers every time and show the working.</p><ul class="list">${DRILLS.map(d => { const h = state.los[GEN_LO[d.id]]; return `<li><div class="it"><span class="grow"><b>${d.name}</b><small>${d.hint}${h ? `, ${h.filter(Boolean).length} of last ${h.length} correct` : ''}</small></span><button id="d-${d.id}" data-act="drill" data-v="${d.id}" aria-label="Start ${d.name}">Start</button></div></li>`; }).join('')}</ul></section></div></div>`;
};
const plain = q => q.replace(/<div.*?<\/div>/gs, ' ').replace(/<[^>]+>/g, ' ').trim();
const summary = p => {
  const done = p.items.filter(i => i.checked), ok = done.filter(isRight).length, bad = done.filter(i => !isRight(i));
  return `<div class="wrap mid"><div class="head"><h1>Session result</h1></div><div class="report"><div class="fig0">${ok} <span>of ${done.length} correct</span></div><p class="soft">${!done.length ? 'No question was answered.' : bad.length ? 'Go through the explanations below, then retry the questions you missed.' : 'Every answer was correct.'}</p></div>
  <div class="row">${p.drill ? `<button id="again" class="main" data-act="drill" data-v="${p.drill}">Repeat exercise</button>` : ''}${bad.some(i => i.id) ? '<button id="retry" class="main" data-act="retry">Retry mistakes</button>' : ''}<button id="${p.drill ? 'all' : 'again'}" data-act="close">${p.drill ? 'All questions' : 'New session'}</button><a class="btn" href="#home">Overview</a></div>
  ${bad.length ? `<section><h2 style="margin-bottom:12px">Incorrect answers</h2>${bad.map((it, k) => { const t = plain(questionOf(it).q); return `<details><summary>${t.length > 90 ? t.slice(0, t.lastIndexOf(' ', 88)) + '…' : t}</summary><div style="padding:10px 0 26px">${questionHtml(it, { reveal: true, key: `s${k}o` })}</div></details>`; }).join('')}</section>` : ''}</div>`;
};
export const focused = () => !!state.practice && !state.practice.done;
export function view() {
  const p = state.practice;
  if (!p) return setup();
  if (p.done) return summary(p);
  const it = p.items[p.i], last = !p.drill && p.i === p.items.length - 1, need = questionOf(it).right.length, done = p.items.filter(i => i.checked);
  return `<div class="session ch${chapterIn(it)}"><div class="bar"><div><button id="end" class="link" data-act="end" aria-label="End session">${close}</button>${p.drill ? `<span style="flex:1">${DRILLS.find(d => d.id === p.drill).name}</span><span class="soft">${done.filter(isRight).length} of ${done.length}</span>` : `<span>${p.i + 1} of ${p.items.length}</span>${meter((p.i + (it.checked ? 1 : 0)) / p.items.length)}`}${markBtn(it)}</div></div>
  <h1 hidden>Practice question</h1><div class="q">${questionHtml(it, { reveal: it.checked })}</div>
  <div class="dock"><div class="row"><span class="soft">${!it.checked && need > 1 ? `${it.ans.length} of ${need} chosen` : ''}</span>${it.checked ? `<button id="next" class="main" data-act="next">${last ? 'See result' : 'Next question'}</button>` : `<button id="check" class="main" data-act="check" ${it.ans.length < need ? 'disabled' : ''}>Check answer</button>`}</div></div></div>`;
}
export const actions = {
  scope: v => { const s = state.set, all = CHAPTERS.map(c => c.n), now = s.scope.length ? s.scope : all; v = +v; const next = now.includes(v) ? now.filter(x => x !== v) : [...now, v]; s.scope = next.length === all.length ? [] : next.length ? next : now; },
  from: v => { state.set.from = v; }, count: v => { state.set.count = +v; },
  go: () => { startPractice(q => inScope(q) && FROM[state.set.from][1](q), state.set.count, pool(state.set.from)); return 'top'; },
  answer: v => { const p = state.practice, it = p.items[p.i]; if (!it.checked) toggleAnswer(it, +v); },
  check: () => { const p = state.practice, it = p.items[p.i]; if (it.checked || it.ans.length < questionOf(it).right.length) return; it.checked = true; record(questionOf(it), isRight(it)); return 'why'; },
  next: () => {
    const p = state.practice;
    if (p.drill) { p.items = [...p.items, toItem(DRILLS.find(d => d.id === p.drill).make(Math.random))].slice(-30); p.i = p.items.length - 1; }
    else if (p.i < p.items.length - 1) p.i++; else p.done = true;
    return 'top';
  },
  mark: v => { state.marks[v] ? delete state.marks[v] : state.marks[v] = 1; },
  end: () => { state.practice.done = true; return 'top'; },
  close: () => { state.practice = null; return 'top'; },
  drill: v => { startDrill(v); return 'top'; },
  retry: () => { const ids = state.practice.items.filter(i => i.checked && !isRight(i)).map(i => i.id); startPractice(q => ids.includes(q.id), 99, QUESTIONS); return 'top'; },
};
export function key(k) {
  const p = state.practice; if (!p || p.done) return;
  return p.items[p.i].checked ? (k === 'Enter' ? 'next' : null) : k === 'Enter' ? 'check' : null;
}
