#!/usr/bin/env node
"use strict";
const result=(()=>{

const H="123456".split(""), M="123 124 126 134 135 145 146 156 234 235 236 246 345".split(" ");
const combos=(xs)=>xs.flatMap((a,i)=>xs.slice(i+1).map(b=>a+b));
const pair=(a,b)=>[a,b].sort().join("");
const link=a=>M.filter(t=>t.includes(a)).map(t=>t.replace(a,""));
const R=Object.fromEntries(H.map(a=>[a,link(a)]));
const B=[...Array(64)].map((_,i)=>i);
const bi=E=>B.some(k=>E.every(e=>(((k>>(Number(e[0])-1))^(k>>(Number(e[1])-1)))&1)===1));
const cod=(x,y)=>R[x].filter(e=>e.includes(y)).map(e=>e.replace(y,""));
const isec=(a,b)=>a.filter(t=>b.includes(t));
const U=Object.fromEntries(H.map(a=>[a,H.filter(b=>b===a||!bi(isec(R[a],R[b])))]));
function K(b,a,order){
 return R[b].filter(([x,y])=>{
  const P=isec(U[x],cod(b,y)).filter(p=>!order||p>=x);
  const Q=isec(U[y],cod(b,x)).filter(q=>!order||q>=y);
  return P.some(p=>Q.some(q=>R[a].includes(pair(p,q))));
 });
}
const cuts=[],abs=[],cand=[];
for(const [a,b] of combos(H)){
 const row=K(b,a,true), direct=K(b,a,false);
 if(bi(row))cuts.push(b+a);
 else {if(!direct.every(e=>R[a].includes(e)))throw Error("bad direct absorption");abs.push(b+a);}
 const A=R[a].filter(e=>!e.includes(b)),B=R[b].filter(e=>!e.includes(a)),J=isec(A,B);
 if(!bi(A)&&!bi(B)&&!H.some(h=>J.every(e=>e.includes(h))))cand.push(a+b);
}
if(cuts.join(",")!=="21,31,41,51,61,32,42,62,43,53,54,64,65")throw Error("wrong directed nulls");
if(abs.join(",")!=="52,63")throw Error("wrong absorption directions");
if(cand.join(",")!=="12,13,24,25,34,36,56")throw Error("wrong robust candidates");
const tt=H.flatMap((a,i)=>H.slice(i+1).flatMap((b,j)=>H.slice(i+j+2).map(c=>a+b+c)));
const m=M.reduce((x,t)=>x+2**tt.indexOf(t),0);
if(m!==90043||isec(R[5],R[6]).join(",")!=="14,23")throw Error("bad mask or link");
return {m,cuts,abs,cand,absRows:abs.map(([b,a])=>[b+a,K(b,a,false)])};

})();
console.log(JSON.stringify(result));
