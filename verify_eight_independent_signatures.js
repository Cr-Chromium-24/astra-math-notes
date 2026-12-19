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


function threeOdd(){
 const summary=[];
 const edge=(x,y)=>x<y?(1<<x)|(1<<y):(1<<y)|(1<<x);
 function edges(c){return c.map((a,i)=>edge(a,c[(i+1)%c.length]))}
 function maskBip(G){let sign=G.map(()=>-1);for(let v=0;v<G.length;v++)if(sign[v]<0){sign[v]=0;let Q=[v];for(let i=0;i<Q.length;i++)for(let j=0;j<G.length;j++)if((G[Q[i]]>>j)&1){if(sign[j]<0){sign[j]=1-sign[Q[i]];Q.push(j)}else if(sign[j]===sign[Q[i]])return false}}return true}
 for(let m of [3,5,7])for(let n of [3,5,7])if(m<=n){
 let A=edges(Array.from({length:m},(_,i)=>i)), tot=0,nonbip=0;
 function examine(w,k){let B=edges(w),old=new Set([...A,...B]);if(old.size!==m+n)return;
 let ab=[];for(let a of A)for(let b of B)if(!(a&b))ab.push(a|b);
 if(!ab.length)throw Error("two odd classes have no disjoint pair");
 // One fresh vertex is enough: all fresh vertices are pairwise nonadjacent twins.
 let G=Array(k+1).fill(0);for(let i=0;i<k;i++)for(let j=i+1;j<=k;j++){let e=edge(i,j);if(old.has(e)||ab.some(p=>!(p&e)))continue;G[i]|=1<<j;G[j]|=1<<i}
 tot++;if(!maskBip(G)){nonbip++;if(nonbip<=2)console.log("witness",m,n,w,G)}
 }
 function rec(w,used,k){if(w.length===n){examine(w,k);return}for(let i=1;i<m;i++)if(!used.has(i)&&!A.includes(edge(w.at(-1),i))){used.add(i);w.push(i);rec(w,used,k);w.pop();used.delete(i)}
 w.push(k);rec(w,used,k+1);w.pop()}
 examine(Array.from({length:n},(_,i)=>m+i),m+n);rec([0],new Set([0]),m);
 summary.push([m,n,tot,nonbip])}
 return summary
}



