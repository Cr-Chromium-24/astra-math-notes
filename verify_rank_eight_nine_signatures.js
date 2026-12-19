"use strict";
function comps(M,root){let seen=new Set(),out=[];for(let v=0;v<M.length;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let h=0;h<q.length;h++)for(let j=0;j<M.length;j++)if(M[q[h]][j]&&!seen.has(j)){seen.add(j);q.push(j)}
out.push({M:q.map(i=>q.map(j=>M[i][j])),root:q.map(i=>root[i])})}return out}
function canonC(M,R){let n=M.length,groups=new Map();for(let i=0;i<n;i++){let p=R[i]+','+M[i].reduce((a,b)=>a+b,0);if(!groups.has(p))groups.set(p,[]);groups.get(p).push(i)}
let blocks=[...groups.entries()].sort().map(([k,g])=>g),best;function dfs(idx,p){if(idx==blocks.length){let s=p.map(i=>R[i]).join('')+'.'+p.flatMap((i,a)=>p.slice(0,a).map(j=>M[i][j])).join('');if(!best||s<best)best=s;return}
function perm(s,list){if(!list.length)dfs(idx+1,p.concat(s));else for(let j=0;j<list.length;j++)perm(s.concat(list[j]),list.slice(0,j).concat(list.slice(j+1)))}perm([],blocks[idx])}dfs(0,[]);return best}
function canon(M,R){return comps(M,R).map(({M,root})=>canonC(M,root)).sort().join('|')}
function family(k){let all=[new Map([['',{M:[],R:[]}]])];for(let t=0;t<k;t++){let seen=new Map();for(let {M,R} of all[t].values()){let n=M.length;for(let i=0;i<=n;i++)for(let j=i;j<=n+(i==n?1:0);j++){if(i==j&&R[i]||i!=j&&i<n&&M[i][j])continue;let m=Math.max(n,j+1),T=Array.from({length:m},(_,a)=>Array.from({length:m},(_,b)=>M[a]?.[b]??0)),S=Array.from({length:m},(_,a)=>R[a]??0);if(i==j)S[i]=1;else T[i][j]=T[j][i]=1;let key=canon(T,S);if(!seen.has(key))seen.set(key,{M:T,R:S})}}all.push(seen)}return all}
function radColor(M){let n=M.length,c=Array(n).fill(-1);function dfs(i){if(i==n)return true;for(let x=0;x<3;x++){if(M[i].some((b,j)=>b&&c[j]==x))continue;c[i]=x;if(dfs(i+1))return true;c[i]=-1}return false}return dfs(0)}
function good(M,R){return comps(M,R).every(({M,root:R})=>{
if(!R.some(x=>x))return radColor(M);
let alive=new Set(R.map((_,i)=>i)),go=true;while(go){go=false;for(let x of alive)if(!R[x]&&[...alive].filter(j=>M[x][j]).length<=1){alive.delete(x);go=true}}
if(alive.size<=2)return true;let S=[...alive],u=S.filter(i=>R[i]);if(S.length===3&&u.length===2&&!M[u[0]][u[1]])return true;return false;})}
function test(M,R){if(good(M,R))return -1;for(let i=0;i<M.length;i++){let T=M.map((row,j)=>row.map((v,k)=>j!=k&&(j==i||k==i)?1-v:v));if(good(T,R))return i}return null}
function edges(M,R){let e=[];for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++)if(i==j?R[i]:M[i][j])e.push([i,j]);return e}
function mr(E){let labels=[...new Set(E.flat())].sort((a,b)=>a-b);let n=labels.length,M=Array.from({length:n},()=>Array(n).fill(0)),R=Array(n).fill(0);
for(let [x,y] of E){let i=labels.indexOf(x),j=labels.indexOf(y);if(x==y)R[i]=1;else M[i][j]=M[j][i]=1}return {M,R}}
function ky(E){let {M,R}=mr(E);return canon(M,R)}
function bip(adj){let c=adj.map(()=>-1);for(let v=0;v<c.length;v++)if(c[v]<0){c[v]=0;let q=[v];for(let t=0;t<q.length;t++)for(let u=0;u<c.length;u++)if(adj[q[t]][u]){if(c[u]<0){c[u]=1-c[q[t]];q.push(u)}else if(c[u]==c[q[t]])return false}}return true}

