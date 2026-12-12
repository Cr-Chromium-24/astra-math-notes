// Standalone Node.js: turn through hue 3 in 520157.
// Single-letter labels, sorted strings for sets. E = possible robust pairs;
// U = possible triple lists. T[X][Y] is D(X,Y) in the note.
"use strict";
const C='123456',E='12 13 14 15 23 24 26 35 36 45 46 56'.split(' '),U=['123','145','246','356'],L=[...C,...E,...U],miss=['124','135','236','456'];
const select=(s,f)=>[...s].filter(f).join(''),meet=(s,t)=>select(s,c=>t.includes(c)),minus=(s,t)=>select(s,c=>!t.includes(c)),uni=t=>meet(C,t),sub=(s,t)=>!minus(s,t);
const face=(a,b,c)=>a!==b&&b!==c&&a!==c&&!miss.includes([a,b,c].sort().join(''));
const T={},ok={},J={};
for(let e of E)J[e]=Object.fromEntries([...C].map(a=>[a,select(C,b=>face(a,b,e[0])&&face(a,b,e[1]))]));
for(let x of L){
 T[x]={};ok[x]={};
 for(let y of L)if(!meet(x,y)){
  T[x][y]=select(C,a=>[...y].some(j=>[...x].every(i=>face(i,j,a))));
  ok[x][y]=E.filter(e=>[...x].some(a=>meet(J[e][a],y)));
 }
}
function comp(G,a){const Q=new Set([a]);for(let x of Q)for(let e of G)if(e.includes(x))for(let y of e)Q.add(y);return uni([...Q].join(''));}
const cycles=G=>G.filter(e=>comp(G.filter(k=>k!==e),e[0]).includes(e[1]));
function wheel(e,W){
 let row=J[e];
 for(let u of W[0]){
  let H=u;
  for(let i=1;i<6&&H;i++)H=meet(W[i],[...H].map(a=>row[a]).join(''));
  if(meet(row[u],H))return true;
 }
 return false;
}
// Cache the cyclic words under their ordered adjacency table.
// Full J_e-wheel acceptance is computed for all e, and applied per graph.
let cache=new Map();
function charts(S,G){
 const K=L.filter(x=>x.length>1||!S.includes(x)),A={};
 for(let x of K)A[x]=K.filter(y=>ok[x][y]&&G.every(e=>ok[x][y].includes(e))&&[...x].every(i=>meet(S,T[y][i]))&&[...y].every(j=>meet(S,T[x][j])));
 let key=S+':'+K.map(x=>A[x].join('.')).join(';');
 if(!cache.has(key)){
  let B=[],u=[];
  function step(){let i=u.length;
   if(i<6){for(let x of (i?A[u[i-1]]:K))if(!((i&&x<u[0])||(i===5&&!A[x].includes(u[0])))){u.push(x);step();u.pop();}return;}
   let t=[];
   for(let m=0;m<3;m++){let d=S;for(let k of [m,m+3])for(let j of [1,5])d=meet(d,T[u[k]][u[(k+j)%6]]);if(!d)return;t.push(d);}
   const h=uni(u.join('')),one=uni(t.filter(z=>z.length===1).join(''));
   if(meet(h,one))return;
   let seq=u.join('/');if([1,2,3,4,5].some(i=>u[i]===u[0]&&u.slice(i).concat(u.slice(0,i)).join('/')<seq))return;
   let alt=select(C,a=>u.filter(x=>x.includes(a)).length===3);
   B.push({u:u.slice(),h,one,alt,t,check:E.filter(e=>wheel(e,u))});
  }
  step();cache.set(key,B);
 }
 return cache.get(key).filter(w=>G.every(e=>w.check.includes(e)));
}
const shared=(W,k='alt')=>W.reduce((s,w)=>meet(s,w[k]),C);
function through3(G){let F=G.filter(e=>!e.includes('3'));for(let a of '12')if(G.includes(a+'3'))for(let b of '56')if(G.includes('3'+b)&&comp(F,a).includes(b))return true;return false;}
const states=[];
for(let b=1;b<1<<E.length;b++){
 let G=E.filter((e,i)=>b&(1<<i)),S=uni(G.join(''));
 if(G.length<S.length||comp(G,S[0])!==S||!through3(G))continue;
 let Z=cycles(G);if(!Z.length)continue;
 let W=charts(S,G);if(!W.length)continue;
 let B=shared(W);
 states.push({S,G,Z,W,B,b,id:states.length});
}
// h is a candidate union of labels occurring in all actual generic words.
// The operation h <- h union k is idempotent.
const Q=[];
for(const p of states){
 let V=new Set(['']);
 for(let h of new Set(p.W.map(w=>w.h))){for(let k of V)V.add(uni(h+k));}
 for(let h of V){
  let W=p.W.filter(w=>sub(w.h,h)&&!meet(w.one,h));
  if(!W.length||uni(W.map(w=>w.h).join(''))!==h)continue;
  Q.push({...p,W,h,B:shared(W),i:Q.length});
 }
}
const pairs=['16','25','34'];
for(let q of Q){
 if(q.S.length<4||!pairs.some(x=>sub(x,q.B)))throw Error('unmarked or short turn');
}
const tally=P=>P.reduce((n,p)=>n+p.W.length,0);
const out=[states.length,tally(states),Q.length,tally(Q)];
if(out.join()!=='1159,25106,3401,31864')throw Error('counts: '+out);
console.log(out);