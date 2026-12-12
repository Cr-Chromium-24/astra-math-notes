// Angular and cone reductions for 245758. Pure ECMAScript, no imports.
"use strict";
function check(b,m) { if (!b) throw Error(m); }
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const els=Array.from({length:64},(_,i)=>el(i)), n=s=>els[s].length;
const txt=s=>els[s].map(a=>V.indexOf(a)+1).join("");
const num=s=>[...s].reduce((k,i)=>k|V[i-1],0);
const E="12 13 14 15 23 24 26 35 36 45 46 56".split(" ").map(num);
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i]));
const bits=g=>E.filter(e=>g&edge[e]), gid=q=>q.reduce((a,e)=>a|edge[e],0);
const L=V.concat(E), sign=x=>x&7?(x&56?0:1):-1;
const ok=t=>n(t)===3&&![7,42,52,56].includes(t);
const D=(x,y)=>V.reduce((s,k)=>els[y].some(b=>els[x].every(a=>ok(a|b|k)))?s|k:s,0);
const dc=Array.from({length:64},()=>Array(64).fill(0));
const J=[];
for(let e of E) J[e]=Object.fromEntries(V.map(i=>[i,V.reduce((z,j)=>
                       els[e].every(h=>ok(i|j|h))?z|j:z,0)]));
for(let x of [...L,56])for(let y of [...L,56])if(!(x&y))dc[x][y]=D(x,y);
const bank0=[];
for(let x of [...L,56])for(let y of [...L,56])if(!(x&y)){
 const host=gid(E.filter(e=>els[x].some(i=>J[e][i]&y)));
 bank0.push({x,y,host,sing:(n(x)===1?x:0)|(n(y)===1?y:0)});
}
function rows(g,S,triple=false) {
 return bank0.filter(r=>(triple||r.x!==56&&r.y!==56)
   &&(sign(S)!==0||sign(r.x)!==sign(r.y))&&!(r.sing&S)&&!(g&~r.host)
   &&els[r.x].every(i=>dc[r.y][i]&S)&&els[r.y].every(i=>dc[r.x][i]&S));
}
const close=(a,g)=>{for(let k=0;k<6;k++){let b=a;for(let e of E)
   if((g&edge[e])&&(e&a))a|=e;if(a===b)return a;}return a};
const coupled=(g,e)=>!!((g&edge[e])&&close(e&-e,g^edge[e])&(e^(e&-e)));
const Sg=g=>bits(g).reduce((s,e)=>s|e,0);
const Gpos=19, Gneg=3584;
check(rows(Gneg,56,true).every(r=>r.x&7),"pure negative");
const graphs=[];
for(let g=1;g<4096;g++){
 let S=Sg(g);if(close(S&-S,g)!==S)continue;
 let Q=gid(E.filter(e=>coupled(g,e)));if(!Q)continue;
 let raw=rows(g,S);
 if((g&Gpos)===Gpos)check(raw.every(r=>r.x&56),"positive triangle");
 if((g&Gneg)===Gneg)check(raw.every(r=>r.x&7),"negative triangle");
 if(!raw.some(r=>sign(r.x)===1)||!raw.some(r=>sign(r.x)===-1))continue;
 check(!sign(S),"all cycles mixed");
 let a=raw.reduce((m,r)=>m&(r.x|r.y),63);
 if(!a)check(g===492&&raw.every(r=>n(r.x)===2&&sign(r.x)),"unmarked graph");
 graphs.push({g,S,Q,raw});
}
const projections=[[2,[9,36],[17,20],[24,48]],[4,[17,34],[9,10],[24,40]],
                  [32,[3,9],[5,17],[6,24]]].map(([i,...G])=>[i,...G.map(gid)]);
function pOK(S,miss){
 for(let [i,...pairs] of projections)if(S&i&&!pairs.every(J=>miss&J))return false;
 return true;
}
// If h has no unit witness, each robust e not containing h must admit every
// pair among the three residual labels outside e and h.
const missing=V.map(h=>[h,gid(E.filter(e=>e&h||
            els[63^(e|h)].every(i=>((J[e][i]|i)&(63^(e|h)))===(63^(e|h)))))]);
