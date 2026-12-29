// Exact replay for six unoriented unit directions WITHOUT an equilateral triple.
// The mathematical proof supplies: actual rational rank3, shortest relation length5..8,
// exact pair width bounds, strict polygon necessary condition, the one geometric
// tight-pair exception, and the third-row quotient search/Gram determinant test.
// Optional CLI: node thisfile.js LENGTH START END (half-open index range in strict pairs).
// No external packages, floating geometry, solver or randomness.
// Integer operations use Number within exact range except Gram rank/consistency,
// where BigInt is used. All fractional margin data are exact numerator/denominator.
// The ceiling/floor of small integer ratios is safe and third-row cap is explicitly verified.
"use strict";

function GCD(a,b){a=Math.abs(a);b=Math.abs(b);while(b){let x=a%b;a=b;b=x}return a}
function norm(a){let s=0;for(let x of a)s+=Math.abs(x);return s}
function sum(a){return a.reduce((s,x)=>s+x,0)}
function minorgcd(a,b){let g=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)g=GCD(g,a[i]*b[j]-a[j]*b[i]);return g}
function geomRows(a,b){function ok(v){let s=norm(v);return !s||2*Math.max(...v.map(Math.abs))<s}if(!ok(a)||!ok(b))return false;for(let j=0;j<6;j++)if(a[j]||b[j]){let w=a.map((x,i)=>a[j]*b[i]-b[j]*x);if(!ok(w))return false}return true}
function partitions(L){let out=[];function rec(p,tot,cap){if(tot===0){if(p.reduce(GCD)===1)out.push(p.concat(Array(6-p.length).fill(0)));return}if(p.length===6)return;for(let x=Math.min(tot,cap);x>=1;x--)rec(p.concat(x),tot-x,x)}rec([],L,Math.floor((L-1)/2));return out}
function boundsT(a,b,K){let I=a.map((v,i)=>i).filter(i=>a[i]);I.sort((i,j)=>b[i]*a[j]-b[j]*a[i]);let B=b.reduce((s,x,i)=>s+(a[i]?0:x),0);function val(J){let k=K,v=0;for(let i of J){if(k<=0)break;let q=Math.min(k,a[i]);v+=6*b[i]*q/a[i];k-=q}return v}return [val(I),val(I.reverse())+6*B]}
function exactMargin(a,b,K){let L=sum(a),M=sum(b),num=0,den=1,target=null;let [lo,hi]=boundsT(a,b,K);
 for(let t=3*Math.ceil((6*M+lo)/18)-M;6*t<=hi;t+=3){let n=K,d=L;function lower(n1,d1){if(d1>0&&n1*d<n*d1){n=n1;d=d1}}
  for(let j=0;j<6;j++)if(a[j]){let P=a.map((x,i)=>a[j]*b[i]-b[j]*x),w=norm(P),l=b[j]*K+P.reduce((s,x)=>s+Math.min(0,x),0),h=b[j]*K+P.reduce((s,x)=>s+Math.max(0,x),0);if(!w)throw Error("dependent rows");lower(a[j]*t-l,w);lower(h-a[j]*t,w)}
  if(n*den>num*d){num=n;den=d;target=t}
 }
 let g=GCD(num,den);return {num:num/g,den:den/g,target}
}
function pairs(L){
 let cnt={patterns:0,raw:0,norm:0,primitive:0,geom:0,min:0,strict:0,boundary:0},out=[],bd=[],K=3*Math.floor(L/2)-L; // fixed a alpha=floor(L/2)
 if(K<=0||K>L/2)throw Error("invalid slice");
 for(let a of partitions(L)){
  cnt.patterns++;let b=Array(6).fill(0);
  function rec(i,B){
   if(i===6){
    cnt.raw++;
    let Lnum=Infinity,Lden=1;
    for(let j=0;j<6;j++)if(a[j]&&b[j]*Lden<Lnum*a[j]){Lnum=b[j];Lden=a[j]}
    if(Lnum>=Lden)return;
    let [lo,hi]=boundsT(a,b,K),W=hi-lo;
    // symmetric flatness for even L, general planar for odd. W/6 is t-coordinate width;
    // alpha width is W/18. General cap=18+12sqrt3≈38.784, integer W<=38.
    if(L%2?W>38:W>=36)return;
    cnt.norm++;if(minorgcd(a,b)!==1)return;cnt.primitive++;
    if(!geomRows(a,b))return;cnt.geom++;
    for(let x=-4;x<=4;x++)for(let y=-4;y<=4;y++)if((x||y)&&norm(a.map((v,i)=>x*v+y*b[i]))<L)return;
    cnt.min++;
    let margin=exactMargin(a,b,K);
    if(margin.num<=0){cnt.boundary++;bd.push({a,b:[...b]});return}
    cnt.strict++;out.push({a,b:[...b],K,margin});return
   }
   let m=a[i]?8*a[i]-1:6-B;if(i>0&&a[i]===a[i-1])m=Math.min(m,b[i-1]);for(let x=0;x<=m;x++){b[i]=x;rec(i+1,B+(a[i]?0:x))}
  }rec(0,0)
 }
 return {cnt,out,bd}
}


