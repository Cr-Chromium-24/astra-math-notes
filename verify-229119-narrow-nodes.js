"use strict";
// Singling out narrow hub nodes for 229119. Pure ECMAScript, no imports.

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
  let alt=63,one=0,h=0,t=[];
  for(let j=0;j<3;j++){
   let m=S;
   for(let k of [j,j+3]){
    m&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
    alt&=w[k]|w[(k+1)%6];h|=w[k];
   }
   if(!m||(n(m)===1&&(m&15)))return;t.push(m);if(n(m)===1)one|=m;
  }
  const miss=E.reduce((z,e)=>w.some(x=>!(x&e))?z|edge[e]:z,0);
  if(one&h)return; W.push({w:[...w],t,one,h,alt,miss});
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
const uniq=a=>[...new Set(a)];
const ct=(X)=>[X.length,uniq(X.map(p=>p.g)).length];
const G=[];
for(let g=1;g<1<<E.length;g++){
 const S=E.reduce((r,e)=>g&edge[e]?r|e:r,0);
 if(close(S&-S,g)!==S)continue;
 const H=E.filter(e=>((e&3)||e===12)&&cycle(g,e));if(!H.length)continue;
 const rows=rowList(g,S);if(!rows.length)continue;
 const W=words(S,rows);
 const A=marks(g,W);if(A===null)continue;
 G.push({g,S,W,H,A});
}

const gid=L=>L.reduce((z,e)=>z|edge[e],0);
const cuts=[[3,17],[5,9],[6,10]].map(gid);
const missing=V.map(h=>[h,gid(E.filter(e=>e&h||
            D[63^(e|h)].every(i=>((J[e][i]|i)&(63^(e|h)))===(63^(e|h)))))]);
function incomingCount(g){return missing.reduce((z,[h,K])=>g&~K?z|h:z,0)}
function reduce(p,W){
 while(W.length){
 let A=63,must=63,miss=0;
 for(let t of W){must&=t.h;A&=t.alt;miss|=t.miss}
 if((p.g&~miss)||(p.S&32&&!cuts.every(g=>miss&g))) return null;
 let U=W.filter(t=>!(t.one&(must|p.R)));
 if(U.length===W.length)return {...p,W,A,must,miss};
 W=U;
 }return null;
}
const inc=Array.from({length:64},(_,m)=>gid(E.filter(e=>e&m)));
const axes=(p,x,y)=>{
 const A=(n(x)===2&&(x&3||x===12)&&!(x&~p.S))?x:0,B=(n(y)===2&&(y&3||y===12)&&!(y&~p.S))?y:0;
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


const X=G.map(p=>reduce({...p,R:incomingCount(p.g)},p.W)).filter(Boolean);
const Q=X.map(p=>reduce(p,p.W.filter(t=>feasible(p,t)))).filter(Boolean);

const R=Q.map(p=>reduce(p,p.W.filter(t=>!(p.S&1&&p.S&2&&t.w.includes(3))))).filter(Boolean);
const P=[];
for(let p of R)if(p.H.includes(17))for(let e of [5,9])if(p.H.includes(e)){
 for(let z of [0,1]){
  let q=reduce(p,fit(p.g,sector(p.W,1,e^17,z),1,e^17));
  if(q)P.push({...q,L:e^17});
 }
}


const U=[...P];
for(let p of R)if(p.H.includes(5)&&p.H.includes(9)){
 for(let z of [0,1]){
  let q=reduce(p,fit(p.g,sector(p.W,1,12,z),1,12));
  if(q)U.push({...q,L:12});
 }
}
const f=k=>k===4?10:k===8?4:2;
function match(p,q,k){
 if((q.g&~p.miss)||(p.g&~q.miss))return false;
 return !(p.A&q.A)||!(k===4||((p.A|q.A)&f(k))||((p.A&q.A)&(1|k|(p.S^q.S))));
}
function pal(X){
 let n0=-1;
 while(X.length!==n0){
  n0=X.length;
  X=X.filter(p=>D[p.L].every(k=>X.some(q=>q.L&k&&match(p,q,k))));
 }
 return X;
}
const U0=pal(U);
const NB=U0.filter(p=>(p.L&16)&&!(p.A&2));

const N=NB.filter(p=>!p.A),NN=N.map(p=>({...p,c:p.L^16,d:p.L^28}));
check(Q.length===964&&R.length===934&&ct(P).join()==="477,234"&&ct(U).join()==="681,328","families");
check(ct(U0).join()==="605,295"&&ct(NB).join()==="52,28"&&ct(N).join()==="20,10","narrow");
for(let {g,S,c,d} of NN){
 let H=gid([1|c,17,12]);
 check(S===29||S===61,"support");
 check((g&H)===H&&!(g&~(H|gid([16|d,32|d,48]))),"edges");
}
const banI=pal(U0.map(p=>{
 if(!N.includes(p))return p;
 return reduce(p,p.W.filter(t=>!t.w.includes((28^p.L)|1)));
}).filter(Boolean));
check(!banI.some(p=>p.L&16),"no port5");

function rotations(w){return V.map((_,k)=>w.slice(k).concat(w.slice(0,k)))}
const refl=w=>rotations(w).concat(rotations(w.slice().reverse()));
for(let {g,S,c,d,W} of NN){
 let I=1|d,J=16|c,Y=32|c,B=48|c;
 const plain=[[I,J,2,I,J,2],[J,I,J,2,I,2],[I,J,I,2,J,2],[I,J,I,2,Y,2],[I,J,I,2,B,2]].flatMap(refl).map(w=>w.join());
 for(let {w,alt} of W){
  if(alt&2){
   check(w.every(x=>x&2||[I,J,Y,B].includes(x)),"marked pattern");
  }else check(plain.includes(w.join()),"unmarked pattern");
  for(let k=0;k<6;k++)if(w[k]===Y&&(w[(k+1)%6]&w[(k+5)%6]&4))
   check(c===8&&w.every(x=>x===6||x===40),"exception at 46");
 }
}
for(let d of [4,8]){
 let c=12^d,J=16|c;
 let Z=U0.filter(p=>p.L&d&&p.S&2&&!(p.A&2));
 check(Z.length===(d===4?14:38),"non2 terminal count");
 for(let p of Z){
  check((p.A&20)===20,"marks 35");
  check((p.g&edge[2|d])!==0,"edge 2d");
  check(p.W.every(t=>t.w.every(x=>x&J)),"all words cover c5");
 }
}
console.log("signed 1* and forced N",ct(U),ct(U0),ct(N),"surviving port 5 if I absent",0);