const enc=(a,b)=> a<b?64*a+b:64*b+a, xy=t=>[t>>6,t%64], seq=n=>Array.from({length:n},(_,i)=>i);
const memo=new Map;
function flagcanon(E,F){
 let lab=new Map,normalize=t=>{let [a,b]=xy(t);return [a,b].map(a=>{if(!lab.has(a))lab.set(a,lab.size);return lab.get(a)})};
 let A=E.map(normalize),B=F.map(normalize),raw=A.flat().join(',')+';'+B.flat().join(',');if(memo.has(raw))return memo.get(raw);
 let n=lab.size,W=seq(n).map(i=>Array(n).fill(0));for(let [a,b] of A)W[a][b]=W[b][a]=1;for(let [a,b] of B)W[a][b]=W[b][a]=2;
 let done=new Set,comp=[];for(let i=0;i<n;i++)if(!done.has(i)){let V=[i];done.add(i);for(let j=0;j<V.length;j++)for(let k=0;k<n;k++)if(!done.has(k)&&W[V[j]][k]){done.add(k);V.push(k)}
 let groups=new Map;for(let v of V){let s=W[v][v]+','+W[v].filter(x=>x===1).length+','+W[v].filter(x=>x===2).length;let l=groups.get(s)||[];l.push(v);groups.set(s,l)}let keys=[...groups.keys()].sort().map(k=>groups.get(k)),best=null;
 function rec(k,p,s){if(k===keys.length){if(best===null||s<best)best=s;return}function perm(q,r){if(!r.length){rec(k+1,p.concat(q),s+q.map((v,t)=>p.concat(q.slice(0,t+1)).map(w=>W[v][w]).join('')).join(''));return}for(let j=0;j<r.length;j++)perm(q.concat(r[j]),r.filter((_,a)=>a!==j))}perm([],keys[k])}
 rec(0,[],'');comp.push(best)}
 let key=comp.sort().join('|');if(memo.size>2e5)memo.clear();memo.set(raw,key);return key;
}
function stages(FAM,q,kkeep){
let B=new Map;for(let {M,R} of FAM.values())if((kkeep===undefined||R.reduce((a,b)=>a+b,0)===kkeep)&&test(M,R)===null){let T=edges(M,R).map(([a,b])=>enc(a,b)),C=T.filter(t=>xy(t)[0]!==xy(t)[1]);for(let mask=1;mask<1<<C.length;mask++){let F=C.filter((_,i)=>(mask>>i)&1);if(F.length!==q)continue;let E=T.filter(t=>!F.includes(t));B.set(flagcanon(E,F),{E,F})}}
let counts=[B.size];
for(;;){let next=new Map;for(let [key,{E,F}] of B){let ok=true;for(let i=0;i<E.length;i++)if(xy(E[i])[0]!==xy(E[i])[1]){let rest=E.filter((_,j)=>j!==i),used=new Set(rest.concat(F)),lab=[...new Set([...used].flatMap(xy))],n=lab.length?Math.max(...lab)+1:0;lab.push(n,n+1,n+2);let g=lab.map(()=>lab.map(()=>0));for(let a=0;a<lab.length;a++)for(let b=a+1;b<lab.length;b++){let t=enc(lab[a],lab[b]);if(!used.has(t)&&B.has(flagcanon(rest.concat(t),F)))g[a][b]=g[b][a]=1}if(bip(g)){ok=false;break}}
if(ok)next.set(key,{E,F})}if(next.size===B.size)break;B=next;counts.push(B.size)}return {B,counts}
}

