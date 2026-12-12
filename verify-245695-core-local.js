// Standalone exact screen for accumulation of a core-cycle site in the relabeled 245695.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a), n=s=>el(s).length;
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E), edge=[];
E.forEach((p,j)=>edge[p]=1<<j);
const induced=s=>E.reduce((g,p)=>(s&p)===p?g|edge[p]:g,0);
const close=(a,g)=>{for(let k=0;k<6;k++)for(let p of E)if((g&edge[p])&&(p&a))a|=p;return a};
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,10,17,24].includes(t^32));
const pairs=[];
for(let x of L)for(let y of L)if(!(x&y)){
  let host=0;
  for(let a of el(x))for(let b of el(y)){
    const support=V.reduce((r,i)=>ok(i|a|b)?r|i:r,0);
    host|=induced(support);
  }
  pairs.push({x,y,host});
}
const D=Array.from({length:64},()=>Array(64).fill(0));
for(let {x,y} of pairs){
 D[x][y]=V.reduce((z,i)=>el(y).some(b=>el(x).every(a=>ok(i|a|b)))?z|i:z,0);
}
const name=k=>el(k).map(i=>1+Math.log2(i)).join('');
const str=r=>name(r.x)+':'+name(r.y);
function tangent(S,r,p){
  // The row r=(X,Y) is at slots 0,1. Row p=(W,Z) is at slots 4,5.
  const v=D[r.y][r.x]&S&D[p.x][p.y];
  if(!v)return false;
  if(n(v)>1)return true;
  return !(v&(r.x|r.y|p.x|p.y))&&!((S&32)&&v!==32);
}
let counts=[0,0,0,0],survivors=[];
for(let S=1;S<=63;S++){
  const d=induced(S);
  for(let g=d;g;g=(g-1)&d){
    if(close(S&-S,g)!==S)continue;
    if(!E.some(p=>(p&7)&&(g&edge[p])&&close(S&-S,g^edge[p])===S))continue;
    counts[0]++;
    const rows=pairs.filter(r=>!(g&~r.host)&&!(n(r.x)===1&&r.x&S)&&!(n(r.y)===1&&r.y&S));
    if(!rows.length||rows.reduce((a,r)=>a&(r.x|r.y),63))continue;
    counts[1]++;
    const keep=x=>!(n(x)===2&&(x&7)&&(x&S)===x);
    const Q=rows.filter(r=>keep(r.x)&&keep(r.y)&&r.x<r.y);
    if(!Q.length)continue;
    counts[2]++;
    const tests=(X,Y)=>rows.some(r=>!(r.x&~(X===24?56:X))&&!(r.y&~(Y===24?56:Y))&&
      rows.some(b=>b.x===r.x&&rows.some(p=>p.y===b.y&&tangent(S,r,p))));
    const final=Q.filter(r=>tests(r.x,r.y)&&tests(r.y,r.x));
    if(!final.length)continue;
    counts[3]++;
    const miss=rows.filter(r=>r.x<r.y&&!((r.x|r.y)&(31&~S)));
    // The row's second projected list is 45,46 or 56.  Upper 45 can
    // come from 456, so allow any approach sublist in 456 in this case.
    for(let r of final){
      check([24,40,48].includes(r.y),'second list');
      const h=r.y===48?16:r.y===40?8:S===30?16:S===29?8:0;
      const B=r.y===24?56:r.y;
      check(rows.every(a=>(a.x&~r.x)||(a.y&~B)||
                (h?!!(a.y&h):a.y===24)),'fixed leaf');
    }
    survivors.push([name(S),E.filter(p=>g&edge[p]).map(name).join('.'),final.map(str),miss.map(str)]);
  }
}
check(counts.join()==="2947,113,9,5","state counts");
for(let [S,m] of [[13,2],[22,1]]){
 const g=induced(S);
 const R=pairs.filter(r=>!(g&~r.host)&&!(n(r.x)===1&&r.x&S)&&!(n(r.y)===1&&r.y&S));
 check(R.length&&R.every(r=>(r.x|r.y)&m),"exceptional core triangle");
}
console.log(JSON.stringify({counts,survivors}));