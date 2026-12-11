// Exact all-pairs replay for the pinned coarse odd-cycle 12-trigger.
"use strict";
const add=(a,b)=>a.map((x,i)=>x+b[i]), neg=a=>a.map(x=>-x);
const mul=([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d];
const U=[[1,0],[0,1],[-1,1],[-1,0],[0,-1],[1,-1]];
const c=[[0,0],[1,0],[2,0],[2,1],[1,2],[0,3],[-1,3],[-1,2],[-1,1]];
const V=c.map(a=>mul([1,1],a)), y=[[0,0],...U], P=V.flatMap(a=>y.map(b=>[...a,...b]));
const assert=(x,m)=>{if(!x)throw Error(m)};
function unit(i,j){
const [x,y,p,q]=add(P[i],neg(P[j]));
const A=12*x+6*y+10*p+5*q,B=-q,C=6*y+5*q,D=2*p+q;
return A*B+C*D===0&&A*A+33*B*B+3*C*C+11*D*D===144;
}
const E=[],T=[];
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(unit(i,j)){
E.push([j,i]);for(let k=0;k<j;k++)if(unit(i,k)&&unit(j,k))T.push([k,j,i]);
}
const q=([a,b])=>a*a+a*b+b*b, res=([a,b])=>((a+2*b)%3+3)%3;
const cycle=(i,j)=>[1,8].includes((i-j+9)%9);
assert(P.length===63&&new Set(P.map(v=>v.join())).size===63,"unique exact vertices");
assert(E.length===126&&T.length===54,"induced edge / triangle census");
for(let i=0;i<9;i++)for(let j=0;j<i;j++){
  assert((q(add(c[i],neg(c[j])))===1)===cycle(i,j),"induced coarse 9-cycle");
  const X=E.filter(([a,b])=>Math.floor(a/7)===j&&Math.floor(b/7)===i);
  assert(X.length===(cycle(i,j)?2:0),"exact shifted inter-column edges");
  if(X.length){
    for(const [a,b] of X)assert(res(y[a%7])===res(y[b%7]),"matching spoke residues");
    assert(new Set(X.map(([a])=>res(y[a%7]))).size===2,"opposite-sign spokes");
  }
}
console.log("PASS: 63 distinct sites, 126 actual edges, 54 actual triangles; exact coarse-odd-cycle cross edges.");
