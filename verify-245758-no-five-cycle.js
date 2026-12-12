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


// Five supported labels. Cache by the six base-64 slot digits.
const F5=Q.filter(p=>n(p.S)===5), G5=Object.fromEntries(F5.map(p=>[p.g,p]));
const rot5=(w,j)=>w.slice(j).concat(w.slice(0,j)),id5=w=>w.reduce((v,x)=>v*64+x,0);
const r5=(w,i)=>w.rots?w.rots[i]:rot5(w,i);
const ar=(w,j)=>w[j]|w[j+2]|w[j+4];
const bothSlot=(p,x)=>edge[x]?!!(edge[x]&p.g):!!(x&p.S);
const uniq=new Map(),cacheW=(w,gen=false)=>{
 let k=id5(w),v=uniq.get(k);
 if(!v){v=w.slice();uniq.set(k,v);v.all=ar(v,0)|ar(v,1)}
 if(gen&&!v.rots)v.rots=V.map((_,i)=>cacheW(rot5(v,i)));
 return v;
};
function iw(q){
 if(q.iw)return q.iw;
 let W=[];
 for(let t of q.W){
   let t0=cacheW(t.w,true);
   W.push(...new Set(t0.rots));
 }
 return q.iw=W;
}
// y is centered at the terminal, starting toward p; w starts toward that terminal.
// b is the set of possible reciprocal slots (singletons low, edge bits shifted by 6).
function borderAll(q,w){
 let L=q.map.get(w);
 if(L!==undefined)return L;
 let X=[],b=0;
 for(let y of iw(q)){
   if(w[0]&y[3]||w[1]&y[4]||w[2]&y[5]||w[3]&y[0]||w[4]&y[1]||w[5]&y[2])continue;
   X.push(y);
   b|=edge[y[0]]?edge[y[0]]<<6:y[0];
 }
 q.map.set(w,L={X,b});
 return L;
}
// Every terminal tested below has all six unit witnesses.
const ends=Q.filter(q=>n(q.S)<6).map(q=>{
 let z=reduce(q,q.W.filter(t=>!t.one));if(z){z.map=new Map();return z}
}).filter(Boolean);
const endBank=new Map();
function end5(a,I){
 let key=a*64+I;if(endBank.has(key))return endBank.get(key);
 let L=ends.filter(q=>(q.S&a)&&(q.Q&edge[I])&&!(q.A&a));
 endBank.set(key,L);return L
}
const coQ=(p,q)=>!((p.A&q.A&~q.S)||(q.g&~p.miss)||(p.g&~q.miss));
const contain=h=>h|(inc[h]<<6);
function between(a,b,H){
 if(!a||!b)return false;
 for(let h of els[H])if((!(a&~contain(h)))&&(!(b&~contain(h))))return false;
 return true;
}
function activeOne(p,w){
 let L=p.end.get(w);
 if(L)return L;
 let a=63^p.S,I=w[0];L=[];
 for(let q of end5(a,I))if(coQ(p,q)){
   let b=borderAll(q,w).b&p.mark;
   if(b)L.push({q,b});
 }
 p.end.set(w,L);return L
}
const usable=(q,set)=>!G5[q.g]||set.has(q.g);
// First keep one side of a missing-label switch, with active positions 0,2,4.
function prep5(){
 const P=new Map();
 for(let p of F5){
  p.end=new Map();p.mark=p.S|(p.g<<6);
  if(!(p.A&~p.S)){P.set(p.g,null);continue}
  let L=[];
  for(let t of p.W){
   let w0=cacheW(t.w,true),w=cacheW(r5(w0,w0[0]&~p.S?1:0),true);
   L.push({w,L:[0,2,4].map(i=>activeOne(p,r5(w,i)))})
  }
  P.set(p.g,L);
 }
 return P
}
function side5(p,t,set){
 let w=t.w,M=p.must|ar(w,0);
 let z=t.L.map(l=>[...new Set(l.filter(x=>usable(x.q,set)).map(x=>x.q.A))]);
 for(let a of z[0])for(let b of z[1])if(!(a&b&M))
   for(let c of z[2])if(!(c&((a|b)&M|a&b)))return true;
 return false;
}
function sideFilter(P){
 let d=1;
 while(d){
  d=0;
  for(let [g,L] of P){
   if(L===null)continue;
   L=L.filter(t=>side5(G5[g],t,P));
   if(L.length)P.set(g,L);
   else{P.delete(g);d++}
  }

 }
 return P;
}
const stats5=P=>V.map(a=>{let T=[...P].filter(([g,L])=>G5[g].S===(63^a)&&L);return [a,T.length,T.reduce((n,[g,L])=>n+L.length,0),T.reduce((n,[g,L])=>n+L.length**2,0)]});

