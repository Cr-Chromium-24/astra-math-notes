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
const roots6=Q.filter(p=>p.S===63);
let nTree=0;
for(let g=1;g<8192;g++)if(bits(g).length===5&&close(1,g)===63){
 nTree++;
 let S=63,R=incomingCount(g),raw=rows(g,S);
 if(!raw.some(r=>sign(r.x)===1)||!raw.some(r=>sign(r.x)===-1))continue;
 let p={g,S,R,raw};
 let z=reduce(p,words(p).filter(t=>!(t.one&R)&&feasible(p,t)));
 if(z)roots6.push(z);
}

check(nTree===576&&roots6.length===944&&roots6.filter(p=>!p.A).length===9,"full support");
console.log("six supports",Q.filter(p=>p.S===63).length,nTree,roots6.length);
function phase(w){
 let i=w.findIndex(x=>sign(x));
 check(i!==-1&&w.every((x,k)=>!sign(x)||sign(x)===(k%2===i%2?1:-1)*sign(w[i])),"sign consistency");
 return (i%2?-1:1)*sign(w[i])
}
// q is a possible switch between exact I and J arcs at p, in this order.
// All of p's six supports are witnessed at q. A hue of I intersect J gives
// a through-arc at q and cannot occur in any generic word around q.
const ends=new Map();
for(let q of Q)for(let I of bits(q.Q))for(let J of bits(q.Q))if(I!==J){
 let z=reduce(q,q.W.filter(t=>!t.one&&!(t.h&I&J)));
 if(!z)continue;
 let k=64*I+J;
 if(!ends.has(k))ends.set(k,[]);
 ends.get(k).push({...z,cache:new Map()});
}
const id6=w=>w.reduce((a,x)=>64*a+x,0);
const rot6=(w,k)=>w.slice(k).concat(w.slice(0,k));

// Relative to W_0 pointing p to q, v_k points q to p. A reciprocal
// singleton fits automatically, and a reciprocal pair must lie in p.g.
function facing(p,q,w){
 let key=id6(w),g=q.cache.get(key);
 if(g===undefined){
   g=0;
   all:for(let {w:v} of q.W)for(let k=0;k<6;k++){
     let i=0;while(i<6&&!(w[i]&v[(k+3+i)%6]))i++;
     if(i!==6)continue;
     if(!edge[v[k]]){g=-1;break all}
     g|=edge[v[k]];
   }
   q.cache.set(key,g);
 }
 return !!(p.g&g)
}
function choices(p,w,v){
 let L=[],seen=new Set();
 for(let q of ends.get(64*w[0]+v[0])||[]){
   if((p.A&q.A&~q.S)||(q.g&~p.miss)||(p.g&~q.miss))continue;
   let k=64*q.A+q.S;
   if(seen.has(k)||!facing(p,q,w)||!facing(p,q,v))continue;
   seen.add(k);L.push(q)
 }
 return L;
}

function ring(p,w,v){
 let L=[];
 for(let i=0;i<6;i++){
  let M=choices(p,rot6(w,i),rot6(v,i));if(!M.length)return 0;
  L.push(M)
 }
 const forced=L.map(M=>M.reduce((s,q)=>s&q.A,63));
 if((forced[0]&forced[2]&forced[4])||(forced[1]&forced[3]&forced[5]))return 1;
 const hit=w.concat(v).reduce((s,q)=>s|q,p.must);
 const adj=(q,r)=>!(q.A&r.A&(hit|(q.S^r.S)|(p.R&~q.S)));
 let T=[];
 function choose(i){
  if(i===6)return adj(T[5],T[0]);
  for(let q of L[i]){
    if(i&&!adj(q,T[i-1]))continue;
    if(i>=2&&q.A&T[i-2].A&hit)continue;if(i>=4&&q.A&T[i-4].A&(hit|T[i-2].A))continue;
    T[i]=q;if(choose(i+1))return true;
  }
  return false;
 }
 return choose(0)?3:2
}

