"use strict";
// Independent finite verification. Node.js, no dependencies.
const ok=(v,msg)=>{if(!v)throw Error(msg)};
const all=d=>Array.from({length:3**d},(_,i)=>i.toString(3).padStart(d,"0").split("").map(Number));
const dot=(a,b)=>a.reduce((n,x,i)=>n+x*b[i],0)%3;
const norm=a=>{let k=a.find(x=>x)||0;return a.map(x=>k*x%3).join("")};
const proj=d=>all(d).filter(a=>a.find(x=>x)===1);
const key=a=>a.join("");
const pop=x=>{let s=0;for(;x;x&=x-1)s++;return s};
function projective(d){
 const p=proj(d),names=p.map(key),n=p.length;
 const hyper=p.map(dual=>names.filter((_,i)=>!dot(dual,p[i])));
 const lines=new Map();
 for(let i=0;i<n;i++)for(let j=i+1;j<n;j++){
  let l=[names[i],names[j],...([1,2].map(k=>norm(p[i].map((x,h)=>(x+k*p[j][h])%3))))].sort();
  lines.set(l.join("/"),l);
 }
 return {p,names,hyper,lines:[...lines.values()]};
}
const codes=(s)=>s.split(" ").map(x=>norm([...x].map(Number)));
// In rank three, hyperplanes are exactly the projective lines. Enumerate
// minimal, line-free blockers directly among all six-subsets; no seed orbit.
const G=projective(3), ids=G.names;
const mask=l=>l.reduce((m,x)=>m|1<<ids.indexOf(x),0);
const lm=G.lines.map(mask), master=(1<<13)-1;
ok(lm.length===13 && lm.every(x=>pop(x)===4),"PG(2,3)");
const C6=[];
for(let m=0;m<=master;m++){
 if(pop(m)!==6 || lm.some(l=>!(l&m)||(l&m)===l))continue;
 if(ids.every((_,i)=>!(m>>i&1)||lm.some(l=>(l&m)===(1<<i))))C6.push(m);
}
ok(C6.length===234,"minimal states");
const index=new Map(C6.map((m,i)=>[m,i]));
const edges=C6.map(m=>{let es=[];
 for(let i=0;i<13;i++)if(m>>i&1){
  const rest=m^(1<<i);ok(lm.every(l=>(rest&l)!==rest),"deleting mark preserves rank");
  const near=lm.filter(l=>(l&m)===(1<<i));
  let a=near.reduce((a,l)=>a&l,master), good=0;
  for(let z=0;z<13;z++)if(a>>z&1){let s=rest|(1<<z);if(lm.every(l=>(s&l)!==l))good|=1<<z;}
  ok(pop(good)===2 && (good&m)===(1<<i),"exact nonproductive choices");
  const w=good^(1<<i),dest=index.get(rest|w);ok(dest!==undefined,"destination");
  es.push([1<<i,w,dest]);
 }
 return es;
});
const start=index.get(mask(codes("001 010 100 011 102 220")));
ok(start!==undefined,"six initial"); 
const reached=new Set([start]);for(const i of reached)for(const [,,j] of edges[i])reached.add(j);ok(reached.size===234,"connected reachability class");
const histogram=Array(14).fill(0);
// Forced successful non-own transitions strictly increase |state intersect R|.
// Solve each mask by descending intersection cardinality, not path search.
for(let R=0;R<=master;R++){
 const level=Array.from({length:7},()=>[]);
 C6.forEach((m,i)=>level[pop(m&R)].push(i));
 let live=new Uint8Array(C6.length);
 for(let k=6;k>=0;k--)for(let i of level[k])
  live[i]=edges[i].every(([y,w,to])=>Boolean(y&R)||Boolean((w&R)&&live[to]))?1:0;
 histogram[pop(R)]+=live[start];
}
ok(histogram.join(",")==="0,0,0,0,0,0,7,43,123,195,165,69,13,1","mask counts");
console.log("Six pure incidence: 234 states; masks by repeat count:",histogram.join(","));

