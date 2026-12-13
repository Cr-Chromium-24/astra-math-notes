"use strict";
// Complementary 45: reducing the remaining origins to 123 in 229119. Pure ECMAScript, no imports.

const V=[1,2,4,8,16,32],el=s=>V.filter(h=>h&s),D=Array.from({length:64},(_,i)=>el(i)),n=s=>D[s].length;
const txt=s=>D[s].map(h=>V.indexOf(h)+1).join("");
const E=V.flatMap(i=>V.filter(j=>i<j&&((i!==1&&i!==2)||j!==32)).map(j=>i|j));
const edge=Object.fromEntries(E.map((e,i)=>[e,1<<i])),L=V.concat(E,[52,56]);
const ok=t=>n(t)===3&&![49,50,44,56].includes(t);
const close=(a,g)=>{for(let j=0;j<6;j++)for(let e of E)if(e&a&&g&edge[e])a|=e;return a};
const cycle=(g,e)=>(g&edge[e])&&(close(e&-e,g^edge[e])&(e^(e&-e)));
const split=(x,y)=>V.reduce((a,i)=>D[y].some(j=>D[x].every(k=>ok(i|j|k)))?a|i:a,0);
const dc=Array.from({length:64},(_,i)=>Array.from({length:64},(_,j)=>split(i,j)));
const J=[];
for(let e of E)J[e]=Object.fromEntries(V.map(i=>[i,V.reduce((z,j)=>D[e].every(h=>ok(i|j|h))?z|j:z,0)]));
const bank=[];
for(let x of L)for(let y of L)if(!(x&y)){
 let u=63&~(x|y);
 if(!D[x].every(i=>dc[y][i]&u)||!D[y].every(j=>dc[x][j]&u))continue;
 let host=E.reduce((a,e)=>D[x].some(i=>J[e][i]&y)?a|edge[e]:a,0);
 let sing=(n(x)===1?x:0)|(n(y)===1?y:0);
 bank.push({x,y,host,sing});
}


const check=(b,s)=>{if(!b)throw Error(s)};
const wk=new Map();
function words(S,rows){
 const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
 if(wk.has(key))return wk.get(key);
 const next=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)next[r.x].push(r.y);
 function rec(i){
  if(i<6){
   for(let x of i?next[w[i-1]]:L)if(!i||x>=w[0]){w[i]=x;rec(i+1)}
   return;
  }
  if(!next[w[5]].includes(w[0]))return;
  let alt=63;
  for(let j=0;j<3;j++){
   let m=S;
   for(let k of [j,j+3]){
    m&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
    alt&=w[k]|w[(k+1)%6];
   }
   if(!m||(n(m)===1&&(m&15)))return;
  }
  const miss=E.reduce((z,e)=>w.some(x=>!(x&e))?z|edge[e]:z,0);
  W.push({w:[...w],alt,miss});
 }
 rec(0);wk.set(key,W);return W;
}
function marks(g,W){
 let A=63,M=0;
 for(let t of W){A&=t.alt;M|=t.miss}
 return g&~M?null:A;
}



