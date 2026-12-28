"use strict";
const mod=(x,m)=>((x%m)+m)%m,det=(a,b)=>a[0]*b[1]-a[1]*b[0],dot=(a,b)=>a[0]*b[0]+a[1]*b[1];
const short=[[2,0],[-2,0],[0,2],[0,-2],[1,1],[1,-1],[-1,1],[-1,-1]];
function member(a,b,x){let d=det(a,b);return d!==0&&det(x,b)%d===0&&det(a,x)%d===0}
function slice(a,t){let V=[];for(let i=0;i<2;i++)if(a[i])for(let w of [0,12]){let v=[0,0];v[1-i]=w;v[i]=(12*t-a[1-i]*w)/a[i];if(v[i]>=0&&v[i]<=12){if(!Number.isInteger(v[i]))throw Error("scale");V.push(v)}}return V}
let counts=[],fail=[];
for(let a of [[4,0],[3,1],[2,2]])for(let j of [0,1]){
 let raw=0,valid=0,bad=0,levels=[0,1,2,3,4].filter(t=>mod(t+4,3)===j),s=levels.map(t=>slice(a,t));
 for(let b0=0;b0<a[0];b0++)for(let b1=-7;b1<=7;b1++){
  raw++;let b=[b0,b1];if((b0+b1)%2||!det(a,b)||short.some(x=>member(a,b,x)))continue;valid++;
  let intervals=s.map(vs=>{let z=vs.map(v=>dot(b,v));return [Math.min(...z),Math.max(...z)]});
  for(let k=0;k<3;k++){let r=12*mod(k-b0-b1,3);if(intervals.some(([lo,hi])=>lo+mod(r-lo,36)<=hi))continue;bad++;fail.push({a,b,j,k,intervals})}
 }
 counts.push({a,j,raw,valid,bad})
}
console.log(JSON.stringify(counts));console.log(JSON.stringify(fail));