// Rank four as ordinary arrays, so no truncation to 32 bit masks. Projective
// hyperplanes enumerate all possible nonzero local phases up to global sign.
const A=projective(4), C=codes("0001 0010 0100 0220 1000 1211 1122");
function rows(S){
 const hits=A.hyper.map(h=>S.filter(x=>h.includes(x)));
 ok(hits.every(h=>h.length),"not a blocker");ok(A.lines.every(l=>!l.every(x=>S.includes(x))),"pencil in seven");
 return S.map((y,j)=>{
  const T=S.filter((x,i)=>j!==i), near=A.hyper.filter((_,i)=>hits[i].length===1&&hits[i][0]===y);
  ok(near.length>0 && A.hyper.every(h=>!T.every(x=>h.includes(x))),"rank after deletion");
  return A.names.filter(b=>near.every(h=>h.includes(b)) && !A.lines.some(l=>l.every(x=>x===b||T.includes(x))));
 });
}
const rows0=rows(C);const N=rows0[0],info=[];ok(N.length===2 && N.includes(C[0]),"first tip");
for(let j=1;j<7;j++){
 const alt=rows0[j].filter(x=>x!==C[j]);ok(alt.length===2&&alt.every(x=>!C.includes(x)),"wing substitution");
 const successors=alt.map(b=>{const F=C.slice();F[j]=b;const rr=rows(F);const tips=rr.filter(a=>a.length===2);
 ok(tips.length===1,"unique successor tip");return tips[0]});
 ok(successors[0].every(x=>!successors[1].includes(x)),"the two successors are disjoint");
 info.push({y:C[j],alt,successors,hit:new Set([C[j],...successors.flat()])});
}
const union=g=>new Set(g.flatMap(v=>[...v.hit]));
const groups=[info.slice(0,3),info.slice(3,6)], U=groups.map(union);
ok(N.every(x=>U.every(u=>!u.has(x)))&&[...U[0]].every(x=>!U[1].has(x)),"disjoint wings and tip");
for(const [i,g] of groups.entries()){
 const common=[...g[0].hit].filter(x=>g.every(y=>y.hit.has(x))).sort();
 ok(common.join("/")===g.map(r=>r.y).sort().join("/"),"three original labels");
 ok(g.every(row=>row.alt.every(a=>U[i].has(a)&&!common.includes(a))),"alternatives stay in wing");
 // Relax availability of each non-own option only to multiplicity; certify
 // no proposed sole repeated point can cover a wing, allowing own repeats to
 // supply all of a repeated row's support and simple alternatives to coexist.
 for(const r of [...U[i]]){
  const maybe=g.every(({y,alt,successors,hit})=>y===r||
    (hit.has(r) && (alt.includes(r)||successors.every(E=>E.includes(r)))));
  ok(!maybe,"single repeat could sustain wing");
 }
}
console.log("Rank four: unique tips for 12 successors; both wings require >=2 distinct repeats independent of multiplicities");
const ge=projective(3);
const line=(a,b)=>ge.lines.find(l=>l.includes(a)&&l.includes(b));
const inter=(a,b)=>a.filter(x=>b.includes(x));
// Exhaust every labeling of two distinct intersecting lines, both possible
// simple z, all shared-point scalings up to projective phases and all r,L.
let check=0;
for(const P of ge.lines)for(const Q of ge.lines)if(P!==Q){
 const p=inter(P,Q)[0];
 for(const r of P.filter(x=>x!==p)){
 const zs=P.filter(x=>x!==r&&x!==p);
 for(const L of Q.filter(x=>x!==p)){
 const qa=Q.filter(x=>x!==p&&x!==L);
 for(const z of zs){
  const J=line(z,L),q=qa[0],u=qa[1],M=inter(J,line(u,r)),Mp=inter(J,line(q,r));
  ok(M.length===1&&Mp.length===1&&M[0]!==Mp[0]&&!P.includes(M[0])&&!P.includes(Mp[0])&&!M.includes(L)&&!Mp.includes(L),"cross-target incidence");
  for(const v of qa){
   const z2=zs.find(x=>x!==z),D=line(z,v);
   ok(!D.includes(L)&&inter(D,line(z2,v)).join("")===v,"unusable side");
   const near=ge.hyper.filter(h=>h.includes(z)&&P.every(t=>t===z||!h.includes(t))&&qa.every(t=>!h.includes(t)));
   const dbl=ge.hyper.filter(h=>h.includes(z)&&P.every(t=>t===z||!h.includes(t))&&qa.every(t=>h.includes(t)===(t===v)));
   ok(near.length===1&&near[0].join(",")===ge.names.filter(x=>J.includes(x)).join(","),"shared near sign");
   ok(dbl.length===1&&dbl[0].join(",")===ge.names.filter(x=>D.includes(x)).join(","),"double sign");
   check++;
  }
 }
 }}
}
console.log("Rank-three crossed-target incidence and phase tests:",check);

const pp=A.lines.find(l=>["1000","0100"].every(x=>l.includes(x)));
const qq=A.lines.find(l=>["0010","0001"].every(x=>l.includes(x)));
const j4=(x,y)=>A.lines.find(l=>l.includes(x)&&l.includes(y));
const equal=(x,y)=>x.length===y.length&&x.every(a=>y.includes(a));
let ds=0;
for(const L of qq)for(const q of qq.filter(x=>x!==L))for(const z of pp){
 const near=A.hyper.filter(h=>equal(inter(h,pp),[z])&&equal(inter(h,qq),[L]));
 const both=A.hyper.filter(h=>equal(inter(h,pp),[z])&&equal(inter(h,qq),[q]));
 ok(near.length===2&&equal(inter(near[0],near[1]),j4(z,L)),"split near");
 ok(both.length===2&&equal(inter(both[0],both[1]),j4(z,q)),"split double");
 const retained=qq.filter(x=>![q,L].includes(x));
 for(const replacement of A.names){
  if(!qq.includes(replacement)||retained.includes(replacement))continue; // homogeneous dependence on both retained coordinates
  if(j4(z,q).includes(replacement))ok(replacement===q,"restore q");
  if(j4(z,L).includes(replacement))ok(replacement===L,"restore L");
 }
 ds++;
}
console.log("Split pencil: "+ds+" kernel pairs with true-space containment tests. PASS");
