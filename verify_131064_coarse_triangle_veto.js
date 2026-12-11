// Exact algebraic geometry replay for the marked 21-site coarse-triangle obstruction.
"use strict";
const assert=(x,m)=>{if(!x)throw Error(m)};
const add=(a,b)=>a.map((x,i)=>x+b[i]);
const neg=a=>a.map(x=>-x);
const mult=([a,b],[c,d])=>[a*c-b*d,a*d+b*c+b*d];
const zero=[0,0], L=[[1,0]];
while(L.length<6)L.push(mult([0,1],L.at(-1)));
const w=[L[0],L[2],L[4]], P=[], lookup=new Map();
function put(x,y=zero){
 const a=[...x,...y], k=a.join();
 if(!lookup.has(k)){lookup.set(k,P.length);P.push(a);}
 return lookup.get(k);
}
const base=w.map(x=>put(x)), sp=w.map(x=>put(x,neg(x))), layers=[];
for(let i=0;i<3;i++){
 const x=w[i],j=(i+1)%3,k=(i+2)%3;
 const wing_j=put(w[j],neg(add(x,w[j]))),wing_k=put(w[k],neg(add(x,w[k])));
 const roof=put(x,add(neg(x),neg(x)));
 const flank0=put(x,mult(add(L[1],neg(L[0])),x));
 const flank1=put(x,mult(add(L[2],neg(L[0])),x));
 const rotor=put(w[k],add(w[j],neg(w[k])));
 layers.push({i,j,k,wing_j,wing_k,roof,flank0,flank1,rotor});
}
function edge(i,j){
 const [x,y,p,q]=add(P[i],neg(P[j]));
 const A=12*x+6*y+10*p+5*q,B=-q,C=6*y+5*q,D=2*p+q;
 return A*B+C*D===0&&A*A+33*B*B+3*C*C+11*D*D===144;
}
const tri=(i,j,k)=>edge(i,j)&&edge(i,k)&&edge(j,k);
assert(tri(...sp),"central triangle");
for(let i=0;i<3;i++)assert(edge(base[i],sp[i]),"central spoke");
for(const {i,j,k,wing_j,wing_k,roof,flank0,flank1,rotor} of layers){
 for(const t of [[base[j],sp[j],wing_j],[base[k],sp[k],wing_k],[roof,wing_j,wing_k],
  [sp[i],base[i],flank0],[sp[i],roof,flank1],[sp[i],flank0,flank1],
  [base[j],flank1,rotor],[sp[k],wing_k,rotor]])assert(tri(...t),"named unit triangle");
}
const E=[],T=[];
for(let i=0;i<P.length;i++)for(let j=0;j<i;j++)if(edge(i,j)){
 E.push([j,i]);for(let k=0;k<j;k++)if(edge(k,j)&&edge(k,i))T.push([k,j,i]);
}
assert(P.length===21&&E.length===57&&T.length===25,"complete induced census");
console.log("PASS: 21 distinct sites, 57 true edges, 25 unit equilateral triangles.");
