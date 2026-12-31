"use strict";
// Node.js, no dependencies. Checks only the finite F3 incidences and sign choices,
// not the physical support, lattice, or matroid statements of the proof.
const assert = (ok,msg) => {if(!ok) throw Error(msg)};
const mod = x => (x%3+3)%3;
const dot = (a,b) => mod(a.reduce((s,x,i)=>s+x*b[i],0));
const key = a => a.join("");
const eq = (a,b) => key(a)===key(b);
const norm = v => {let s=v.find(x=>x!==0);return s?v.map(x=>mod(s*x)):v};
const vs = d => Array.from({length:3**d},(_,i)=>Array.from({length:d},(_,j)=>Math.floor(i/3**j)%3));
const svec = s => [...s].map(Number);
const pg = d => vs(d).filter(v=>v.some(x=>x)&&eq(norm(v),v));
const common = (p,h) => p.filter(v=>h.every(u=>!dot(u,v)));
const inter = (a,b) => a.filter(v=>b.some(w=>eq(v,w)));
const same = (vs,ks) => vs.map(key).sort().join("|")===ks.slice().sort().join("|");
function blocker(n) {
  const rs=(n===6?["000111","011001","102010"]:["0000111","0111000","1012012"]).map(svec);
  const ker=vs(n).filter(v=>rs.every(row=>!dot(v,row)));
  const basis=[],span=new Set([key(Array(n).fill(0))]);
  for(let v of ker) if(!span.has(key(v))) {
    basis.push(v); const old=[...span];
    for(let s of old) for(let t of [1,2]) span.add(key(v.map((a,i)=>mod(a*t+Number(s[i])))));
  }
  const P=pg(basis.length);
  const Z=Array.from({length:n},(_,i)=>norm(basis.map(v=>v[i])));
  const H=h=>Z.map((z,i)=>dot(h,z)===0?i:-1).filter(i=>i!==-1);
  const L=Z.map((z,i)=>common(P,P.filter(h=>H(h).join(",")===String(i))));
  assert(basis.length===n-3 && L.every(l=>l.length===4),"dimension");
  function pair(h,i,j,x) {
    const v=svec(h),I=H(v); assert(I.join(",")===[i,j].join(","),"pair");
    for(let k of [i,j]) assert(same(L[k].filter(w=>!dot(w,v)),[key(Z[k])]),"slice");
    assert(same(inter(L[i],L[j]),x?[x]:[]),"intersection");
  }
  if(n===6) {
    assert(Z.map(key).join(",")==="120,101,100,011,010,001","6 coords");
    pair("110",0,5,"111"); pair("102",1,4,"122"); pair("012",2,3,"121");
    const h=svec("100");
    assert(H(h).join(",")==="3,4,5","triple");
    for(const t of ["111","122","121"]) assert(dot(h,svec(t))!==0,"live tag");
  } else {
    assert(Z.map(key).join(",")==="1212,1100,1000,0100,0011,0010,0001","7 coords");
    pair("1010",3,6,null);
  }
}
blocker(6);blocker(7);
// Check the annihilator when a complete pencil point is chosen at h
// for the two-slot target h. Orient the two off-line slots with sum h.
{
 const V=pg(3),p=pg(2).map(v=>v.concat(0));
 for(const y of p) {
   let o1=[0,0,1],o2=[y[0],y[1],2];
   let near=V.filter(h=>!dot(h,y)&&[...p.filter(v=>!eq(v,y)),o1,o2].every(v=>dot(h,v)));
   assert(same(common(V,near),[key(y)]),"two-slot near annihilator");
 }
}
// Check the complementary-pencil annihilators incl. all private tags,
// and the intersection which confines each three-circuit row.
{
 let V=pg(4),p=pg(2).map(v=>[...v,0,0]),q=pg(2).map(v=>[0,0,...v]);
 for(let u of q){
   let O=q.filter(o=>!eq(o,u));
   for(let o of O) {
     let allowed=V;
     for(let y of p){
       let near=(z)=>V.filter(h=>[...p,...q].every(v=>Boolean(dot(h,v))===(!eq(v,y)&&!eq(v,z))));
       let Ly=common(V,near(u)),M=common(V,near(o));
       assert(Ly.length===4&&M.length===4,"pencil lines");
       assert(same(Ly.filter(w=>near(o).some(h=>!dot(h,w))),[key(y)]),"foreign live");
       allowed=inter(allowed,[...Ly,...M]);
     }
     assert(same(allowed,[key(u),key(o)]),"intersection collapse");
   }
 }
}
// All nonzero-term counts needed for matching a single intrinsic row.
for(let m=2;m<=8;m++){
 let sums=new Set([0]);for(let i=0;i<m;i++)sums=new Set([...sums].flatMap(s=>[mod(s+1),mod(s-1)]));
 assert(sums.size===3,"one-row sign repair");
}
console.log("PASS: both minimal blockers; both pencil forms; one-row sign repair.");
