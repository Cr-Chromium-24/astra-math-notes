"use strict";
function verify(data){
const need=(b,m)=>{if(!b)throw Error(m)},mod=(x,n)=>(x%n+n)%n;
function dec(w,n){let z=0n;for(let c of w)z=z*36n+BigInt(parseInt(c,36));let r=[];for(let i=0;i<n;i++){r.unshift(Number(z%3n));z/=3n;}need(z===0n,"bad length");return r;}
function ins(r,c){return [...r.slice(0,c),...r.slice(c-6,c),...r.slice(c)];}
let edges=0,seams=0,panels=0,ord13=0;
function point(A,B,j,s){let n=A[0].length;for(let t=0;t<n;t++){need(A[4][t]===mod(A[0][(t+s)%n]+1,3),"seam");for(let k=0;k<4;k++){need(A[k][t]!==A[k+1][t],"D self");need(B[k][t]!==B[k][(t+1)%n],"T self");need(B[k][t]!==A[k][t]&&B[k][t]!==A[k+1][(t+j)%n],"true cross");edges+=4;}}}
let keys=new Set;
for(let [a,d,w]of data.generic){let n=a+d,key=[a,d].join();need(!keys.has(key)&&a>=0&&a<=18&&d>=1&&d<=18&&n>=5&&n%2&&n%3,"family");keys.add(key);let rows=w.split(".").map(x=>dec(x,n));need(rows.length===8,"rows");let U=rows[0];for(let t=4;t+6<n;t++)need(U[t]===U[t+6],"periodic U");let A=[...rows.slice(0,4),U.map((_,t)=>(U[(t+a)%n]+1)%3)],B=rows.slice(4);
point(A,B,0,a);panels++;for(let c of [...(d>=13?[12]:[]),...(a>=13?[d+12]:[])])for(let r of [...A,...B]){need(r[c-1]===r[c-7],"cut");seams++;}
for(let [ua,ud]of [[1,0],[0,1],[1,1],[2,2]]){if(ua&&a<13||ud&&d<13)continue;let r=[...A,...B];for(let k=0;k<ua;k++)r=r.map(row=>ins(row,d+12));for(let k=0;k<ud;k++)r=r.map(row=>ins(row,12));point(r.slice(0,5),r.slice(5),0,a+6*ua);}}
for(let a=0;a<=18;a++)for(let d=1;d<=18;d++){let n=a+d;if(n>=5&&n%2&&n%3)need(keys.has(a+","+d),"missing");}need(keys.size===113,"113");
keys.clear();for(let [s,j,w]of data.ex){let key=s+","+j;need(s>=0&&s<13&&[2,11].includes(j)&&!keys.has(key),"order13");keys.add(key);let r=w.split(".").map(x=>dec(x,13));need(r.length===15,"r13");for(let b=0;b<2;b++){let z=b?s:0,U=r[0],E=U.map((_,t)=>(U[(t+z)%13]+1)%3),a=1+7*b;point([U,...r.slice(a,a+3),E],r.slice(a+3,a+7),j,z);ord13++;}}
need(keys.size===26,"26");
const even=["01021","02101"];for(let i=0;i<4;i++){let x=Array.from(even[0],Number),y=Array.from(even[1],Number);need(x[i]!==x[i+1]&&y[i]!==y[i+1]&&x[i]+x[i+1]!==y[i]+y[i+1],"even");}
const loops=[["00120000","11002211"],["111122220000","002211002211"]];
function circle(f,g){let n=f.length;for(let t=0;t<n;t++){let F=k=>+f[mod(k,n)],G=k=>+g[mod(k,n)];need(mod(F(t+1)-F(t),3)!==2&&G(t)!==G(t+4)&&G(t)!==F(t)&&G(t)!==mod(F(t-2)-1,3),"exception circle");}}
for(let [f,g]of loops){circle(f,g);need(f.slice(-4)==="0000"&&g.slice(-4)==="2211","common state");}for(let x of loops)for(let y of loops)circle(x[0]+y[0],x[1]+y[1]);
let small={};for(let n of [2,4,5,7,8,10,11,13,14,16]){let M=Array.from({length:n},(_,i)=>i).filter(i=>3*i>=n&&3*i<=2*n),J=Array.from({length:n},(_,i)=>i).filter(j=>M.every(t=>4*Math.min((j*t)%n,mod(-j*t,n))<n));small[n]=J;need(M.every(t=>12*t>5*n&&12*t<7*n)===[2,4,7].includes(n),"linear mixed gain");need(M.every(t=>9*t>4*n&&9*t<5*n)===[2,4].includes(n),"exception slope2");}
need(Object.entries(small).every(([n,j])=>j.join()===([4,5,7,10,13].includes(+n)?[...new Set([0,2,+n-2])]:[0]).join()),"small ord");return {panels,ord13,edges,seams,loops:loops.map(x=>x[0].length),small};}
if(typeof module==="object"&&require.main===module){console.log(JSON.stringify(verify(JSON.parse(require("fs").readFileSync(process.argv[2]||"equal-core-speed-index-four-cylinders.json","utf8")))));}
