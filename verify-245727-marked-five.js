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
const Gpos=19, Gneg=7168;

const graphs=[];
for(let g=1;g<8192;g++){
 let S=Sg(g);if(close(S&-S,g)!==S)continue;
 let Q=gid(E.filter(e=>coupled(g,e)));if(!Q)continue;
 if(sign(S))continue;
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
const active=(p,w)=>w.some(x=>n(x)==2&&!(x&~p.S));

const Q=initial.map(p=>reduce(p,p.W.filter(t=>feasible(p,t)))).filter(Boolean);
console.log("cycle graphs at stages",graphs.length,initial.length,Q.length);
check(graphs.length===4018&&initial.length===2187&&Q.length===1355,"angular counts");

// Unit-neighbor response tables. A word is interned by six base-64 digits.
// The low six bits in a slot-set are singleton labels, then 13 edge bits.

const Z=Q.filter(p=>p.S!==63);
const F5=Z.filter(p=>n(p.S)===5),G5=Object.fromEntries(F5.map(p=>[p.g,p]));
const mates=x=>((x&7)<<3)|((x&56)>>3),mg=g=>gid(bits(g).map(mates));
const ordinary=F5.filter(p=>p.A&~p.S),special=F5.filter(p=>!(p.A&~p.S));
const qq=Z.map(q=>reduce(q,q.W.filter(t=>!t.one))).filter(Boolean);

const rot=(w,k)=>w.slice(k).concat(w.slice(0,k)),id=w=>w.reduce((n,x)=>n*64+x,0);
const B=new Map(),K=[];
function canon(w){let a=id(w),u=B.get(a);if(!u){u=w.slice();u.idx=K.length;K.push(u);B.set(a,u)}return u}
function orient(w){let v=canon(w);if(!v.r)v.r=V.map((_,i)=>canon(rot(w,i)));
 return v}
for(let p of Z){p.T=p.W.map(t=>orient(t.w));p.mask=(p.g<<6)|p.S}
for(let p of Z)for(let t of p.T)for(let w of t.r)orient(w);
for(let q of qq){q.T=q.W.map(t=>orient(t.w));q.U=[...new Set(q.T.flatMap(t=>t.r))];q.mask=(q.g<<6)|q.S}

const fit=(q,x)=>edge[x]?q.g&edge[x]:q.S&x;
const markok=(p,q)=>!((q.A&p.A&(p.S^q.S))||(q.g&~p.miss)||(p.g&~q.miss));

const ordRep=ordinary.filter(p=>p.S&56&&((63^p.S)&7));
const norm=(p,t)=>t[0]&~p.S?t.r[1]:t;
const qOK=(p,q,a,I)=>!!((q.S&a)&&(q.Q&edge[I])&&markok(p,q));

for(let [i,q] of qq.entries()){
 q.idx=i;for(let y of q.U){if(!y.lst)y.lst=[];y.lst.push(i)}
}
const bit=x=>edge[x]?edge[x]<<6:x;
const dis=(w,y)=>!(w[0]&y[3]||w[1]&y[4]||w[2]&y[5]||w[3]&y[0]||w[4]&y[1]||w[5]&y[2]);
const KB=K.filter(y=>y.lst);
const nK=Math.ceil(KB.length/32),KK=Array.from({length:6},()=>Array.from({length:64},()=>new Uint32Array(nK)));
for(let i=0;i<KB.length;i++){
 let y=KB[i];y.bt=bit(y[0]);
 for(let j=0;j<6;j++)for(let h of L)if(!(h&y[(j+3)%6]))KK[j][h][i>>5]|=1<<(i&31)
}
function resp(w){
 if(w.B)return w.B;
 const b=new Uint32Array(qq.length);
 let [A,B,C,D,E,F]=w.map((h,j)=>KK[j][h]);
 for(let i=0;i<nK;i++){
  let h=A[i]&B[i]&C[i]&D[i]&E[i]&F[i];
  while(h){let j=31-Math.clz32(h),y=KB[32*i+j],m=y.bt;h^=1<<j;
   for(let z=0;z<y.lst.length;z++)b[y.lst[z]]|=m}
 }
 return w.B=b
}
const arm=(w,j=0)=>w[j]|w[j+2]|w[j+4];
function prep(L){
 for(let p of L){
  let a=63^p.S;
  let nxt=qq.filter(q=>(q.S&a)&&markok(p,q));
  let to=Array.from({length:64},()=>[]);
  for(let q of nxt)for(let I of bits(q.Q))to[I].push(q);
  let options=w=>{let b=resp(w);return to[w[0]].filter(q=>b[q.idx]&p.mask)};
  p.u=p.T.map(t=>{let w=norm(p,t);return {w,m:arm(w)|p.must,l:[0,2,4].map(i=>options(w.r[i]))}});
 }
}
const valid=(pool,q)=>!G5[q.g]||!(G5[q.g].A&~G5[q.g].S)||pool.has(q.g);
function side(pool,t){
 let z=t.l.map(l=>[...new Set(l.filter(q=>valid(pool,q)).map(q=>q.A))]);
 for(let a of z[0])for(let b of z[1])if(!(a&b&t.m))
   for(let c of z[2])if(!(c&((a|b)&t.m|a&b)))return true;
 return false;
}
function sidefilter(L,P){
 for(;;){
  let n=0;
  for(let p of L)if(P.has(p.g)){
    p.u=p.u.filter(t=>side(P,t));
    if(!p.u.length){n++;P.delete(p.g);P.delete(mg(p.g))}
  }
  if(!n)break
 }
 return P;
}
function stats(L){
 for(let a of [1,2,4]){
  let O=L.filter(p=>p.S===(63^a)&&p.u.length);
  if(O.length)console.log("side",txt(a),O.length,O.reduce((n,p)=>n+p.u.length,0),O.reduce((n,p)=>n+p.u.length**2,0));
 }
}

// In the last two cases, compress inactive slots at fixed active labels.

function compress5(X){
 for(let p of X){
  let a=63^p.S,U=new Map;
  for(let t of p.W){
   let w=norm(p,orient(t.w));
   for(let i of [0,2,4]){
    let x=w.r[i],id=x[0]*4096+x[2]*64+x[4];
    if(id> x[2]*4096+x[4]*64+x[0]||id>x[4]*4096+x[0]*64+x[2])continue;
    if(!U.has(id))U.set(id,x.slice());
    let y=U.get(id);
    for(let j of [1,3,5])y[j]&=x[j];
   }
  }
  p.T=Array.from(U.values()).map(w=>{let u=orient(w);for(let v of u.r)orient(v);return u});
 }
}

const cont=h=>h|(inc[h]<<6);
function opp(x,y,H){
 for(let h of els[H])if(!(x&~cont(h))&&!(y&~cont(h)))return false;
 return true
}

const properMask=(p,q,H)=>p.S|((p.Q | (p.g&(inc[63^q.S]|~inc[H])))<<6);
function coarse(p,t,u,j,P){
 let w=t.w,v=u.w.r[j],m=t.m|u.m,both=m|arm(w,1)|arm(v,0),X=[];
 for(let i=0;i<6;i++){
  let s=w.r[i],r=v.r[i],l=i&1?u.l[((i+j)%6)>>1]:t.l[i>>1],h=i&1?s[0]:r[0];
  let A=resp(s),B=resp(r),F=[],z=new Set;
  for(let q of l){
   if(!(bit(h)&q.mask)||!valid(P,q))continue;
   let k=(q.A<<6)|(q.S&q.A&~both);if(z.has(k))continue;
   let m0=p.S===59?p.mask:properMask(p,q,arm(w)|arm(v,1)),x=A[q.idx]&m0,y=B[q.idx]&m0;
   if(!x||!y||!opp(x,y,arm(w)|arm(v,1)))continue;
   F.push(q);z.add(k);if(!q.A){F=[q];break;}
  }
  if(!F.length)return 0;X.push(F)
 }
 return markRing(p,X,m,both);
}
function stage(X,P){
 let cnt=[0,0,0,0],Z=[];
 for(let p of X){
  let U=[];
  for(let t of p.u)for(let u of p.u)for(let j of (u.w===u.w.r[2]?[1]:[1,3,5])){
   let z=coarse(p,t,u,j,P);cnt[z]++;if(z===3)U.push([t.w.slice(),u.w.r[j].slice()])
  }
  if(U.length)Z.push([p.g,U]);
 }
 console.log("pairs",cnt,Z.length);return Z
}

// For fixed words on the two sides use twelve sectors. Even sector 2k
// contains J e_k. The following broad sector contains e_{k+2}.

const Ein=Array.from({length:64},(_,r)=>gid(E.filter(x=>!(x&~r))));
const seatMask=L=>L|(Ein[L]<<6);
const normalSigns=Array.from({length:12},(_,i)=>V.reduce((m,b,j)=>{
 let d=(j+6-(i>>1))%6;
 return (d===1||d===2||((i&1)?d===3:d===((j&1)?0:3)))?(m|b):m;
},0));
function localT(p,w,o){
 if(!p.ts)p.ts=new Map();
 let key=(w[o]<<12)|(w[o+2]<<6)|w[o+4];
 if(!p.ts.has(key)){
  let U=[0,0,0];
  for(let t of p.W)for(let k=0;k<6;k++){
   let x=t.w;if(x[k]!==w[o]||x[(k+2)%6]!==w[o+2]||x[(k+4)%6]!==w[o+4])continue;
   for(let j=0;j<3;j++)U[j]|=t.t[(k+j)%3]
  }
  p.ts.set(key,[U,[U[2],U[0],U[1]]])
 }
 return p.ts.get(key)[o]
}
function reach(p,S,U){
 if(!p.reach)p.reach=new Uint8Array(4096);
 let k=(S<<6)|(U&S),u=p.reach[k];
 if(u)return u-1;
 let v=close(S&U,Ein[S]&p.g);
 p.reach[k]=1+v;return v
}
function signatures(p,w,v){
 let I=[w[0],v[1],w[2],v[3],w[4],v[5]], H=(arm(w)|arm(v,1)|arm(w,1)|arm(v,0)|p.R|p.must);
 let B0=localT(p,w,0),B1=localT(p,v,1);
 let hats=[B0[0],B1[0],B0[1],B1[1],B0[2],B1[2]];
 let ban=new Uint8Array(64);
 for(let a=0;a<64;a++){
  let m=0;
  for(let j=0;j<6;j++)m|=(I[j]&-I[j])^((a>>j&1)?I[j]:0);
  ban[a]=m
 }
 let Z=[],R=new Uint8Array(12),T=new Uint8Array(12);
 L:for(let a=0;a<64;a++){
  let E0=0;
  for(let k=0;k<12;k++){
   let r=p.S&~ban[a^normalSigns[k]];
   if(!r)continue L;
   E0|=Ein[r];R[k]=r
  }
  if(p.g&~E0)continue;
  for(;;){
   for(let k=0;k<12;k++){
    let y=T[k]=R[(k+11)%12]&R[k]&hats[k%6];
    if(!y)continue L;
    if(k>=6&&y===T[k-6]&&n(y)===1&&(H&y))continue L;
   }
   let d=false;
   for(let k=0;k<12;k++){
    let r=R[k],t=reach(p,r,T[k])&reach(p,r,T[(k+1)%12]);
    if(!t)continue L;
    if(t!==r){R[k]=t;d=true}
   }
   if(!d)break;
  }
  E0=0;for(let k=0;k<12;k++)E0|=Ein[R[k]];
  if(p.g&~E0)continue;
  Z.push([seatMask(R[0]),seatMask(R[2]),seatMask(R[4]),seatMask(R[6]),seatMask(R[8]),seatMask(R[10])])
 }
 return Z;
}

function coarseSig(p,w,v,A,P){
 let H=arm(w)|arm(v,1),m=H|p.must,both=m|arm(w,1)|arm(v,0),lists=[];
 if(!p.L)p.L=Array.from({length:64},(_,x)=>qq.filter(q=>qOK(p,q,63^p.S,x)));
 for(let i=0;i<6;i++){
  let I=i&1?v[i]:w[i],J=i&1?w[i]:v[i],X=[];
  let U=resp(w.r[i]),T=resp(v.r[i]);
  for(let q of p.L[I]){
   if(!valid(P,q)||!fit(q,J))continue;
   let c=properMask(p,q,H),x=U[q.idx]&c,y=T[q.idx]&c;
   if(!x||!y)continue;
   let rigid=(p.g&~p.Q&Ein[q.S])<<6, s=(q.A<<6)|(q.S&q.A&~both);
   X.push({q,x,y,s,rigid})
  }
  if(!X.length)return [];
  lists.push(X)
 }
 let done=[];
 O:for(let a of A){
  let X=[];
  for(let i=0;i<6;i++){
   let T=[],seen=new Set;
   for(let l of lists[i]){
     if(seen.has(l.s))continue;
     let x=l.x&a[i],y=l.y&a[(i+3)%6];
     if(!x||!y||!((x&y)||((x&~l.rigid)&&(y&~l.rigid))))continue;
     if(!l.q.A){T=[l.q];break}
     T.push(l.q);seen.add(l.s);
   }
   if(!T.length)continue O;X.push(T)
  }
  if(markRing(p,X,m,both)===3)done.push(a)
 }
 return done;
}
function markRing(p,X,m,both){
 let f=X.map(l=>l.reduce((m,q)=>m&q.A,63));
 if(f[0]&f[2]&f[4]||f[1]&f[3]&f[5])return 1;
 const adj=(a,b)=>!(a.A&b.A&(both|(a.S^b.S)|(p.R&~a.S)));
 const T=[];
 function dfs(i){
  if(i===6)return adj(T[5],T[0]);
  for(let q of X[i]){
    if(i&&!adj(q,T[i-1]))continue;
    if(i>=2&&(q.A&T[i-2].A&m))continue;
    if(i>=4&&(q.A&T[i-4].A&(m|T[i-2].A)))continue;
    T[i]=q;if(dfs(i+1))return true;
  }
  return false;
 }
 return dfs(0)?3:2
}

function stageSig(A,P){
 let n=0,K=0,Z=[];
 for(let [g,T] of A){
  let p=G5[g],Y=[];
  for(let [w,v,s] of T){
   
   let X=coarseSig(p,orient(w),orient(v),s||signatures(p,w,v),P);
   if(X.length){Y.push([w,v,X]);n++;K+=X.length}
  }
  if(Y.length)Z.push([g,Y])
 }
 console.log("signatures",Z.length,n,K);return Z;
}

// Translated equilateral tests and normalized rotations/reflections.

const xyz=new Uint32Array(4096);
const finish=(a,b,c)=>els[a].every(i=>els[b].every(j=>els[c].some(k=>ok(i|j|k))));
for(let a of L)for(let b of L)if(!(a&b))for(let c of L)
 if(!((a|b)&c)&&finish(a,b,c)&&finish(a,c,b)&&finish(b,c,a))xyz[(a<<6)|b]|=bit(c);
function cover(w){
 if(w.cover)return w.cover;
 return w.cover=w.map((x,i)=>{
  if(edge[x])return bit(x);
  let l=w[(i+1)%6],r=w[(i+5)%6];
  let A=E.filter(e=>(e&x)&&!(e&(l|r))&&sign(e)!==sign(l)&&sign(e)!==sign(r));
  return bit(x)|(gid(A)<<6);
 });
}
const compat=(C,a,b,d)=>{
 for(let k=0;k<6;k++)if(!(xyz[(a[k]<<6)|b[(k+d)%6]]&C[(k+3)%6]))return false;
 return true;
};
function ringCanon(w,v,S){
 let best;
 for(let i=0;i<6;i++){
  let f=i&1,idx=V.map((_,j)=>(i+(f?6-j:j))%6);
  let a=idx.map(k=>(f?v:w)[k]),b=idx.map(k=>(f?w:v)[k]);
  let s=id(a),t=id(b);
  if(!best||s<best.s||s===best.s&&t<best.t)
    best={s,t,w:a,v:b,idx:idx.map(k=>(k+3*f)%6)}
 }
 return {w:best.w,v:best.v,R:S.map(z=>best.idx.map(j=>z[j]))}
}
function blocks(M){
 let O=new Map;
 for(let [g,T] of M)for(let [a,b,S] of T){
  let {w,v,R}=ringCanon(a,b,S),k=id(w)+":"+id(v);
  if(!O.has(k))O.set(k,{w,v,G:[],R:[]});
  let t=O.get(k);t.G.push([g]);t.R.push(...R)
 }
 return [...O.values()];
}

const r5=(w,i)=>w.r[i],edgefit=fit;
// mode 3: plain adjacency. Mode 2: add cycle and sector restrictions.
// Mode 1: also use translated triangles and exclude identical crossing seams.
let chosen,mode;
function opt(p,q,w){
 if(!q.map)q.map=new Map();
 let c=q.map.get(w),b=0;
 if(!c){let X=q.U.filter(y=>dis(w,y));for(let y of X)b|=bit(y[0]);q.map.set(w,c={X,b})}
 return c.b&p.mask?c.X.filter(y=>fit(p,y[0])):[]
}
function qbag(p,w,v,H,R,i){
 let a=63^p.S,I=w[0]&a?v[0]:w[0],J=w[0]&a?w[0]:v[0],bag=[];
 for(let q of qq){
  if(!valid(chosen,q)||!(q.Q&edge[I])||!fit(q,J)||(q.A&p.A&(p.S^q.S))||(q.g&~p.miss)||((p.all??p.g)&~q.miss))continue;
  let Z=opt(p,q,w),T=opt(p,q,v);
  if(!Z.length||!T.length)continue;
  if(mode===3){bag.push({q,Z,T});continue}
  let c=properMask(p,q,H),Bz=0,Bt=0;
  for(let y of Z)Bz|=bit(y[0]);
  for(let y of T)Bt|=bit(y[0]);
  let l=0,r=0;
  for(let a of R)if((Bz&c&a[i])&&(Bt&c&a[(i+3)%6])){l|=a[i];r|=a[(i+3)%6]};
  if(!l)continue;
  Z=Z.filter(y=>bit(y[0])&l&c);
  T=T.filter(y=>bit(y[0])&r&c);
  if(Z.length&&T.length)bag.push({q,Z,T});
 }
 return bag;
}

const adjfit=(p,q,m,u)=>mode!==3&&edge[m]&&!(m&~p.S)?
     (mode!==1||m!==u)&&(q.Q&edge[m]):edgefit(q,m);
const together=(q,H,x,y)=>!(x[0]&y[0]&H)&&(mode===3||
     ([1,5].every(j=>((x[j]|y[j])&~q.S)||!(x[j]&y[j]))));
const compatible=(c,x,y,k)=>mode===1?compat(c,x,y,k):x.every((m,i)=>!(m&y[(i+k)%6]));
function activeRing(p,w,v,R){
 let H=arm(w,0)|arm(v,1),m=H|p.must,both=m|arm(w,1)|arm(v,0);
 let st=V.map((_,k)=>k&1?v[k]:w[k]);let L=V.map((_,i)=>qbag(p,r5(w,i),r5(v,i),H,R,i));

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
     let prev=o[a],c=cover((a==="Z"?w:v).r[i]);
     o[a]=prev.filter(x=>{if(mode!==3&&!(properMask(p,q,H)&bit(x[0])))return false;
       if(!o[a==="Z"?"T":"Z"].some(y=>together(q,H,x,y)))return false;
       if(!ar.some(r=>adjfit(q,r.q,x[5],st[(i+1)%6])&&(r[a].some(y=>adjfit(r.q,q,y[1],st[i])&&compatible(c,x,y,5)))))return false;
       if(!al.some(r=>adjfit(q,r.q,x[1],st[(i+5)%6])&&(r[a].some(y=>adjfit(r.q,q,y[5],st[i])&&compatible(c,x,y,1)))))return false;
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

function acs5(U){
 let M=[];
 for(let [g,T] of U){
  let p=G5[g],A=T.filter(([w,v,R])=>activeRing(p,orient(w),orient(v),R));
  if(A.length)M.push([g,A]);
 }
 console.log(M.length,M.map(([g,u])=>[g,u.length]));return M;
}

function mergedP(group){
 let p={S:G5[group[0][0]].S,g:0,all:8191,Q:0,R:63,must:63,miss:0,A:63};
 for(let [g] of group){
  let s=G5[g];p.g|=g;p.all&=g;p.Q|=s.Q;p.R&=s.R;p.must&=s.must;p.miss|=s.miss;p.A&=s.A
 }
 p.mask=p.S|(p.g<<6);
 return p;
}

const sym=p=>[p.g,mg(p.g)];
const pool=(...groups)=>new Set(groups.flatMap(A=>A.flatMap(([g])=>[g,mg(g)])));
const total=U=>U.reduce((n,[g,T])=>n+T.length,0);
const full=new Set(ordRep.flatMap(sym));
check(F5.length===704&&special.length===28&&full.size===676,"initial five-support states");

// Missing 3 (also 6 by symmetry): uncompressed, no cone or triangle filters.
const X3=ordRep.filter(p=>p.S===59);
prep(X3);sidefilter(X3,new Set(full));stats(X3);
const U3=stage(X3,full);check(U3.length===20&&total(U3)===104,"3 pair count");
chosen=full;mode=3;
check(!acs5(U3).length,"3 response test");

// Missing 1 or 2, with 3 and 6 marked-absence cases already excluded.
const X12=ordRep.filter(p=>p.S!==59);
compress5(X12);prep(X12);const P=sidefilter(X12,new Set(X12.flatMap(sym)));stats(X12);
const X1=X12.filter(p=>p.S===62),X2=X12.filter(p=>p.S===61);
const U2=stage(X2,P);check(U2.length===16&&total(U2)===99,"2 pair count");
const U1=stage(X1,pool(U2,X1.filter(p=>p.u.length).map(p=>[p.g])));
check(U1.length===80&&total(U1)===4105,"1 pair count");

// Use the surviving masks to check the 12-sector signatures against the responses.
const B2=stageSig(U2,pool(U1,U2)),B1=stageSig(U1,pool(U1,U2));
check(B2.length===8&&total(B2)===9&&B1.length===77&&total(B1)===1569,"signature counts");
chosen=pool(B1,B2);mode=2;
check(!acs5(B2).length,"2 response test");

// Missing 1 after excluding 2. Group by the actual rotations/reflections.
const C1=stageSig(B1,pool(B1));
check(C1.length===74&&total(C1)===1424,"final pairs");
chosen=pool(C1);mode=1;
const M1=blocks(C1);check(M1.length===94,"blocks");
let survivors=0;
for(const {w,v,G,R} of M1){
 const p=mergedP(G),L=activeRing(p,orient(w),orient(v),R);
 if(!L)continue;
 survivors++;
 check(w.join()==="36,1,36,1,36,1"&&v.join()==="1,36,1,36,1,36","residual words");
 check((p.R&10)===10,"witnessed 2 and 4");
 for(let cases of L){
   check(cases.map(o=>o.q.g).join()==="2566,4872","residual states");
   for(let {q} of cases){
    let h=q.g===2566?2:8;
    check(q.A&h&~q.S,"absent mark");
   }
 }
 // Equal neighbors cannot both lack their shared mark in the presence
 // of the witnessed apex. Alternating states force a parity triple.
}
check(survivors===1,"single residual block");
console.log("marked absence excluded");
