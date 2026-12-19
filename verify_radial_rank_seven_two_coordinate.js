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
return alive.size<=2;})}
function test(M,R){if(good(M,R))return -1;for(let i=0;i<M.length;i++){let T=M.map((row,j)=>row.map((v,k)=>j!=k&&(j==i||k==i)?1-v:v));if(good(T,R))return i}return null}
function edges(M,R){let e=[];for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++)if(i==j?R[i]:M[i][j])e.push([i,j]);return e}
function mr(E){let labels=[...new Set(E.flat())].sort((a,b)=>a-b);let n=labels.length,M=Array.from({length:n},()=>Array(n).fill(0)),R=Array(n).fill(0);
for(let [x,y] of E){let i=labels.indexOf(x),j=labels.indexOf(y);if(x==y)R[i]=1;else M[i][j]=M[j][i]=1}return {M,R}}
function ky(E){let {M,R}=mr(E);return canon(M,R)}
function bip(adj){let c=adj.map(()=>-1);for(let v=0;v<c.length;v++)if(c[v]<0){c[v]=0;let q=[v];for(let t=0;t<q.length;t++)for(let u=0;u<c.length;u++)if(adj[q[t]][u]){if(c[u]<0){c[u]=1-c[q[t]];q.push(u)}else if(c[u]==c[q[t]])return false}}return true}
function ck(E,P){let X=[...new Set(E.flat())];let A=E.filter((_,i)=>P.includes(i)),U=E.filter((_,i)=>!P.includes(i));function perm(xs){if(xs.length==0)return [[]];return xs.flatMap(i=>perm(xs.filter(j=>i!=j)).map(t=>[i,...t]))}
// Canonicalize once by attaching distinct fixed decorations for wildcard edges via subdividing? Instead compute min flagged word among degree/loop/wilddegree groups, entire graph small
let n=X.length;let W=X.map(x=>X.map(y=>{let i=E.findIndex(([a,b])=>(x==a&&y==b)||(y==a&&x==b));return i<0?0:P.includes(i)?2:1}));let gr={};for(let i=0;i<n;i++){let key=[W[i][i],W[i].filter(x=>x===1).length,W[i].filter(x=>x===2).length].join();(gr[key]??=[]).push(i)}
let rows=[[]];for(let k of Object.keys(gr).sort())rows=rows.flatMap(p=>perm(gr[k]).map(x=>p.concat(x)));return rows.map(p=>p.flatMap((x,i)=>p.slice(0,i+1).map(y=>W[x][y])).join('')).sort()[0];}
function mp(q){let Ebad=[...family(6)[6].values()].filter(({M,R})=>test(M,R)==null).map(({M,R})=>edges(M,R));let B=new Map;for(let E of Ebad)for(let m=0;m<64;m++){let P=E.flatMap((e,i)=>m>>i&1?[i]:[]);if(P.length==q)B.set(ck(E,P),[E,P])}
let rounds=[B.size];let keyCache=new Map;function fast(E,P){let k=JSON.stringify([E,P]);if(!keyCache.has(k))keyCache.set(k,ck(E,P));return keyCache.get(k)}
for(;;){let next=new Map;for(let [k,[E,P]] of B){let ok=true;for(let i=0;i<6;i++)if(!P.includes(i)&&E[i][0]!=E[i][1]){let rest=E.filter((_,j)=>j!=i),lab=[...new Set(rest.flat())],f=Math.max(...E.flat())+1;lab.push(f,f+1,f+2);let adj=lab.map(()=>lab.map(()=>0));for(let a=0;a<lab.length;a++)for(let b=a+1;b<lab.length;b++){let x=lab[a],y=lab[b];if(rest.some(([v,w])=>(v==x&&w==y)||(v==y&&w==x)))continue;let t=E.slice();t[i]=[x,y];if(B.has(fast(t,P)))adj[a][b]=adj[b][a]=1}if(bip(adj)){ok=false;break}}
if(ok)next.set(k,[E,P])}if(next.size==B.size)break;B=next;rounds.push(B.size)}return {rounds,examples:[...B.values()]}}