function incomingCount(g){return missing.reduce((z,[h,K])=>g&~K?z|h:z,0)}
function turn(g,h){
 let [a,b]=[11,21,38,56].filter(x=>x&h),d=g&~gid(E.filter(e=>e&h));
 return els[a^h].some(i=>g&edge[i|h]&&els[b^h].some(j=>g&edge[j|h]&&close(i,d)&j))
}
const turns=g=>V.reduce((m,h)=>m|(turn(g,h)?h:0),0);
function wheel(e,w){
 let row=J[e];
 for(let i of els[w[0]]){
   let a=i;
   for(let j=1;j<6&&a;j++){let b=0;for(let k of els[a])b|=row[k];a=b&w[j]}
   if(a&row[i])return true;
 }
 return false;
}
const bank=new Map();
function words(p){
 let {S,g}=p;
 let raw=p.raw.filter(r=>[r.x,r.y].every(x=>!(n(x)==2&&(g&edge[x]))));
 let key=S+':'+raw.map(r=>64*r.x+r.y).join('.');
 if(!bank.has(key)){
  let out=Array.from({length:64},()=>[]),w=[],W=[];
  for(let r of raw)out[r.x].push(r.y);
  function rec(i){
   if(i<6){
    for(let x of i?out[w[i-1]]:L)if(!i||x>=w[0]){w[i]=x;rec(i+1)}
    return;
   }
   if(!out[w[5]].includes(w[0]))return;
   for(let j=1;j<6;j++)if(w[0]===w[j]){
    for(let k=1;k<6;k++){
     if(w[k]===w[(k+j)%6])continue;if(w[k]>w[(k+j)%6])return;break;
    }
   }
   let t=[],one=0,alt=63,h=0,signs=0;
   for(let j=0;j<3;j++){
    let m=S;
    for(let k of [j,j+3]){
     m&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
     alt&=w[k]|w[(k+1)%6];h|=w[k];signs|=1<<(1+sign(w[k]));
    }
    if(!m)return;if(n(m)==1)one|=m;t.push(m);
   }
   if(one&h)return;
   let miss=gid(E.filter(e=>w.some(x=>!(x&e))));
   W.push({w:[...w],t,alt,h,signs,one,miss,fit:gid(E.filter(e=>wheel(e,w)))});
  }
  rec(0);bank.set(key,W);
 }
 return bank.get(key).filter(w=>!(g&~w.fit))
}
function reduce(p,W) {
 while(W.length){
  let must=63,miss=0,both=0;
  for(let t of W){must&=t.h;miss|=t.miss;both|=t.signs}
  if((p.g&~miss)||(both&5)!==5||!pOK(p.S,miss))return;
  let L=W.filter(t=>!(t.one&must));
  if(L.length===W.length)return {...p,W,A:W.reduce((m,t)=>m&t.alt,63),miss,must};
  W=L;
 }
}

// Each active pair assigns opposite strict signs to all limiting secants of
// the two supports. Every graph edge also has a shared limiting secant.
const inc=Array.from({length:64},(_,m)=>gid(E.filter(e=>e&m)));
const axes=(p,x,y)=>{
 const A=(n(x)===2&&!(x&~p.S))?x:0,B=(n(y)===2&&!(y&~p.S))?y:0;
 let q=A|B,L=[];
 for(let i=q;;i=(i-1)&q){
  let j=q^i;
  if((!A||((A&i)&&(A&j)))&&(!B||((B&i)&&(B&j)))&&!(inc[i]&inc[j]&p.g)){
   L.push({P:i,N:j,l:i|(inc[i]<<6),r:j|(inc[j]<<6)})
  }
  if(!i)break;
 }
 return L;
}
function feasible(p,t){
 let {w}=t,[d,e,f]=t.t,mask=63|(p.g<<6);
 let A=axes(p,w[0],w[3]),B=axes(p,w[1],w[4]),C=axes(p,w[2],w[5]);
 let good=(z,x,y)=>{
   let h=z&~x,l=z&~y;return h&&l&&((h!==l)||n(h)>1||!((t.h|p.R)&h))
 };
 for(let x of A)for(let z of C)if(good(e,x.P|z.N,x.N|z.P))for(let y of B){
   if(((x.l&z.l&y.r)|(x.r&z.r&y.l))&mask)continue;
   if(good(d,y.N|z.N,y.P|z.P)&&good(f,x.N|y.N,x.P|y.P))return true;
 }
 return false;
}
const active=(p,w)=>w.some(x=>n(x)==2&&!(x&~p.S));
const Q=[];let total=0;
for(let p of graphs) {
 let R=incomingCount(p.g);
 let z=reduce({g:p.g,S:p.S,Q:p.Q,Z:turns(p.g),R},words(p).filter(t=>!(t.one&R)));
 if(!z)continue;total++;
 let y=reduce(z,z.W.filter(t=>feasible(z,t)));
 if(y)Q.push(y);
}
const passive=Q.map(p=>reduce(p,p.W.filter(t=>!active(p,t.w)))).filter(Boolean);
for(let p of Q){
 check(p.A,"mark");
 if(p.Z)check(p.A&25,"turn mark");
}
const counts=[graphs.length,total,Q.length,passive.length];
console.log(counts.join(" "));
check(counts.join()==="1682,677,453,28","counts");
