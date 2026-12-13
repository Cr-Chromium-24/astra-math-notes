// Exclusion of the exceptional five-support cycle graphs in 245727.
// Standalone ECMAScript. No imports. Bit order and label permutation as in 245727-local.md.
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
const rawGen=q=>n(q.S)<5||!(q.A&~q.S);
const fit=(q,x)=>edge[x]?q.g&edge[x]:q.S&x;
const markok=(p,q)=>!((q.A&p.A&(p.S^q.S))||(q.g&~p.miss)||(p.g&~q.miss));
const major=q=>{let a=63^q.S;return !!(q.A&a)};
const ordRep=ordinary.filter(p=>p.S&56&&((63^p.S)&7));
const norm=(p,t)=>t[0]&~p.S?t.r[1]:t;
const qOK=(p,q,a,I)=>!!((q.S&a)&&(q.Q&edge[I])&&markok(p,q));

const bit=x=>edge[x]?edge[x]<<6:x;
const rim=Z.filter(q=>n(q.S)<5||!(q.A&~q.S));
const spRep=special.filter(p=>p.g<mg(p.g));
const act=(p,x)=>!(x&~p.S);
const base=(p,x)=>act(p,x)?x:63^p.S;
const both=(x,y)=>x.reduce((m,h,i)=>m|h|y[i],0);
function phase(p,w){
 if(p.A)return !!(w[0]&(p.A&-p.A));
 for(let k=0;k<6;k++)if(sign(w[k]))return (sign(w[k])>0)!==!!(k&1);
 throw Error("no pure slot")
}
function grouped(p){
 let U=new Map;
 for(let w of p.T)for(let v of w.r){
  let t=id(v.map(x=>base(p,x)));
  if(!U.has(t))U.set(t,{v:v.slice(),side:phase(p,v)});
  let y=U.get(t);check(y.side===phase(p,v),"phase stable");
  for(let k=0;k<6;k++)y.v[k]&=v[k];
 }
 let W=[];
 for(let [t,y] of U){let w=orient(y.v);for(let u of w.r)orient(u);
    check(y.side===phase(p,w),"merged phase");
    if(w.r.every(z=>id(z.map(x=>base(p,x)))>=t))W.push(w)
 }
 return W;
}
function cases(p){
 let W=grouped(p),T=[];
 for(let w of W)for(let t of W)for(let v of new Set(t.r)){
   if(phase(p,w)===phase(p,v))continue;
   T.push([w,v]);
 }
 return T;
}
const tag=new Map;
function upd(q,through,r){
 let k=q.g*4096+through*64+r;
 if(tag.has(k))return tag.get(k);
 let c=reduce(q,q.W.filter(t=>!(t.one&r)&&!(t.h&through)));
 if(c){c.U=[...new Set(c.W.flatMap(t=>orient(t.w).r))];c.mask=c.S|(c.g<<6)}
 tag.set(k,c);return c;
}
const dis=(w,y)=>!(w[0]&y[3]||w[1]&y[4]||w[2]&y[5]||w[3]&y[0]||w[4]&y[1]||w[5]&y[2]);
const properMask=(p,q,H)=>p.S|((p.Q | (p.g&(inc[63^q.S]|~inc[H])))<<6);
function boundary(p,q,w,H){
 if(!q.map)q.map=new Map;
 let W=q.map.get(w);
 if(!W){W=q.U.filter(y=>dis(w,y));q.map.set(w,W)}
 let g=properMask(p,q,H);return W.filter(y=>bit(y[0])&g);
}
function coarseEx(p,w,v,P,withResponse=false){
 let a=63^p.S,all=both(w,v)|p.must, through=w.map((x,i)=>x&v[i]),Y=w.map((x,i)=>x|v[i]);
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
    if(n(q.S)===5&&!P.has(q.g)||q.S&ex||I&~q.Q||!fit(q,x)||!fit(q,y))continue;
    let z=upd(q,through[i],R);
    if(!z||!markok(p,z))continue;
    if(withResponse){
      let X=boundary(p,z,w.r[i],B);if(!X.length)continue;
      let T=boundary(p,z,v.r[i],B);if(!T.length)continue;
      if(!X.some(r=>T.some(s=>!(r[0]&s[0]&B))))continue;
    }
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
function runEx(X,P,f){
 let U=[];
 for(let [g,T] of X){
  let p=G5[g],cnt=[0,0,0,0],out=[];
  for(let [w,v] of T){
    let c=coarseEx(p,orient(w),orient(v),P,f);
    if(Array.isArray(c)){out.push([w.slice(),v.slice()]);cnt[3]++}
    else cnt[c]++
  }
  console.log(g,T.length,cnt);
  if(out.length)U.push([g,out]);
 }
 return U;
}
const spPool=U=>new Set(U.flatMap(([g])=>[g,mg(g)]));

const arm=(w,j=0)=>w[j]|w[j+2]|w[j+4];const valid=(pool,q)=>n(q.S)<5||pool.has(q.g);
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


function finalEx(X){chosen=spPool(X);mode=1;
 let U=X.map(([g,T])=>[g,T.map(([w,v])=>{check(w.every((x,i)=>!!(x&8)===!(i&1)&&!!(v[i]&8)===!!(i&1)),"full toggle");return [rot(w,1),rot(v,1),[Array(6).fill(524287)]]})]);
 return acs5(U)
}

// Start with all exceptional five-support sources up to color exchange.
// Terminal pool: all smaller cycle sites and current five-support sources.
const U=spRep.map(p=>[p.g,cases(p)]);
function counts(X){return [X.length,X.reduce((d,[g,a])=>d+a.length,0)]}
console.log("initial",counts(U));
let V0=runEx(U,spPool(U),false),V1=runEx(V0,spPool(V0),true),V2=runEx(V1,spPool(V1),true);
console.log("retained by pass",counts(V0),counts(V1),counts(V2));
check(V2.length===2&&G5[218].S===55&&G5[794].S===55&&V2.find(([g])=>g===218)?.[1].length===32&&V2.find(([g])=>g===794)?.[1].length===30,"two terminal rings");
check(!finalEx(V2).length,"exceptional ring survived");
console.log("exceptional five-support sources excluded");
