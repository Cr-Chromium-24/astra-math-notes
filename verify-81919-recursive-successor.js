// A recursive 1-cycle successor or a square leaf exit, profile 81919.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a), n=s=>el(s).length;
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
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");
const cycle=(g,k)=>(g&edge[k])&&(close(1,g^edge[k])&(k^1));


// Actual angular words are covered up to cyclic rotation.
function wordsOf(S,rows){
 const out=Array.from({length:64},()=>[]),w=[],words=[];
 for(let r of rows)out[r.x].push(r.y);
 function rec(i){
  if(i===6){
   if(!out[w[5]].includes(w[0]))return;
   const J=w.reduce((m,x)=>m|x,0);
   for(let j=0;j<3;j++){
    let T=S;
    for(let k of [j,j+3])T&=D(w[k],w[(k+5)%6])&D(w[k],w[(k+1)%6]);
    if(!T||(n(T)===1&&(T&J)))return;
   }
   words.push(w.slice());return;
  }
  for(let x of (i?out[w[i-1]]:L)){
   if(i&&x<w[0])continue;
   w[i]=x;rec(i+1);
  }
 }
 rec(0);return words;
}
const marks=(I,words)=>words.reduce((m,w)=>
 w.reduce((s,x,i)=>s&(x|w[(i+1)%6]),m),31&~I);
function alternating(w,a,b){
 return w.every((x,i)=>(a(x)&&b(w[(i+1)%6]))||(b(x)&&a(w[(i+1)%6])));
}
for(let I of [3,9]){
 const merged=new Map();
 let raw=0;
 for(let S=1;S<64;S++)if(n(S)>=3&&(S&I)===I){
  const d=induced(S);
  function banned(x){
   if(n(x)===1&&(x&S))return true;
   if(n(S)>=4&&n(x)===2&&(x&1)&&!(x&~S))return true;
   if((S|32)===57&&x===56)return true;
   return S===57&&x===24;
  }
  const base=pairs.filter(r=>!banned(r.x)&&!banned(r.y)&&!bad(r.x,r.y)&&!bad(r.y,r.x));
  for(let g=d;g;g=(g-1)&d)if(close(1,g)===S&&cycle(g,I)){
   const rows=base.filter(r=>!(g&~r.host));if(!rows.length)continue;
   raw++;
   const key=S+":"+rows.map(r=>64*r.x+r.y).join(",");
   if(merged.has(key))merged.get(key).g|=g;
   else merged.set(key,{S,g,rows});
  }
 }
 let live=0,split=0,direct=0;
 for(let {S,g,rows} of merged.values()){
  let B=rows.reduce((m,r)=>m&(r.x|r.y),31&~I);
  if(n(B)>=2){direct++;continue}
  const W=wordsOf(S,rows);if(!W.length)continue;
  live++;
  if(n(marks(I,W))>=2)continue;
  split++;
  const a=S&6,b=6^a;
  check(n(a)===1&&(S|32)===(57|a),"exceptional support");
  const special=x=>(x&32)||x===24;
  const A=W.filter(w=>w.some(special)),C=W.filter(w=>!w.some(special));
  check(A.length&&C.length&&n(marks(I,A))>=2&&n(marks(I,C))>=2,"family marks");
  check(C.every(w=>w.some(x=>x&a)),"ordinary witness");
  for(let w of A){
    check(alternating(w,x=>x===(1|b),special),"special parity");
    if(w.some(x=>(x&24)===24)){
     const k=w.findIndex(x=>(x&24)===24),j=(k+3)%6;
     const T=S&~w[k]&D(w[j],w[(j+1)%6]);
     check(T===a,"singleton sector");
    }else{
     const v=w.find(special);
     check(v===40||v===48,"leaf and 6");
     check(w.every(x=>x===v||x===(1|b)),"constant other parity");
     const c=24^(v^32);
     check(!(g&edge[a|c]),"missing sector edge");
     check(C.every(z=>alternating(z,x=>x===(a|c),x=>!(x&(a|c)))),"three witnesses");
    }
  }
 }
 console.log(txt(I),raw,merged.size,direct,live,split);
}
console.log("PASS 81919 recursive successor or square exit");
