"use strict";
// Standalone independent Cold1 replay. node plane6_*_cold1_jan1.js
const insist=(x,s)=>{if(!x) throw Error(s||"failed");};
const tuples=(n,p)=>Array.from({length:p**n},(_,u)=>Array.from({length:n},()=>{const v=u%p;u=(u-v)/p;return v;}));
const mod=x=>(x%3+3)%3, dot=(a,b)=>mod(a.reduce((s,x,i)=>s+x*b[i],0));
const norm=a=>{const f=a.find(x=>x!==0);return f?a.map(x=>mod(f*x)).join(""):"";};
const plane=(a,b)=>new Set(tuples(2,3).map(([s,t])=>norm(a.map((x,i)=>mod(s*x+t*b[i])))).filter(Boolean));
const keyvec=k=>k.split("").map(Number);
const P="100",R="010",Z=["110","120"],O=["001","101"],Q=plane(keyvec(O[0]),keyvec(O[1]));
const L=[...Q].find(x=>![P,...O].includes(x));
const ZL=Z.map(z=>plane(keyvec(z),keyvec(L)));
const YL=O.map((_,i)=>new Set([...Q,...plane(keyvec(R),keyvec(O[1-i]))].filter(x=>![P,R,O[1-i]].includes(x))));
const rows=[...Z,...O], domains=[...ZL,...YL];
const tags=[...new Set(domains.flatMap(d=>[...d]))];insist(tags.length===9&&domains.every(d=>d.size===4),"incidence sets");
const ii=x=>tags.indexOf(x), bit=x=>1<<ii(x), pop=x=>x?1+pop(x&(x-1)):0;
const pairs=Z.map(z=>O.map(y=>[...plane(keyvec(z),keyvec(y))].filter(x=>tags.includes(x)).reduce((a,x)=>a|bit(x),0)));
function masksGeneral(allow){
 const mults=Array.from({length:1<<tags.length},(_,j)=>j).filter(x=>pop(x)<=2&&allow(x));
 let tried=0,accepted=0;
 for(const mask of mults){
  const cs=domains.map((d,r)=>{const u=[...d],res=[];
   for(let n=1;n<16;n++){const selected=u.filter((_,i)=>n>>i&1);
    if(selected.some(x=>rows.includes(x)&&!(mask&bit(x)))) continue;
    // A sole tagged point cannot support the row if it is the row's own point OR has only one B slot.
    if(selected.length===1&&(selected[0]===rows[r]||!(mask&bit(selected[0]))))continue;
    res.push(selected.reduce((a,x)=>a|bit(x),0));}return res;});
  let solutions=0;
  for(const a of cs[0])for(const b of cs[1])for(const c of cs[2])for(const d of cs[3]){
   tried++;const s=[a,b,c,d];
   const ok=Z.every((_,i)=>O.every((_,j)=>{const dead=pairs[i][j],e=s[i],f=s[2+j],l=e&~dead,r=f&~dead;
    return l!==0 && (!r||(r===l&&(e!==l||f!==r)));}));
   if(ok)solutions++;}insist(solutions===0,"surviving support mask "+mask);accepted+=solutions;
 }return [mults.length,tried,accepted];
}
const restricted=masksGeneral(x=>(x&~(bit(Z[0])|bit(Z[1])))===0);
function attainable(counts){let s=new Set(["00"]);const reps=["10","01","11","12"].map(keyvec);for(let i=0;i<4;i++)for(let n=0;n<counts[i];n++){let fresh=new Set();for(const p of s)for(const t of [1,2])fresh.add(keyvec(p).map((v,k)=>mod(v+t*reps[i][k])).join(""));s=fresh;}return s;}
let cl={full:0,triple:0,quad:0};
for(const counts of tuples(4,3)){const n=counts.reduce((a,b)=>a+b,0);
 if(counts.some(c=>n-c<2))continue; // exact dual minimum distance in a two-dimensional syndrome space
 const size=attainable(counts).size;
 if(counts.includes(2)){insist(size===9);cl.full++;}
 else if(n===3){insist(size===7);cl.triple++;}
 else{insist(n===4&&size===8);cl.quad++;}}
for(const [c,expected] of [[[1,1,1,0],"12,21"],[[1,1,1,1],"00"]]){
 const s=attainable(c);insist(tuples(2,3).map(a=>a.join("")).filter(a=>!s.has(a)).sort().join(",")===expected);}
function pencil(type){
 const four=type===4, d=four?4:3; // coordinates: original line h, outside basis, one free coordinate
 const bases=four?[[1,0],[0,1],[1,1],[1,2]]:[[1],[1],[1]];
 const phases=tuples(d,3).filter(a=>a[0]===1&&a[d-1]!==0),space=tuples(d,3);
 let failures=0,near=0;
 for(const coeff of tuples(type,3)){
  const pts=bases.map((v,i)=>[coeff[i],...v,0]);
  const F=phases.map(f=>pts.map(a=>dot(a,f)));
  if(F.some(v=>v.every(Boolean)))continue;
  failures++;
  if(four){insist(tuples(2,3).some(z=>bases.every((p,i)=>dot(p,z)===coeff[i])));}
  else insist(new Set(coeff).size===3);
  for(let y=0;y<type;y++){
   const nearF=phases.filter((_,i)=>F[i][y]===0&&F[i].filter(a=>a===0).length===1);insist(nearF.length>0);
   const common=space.filter(a=>nearF.every(f=>!dot(a,f)));insist(common.length===3&&common.every(a=>!norm(a)||norm(a)===norm(pts[y])));
   near++;
  }}
 return [failures,near];}
const t=pencil(3),q=pencil(4);insist(t[0]===6&&q[0]===9);
console.log(JSON.stringify({restricted,syndrome:cl,third:t,fourth:q}));