// Coarse pairing uses only supports and guaranteed marks after the reciprocal tests.
function two5(p,w,v,H,set){
 let Z=[],seen=new Set(),r=v[0];
 for(let {q,b} of activeOne(p,w)){
  if(!usable(q,set)||!bothSlot(q,r))continue;
  let key=64*q.A+q.S;
  if(seen.has(key))continue;
  let y=borderAll(q,v).b&p.mark;
  if(!between(b,y,H))continue;
  Z.push(q);seen.add(key)
 }
 return Z
}
function ring(p,w,v,set){
 let H=ar(w,0)|ar(v,1),m=H|p.must,both=m|w.all|v.all;
 let L=[];
 for(let i=0;i<6;i++){
   let x=r5(w,i),y=r5(v,i);
   let R=i&1?two5(p,y,x,H,set):two5(p,x,y,H,set);if(!R.length)return 0;
   L.push(R)
 }
 const f=L.map(M=>M.reduce((a,q)=>a&q.A,63));
 if((f[0]&f[2]&f[4])||(f[1]&f[3]&f[5]))return 1;
 const adj=(q,r)=>!(q.A&r.A&(both|(q.S^r.S)|(p.R&~q.S)));
 const T=[];
 function dfs(i){
  if(i===6)return adj(T[5],T[0]);
  for(let q of L[i]){
    if(i&&!adj(q,T[i-1]))continue;
    if(i>=2&&(q.A&T[i-2].A&m))continue;
    if(i>=4&&(q.A&T[i-4].A&(m|T[i-2].A)))continue;
    T[i]=q;if(dfs(i+1))return true;
  }
  return false;
 }
 return dfs(0)?3:2
}
function pairs5(P,a){
 let counts=[0,0,0,0],out=[];
 for(let [g,T] of P){
   let p=G5[g];if(p.S!==(63^a)||!T)continue;
   let Y=[];
   for(let {w} of T)for(let {w:u} of T)for(let v of new Set([1,3,5].map(j=>r5(u,j)))){
     cacheW(v,true);
     let z=ring(p,w,v,P);counts[z]++;if(z===3)Y.push([[...w],[...v]])
   }
   if(Y.length)out.push([g,Y])
 }
 console.log('missing',txt(a),'after first pair screen',counts.join(','));return out;
}

function border(q,p,w){return borderAll(q,w).X.filter(y=>bothSlot(p,y[0]))}
const edgefit=bothSlot;
let chosen;
// Final response filter retains the two cyclically oriented word lists at each site.
// In the exceptional graph 466 the central toggling bit is 1 (hue 1), not the missing 4.
function qbag(p,w,v){
 let sp=p.g===466,a=63^p.S;
 let i=sp?!(w[0]&1):!!(w[0]&a),I=i?v[0]:w[0],J=i?w[0]:v[0],bag=[];
 for(let q of sp?ends:end5(a,I)){
  if(!usable(q,chosen)||!(q.Q&edge[I])||sp&&J===48&&!(q.Q&edge[J]))continue;
  if((p.A&q.A&~q.S)||(q.g&~p.miss)||(p.g&~q.miss)||(J&~q.S)||edge[J]&~q.g)continue;
  let Z=border(q,p,w),T=border(q,p,v);
  if(Z.length&&T.length)bag.push({q,Z,T})
 }
 return bag;
}
const arm=(w,i)=>w[i]|w[i+2]|w[i+4];
// q_i's reciprocal slots 1,5 point toward q_{i-1},q_{i+1} respectively.
// Z and T must independently admit simultaneous equal-bearing disjoint responses.
function activeRing(p,w,v){
 let H=arm(w,0)|arm(v,1),m=H|p.must,both=m|arm(w,1)|arm(v,0);
 let L=V.map((_,i)=>qbag(p,r5(w,i),r5(v,i)));

 for(;;){
  if(L.some(x=>!x.length))return null;
  let changes=0;
  for(let i=0;i<6;i++){
   let left=L[(i+5)%6],right=L[(i+1)%6],op=L[(i+3)%6],tw=L[(i+2)%6],bw=L[(i+4)%6];
   let strip=L[i].filter(o=>{
    let q=o.q,adj=r=>!(q.A&r.q.A&(both|(r.q.S^q.S)|(p.R&~q.S)));
    if(!op.some(r=>true)||!tw.some(t=>bw.some(b=>!(q.A&t.q.A&b.q.A||q.A&m&(t.q.A|b.q.A)))))return false;
    let al=left.filter(adj),ar=right.filter(adj);if(!al.length||!ar.length)return false;
    for(let a of ["Z","T"]){
     let prev=o[a];
     o[a]=prev.filter(x=>{
       if(!o[a==="Z"?"T":"Z"].some(y=>!(x[0]&y[0]&H)))return false;
       if(!ar.some(r=>edgefit(r.q,x[5])&&(r[a].some(y=>edgefit(q,y[1])&&x.every((z,k)=>!(z&y[(k+5)%6]))))))return false;
       if(!al.some(r=>edgefit(r.q,x[1])&&(r[a].some(y=>edgefit(q,y[5])&&x.every((z,k)=>!(z&y[(k+1)%6]))))))return false;
       return true;
     });
     changes+=prev.length-o[a].length;if(!o[a].length)return false;
    }
    return true;
   });
   changes+=L[i].length-strip.length;L[i]=strip;
  }
  if(!changes)return L;

 }
}

