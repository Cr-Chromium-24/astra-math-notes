// Exact integer replay for relay-free-equal-five-triangle-activates-all.md.
'use strict';
const range = n => Array.from({length: n}, (_, i) => i);
const bit = i => 1 << i;
function count(m) {
  let n = 0;
  while (m) { m &= m - 1; ++n; }
  return n;
}
const C = range(3), H = range(5), S = 31, k = 32;
const pairMasks = range(32).filter(m => count(m) === 2);
const edgeBit = e => bit(pairMasks.indexOf(e));
const degree = g => H.map(i => pairMasks.filter(e => (g & edgeBit(e)) && (e & bit(i))).length);
const goodDegree = g => degree(g).every(d => d <= 2);
const masks = range(64).filter(m => (m & k) ? count(m) <= 2 : 2 <= count(m) && count(m) <= 3);
// Vertex bits 0,1,2 denote W,X,U. Block-mask names are E (all together),
// P (WX), Q (XU), R (UW), N (all separate).
const types = {E: [7], P: [3,4], Q: [6,1], R: [5,2], N: [1,2,4]};
const angle = [[null,3,4],[0,null,5],[1,2,null]];  // (C_r − C_s) / 60° bearing
function candidates(r, j, plus, partition) {
  let insideOthers = 0, atVertexAtZero = false;
  for (const s of C) {
    if (r === s) continue;
    const a = (j - angle[r][s] + 6) % 6;
    if (a === 3 || (a === 2 && plus) || (a === 4 && !plus)) insideOthers |= bit(s);
    if (a === 3) atVertexAtZero = true;
  }
  let inMask = k, outMask = k;
  for (const h of H) {
    if (partition[h].includes(insideOthers | bit(r))) inMask |= bit(h);
    if (!insideOthers || partition[h].includes(insideOthers)) outMask |= bit(h);
  }
  return masks.filter(m => (m & inMask) && (m & outMask)
    && !(m & ~(inMask | outMask)) && !(atVertexAtZero && (m & k)));
}
function phase(partition, plus) {
  const menu = C.map(r => range(6).map(j => candidates(r, j, plus, partition)));
  const columns = range(6).map(j => {
    const found = [];
    for (const a of menu[0][j]) for (const b of menu[1][j]) {
      if (a & b) continue;
      for (const c of menu[2][j]) if (!(c & (a | b))) found.push([a,b,c]);
    }
    return found;
  });
  const active = new Map();
  let words = 0;
  function extend(w, graphs) {
    const j = w.length;
    if (j === 6) {
      if (w[5].some((m,r) => m & w[0][r])) return;
      ++words;
      active.set(graphs.join(), graphs);
      return;
    }
    for (const col of columns[j]) {
      if (j > 0 && col.some((m,r) => m & w[j-1][r])) continue;
      if (j >= 3 && col.some((m,r) => count((m | w[j-3][r]) & S) > 3)) continue;
      const next = graphs.map((g,r) => !(col[r] & k) && count(col[r]) === 2
        ? g | edgeBit(col[r]) : g);
      if (next.every(goodDegree)) extend([...w,col], next);
    }
  }
  extend([], [0,0,0]);
  return {words, graphs: [...active.values()],
    emptyColumns: range(6).filter(j => columns[j].length === 0)};
}
const out = {};
for (const spare of ['P','Q','R','E','N']) {
  const partition = ['E','P','Q','R',spare].map(name => types[name]);
  const plus = phase(partition, true), minus = phase(partition, false);
  const stat = out[spare] = {
    positiveWords: plus.words, negativeWords: minus.words,
    positiveGraphs: plus.graphs.length, negativeGraphs: minus.graphs.length,
    positiveEmptyColumns: plus.emptyColumns, negativeEmptyColumns: minus.emptyColumns,
    compatibleGraphs: 0, bad: 0, degrees: {}
  };
  for (const x of plus.graphs) for (const y of minus.graphs) {
    const union = x.map((g,r) => g | y[r]);
    if (!union.every(goodDegree)) continue;
    ++stat.compatibleGraphs;
    for (const g of union) {
      const ds = degree(g).sort().join('');
      stat.degrees[ds] = (stat.degrees[ds] ?? 0) + 1;
      if (ds[0] === '0') ++stat.bad;
    }
  }
}
console.log(JSON.stringify(out, null, 2));
if (['P','Q','R','E'].some(x => out[x].positiveWords || out[x].negativeWords)
    || out.N.positiveWords !== 2088 || out.N.negativeWords !== 2088
    || out.N.positiveGraphs !== 38 || out.N.negativeGraphs !== 38
    || out.N.compatibleGraphs !== 93 || out.N.bad !== 0
    || JSON.stringify(out.N.degrees) !== JSON.stringify({'11112':27,'11222':174,'22222':78}))
  throw new Error('Unexpected exact relay-free triangle table');
