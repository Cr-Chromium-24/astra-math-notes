'use strict';
// Independent radial type-family replay: generate connected atoms, then form multiset components.
// Canonicalization uses non-iterated degree/neighbor invariants and exact permutations.
// The edge-block check uses repeated articulation separation rather than Tarjan lowlink.
const ok=(x,m)=>{if(!x)throw Error(m)},ord=(a,b)=>a[0]-b[0]||a[1]-b[1],ek=(a,b)=>(a<b?a+','+b:b+','+a);
function normalize(E){
 const v=[...new Set(E.flat())].sort((a,b)=>a-b),mp=new Map(v.map((x,i)=>[x,i]));
 return E.map(([x,y])=>{x=mp.get(x);y=mp.get(y);return x<y?[x,y]:[y,x]}).sort(ord)
}
function graph(E,n=null){if(n===null)n=E.length?Math.max(...E.flat())+1:0;let adj=Array.from({length:n},()=>new Set),r=Array(n).fill(false);for(let [a,b]of E){if(a===b)r[a]=true;else{adj[a].add(b);adj[b].add(a)}}return{adj,r}}
function components(adj,vertices=null){let remaining=new Set(vertices===null?adj.map((_,i)=>i):vertices),out=[];while(remaining.size){let v=remaining.values().next().value,q=[v];remaining.delete(v);for(let u of q)for(let w of adj[u])if(remaining.delete(w))q.push(w);out.push(q)}return out}
const globalCache=new Map,atomCache=new Map;
function canonComponent(G,V){
 // Compact one component, use static vertex labels from degree/root and neighbor multiset.
 let m=V.length,idx=new Map(V.map((v,i)=>[v,i])),R=V.map(i=>G.r[i]?1:0),A=V.map(i=>{let mask=0;for(let j of G.adj[i])if(idx.has(j))mask|=1<<idx.get(j);return mask});
 let local=R.join('')+';'+A.join(',');if(atomCache.has(local))return atomCache.get(local);
 let degree=A.map(x=>{let k=0;while(x){x&=x-1;k++}return k});
 let cells=new Map;for(let i=0;i<m;i++){
 let neighbor=[];for(let j=0;j<m;j++)if(A[i]>>j&1)neighbor.push(10*R[j]+degree[j]);
 let k=[10*R[i]+degree[i],...neighbor.sort((a,b)=>a-b)].join(',');if(!cells.has(k))cells.set(k,[]);cells.get(k).push(i)
 }
 let groups=[...cells.entries()].sort((a,b)=>a[0].localeCompare(b[0])).map(a=>a[1]),best=null,path=[];
 // A transposition of equal-root twins is an automorphism of the whole component.
 function twin(i,j){return R[i]===R[j]&&((A[i]^A[j])&~((1<<i)|(1<<j)))===0}
 function group(k){
 if(k===groups.length){let key=path.map(i=>R[i]).join('')+'/';for(let i=0;i<m;i++)for(let j=0;j<i;j++)key+=(A[path[i]]>>path[j])&1;if(best===null||key<best)best=key;return}
 function perm(left){if(!left.length){group(k+1);return}for(let i=0;i<left.length;i++){if(left.slice(0,i).some(v=>twin(v,left[i])))continue;path.push(left[i]);perm(left.filter((_,j)=>i!==j));path.pop()}}
 perm(groups[k])}
 group(0);let key=m+':'+best;atomCache.set(local,key);return key
}
function canon(E){
 E=normalize(E);let sig=E.map(e=>e[0]*32+e[1]).join(',');
 if(globalCache.has(sig))return globalCache.get(sig);
 let G=graph(E),key=components(G.adj).map(v=>canonComponent(G,v)).sort().join('|');globalCache.set(sig,key);return key
}
function families(){
 let atoms=[[],[[[0,0]],[[0,1]]]],allAtoms=[];
 for(let t=2;t<=8;t++){let next=new Map;
 for(let E of atoms[t-1]){let S=new Set(E.map(e=>ek(...e))),n=Math.max(...E.flat())+1;
 for(let i=0;i<n;i++)for(let j=i;j<=n;j++)if(!S.has(ek(i,j))){let N=E.concat([[i,j]]),key=canon(N);if(!next.has(key))next.set(key,N)}}
 atoms.push([...next.values()])}
 for(let t=1;t<=8;t++)for(let E of atoms[t])allAtoms.push({t,E,n:Math.max(...E.flat())+1,key:canon(E)});
 allAtoms.sort((a,b)=>a.t-b.t||a.key.localeCompare(b.key));
 let results=Array.from({length:9},()=>[]);
 function descend(weight,first,E,n){results[weight].push(E);for(let i=first;i<allAtoms.length;i++){let a=allAtoms[i];if(weight+a.t>8)break;descend(weight+a.t,i,E.concat(a.E.map(([x,y])=>[x+n,y+n])),n+a.n)}}
 descend(0,0,[],0);
 for(let t=0;t<=8;t++)ok(new Set(results[t].map(canon)).size===results[t].length,'unique family '+t);
 return {results,atomCounts:atoms.map(x=>x.length),counts:results.map(x=>x.length)}
}
function three(adj,V){
 let color=new Map;
 function search(){if(color.size===V.length)return true;let chosen=-1,best=-1,options=[];
 for(let v of V)if(!color.has(v)){let used=new Set([...adj[v]].filter(w=>color.has(w)).map(w=>color.get(w))),sc=16*used.size+adj[v].size;if(sc>best){best=sc;chosen=v;options=[0,1,2].filter(c=>!used.has(c))}}
 for(let c of options){color.set(chosen,c);if(search())return true;color.delete(chosen)}return false}
 return search()
}
function good(G,strong){
 for(let C of components(G.adj)){
 if(C.every(x=>!G.r[x])){if(!three(G.adj,C))return false;continue}
 let V=new Set(C),change=true;
 while(change){change=false;for(let i of [...V])if(!G.r[i]&&[...G.adj[i]].filter(j=>V.has(j)).length<=1){V.delete(i);change=true}}
 if(V.size<=2)continue;
 if(strong&&V.size===3){let rooted=[...V].filter(i=>G.r[i]);if(rooted.length===2&&!G.adj[rooted[0]].has(rooted[1]))continue}
 return false
 }return true
}
function passes(E,strong){let G=graph(normalize(E));if(good(G,strong))return true;let n=G.r.length;
 for(let i=0;i<n;i++){let A=G.adj.map(x=>new Set(x));for(let j=0;j<n;j++)if(i!==j){if(A[i].has(j)){A[i].delete(j);A[j].delete(i)}else{A[i].add(j);A[j].add(i)}}if(good({adj:A,r:G.r},strong))return true}
 return false
}
function bip(adj,V=null){let vertices=V||new Set(adj.map((_,i)=>i)),color=new Map;for(let v of vertices)if(!color.has(v)){let q=[v];color.set(v,0);for(let i of q)for(let j of adj[i])if(vertices.has(j)){if(!color.has(j)){color.set(j,1-color.get(i));q.push(j)}else if(color.get(j)===color.get(i))return false}}return true}
function blockNonBip(adj,a,b){
 if(!adj[a].has(b))return false;
 let start=components(adj).find(v=>v.includes(a));ok(start.includes(b),'edge connected');let V=new Set(start),changed=true;
 // Any cycle through a,b stays within the side of each articulation containing the edge.
 // Peel all other sides exactly, using a separate articulation-by-deletion routine.
 while(changed){changed=false;for(let v of V){
  let w=v===a?b:a,allow=new Set(V);allow.delete(v);let seen=new Set([w]),q=[w];
  for(let i of q)for(let j of adj[i])if(allow.has(j)&&!seen.has(j)){seen.add(j);q.push(j)}
  if(seen.size!==allow.size){ok(v===b||seen.has(b),'required edge in kept side');seen.add(v);V=seen;changed=true;break}
 }}
 return !bip(adj,V)
}
function replacements(variants,i,allowed,old=false){
 let fixed=variants.map(E=>E.filter((_,j)=>j!==i)),V=[...new Set((old?fixed:variants).flat(2))].sort((a,b)=>a-b);
 let f=V.length?Math.max(...V)+1:0,n=V.length,lab=V.concat([f,f+1]),types=[];
 let excludes=fixed.map(F=>new Set(F.map(e=>ek(...e))));
 for(let j=0;j<=n;j++)for(let k=j+1;k<=n+1;k++){
 // All old/old, old/fresh, fresh/fresh orbit types (not both fresh representatives independently).
 if(j<n&&k===n+1)continue;
 let x=lab[j],y=lab[k];if(fixed.every((F,l)=>!excludes[l].has(ek(x,y))&&allowed.has(canon(F.concat([[x,y]])))))types.push([x,y])
 }
 return{V,f,types}
}
function expand(R,old=false){
 let fresh=old?3:2*R.V.length+4,lab=R.V.concat(Array.from({length:fresh},(_,i)=>R.f+i)),n=R.V.length,A=lab.map(()=>new Set),allowed=new Set(R.types.map(e=>ek(...e)));
 for(let i=0;i<lab.length;i++)for(let j=i+1;j<lab.length;j++){let x=i<n?lab[i]:R.f,y=j<n?lab[j]:(i<n?R.f:R.f+1);if(allowed.has(ek(x,y))){A[i].add(j);A[j].add(i)}}
 return{A,lab};
}
function checkReplacement(R,e=null,old=false){let {A,lab}=expand(R,old);return old?!bip(A):blockNonBip(A,lab.indexOf(e[0]),lab.indexOf(e[1]))}
function stage(B,kind){
 const allowed=new Set(B.map(canon));let out=[],checks=0,removed=0;
 for(let E of B){let good=true,indices=E.flatMap(([a,b],i)=>a!==b?[i]:[]);
 for(let i of indices){
  let R=replacements([E],i,allowed,kind===0);
  if(kind===2){let kept=[];
   for(let x of R.types){let V=E.map((e,j)=>j===i?x:e),t=true;
    for(let j of indices)if(j!==i){checks++;let P=replacements([E,V],j,allowed);if(!checkReplacement(P,E[j])){t=false;break}}
    if(t)kept.push(x);else removed++
   }
   R={...R,types:kept};if(!checkReplacement(R,E[i])){good=false;break}
  }else{checks++;if(!checkReplacement(R,E[i],kind===0)){good=false;break}}
 }
 if(good)out.push(E)}
 return{out,checks,removed}
}
function stabilize(B,kind){
 let sizes=[B.length],stats=[];
 while(B.length){let r=stage(B,kind);stats.push([B.length,r.out.length,r.checks,r.removed]);if(r.out.length===B.length)break;B=r.out;sizes.push(B.length)}
 return{B,sizes,stats}
}
const F=families();ok(F.counts.join(',')==='1,2,5,14,38,107,318,972,3111','connected-atom family count');console.log(JSON.stringify({counts:F.counts,atoms:F.atomCounts}));
let old7=stabilize(F.results[7].filter(E=>!passes(E,false)),0);ok(old7.sizes.join(',')==='147,70,31,12,4,0','rank7 regression');console.log(JSON.stringify({old7:old7.sizes}));
let old=stabilize(F.results[8].filter(E=>!passes(E,false)),0);ok(old.sizes.join(',')==='870,622,413,265,188,169,166','old8 stages');console.log(JSON.stringify({old8:old.sizes,stats:old.stats}));
let strong=stabilize(old.B.filter(E=>!passes(E,true)),1);ok(strong.sizes.join(',')==='142,120,101,88,75,61,54','block8 stages');console.log(JSON.stringify({block:strong.sizes,stats:strong.stats}));
let pair=stabilize(strong.B,2);ok(pair.sizes.join(',')==='54,13,3','pair8 stages');let terminal=pair.B.map(normalize);
ok(terminal.length===3&&terminal.every(E=>new Set(E.flat()).size===5&&E.filter(([a,b])=>a===b).length===5),'terminal support root counts');
let expected=[[[0,0],[0,1],[0,2],[1,1],[1,2],[2,2],[3,3],[4,4]],[[0,0],[0,1],[0,2],[1,1],[1,3],[2,2],[3,3],[4,4]],[[0,0],[0,1],[0,2],[1,1],[2,2],[3,3],[3,4],[4,4]]];
ok(terminal.map(canon).sort().join(';')===expected.map(canon).sort().join(';'),'terminal exact shapes');
let tris=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tris.push(new Set([ek(i,j),ek(i,k),ek(j,k)]));
let count=0;for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)for(let k=j+1;k<tris.length;k++)if(new Set([...tris[i],...tris[j],...tris[k]]).size===9)count++;
ok(count===0,'K5 no disjoint triangles');console.log(JSON.stringify({pair:pair.sizes,stats:pair.stats,terminal,triplePacking:count,pass:true}));
