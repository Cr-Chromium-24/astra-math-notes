// Angular and cone reductions for 262140. Pure ECMAScript, no imports.
"use strict";
function check(b,m) { if (!b) throw Error(m); }
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const els=Array.from({length:64},(_,i)=>el(i)), n=s=>els[s].length;
const txt=s=>els[s].map(a=>V.indexOf(a)+1).join("");
const num=s=>[...s].reduce((k,i)=>k|V[i-1],0);
const E="12 13 14 15 16 23 24 25 26 35 36 45 46 56".split(" ").map(num);
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i]));
const bits=g=>E.filter(e=>g&edge[e]), gid=q=>q.reduce((a,e)=>a|edge[e],0);
const L=V.concat(E), sign=x=>x&7?(x&56?0:1):-1;
const ok=t=>n(t)===3&&![7,11,52,56].includes(t);
const sig=x=>x&11?(x&52?0:1):-1;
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
  &&(sign(r.x)!==sign(r.y)&&sig(r.x)!==sig(r.y))
  &&els[r.x].every(i=>dc[r.y][i]&S)&&els[r.y].every(i=>dc[r.x][i]&S));
}
const close=(a,g)=>{for(let k=0;k<6;k++){let b=a;for(let e of E)
   if((g&edge[e])&&(e&a))a|=e;if(a===b)return a;}return a};
const coupled=(g,e)=>!!((g&edge[e])&&close(e&-e,g^edge[e])&(e^(e&-e)));
const Sg=g=>bits(g).reduce((s,e)=>s|e,0);



// Coarse cycle graph test; both complementary sign projections.
const graphs=[];
for(let g=1;g<16384;g++){
 let S=Sg(g);if(close(S&-S,g)!==S)continue;
 let Q=gid(E.filter(e=>coupled(g,e)));if(!Q)continue;
 if(sign(S)||sig(S))continue;
 let raw=rows(g,S);
 if(!raw.some(r=>sign(r.x)===1)||!raw.some(r=>sign(r.x)===-1))continue;
 if(!raw.some(r=>sig(r.x)===1)||!raw.some(r=>sig(r.x)===-1))continue;
 let a=raw.reduce((m,r)=>m&(r.x|r.y),63);
 graphs.push({g,S,Q,raw,alt:a});
}
const projections=[[4,[9,10],[24,40],[17,18,33,34]],[8,[5,6],[20,36],[17,18,33,34]]].map(([i,...G])=>[i,...G.map(gid)]);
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
     alt&=w[k]|w[(k+1)%6];h|=w[k];signs|=(1<<(1+sign(w[k])))|(1<<(4+sig(w[k])));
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
  if((p.g&~miss)||(both&45)!==45||!pOK(p.S,miss))return;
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

// Removing marked sites, then sites with active 12 or 56, leaves no
// unmarked type. The full cone families above are used only after this.
let pool=graphs.map(p=>({...p}));
for(let a=0;a<7;a++){
 let Z=pool.filter(p=>!p.alt),U=Z.reduce((m,p)=>m|p.Q,0);
 console.log("step",a,pool.length,Z.length,bits(U).map(txt));
 if(a===1)check(!Z.length,"local finiteness");
 let X=[];
 for(let p of Z){
  let raw=p.raw.filter(r=>[r.x,r.y].every(x=>n(x)<2||(x&~p.S)||(edge[x]&U)));
  if([sign,sig].some(f=>!raw.some(r=>f(r.x)===1)||!raw.some(r=>f(r.x)===-1)))continue;
  X.push({...p,raw,alt:raw.reduce((m,r)=>m&(r.x|r.y),63)})
 }
 if(X.length===pool.length)break;pool=X;
}