function rowList(g,S){
 return bank.filter(r=>!(r.sing&S)&&!(g&~r.host)
              &&D[r.x].every(i=>dc[r.y][i]&S)&&D[r.y].every(j=>dc[r.x][j]&S));
}
function sector(T,h,L,z){
 const W=T.filter(t=>!t.w.some((x,i)=>x===L&&(t.w[(i+3)%6]&h)));
 return W.filter(t=>z?t.w.filter(x=>x===L).length<3:!(t.alt&h));
}
function fit(g,T,h,L){
 let m=marks(g,T);
 if(m===null)return [];
 return m&h?T.filter(t=>!t.w.includes(L)):T;
}
const G=[],B=[];
const uniq=a=>[...new Set(a)];
for(let g=1;g<1<<E.length;g++){
 if(!E.some(e=>e&1&&g&edge[e]))continue;
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(S&-S,g)!==S)continue;
 const H=E.filter(e=>(e&3)&&cycle(g,e));if(!H.some(e=>e&1))continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 const A=marks(g,W);if(A===null)continue;
 G.push({g,S,W,H,A});
 if(H.includes(3)){
  for(let a of H)if(a!==3&&(a&1))for(let b of H)if(b!==3&&(b&2)){
    let J=2|(a^1),I=1|(b^2);
    for(let z=0;z<4;z++){
     let T=sector(sector(W,1,J,z&1),2,I,z&2);
     T=fit(g,T,1,J);T=fit(g,T,2,I);
     let M=marks(g,T);if(M===null)continue;
     B.push({g,S,I,J,missing:31&~(I|J),T,M});
    }
  }
 }
}
const ct=(X)=>[X.length,uniq(X.map(p=>p.g)).length];
const primary=[];
for(let {g,S,W,H} of G){
 for(let h of H)if(h&1)for(let k of H)if((k&1)&&h<k&&k!==3&&h!==3){
   let L=h^k;
   for(let z=0;z<2;z++){
    let T=sector(W,1,L,z);T=fit(g,T,1,L);
    let M=marks(g,T);if(M===null)continue;
    primary.push({g,S,T,M,L});
   }
 }
}
for(let p of B)primary.push({...p,L:(p.J&28)|2});

const clip=(a,rule)=>a.map(p=>{
 let T=p.T.filter(t=>t.w.every(rule));return {...p,T,M:marks(p.g,T)}
}).filter(p=>p.M!==null&&!(p.g&edge[24]));
const covered=p=>E.reduce((m,e)=>p.T.every(t=>t.w.every(x=>x&e))?m|edge[e]:m,0);
const decorate=p=>({...p,ab:covered(p)});

const q0=clip(B.filter(p=>!(p.S&16)),x=>n(x&24)===1).filter(p=>!(p.M&4)).map(decorate);
const conn=(p,h,v)=>close(v,p.g&E.reduce((m,e)=>(e&h)?m:m|edge[e],0));
const leaf=(p,v)=>!!(p.S&v)&&[1,2,4].some(h=>conn(p,h,v)===v);
const q2=q0.filter(p=>!leaf(p,8)&&!leaf(p,32));
check(ct(q0).join()==="51,16"&&ct(q2).join()==="16,5","complementary records");
for(let p of q0)if(leaf(p,32)){
 const T=p.T.filter(t=>t.w.every((x,i)=>!([17,18].includes(x)&&(!(t.w[(i+5)%6]&4)||!(t.w[(i+1)%6]&4)))));
 let M=marks(p.g,T);check(M===null||(M&4),"six-cut: 3 required");
}
for(let p of q2){
 if(p.g===19){check(p.S===7&&p.I===5&&p.J===6,"triangle");continue}
 const h=p.M&3;
 check(p.S===15&&(h===1?[163,179].includes(p.g):h===2&&[149,151].includes(p.g)),"square");
 const I=h|8,K=h|16;
 check(p.T.every(t=>t.w.every((x,i)=>x===I?[16,48].includes(t.w[(i+1)%6]):x===16||x===48?t.w[(i+1)%6]===I:x===K?t.w[(i+1)%6]===40:x===40&&t.w[(i+1)%6]===K)),"two word forms");
}

const send=q2.filter(p=>p.M&1);
const receive=clip(primary.filter(p=>p.L&8),x=>(x&24)!==24).map(decorate);
const fits=(x,g)=>E.every(e=>(x&e)!==e||(g&edge[e]));
const node=(p,r,x)=>!(p.M&r.M&(p.S^r.S))&&!(p.ab&r.g||r.ab&p.g)&&fits(x,r.g)&&!(x&~r.S);
const orient=T=>uniq(T.flatMap(t=>t.w.map((x,i)=>t.w.slice(i).concat(t.w.slice(0,i)).join()))).map(w=>w.split(",").map(Number));
const head=(p,x)=>orient(p.T).filter(w=>w[0]===x);
const Z=Array.from({length:64},()=>Array(64).fill(false));
for(let x of [9,16,48,17,40])for(let y of L)
 Z[x][y]=!(x&y)&&D[x].every(i=>dc[y][i])&&D[y].every(i=>dc[x][i]);
