"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sum=a=>a.reduce((x,y)=>x+y,0),len=a=>sum(a.map(Math.abs));
const mod=(x,m)=>((x%m)+m)%m;
function slice(a,t){let vs=[];for(let i=0;i<4;i++)if(a[i])for(let b=0;b<8;b++){let v=[0,0,0,0],k=0;for(let j=0;j<4;j++)if(i!==j)v[j]=(b>>(k++))&1?2:0;v[i]=(2*t-dot(a,v))/a[i];if(v[i]>=0&&v[i]<=2){assert(Number.isInteger(v[i]),"slice denom");vs.push(v)}}return vs}
function member(a,b,x,integral=true){for(let i=0;i<4;i++)for(let j=i+1;j<4;j++){let d=a[i]*b[j]-a[j]*b[i];if(!d)continue;let k=x[i]*b[j]-x[j]*b[i],l=a[i]*x[j]-a[j]*x[i];if(integral&&(k%d||l%d))return false;return x.every((v,i)=>d*v===k*a[i]+l*b[i])}return false}
const axis=Array.from({length:4},(_,i)=>Array.from({length:4},(_,j)=>i===j?1:0));
let short=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)for(let l=-2;l<=2;l++)if(len([i,j,k,l])===2)short.push([i,j,k,l]);
let recs=[],counts=[];
for(let a of [[2,2,0,0],[1,1,1,1]])for(let j=0;j<=1;j++){
 let levels=[0,1,2,3,4].filter(t=>mod(t+4,3)===j),slices=levels.map(t=>slice(a,t)),raw=0,valid=0,bad=0;
 for(let m=0;m<a[0];m++)for(let n=-7;n<=7;n++)for(let o=-7;o<=7;o++)for(let p=-7;p<=7;p++){
  let b=[m,n,o,p];
  raw++;if(b.some(x=>mod(x,2)!==mod(b[0],2))||!a.some((x,i)=>a.some((y,j)=>x*b[j]!==y*b[i]))||axis.some(x=>member(a,b,x,false))||short.some(x=>member(a,b,x)))continue;valid++;
  let intervals=slices.map(vs=>{let z=vs.map(v=>dot(b,v));return [Math.min(...z),Math.max(...z)]});
  for(let k=0;k<3;k++){let target=2*mod(k-sum(b),3);if(intervals.some(([l,h])=>l+mod(target-l,6)<=h))continue;bad++;recs.push({a,b,j,k,intervals});}
 }
 counts.push({a,j,raw,valid,bad});
}
console.log(JSON.stringify(counts));console.log(JSON.stringify(recs));
