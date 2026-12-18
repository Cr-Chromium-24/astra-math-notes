// Exact replay for equal-five-triangle-two-strict.md (Node.js; no dependencies).
// A hue mask uses five low bits for {0,1,2,3,4} and bit 5 for the outsider.
// A graph mask uses the ten bits indexed by E (lexicographic hue pairs).
'use strict';

const rng = n => Array.from({length: n}, (_, i) => i);
const bit = i => 1 << i;
function pop(m) {
  let count = 0;
  while (m !== 0) { m &= m - 1; ++count; }
  return count;
}
const hue = rng(5), S = 31, k = 32, A = 3, B = 28;
const pair = (i, j) => bit(i) | bit(j);
const E = hue.flatMap(i => hue.filter(j => i < j).map(j => pair(i, j)));
const edgeBit = e => bit(E.indexOf(e));
const graph = es => es.reduce((g, e) => g | edgeBit(e), 0);
const has = (g, e) => (g & edgeBit(e)) !== 0;
const edges = g => E.filter(e => has(g, e));
const deg = g => hue.map(i => edges(g).filter(e => e & bit(i)).length);
const cut = (g, side) => edges(g).filter(e => pop(e & side) === 1);
const perms = a => a.length === 0 ? [[]]
  : a.flatMap(i => perms(a.filter(j => j !== i)).map(q => [i, ...q]));
const W = graph([3, 6, 12, 24, 17]);  // normalized robust 0–1–2–3–4–0
const pentagons = [...new Set(perms(hue).map(q =>
  graph(q.map((i, j) => pair(i, q[(j + 1) % 5])))))];
const graph2 = rng(1 << E.length).filter(g => deg(g).every(d => d <= 2));
const paths = graph2.filter(g => deg(g).sort().join() === '0,1,1,2,2');
const lists = rng(64).filter(l => (l & k) ? pop(l) <= 2 : (2 <= pop(l) && pop(l) <= 3));
const rowCache = new Map();

function rows(g, fixed) {
  const key = JSON.stringify([g, fixed]);
  if (rowCache.has(key)) return rowCache.get(key);
  const base = lists.filter(l => (l & k) || pop(l) !== 2 || has(g, l));
  const allowed = rng(6).map(i => fixed[i] ?? base);
  const out = [];
  function extend(r) {
    const i = r.length;
    if (i === 6) { if (!(r[5] & r[0])) out.push(r); return; }
    for (const l of allowed[i]) {
      if (i > 0 && (l & r[i-1])) continue;
      if (i >= 3 && pop((l | r[i-3]) & S) > 3) continue;
      extend([...r, l]);
    }
  }
  extend([]);
  rowCache.set(key, out);
  return out;
}
function fits(a, b, c) {
  // Row permutation in this subroutine is just an optimization:
  // column disjointness is symmetric among its three input row sets.
  const [r0, r1, r2] = [a, b, c].sort((x, y) => x.length - y.length);
  for (const x of r0) for (const y of r1) {
    if (x.some((l, i) => l & y[i])) continue;
    if (r2.some(z => z.every((l, i) => !(l & (x[i] | y[i]))))) return true;
  }
  return false;
}
const onBoundary = (a, b, g) => lists.filter(l =>
  (l & a) && (l & b) && !(l & ~(a | b)) && (pop(l) === 3 || has(g, l)));

const total = {menus: 0, plus: 0, minus: 0, both: 0};
for (const X of pentagons) {
  if (!has(X, A) || edges(X).filter(e => (e & B) === e).length !== 2) continue;
  const wx = cut(W, A), xw = cut(X, A);
  if (wx.some(e => has(X, e)) || xw.some(e => has(W, e))) continue;
  for (const gW of paths) for (const gX of paths) {
    if ((gW & W) || (gX & X) || !xw.every(e => has(gW, e))
        || !wx.every(e => has(gX, e))) continue;
    for (const inside of [A, B]) for (const mW of rng(32)) for (const mX of rng(32)) {
      // mW and mX are the actual inside hues towards U from W and X.
      const wu = cut(W, mW), xu = cut(X, mX);
      if (wu.length !== 2 || xu.length !== 2 || !wu.includes(A) || !xu.includes(A)
          || wu.some(e => wx.includes(e)) || xu.some(e => xw.includes(e))) continue;
      if (hue.some(i => wx.some(e => e & bit(i)) && xw.some(e => e & bit(i))
          && ((!!(mW & bit(i)) === !!(mX & bit(i))) !== !!(inside & bit(i))))) continue;
      const q = [0, 0, 0, 0]; // bit 0 of the index = inside Γ_W; bit 1 = inside Γ_X
      for (const i of hue) q[+(!!(mW & bit(i))) + 2 * +(!!(mX & bit(i)))] |= bit(i);
      if (q.includes(0)) continue;

      const phases = [true, false].map(plus => {
        const fW = [], fX = [], fU = [];
        fW[0] = xw.filter(e => !!(e & mX) === plus);
        fX[3] = wx.filter(e => !!(e & mW) !== plus);
        fW[1] = plus ? onBoundary(q[0], q[1], gW) : onBoundary(q[2], q[3], gW);
        fX[2] = plus ? onBoundary(q[1], q[3], gX) : onBoundary(q[0], q[2], gX);
        fU[4] = wu.filter(e => !!(e & inside) === plus);
        fU[5] = xu.filter(e => !!(e & inside) !== plus);
        return [fW, fX, fU];
      });
      if (phases.some(phase => phase.flat().some(op => op.length === 0))) continue;

      const forcedU = graph([...wu, ...xu]);
      for (const gU of graph2) {
        if ((gU & forcedU) !== forcedU) continue;
        ++total.menus;
        const [yes, no] = phases.map(([fW, fX, fU]) =>
          fits(rows(gW, fW), rows(gX, fX), rows(gU, fU)));
        total.plus += +yes; total.minus += +no; total.both += +(yes && no);
      }
    }
  }
}
console.log(JSON.stringify(total));
if (total.menus !== 488 || total.plus || total.minus || total.both)
  throw new Error('Unexpected exact-five triangle table');