function mod(a,p){return(a%p+p)%p}
function det3(a,b,c){return a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])}
function primitive(A){let g=0;for(let i=0;i<6;i++)for(let j=i+1;j<6;j++)for(let k=j+1;k<6;k++){g=GCD(g,det3([A[0][i],A[0][j],A[0][k]],[A[1][i],A[1][j],A[1][k]],[A[2][i],A[2][j],A[2][k]]));if(g===1)return true}return false}
function poly(n,d){let x=Math.abs(n[0]),y=Math.abs(n[1]),z=Math.abs(n[2]),s=x+y+z,m=Math.max(x,y,z);return s>d&&2*m-s<d}
function phase(A){
 let cols=A[0].map((_,i)=>A.map(r=>r[i])),normals=[];for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let u=cols[i],v=cols[j],w=[u[1]*v[2]-u[2]*v[1],u[2]*v[0]-u[0]*v[2],u[0]*v[1]-u[1]*v[0]];if(!w.some(Boolean))continue;let lo=0,hi=0;for(let c of cols){let d=w[0]*c[0]+w[1]*c[1]+w[2]*c[2];lo+=d+Math.min(0,d);hi+=d+Math.max(0,d)}normals.push([w,lo,hi])}
 let lo=A.map(r=>r.reduce((s,x)=>s+x+Math.min(0,x),0)),hi=A.map(r=>r.reduce((s,x)=>s+x+Math.max(0,x),0));
 // a has positive sum5: a alpha=2 by reflection.
 for(let x=3*Math.ceil(lo[0]/3);x<=hi[0];x+=3)for(let y=3*Math.ceil(lo[1]/3);y<=hi[1];y+=3)for(let z=3*Math.ceil(lo[2]/3);z<=hi[2];z+=3){let ok=true;for(let [w,l,h] of normals){let d=w[0]*x+w[1]*y+w[2]*z;if(d<l||d>h){ok=false;break}}if(ok)return [x,y,z]}
 return false;
}
function geomNecessary(N,den){
 // exact big integer rank/consistency after modular determinant prefilter.
 let A=N.map(n=>[2n*BigInt(n[0])*BigInt(n[1]),2n*BigInt(n[0])*BigInt(n[2]),2n*BigInt(n[1])*BigInt(n[2]),BigInt(den)**2n-n.reduce((s,x)=>s+BigInt(x)**2n,0n)]);
 function D(i,j,k){return det3([A[0][i],A[0][j],A[0][k]],[A[1][i],A[1][j],A[1][k]],[A[2][i],A[2][j],A[2][k]])}
 if(D(0,1,2)!==0n)return false;
 let rank=0;for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)for(let l=k+1;l<3;l++)if(A[i][k]*A[j][l]!==A[j][k]*A[i][l])rank=2;
 if(rank===2){if(D(0,1,3)||D(0,2,3)||D(1,2,3))return false}
 else{
  if(A.some(r=>r.slice(0,3).some(Boolean)))rank=1;
  if(!rank)return A.every(r=>r[3]===0n);
  for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)for(let k=0;k<3;k++)if(A[i][k]*A[j][3]!==A[j][k]*A[i][3])return false;
 }
 return true;
}
function runPair(o){
 let a=o.a,b=o.b,{num,den}=o.margin;if(num<=0)throw Error("noninterior input");
 let cnt={raw:0,poly:0,mod:0,exact:0,unique:0,primitive:0,bad:0},bad=[],seen=new Set(),pi=-1,pj=-1,pd=0;
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){let d=a[i]*b[j]-a[j]*b[i];if(Math.abs(d)>Math.abs(pd)){pi=i;pj=j;pd=d}}
 let f0=[0,1,2,3,4,5].filter(k=>k!==pi&&k!==pj),QP0=f0.map(k=>a[pj]*b[k]-b[pj]*a[k]),QQ0=f0.map(k=>b[pi]*a[k]-a[pi]*b[k]),Qcap=Math.ceil(Math.abs(pd)*3*den/(2*num)),Qbase=2*Qcap+1,seenQ=new Set();if(Qbase**4>Number.MAX_SAFE_INTEGER)throw Error('quotient pack too large');
 function canon(c){
  function get(c){let t=Math.floor((c[pi]*b[pj]-c[pj]*b[pi])/pd),u=Math.floor((a[pi]*c[pj]-a[pj]*c[pi])/pd);return c.map((v,k)=>v-t*a[k]-u*b[k])}
  let x=get(c),y=get(c.map(v=>-v));for(let i=0;i<6;i++){if(x[i]<y[i])return x;if(x[i]>y[i])return y}return x
 }
 for(let i=0;i<6;i++)for(let j=i+1;j<6;j++){
  let D=a[i]*b[j]-a[j]*b[i];if(!D)continue;let d=Math.abs(D),free=[0,1,2,3,4,5].filter(k=>k!==i&&k!==j),max=Math.ceil(3*d*den/(2*num))-1;
  // strict sum bound exactly, ceil with safe small rational quotient.
  if(2*num*max>=3*d*den||2*num*(max+1)<3*d*den)throw Error("cap rounding");
  let P=free.map(k=>a[j]*b[k]-b[j]*a[k]),Q=free.map(k=>b[i]*a[k]-a[i]*b[k]),w=[0,0,0,0],offset=[0,0,0,0],c=[0,0,0,0,0,0],signs=[];
  for(let mask=0;mask<16;mask++){let S=free.map((k,l)=>((mask>>l)&1)?1:-1),AA=0,BB=0;for(let l=0;l<4;l++){AA+=a[free[l]]*S[l];BB+=b[free[l]]*S[l]}if(Math.abs(-AA*b[j]+a[j]*BB)<=d&&Math.abs(b[i]*AA-a[i]*BB)<=d)signs.push(S)}
  if(!signs.length)continue;
  for(let T=0;T<d;T++)for(let U=0;U<d;U++){
   let ci=T*a[i]+U*b[i],cj=T*a[j]+U*b[j];if(ci%d||cj%d)continue;c[i]=-ci/d;c[j]=-cj/d;
   for(let t=0;t<4;t++)offset[t]=T*a[free[t]]+U*b[free[t]];
   function leaf(){
    let k=0;for(let l=1;l<4;l++)if(Math.abs(w[l])>Math.abs(w[k]))k=l;if(!w[k])return;
    cnt.raw++;
    for(let t=0;t<4;t++)c[free[t]]=(w[t]-offset[t])/d;
    let q=f0.map((l,t)=>pd*c[l]+QP0[t]*c[pi]+QQ0[t]*c[pj]);if(!q.some(Boolean))throw Error('dependent quotient at minimizing nonzero residual');let sign=q.find(x=>x!==0)>0?1:-1,key0=0;
    for(let x of q){if(Math.abs(x)>Qcap)throw Error("quotient coordinate bound");key0=key0*Qbase+x*sign+Qcap}
    if(seenQ.has(key0))return;seenQ.add(key0);
    let wk=w[k],den0=D*wk,absd=Math.abs(den0);
    let N=[[],[],[]];for(let l=0;l<4;l++)if(l!==k){N[0].push(P[l]*wk-P[k]*w[l]);N[1].push(Q[l]*wk-Q[k]*w[l]);N[2].push(-D*w[l])}
    if(!N.every(n=>poly(n,absd)))return;cnt.poly++;
    // determinant of coefficient products must vanish if actual rational Gram rank is three.
    for(let p of [101,103]){
     let X=N.map(n=>{let q=n.map(x=>mod(x,p));return[q[0]*q[1]%p,q[0]*q[2]%p,q[1]*q[2]%p]});
     if(det3(X[0],X[1],X[2])%p)return
    }
    cnt.mod++;
    if(!geomNecessary(N,den0))return;cnt.exact++;
    let cc=canon(c);cnt.unique++;
    let A=[a,b,cc];if(!primitive(A))return;cnt.primitive++;
    if(phase(A))return;cnt.bad++;bad.push({a,b,c:cc,N,den0,pivot:[i,j,free[k]],minMargin:{num,den}})
   }
   function rec(l,budget,S){
    if(l===4){leaf();return}
    let low=S[l]>0?0:-budget,high=S[l]>0?budget:0,start=low+mod(offset[l]-low,d);
    for(let x=start;x<=high;x+=d){w[l]=x;rec(l+1,budget-Math.abs(x),S)}
   }
   for(let S of signs)rec(0,max,S)
  }
 }
 return {cnt,bad,margin:{num,den}}
}