// Critical signed edge alternatives and the normalized pentagon.
const pents=[2597,2627,5157,5187];
const get=g=>Q.find(p=>p.g===g);
const m12=Q.filter(p=>p.Q&1),m13=Q.filter(p=>p.Q&edge[5]&&!(p.A&2));
check(m12.every(p=>pents.includes(p.g)||((p.A&12)===12&&!(p.S&12)&&p.W.every(t=>t.w.every(x=>x&12)))),"12 terminals");
const p=get(2597);
check(p.A&32&&p.W.every(t=>t.w.every((x,i,w)=>[5,10].includes(x)?w[(i+1)%6]&32:
    [32,48].includes(x)&&[5,10].includes(w[(i+1)%6]))),"pentagon");
for(let k of [5,10])check(!reduce(p,p.W.filter(t=>!t.w.includes(k))),"pentagon compulsory");
for(let p of m13)if(!pents.includes(p.g)){
 check((p.S&3)===3,"active 12");
 check(p.W.every(t=>!t.w.includes(3)||t.w.every((x,i,w)=>(x===3)!==(w[(i+1)%6]===3))),"three rotations");
 check(!reduce(p,p.W.filter(t=>!t.w.includes(3))),"compulsory");
}
check(Q.length===772&&m12.length===20&&m13.length===23,"graph counts");
console.log("counts",graphs.length,initial.length,Q.length,m12.length,m13.length);
// Pentagon flip. Each candidate can supply a different response on
// each side. Index zero faces the source. m encodes its three active
// source lists in the same absolute bearings, on parity h.
const N=[0,1,2,3,4,5],rot=(w,i)=>w.slice(i).concat(w.slice(0,i));
const P=Q.filter(p=>p.Q&(edge[5]|edge[10]));
for(let p of P){
 let R=p.W.flatMap(t=>N.map(i=>rot(t.w,i))).filter(w=>!(w[0]&32));
 p.res=Array.from({length:8},(_,m)=>[0,1].map(h=>{
   let vals=new Set();
   for(let w of R){
     let ok=true;
     for(let k=0;k<6;k++){
       if(w[k]&(k%2===h?((m>>(k>>1))&1?10:5):0)){ok=false;break}
     }
     if(ok)vals.add(w[0]);
   }
   return [...vals];
 }));
}
// Signs of J e_a on the six active-side limits; on the two tied
// bearings use the sign of their incoming angular offset, with the
// opposite sign at the antipodal position.
function dirs(k,a){
 let h=(k-a+6)%6;
 return h===0||h===3?0:h<3?1:-1;
}
const reg=N.map(i=>N.map(k=>((k-i+6)%6)<3?1:-1));
const ts=N.map(i=>N.map(k=>dirs(k,i)||((k%2?1:-1)*(k===i?1:-1))));
const signs=[...reg,...ts];
// D and E0: the two central charge rays. At each active slot the
// hub secants have sign D[k], the other label the opposite sign.
function test(D,E0){
 let g=N.map(i=>D[i]===E0[i]?5:10),U=[];
 for(let i of N){
  function site(h){
    let parity=(i+3+h)%2,m=0;
    for(let j=0;j<3;j++)if(g[(i+3+parity+2*j)%6]===10)m|=1<<j;
    let mask=63;
    for(let k of N){
      let d=(h?-1:1)*(dirs(k,i)||((k%2?1:-1)*(k===i?1:-1)));
      mask&=~(g[k]&(d===D[k]?12:3));
    }
    return p=>p.res[m][parity].some(x=>!(x&~mask));
  }
  let pre=site(0),post=site(1),r=P.filter(p=>(p.Q&edge[g[i]])&&pre(p)&&post(p));
  if(!r.length)return 1;
  U.push(r.reduce((m,x)=>m&x.A,63));
 }
 if(N.some(i=>U[i]&U[(i+1)%6]&15))return 2;
 return 0;
}
let count=[0,0,0];for(let D of signs)for(let E0 of signs)count[test(D,E0)]++;
console.log(P.length,count);

check(P.length===497&&count[0]===0&&count[1]===120&&count[2]===24,"sign patterns");
