"use strict";
// Finite checks for the dependent-tag core / two-shell theorem.
// Run with node; no network, packages, floating-point comparisons, or inputs.
function check(test) { if (!test) throw Error("check failed"); }
function words(d) {
  return Array.from({length: 3 ** d}, (_, i) =>
    Array.from({length:d}, (_,j) => Math.floor(i / 3 ** j) % 3));
}
const key = x => x.join("");
function canonical(x) { const c = x.find(a=>a); return c && x.map(a=>a*c%3); }
const dot = (x,y) => x.reduce((s,t,i) => s+t*y[i],0)%3;
const dotnonzero = (cols,projective) => projective.every(v=>cols.some(w=>dot(v,w)));
const pack = x => x.reduce((s,t,i)=>s+t*3**i,0);
const actualRows = {
  1:[["1"]],
  2:[["0111","1012"]],
  3:[["000111","011001","102010"],["0000111","0111000","1012012"]]
};
function checkMatrices(d) {
  const V=words(d), P=V.filter(x=>x.find(a=>a)===1), ids=new Map(P.map((v,i)=>[key(v),i]));
  // Enumerate every full-rank linear map by its ordered columns, without
  // assuming a set of generators for GL(d,3).
  const orbits=actualRows[d].map(rows => {
    const orbit=new Set(), cols=Array.from({length:rows[0].length},(_,i)=>rows.map(r=>Number(r[i])));
    const visit=basis=>{
      if (basis.length<d) { for (const v of V.slice(1)) visit([...basis,v]); return; }
      if (!dotnonzero(basis,P)) return;
      let m=0;
      for (const x of cols) {
        const z=Array.from({length:d},(_,i)=>x.reduce((s,a,j)=>s+a*basis[j][i],0)%3);
        m|=1<<ids.get(key(canonical(z)));
      }
      orbit.add(m);
    }; visit([]); return orbit;
  });
  const counts=orbits.map(()=>0);
  const steps = P.map(v=>V.map(w=>[1,2].map(t=>pack(v.map((x,i)=>(w[i]+t*x)%3)))));
  let spanning=0;
  for(let m=1;m<(1<<P.length);m++){
    const selected = P.map((v,i)=>i).filter(i=>m>>i&1), cols=selected.map(i=>P[i]);
    if (!dotnonzero(cols,P)) continue;
    spanning++;
    // For a relaxed coordinate of a minimal nonlive configuration the only
    // possible value is zero, so it is equivalent to skipping that column.
    const hasZero = skip => {
      let sums=new Set([0]);
      for(const i of selected) if(i!==skip){
        const next=new Set();
        for(const s of sums) for(const t of steps[i][s]) next.add(t);
        sums=next;
      }
      return sums.has(0);
    };
    const minimal=!hasZero(-1)&&selected.every(hasZero);
    const types=orbits.map((o,i)=>o.has(m)?i:-1).filter(i=>i>=0);
    check(types.length===Number(minimal));
    if(!minimal) continue;
    counts[types[0]]++;
    const supports=P.map(v=>selected.filter(i=>dot(P[i],v)));
    if (d>1) {
      check(supports.every(S=>S.length>=3));
      check(selected.every(i=>supports.some(S=>S.length===3&&!S.includes(i))));
    }
  }
  check(counts.every((c,i)=>c===orbits[i].size));
  return {spanning, counts};
}
function checkCaps() {
  const pts=words(3).filter(x=>x.find(a=>a)===1);
  const lines=pts.map(v=>pts.map((p,i)=>!dot(v,p)?i:-1).filter(i=>i>=0));
  let caps=0;
  for(let a=0;a<13;a++)for(let b=a+1;b<13;b++)for(let c=b+1;c<13;c++)for(let d=c+1;d<13;d++){
    const A=[a,b,c,d],sizes=lines.map(L=>A.filter(x=>L.includes(x)).length);
    if(sizes.some(n=>n>2)) continue;
    const secants=lines.filter((_,i)=>sizes[i]===2);
    check(secants.length===6 && new Set(secants.flat()).size===13); caps++;
  }
  return caps;
}
function checkHeight(q=18){
  check(q%3===0); let cases=0, failures=0;
  for(let a=0;a<q;a++)for(let b=a;b<q;b++)for(let c=b;c<q;c++)for(let d=c;d<q;d++){
    const X=[a,b,c,d];
    // A maximal feasible group in a closed central third can be translated
    // to put an endpoint at a marked phase. All offsets use denominator q.
    const works=Array.from({length:q},(_,t)=>X.filter(x=>
      (x+t)%q<q/3 || (x+t)%q>2*q/3)).some(bad=>
        bad.length<2 || (bad.length===2 && bad[0]!==bad[1]));
    const sep=Math.min(c-a,q-(c-a));
    const residual=a===b && b<c && c===d && 3*sep>q;
    check(residual===!works); cases++; failures+=Number(residual);
  }
  return {q,cases,failures};
}
const report={ranks:[1,2,3].map(checkMatrices),planeFourCaps:checkCaps(),heights:checkHeight()};
check(JSON.stringify(report.ranks.map(r=>r.counts))==="[[1],[1],[234,78]]");
console.log(JSON.stringify(report));
