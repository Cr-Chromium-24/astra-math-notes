"use strict";
const p=7,mod=x=>(x%7+7)%7,V=[];
for(let a=0;a<p;a++)for(let b=0;b<p;b++)if((a||b)&&p*a+b<p*mod(-a)+mod(-b))V.push([a,b]);
const mask=V.map(v=>V.reduce((r,f,k)=>[3,4].includes(mod(v[0]*f[0]+v[1]*f[1]))?r+(1<<k):r,0));
const prop=V.map(v=>V.map(w=>mod(v[0]*w[1]-v[1]*w[0])===0));
let count=0,repeat=0,proper=0,line=0,orientationChecks=0;
for(let a=0;a<24;a++)for(let b=a;b<24;b++)for(let c=b;c<24;c++)for(let d=0;d<24;d++)for(let e=d;e<24;e++){
 let M=[a,b,c,d,e];count++;let rep=false;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(i<3&&M[i]===M[j])rep=true;
 if(rep){repeat++;continue}
 let ok=0;for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(k>=3)ok|=mask[M[i]]&mask[M[j]]&mask[M[k]];
 if(ok){proper++;continue}
 for(let s of [-1,1]){
  let paths=[];for(let i=0;i<3;i++)paths.push([i,3,4],[i,(i+s+3)%3,3],[i,(i-s+3)%3,4]);
  if(!paths.some(([i,j,k])=>{let x=M[i],y=M[j],z=M[k];return prop[x][y]&&!prop[x][z]||prop[x][z]&&!prop[x][y]}))throw Error("missing proportional path "+M);
  orientationChecks++;
 }
 line++;
}
if(V.length!==24||count!==780000||repeat!==312456||proper!==464856||line!==2688||orientationChecks!==5376)throw Error("census");
console.log(JSON.stringify({PASS:true,count,repeat,proper,line,orientationChecks}));
