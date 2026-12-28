import { GLOSSARY } from '../data/glossary.js';
import { CHAPTERS } from '../data/syllabus.js';
import { dueCards, reviewCard, dayNumber, shuffle } from '../engine.js';
import { state } from '../store.js';
import { plural, esc, meter } from '../ui.js';

const SORTED = [...GLOSSARY].sort((a, b) => a[0].localeCompare(b[0])), terms = SORTED.map(g => g[0]);
let queue = null, total = 0, open = false, find = '', chapter = 0;
const due = () => dueCards(state.cards, terms, dayNumber()).length;
const fill = () => { queue = shuffle(dueCards(state.cards, terms, dayNumber())).slice(0, 15); total = queue.length; open = false; };
const shown = () => SORTED.filter(g => (!chapter || g[2] === chapter) && `${g[0]} ${g[1]}`.toLowerCase().includes(find.trim().toLowerCase()));

/** Mark the searched text. Terms are plain text, so escaping first keeps the markup safe. */
const hit = text => {
  const f = find.trim(), i = f ? text.toLowerCase().indexOf(f.toLowerCase()) : -1;
  return i < 0 ? esc(text) : `${esc(text.slice(0, i))}<mark>${esc(text.slice(i, i + f.length))}</mark>${esc(text.slice(i + f.length))}`;
};
function listHtml() {
  const groups = {};
  for (const g of shown()) (groups[g[0][0].toUpperCase()] ||= []).push(g);
  return Object.entries(groups).map(([letter, gs]) => `<section class="letter"><h2>${letter}</h2><dl>${gs.map(([t, d, c]) =>
    `<div><dt>${hit(t)}</dt><dd>${hit(d)}</dd><dd class="ref ch${c}"><a href="#learn-${c}">Chapter ${c}</a></dd></div>`).join('')}</dl></section>`).join('')
    || '<p class="none">No term matches. Try a shorter word or choose all chapters.</p>';
}
const count = () => plural(shown().length, 'term');

const browse = () => `<div class="finder"><label class="search"><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="11" cy="11" r="6.500"/><path d="M16 16l5 5"/></svg><input id="find" type="search" data-input="find" placeholder="Search terms and definitions" aria-label="Search terms and definitions" value="${esc(find)}"></label>
  <select id="chapter" data-change="chapter" aria-label="Chapter"><option value="0">All chapters</option>${CHAPTERS.map(c => `<option value="${c.n}" ${chapter === c.n ? 'selected' : ''}>${c.n}. ${c.title}</option>`).join('')}</select></div>
  <p class="count" id="count" role="status">${count()}</p><div id="terms">${listHtml()}</div>`;

function review() {
  if (!queue) fill();
  const g = GLOSSARY.find(g => g[0] === queue[0]), left = due(), learned = terms.filter(t => state.cards[t]?.box >= 3).length;
  const foot = `<p class="sub">Terms you know return after 1, 3, 7 and 21 days. ${learned} of ${terms.length} learned.</p>`;
  if (!g) return `<div class="recall"><p class="ask1">${total ? 'Round finished' : 'Nothing due today'}</p><p class="def">${left ? `${plural(left, 'more term')} due today.` : 'You are up to date. The next terms return on a later day.'}</p><div class="acts">${left ? '<button id="more" class="main" data-act="more">Start next round</button>' : '<a class="btn" href="#cards">Browse all terms</a>'}</div></div>${foot}`;
  return `<div class="round"><span>${total - queue.length + 1} of ${total}</span>${meter((total - queue.length) / total)}</div>
  <div class="recall ch${g[2]}"><p class="where">Chapter ${g[2]}, ${CHAPTERS[g[2] - 1].title}</p><p class="ask1">${g[0]}</p>${open ? `<p class="def" id="def">${g[1]}</p>` : '<p class="def soft">Say the definition in your own words before you look.</p>'}
   <div class="acts">${open ? '<button id="again" data-act="again">Ask me again</button><button id="knew" class="main" data-act="knew">I knew it</button>' : '<button id="card" class="main" data-act="flip">Show definition</button>'}</div></div>${foot}`;
}
/** Term quiz: a definition and four terms from the same chapter, the way the exam asks for keywords. */
let quiz = null, asked = 0, right = 0;
const draw = () => {
  const g = shuffle(GLOSSARY.filter(g => g !== quiz?.g))[0], near = shuffle(GLOSSARY.filter(x => x !== g && x[2] === g[2]));
  quiz = { g, pick: null, options: shuffle([g, ...near, ...shuffle(GLOSSARY.filter(x => x[2] !== g[2]))].slice(0, 4)) };
};
function test() {
  if (!quiz) draw();
  const { g, pick, options } = quiz, done = pick !== null;
  return `<div class="round"><span>${asked ? `${right} of ${asked} correct` : 'Term quiz'}</span></div>
  <div class="qcard ch${g[2]}"><p class="meta">Which term is defined here?</p><div class="stem">${g[1]}</div></div>
  <div class="opts" role="group" aria-label="Answers">${options.map((o, i) => {
    const ok = o === g, on = i === pick;
    return `<button id="o${i}" class="${done ? (ok ? 'good' : on ? 'bad' : '') : ''}" data-act="pick" data-v="${i}" aria-pressed="${on}" ${done ? 'disabled' : ''}><span class="b">${'ABCD'[i]}</span><span>${o[0]}${done && !ok ? `<small class="reason">${o[1]}</small>` : ''}</span>${done && (ok || on) ? `<em>${ok ? 'Correct' : 'Your answer'}</em>` : ''}</button>`;
  }).join('')}</div>${done ? '<div class="row" style="margin-top:18px"><button id="next" class="main" data-act="following">Next term</button></div>' : ''}<p class="sub" style="margin-top:16px">A term you miss comes back in Review today.</p>`;
}
const TABS = [['', 'All terms'], ['review', 'Review'], ['quiz', 'Quiz']];
/** #cards is the dictionary, #cards-review the recall exercise, #cards-quiz the multiple-choice one. */
export function view(mode = '') {
  const n = due();
  return `<div class="wrap mid gloss"><h1>Glossary</h1><p class="sub">The exam tests exact terms. Look them up here, or test your recall.</p>
  <div class="tabs" role="navigation" aria-label="Glossary">${TABS.map(([m, t]) => `<a href="#cards${m && '-' + m}" ${m === mode ? 'aria-current="true"' : ''}>${t}${m === 'review' && n ? ` <span class="badge">${n}</span>` : ''}</a>`).join('')}</div>${mode === 'review' ? review() : mode === 'quiz' ? test() : browse()}</div>`;
}
const answer = knew => { const t = queue.shift(); state.cards[t] = reviewCard(state.cards[t], knew, dayNumber()); if (!knew) queue.push(t); open = false; };
const refresh = () => { document.getElementById('terms').innerHTML = listHtml(); document.getElementById('count').textContent = count(); return 'skip'; };
export const actions = {
  flip: () => { open = true; return 'knew'; },
  knew: () => { answer(true); return 'card'; }, again: () => { answer(false); return 'card'; },
  pick: v => { if (quiz.pick !== null) return; quiz.pick = +v; asked++; if (quiz.options[+v] === quiz.g) right++; else state.cards[quiz.g[0]] = reviewCard(state.cards[quiz.g[0]], false, dayNumber()); return 'next'; },
  following: () => { draw(); return 'top'; },
  more: () => { fill(); return 'card'; },
  find: v => { find = v; return refresh(); }, chapter: v => { chapter = +v; return refresh(); },
};
export const leave = () => { queue = quiz = null; asked = right = 0; find = ''; chapter = 0; };
