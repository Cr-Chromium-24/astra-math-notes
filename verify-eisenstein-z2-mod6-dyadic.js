"use strict";
{

const mod=(x,m)=>((x%m)+m)%m,goodband=x=>mod(x,12)>=2&&mod(x,12)<=10;
function goodTri(x,y){return goodband(x)&&goodband(y)&&goodband(-x-y)}
const good=Array.from({length:36},(_,t)=>Array.from({length:36},(_,d)=>{
 let tx=t%6,ty=t/6|0,dx=d%6,dy=d/6|0,bx=mod(tx+dx,6),by=mod(ty+dy,6);
 for(let i of [0,6])for(let j of [0,6]){let x=bx+i,y=by+j;if(goodTri(x,y)&&goodTri(2*tx-x,2*ty-y))return 1}return 0
}));
let pairs=[];for(let a=1;a<6;a++)for(let b=1;b<6;b++)if(mod(a+b,6))pairs.push([a,b]);
let chis=[];for(let a of pairs)for(let b of pairs)chis.push(a.concat(b));
function vals(c,h){let [a,b,d,e]=c,[x,y,z,w]=h;return mod(a*x+b*y+d*z+e*w,6)+6*mod(-b*x+(a-b)*y-e*z+(d-e)*w,6)}
let coeffs=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)for(let c=0;c<6;c++)for(let d=0;d<6;d++){
 if((mod(a+b,3)===0)===(mod(c+d,3)===0))continue;
 let v=[a,b,c,d],code=v.reduce((s,x,i)=>s+((x&1)<<i),0);coeffs.push({v,code,vals:Uint8Array.from(chis,h=>vals(v,h))})
}
let n=0,bad=[],crossCases=0,crossBad=0;
for(let i=0;i<coeffs.length;i++)for(let j=0;j<coeffs.length;j++){
 let t=coeffs[i],d=coeffs[j];if(t.code===d.code)continue;n++;
 let ok=false;for(let k=0;k<chis.length;k++)if(good[t.vals[k]][d.vals[k]]){ok=true;break}
 let a=mod(t.v[0]+t.v[1],3)===0,b=mod(d.v[0]+d.v[1],3)===0;if(a!==b){crossCases++;if(!ok)crossBad++;}if(!ok)bad.push([t.v,d.v])
}
if(crossBad)throw Error("different-axis failure");console.log(JSON.stringify({coeffs:coeffs.length,chis:chis.length,n,crossCases,crossBad,sameAxisFailures:bad.length}))

}
{

const mod=(x,m)=>((x%m)+m)%m,band=x=>mod(x,12)>=2&&mod(x,12)<=10,tri=(x,y)=>band(x)&&band(y)&&band(-x-y);
function action([a,b],[x,y],n){return [mod(a*x+b*y,n),mod(-b*x+(a-b)*y,n)]}
const good=(T,D)=>{let [x,y]=T,[z,w]=D,a=mod(x+z,6),b=mod(y+w,6);for(let i of [0,6])for(let j of [0,6])if(tri(a+i,b+j)&&tri(2*x-a-i,2*y-b-j))return true;return false};
let M=[],S=[[0,0],[0,1],[1,0],[1,1]],P=[];
for(let a=0;a<6;a++)for(let b=0;b<6;b++)if((a+b)%3)M.push([a,b]);
for(let a=1;a<6;a++)for(let b=1;b<6;b++)if((a+b)%6)P.push([a,b]);
let cases=0,min=Infinity,bad=[];
for(let A of M)for(let C of M)for(let B of S)for(let D of S){
 if(!B.some(Boolean)&&!D.some(Boolean))continue;
 if(!A.some((x,i)=>(x-C[i])&1)&&!B.some((x,i)=>x!==D[i]))continue; // 2v primitive
 let n=0;
 for(let h of P)for(let f of S){
 let t=action(A,h,6),d=action(C,h,6),b=action(B,f,2),e=action(D,f,2);
 t=t.map((x,i)=>mod(x+3*b[i],6));d=d.map((x,i)=>mod(x+3*e[i],6));
 if(good(t,d))n++;
 }
 cases++;if(!n)bad.push([A,B,C,D]);min=Math.min(min,n);
}
if(bad.length)throw Error("normalized secondary failure");console.log(JSON.stringify({cases,min,bad:bad.length}));

}
