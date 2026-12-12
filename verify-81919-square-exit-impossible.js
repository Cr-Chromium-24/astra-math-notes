// Square-exit impossibility, profile 81919.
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
const txt=s=>el(s).map(v=>V.indexOf(v)+1).join("");

const fit=(v,x)=>!(x&~v.S)&&!(induced(x)&~v.g);
const rowList=(S,g,ctr)=>pairs.filter(({x,y,host})=>
 !(g&~host)&&!(n(x)===1&&(x&S))&&!(n(y)===1&&(y&S))&&
 (!ctr||(x!==56&&y!==56)));
function data(S,g,ctr=false){
 const out=Array.from({length:64},()=>[]);
 for(let {x,y} of rowList(S,g,ctr))out[x].push(y);
 return {S,g,out,slots:L.filter(x=>out[x].length)};
}
function tangent(v,w,witness){
 for(let j=0;j<3;j++){
   let q=v.S;
   for(let k of [j,j+3])q&=D(w[k],w[(k+1)%6])&D(w[k],w[(k+5)%6]);
   if(!q||(n(q)===1&&(q&witness)))return false;
 }
 return true;
}
const t=data(57,edge[9]|edge[17]|edge[40]|edge[48],true);
const T=[];
function chart(w){
 const j=w.length;
 if(j===6){
   if(!t.out[w[5]].includes(24)||(w[3]&1))return;
   if(tangent(t,w,w.reduce((x,y)=>x|y,0)))T.push(w);
   return;
 }
 for(let x of t.out[w[j-1]])chart([...w,x]);
}
chart([24]);
console.log("inward center words",T.map(w=>w.map(txt).join(".")).join(" "));
function inside(v,w){
 for(let x3 of v.slots)if(!(x3&~17)&&!(x3&w[3]))
 for(let x2 of v.out[x3])if(!(x2&w[2]))
 for(let x1 of v.out[x2])if(!(x1&w[1]))
 for(let x0 of v.out[x1])if(!(x0&w[0]))
 for(let x5 of v.out[x0])if(!(x5&w[5]))
 for(let x4 of v.out[x5])if(!(x4&w[4])&&v.out[x4].includes(x3)){
   const x=[x0,x1,x2,x3,x4,x5];
   if(tangent(v,x,x.reduce((s,a)=>s|a,0)))return true;
 }
 return false;
}
function outside(v){
 for(let x3 of v.slots)if(!(x3&~40))
 for(let w0 of t.slots)if(w0!==24&&fit(v,w0))
 for(let x0 of v.slots)if(!(x0&w0))
 for(let w1 of t.out[w0])for(let x1 of v.out[x0])if(!(x1&w1))
 for(let w2 of t.out[w1])for(let x2 of v.out[x1])if(!(x2&w2)&&v.out[x2].includes(x3))
 for(let w3 of t.out[w2])if(!(x3&w3))return true;
 return false;
}
let total=0,rows=0,inner=0,outer=0,both=0;
for(let S=1;S<64;S++)if((S&24)===24&&(S&6)){
 let d=induced(S);
 for(let g=d;g;g=(g-1)&d){
   if(!(g&edge[24])||close(8,g)!==S||!(close(8,g^edge[24])&16))continue;
   total++;
   let v=data(S,g);if(!v.slots.length)continue;
   rows++;
   const a=T.some(w=>inside(v,w)),b=outside(v);
   if(a)inner++;if(b)outer++;if(a&&b)both++;
 }
}
console.log("raw / rows / inward / outward / both",total,rows,inner,outer,both);
check(T.length===2&&[total,rows,inner,outer,both].join()==="1566,1467,24,248,0","inconsistent replay");
console.log("PASS 81919 square exit impossible");
