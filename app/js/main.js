// Shell: hash routing, event delegation and rendering. Views return HTML and expose actions.
import { save } from './store.js';
import * as home from './views/home.js';
import * as learn from './views/learn.js';
import * as practice from './views/practice.js';
import * as exam from './views/exam.js';
import * as cards from './views/cards.js';

const VIEWS = { home, learn, practice, exam, cards };
const NAV = [
  ['home', 'Overview', '<path d="M4 5h9v14H4zM16.500 7v10M20 9v6"/>'], ['learn', 'Study', '<path d="M12 6c-3-2-6-2-9-1v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zM12 6v14"/>'],
  ['practice', 'Questions', '<path d="M5 6l1.500 1.500L9 5M5 12l1.500 1.500L9 11M5 18l1.500 1.500L9 17M12 6.500h8M12 12.500h8M12 18.500h8"/>'], ['exam', 'Exams', '<circle cx="12" cy="13" r="8"/><path d="M12 9v4l3 2M9 2h6"/>'],
  ['cards', 'Glossary', '<path d="M5 4h12a2 2 0 012 2v14H7a2 2 0 01-2-2zM5 18a2 2 0 012-2h12M9 8h6"/>'],
];
const root = document.getElementById('view'), nav = document.getElementById('nav');
let current = null;
const route = () => { const [name, ...args] = location.hash.slice(1).split('-'); return VIEWS[name] ? [name, ...args] : ['home']; };

/** Redraw the view, keeping keyboard focus. goal: 'top', an element id to focus, or nothing. */
function render(goal) {
  const [name, ...args] = route(), id = document.activeElement?.id, open = [...root.querySelectorAll('details[open]')].length && name === 'home';
  root.innerHTML = VIEWS[name].view(...args);
  document.body.classList.toggle('focus', !!VIEWS[name].focused?.());
  if (open) root.querySelector('details')?.setAttribute('open', '');
  const tab = root.querySelector('.tabs [aria-current]'); if (tab) tab.parentElement.scrollLeft = tab.offsetLeft - (tab.parentElement.clientWidth - tab.offsetWidth) / 2;
  if (goal === 'top') { scrollTo(0, 0); root.focus({ preventScroll: true }); }
  else if (goal) { const el = document.getElementById(goal); el?.scrollIntoView({ block: 'nearest' }); el?.focus({ preventScroll: true }); }
  else if (id) (document.getElementById(id) || document.getElementById('next'))?.focus({ preventScroll: true });
}
async function run(act, v) {
  const f = VIEWS[route()[0]].actions?.[act]; if (!f) return;
  const before = location.hash, goal = await f(v);
  save();
  if (goal !== 'skip' && before === location.hash) render(goal);
}
function navigate() {
  const [name] = route();
  if (current && current !== name) VIEWS[current].leave?.();
  current = name;
  nav.innerHTML = NAV.map(([n, t, p]) => `<a href="#${n}" ${n === name ? 'aria-current="page"' : ''}><svg viewBox="0 0 24 24" aria-hidden="true">${p}</svg>${t}</a>`).join('');
  exam.tick(); save(); render('top');
}
root.addEventListener('click', e => { const b = e.target.closest('[data-act]'); if (b && !b.disabled) run(b.dataset.act, b.dataset.v); });
let from = null;
root.addEventListener('touchstart', e => { const t = e.touches[0]; from = e.touches.length === 1 && e.target.closest('[data-swipe]') ? [t.clientX, t.clientY] : null; }, { passive: true });
root.addEventListener('touchend', e => {
  if (!from) return;
  const t = e.changedTouches[0], dx = t.clientX - from[0], dy = t.clientY - from[1]; from = null;
  if (Math.abs(dx) > 40 && Math.abs(dx) > 1.5 * Math.abs(dy)) { e.preventDefault(); run('swipe', dx < 0 ? 1 : -1); }
});
root.addEventListener('change', e => { if (e.target.dataset.change) run(e.target.dataset.change, e.target.value); });
root.addEventListener('input', e => { if (e.target.dataset.input) run(e.target.dataset.input, e.target.value); });
addEventListener('keydown', e => {
  if (e.ctrlKey || e.metaKey || e.altKey || e.repeat || e.target.closest('input,textarea')) return;
  const [name] = route(), letter = 'abcde'.indexOf(e.key.toLowerCase()), n = letter >= 0 ? letter : '12345'.indexOf(e.key);
  if (n >= 0 && ['practice', 'exam', 'cards'].includes(name)) { const o = document.getElementById('o' + n); if (o && !o.disabled) o.click(); return; }
  if (e.key === 'Enter' && e.target.closest('a,summary,button:not([data-act=answer])')) return;
  const act = VIEWS[name].key?.(e.key);
  if (act) { e.preventDefault(); run(act); }
});
addEventListener('hashchange', navigate);
setInterval(() => { if (exam.tick()) { save(); if (route()[0] === 'exam') render('top'); } }, 1000);

navigate();
// After the first visit the app also works without a connection.
if ('serviceWorker' in navigator && /(^|\.)github\.io$|^localhost$/.test(location.hostname)) navigator.serviceWorker.register('sw.js').catch(() => {});
