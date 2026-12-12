// Exclude every three-active chart in 81919.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a);
const pop=Array.from({length:64},(_,s)=>el(s).length), n=s=>pop[s];
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E,[56]), edge=[];
E.forEach((p,j)=>edge[p]=1<<j);
const induced=s=>E.reduce((g,p)=>(s&p)===p?g|edge[p]:g,0);
const close=(a,g)=>{for(let k=0;k<6;k++)for(let p of E)if((g&edge[p])&&(p&a))a|=p;return a};
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,9,17].includes(t^32));
const pairs=[];
for(let x of L)for(let y of L)if(!(x&y)){
  let host=0;
  for(let a of el(x))for(let b of el(y)){
    const support=V.reduce((r,i)=>ok(i|a|b)?r|i:r,0);
    host|=induced(support);
  }
  pairs.push({x,y,host});
}

// D(X,Y) is the permissible genuine hue set in a tangent sector for X.
const D=(X,Y)=>V.reduce((s,k)=>
  el(Y).some(y=>el(X).every(x=>ok(x|y|k)))?s|k:s,0);
const bad=(x,y)=>(x===9||x===17)&&(y&32);
const dc=Array.from({length:64},()=>Array(64).fill(0));
for(let r of pairs)dc[r.x][r.y]=D(r.x,r.y);
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));


const fit=(t,x)=>!(x&~t.S)&&!(induced(x)&~t.g);
const arc=(S,x)=>(x&1)&&n(x)===2&&!(x&~S);
const alt=W=>W.reduce((m,w)=>m&w.alt,63);
const compatible=Array.from({length:64},(_,x)=>Array.from({length:64},(_,y)=>!(x&y||bad(x,y)||bad(y,x))));
const col=(w,v)=>compatible[w[0]][v[3]]&&compatible[w[1]][v[4]]&&compatible[w[2]][v[5]]
  &&compatible[w[3]][v[0]]&&compatible[w[4]][v[1]]&&compatible[w[5]][v[2]];

// All rotations, in lexicographic traversal. Store singleton tangent labels.
function words(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],W=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i,count){
  if(count>3)return;
  if(i<6){
    for(let x of (i?out[w[i-1]]:L)){
      w[i]=x;
      rec(i+1,count+(arc(S,x)?1:0));
    }
    return;
  }
  if(!out[w[5]].includes(w[0]))return;
  let single=0;
  for(let j=0;j<3;j++){
   let d=S;
   for(let k of [j,j+3])d&=dc[w[k]][w[(k+1)%6]]&dc[w[k]][w[(k+5)%6]];
   if(!d)return;
   if(n(d)===1)single|=d;
  }
  let z=w.slice();
  z.hues=z.reduce((m,x)=>m|x,0);
  if(single&z.hues)return;
  z.single=single;z.count=count;z.ac=w.filter(x=>arc(S,x));
  z.alt=z.reduce((m,x,j)=>m&(x|z[(j+1)%6]),63);
  W.push(z);
 }
 rec(0,0);return W;
}
function states(){
 const table=new Map();
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&1)){
   const d=induced(S);
   const banned=x=>(n(x)===1&&(x&S))||((S|32)===57&&x===56);
   const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&!bad(r.x,r.y)&&!bad(r.y,r.x));
   for(let g=d;g;g=(g-1)&d)if(close(1,g)===S&&[3,5,9,17].some(k=>cycle(g,k))){
     const rows=base.filter(r=>!(g&~r.host));if(!rows.length)continue;
     const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
     if(table.has(key))table.get(key).g|=g;
     else table.set(key,{S,g,rows});
   }
 }
 const U=new Map();
 for(let {S,g,rows} of table.values()){
   let W=words(S,rows);if(!W.length)continue;
   const key=S+":"+W.map(w=>w.join(".")).join(",");
   if(U.has(key))U.get(key).g|=g;
   else U.set(key,{S,g,W});
 }
 return [...U.values()];
}

const U=states();
const B=U.map(q=>q.S===57?{...q,W:q.W.filter(w=>!w.includes(24))}:q);

function compress(V){
 let m=new Map();
 for(let p of V)if(p.W.length){
  let key=p.S+':'+p.W.map(w=>w.join('.')).join(',');
  if(!m.has(key))m.set(key,{...p});
  else m.get(key).g|=p.g;
 }
 return [...m.values()];
}

function activeStates(S,j){
 const R=[];
 for(let p of U)if(p.S===S&&p.W.some(w=>w.ac.includes(1|j))) {
  for(let M=1;M<64;M++)if((M&(1|j))===(1|j)){
   let W=p.W.filter(w=>!(w.single&M)&&!(w.hues&~M));
   if(!W.some(w=>w.count<3)||!W.some(w=>w.count===3))continue;
   if(W.reduce((a,w)=>a|w.hues,0)!==M)continue;
   R.push({...p,W,M,j});
  }
 }
 return compress(R);
}
function paired(p,q,j){
 let P=p.W.filter(w=>!(w.single&q.S)),T=q.W.filter(v=>!(v.single&p.S)),I=1|j,avoid=I;
 let Y=T.filter(v=>fit(p,v[0])&&!(v[0]&avoid));
 if(!Y.length)return null;
 for(;;){
 if(!P.length||!T.length)return null;
 let G=alt(P),H=alt(T),b=G&H;
 if(b&(p.S^q.S))return null;
 let P0=63,T0=63,P1=63,T1=63,P5=63,T5=63,up=0,down=0;
 let inside=0,outside=0;
 for(let w of P)if(fit(q,w[0]))
 for(let v of Y)if(col(w,v)&&!((w[0]^v[0])&b)){
    if(w[0]===I)inside=1;else outside=1;
    up|=w[0];down|=63^w[0];P0&=w[0];T0&=v[0];P1&=w[1];T1&=v[1];P5&=w[5];T5&=v[5];
 }
 if(!inside||!outside||(b&p.S&~(up&down))||((P1|P5)&q.S)||((T1|T5)&p.S))return null;
 const M=P.filter(w=>!(T0&w.hues)&&T.some(v=>col(w,v))),N=T.filter(v=>!(P0&v.hues)&&P.some(w=>col(w,v)));
 if(M.length===P.length&&N.length===T.length)return {P,T,G,H};
 P=M;T=N;Y=Y.filter(v=>T.includes(v));
 }
}


for(let j of [2,8])for(let S of [15,27,47,59]){
 const P=activeStates(S,j);
 const Q=compress(B.filter(q=>cycle(q.g,1|j)).map(q=>({...q,W:q.W.filter(w=>!(w.single&S))})));
 let pass=0,unmarked=0;
 for(let p of P)for(let q of Q){
   let z=paired(p,q,j);
   if(!z||!z.P.some(w=>w.count===3)||!z.P.some(w=>w.count!==3))continue;
   if(z.P.reduce((a,w)=>a|w.hues,0)!==p.M)continue;
   pass++;
   if(n(z.H&(30^j))>=2)continue;
   unmarked++;
   check(j===8&&S===59&&q.S===61&&p.M===63,"different exception");
   check(z.T.every(v=>(v.alt&1)||v.includes(12)),"nonalternating without 34");
   for(let w of z.P)if(fit(q,w[0]))
   for(let v of z.T)if(fit(p,v[0])&&!(v[0]&9)&&col(w,v))
     check(v[0]===2||w[0]===40,"not 2 or 46");
 }
 console.log(txt(1|j),txt(S),P.length,Q.length,pass,unmarked);
}
console.log("PASS 81919 three-active exclusion");
