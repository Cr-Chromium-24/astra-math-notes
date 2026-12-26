"use strict";
// v2 fixes v1 sporadic-speed label assignment: all six independent permutations.
function verify(rem){
function ck(b,m){if(!b)throw Error(m)}
const md=(n,p=7)=>(n%p+p)%p, inv=[0,1,4,5];
const paths=[],actual=[];for(let i=0;i<3;i++){paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);for(let j=i+1;j<5;j++)actual.push([i,j])}
const tuples3=n=>Array.from({length:5},(_,i)=>Math.floor(n/3**i)%3+1);
const teich=[0,1,30,31],proper49=n=>3*n>49&&3*n<98;
ck(rem.length===648,"companion input");
for(let u=1;u<=3;u++){let x=teich[u],p=1;for(let j=0;j<6;j++)p=p*x%49;ck(p===1&&x%7===u,"Teich");for(let v=u+1;v<=3;v++)ck(Array.from({length:49},(_,k)=>k).some(k=>proper49(k*x%49)&&proper49(k*teich[v]%49)),"Teich pair")}
function doubleBetween(C,[i,j,k]){return C[i]!==C[j]&&C[i]!==C[k]}
let fine=[],fineCover=0;
for(let[C,F]of rem)for(let G=1;G<7;G++){
 let A=C.map((u,i)=>teich[u]*(1+7*G*F[i])%49);
 if(paths.some(P=>doubleBetween(C,P)&&Array.from({length:49},(_,k)=>k).some(k=>P.every(i=>proper49(k*A[i]%49))))){fineCover++;continue}fine.push({C,F,G,A});
}
ck(fineCover===3708&&fine.length===180,"K1 mod49")
function forced(C){let E=Array.from({length:5},()=>new Set);for(let[i,j,k]of paths)if((C[i]===C[j])!==(C[i]===C[k])){let z=C[i]===C[j]?j:k;E[i].add(z);E[z].add(i)}return E}
function tri(E){return E.some((s,i)=>[...s].some(j=>[...E[j]].some(k=>E[k].has(i))))}
function linked3(C,E){return paths.some(([i,j,k])=>C[j]===C[k]&&C[i]!==C[j]&&E[j].has(k)&&[3,4].includes(md(C[j]*inv[C[i]])))}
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
function tally(o,k){o[k]=(o[k]||0)+1}
let fineElim=0,fineStates=0,fineKinds={},fineRanks={};
for(let {C,A}of fine){let states=relationStates(C,A,49);if(!states.length)fineElim++;for(let S of states){fineStates++;tally(fineRanks,S.length);let k=classify(S);ck(k!==null,"K1 v3/equality obstruction");tally(fineKinds,k)}}

ck(fineElim===72&&fineStates===180&&fineKinds.twoPairs===72&&fineKinds.outsiderTriple===72&&fineKinds.four===36&&fineRanks[2]===36&&fineRanks[3]===108&&fineRanks[4]===36,"K1 rows");
let triangleReject=0,generalPatterns=0,allStates=0,generalKinds={},postPatterns=0,postStates=0,ratio3States=0,finalStates=0;
for(let n=0;n<243;n++){let C=tuples3(n);if(new Set(C).size===1)continue;let E=forced(C);if(tri(E)){triangleReject++;continue}generalPatterns++;
 ck(paths.some(([i,j,k])=>C[j]===C[k]&&C[i]!==C[j]),"K>=2 all H selector");
 let states=relationStates(C,C,7);allStates+=states.length;let W=[];for(let S of states){let q=classify(S);if(q)tally(generalKinds,q);else W.push(S)}
 if(W.length)postPatterns++;postStates+=W.length;if(linked3(C,E)){ratio3States+=W.length;continue}
 for(let S of W){let witness=false;
  for(let[i,j]of actual)if(C[i]===C[j])for(let u=0;u<5;u++)for(let v of E[u])if(C[u]===C[i])for(let s of[-2,2]){
   let r=B0();r[i]++;r[j]--;r[u]-=BigInt(s);r[v]+=BigInt(s);if(reduce(r,S).every(x=>!x))witness=true
  }ck(witness,"K>=2 forced double witness");finalStates++;
 }
}

ck(triangleReject===96&&generalPatterns===144&&allStates===6075&&generalKinds.equal===3213&&generalKinds.four===1602&&generalKinds.outsiderTriple===126&&generalKinds.twoPairs===1080&&postPatterns===27&&postStates===54&&ratio3States===36&&finalStates===18,"K>=2 counts");
return {PASS:true,K1:{fineCover,fineRemaining:fine.length,fineElim,fineStates,fineKinds,fineRanks},general:{triangleReject,generalPatterns,allStates,generalKinds,postPatterns,postStates,ratio3States,finalStates}};
}
if(typeof require==="function"){const fs=require("fs"),path=require("path");console.log(JSON.stringify(verify(JSON.parse(fs.readFileSync(path.join(__dirname,"p7-deep-bad-allH-remaining648.json"),"utf8")))))}
