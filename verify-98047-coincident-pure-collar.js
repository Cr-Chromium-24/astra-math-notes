// Standalone exact screen for possible leaf-cycle sites near the center of a 98047 circular triple arc.
// Run with Node.js. A hue set is a six-bit mask in increasing label order.
"use strict";
const check=(v,m)=>{if(!v)throw Error(m)};
const V=[1,2,4,8,16,32], el=s=>V.filter(a=>s&a), n=s=>el(s).length;
const E=V.flatMap(i=>V.filter(j=>i<j&&(j!==32||i>=8)).map(j=>i|j));
const L=V.concat(E,[56]), edge=[];
E.forEach((p,j)=>edge[p]=1<<j);
const induced=s=>E.reduce((g,p)=>(s&p)===p?g|edge[p]:g,0);
const close=(a,g)=>{for(let k=0;k<6;k++)for(let p of E)if((g&edge[p])&&(p&a))a|=p;return a};
const ok=t=>n(t)===3&&(!(t&32)||[3,5,6,10,17].includes(t^32));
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
const slot=r=>!(r.x&~56)&&!(r.y&~3);
const str=r=>name(r.x)+':'+name(r.y);
function tangent(S,r,p){
  // The row r=(X,Y) is at slots 0,1. Row p=(W,Z) is at slots 4,5.
  const v=D[r.y][r.x]&S&D[p.x][p.y];
  if(!v)return false;
  if(n(v)>1)return true;
  return !(v&(r.x|r.y|p.x|p.y))&&!(v===4&&S&32);
}
let counts=[0,0,0,0], survivors=[];
for(let S=1;S<=63;S++)if((S&3)!==3){
  const d=induced(S)&~edge[24];
  for(let g=d;g;g=(g-1)&d){
    if(close(S&-S,g)!==S)continue;
    if(!E.some(p=>(p&24)&&(g&edge[p])&&close(S&-S,g^edge[p])===S))continue;
    counts[0]++;
    const rows=pairs.filter(r=>!(g&~r.host)&&!(n(r.x)===1&&r.x&S)&&!(n(r.y)===1&&r.y&S));
    const focus=rows.filter(slot);
    if(!focus.length)continue;
    counts[1]++;
    if(!focus.some(r=>focus.some(b=>b.x===r.x&&rows.some(p=>p.y===b.y&&tangent(S,r,p)))))continue;
    counts[2]++;
    if(rows.reduce((a,r)=>a&(r.x|r.y),63))continue;
    counts[3]++;
    const A=!!(S&1);
    const miss=rows.filter(r=>!((r.x|r.y)&(A?2:1))&&r.x<r.y);
    check(focus.every(r=>r.x&(A?8:16)),'focus');
    check(miss.every(r=>r.x===(A?5:6)&&(r.y===24||r.y===56)),'missing row');
    survivors.push([name(S),E.filter(p=>g&edge[p]).map(name).join('.'),focus.map(str),miss.map(str)]);
  }
}
check(counts.join()==='79,79,36,2','counts');
check(survivors.map(r=>r[0]+' '+r[1]).join(';')==='1345 14.15.34.35;2345 24.25.34.35','states');
console.log(JSON.stringify({counts,survivors}));