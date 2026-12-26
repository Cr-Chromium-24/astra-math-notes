"use strict";
function ck(x,m){if(!x)throw Error(m)}
function norm(d,p){d%=p;if(d<0)d+=p;return Math.min(d,p-d)}
function prime(p){for(let q=2;q*q<=p;q++)if(p%q===0)return false;return p>=2}
let Ps=[];for(let p=13;p<=1000;p++)if(prime(p))Ps.push(p);
let checks=0,pairBad=[],triangleBad=[],maskBad=[],special79=0;
for(let p of Ps){
 let roots=new Map;for(let d=1;2*d<p;d++)roots.set(d*d%p,d);
 let orders=new Map;for(let d=1;d<p;d++){let x=d,k=1;while(x!==1){x=x*d%p;k++;ck(k<p,"order")}orders.set(d,k)}
 for(let c=2;2*c<p;c++){
  let L=orders.get(c*c%p),K=[],T=[];
  for(let k=Math.floor(p/3)+1;2*k<p;k++){
   let a=norm(c*k,p);
   if(3*a>p){K.push(k);T.push(k)}
   else if(6*L*a>(L+3)*p)K.push(k);
  }
  if(!T.length&&c!==2&&c!==(p-1)/2)pairBad.push([p,c,L,K.length]);
  // Bad D/B (up to sign), and all corresponding nonzero fine-difference roots.
  let bad=[],S=new Map;
  for(let d=0;2*d<p;d++){
   checks++;if(K.some(k=>3*norm(k*d,p)<p))continue;
   bad.push(d);let z=roots.get((d*d+2*p-4)%p);if(z){S.set(z,d);S.set(p-z,d)}
  }
  let N=0;
  for(let a of S.keys())for(let b of S.keys()){
   let z=(2*p-a-b)%p;if(!S.has(z))continue;N++;
   if(p===79){
    ck(c===24&&L===3&&[S.get(a),S.get(b),S.get(z)].filter(d=>d===24).length===2,"79 two special edges");
    special79++;
   }
  }
  if(N)triangleBad.push([p,c,L,bad,N]);
  if(L===2||L===4)for(let delta of S.keys())if(2*delta<p){
   let near=T.some(k=>L===2?6*norm(k*delta,p)<p:12*norm(k*delta,p)<5*p);
   let far=T.some(k=>L===2?3*norm(k*delta,p)>p:12*norm(k*delta,p)>p);
   if(!near||!far)maskBad.push([p,c,L,delta,near,far]);
  }
 }
}
ck(Ps.length===163&&checks===12298121,"counts");
ck(JSON.stringify(pairBad)==="[[13,5,2,0]]","proper-pair exception");
ck(JSON.stringify(triangleBad)==="[[13,2,6,[0,1,2,3,4,5,6],12],[13,5,2,[0,1,2,3,4,5,6],12],[19,2,9,[1,4,7],6],[19,7,3,[1,4,7],6],[43,11,7,[1,11],6],[73,24,6,[1,24],6],[79,24,3,[1,24],6]]","triangle exceptions");
ck(JSON.stringify(maskBad)==="[[13,5,2,3,false,false],[13,5,2,6,false,false],[13,5,2,5,false,false],[17,8,4,7,false,false],[29,12,2,13,true,false],[61,11,2,27,true,false],[61,11,2,19,false,true]]","mask exceptions");
ck(special79===6,"special 79 triangle count");
// p79, B=1,C=D=24. If E lies outside H, extension grid ≥79
// yields phase norm≥(79−1)/(2*79); choose k=34, C norm26/79.
let p=79,c=24,k=34,a=norm(k*c,p);
ck(3*k>p&&2*k<p&&3*a<p&&6*a>p+3,"79 outside character");
let eBad=[];
for(let e=0;e<p;e++){
 let yes=false;
 for(let k=Math.floor(p/3)+1;2*k<p;k++){
  let a=norm(k*c,p);if(3*a>=p)continue;
  for(let j=0;j<3;j++)if(9*a+3*norm(3*k*e+j*p,3*p)>=6*p)yes=true;
 }
 if(!yes)eBad.push(e);
}
ck(JSON.stringify(eBad)==="[0]","79 inside character");
// Binary class pattern with no same-leaf two-between path.
let paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
let noBetween=0;
for(let n=1;n<31;n++){let C=Array.from({length:5},(_,i)=>(n>>i&1));if(paths.some(([i,j,k])=>C[j]===C[k]&&C[i]!==C[j]))continue;
 ck(C[0]===C[1]&&C[1]===C[2]&&C[3]!==C[4],"binary no-between class pattern");let o=C[3]!==C[0]?3:4;
 for(let i=0;i<3;i++)ck(paths.some(([m,j,k])=>m===i&&j===(i+(o===3?1:2))%3&&k===o),"directed selected cycle");
 noBetween++;
}
ck(noBetween===4,"binary no-between count");
// Three distinct positions in one C4 class coset: exact additive
// resultant norms and simultaneous rational sporadic ratio factors.
function gcd(a,b){return b?gcd(b,a%b):a}
ck(gcd(5**8-1,8**8-1)===39,"first sporadic ratios");
ck(gcd(5**8-1,3**8-2**8)===13,"second sporadic ratios");
let N=new Set;
for(let x=0;x<4;x++)for(let y=x+1;y<4;y++)for(let z=y+1;z<4;z++)for(let s of[-1,1])for(let t of[-1,1]){
 let A=[0,0,0,0];A[x]=1;A[y]=s;A[z]=t;let[a,b,c,d]=A;
 let M=a*a-c*c+2*b*d,Q=2*a*c-b*b+d*d;N.add(M*M+Q*Q);
}
ck(JSON.stringify([...N].sort((a,b)=>a-b))==="[1,9]","C4 additive norms");
console.log(JSON.stringify({PASS:true,primeCount:Ps.length,checks,pairBad,triangleBad,maskBad,special79,eBad,noBetween,C4Norms:[...N].sort((a,b)=>a-b)}));