function makeframes(q,k,f){
 const B=stages(f,q,k).B;if(!B.size)return {s:[0],frames:[]};
 const outB=q===2?B:null;let ct=[0,0,0,0,0],fs=[];
 function ok(U,S,B){if(B)return B.has(flagcanon(U,S));let {M,R}=mr(U.concat(S).map(xy));return test(M,R)===null}
 function product(V,fn,sel=[]){if(sel.length===V.length)return fn(sel);return V[sel.length].every(t=>product(V,fn,sel.concat(t)))}
 for(let {E:U,F:I} of B.values())for(let x of xy(I[0]).filter(x=>I.every(t=>xy(t).includes(x)))){
 ct[0]++;let base=new Set([...U,...I]),nn=1+Math.max(...[...base].flatMap(xy));
 for(let y=0;y<=nn;y++)if(y!==x){
 function second(T,n){let j=T.length;if(j===q){ct[1]++;return outside(T,n,[],0)}
 for(let z=0;z<=n;z++)if(y!==z){let t=enc(y,z);if((base.has(t)&&I[j]!==t)||T.includes(t))continue;
 let V=I.map((a,k)=>k<j?[a,T[k]]:k===j?[a,t]:[a]);if(product(V,S=>ok(U,S,B)))second(T.concat(t),Math.max(n,z+1))}
 }
 function outside(T,n,S,lo){if(S.length===2){if(ok(U,S,outB)){ct[2]++;outsY(T,S,n,[])}return}
 let used=base;for(let z=lo;z<=n;z++)if(x!==z){let t=enc(x,z);if(used.has(t)||T.includes(t))continue;outside(T,Math.max(n,z+1),S.concat(t),z+1)}
 }
 function outsY(T,A,n,V){let j=V.length;if(j===2){ct[3]++;fs.push({U,I,T,A,V,x,y});return}
 for(let z=0;z<=n;z++)if(y!==z){let t=enc(y,z);if((base.has(t)||T.includes(t)||A.includes(t))&&t!==A[j]||V.includes(t))continue;let Z=A.map((a,i)=>i<j?[a,V[i]]:i===j?[a,t]:[a]);if(product(Z,S=>ok(U,S,outB)))outsY(T,A,Math.max(n,z+1),V.concat(t))}
 }
 second([],Math.max(nn,y+1))
 }
 }return {s:ct,frames:fs,B}
}

function isoFinal(o){
 let S=[o.I.map((e,j)=>[...new Set([e,o.T[j]])]),o.A.map((e,j)=>[...new Set([e,o.V[j]])])];let x=o.x,y=o.y;let rt=o.U.flatMap(t=>xy(t));
 if(o.U.length!==5||!o.U.every(t=>xy(t)[0]===xy(t)[1])||!rt.includes(x)||!rt.includes(y))return false;
 let eq=(P,Q)=>P.length===Q.length&&P.every(e=>Q.includes(e));
 for(let side of [0,1])for(let idx of [0,1])for(let z of rt)for(let a of rt)for(let b of rt){
 if(new Set([x,y,z,a,b]).size!==5)continue;let L=S[side],R=S[1-side];
 if(!eq(L[idx],[enc(x,y)])||!eq(L[1-idx],[enc(x,z),enc(y,z)]))continue;
 let ra=[enc(x,a),enc(y,b)],rb=[enc(x,b),enc(y,a)];if(eq(R[0],ra)&&eq(R[1],rb)||eq(R[1],ra)&&eq(R[0],rb))return true;
 }return false
}
let f=family(7)[7],a=[],b=[],h=[];
for(let k=0;k<=6;k++)a.push(stages(f,1,k).B.size)
for(let k=0;k<=5;k++){let r=makeframes(2,k,f);b.push(r.B?.size||0);let totals=r.s.slice(0,4);if(totals.length===1)totals=[0,0,0,0];h.push(totals);for(let o of r.frames)if(!isoFinal(o))throw Error('unrecognized final shape')}
if(a.join()!=='0,0,0,0,0,0,0'||b.join()!=='0,0,0,56,4,1'||JSON.stringify(h)!==JSON.stringify([[0,0,0,0],[0,0,0,0],[0,0,0,0],[30,83,22,0],[4,20,0,0],[1,16,12,4]]))throw Error(JSON.stringify([a,b,h]));console.log(JSON.stringify({single:a,double:b,frames:h}));
