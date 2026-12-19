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

function auQ(q,config,Q6,P6,dropOutside=false){let k=config.length;
let tests=[];for(let m=0;m<(1<<k);m++){let ids=[];for(let i=0;i<k;i++)if(m>>i&1)ids.push(i);if(ids.length>=q&&ids.length<=q+1&&ids.reduce((v,i)=>v^config[i],0)==((1<<q)-1))tests.push(ids)}
let result={reps:0,keep:0,example:null,base:P6.length};
for(let [E,P] of P6){let F=E.filter((_,i)=>!P.includes(i)),pair0=P.map(i=>E[i]);let base=[...new Set(F.flat())],X=[...new Set([...base,...pair0.flat()])];
let norm=e=>e.map(v=>X.indexOf(v)).sort((a,b)=>a-b);F=F.map(norm);pair0=pair0.map(norm);let nF=base.length,n0=X.length;
let encode=(x,y)=>32*Math.min(x,y)+Math.max(x,y);let fd=F.map(e=>encode(...e)),st=pair0.map(e=>encode(...e)),cache={},raw=new Map;
function shape(es){let rk=es.join();if(raw.has(rk))return raw.get(rk);let t=es.length;if(t!=q&&t!=q+1)throw Error('t');let a=es.map(e=>[e>>5,e%32]),map=new Map(),next=nF,alias=a.map(e=>e.map(x=>{if(x<nF)return x;if(!map.has(x))map.set(x,next++);return map.get(x)}));let key=JSON.stringify(alias);if(!(key in cache)){let valid=t==q?Q6.has(ck([...F,...alias],Array.from({length:q},(_,i)=>6-q+i))):false;if(t==q+1){let {M,R}=mr([...F,...alias]);valid=test(M,R)==null}cache[key]=valid}raw.set(rk,cache[key]);return cache[key]}
function ok(st){return tests.every(ids=>ids.some(i=>st[i]==null)||shape(ids.map(i=>st[i])))}
function expand(n){let arr=[];for(let x=0;x<=n;x++)for(let y=x;y<=n+(x==n?1:0);y++)arr.push(encode(x,y));return arr}
function spanB(list){let S=new Map;function reduce(x){while(x){let i=x.toString(2).length-1;if(!S.has(i))break;x^=S.get(i)}return x}for(let x of list){x=reduce(x);if(x)S.set(x.toString(2).length-1,x)}return reduce}
function finish(st,n){result.reps++;let used=[...fd,...st];let mom=(e)=>{let x=e>>5,y=e%32;return (1<<Math.min(n,x))^(1<<Math.min(n,y))^(1<<(n+1))};if(n>28)throw Error("label bound");let rhs=0n,L=[],tags=n+2;let emb=(w,c)=>{let v=0n;for(let i=0;i<(dropOutside?q:q+1);i++)if((c>>i)&1)v^=BigInt(w)<<(BigInt(tags*i));return v};
for(let i=0;i<k;i++){rhs^=emb(mom(st[i]),config[i]);let opt=new Set();for(let e of expand(n)){if(used.includes(e))continue;let rep=st.slice();rep[i]=e;if(ok(rep))opt.add(mom(e))}for(let w of opt)L.push(emb(w,config[i]))}
rhs^=emb(1<<(n+1),(1<<q)-1);if(spanB(L)(rhs)==0n){result.keep++;(result.example??=[]).push({F:F.map(x=>x.slice()),st:st.slice(),n})}}
function dfs(st,n){if(!ok(st))return;if(st.length==k){finish(st,n);return}for(let e of expand(n)){if(fd.includes(e)||st.includes(e))continue;let z=[...st,e];dfs(z,Math.max(n,1+(e%32)))}}
dfs(st,n0);
}return result}

function step(B){let keys=new Set(B.map(ky)),keep=[],elim=[];
for(let E of B){let removed=false;for(let i=0;i<E.length;i++)if(E[i][0]!=E[i][1]){
let rest=E.filter((_,j)=>j!=i),labels=[...new Set(rest.flat())];let fresh=Math.max(...E.flat())+1;labels.push(fresh,fresh+1,fresh+2);let adj=labels.map(()=>labels.map(()=>0));
for(let u=0;u<labels.length;u++)for(let v=u+1;v<labels.length;v++){let x=labels[u],y=labels[v];if(rest.some(([a,b])=>x==a&&y==b||x==b&&y==a))continue;if(keys.has(ky([...rest,[x,y]])))adj[u][v]=adj[v][u]=1}if(bip(adj)){removed=true;elim.push([E,E[i]]);break}}
if(!removed)keep.push(E)}return {keep,elim}}


function main(){let F=family(7),b=[...F[7].values()].filter(({M,R})=>test(M,R)==null).map(({M,R})=>edges(M,R)),round7=[b.length];while(b.length){let x=step(b).keep;if(x.length==b.length)break;b=x;round7.push(b.length)}
let rootlessBad=[...F[6].values()].filter(({M,R})=>!R.some(Boolean)&&test(M,R)==null).length;let result={rank7all:[F[7].size,round7],rootlessBad,tables:[]};
for(let q of [3,4,5]){let m=mp(q),Q6=new Set(m.examples.map(([E,P])=>ck(E,P))),incols=Array.from({length:q},(_,i)=>1<<i),star=incols.concat(incols.map(i=>(1<<q)+i)),charts=q==3?[star,star.concat(8),[1,2,4,11,13,14,8]]:[star];
for(let config of charts){let r=auQ(q,config,Q6,m.examples,q>=4);result.tables.push([q,m.rounds,r.reps,r.keep])}}
return result}

const result=main();const expected={"rank7all":[972,[147,70,31,12,4,0]],"rootlessBad":0,"tables":[[3,[244,78,54],540,0],[3,[244,78,54],1192,0],[3,[244,78,54],0,0],[4,[189,89,80],43,0],[5,[80,56],0,0]]};
if(JSON.stringify(result)!==JSON.stringify(expected))throw Error("replay mismatch: "+JSON.stringify(result));
console.log(JSON.stringify(result));
