// Endless K3 exercises. Each generator returns a question in the same shape as the bank.
import { table } from './data/table.js';

const int = (r, a, b) => a + Math.floor(r() * (b - a + 1));
const pick = (r, xs) => xs[int(r, 0, xs.length - 1)];
const shuffle = (r, xs) => { xs = [...xs]; for (let i = xs.length - 1; i > 0; i--) { const j = int(r, 0, i); [xs[i], xs[j]] = [xs[j], xs[i]]; } return xs; };

/** Build a question with three distinct wrong options, padding with nearby numbers when needed. */
const make = (lo, q, right, wrong, e, near) => {
  const w = [...new Set(wrong.map(String))].filter(x => x !== String(right));
  for (let i = 1; w.length < 3 && near; i++) { const x = String(near(i)); if (x !== String(right) && !w.includes(x)) w.push(x); }
  return { lo, q, right: [String(right)], wrong: w.slice(0, 3), e };
};
const list = s => [...s].sort((a, b) => a - b).join(', ');
const pct = (n, d) => `${Math.round(100 * n / d)}%`;

export function partitions(r) {
  const a = int(r, 1, 10), b = a + int(r, 9, 30), c = b + int(r, 10, 40);
  const zones = [[-Infinity, a - 1], [a, b], [b + 1, c], [c + 1, Infinity]];
  const vals = shuffle(r, [a - int(r, 1, 5), int(r, a, b), int(r, a, b), int(r, b + 1, c), int(r, b + 1, c), c + int(r, 1, 9)]).slice(0, int(r, 3, 4));
  const hit = new Set(vals.map(v => zones.findIndex(z => v >= z[0] && v <= z[1]))).size;
  return make('4.2.1', `A field takes whole numbers. ${a} to ${b} gives level Basic and ${b + 1} to ${c} gives level Plus. Lower values and higher values are rejected, each with its own message. The tests use ${vals.join(', ')}. What is the equivalence partitioning coverage?`,
    pct(hit, 4), [1, 2, 3, 4].map(n => pct(n, 4)),
    `Four partitions: below ${a}, ${a}–${b}, ${b + 1}–${c}, above ${c}. The tests reach ${hit} of them: ${hit} ÷ 4 = ${pct(hit, 4)}.`);
}

export const bva2 = (a, b) => new Set([a - 1, a, b, b + 1]);
export const bva3 = (a, b) => new Set([a - 1, a, b, b + 1].flatMap(x => [x - 1, x, x + 1]));

export function boundaries(r) {
  const three = r() < .5, a = int(r, 5, 40), b = a + int(r, 10, 60);
  const right = three ? bva3(a, b) : bva2(a, b);
  const thing = pick(r, ['speed in km/h', 'temperature in °C', 'group size', 'loan term in months', 'score']);
  const q = make('4.2.2', `A system accepts a ${thing} from ${a} to ${b} (whole numbers). Lower and higher values are rejected. Which set gives 100% <b>${three ? 3 : 2}-value</b> boundary value coverage with the fewest values?`,
    list(right), [list(bva2(a, b)), list(bva3(a, b)), list([a, a + 1, b - 1, b]), list([a - 1, a + Math.floor((b - a) / 2), b + 1])],
    three ? `The boundary values are ${list(bva2(a, b))}. 3-value BVA adds both neighbors of each one: ${list(right)}.`
      : `Each boundary plus its closest neighbor in the adjacent partition: ${a - 1} and ${a}, ${b} and ${b + 1}.`);
  return { ...q, f: { a, b, three } };
}

export function decisionTable(r) {
  const [c1, c2] = pick(r, [['Premium customer', 'Coupon used'], ['Student', 'Weekend'], ['Returning guest', 'Paid in advance']]);
  const d = shuffle(r, [0, 5, 10, 15, 20, 25]).slice(0, 4).map(x => x + '%');
  const combos = [[1, 1], [1, 0], [0, 1], [0, 0]], i = int(r, 0, 3), tf = x => x ? 'T' : 'F', yn = x => x ? 'yes' : 'no';
  return make('4.2.3', `Discount rules:${table([['', 'R1', 'R2', 'R3', 'R4'], [c1, ...combos.map(c => tf(c[0]))], [c2, ...combos.map(c => tf(c[1]))], ['Discount', ...d]])}Test input: ${c1} = ${yn(combos[i][0])}, ${c2} = ${yn(combos[i][1])}. Which rule is exercised and what is the expected result?`,
    `R${i + 1}, ${d[i]}`, shuffle(r, [0, 1, 2, 3].filter(x => x !== i)).map(x => `R${x + 1}, ${d[x]}`),
    `The input matches the column with ${tf(combos[i][0])} and ${tf(combos[i][1])}: rule R${i + 1}, discount ${d[i]}.`);
}

