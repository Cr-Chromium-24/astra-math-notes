"use strict";
function ck(x,m){if(!x)throw Error(m)}
const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);const doubleBetween=(C,[i,j,k])=>C[i]!==C[j]&&C[i]!==C[k];
function abs(a){return a<0n?-a:a}
function gcd(a,b){return b?gcd(b,a%b):abs(a)}
const B0=()=>Array(5).fill(0n);
function row(I,X){let r=B0();I.forEach((i,k)=>r[i]=BigInt(X[k]));return r}
function norm(a){let g=a.reduce((x,y)=>gcd(x,y),0n);if(!g)return a;let z=a.map(x=>x/g);return z.find(x=>x)<0n?z.map(x=>-x):z}
function rr(rows){let A=rows.map(a=>norm(a.slice())),k=0;for(let j=0;j<5;j++){let r=A.findIndex((a,i)=>i>=k&&a[j]);if(r<0)continue;[A[k],A[r]]=[A[r],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let x=A[k][j],y=A[i][j],g=gcd(x,y);A[i]=norm(A[i].map((a,c)=>a*(x/g)-A[k][c]*(y/g)))}k++}return A.slice(0,k)}
const key=z=>z.map(r=>r.join(",")).join(";");
function dot(a,b){return a.reduce((s,x,i)=>s+x*BigInt(b[i]),0n)}
function congr(S,A,m){return S.every(r=>dot(r,A)%BigInt(m)===0n)}
function triples(I,A,m){let out=new Map;function add(R){let S=rr(R);if(congr(S,A,m))out.set(key(S),S)}
 for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(let s of[-1,1])add([row([I[i],I[j]],[1,-2*s])]);
 for(let x of[-1,1])for(let y of[-1,1])add([row(I,[1,x,y])]);
 for(let W of[[1,5,8],[2,3,10]])for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){let V=[W[a],W[b],W[3-a-b]];for(let s of[-1,1])for(let t of[-1,1])add([row([I[0],I[1]],[V[1]*s,-V[0]]),row([I[0],I[2]],[V[2]*t,-V[0]])])}
 return [...out.values()]
}
function relationStates(C,A,m){let sets=paths.filter(P=>doubleBetween(C,P)).map(I=>triples(I,A,m)).sort((a,b)=>a.length-b.length),states=[[]];for(let S of sets){let next=new Map;for(let x of states)for(let y of S){let z=rr([...x,...y]);if(z.length<5&&congr(z,A,m))next.set(key(z),z)}states=[...next.values()];if(!states.length)break}return states}
function reduce(r,S){let x=r.slice();for(let a of S){let j=a.findIndex(z=>z);if(x[j]){let g=gcd(a[j],x[j]),u=a[j]/g,v=x[j]/g;x=norm(x.map((z,k)=>u*z-v*a[k]))}}return x}
function classify(S){
 let piv=new Map(S.map(r=>[r.findIndex(x=>x),r]));let forms=Array.from({length:5},(_,i)=>{let r=piv.get(i);if(!r)return {v:Array.from({length:5},(_,j)=>i===j?1n:0n),d:1n};return {v:r.map((x,j)=>j===i?0n:-x),d:r[i]}});
 let E=[0,1,2,3,4],rt=i=>{while(E[i]!==i)i=E[i];return i},eq=false;
 function v3(n){let a=abs(n),v=0;if(!a)throw Error("zero");while(a%3n===0n){v++;a/=3n}return v}
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let a=forms[i],b=forms[j],k=a.v.findIndex(x=>x);if(k<0||!b.v.some(x=>x))return "zero";if(!b.v[k]||a.v.some((x,l)=>x*b.v[k]!==b.v[l]*a.v[k]))continue;let n=a.v[k]*b.d,d=b.v[k]*a.d;if(abs(n)===abs(d))eq=true;if(v3(n)===v3(d))E[rt(i)]=rt(j)}
 let comps=Array.from(new Set(E.map((_,i)=>rt(i)))).map(r=>E.map((_,i)=>i).filter(i=>rt(i)===r)).filter(c=>c.length>=2);
 return eq?"equal":comps.length>1?"twoPairs":comps.some(c=>c.length>3)?"four":comps.some(c=>c.length===3&&c.some(i=>i>=3))?"outsiderTriple":null
}