function bothSlot(p,x){return edge[x]?!!(p.g&edge[x]):!!(p.S&x)}
function arc6(p,w,v){
 let hit=w.concat(v).reduce((s,q)=>s|q,p.must);
 let L=[];
 const possible=(q,m)=>{
  let B=[];
  for(let t of q.W)for(let j=0;j<6;j++){
   if(!bothSlot(p,t.w[j]))continue;
   let ok=true;for(let k=0;k<6;k++)if(m[k]&t.w[(k+3+j)%6]){ok=false;break}
   if(ok)B.push(rot6(t.w,j))
  }
  return B;
 };
 for(let i=0;i<6;i++){
  
  const X=rot6(w,i),Y=rot6(v,i);
  let through=(X[1]&Y[1])|(X[5]&Y[5]);
  if(X[0]===Y[0]){L.push(null);continue}
  const M=[];
  for(let q of ends.get(64*X[0]+Y[0])||[]){
    if((q.S&through)||(p.A&q.A&~q.S)||(q.g&~p.miss)||(p.g&~q.miss))continue;
    if(!facing(p,q,X)||!facing(p,q,Y))continue;
    let Z=possible(q,X),T=possible(q,Y);if(Z.length&&T.length)M.push({q,Z,T});
  }
  if(!M.length)return 0;L.push(M);
 }
 for(;;){
  let changed=0;
  for(let i=0;i<6;i++)if(L[i]){
   const left=L[(i+5)%6],right=L[(i+1)%6],tw=L[(i+2)%6],bw=L[(i+4)%6];
   let strip=L[i].filter(o=>{
    let q=o.q,adj=r=>!(q.A&r.q.A&(hit|(r.q.S^q.S)|(p.R&~q.S)));
    if(tw&&bw&&!tw.some(t=>bw.some(b=>!(q.A&t.q.A&b.q.A||q.A&hit&(t.q.A|b.q.A)))))return false;
    let al=left&&left.filter(adj),ar=right&&right.filter(adj);if((al&&!al.length)||(ar&&!ar.length))return false;
    for(let a of ["Z","T"]){
     let prev=o[a];
     o[a]=prev.filter(x=>{
       if(!o[a==="Z"?"T":"Z"].some(y=>!(x[0]&y[0]&hit)))return false;
       if(ar&&!ar.some(r=>bothSlot(r.q,x[5])&&(r[a].some(y=>bothSlot(q,y[1])&&x.every((z,k)=>!(z&y[(k+5)%6]))))))return false;
       if(al&&!al.some(r=>bothSlot(r.q,x[1])&&(r[a].some(y=>bothSlot(q,y[5])&&x.every((z,k)=>!(z&y[(k+1)%6]))))))return false;
       return true;
     });
     changed+=prev.length-o[a].length;if(!o[a].length)return false;
    }
    return true;
   });
   if(!strip.length)return 1;
   changed+=L[i].length-strip.length;L[i]=strip;
  }
  if(!changed)return 2;
 }
}
function partial(p,w,v){
 // Ignore unchanged positions, impose coarser pairwise necessities on changes.
 let L=[];
 for(let i=0;i<6;i++)if(w[i]!==v[i]){
  let M=choices(p,rot6(w,i),rot6(v,i));if(!M.length)return false;L.push([i,M]);
 }
 let h=w.concat(v).reduce((a,x)=>a|x,p.must);
 return !L.some(([i,M])=>L.some(([j,N])=>i!==j&&Math.abs(i-j)!==3&&
           M.every(q=>N.every(r=>q.A&r.A&h))));
}
const coarse=[[0,0,0,0],[0,0,0,0]],some=[0,0],last=[0,0,0];
for(let p of roots6){
 let seen=new Set();
 for(let {w} of p.W)for(let {w:a} of p.W)for(let k=0;k<6;k++){
  let v=rot6(a,k);
  if(p.A?!(p.A&(w[0]^v[0])):phase(w)===phase(v))continue;
  let key=id6(w)+":"+id6(v);if(seen.has(key))continue;
  seen.add(key);
  if(w.some((x,i)=>x===v[i])){
   check(!p.A,"mark toggles every position");
   some[0]++;if(!partial(p,w,v))continue;some[1]++;
  }else{
   let z=ring(p,w,v);coarse[p.A?0:1][z]++;if(z!==3)continue;
  }
  last[arc6(p,w,v)]++;
 }
}
console.log("all changed",coarse,"some changed",some,"final",last);
check(coarse[0].join()==="47232,10985,4579,202","marked counts");
check(coarse[1].join()==="2801,238,32,4","phase counts");
check(some.join()==="232,16"&&last.join()==="16,206,0","remaining cases");
