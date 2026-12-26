"use strict";
function independent(rem){
const ck=(b,m)=>{if(!b)throw Error(m)};
const mod=(a,m)=>(a%m+m)%m;
const B=BigInt,abs=x=>x<0n?-x:x;
function gcd(a,b){a=abs(a);b=abs(b);while(b){let c=a%b;a=b;b=c}return a}
const zero=()=>[0n,0n,0n,0n,0n];
function primitive(r){let g=r.reduce(gcd,0n);if(!g)return r;let last=r.findLast(x=>x!==0n);return r.map(x=>x*(last<0n?-1n:1n)/g)}
function pivot(r){for(let i=4;i>=0;i--)if(r[i])return i;return -1}
function basis(rows){let A=rows.map(r=>primitive(r.slice())),n=0;
 // right-to-left pivots; independent exact integer row normalization convention
 for(let j=4;j>=0;j--){let p=-1;for(let i=n;i<A.length;i++)if(A[i][j]){p=i;break}if(p<0)continue;
 [A[n],A[p]]=[A[p],A[n]];
 for(let i=0;i<A.length;i++)if(i!==n&&A[i][j]){let f=A[n][j],g=A[i][j];A[i]=primitive(A[i].map((x,k)=>x*f-A[n][k]*g))}
 n++;
 }return A.slice(0,n)}
const key=A=>A.map(r=>r.join("/")).join(";");
function row(C,V){let r=zero();for(let j=0;j<C.length;j++)r[C[j]]+=B(V[j]);return r}
function checkMod(A,v,m){return A.every(r=>r.reduce((x,y,i)=>x+y*B(v[i]),0n)%B(m)===0n)}
function perms(a){let out=[];for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)out.push([a[i],a[j],a[3-i-j]]);return out}
const signedSporadic=[];for(let source of [[1,5,8],[2,3,10]])for(let v of perms(source))for(let a of [-1,1])for(let b of [-1,1])signedSporadic.push([v[0],a*v[1],b*v[2]]);
ck(signedSporadic.length===48&&new Set(signedSporadic.map(x=>x.join(","))).size===48,"all signed sporadic rays");
function badRelations(I,modVec,m){let all=new Map;
 const accept=rows=>{let R=basis(rows);if(checkMod(R,modVec,m))all.set(key(R),R)};
 for(let a=0;a<3;a++)for(let b=a+1;b<3;b++)for(let sign of [-1,1]){accept([row([I[a],I[b]],[1,2*sign])]);accept([row([I[a],I[b]],[2*sign,1])])}
 for(let a of [-1,1])for(let b of [-1,1])accept([row(I,[1,a,b])]);
 for(let [a,b,c] of signedSporadic)accept([row([I[0],I[1]],[b,-a]),row([I[0],I[2]],[c,-a])]);
 return [...all.values()]
}
const paths=[],edges=[];
for(let a=0;a<3;a++){paths.push([a,3,4],[a,(a+1)%3,3],[a,(a+2)%3,4])}
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)if(i!==3||j!==4)edges.push([i,j]);
const both=(C,[a,b,c])=>C[a]!==C[b]&&C[a]!==C[c];
function combinations(C,v,m){let states=[[]];for(let I of paths.filter(P=>both(C,P))){
 let next=new Map;for(let A of states)for(let R of badRelations(I,v,m)){let B1=basis([...A,...R]);if(B1.length<5&&checkMod(B1,v,m))next.set(key(B1),B1)}
 states=[...next.values()];if(!states.length)break;
 }return states
}
function v3(x){x=abs(x);ck(x>0n,"v3 zero");let c=0;while(x%3n===0n){x/=3n;c++}return c}
function classifier(A){let forms=[];
 for(let i=0;i<5;i++){let r=A.find(r=>pivot(r)===i);if(r){let s=r.map((x,k)=>k===i?0n:-x);forms.push([s,r[i]])}else{let s=zero();s[i]=1n;forms.push([s,1n])}}
 if(forms.some(([r])=>r.every(x=>x===0n)))return "zero";
 let eqv=Array.from({length:5},()=>[]);
 let equal=false;
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){
   let [a,da]=forms[i],[b,db]=forms[j],k=pivot(a);
   if(!b[k]||a.some((x,t)=>x*b[k]!==b[t]*a[k]))continue;
   let num=a[k]*db,den=b[k]*da;
   if(abs(num)===abs(den))equal=true;
   if(v3(num)===v3(den)){eqv[i].push(j);eqv[j].push(i)}
 }
 if(equal)return "equal";
 let comps=[],seen=new Set;for(let i=0;i<5;i++)if(!seen.has(i)){let todo=[i];seen.add(i);for(let k=0;k<todo.length;k++)for(let x of eqv[todo[k]])if(!seen.has(x)){seen.add(x);todo.push(x)}if(todo.length>1)comps.push(todo)}
 if(comps.length>=2)return "twoPairs";
 if(comps.some(c=>c.length>=4))return "four";
 if(comps.some(c=>c.length===3&&c.some(i=>i>=3)))return "outsiderTriple";
 return null
}
function forced(C){let E=[];for(let [a,b,c]of paths){let x=C[a]===C[b],y=C[a]===C[c];if(x===y)continue;let u=a,v=x?b:c;if(u>v)[u,v]=[v,u];if(!E.some(([i,j])=>i===u&&j===v))E.push([u,v])}return E}
const has=(E,i,j)=>E.some(([u,v])=>u===Math.min(i,j)&&v===Math.max(i,j));
function triangle(E){for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)if(has(E,i,j)&&has(E,j,k)&&has(E,i,k))return true;return false}
function linked3(C,E){return paths.some(([i,j,k])=>C[j]===C[k]&&C[i]!==C[j]&&has(E,j,k)&&[3,4].some(x=>mod(x*C[i]-C[j],7)===0))}
let teich=[0];for(let u=1;u<=3;u++){let out=[];for(let a=u;a<49;a+=7){let t=1;for(let j=0;j<6;j++)t=t*a%49;if(t===1)out.push(a)}ck(out.length===1,"Teich uniqueness");teich.push(out[0])}
ck(teich.join(",")==="0,1,30,31","Teich values");
const phase=a=>{let x=mod(a,49);return 3*x>49&&3*x<98};
for(let i=1;i<=3;i++)for(let j=i+1;j<=3;j++)ck(Array.from({length:49},(_,k)=>k).some(k=>phase(k*teich[i])&&phase(k*teich[j])),"Teich pairs");
const count=(D,k)=>D[k]=(D[k]||0)+1;
let fineCover=0,fineElim=0,fineStates=0,fineKinds={},fineRanks={};
for(let [C,F]of rem)for(let G=1;G<=6;G++){
 let v=C.map((u,i)=>mod(teich[u]*(1+7*G*F[i]),49)),covered=paths.some(P=>both(C,P)&&Array.from({length:49},(_,k)=>k).some(k=>P.every(i=>phase(k*v[i]))));
 if(covered){fineCover++;continue}
 let W=combinations(C,v,49);if(!W.length)fineElim++;
 for(let A of W){let k=classifier(A);ck(k!==null,"fine residual");count(fineKinds,k);count(fineRanks,A.length);fineStates++}
}
let tri=0,classes=0,states=0,kinds={},post=0,postClasses=0,linked=0,final=[];
for(let n=0;n<243;n++){
 let C=Array.from({length:5},(_,i)=>1+Math.floor(n/3**i)%3);if(new Set(C).size===1)continue;
 let E=forced(C);if(triangle(E)){tri++;continue}classes++;
 let W=combinations(C,C,7);states+=W.length;
 let W2=[];for(let A of W){let k=classifier(A);if(k!==null)count(kinds,k);else W2.push(A)}
 if(W2.length)postClasses++;post+=W2.length;
 if(linked3(C,E)){linked+=W2.length;continue}
 for(let A of W2){
   let witness=null;
   for(let [i,j]of edges)if(C[i]===C[j])for(let [u,v]of E)if(C[u]===C[i])for(let s of [-2,2]){
     let r=row([i,j,u,v],[1,-1,-s,s]);
     if(basis([...A,r]).length===A.length)witness=[i,j,u,v,s]
   }
   ck(witness!==null,"forced double residue");final.push({C,A:A.map(r=>r.map(String)),witness})
 }
}
ck(fineCover===3708&&fineElim===72&&fineStates===180&&fineKinds.twoPairs===72&&fineKinds.outsiderTriple===72&&fineKinds.four===36&&fineRanks[2]===36&&fineRanks[3]===108&&fineRanks[4]===36,"fine exact counts");
ck(tri===96&&classes===144&&states===6075&&kinds.equal===3213&&kinds.four===1602&&kinds.outsiderTriple===126&&kinds.twoPairs===1080&&post===54&&postClasses===27&&linked===36&&final.length===18,"general exact counts");
return {PASS:true,fineCover,fineElim,fineStates,fineKinds,fineRanks,tri,classes,states,kinds,post,postClasses,linked,final};
}
if(typeof require==="function"){const fs=require("fs"),path=require("path");console.log(JSON.stringify(independent(JSON.parse(fs.readFileSync(path.join(__dirname,"p7-deep-bad-allH-remaining648.json"),"utf8")))))}
