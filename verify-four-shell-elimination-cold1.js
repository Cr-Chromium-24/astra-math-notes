"use strict";
// Independent coordinate regression. Node.js, no dependencies.
// Enumerates projective vectors by first nonzero coordinate, constructs
// projective spans directly, and checks fully oriented dependency spaces.
// The separate proof, not this finite program, handles arbitrary rational rows.
const chk=(b,m)=>{if(!b)throw Error(m)}, m=x=>(x%3+3)%3;
const key=x=>x.join(""),mod=x=>x.map(m), vs=str=>Array.from(str,Number);
const ip=(x,y)=>m(x.reduce((a,b,j)=>a+b*y[j],0));
const normalize=x=>{let a=x.find(t=>t);return a?mod(x.map(t=>a*t)):x};
const tuples=(n)=>n===0?[[]]:tuples(n-1).flatMap(y=>[0,1,2].map(c=>[c,...y]));
const signs=n=>n===0?[[]]:signs(n-1).flatMap(y=>[1,2].map(c=>[c,...y]));
const proj=n=>tuples(n).filter(x=>x.find(t=>t)===1);
const sort=A=>A.map(key).sort().join(",");
const same=(A,B)=>sort(A)===sort(B);
const from=L=>L.map(vs);
function span(P,x,y){return P.filter(v=>tuples(2).some(([a,b])=>v.every((t,j)=>m(a*x[j]+b*y[j])===t)))}
function meet(A,B){return A.filter(x=>B.some(y=>key(x)===key(y)))}
function blocks(n,Z,R,tests){
  const d=Z[0].length,P=proj(d),ann=(h,z)=>!ip(h,z);
  const actual=signs(n).find(S=>R.every(r=>Array.from({length:d},(_,j)=>m(r.reduce((a,c,i)=>a+c*S[i]*Z[i][j],0))).every(c=>c===0)));
  chk(actual,"oriented parity checks");
  chk(new Set(tuples(R.length).map(w=>key(Z.map((_,i)=>ip(w,R.map(r=>r[i])))))).size===3**(n-d),"independence of the given relations");
  chk(new Set(tuples(d).map(h=>key(Z.map(z=>ip(z,h))))).size===3**d,"rank of points");
  let zeros=h=>Z.map((z,i)=>ann(h,z)?i:null).filter(i=>i!==null);
  const near=Z.map((_,i)=>P.filter(h=>zeros(h).length===1&&zeros(h)[0]===i));
  const L=near.map(N=>P.filter(z=>N.every(h=>ann(h,z))));
  chk(near.every(k=>k.length===(d===3?1:2)),"number of near choices");
  chk(L.every(l=>l.length===4),"lines");
  let out=[];
  for(let [H,i,j,I] of tests){
    let h=vs(H);
    chk(zeros(h).join(",")===[i,j].join(","),"pair");
    chk(same(L[i].filter(z=>ann(h,z)),[Z[i]])&&same(L[j].filter(z=>ann(h,z)),[Z[j]]),"pair section");
    chk(same(meet(L[i],L[j]),I?[vs(I)]:[]),"common support point");
    out.push(H+":"+i+j+"@"+(I||"none"));
  }
  if(n===6){let h=vs("100");chk(zeros(h).join(",")==="3,4,5"&&tests.every(T=>ip(h,vs(T[3]))),"triple forced disjoint");}
  return {n,near:near.map(v=>v.length),out};
}
const b6=blocks(6,from(["120","101","100","011","010","001"]),from(["000111","011001","102010"]),[["110",0,5,"111"],["102",1,4,"122"],["012",2,3,"121"]]);
const b7=blocks(7,from(["1212","1100","1000","0100","0011","0010","0001"]),from(["0000111","0111000","1012012"]),[["1010",3,6,null]]);
let pc2=0;
{
 const V=proj(3),P=V.filter(v=>!v[2]),O=V.filter(v=>v[2]);
 for(let i=0;i<O.length;i++)for(let j=i+1;j<O.length;j++){
  const a=O[i],b=O[j],c=m(-a[2]*b[2]),y=normalize(mod(a.map((t,k)=>t+c*b[k])));
  const Z=P.concat([a,b]),N=V.filter(h=>Z.every(z=>Boolean(ip(h,z))===(key(z)!==key(y))));
  chk(same(V.filter(z=>N.every(h=>!ip(h,z))),[y]),"two-outsider pivot");pc2++;
 }
}
let pc3=0;
{
 const V=proj(4),P=V.filter(v=>!v[2]&&!v[3]),Q=V.filter(v=>!v[0]&&!v[1]);
 for(let u of Q){
  let O=Q.filter(o=>key(o)!==key(u)),Z=P.concat(O);
  for(let o of O){
   let suites=[];
   for(let y of P){
    let L=span(V,y,u),M=span(V,y,o);
    for(let [dead,geom] of [[[y],L],[[y,o],M]]){
      let N=V.filter(h=>same(Z.filter(z=>!ip(h,z)),dead));
      chk(N.length===2&&same(V.filter(v=>N.every(h=>!ip(h,v))),geom),"annihilator from sign choices");
      if(dead.length===2)chk(N.every(h=>same(L.filter(v=>!ip(h,v)),[y])),"matched live");
    }
    suites.push(new Set([...L,...M].map(key)));pc3++;
   }
   chk(same(V.filter(v=>suites.every(s=>s.has(key(v)))),[u,o]),"hub localization");
  }
 }
}
const eight=from(["1000","0100","1100","1200","0010","0001","0011","0012"]);
let ker=tuples(8).filter(c=>[0,1,2,3].every(j=>ip(c,eight.map(p=>p[j]))===0)),known=signs(8);
for(let c of ker) chk(known.some(v=>ip(v,c)===0),"every zero projected syndrome has live sign assignment");
console.log(JSON.stringify({b6,b7,pc2,pc3,kernelCases:ker.length,signChoices:known.length}));
