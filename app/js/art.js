// One line drawing per chapter, 320 x 180. var(--cb) is the color of the card behind it.
const f = v => +v.toFixed(1), BG = 'var(--cb)', range = n => [...Array(n).keys()];
const P = (d, o = 1, w = 1, fill = 'none') => `<path d="${d}" fill="${fill}" stroke-width="${w}" stroke-opacity="${f(o * 10) / 10}"/>`;
const ring = (x, y, r, w = 1.6, o = 1, fill = 'none') => `<circle cx="${x}" cy="${y}" r="${r}" fill="${fill}" stroke-width="${w}" stroke-opacity="${o}"/>`;
const dot = (x, y, r) => `<circle cx="${f(x)}" cy="${f(y)}" r="${r}" fill="#fff" stroke="none"/>`;

// 1: traceability from requirements to tests
const trace = () => {
  const y = i => 14 + i * 30;
  return [[0, 1], [0, 3], [1, 0], [2, 2], [2, 4], [3, 1], [3, 5], [4, 4], [5, 3], [5, 5]].map(([a, b]) => range(4).map(k => {
    const o = (k - 1.5) * 2.6; return P(`M36 ${f(y(a) + o)}C150 ${f(y(a) + o)} 170 ${f(y(b) + o)} 284 ${f(y(b) + o)}`, [.4, .6, .55, .4][k]);
  }).join('')).join('') + range(6).map(i => ring(32, y(i), 7, 1.8, 1, BG) + `<path d="M281 ${y(i) - 7}h14v14h-14z" fill="#fff"/>`).join('');
};
// 2: test pyramid
const pyramid = () => range(16).map(i => {
  const y = 138 - i * 6.2 - (i >> 2) * 6, r = 138 * (1 - i / 15 * .86), edge = i % 4 === 3;
  return P(`M160 ${f(y - r * .32)}L${f(160 + r)} ${f(y)}L160 ${f(y + r * .32)}L${f(160 - r)} ${f(y)}Z`, edge ? .95 : .5, edge ? 1.8 : 1, BG);
}).join('');
// 3: review rounds closing in on the finding
const loop = () => {
  const pow = v => Math.sign(v) * Math.abs(v) ** .72, pts = range(421).map(i => {
    const u = i / 420, t = u * 16 * Math.PI - Math.PI / 2, q = 1 - u * .88;
    return [160 + 130 * q * pow(Math.cos(t)) + (1 - q) * 26, 92 + 78 * q * pow(Math.sin(t)) + (1 - q) * 8];
  });
  return P('M' + pts.map(p => p.map(f).join(' ')).join('L'), .8, 1.3) + range(8).map(k => dot(...pts[Math.round(k * 52.5)], 3.4)).join('') + dot(...pts[420], 7);
};
// 4: boundary values on a step
const boundary = () => {
  let last;
  return range(17).map(i => {
    const t = i / 16, y = 50 + t * 112, dx = (1 - t) * 74, h = 30 + 30 * t, a = 72 + dx * .9, b = 218 + dx * .62; last = [a, b, y, h];
    return P(`M-20 ${f(y)}H${f(a)}L${f(a + 7)} ${f(y - h)}H${f(b)}L${f(b + 7)} ${f(y)}H340`, .35 + .65 * t ** 1.5, i === 16 ? 2.2 : 1, BG);
  }).join('') + (([a, b, y, h]) => [[a - 14, y], [a + 21, y - h], [b - 14, y - h], [b + 21, y]])(last).map(([x, y]) => `<circle cx="${f(x)}" cy="${f(y)}" r="6" fill="#fff" stroke="${BG}" stroke-width="3"/>`).join('');
};
// 5: states of a managed activity
const states = () => {
  const N = [[44, 60], [134, 38], [226, 66], [272, 134], [140, 136]];
  return [[0, 1, -14], [1, 2, -14], [2, 3, -16], [2, 4, 14], [4, 1, -22], [3, 4, -26]].map(([a, b, bow]) => {
    const [x, y] = N[a], [X, Y] = N[b], L = Math.hypot(X - x, Y - y), nx = (Y - y) / L, ny = -(X - x) / L;
    return range(4).map(k => { const q = -bow + (k - 1.5) * 7 * (bow < 0 ? 1 : -1); return P(`M${x} ${y}Q${f((x + X) / 2 + nx * q * 1.6)} ${f((y + Y) / 2 + ny * q * 1.6)} ${X} ${Y}`, k === 3 ? .85 : .45, k === 3 ? 1.5 : 1); }).join('');
  }).join('') + N.map(([x, y], i) => ring(x, y, 24, 1.6, 1, BG) + (i === 3 ? dot(x, y, 17) : ring(x, y, 17, 1, .55) + ring(x, y, 10, 1, .55)) + (i ? '' : dot(x, y, 5))).join('');
};
// 6: a grid of tools
const grid = () => range(45).map(i => {
  const c = i % 9, r = Math.floor(i / 9), x = 16 + c * 36, y = 18 + r * 36, full = (c * 3 + r * 5) % 11 === 0;
  return `<path d="M${x - 12.5} ${y - 12.5}h25v25h-25z" fill="${full ? '#fff' : 'none'}" stroke-opacity="${full ? 1 : .7}" stroke-width="1.3" transform="rotate(${(c + r) * 7.5} ${x} ${y})"/>`;
}).join('');

const DRAW = { 1: trace, 2: pyramid, 3: loop, 4: boundary, 5: states, 6: grid };
export const art = n => `<svg class="art" viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true" stroke="#fff" stroke-linejoin="round" stroke-linecap="round">${DRAW[n]()}</svg>`;

/** Accepted range a to b as a raised step, with the test values on it. three = 3-value analysis. */
export function rangeLine({ a, b, three }) {
  const dots = three ? [[20, a - 2], [54, a - 1], [96, a], [130, a + 1], [170, b - 1], [204, b], [246, b + 1], [280, b + 2]] : [[54, a - 1], [96, a], [204, b], [246, b + 1]];
  return `<svg class="line" viewBox="0 0 300 92" role="img" aria-label="Accepted from ${a} to ${b}. Test values: ${dots.map(d => d[1]).join(', ')}"><path d="M75 30h150v32H75z" class="in"/><path d="M0 62H75V30H225V62H300" class="edge"/>
  ${dots.map(([x, v]) => { const y = x > 75 && x < 225 ? 30 : 62; return `<circle cx="${x}" cy="${y}" r="7"/><text x="${x}" y="${y - 14}" class="v">${v}</text>`; }).join('')}<text x="150" y="${three ? 53 : 51}">Accepted</text><text x="30" y="84">Rejected</text><text x="270" y="84">Rejected</text></svg>`;
}