const ec=(x,y)=>(y>=64||x>=64?(()=>{throw Error("edge-code overflow")})():Math.min(x,y)*64+Math.max(x,y)), dec=t=>[t>>6,t%64];
function baseK(F,K){let B=[...F.values()].filter(({M,R})=>R.reduce((a,b)=>a+b)===K&&test(M,R)===null).map(({M,R})=>edges(M,R));while(B.length){let N=step(B).keep;if(N.length===B.length)break;B=N}return B}
function solver(B,K,max,mode){
let S=new Set(B.map(ky)),cache=new Map;const roots=Array.from({length:K},(_,i)=>[i,i]);let skip=-1,skipsums=[];let branches=0,all=0,partial=0,canout=new Map;
function valid(E){let M=new Map(),c=0,d=K;let k=E.flatMap(t=>dec(t).map(x=>{if(!M.has(x))M.set(x,x<K?c++:d++);return M.get(x)})).join();if(!cache.has(k)){let A=roots.concat(E.map(dec));cache.set(k,S.has(ky(A)))}return cache.get(k)}
function cycOK(es){let key=JSON.stringify(es.map(l=>l.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]));canout.set(key,es)}
function hasMatching(sets,X=new Set,at=0){if(at===sets.length)return true;for(let t of sets[at]){let [x,y]=dec(t);if(!X.has(x)&&!X.has(y)&&hasMatching(sets,new Set([...X,x,y]),at+1))return true}return false}
function dfs(es,f,n){if(skip>=0&&hasMatching(es.filter((_,j)=>j!==skip)))return;
 branches++;
 if(f.every(Boolean)){all++;cycOK(es);return}
 let used=new Set(es.flat()),raw=[];
 for(let i=0;i<es.length;i++)if(!f[i]){
 let [u,v]=dec(es[i][0]);let tests=[[]];for(let j=0;j<es.length;j++)if(j!==i)tests=tests.flatMap(l=>es[j].map(t=>l.concat(t)));
 function allowed(x,y){let e=ec(x,y);if(used.has(e))return false;if(skip>=0&&i!==skip){let trial=es.slice();trial[i]=[e];if(hasMatching(trial.filter((_,j)=>j!==skip)))return false}return tests.every(t=>valid(t.concat(e)))}
 let g=Array.from({length:n+2},()=>Array(n+2).fill(false));for(let x=0;x<n+2;x++)for(let y=x+1;y<n+2;y++)g[x][y]=g[y][x]=allowed(x,y);
 function adj(x,y){return x===y?false:g[x<n?x:n][y<n?y:x<n?n:n+1]}
 let gg=Array.from({length:n+3},(_,x)=>Array.from({length:n+3},(_,y)=>adj(x,y)));gg[u][v]=gg[v][u]=true;if(mode!=="four"&&bip(gg))return;
 if(mode!=="four"&&f.filter(b=>!b).length===1){all++;cycOK(es);return}
 if(skip===i)continue;let ans=[],large=false;
 function grow(w,c,p){if(large)return;if(w.length>=3&&w.length%2&&adj(w.at(-1),u)){ans.push([p.concat(ec(w.at(-1),u)),c]);if(ans.length>2000){large=true;return}}
 if(w.length===max)return;for(let t=0;t<=c;t++)if(!w.includes(t)&&adj(w.at(-1),t))grow(w.concat(t),Math.max(c,t+1),p.concat(ec(t,w.at(-1))))}
 grow([u,v],n,[ec(u,v)]);if(!ans.length)return;raw.push([i,ans,large])
 }
 raw.sort((a,b)=>a[1].length-b[1].length);let [i,ls,large]=raw[0];if(large)throw Error("incomplete selected candidate list");
 for(let [cycle,c] of ls){let ns=es.slice(),ff=f.slice();ns[i]=cycle;ff[i]=true;dfs(ns,ff,c)}
}
for(let idx=0;idx<B.length;idx++){let E=B[idx],r=E.filter(([x,y])=>x===y).flatMap(([x,y])=>x),X=[...new Set([...r,...E.flat()])],cross=E.filter(([x,y])=>x!==y).map(([x,y])=>[ec(X.indexOf(x),X.indexOf(y))]);if(mode==="long"){for(skip=0;skip<cross.length;skip++)dfs(cross,cross.map(()=>false),X.length)}else dfs(cross,cross.map(()=>false),X.length);}
return {branches,all,partial,cache:cache.size,examples:[...canout.values()]}
}
let T=threeOdd(),expected=[[3,3,2,0],[3,5,6,0],[3,7,16,0],[5,5,48,0],[5,7,278,0],[7,7,3274,0]];if(JSON.stringify(T)!==JSON.stringify(expected))throw Error("cycle table");
let F=family(8)[8],layers=[],four,three;for(let k=0;k<=8;k++){let B=baseK(F,k);layers.push(B.length);if(k===4)four=B;if(k===3)three=B}
if(layers.join()!=="0,0,0,107,49,10,0,0,0")throw Error('bad stable layers '+layers);
let r=solver(four,4,11,"four");for(let es of r.examples){let C=es.map(s=>[...new Set(s.flatMap(dec))]);if(!C.every(c=>c.length===3&&c.filter(x=>x<4).length===2))throw Error('bad triple');let deg=Array(6).fill(0);for(let c of C)for(let p of c)deg[p]++;if(deg.join()!=='2,2,2,2,2,2')throw Error('inc');for(let i=0;i<4;i++)for(let j=i+1;j<4;j++)if(C[i].filter(x=>C[j].includes(x)).length!==1)throw Error('pair')}
if(r.branches!==7795||r.all!==22||r.partial)throw Error('four-class audit');let s=solver(three,3,15,"short"),l=solver(three,3,11,"long");if(s.branches!==12478||s.all||s.partial||l.branches!==30958||l.all||l.partial)throw Error("five-cycle panels");console.log(JSON.stringify({T,layers,four:[r.branches,r.all],fiveShort:[s.branches,s.all],fiveLong:[l.branches,l.all]}));