// Exchange hues 2 and 3, and hues 4 and 5, fixing 1 and 6.
const perm=x=>x&33|(x&10)<<1|(x&20)>>1,pg=g=>gid(bits(g).map(perm));
function pool(U){let G=new Set([369,466]);for(let [g,T] of U)if(T.length){G.add(g);G.add(pg(g))}return chosen=G}
function AC(U){
 let Z=[],n=0;
 for(let [g,V] of U){
  let p=G5[g];p.end=new Map();p.mark=p.S|(p.g<<6);let T=[];
  for(let [w,v] of V){let W=cacheW(w,true),V0=cacheW(v,true);
   let c=activeRing(p,W,V0);if(c){T.push([w,v]);n++}
  }
  if(T.length)Z.push([g,T])
 }
 console.log('after response test',U.length,'graphs,',n,'surviving pairs');return Z;
}function specialPairs(){
 let p=G5[466],A=p.W.filter(t=>!t.w.includes(9));let Z=[];
 for(let t of A)for(let u of A)for(let v of new Map(V.map((_,k)=>rot5(u.w,k)).filter(y=>!(y[0]&1)).map(y=>[id5(y),y])).values()){
    let w=rot5(t.w,(t.w[0]&1)?0:1);Z.push([w,v]);
 }
 return [[466,Z]];
}
function specialChecks(){
 let p=G5[466];
 check(pg(466)===369&&(p.A===1)&&p.S===55,"exception symmetry");
 for(let {w} of p.W){
   if(w.includes(9))check(w.every((x,j)=>x===(j%2===w.indexOf(9)%2?9:48)),"14-56");
   else check(w.every((x,j)=>(x&1)?(x===3||x===17):[8,24,40,48].includes(x))
      &&w.filter(x=>x===48).length<=1,"ordinary form");
 }
 let R=ends.filter(q=>usable(q,chosen)&&coQ(p,q)&&(q.Q&edge[48]));
 check(R.every(q=>!(q.g&edge[9])),"exception/exception");
 let B=R.filter(q=>q.Q&(edge[3]|edge[17]));
 check(B.length===1&&B[0].g===2121&&B[0].A===12,"exception/ordinary");
}
function stage1(){
 check(F5.length===213&&F5.filter(p=>!(p.A&~p.S)).map(p=>p.g).join()==='369,466',"five list");
 const P=sideFilter(prep5());
 console.log('one side:',stats5(P));
 check(P.size===125,"one-side count");
 return P;
}
function stage2(P){
 let U=[1,2,8,32].flatMap(a=>pairs5(P,a));
 let G=pool(U);
 let B=[];
 for(let [g,T] of U){
    let p=G5[g],L=T.filter(([w,v])=>ring(p,cacheW(w,true),cacheW(v,true),G)===3);
    if(L.length)B.push([g,L])
 }
 for(let a of [1,2,8,32]){
    let f=T=>T.filter(([g])=>(G5[g].S^63)===a);
    let tot=T=>f(T).reduce((s,t)=>s+t[1].length,0);
    console.log('missing',txt(a),'pairs after recheck',tot(U),tot(B));
 }
 check(pool(B).size===39,"second pool count");
 return B
}
function stage3(B){
 pool(B);
 check(!AC(B).length,"ordinary guard responses");
}
function stage4(){
 pool([]);specialChecks();let U=specialPairs();
 check(U[0][1].length===2937,"special switch count");
 check(!AC(U).length,"exception responses");
}
stage3(stage2(stage1()));stage4();
