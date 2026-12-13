// Angular and cone reductions for 245727. Pure ECMAScript, no imports.
"use strict";
function check(b,m) { if (!b) throw Error(m); }
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const els=Array.from({length:64},(_,i)=>el(i)), n=s=>els[s].length;
const txt=s=>els[s].map(a=>V.indexOf(a)+1).join("");
const num=s=>[...s].reduce((k,i)=>k|V[i-1],0);
const E="12 13 14 15 23 24 25 26 35 36 45 46 56".split(" ").map(num);
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i]));
const bits=g=>E.filter(e=>g&edge[e]), gid=q=>q.reduce((a,e)=>a|edge[e],0);
const L=V.concat(E), sign=x=>x&7?(x&56?0:1):-1;
const ok=t=>n(t)===3&&![7,38,52,56].includes(t);
const D=(x,y)=>V.reduce((s,k)=>els[y].some(b=>els[x].every(a=>ok(a|b|k)))?s|k:s,0);
const dc=Array.from({length:64},()=>Array(64).fill(0));
const J=[];
for(let e of E) J[e]=Object.fromEntries(V.map(i=>[i,V.reduce((z,j)=>
                       els[e].every(h=>ok(i|j|h))?z|j:z,0)]));
for(let x of L)for(let y of L)if(!(x&y))dc[x][y]=D(x,y);

const bank0=[];
const Wadj=Array.from({length:4096},()=>({}));
for(let x of L)for(let y of L)if(!(x&y)){
 const z=dc[x][y]&dc[y][x]&~(x|y);
 if(!z||els[x].some(i=>!(dc[y][i]&z))||els[y].some(i=>!(dc[x][i]&z)))continue;
 let a=Wadj[64*x+y],host=0;
 for(let e of E){
   let t=a[e]=[];
   for(let i of els[x]){
     t[i]=0;
     for(let j of els[y])if(J[e][i]&j&&els[z].some(h=>ok(i|j|h)))t[i]|=j;
     if(t[i])host|=edge[e];
   }
 }
 bank0.push({x,y,host,sing:(n(x)===1?x:0)|(n(y)===1?y:0)});
}
function rows(g,S) {
 return bank0.filter(r=>!(r.sing&S)&&!(g&~r.host)
  &&(sign(r.x)!==sign(r.y))
  &&els[r.x].every(i=>dc[r.y][i]&S)&&els[r.y].every(i=>dc[r.x][i]&S));
}
const close=(a,g)=>{for(let k=0;k<6;k++){let b=a;for(let e of E)
   if((g&edge[e])&&(e&a))a|=e;if(a===b)return a;}return a};
const coupled=(g,e)=>!!((g&edge[e])&&close(e&-e,g^edge[e])&(e^(e&-e)));
const Sg=g=>bits(g).reduce((s,e)=>s|e,0);



const graphs=[];
for(let g=1;g<8192;g++){
 let S=Sg(g);if(close(S&-S,g)!==S)continue;
 let Q=gid(E.filter(e=>coupled(g,e)));if(!Q)continue;
 if(sign(S)||n(S)>4)continue;
 let raw=rows(g,S);
 if(!raw.some(r=>sign(r.x)===1)||!raw.some(r=>sign(r.x)===-1))continue;
 let a=raw.reduce((m,r)=>m&(r.x|r.y),63);
 graphs.push({g,S,Q,raw,alt:a});
}
const projections=[[4,[9,10],[24,40],[17,18,34]],[32,[9,17],[3,5],[10,18,20]]].map(([i,...G])=>[i,...G.map(gid)]);
function pOK(S,miss){
 for(let [i,...pairs] of projections)if(S&i&&!pairs.every(J=>miss&J))return false;
 return true;
}
// If h has no unit witness, each robust e not containing h must admit every
// pair among the three residual labels outside e and h.
const missing=V.map(h=>[h,gid(E.filter(e=>e&h||
            els[63^(e|h)].every(i=>((J[e][i]|i)&(63^(e|h)))===(63^(e|h)))))]);
function incomingCount(g){return missing.reduce((z,[h,K])=>g&~K?z|h:z,0)}

