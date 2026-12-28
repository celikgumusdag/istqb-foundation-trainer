import { CHAPTERS, EXAM } from '../data/syllabus.js';
import { buildExam, buildFixed, FIXED_EXAMS, score, questionOf, isRight } from '../engine.js';
import { state, record } from '../store.js';
import { questionHtml, segments, toggleAnswer, chip, meter, clock, plural, close, day } from '../ui.js';

let asking = false;
const answered = it => it.ans.length === questionOf(it).right.length;
export const examName = k => k > 0 ? `Practice exam ${k}` : 'Random exam';
export const bestScore = k => { const r = state.exams.filter(e => (e.key || 0) === k).map(e => e.right); return r.length ? Math.max(...r) : null; };
/** Score out of 40 with a line at the pass mark. */
export const examMeter = n => `<span class="xm"><i class="${n >= EXAM.pass ? 'ok' : ''}" style="width:${(n || 0) / 40 * 100}%"></i></span>`;
const start = () => {
  const row = (k, text) => { const b = bestScore(k); return `<div class="xcard"><b>${examName(k)}</b>${b == null ? `<span class="soft">${text}</span>` : `<span class="big0">${b}<small>/40</small></span>${examMeter(b)}<span class="${b >= EXAM.pass ? 'pass' : 'fail'}">Best score, ${b >= EXAM.pass ? 'passed' : 'not passed'}</span>`}<button id="begin-${k}" class="${k === 1 && b == null ? 'main' : ''}" data-act="begin" data-v="${k}" aria-label="Start ${examName(k)}">${b == null ? 'Start' : 'Take again'}</button></div>`; };
  return `<div class="wrap"><div class="head"><h1>Practice exams</h1><p>Full exams with the official number of questions per chapter and K-level. Answers and explanations follow in the score report.</p></div>
 <fieldset><legend>Time limit</legend><div class="seg">${chip('minutes', EXAM.minutes, state.set.minutes === EXAM.minutes, '60 minutes')}${chip('minutes', EXAM.extraMinutes, state.set.minutes === EXAM.extraMinutes, '75 minutes')}</div><p class="sub">75 minutes applies when the exam is not in your native language.</p></fieldset>
 <section><h2>Choose an exam</h2><div class="exams">${Array.from({ length: FIXED_EXAMS }, (_, i) => row(i + 1, '40 questions that practice mode never shows')).join('')}${row(0, 'A new mix from the practice questions, with fresh calculations')}</div><p class="sub">The clock keeps running if you leave the page. Your answers are kept.</p></section>
 ${state.exams.length ? `<section><h2>Your results</h2><table class="t"><tr><th>Exam</th><th>Score</th><th>Result</th></tr>${state.exams.slice(-8).reverse().map(e => `<tr><td>${examName(e.key)}<small>${day(e.at)}</small></td><td>${e.right}/40</td><td class="${e.right >= EXAM.pass ? 'pass">Passed' : 'fail">Not passed'}</td></tr>`).join('')}</table></section>` : ''}
 <section><h2>Exam format</h2><table class="t"><tr><th>Chapter</th><th class="r">K1</th><th class="r">K2</th><th class="r">K3</th><th>Total</th></tr>${CHAPTERS.map(c => `<tr><td>${c.n}. ${c.title}</td>${[1, 2, 3].map(k => `<td class="r">${c.blueprint[k] || '–'}</td>`).join('')}<td>${Object.values(c.blueprint).reduce((a, b) => a + b)}</td></tr>`).join('')}<tr><td><b>Total, 26 needed to pass</b></td><td class="r">8</td><td class="r">24</td><td class="r">8</td><td><b>40</b></td></tr></table></section></div>`;
};
const map = (x, reveal) => `<div class="map">${x.items.map((it, i) => `<button id="m${i}" data-act="goto" data-v="${i}" class="${reveal ? (isRight(it) ? 'good' : 'bad') : answered(it) ? 'on' : ''} ${!reveal && i === x.i ? 'cur' : ''} ${it.flag ? 'fl' : ''}" aria-label="Question ${i + 1}, ${reveal ? (isRight(it) ? 'correct' : 'wrong') : answered(it) ? 'answered' : 'open'}${it.flag ? ', flagged' : ''}">${i + 1}</button>`).join('')}</div>`;

