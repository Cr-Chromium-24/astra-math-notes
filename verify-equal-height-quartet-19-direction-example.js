"use strict";
const vs = [];
for (let j = 0; j < 3; j++) {
  for (const [x, y] of [[5,0], [0,5], [3,4], [3,-4], [-4,3]]) {
    const row = Array(7).fill(0);
    row[1 + 2*j] = x; row[2 + 2*j] = y; vs.push(row);
  }
}
for (let i = 0; i < 4; i++) {
  const row = Array(7).fill(0); row[0] = 5;
  for (let j = 0; j < i; j++) row[1 + 2*j] = [3,7,9][j];
  vs.push(row);
}
let maxRaw = 0, maxProduct = 0;
function gcd(a,b) {
  a = Math.abs(a); b = Math.abs(b);
  while (b) [a,b] = [b,a%b];
  return a;
}
function insert(B,row) {
  const v = row.slice();
  for (let k = 0; k < 7; k++) {
    if (!v[k]) continue;
    if (!B[k]) { const C = B.slice(); C[k] = v; return C; }
    const u = B[k], a = u[k], b = v[k];
    for (let j = k; j < 7; j++) {
      const left = a*v[j], right = b*u[j];
      if (!Number.isSafeInteger(left) || !Number.isSafeInteger(right) ||
          !Number.isSafeInteger(left-right)) throw Error("integer range");
      maxProduct = Math.max(maxProduct, Math.abs(left), Math.abs(right));
      v[j] = left-right; maxRaw = Math.max(maxRaw, Math.abs(v[j]));
    }
    const g = v.reduce(gcd,0);
    if (g > 1) for (let j = k; j < 7; j++) v[j] /= g;
  }
  return B;
}
const counts = Array(8).fill(0), best = Array(8).fill(-Infinity),
      ties = Array(8).fill(0);
function visit(i,B,r,k) {
  if (i === 19) {
    const delta = k-2*r; counts[r]++;
    if (delta > best[r]) { best[r] = delta; ties[r] = 1; }
    else if (delta === best[r]) ties[r]++;
    return;
  }
  visit(i+1,B,r,k);
  const C = insert(B,vs[i]);
  visit(i+1,C,r+Number(C!==B),k+1);
}
visit(0,Array(7).fill(null),0,0);
const L=600, p=[0,114,342,468], gap=[114,228,126];
const mod=x=>((x%L)+L)%L;
const cuts=[...new Set(p.flatMap(x=>[mod(200-x),mod(400-x)]))].sort((a,b)=>a-b);
function witnesses(t) {
  const lifts=p.map(x=>{const u=mod(t+x); return u<200?u:u>400?u-L:null;});
  return gap.map((d,i)=>lifts[i]!==null && lifts[i+1]!==null &&
    lifts[i+1]-lifts[i]===d ? i+1 : 0).filter(Boolean);
}
const strata=cuts.map((u,i)=>{
  const v=i+1<cuts.length?cuts[i+1]:cuts[0]+L;
  const t=mod((u+v)/2);
  return [u,witnesses(u),t,witnesses(t)];
});
if (strata.some(([,a,,b])=>!a.length||!b.length)) throw Error("uncovered");
if (counts.reduce((a,b)=>a+b,0)!==2**19) throw Error("bad count");
console.log(JSON.stringify({counts,best,ties,maxRaw,maxProduct,cuts,strata}));

