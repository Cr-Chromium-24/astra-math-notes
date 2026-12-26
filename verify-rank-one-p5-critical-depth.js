"use strict";
// Exhaustive small projective-vector selector and order-four grid test.
const p=5,mod=x=>(x%p+p)%p,rep=[];
for(let a=0;a<5;a++)for(let b=0;b<5;b++)if((a||b)&&5*a+b<5*mod(-a)+mod(-b))rep.push([a,b]);
if(rep.length!==12)throw Error("classes");
const mask=rep.map(v=>rep.reduce((m,f,k)=>[2,3].includes(mod(v[0]*f[0]+v[1]*f[1]))?m+(1<<k):m,0));
let panels=0,noPath=0;
for(let a=0;a<12;a++)for(let b=a;b<12;b++)for(let c=b;c<12;c++)for(let d=0;d<12;d++)for(let e=d;e<12;e++){
 let M=[a,b,c,d,e],works=0;panels++;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(k>=3)works|=mask[M[i]]&mask[M[j]]&mask[M[k]];
 if(!works){noPath++;if(a!==b||b!==c||d!==e||!rep[d].every((x,i)=>x===mod(2*rep[a][i]))&&!rep[d].every((x,i)=>x===mod(-2*rep[a][i]))||!(mask[a]&mask[b]&mask[c]))throw Error("no selector");}
}
if(panels!==28392||noPath!==12)throw Error("count");
let grid=0,small=0;for(let a=0;a<5;a++)for(let s of [1,-1]){
 let good=[];for(let j=0;j<4;j++){let z=(4*a+5*s*j+20)%20;if(3*Math.min(z,20-z)<=20)good.push(j)}
 if(good.length<2||good.length===2&&!good.includes(2))throw Error("order4");
 if(good.length===2)small++;grid++;
}
if(grid!==10||small!==4)throw Error("grid census");
console.log(JSON.stringify({PASS:true,classes:rep.length,panels,noPath,grid,small}));
