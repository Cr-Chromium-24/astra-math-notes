// Standalone JS (Node >=16). Exact finite-field minor, no dependencies.
// Rows/columns and signs exactly as specified in the companion proof.
"use strict";
const mod=x=>(x%41+41)%41;
function inv(x){for(let i=1;i<41;i++)if(mod(i*x)===1)return i;throw new Error("zero inverse");}
const s=3,c=19; if(mod(4*s*s+2*s-1)||mod(c*c+s*s-1))throw new Error("specialization");
const h=inv(2),r=inv(2*c),tau=inv(2*s),u=mod(r+tau*c);
const rot=([x,y])=>[mod(s*x-c*y),mod(c*x+s*y)];
const pt=[],rows=[],N=40;
let pr=[[r,0],[mod(u-c),mod(h+s)],[u,h],[u,mod(-h)]];
for(let i=0;i<5;i++){pt.push(...pr);pr=pr.map(rot);}
const v=(i,key)=>4*((i+5)%5)+key; // P=0,T=1,U+=2,U-=3
function edge(a,b){let row=Array(N).fill(0);for(let j=0;j<2;j++){let d=mod(pt[a][j]-(b===null?0:pt[b][j]));row[2*a+j]=d;if(b!==null)row[2*b+j]=mod(-d);}rows.push(row);}
for(let i=0;i<5;i++){
 let P=v(i,0),T=v(i,1),U=v(i,2),L=v(i,3);
 edge(P,v(i+2,0));edge(P,T);edge(v(i+1,0),T);edge(U,T);edge(v(i+1,3),T);edge(U,L);edge(U,null);edge(L,null);
}
const m=rows.slice(0,39).map(a=>a.slice(0,39));let det=1;
for(let i=0;i<39;i++){
 let k=i;while(k<39&&!m[k][i])k++;if(k===39)throw new Error("zero pivot");
 if(k!==i){[m[i],m[k]]=[m[k],m[i]];det=mod(-det);}
 let d=m[i][i],di=inv(d);det=mod(det*d);
 for(let k=i+1;k<39;k++){let f=mod(m[k][i]*di);for(let j=i;j<39;j++)m[k][j]=mod(m[k][j]-f*m[i][j]);}
}
if(det!==14)throw new Error("minor "+det);
console.log("PASS: top-left 39 by 39 minor = "+det+" modulo 41; real bar matrix rank >= 39.");
