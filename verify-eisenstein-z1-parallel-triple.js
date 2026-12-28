"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0),sum=a=>a.reduce((x,y)=>x+y,0),len=a=>sum(a.map(Math.abs));
const cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]];
const mod=(x,m)=>((x%m)+m)%m;
function slice(a,t){let vs=[];for(let i=0;i<3;i++)if(a[i])for(let b=0;b<4;b++){let v=[0,0,0],k=0;for(let j=0;j<3;j++)if(i!==j)v[j]=(b>>(k++))&1?6:0;v[i]=(6*t-dot(a,v))/a[i];if(v[i]>=0&&v[i]<=6){assert(Number.isInteger(v[i]),"slice denom");vs.push(v)}}return vs}
function member(a,b,x){for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let d=a[i]*b[j]-a[j]*b[i];if(!d)continue;let k=x[i]*b[j]-x[j]*b[i],l=a[i]*x[j]-a[j]*x[i];if(k%d||l%d)return false;return x.every((v,i)=>d*v===k*a[i]+l*b[i])}return false}
let short=[];for(let i=-2;i<=2;i++)for(let j=-2;j<=2;j++)for(let k=-2;k<=2;k++)if(len([i,j,k])===2)short.push([i,j,k]);
let recs=[],counts=[];
for(let a of [[3,1,0],[2,2,0],[2,1,1]])for(let j=0;j<=1;j++){
 let levels=[0,1,2,3,4].filter(t=>mod(t+4,3)===j),slices=levels.map(t=>slice(a,t)),raw=0,valid=0,bad=0;
 for(let m=0;m<a[0];m++)for(let n=-7;n<=7;n++)for(let o=-7;o<=7;o++){
  let b=[m,n,o],q=cross(a,b);
  raw++;if(sum(b)%2||q.some(x=>!x)||short.some(x=>member(a,b,x)))continue;valid++;
  let intervals=slices.map(vs=>{let z=vs.map(v=>dot(b,v));return [Math.min(...z),Math.max(...z)]});
  for(let k=0;k<3;k++){let target=6*mod(k-sum(b),3);if(intervals.some(([l,h])=>l+mod(target-l,18)<=h))continue;bad++;recs.push({a,b,j,k,q,intervals});}
 }
 counts.push({a,j,raw,valid,bad});
}
console.log(JSON.stringify(counts));console.log(JSON.stringify(recs));
