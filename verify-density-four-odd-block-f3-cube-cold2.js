// Independent Cold2 exact full three-state traversal, not subset-translation DP.
// All arithmetic is on F3^3 or integer twelfths of a circle.
"use strict";
function xyz(n){return [Math.trunc(n/9),Math.trunc(n/3)%3,n%3]}
function ix(x){return 9*x[0]+3*x[1]+x[2]}
function add(a,b){const x=xyz(a),y=xyz(b);return ix(x.map((v,i)=>(v+y[i])%3))}
function neg(n){return ix(xyz(n).map(v=>(3-v)%3))}
function dot(a,b){const x=xyz(a),y=xyz(b);return x.reduce((s,v,i)=>s+v*y[i],0)%3}
function assert(x,msg){if(!x)throw Error(msg)}
// One representative from each pair {v,-v}, obtained by index pairing.
const axes=[];
for(let v=1;v<27;v++)if(v<neg(v))axes.push(v);
assert(axes.length===13,"13 projective lines");
const plus=Array.from({length:27},(_,a)=>Array.from({length:27},(_,b)=>add(a,b)));
const sums=new Uint32Array(8192);
let leaves=0;
function walk(d,m,s){
 if(d===13){sums[m]|=1<<s;leaves++;return;}
 // Three states per axis: absent, included but summand zero, included with v.
 walk(d+1,m,s);
 walk(d+1,m|(1<<d),s);
 walk(d+1,m|(1<<d),plus[s][axes[d]]);
}
walk(0,0,0);
assert(leaves===3**13,"complete 3-state leaf count");
const pc=n=>{let c=0;while(n){n&=n-1;c++}return c};
const full=(1<<27)-1, counts=Array.from({length:14},()=>[0,0]);
for(let m=0;m<8192;m++){
 const n=pc(m),good=sums[m]===full;
 counts[n][good?0:1]++;
 assert(n<8||good,"nonfull eight-or-more line subset: "+m);
}
assert(JSON.stringify(counts)===JSON.stringify([[0,1],[0,13],[0,78],[0,286],[0,715],[0,1287],[936,780],[1638,78],[1287,0],[715,0],[286,0],[78,0],[13,0],[1,0]]),"distribution mismatch");
console.log("subset masks 8192; ternary traversal leaves",leaves,"full/nonfull",JSON.stringify(counts));
// Auxiliary check: in F3^3 a four-line hyperplane cover is exactly a pencil.
// Use cross-product-free test: there is a nonzero common annihilator iff span<=2.
// (Symbolic counting proof in report handles arbitrary rank.)
const hyp=axes.map(a=>{let m=0;for(let b=0;b<27;b++)if(dot(a,b)===0)m|=1<<b;return m});
let four=0,covers=0,pencils=0;
for(let m=0;m<8192;m++)if(pc(m)===4){
 let un=0,inter=full;
 for(let i=0;i<13;i++)if(m>>i&1){un|=hyp[i];inter&=hyp[i]}
 const cover=un===full,pencil=inter!==1;
 assert(cover===pencil,"pencil discrepancy "+m);four++;covers+=cover;pencils+=pencil
}
assert(four===715&&covers===13&&pencils===13,"pencil stats");
console.log("four-line sets",four,"covers",covers,"pencils",pencils);
// Product p,z coordinates of the fixed skew M2 torus. p measured in twelfths.
// z=0 safe interval [2,10]; z=1/2 physical x=p-2, so Q=[2,6], V={10}.
const roots=[];
for(let k=0;k<6;k++){
 let n=0;
 for(let b=0;b<2;b++)for(let z=0;z<2;z++){
  const p=k+6*b,x=((p-2*z)%12+12)%12;
  if(z===0?(x>=2&&x<=10):((x>=2&&x<=6)||x===10))n++;
 }
 roots.push(n);
}
assert(roots.join(",")==="3,2,3,2,3,2","root counts");
let tests=0;
for(let A=0;A<16;A++)if(pc(A)===3)for(let B=0;B<16;B++)if(pc(B)===2){
 let S=0;
 for(let a=0;a<4;a++)if(A>>a&1)for(let b=0;b<4;b++)if(B>>b&1)S|=1<<(a^b);
 assert(S===15,"3+2 subsets fail");tests++;
}
assert(tests===24,"3+2 test count");
console.log("six horizontal target safe-root counts",roots,"2-torsion subset tests",tests,"PASS");
