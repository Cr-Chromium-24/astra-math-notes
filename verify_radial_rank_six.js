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
function step(B){let keys=new Set(B.map(ky)),keep=[],elim=[];
for(let E of B){let removed=false;for(let i=0;i<E.length;i++)if(E[i][0]!=E[i][1]){
let rest=E.filter((_,j)=>j!=i),labels=[...new Set(rest.flat())];let fresh=Math.max(...E.flat())+1;labels.push(fresh,fresh+1,fresh+2);let adj=labels.map(()=>labels.map(()=>0));
for(let u=0;u<labels.length;u++)for(let v=u+1;v<labels.length;v++){let x=labels[u],y=labels[v];if(rest.some(([a,b])=>x==a&&y==b||x==b&&y==a))continue;if(keys.has(ky([...rest,[x,y]])))adj[u][v]=adj[v][u]=1}if(bip(adj)){removed=true;elim.push([E,E[i]]);break}}
if(!removed)keep.push(E)}return {keep,elim}}

function main(){
 let F=family(6), counts=F.map(f=>f.size), B=[], badcounts=[];
 for(let t=0;t<=6;t++){
   const bad=[...F[t].values()].filter(({M,R})=>test(M,R)===null).map(({M,R})=>edges(M,R));
   badcounts.push(bad.length);if(t===6)B=bad;
 }
 const rounds=[B.length];while(B.length){let {keep}=step(B);if(keep.length===B.length)break;B=keep;rounds.push(B.length)}
 const result={counts,badcounts,rounds};
 if(JSON.stringify(counts)!=="[1,2,5,14,38,107,318]"||JSON.stringify(badcounts)!=="[0,0,0,0,0,0,18]"||JSON.stringify(rounds)!=="[18,3,0]")throw Error('unexpected result');
 return result}
console.log(JSON.stringify(main()));

