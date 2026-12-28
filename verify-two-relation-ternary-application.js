"use strict";
// Exact standalone corroboration for the arbitrary torsion-free relation-rank-two three-color theorem.
// No solver, floating approximation, or external package.
function assert(x,s){if(!x)throw Error(s);}
function gcd(a,b){a=Math.abs(a);b=Math.abs(b);while(b)[a,b]=[b,a%b];return a;}
function obstruction(a,b,m){
  // Need a,b independent and primitive. If primitive, find a shorter nonzero lattice vector.
  let g=0,I=-1,J=-1;
  for(let i=0;i<a.length;i++)for(let j=0;j<i;j++){
    let d=a[i]*b[j]-a[j]*b[i];g=gcd(g,d);
    if(d!==0){I=i;J=j;}
  }
  if(g!==1)return {primitive:false};
  assert(I>=0,"primitive rank");
  let d=Math.abs(a[I]*b[J]-a[J]*b[I]),r=m-1;
  // For a shorter vector c=x*a+y*b, |c_I|+|c_J|<=r.
  // Cramer's rule bounds the absolute coefficients below.
  let X=Math.floor(r*Math.max(Math.abs(b[I]),Math.abs(b[J]))/d);
  let Y=Math.floor(r*Math.max(Math.abs(a[I]),Math.abs(a[J]))/d);
  for(let x=-X;x<=X;x++)for(let y=-Y;y<=Y;y++)if(x||y){
    let length=a.reduce((s,v,i)=>s+Math.abs(x*v+y*b[i]),0);
    if(length<m){assert(length>0,"independence");return {primitive:true,shorter:true};}
  }
  return {primitive:true,shorter:false};
}
const patterns={
  4:[[3,1],[2,1,1],[1,1,1,1]],
  5:[[4,1],[3,2],[3,1,1],[2,2,1],[2,1,1,1],[1,1,1,1,1]]
};
const outs=[[],[1],[2],[1,1]];
let records=[];
for(let m of [4,5])for(let a0 of patterns[m]){
  let raw=0,primitive=0,shorter=0;
  for(let out of outs){
    let n=a0.length,a=a0.concat(out.map(()=>0)),B=out.reduce((s,x)=>s+x,0);
    let b0=Array(n).fill(0);
    function scan(i){
      if(i<n){
        let lo=m===5?0:-6, hi=m===5?4*a0[i]-1:6;
        if(m===4&&i===0){lo=0;hi=a0[0]-1;}
        for(let z=lo;z<=hi;z++){b0[i]=z;scan(i+1);}return;
      }
      let b=b0.concat(out),M=b.reduce((s,x)=>s+x,0);
      if(m===4){
        // a.t=2 on [0,1]^supp(a), width of 3 b.x is W+B.
        // Center of interval = 3M/2. Failure iff M odd and width<3.
        let W6;
        if(n===2)W6=2*Math.abs(3*b0[1]-b0[0]);
        else if(a0[0]===2)W6=3*(Math.abs(2*b0[1]-b0[0])+Math.abs(2*b0[2]-b0[0]));
        else{
          // all a_i=1: permute inside entries and normalize minimum to zero.
          if(b0.some(x=>x<0)||b0.some((x,i)=>i&&x<b0[i-1]))return;
          W6=6*(b0[3]+b0[2]-b0[1]);
        }
        if(!(M&1)||W6+6*B>=18)return;
      }else{
        // a.t=1: simplex. Ratios scaled by 12 (LCM of 1..4).
        let vals=b0.map((x,i)=>12*x/a0[i]);assert(vals.every(Number.isInteger),"exact ratio");
        let L=Math.min(...vals),H=Math.max(...vals);
        // L<1 normalization, width<3 necessary.
        if(L>=12||H-L+12*B>=36)return;
        let low=12*M+L,high=12*M+H+12*B;
        if(36*Math.ceil(low/36)<=high)return;
      }
      raw++;
      let R=obstruction(a,b,m);
      if(R.primitive){
        primitive++;
        assert(R.shorter, "survivor "+JSON.stringify({a,b,m}));
        shorter++;
      }
    }
    scan(0);
  }
  records.push([m,a0.join(","),raw,primitive,shorter]);
}
const expected=[
  [4,"3,1",17,11,11],[4,"2,1,1",13,13,13],[4,"1,1,1,1",3,3,3],
  [5,"4,1",11,5,5],[5,"3,2",19,7,7],[5,"3,1,1",11,7,7],
  [5,"2,2,1",19,17,17],[5,"2,1,1,1",15,15,15],[5,"1,1,1,1,1",11,11,11]
];
assert(JSON.stringify(records)===JSON.stringify(expected),"exact counts");
for(let r of records)console.log(r.join(" "));
console.log("PASS: no primitive rank-two shortest-four or shortest-five menu misses the ternary band");
