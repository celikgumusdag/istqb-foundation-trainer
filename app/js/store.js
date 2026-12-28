// All progress lives in this browser. Falls back to memory when storage is blocked.
const KEY = 'ctfl-trainer';
const fresh = () => ({ v: 1, seen: {}, los: {}, read: {}, cards: {}, marks: {}, exams: [], exam: null, practice: null, set: { minutes: 75, scope: [], from: 'all', count: 10 } });
const merge = x => { const f = fresh(); return x && x.v === 1 ? { ...f, ...x, set: { ...f.set, ...x.set } } : f; };
const read = () => { try { return JSON.parse(localStorage.getItem(KEY)); } catch { return null; } };

export let state = merge(read());
export let persistent = true;
export function save() { try { localStorage.setItem(KEY, JSON.stringify(state)); persistent = true; } catch { persistent = false; } }
export const reset = () => { state = fresh(); save(); };

// Backup codes carry progress to another device. Running sessions stay behind.
export const backup = () => JSON.stringify({ ...state, exam: null, practice: null });
export function restore(text) {
  let x; try { x = JSON.parse(text); } catch { return false; }
  const obj = o => o && typeof o === 'object' && !Array.isArray(o);
  if (x?.v !== 1 || !Array.isArray(x.exams) || !['seen', 'los', 'read', 'cards', 'marks', 'set'].every(k => obj(x[k]))) return false;
  state = merge({ ...x, exam: null, practice: null }); save(); return true;
}

/** Remember one answer: per question (last result) and per objective (last four results). */
export function record(q, ok) {
  if (q.id) { const s = state.seen[q.id] || { n: 0 }; state.seen[q.id] = { n: s.n + 1, ok: ok ? 1 : 0 }; }
  state.los[q.lo] = [...(state.los[q.lo] || []), ok ? 1 : 0].slice(-4);
}