const W=orient(send.flatMap(q=>q.T));

check(W.length===18,"orientation masks");
const rr=[];
const ids=new Map(W.map((w,i)=>[w.join(),i])),num=w=>ids.get(w.join());
function wordsAt(t){
 if(!("bits"in t))t.bits=orient([t]).reduce((z,w)=>z|1<<num(w),0);
 return t.bits
}
const all=T=>T.reduce((z,t)=>z|wordsAt(t),0);
function usable(t){
 if(!("wq"in t)){
   let m=0;for(let i=0;i<W.length;i++)if(W[i].every((x,k)=>Z[x][t.w[k]]))m|=1<<i;
   t.wq=m
 }
 return t.wq
}
function replies(p,r,X){
 return uniq(X.flatMap(w=>{
   let i=num(w);
   if(!r.y)r.y=[];
   if(!r.y[i]){
     let Y=[];
     for(let t of r.T)for(let k=0;k<6;k++)if(w.every((x,j)=>Z[x][t.w[(k+j+3)%6]]))Y.push(t.w[k]);
     r.y[i]=uniq(Y)
   }
   return r.y[i]
 })).filter(x=>!(x&~p.S)&&fits(x,p.g));
}
let met=0,seen=new Set();
for(let p of send){
 let m=all(p.T),id=p.g+":"+m;
 if(seen.has(id))continue;
 seen.add(id);
 for(let r of receive){
   if(!node(p,r,9))continue;
   if(!r.cl)r.cl={};
   if(!r.cl[m]){
     let T=r.T.filter(t=>usable(t)&m);
     r.cl[m]={T,ok:T.reduce((z,t)=>z|usable(t),0),M:marks(r.g,T),ab:covered({T})}
   }
   let b={...r,...r.cl[m]};
   if(b.M===null)continue;
   let U=p.T.filter(t=>wordsAt(t)&b.ok),y=marks(p.g,U);
   if(y===null||y&4)continue;
   let a=decorate({...p,T:U,M:y});
   if(!node(a,b,9)||!replies(a,r,head(a,9)).length)continue;
   if(![16,48,17,40].some(x=>node(a,b,x)&&replies(a,r,head(a,x)).length))continue;
   met++;
   rr.push({a,b})
 }
}

check(ct(send).join()==="6,2"&&ct(receive).join()==="759,251"&&met===233&&rr.every(({b})=>b.M&6),"marked2/3");
console.log("14 PASS",met);

{
 const G=[];
 for(let g=1;g<1<<E.length;g++){
 if(!(g&edge[17])||!(g&edge[40])||g&edge[24])continue;
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(S&-S,g)!==S)continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 const A=marks(g,W);if(A===null)continue;
 G.push({g,S,W,A});
}
const X=Array.from({length:64},()=>Array(64).fill(false));
for(let x of [17,40])for(let y of L)
 X[x][y]=!(x&y)&&D[x].every(i=>dc[y][i])&&D[y].every(i=>dc[x][i])&&(y&24)!==24;
const roots=[163,179];
const U=[];
for(let q of roots)for(let p of G){
 let T=p.W.filter(t=>[0,1].some(k=>t.w.every((x,j)=>X[(k+j)%2?17:40][x])));
 let M=marks(p.g,T);if(M===null||M&48)continue;
 if(![17,40].every(x=>T.some(t=>t.w.some((y,i)=>!(y&48)&&E.every(e=>(y&e)!==e||q&edge[e])&&t.w.every((u,z)=>X[(z+i)%2?x:(x^57)][u])))))continue;
 U.push({q,g:p.g,T,M});
}

check(G.length===217&&ct(U).join()==="142,71"&&U.every(p=>(p.M&6)===6),"two shared marks");
console.log("15:46 PASS",ct(U));
}
