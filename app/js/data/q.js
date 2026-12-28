// Compact question builder: stem, correct option(s), explanation, then wrong option and reason, three times.
export const q = (l, stem, right, e, w1, x1, w2, x2, w3, x3) => ({ l, q: stem, a: [right].flat(), e, w: [w1, w2, w3], x: [x1, x2, x3] });