export function transitions(r) {
  const S = shuffle(r, ['OPEN', 'ACTIVE', 'ON HOLD', 'DONE']).slice(0, int(r, 3, 4)), E = ['start', 'pause', 'finish', 'reset'].slice(0, int(r, 3, 4));
  const cells = S.map(() => E.map(() => ''));
  S.forEach((_, i) => { if (i) cells[i - 1][int(r, 0, E.length - 1)] = S[i]; }); // every state reachable
  for (let n = int(r, 1, 3); n > 0; n--) { const i = int(r, 0, S.length - 1), j = int(r, 0, E.length - 1); if (!cells[i][j]) cells[i][j] = pick(r, S); }
  const all = S.length * E.length, valid = cells.flat().filter(Boolean).length, inv = all - valid;
  const mode = int(r, 0, 2);
  const [ask, right] = [['How many coverage items are there for <b>valid transitions</b> coverage?', valid], ['How many coverage items are there for <b>all transitions</b> coverage?', all], ['How many <b>invalid</b> transitions does the table contain?', inv]][mode];
  return make('4.2.4', `The state table shows the next state. Empty cells are invalid transitions.${table([['State', ...E], ...S.map((s, i) => [s, ...cells[i]])])}${ask}`,
    right, [valid, all, inv, S.length].filter(x => x !== right),
    `${S.length} states × ${E.length} events = ${all} cells: ${valid} valid and ${inv} invalid. All transitions coverage counts both.`, i => right + i);
}

export function threePoint(r) {
  const sd = int(r, 1, 5), a = int(r, 2, 14), b = a + 6 * sd;
  // choose m strictly between a and b so that (a + 4m + b) / 6 is whole
  const ms = []; for (let m = a + 1; m < b; m++) if ((a + 4 * m + b) % 6 === 0) ms.push(m);
  if (!ms.length) return threePoint(r);
  const m = pick(r, ms), e = (a + 4 * m + b) / 6, f = (x, y) => `${x} ± ${y} hours`;
  return make('5.1.4', `Three-point estimation: optimistic ${a}, most likely ${m}, pessimistic ${b} person-hours. What are the estimate and the standard deviation?`,
    f(e, sd), [f(Math.round((a + m + b) / 3), sd), f(e, 6 * sd), f(m, sd), f(e + 1, sd), f(e, sd + 1), f(e - 1, sd)],
    `E = (${a} + 4 × ${m} + ${b}) ÷ 6 = ${a + 4 * m + b} ÷ 6 = ${e}. SD = (${b} − ${a}) ÷ 6 = ${sd}.`);
}

export function extrapolate(r) {
  const e = int(r, 20, 60), d = int(r, 1, 6), last = shuffle(r, [e - d, e, e + d]), old = e + 4 * int(r, 2, 5);
  const avg4 = (old + 3 * e) / 4;
  return make('5.1.4', `Test effort of the last four iterations, oldest first: ${old}, ${last.join(', ')} person-hours. The team extrapolates with the average of the last <b>three</b> iterations. What is the estimate for the next one?`,
    `${e} hours`, [avg4, last[2], e + d, e - d, old].map(x => `${x} hours`),
    `(${last.join(' + ')}) ÷ 3 = ${3 * e} ÷ 3 = ${e}. The oldest iteration is left out.`);
}

/** Greedy order by additional coverage; null when a tie makes the order ambiguous. */
export function additionalOrder(tests) {
  const left = Object.keys(tests), done = new Set(), out = [];
  while (left.length) {
    const g = left.map(t => tests[t].filter(x => !done.has(x)).length), max = Math.max(...g);
    if (g.filter(x => x === max).length > 1) return null;
    const t = left.splice(g.indexOf(max), 1)[0]; tests[t].forEach(x => done.add(x)); out.push(t);
  }
  return out;
}
export function prioritize(r) {
  for (;;) {
    const items = [...'ABCDEFGH'], tests = {};
    for (const [i, n] of shuffle(r, [2, 3, 4, 5]).entries()) tests[`TC${i + 1}`] = shuffle(r, items).slice(0, n).sort();
    const order = additionalOrder(tests); if (!order) continue;
    const total = Object.keys(tests).sort((x, y) => tests[y].length - tests[x].length);
    const alts = [total, [order[0], order[2], order[1], order[3]], [order[0], order[1], order[3], order[2]], [order[1], order[0], order[2], order[3]], [...order].reverse()];
    const done = new Set(), steps = order.map(t => { const n = tests[t].filter(x => !done.has(x)); n.forEach(x => done.add(x)); return `${t} adds ${n.length}${n.length ? ` (${n.join(', ')})` : ''}`; });
    return make('5.1.5', `Coverage items per test case:${table([['Test', 'Items'], ...Object.entries(tests).map(([t, x]) => [t, x.join(', ')])])}What is the order with <b>additional coverage</b> prioritization?`,
      order.join(', '), alts.map(x => x.join(', ')), `Recalculate after each pick: ${steps.join('; ')}.`);
  }
}

export const DRILLS = [
  { id: 'partitions', name: 'Equivalence partitioning', hint: 'Coverage from test values', make: partitions },
  { id: 'boundaries', name: 'Boundary value analysis', hint: '2-value and 3-value sets', make: boundaries },
  { id: 'decision-table', name: 'Decision tables', hint: 'Match input to a rule', make: decisionTable },
  { id: 'transitions', name: 'State transitions', hint: 'Count valid and invalid', make: transitions },
  { id: 'three-point', name: 'Three-point estimation', hint: 'Estimate and deviation', make: threePoint },
  { id: 'extrapolation', name: 'Extrapolation', hint: 'Average the last three', make: extrapolate },
  { id: 'prioritization', name: 'Test prioritization', hint: 'Additional coverage order', make: prioritize },
];