const expected={
  5:[3,61288,2994,2530,630,590,589,1],
  6:[3,117012,876,779,207,29,29,0],
  7:[7,638256,9301,8161,2246,1112,1112,0],
  8:[7,1293072,4923,4443,1372,21,21,0]
};
function verifySegment(L,start=0,end=Infinity){
 let P=pairs(L),ec=Object.values(P.cnt);if(ec.some((x,i)=>x!==expected[L][i]))throw Error("pair count mismatch L="+L+" "+JSON.stringify(P.cnt));
 if(L===5){if(P.bd.length!==1||P.bd[0].a.join(",")!=="1,1,1,1,1,0"||P.bd[0].b.join(",")!=="2,2,1,0,0,1")throw Error("tight pair mismatch")}
 else if(P.bd.length)throw Error("unexpected tight pair");
 end=Math.min(end,P.out.length);
 if(!Number.isInteger(start)||!Number.isInteger(end)||start<0||end<start)throw Error("invalid range");
 let count={raw:0,poly:0,mod:0,exact:0,unique:0,primitive:0,bad:0};
 for(let i=start;i<end;i++){let r=runPair(P.out[i]);for(let k of Object.keys(count))count[k]+=r.cnt[k];if(r.bad.length)throw Error("remaining phase candidate "+JSON.stringify(r.bad[0]))}
 console.log(JSON.stringify({L,start,end,pairs:P.cnt,third:count,result:"PASS"}));
}
const args=typeof process!=="undefined"&&process.argv?process.argv.slice(2):typeof CHECK_ARGS!=="undefined"?CHECK_ARGS:[];
if(args.length){let L=Number(args[0]),start=args.length>1?Number(args[1]):0,end=args.length>2?Number(args[2]):Infinity;if(!expected[L])throw Error("length must be 5..8");verifySegment(L,start,end)}
else for(let L of [5,6,7,8])verifySegment(L);
