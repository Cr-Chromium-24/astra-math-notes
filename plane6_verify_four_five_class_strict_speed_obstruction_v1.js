"use strict";
function ck(b,m){if(!b)throw Error(m)}
const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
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

function partitions(n){let out=[];function go(a){if(a.length===n){out.push(a);return}for(let j=0;j<=Math.max(...a)+1;j++)go([...a,j])}go([0]);return out}
const A=[0,0,0,0,0], menus=paths.map(P=>triples(P,A,1));ck(menus.every(S=>S.length===64),"all signed bad relation menus");
let pats=partitions(5).filter(C=>new Set(C).size>=4),counts={},stages=[];
for(let C of pats){
 let S=[[]],layer=[];
 for(let i=0;i<paths.length;i++)if(new Set(paths[i].map(j=>C[j])).size===3){
  let next=new Map,seen=new Set;
  for(let R of S)for(let U of menus[i]){
   let z=rr([...R,...U]),key0=key(z);if(seen.has(key0))continue;seen.add(key0);
   if(z.length===5){counts.rank5=(counts.rank5||0)+1;continue}
   let k=classify(z);if(k){counts[k]=(counts[k]||0)+1;continue}next.set(key0,z)
  }
  S=[...next.values()];layer.push(S.length);if(!S.length)break;
 }
 ck(S.length===0,"uncovered partition "+C);stages.push({pattern:C.join(""),layer});
}
ck(pats.length===11,"partitions");
console.log(JSON.stringify({PASS:true,partitions:pats.length,counts,stages}));
