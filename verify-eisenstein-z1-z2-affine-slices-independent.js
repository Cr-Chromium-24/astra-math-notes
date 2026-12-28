"use strict";
// Independent review of z1 triple/near-blocker and z2 retained same-residue
// affine third-valued shortest-four slices. Fractional knapsack extrema instead
// of the author's geometric vertex lists, direct bounded short-vector search.
const assert=(x,s)=>{if(!x)throw Error(s)};
const mod=(x,m)=>((x%m)+m)%m,abs=Math.abs,sum=a=>a.reduce((s,x)=>s+x,0);
function minor(a,b,skip=-1){
 for(let i=0;i<a.length;i++)if(i!==skip)for(let j=i+1;j<a.length;j++)if(j!==skip){
  let d=a[i]*b[j]-a[j]*b[i];if(d)return [i,j,d];
 }
 return null;
}
function short2(a,b,p){
 const [i,j,det]=p,d=abs(det),X=Math.floor(2*Math.max(abs(b[i]),abs(b[j]))/d),Y=Math.floor(2*Math.max(abs(a[i]),abs(a[j]))/d);
 for(let x=-X;x<=X;x++)for(let y=-Y;y<=Y;y++)if(x||y){
  let len=sum(a.map((v,k)=>abs(x*v+y*b[k])));assert(len>0,"independent");
  if(len<=2)return true;
 }
 return false;
}
function extreme(a,b,t,sg){
 // Work at common scale 12; maximize sg*b.x on a.x=t.
 let value=0,stem=t,indices=[];
 for(let i=0;i<a.length;i++){if(!a[i])value+=12*Math.max(0,sg*b[i]);else indices.push(i)}
 indices.sort((i,j)=>sg*(b[j]*a[i]-b[i]*a[j]));
 for(let i of indices){let w=Math.min(a[i],stem);stem-=w;let z=12*w/a[i];assert(Number.isInteger(z),"exact divisor");value+=sg*b[i]*z;}
 assert(stem===0,"nonempty slice");
 return sg*value;
}
function targets(a,b,j,k){
 for(let t=0;t<=4;t++)if(mod(t+4,3)===j){
  let lo=extreme(a,b,t,-1),hi=extreme(a,b,t,1),target=12*(k-sum(b));
  if(lo+mod(target-lo,36)<=hi)return true;
 }
 return false;
}
function scan(patterns,kind){
 for(let a of patterns){
 let raw=0,valid=0,bad=0,B=Array(a.length),by=[0,0];
 function rec(i){if(i<a.length){for(let x=i?-7:0;x<=(i?7:a[0]-1);x++){B[i]=x;rec(i+1);}return;}
  raw++;let b=B.slice(),p=minor(a,b);
  if(!p)return;
  if(kind===4){if(b.some(x=>mod(x-b[0],2)))return;}else if(mod(sum(b),2))return;
  if(kind!==2&&a.some((_,j)=>!minor(a,b,j)))return;
  if(short2(a,b,p))return;
  valid++;
  for(let j=0;j<2;j++)for(let k=0;k<3;k++)if(!targets(a,b,j,k)){bad++;by[j]++;throw Error("counter "+JSON.stringify({a,b,j,k}));}
 }
 rec(0);
 console.log(JSON.stringify({kind,a,raw,valid,bad}));
 }
}
scan([[3,1,0],[2,2,0],[2,1,1]],3);
scan([[2,2,0,0],[1,1,1,1]],4);
scan([[4,0],[3,1],[2,2]],2);
console.log("PASS all three independent affine-third slice replays");
