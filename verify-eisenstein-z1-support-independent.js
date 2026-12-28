"use strict";
// Independent F4 arithmetic using bits for coefficients in F2[ω]/(ω²+ω+1).
function mul(a,b){let y=0;for(let i=0;i<2;i++)if((b>>i)&1)y^=a<<i;if(y&4)y^=7;return y}
const trace=a=>a^mul(a,a);
const sc=(v,c)=>[mul(v[0],c),mul(v[1],c)],vadd=(a,b)=>[a[0]^b[0],a[1]^b[1]],id=v=>v[0]+4*v[1],tr=v=>trace(v[0])+2*trace(v[1]);
const lines=[[0,1],[1,0],[1,1],[1,2],[1,3]];
const assert=(v,m)=>{if(!v)throw Error(m)};
assert([0,1,2,3].map(trace).join()==="0,0,1,1","trace");
let groups={},minGood=Infinity,all=0,records=[];
function rec(idx,start,cs){if(idx<4){for(let i=start;i<5;i++)if(cs.filter(x=>x===i).length<2)rec(idx+1,i,cs.concat(i));return}
 const mult=Array.from({length:5},(_,i)=>cs.filter(x=>x===i).length).filter(x=>x).sort((a,b)=>b-a).join("+");
 let ns=new Array(16).fill(0),goods=new Array(16).fill(0);
 for(let a=1;a<=3;a++)for(let b=1;b<=3;b++)for(let c=1;c<=3;c++)for(let d=1;d<=3;d++){
  let vals=[a,b,c,d].map((k,i)=>sc(lines[cs[i]],k)),t=vals.reduce(vadd,[0,0]),trs=new Set(vals.map(tr).filter(x=>x));
  ns[id(t)]++;if(trs.size>=2)goods[id(t)]++;
 }
 for(let t=0;t<16;t++){assert(goods[t]>0,"no repair "+cs+" target "+t);minGood=Math.min(minGood,goods[t]);all++}
 if(mult==="1+1+1+1"){
  let omitted=lines.findIndex((_,i)=>!cs.includes(i));
  let omittedNonzero=[1,2,3].map(c=>id(sc(lines[omitted],c)));
  assert(ns[0]===3&&goods[0]>=2,"zero Fourier");
  for(let t=1;t<16;t++)assert(ns[t]===(omittedNonzero.includes(t)?6:5)&&goods[t]>=ns[t]-3,"Fourier/bad bound");
 }
 groups[mult]=(groups[mult]||0)+1;
 records.push({cs,mult,mn:Math.min(...goods),mx:Math.max(...goods)})
}
rec(0,0,[]);console.log(JSON.stringify({groups,all,minGood,byPattern:Object.fromEntries(Object.keys(groups).map(g=>[g,[Math.min(...records.filter(x=>x.mult===g).map(x=>x.mn)),Math.max(...records.filter(x=>x.mult===g).map(x=>x.mx))]]))}));

// Independent exhaustive ratio-lock classification for all residue configurations with n<=4 basis and two extras.
const dv=(a,b)=>{assert(b!==0,"divide zero");return mul(a,mul(b,b))};
function scale(v,a){return v.map(x=>mul(x,a))}
function sum(v,w){return v.map((x,i)=>x^w[i])}
function normV(v){let a=v.find(x=>x);return a?scale(v,mul(a,a)).join(""):v.join("")}
function dot(v,w){return v.reduce((z,x,i)=>z^mul(x,w[i]),0)}
function vecs(n){let arr=[];for(let m=1;m<4**n;m++){let v=Array.from({length:n},(_,i)=>(m>>(2*i))&3);if(v.find(x=>x)===1)arr.push(v)}return arr}
function span2(a,b){let set=new Set();for(let x=0;x<4;x++)for(let y=0;y<4;y++)if(x||y)set.add(normV(sum(scale(a,x),scale(b,y))));return set}
function vals(n){let ar=[[]];for(let i=0;i<n;i++)ar=ar.flatMap(v=>[1,2,3].map(x=>v.concat(x)));return ar}
let ratioRecords=[];
for(let n=1;n<=4;n++){
 let basis=Array.from({length:n},(_,i)=>Array.from({length:n},(_,j)=>i===j?1:0)),V=vecs(n),lam=vals(n),cases=0,pairs=0,locked=0,nearCases=0;
 for(let i=0;i<V.length;i++)for(let j=i;j<V.length;j++){
  let all=basis.concat([V[i],V[j]]),keys=all.map(normV),valid=lam.map(x=>all.map(v=>dot(x,v))).filter(x=>x.every(Boolean));assert(valid.length,"no nonvanishing");
  cases++;let planes=new Set();
  for(let a=0;a<all.length;a++)for(let b=a+1;b<all.length;b++)if(keys[a]!==keys[b]){
   pairs++;let pl=span2(all[a],all[b]),ks=[...new Set(keys.filter(x=>pl.has(x)))].sort(),expected=ks.length===4;
   assert(ks.length<=4,"more than4 lines impossible in rank2 redundancy2");
   let rr=new Set(valid.map(x=>dv(x[a],x[b])));assert((rr.size===1)===expected,"ratio-lock mismatch");
   if(expected){locked++;planes.add(ks.join("/"));}
  }
  assert(planes.size<=1,"nonunique near blocker");
  if(planes.size)nearCases++;
 }
 ratioRecords.push({n,cases,pairs,locked,nearCases});
}
console.log(JSON.stringify(ratioRecords));
// Third-valued target roots and strict forbidden interval count (integer comparisons).
for(let h=1;h<=100;h++)for(let a=0;a<3;a++){
 let bad=0;for(let j=0;j<h;j++){let x=a+3*j;if(x>h&&x<2*h)bad++;}
 assert(2*bad<h||(h===2&&a===0&&bad===1),"root probability");
}
console.log("third target strict forbidden count PASS h<=100");