function running(x) {
  const it = x.items[x.i], need = questionOf(it).right.length, open = x.items.filter(i => !answered(i)).length, fl = x.items.filter(i => i.flag).length;
  return `<div class="session"><h1 hidden>${examName(x.key)}</h1><div class="bar"><div><a class="btn link" id="leave" href="#home" aria-label="Leave, the clock keeps running">${close}</a><span id="pos">${x.i + 1} of 40</span>${meter((40 - open) / 40)}<span class="timer" id="timer" role="timer">${clock(x.end - Date.now())}</span></div></div>
  <div class="two"><div class="q">${questionHtml(it, { meta: false })}${need > 1 ? `<p class="meta" style="margin-top:14px">${it.ans.length} of ${need} chosen. Select a chosen answer again to clear it.</p>` : ''}</div>
  <section class="sheet"><h3>Question overview</h3>${map(x)}<div class="row"><span class="soft">${open} open${fl ? `, ${fl} flagged` : ''}</span><button id="hand" style="margin-left:auto" data-act="submit">Finish exam</button></div></section></div>
  <div class="dock"><div>${asking ? `<div class="ask"><b>Finish the exam?</b>${open ? `${plural(open, 'question')} still open.` : 'All questions are answered.'}${fl ? ` ${fl} flagged.` : ''}<div class="row"><button id="yes" class="main" data-act="submit-yes">Finish and score</button><button id="no" data-act="submit-no">Keep working</button></div></div>` : ''}
  <div class="row"><button id="prev" data-act="prev" ${x.i ? '' : 'disabled'}>Previous</button><button id="flag" data-act="flag" aria-pressed="${it.flag}">${it.flag ? 'Flagged' : 'Flag'}</button>${x.i < 39 ? '<button id="next" class="main" style="min-width:110px" data-act="next">Next</button>' : '<button id="next" class="main" style="min-width:110px" data-act="submit">Finish</button>'}</div></div></div></div>`;
}
function result(x) {
  const s = score(x.items), line = (name, r, cls = '') => `<tr class="${cls}"><td>${name}</td><td>${meter(r.right / r.total)}</td><td>${r.right} of ${r.total}</td></tr>`;
  return `<div class="wrap mid"><div class="head"><h1>Score report</h1><p>${examName(x.key)}, ${day(x.start)}</p></div>
  <div class="report ${s.passed ? 'ch4' : ''}"><div><p class="state">${s.passed ? 'Passed' : 'Not passed'}</p><div class="fig0" id="score">${s.right} <span>of 40</span></div></div><div class="full">${segments(s.right)}</div><dl><dt>Pass mark</dt><dd>26 points (65%)</dd><dt>Your score</dt><dd>${Math.round(s.right / 40 * 100)}%, ${s.right === 26 ? 'exactly the pass mark' : `${Math.abs(s.right - 26)} ${s.passed ? 'above' : 'below'} the pass mark`}</dd><dt>Time used</dt><dd>${clock(x.used)} minutes</dd>${x.before == null ? '' : `<dt>Seen before</dt><dd>${x.before ? `${plural(x.before, 'question')} of 40, so this score may flatter you` : 'None, all 40 were new to you'}</dd>`}</dl></div>
  <div class="row"><button id="new" class="main" data-act="new">All practice exams</button><a class="btn" href="#home">Overview</a></div>
  <section><h2>Result by chapter</h2><table class="t"><tr><th>Chapter</th><th></th><th>Correct</th></tr>${CHAPTERS.map(c => line(`<a href="#learn-${c.n}">${c.n}. ${c.title}</a>`, s.chapters[c.n], `ch${c.n}`)).join('')}</table></section>
  <section><h2>Result by K-level</h2><table class="t"><tr><th>Level</th><th></th><th>Correct</th></tr>${[[1, 'K1 Remember'], [2, 'K2 Understand'], [3, 'K3 Apply']].map(([k, t]) => line(t, s.levels[k])).join('')}</table></section>
  <section><h2>Answers and explanations</h2><p class="sub">Select a question number.</p>${map(x, true)}
  <div id="review">${x.open == null ? '' : `<h3 style="margin:26px 0 12px">Question ${x.open + 1}</h3>${questionHtml(x.items[x.open], { reveal: true })}`}</div></section></div>`;
}
export const focused = () => !!state.exam && !state.exam.done;
export const view = () => { const x = state.exam; return !x ? start() : x.done ? result(x) : running(x); };

export function finish() {
  const x = state.exam; if (!x || x.done) return;
  x.done = true; asking = false; x.used = Math.min(Date.now(), x.end) - x.start;
  x.items.forEach(it => record(questionOf(it), isRight(it)));
  state.exams = [...state.exams, { at: Date.now(), key: x.key || 0, right: score(x.items).right, used: x.used }].slice(-50);
}
/** Called every second; returns true when the page must be redrawn. */
export function tick() {
  const x = state.exam; if (!x || x.done) return false;
  const left = x.end - Date.now(), el = document.getElementById('timer');
  if (left <= 0) { finish(); return true; }
  if (el) { el.textContent = clock(left); el.classList.toggle('late', left < 3e5); }
  return false;
}
const move = d => { const x = state.exam; x.i = Math.min(39, Math.max(0, x.i + d)); asking = false; return 'top'; };
export const actions = {
  minutes: v => { state.set.minutes = +v; },
  begin: k => { const t = Date.now(); const items = +k ? buildFixed(+k) : buildExam(state.seen);
    state.exam = { key: +k, items, before: items.filter(it => state.seen[it.id]).length, i: 0, start: t, end: t + state.set.minutes * 6e4, done: false }; return 'top'; },
  answer: v => { const x = state.exam; if (x && !x.done) toggleAnswer(x.items[x.i], +v); },
  next: () => move(1), prev: () => move(-1),
  flag: () => { const x = state.exam, it = x.items[x.i]; it.flag = !it.flag; },
  goto: v => { const x = state.exam; if (x.done) { x.open = +v; return 'review'; } x.i = +v; asking = false; return 'top'; },
  submit: () => { asking = true; return 'yes'; }, 'submit-no': () => { asking = false; },
  'submit-yes': () => { finish(); return 'top'; }, new: () => { state.exam = null; return 'top'; },
};
export function key(k) {
  const x = state.exam; if (!x || x.done || asking) return;
  return { ArrowRight: x.i < 39 && 'next', Enter: x.i < 39 && 'next', ArrowLeft: 'prev', f: 'flag' }[k];
}
export const leave = () => { asking = false; };
