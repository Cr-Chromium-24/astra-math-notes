'use strict';
// Independent orbit check for three missing triples among twenty.
// Run: node verify-eighteen-palette-lower-bound.js
const cases = [
  [131071, '346 356 456', 1, '222',  60],
  [229375, '256 356 456', 2, '222',  60],
  [245759, '246 356 456', 1, '122', 360],
  [261119, '234 356 456', 0, '112', 180],
  [262135, '126 356 456', 1, '112', 180],
  [262141, '124 356 456', 0, '012', 180],
  [520159, '135 236 456', 0, '111', 120]
];
function permutations(s) {
  if (!s) return [''];
  return [...s].flatMap(x => permutations(s.replace(x, '')).map(y => x + y));
}
const group = permutations('123456');
const triples = [];
for (let i=1; i<=6; ++i) for (let j=i+1; j<=6; ++j)
  for (let k=j+1; k<=6; ++k) triples.push(''+i+j+k);
const full = (1<<20)-1;
const seen = new Set();
const common = (x,y) => [...x].filter(i => y.includes(i)).join('');
for (const [mask, omitted, t, d, size] of cases) {
  const list = omitted.split(' '), [x,y,z] = list;
  const pairs = [common(x,y),common(x,z),common(y,z)];
  if (common(pairs[0],z).length!==t || pairs.map(u=>u.length).sort().join('')!==d)
    throw Error('intersection pattern: '+mask);
  const orbit = new Set();
  for (const perm of group) {
    let m=full;
    for (const triple of list) {
      const image = [...triple].map(i=>perm[i-1]).sort().join('');
      const j = triples.indexOf(image);
      if (j<0 || !(m&(1<<j))) throw Error('invalid triple');
      m ^= 1<<j;
    }
    if (perm==='123456' && m!==mask) throw Error('wrong mask');
    orbit.add(m);
  }
  if (orbit.size!==size || Math.min(...orbit)!==mask) throw Error('orbit: '+mask);
  for (const m of orbit) {
    if (seen.has(m)) throw Error('overlap');
    seen.add(m);
  }
  console.log(mask, omitted, orbit.size);
}
for (let i=0;i<20;++i) for (let j=i+1;j<20;++j) for (let k=j+1;k<20;++k)
  if (!seen.has(full^(1<<i)^(1<<j)^(1<<k))) throw Error('missing orbit');
if (seen.size!==1140) throw Error('wrong total');
console.log('All 1,140 labeled lists covered exactly once.');