// Exact overlap widths on conservative forced-leaf phase intervals.
const gt=(a,b)=>a[0]*b[1]>b[0]*a[1],mn=(a,b)=>gt(a,b)?b:a,mx=(a,b)=>gt(a,b)?a:b,sub=(a,b)=>[a[0]*b[1]-b[0]*a[1],a[1]*b[1]];
let menus=[];
for(let[L,U,M]of [[[1,3],[17,48],96],[[7,24],[1,3],48]]){
 let bad=[];
 for(let b=1;b<M;b++){let gap=[0,1];for(let k=0;k<=b;k++)gap=mx(gap,sub(mn(U,[3*k+1,3*b]),mx(L,[3*k-1,3*b])));if(!gap[0])bad.push(b);else ck(gt(gap,[1,320]),"margin")}
 menus.push(bad)
}
ck(JSON.stringify(menus)==="[[1,4,7,10,13,16],[2,5,8]]","bad multiples");
let badFactors=new Set;function factor(n){n=Math.abs(n);for(let q=2;q*q<=n;q++)if(n%q===0){if(q>1000)badFactors.add(q);while(n%q===0)n/=q}if(n>1000)badFactors.add(n)}
let sq=[[1,4,7,10,13,16].map(b=>b*b-4),[2,5,8].map(b=>b*b-16)],triTests=0,maxTriangle=0;
for(let A of sq)for(let a of A)for(let b of A)for(let c of A){let d=(c-a-b)**2-4*a*b;ck(d!==0,"triangle");factor(d);maxTriangle=Math.max(maxTriangle,Math.abs(d));triTests++}
// Large-prime modular filters are exact zero because each normalized row dot
// with a vector of 1/2 class labels is at most 26 in absolute value.
function congr0(S,A){return S.every(r=>{let v=dot(r,A);ck(abs(v)<=26n,"row bound");return v===0n})}
function states0(C){let S=[[]];for(let I of paths.filter(P=>doubleBetween(C,P))){let T=triples(I,[0,0,0,0,0],1).filter(x=>congr0(x,C)),next=new Map;
 // Generate all exact menus without modular prefilter; congr0 explicitly checks
 // the 26 absolute bound before rejecting any initial or combined row.
 for(let x of S)for(let y of T){let z=rr([...x,...y]);if(z.length<5&&congr0(z,C))next.set(key(z),z)}S=[...next.values()];if(!S.length)break}return S}
function forced(C){let E=Array.from({length:5},()=>new Set);for(let[i,j,k]of paths)if((C[i]===C[j])!==(C[i]===C[k])){let a=C[i]===C[j]?j:k;E[i].add(a);E[a].add(i)}return E}
let all=0,killed=0,tris=0,tropical=0;
for(let n=1;n<31;n++){let C=Array.from({length:5},(_,i)=>(n>>i&1)+1),E=forced(C),tri=E.some((a,i)=>[...a].some(j=>[...E[j]].some(k=>E[k].has(i))));
 let S=states0(C);all+=S.length;
 for(let R of S){if(classify(R)){killed++;continue}if(tri){tris++;continue}
  let found=false;
  for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(j>=3)for(let x of[1,2])for(let y of[-2,-1,1,2])if(Math.abs(x)!==Math.abs(y)){
   if(reduce(row([i,j],[x,y]),R).every(v=>!v)&&R.some(r=>Boolean(r[i])!==Boolean(r[j])&&(r[i]%3n!==0n||r[j]%3n!==0n)))found=true;
  }ck(found,"tropical contradiction");tropical++;
 }}
ck(all===228&&killed===194&&tris===28&&tropical===6,"state counts");
ck(JSON.stringify([...badFactors].sort((a,b)=>a-b))==="[1741,6577]","triangle factor list");
function order(c,p){let k=1,x=c%p;while(x!==1){x=x*c%p;k++;ck(k<p,"order")}return k}
let special=[];
for(let p of[1741,6577]){
 let L=order(4,p),bad=[];
 // Actual residue order widens the allowed conservative band.
 for(let d=1;2*d<p;d++){
  let yes=false;
  for(let k=Math.floor(p/3)+1;12*L*k<(5*L-3)*p;k++){
   let s=k*d%p;if(3*Math.min(s,p-s)<p){yes=true;break}
  }
  if(!yes)bad.push(d);
 }
 ck(JSON.stringify(bad)==="[1,4]","actual bad menu");
 let S=new Set;for(let d=1;d<p;d++)if(bad.some(x=>(d*d-x*x+4)%p===0))S.add(d);
 for(let a of S)for(let b of S)ck(!S.has((2*p-a-b)%p),"special triangle");
 // Inverse-doubling branch retains original scaled bad menu.
 let T=new Set;for(let d=1;d<p;d++)if(sq[1].some(x=>(d*d-x)%p===0))T.add(d);
 for(let a of T)for(let b of T)ck(!T.has((2*p-a-b)%p),"inverse triangle");
 special.push([p,L,bad,[S.size,T.size]]);
}
ck(JSON.stringify(special.map(x=>x.slice(0,2)))==="[[1741,870],[6577,1644]]","special order");
console.log(JSON.stringify({PASS:true,menus,triTests,maxTriangle,all,killed,tris,tropical,special,largeTriangleFactors:[...badFactors].sort((a,b)=>a-b)}));

