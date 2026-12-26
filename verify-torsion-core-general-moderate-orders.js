"use strict";
/* Conservative exact census for the general torsion-core moderate order panels.
   All residual joint denominators <=512 invoke the prior exact squareclass theorem. */
const M=66348,phi=new Int32Array(M+1),isPP=new Uint8Array(M+1),pr=[];
for(let i=0;i<=M;i++)phi[i]=i;
for(let p=2;p<=M;p++)if(phi[p]===p){pr.push(p);for(let j=p;j<=M;j+=p)phi[j]-=phi[j]/p;for(let q=p;q<=M;q*=p){isPP[q]=1;if(q>M/p)break}}
let coarse=0,maxCoarse=0;
for(let B=1;B<=817;B++)for(let n=13;n<=3268;n++)if((n<=4*B||n<=24)&&phi[B]<=2*(Math.floor(4*B/n)+1)){coarse++;maxCoarse=Math.max(maxCoarse,n*B)}
if(coarse!==3897||maxCoarse!==24960||maxCoarse>M||12*5529>M)throw Error("coarse bounds");
let panels=[],maximum=0;
for(let n=10;n<=3268;n++)if(n%3!==0&&!isPP[n])for(let B=1;B<=(n<13?5529:817);B++){
 if(B%3===0)continue;
 if(n>=13&&(n>4*B&&n>24))continue;
 if(n>=13&&phi[B]>2*(Math.floor(4*B/n)+1))continue;
 let L=n*B;if(L>M)throw Error("max L");
 let A=phi[L]/phi[n];if(!Number.isInteger(A))throw Error("phi ratio");
 if(n>=13&&A>2*(Math.floor(4*B/n)+1))continue;
 let E=1,x=B;for(let p of pr){if(p*p>x)break;if(x%p===0){if(n%p!==0)E*=2;while(x%p===0)x/=p}}if(x>1&&n%x!==0)E*=2;
 if((n<13?5:13)*A>48*E)continue;
 panels.push([n,B,L,A,E]);maximum=Math.max(maximum,L);
}
const expected=[[10,1,10,1,1],[10,2,20,2,1],[10,4,40,4,1],[10,5,50,5,1],[10,7,70,6,2],[10,8,80,8,1],[10,11,110,10,2],[10,13,130,12,2],[10,14,140,12,2],[10,17,170,16,2],[10,19,190,18,2],[14,1,14,1,1],[14,2,28,2,1],[14,5,70,4,2],[20,1,20,1,1],[20,2,40,2,1],[22,1,22,1,1],[22,2,44,2,1]];
if(JSON.stringify(panels)!==JSON.stringify(expected)||maximum!==190||maximum>512)throw Error("moderate census");
console.log(JSON.stringify({PASS:true,coarse,maxCoarse,panels,maximum,priorN512:true}));