function wheel(e,w){
 for(let i of els[w[0]]){
   let a=i;
   for(let j=1;j<=6&&a;j++){
     let b=0,pr=w[j-1],nx=w[j%6],row=Wadj[64*pr+nx][e];
     for(let k of els[a])b|=row[k];a=b
   }
   if(a&i)return true;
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



const initial=[];
for(let p of graphs) {
 let R=incomingCount(p.g);
 let z=reduce({g:p.g,S:p.S,Q:p.Q,R},words(p).filter(t=>!(t.one&R)));
 if(z)initial.push(z);
}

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

const Q=initial.map(p=>reduce(p,p.W.filter(t=>feasible(p,t)))).filter(Boolean);
const Z=Q;
const mates=x=>((x&7)<<3)|((x&56)>>3),mg=g=>gid(bits(g).map(mates));
const rot=(w,k)=>w.slice(k).concat(w.slice(0,k)),id=w=>w.reduce((n,x)=>n*64+x,0);
const B=new Map();
function canon(w){let a=id(w),u=B.get(a);if(!u){u=w.slice();B.set(a,u)}return u}
function orient(w){let v=canon(w);if(!v.r)v.r=V.map((_,i)=>canon(rot(w,i)));
 return v}

for(let p of Z)for(let t of p.W)for(let w of orient(t.w).r)orient(w);
const fit=(q,x)=>edge[x]?q.g&edge[x]:q.S&x;
const markok=(p,q)=>!((q.A&p.A&(p.S^q.S))||(q.g&~p.miss)||(p.g&~q.miss));

const Z4=Z,Zmap=Object.fromEntries(Z4.map(p=>[p.g,p]));
const needed=Object.fromEntries(E.map(e=>[e,Array.from({length:64},(_,i)=>i).filter(i=>!(i&e)&&ok(i)).reduce((a,x)=>a&x,63)]));
const chord=(p,q,e)=>{
 let m=p.A&q.A;if(!m)return true;
 let l=needed[e];return !(l&~(p.S&q.S)||l&(p.A|q.A)||e&m)&&markok(p,q)
};
function charged(pool){
 return pool.map(p=>{
  let U=gid(bits(p.Q).filter(e=>pool.some(q=>(q.Q&edge[e])&&chord(p,q,e))));
  return {...p,C:gid(E.filter(e=>coupled(U,e)))}
 }).filter(q=>q.C);
}
const rim=charged(Z4);
check(Z4.length===129&&rim.length===109,"charged table I");
const act=(p,x)=>!(x&~p.S);
const base=(p,x)=>act(p,x)?x:0;
const both=(x,y)=>x.reduce((m,h,i)=>m|h|y[i],0);
const tag=new Map;
function upd(q,through,r){
 let k=q.g*4096+through*64+r;
 if(tag.has(k))return tag.get(k);
 let c=reduce(q,q.W.filter(t=>!(t.one&r)&&!(t.h&through)));

 tag.set(k,c);return c;
}
function coarseEx(p,w,v,P){
 let all=both(w,v)|p.must, through=w.map((x,i)=>base(p,x)&base(p,v[i])),Y=w.map((x,i)=>x|v[i]);
 let B=0;
 for(let x of [...w,...v])if(act(p,x))B|=x;
 let m=B|p.must;
 if(through.some((h,i)=>h&(Y[(i+1)%6]|Y[(i+5)%6])))return 0;
 let L=[];
 for(let i=0;i<6;i++){
  let x=w[i],y=v[i],left=(i+5)%6,right=(i+1)%6;
  if(base(p,x)===base(p,y)){L.push(null);continue}
  let I=(act(p,x)?edge[x]:0)|(act(p,y)?edge[y]:0);
  let R=p.S|Y[left]|Y[right],ex=through[left]|through[right],U=[];
  for(let q of rim){
    if(!P.has(q.g)||I&~q.C||q.S&ex||I&~q.Q||!fit(q,x)||!fit(q,y))continue;
    let z=upd(q,through[i],R);
    if(!z||!markok(p,z))continue;
    U.push(z);
  }
  if(!U.length)return 1;
  L.push(U)
 }
 if(!L.some(Boolean))throw Error("no change");
 const adj=(q,z)=>!(q&&z&&q.A&z.A&(all|(q.S^z.S)|(p.R&~q.S)));
 let T=[];
 function dfs(i){
   if(i===6)return adj(T[5],T[0]);
   if(!L[i]){T[i]=null;return dfs(i+1)}
   let seen=new Set;
   for(let q of L[i]){
    let s=(q.A<<6)|(q.A&q.S&~all);if(seen.has(s))continue;seen.add(s);
    if(i&&!adj(q,T[i-1]))continue;
    if(i>=2&&T[i-2]&&(q.A&T[i-2].A&m))continue;
    if(i>=4&&T[i-4]&&(q.A&T[i-4].A&(m|(T[i-2]?.A||0))))continue;
    T[i]=q;if(dfs(i+1))return true;
   }
   return false;
 }
 return dfs(0)?L:2;
}

function explore(g,P=new Set(rim.map(q=>q.g))){
 const p=Zmap[g],U=p.W.flatMap(t=>[...new Set(orient(t.w).r)]);
 let M=new Map,sg=w=>id(w.map(x=>base(p,x)));
 for(let w of U){
  let k=sg(w);if(!M.has(k))M.set(k,[]);M.get(k).push(w)
 }
 let C=new Map([...M.keys()].map(k=>[k,k]));function root(a){while(C.get(a)!==a)a=C.get(a);return a}
 let total=0, links=[];
 for(let [k,X] of M)if(k===Math.min(...X[0].r.map(sg))){
   for(let [s,Y] of M)if(root(k)!==root(s)){
     let pair;
     search:for(let w of X)for(let v of Y){
       total++;
       let L=coarseEx(p,w,v,P);
       if(!Array.isArray(L))continue;
       pair=[w,v,L];break search
     }
     if(!pair)continue;
     let [w,v,L]=pair;links.push([w.map(txt),v.map(txt),L.map(x=>x?.map(q=>q.g))]);
     for(let i=0;i<6;i++)C.set(root(sg(w.r[i])),root(sg(v.r[i])));
   }
 }
 let R=new Map;
 for(let t of p.W) {
  let a=root(sg(t.w));if(!R.has(a))R.set(a,[]);R.get(a).push(t);
 }
 let U0=[];for(let [k,W] of R){
    if(!orient(W[0].w).r.every(w=>root(sg(w))===k))continue;
    let z=reduce(p,W);if(z)U0.push([z.W.length,txt(z.A),txt(z.must)])
 }
 console.log(g,M.size,total,links.length,U0);check(!U0.length,"signature survived")
}

explore(54); explore(108);
const exclude=new Set([54,108,mg(54),mg(108)]);
explore(323,new Set(rim.filter(q=>!exclude.has(q.g)).map(p=>p.g)));
exclude.add(323);exclude.add(mg(323));
const survivors=Z.filter(p=>!exclude.has(p.g)),signed=charged(survivors);
check(survivors.length===124&&signed.length===100,"charged table II");
const carrying=e=>signed.filter(p=>p.C&edge[num(e)]);

const bad=(e,h)=>carrying(e).filter(p=>!(p.A&num(h))).map(p=>p.g);
const equal=(a,b)=>a.join(",")===b.join(",");
for(let [e,h,I] of [["12","3",[281,643]],["13","2",[90,643]],["23","1",[90,281]]]){
 console.log(e,carrying(e).length,"exceptions",bad(e,h));
 check(equal(bad(e,h),I),"pure exceptions");
}
check(carrying("15").every(p=>p.g===90||p.A&num("24")),"15 marks");
for(let [g,S,I,h,lists] of [
  [90,"1235","12","3","4 45 46 35 36 12"],
  [281,"1235","13","2","4 45 46 25 26 13"],
  [643,"1236","23","1","4 46 15 14 5 56 23"]]){
 let p=Zmap[g],pair=num(I),U=lists.split(" ").map(num);
 check(p&&p.S===num(S)&&p.g===p.Q&&bits(p.g).length===4,"square");
 check((p.must&8)&&!p.W.some(t=>t.w.some(x=>sign(x)===1&&x!==pair)),"forced active");
 let W=p.W.filter(t=>t.w.filter(x=>x===pair).length<=1);
 check(W.length&&W.every(t=>t.w.every(x=>U.includes(x))&&(t.alt&8)),"listed words");
 for(let t of W)for(let i=0;i<6;i++){
   let b=x=>x===pair||!!(x&num(h));
   check(b(t.w[i])!==b(t.w[(i+1)%6]),"repair");
   if(g===643){
    check(!!(t.w[i]&8)!==(t.w[i]===pair||!!(t.w[i]&16)),"second repair")
   }
 }
 console.log(g,p.W.length,W.length,txt(p.A),txt(p.must));
}
for(let e of ["26","36"]){
 let C=carrying(e).filter(p=>!(p.A&9));
 console.log(e,carrying(e).length,"outside marks 1 and 4",C.map(p=>p.g));
 check(C.every(p=>p.g===960||(p.A&16)),"other 5");
 for(let p of C)if(p.g!==960){
   let v=reduce(p,p.W.filter(t=>!(t.h&8)));
   if(v&&!(v.A&1)){
    check(p.g===2566&&v.W.every(t=>t.w.every(x=>!!(x&2)!==!!(x&16))),"residual 25");
   }
 }
}
let z=Zmap[960],T960=reduce(z,z.W.filter(t=>!t.w.includes(6)));
check(z.S===54&&T960&&(T960.A&1),"unmarked exception");
console.log("no 23 at 960:",T960.W.length,txt(T960.A));
