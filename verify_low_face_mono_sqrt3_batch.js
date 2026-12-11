#!/usr/bin/env node
"use strict";

const ROWS=[[241500,"125 126 134 136 146 156 234 235 245 256 345 346","21 31 32 41 42 43 51 52 53 54 61 62 63 64 65",""],[98285,"123 125 126 135 136 145 146 156 234 235 236 245 246 345","21 31 32 42 43 51 52 53 54 61 62 63 64","41 65"],[229101,"123 125 126 135 136 145 156 234 235 236 245 246 345 346","21 31 32 42 43 51 52 53 54 61 62 63 64","41 65"],[131064,"126 134 135 136 145 146 156 234 235 236 245 246 256 345","31 32 41 42 43 51 52 53 54 61 62 63 64 65","21"]];
const H="123456".split("");
const combos=(xs)=>xs.flatMap((a,i)=>xs.slice(i+1).map(b=>a+b));
const pair=(a,b)=>[a,b].sort().join("");
const B=[...Array(64)].map((_,i)=>i);
const bi=E=>B.some(k=>E.every(([a,b])=>(((k>>(Number(a)-1))^(k>>(Number(b)-1)))&1)===1));
const isec=(a,b)=>a.filter(t=>b.includes(t));
const tt=H.flatMap((a,i)=>H.slice(i+1).flatMap((b,j)=>H.slice(i+j+2).map(c=>a+b+c)));
const req=(ok,fail)=>{if(!ok)throw Error(fail);};
for(const [m,ms,n,d] of ROWS){
 const M=ms.split(" ");
 const R=Object.fromEntries(H.map(a=>[a,M.filter(t=>t.includes(a)).map(t=>t.replace(a,""))]));
 const cod=(x,y)=>R[x].filter(e=>e.includes(y)).map(e=>e.replace(y,""));
 const U=Object.fromEntries(H.map(a=>[a,H.filter(b=>a===b||!bi(isec(R[a],R[b])))]));
 const K=(b,a,order)=>R[b].filter(([x,y])=>{
  const P=isec(U[x],cod(b,y)).filter(p=>!order||p>=x),Q=isec(U[y],cod(b,x)).filter(q=>!order||q>=y);
  return P.some(p=>Q.some(q=>R[a].includes(pair(p,q))));
 });
 const cuts=[],abs=[],cand=[],links={};
 for(const [a,b] of combos(H)){
  const row=K(b,a,true), direct=K(b,a,false);
  if(bi(row))cuts.push(b+a);
  else {req(direct.every(e=>R[a].includes(e)),"bad direct absorption");abs.push(b+a);}
  const A=R[a].filter(e=>!e.includes(b)),B=R[b].filter(e=>!e.includes(a)),J=isec(A,B).sort();
  links[a+b]=J.join(" ");
  if(!bi(A)&&!bi(B)&&!H.some(h=>J.every(e=>e.includes(h))))cand.push(a+b);
 }
 req(M.reduce((s,t)=>s+2**tt.indexOf(t),0)===m,"wrong literal mask");
 req(cuts.sort().join(" ")===n && abs.sort().join(" ")===d,"bad normalization row");
 if(m===241500){
  const groups=["16","25","34"];
  req(M.every(t=>groups.filter(g=>[...g].every(h=>t.includes(h))).length===1),"macro faces");
  req(cand.every(e=>!groups.includes(e)),"intra-macro candidate");
  for(const [a,b] of cand){
   const X=groups.find(x=>x.includes(a)),Y=groups.find(x=>x.includes(b)),Z=groups.find(x=>x!==X&&x!==Y);
   req(links[a+b]===[Z,pair(X.replace(a,""),Y.replace(b,""))].sort().join(" "),"macro matching");
  }
 }else if(m===98285||m===229101){
  req(cand.filter(e=>e.includes("4")).join(" ")==="14 46","not compulsory 46");
  req(links["46"]==="15 23","bad 46 matching");
 }else if(m===131064){
  req(cand.join(" ")==="12 13 14 15 23 24 25 36 46 56","bad K33+edge");
  for(const a of "12")for(const b of "345"){
   req(links[a+b]===["".concat((a==="1"?"2":"1"),"6"),"345".replace(b,"")].sort().join(" "),"bad forced-edge links");
  }
 }
 console.log(m,"verified",cuts.length,"directed null rows,",abs.length,"no-exterior absorptions,",cand.length,"candidate support edges.");
}