function audit(config,Q6,P6){let k=config.length;
let two=[],three=[];for(let i=0;i<k;i++)for(let j=0;j<i;j++){if((config[i]^config[j])==1)two.push([i,j]);for(let h=0;h<j;h++)if((config[i]^config[j]^config[h])==1)three.push([i,j,h])}
let result={reps:0,keep:0,example:null,base:P6.length};
for(let [E,P] of P6){let F=E.filter((_,i)=>!P.includes(i)),pair0=P.map(i=>E[i]);let base=[...new Set(F.flat())],X=[...new Set([...base,...pair0.flat()])];
let norm=e=>e.map(v=>X.indexOf(v)).sort((a,b)=>a-b);F=F.map(norm);pair0=pair0.map(norm);let nF=base.length,n0=X.length;
let encode=(x,y)=>32*Math.min(x,y)+Math.max(x,y);let fd=F.map(e=>encode(...e)),st=pair0.map(e=>encode(...e)),cache={};
function shape(es){let t=es.length;if(t!=2&&t!=3)throw Error('t');let a=es.map(e=>[e>>5,e%32]),map=new Map(),next=nF,alias=a.map(e=>e.map(x=>{if(x<nF)return x;if(!map.has(x))map.set(x,next++);return map.get(x)}));let key=JSON.stringify(alias);if(!(key in cache)){let valid=t==2?Q6.has(ck([...F,...alias],[4,5])):false;if(t==3){let {M,R}=mr([...F,...alias]);valid=test(M,R)==null}cache[key]=valid}return cache[key]}
let tests=[...two,...three];function ok(st){return tests.every(ids=>ids.some(i=>st[i]==null)||shape(ids.map(i=>st[i])))}
function expand(n){let arr=[];for(let x=0;x<=n;x++)for(let y=x;y<=n+(x==n?1:0);y++)arr.push(encode(x,y));return arr}
function spanB(list){let S=new Map;function reduce(x){while(x){let i=x.toString(2).length-1;if(!S.has(i))break;x^=S.get(i)}return x}for(let x of list){x=reduce(x);if(x)S.set(x.toString(2).length-1,x)}return reduce}
function finish(st,n){result.reps++;let used=[...fd,...st];let mom=(e)=>{let x=e>>5,y=e%32;return (1<<Math.min(n,x))^(1<<Math.min(n,y))^(1<<(n+1))};let rhs=0n,L=[],tags=n+2;let emb=(w,c)=>{let v=0n;for(let i=0;i<3;i++)if((c>>i)&1)v^=BigInt(w)<<(BigInt(tags*i));return v};
for(let i=0;i<k;i++){rhs^=emb(mom(st[i]),config[i]);let opt=new Set();for(let e of expand(n)){if(used.includes(e))continue;let rep=st.slice();rep[i]=e;if(ok(rep))opt.add(mom(e))}for(let w of opt)L.push(emb(w,config[i]))}
rhs^=emb(1<<(n+1),1);if(spanB(L)(rhs)==0n){result.keep++;(result.example??=[]).push({F:F.map(x=>x.slice()),st:st.slice(),n})}}
function dfs(st,n){if(!ok(st))return;if(st.length==k){finish(st,n);return}for(let e of expand(n)){if(fd.includes(e)||st.includes(e))continue;let z=[...st,e];dfs(z,Math.max(n,1+(e%32)))}}
dfs(st,n0);dfs(st.slice().reverse(),n0);
}return result}

function fkey(F,S){let X=[...new Set([...F.flat(),...S.flatMap(e=>[e>>5,e%32])])],T=X.map(x=>X.map(y=>{let e=32*Math.min(x,y)+Math.max(x,y),i=S.indexOf(e);return i>=0?i+2:F.some(([a,b])=>e==32*a+b)?1:0}));
let gr={};for(let i=0;i<X.length;i++){let z=T[i][i]+':'+T[i].slice().sort().join('');(gr[z]??=[]).push(i)};function perms(xs){return !xs.length?[[]]:xs.flatMap(x=>perms(xs.filter(y=>y!=x)).map(ys=>[x,...ys]))};let r=[[]];for(let k of Object.keys(gr).sort())r=r.flatMap(a=>perms(gr[k]).map(b=>[...a,...b]));return r.map(p=>p.flatMap((x,i)=>p.slice(0,i+1).map(y=>T[x][y])).join('')).sort()[0]}
function prune(config,reps){let B=new Map;for(let {F,st,n} of reps??[])B.set(fkey(F,st),{F,st,n});let rounds=[B.size];
function add(S,x){while(x){let i=x.toString(2).length-1;if(!S.has(i)){S.set(i,x);return false}x^=S.get(i)}return true}
while(B.size){let N=new Map;for(let [key,{F,st,n}] of B){let L=new Map,fd=F.map(([a,b])=>32*a+b),tags=n+2;
let emb=(e,c)=>{let w=(1<<(n+1))^(1<<Math.min(n,e>>5))^(1<<Math.min(n,e%32)),v=0n;for(let i=0;i<3;i++)if(c>>i&1)v^=BigInt(w)<<BigInt(i*tags);return v};
let rhs=BigInt(1<<(n+1));for(let i=0;i<config.length;i++)rhs^=emb(st[i],config[i]);for(let i=0;i<config.length;i++)for(let a=0;a<=n;a++)for(let b=a;b<=n+(a==n?1:0);b++){let e=32*a+b;if(st.includes(e)||fd.includes(e))continue;let S=st.slice();S[i]=e;if(B.has(fkey(F,S)))add(L,emb(e,config[i]))}
if(add(L,rhs))N.set(key,{F,st,n})}if(N.size==B.size)break;B=N;rounds.push(B.size)}
return {rounds,ex:[...B.values()].slice(0,1)}}

function main(){let F=family(6),bad=[...F[6].values()].filter(({M,R})=>test(M,R)==null).length,u=mp(1),v=mp(2),Q=new Set(v.examples.map(([E,P])=>ck(E,P)));
let out={unflagged:[F[6].size,bad],wildOne:u.rounds,wildTwo:v.rounds,panels:[]};
for(let cfg of [[2,3,4,5],[2,3,4,5,6],[2,3,4,5,6,7]]){let a=audit(cfg,Q,v.examples),b=prune(cfg,a.example);out.panels.push({signatures:cfg.length,frames:a.reps,first:a.keep,rounds:b.rounds})}
return out}
const result = main();
const expected={"unflagged":[318,18],"wildOne":[80,13,0],"wildTwo":[189,43,15],"panels":[{"signatures":4,"frames":512,"first":0,"rounds":[0]},{"signatures":5,"frames":2716,"first":28,"rounds":[14,0]},{"signatures":6,"frames":1392,"first":0,"rounds":[0]}]};
if(JSON.stringify(result)!==JSON.stringify(expected)) throw Error("replay mismatch");
console.log(JSON.stringify(result));
