// Finite local checks only; no external dependencies.
'use strict';
const v = [[1,0], [0,1], [1,1], [1,2]];
const mod = n => (n % 3 + 3) % 3;
function enumerate(n, visit, w = []) {
  if (w.length === n) return visit(w);
  for (let a = 0; a < 4; ++a) enumerate(n, visit, [...w, a]);
}
const counts = w => [0,1,2,3].map(c => w.filter(i => i === c).length);
const at = (n, mask) => Array.from({length:n}, (_,i)=>i).filter(i=>(mask>>i)&1);
const positions = w => Array.from({length:w.length}, (_,i)=>i);
const need = (b, label) => { if (!b) throw Error(label); };
const out = {fourShape:0, sixNoLoop:0, sixBalanced:0, sixDominant:0,
  fiveSingletonWords:0, fiveSingletonMasks:0, pairTripleWords:0,
  pairTripleMasksVp:0, quartets:0, quartetCases:{loop:0,two:0,three:0}};

// Exactly two in some projective type and the other two outside it.
const flex = w => counts(w).includes(2);
enumerate(4, w => {
  if (!flex(w)) return;
  ++out.fourShape;
  for (let d=0; d<16; ++d) {
    const sums = new Set();
    for (let z=0; z<16; ++z) {
      let x=0, y=0;
      for (const i of at(4,z)) {
        const s = ((d>>i)&1) ? -1 : 1;
        x += s*v[w[i]][0]; y += s*v[w[i]][1];
      }
      sums.add(3*mod(x)+mod(y));
    }
    need(sums.size===9, 'four-label coverage');
  }
});

enumerate(6, w => {
  const t=counts(w), max=Math.max(...t);
  if (max>=5) return; // only one projective type, or singleton relation
  ++out.sixNoLoop;
  if (max===4) {
    ++out.sixDominant;
    const dom=t.indexOf(4), others=w.filter(c=>c!==dom);
    need(others.length===2 && others.every(c=>
      mod(v[dom][0]*v[c][1]-v[dom][1]*v[c][0])!==0), 'two outsiders');
    return;
  }
  ++out.sixBalanced;
  let possible=false;
  for (let m=0; m<64; ++m) {
    const sel=at(6,m), rest=at(6,63^m);
    if (sel.length!==4) continue;
    if (flex(sel.map(i=>w[i])) && w[rest[0]]!==w[rest[1]]) possible=true;
  }
  need(possible,'six active');
});

enumerate(5, w => {
  const t=counts(w);
  if (Math.max(...t)>=4) return;
  if (t.includes(1)) {
    ++out.fiveSingletonWords;
    const must=w.reduce((a,c,i)=>a|(t[c]===1 ? 1<<i : 0),0);
    for (let l=0; l<32; ++l) {
      if ((must&l)!==must) continue; // all singleton positions are binary loops
      ++out.fiveSingletonMasks; let possible=false;
      for (let m=0; m<32; ++m) {
        const sel=at(5,m);
        if (sel.length!==4 || !flex(sel.map(i=>w[i]))) continue;
        const nonPresets=at(5,31^(m&~l));
        if (new Set(nonPresets.map(i=>w[i])).size>=2) possible=true;
      }
      need(possible,'loop-assisted selection');
    }
    return;
  }
  ++out.pairTripleWords;
  const P=positions(w).filter(i=>t[w[i]]===2), T=positions(w).filter(i=>t[w[i]]===3);
  for (let l=1; l<32; ++l) for (const u of [-1,...T]) {
    ++out.pairTripleMasksVp; let possible=false;
    for (const i of T) for (const j of T) if (i<j) {
      const presets=[...P,i,j].filter(k=>!((l>>k)&1));
      const p=presets.filter(k=>P.includes(k)).length, z=presets.filter(k=>T.includes(k));
      if ((p<=1 && z.length<=2) || (p===2 &&
          (z.length===0 || (z.length===1 && z[0]!==u)))) possible=true;
    }
    need(possible,'pair+triple with a loop');
  }
});

enumerate(4, w => {
  const rank = a => Math.min(2,new Set(a.filter(x=>x!==0)).size);
  if (!positions(w).every(i=>rank(w.filter((_,j)=>i!==j))===2)) return;
  ++out.quartets;
  const kind=w.includes(0) ? 'loop' : new Set(w).size===2 ? 'two' : 'three';
  ++out.quartetCases[kind];
  const seen=new Set([0]);
  for (let k=0; k<4; ++k) for (const i of [...seen]) for (const j of positions(w)) {
    if (i!==j && rank(w.filter((_,a)=>a!==i && a!==j))===2) seen.add(j);
  }
  need(seen.size===4, 'binary complementary-basis graph');
});
console.log(JSON.stringify(out));

