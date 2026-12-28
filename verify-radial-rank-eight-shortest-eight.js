
function mr(E){let labels=[...new Set(E.flat())].sort((a,b)=>a-b),idx=new Map(labels.map((x,i)=>[x,i])),n=labels.length,M=Array.from({length:n},()=>Array(n).fill(0)),R=Array(n).fill(0);
for(let [x,y]of E){let i=idx.get(x),j=idx.get(y);if(i===j)R[i]=1;else M[i][j]=M[j][i]=1}return {M,R}}
function edgeList(M,R){let E=[];for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++)if(i===j?R[i]:M[i][j])E.push([i,j]);return E}
function components(M,R){let seen=new Set,out=[];for(let v=0;v<M.length;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let u of q)for(let j=0;j<M.length;j++)if(M[u][j]&&!seen.has(j)){q.push(j);seen.add(j)}out.push({M:q.map(i=>q.map(j=>M[i][j])),R:q.map(i=>R[i])})}return out}
function canonOne(M,R){
 let n=M.length,assign=keys=>{let sorted=[...new Set(keys)].sort(),mp=new Map(sorted.map((x,i)=>[x,i]));return keys.map(x=>mp.get(x))},C=assign(R.map((r,i)=>r+','+M[i].reduce((a,b)=>a+b,0)));
 for(;;){let D=assign(C.map((c,i)=>c.toString().padStart(2,'0')+'|'+C.map((_,j)=>M[i][j]?C[j]:-1).filter(x=>x>=0).sort((a,b)=>a-b).join(',')));if(new Set(D).size===new Set(C).size){C=D;break}C=D}
 let cells=Array.from({length:Math.max(...C)+1},()=>[]);for(let i=0;i<n;i++)cells[C[i]].push(i);
 let best=null;
 const twin=(x,y)=>R[x]===R[y]&&M[x].every((v,j)=>j===x||j===y||v===M[y][j]);
 function go(i,ord){if(i===cells.length){let key=ord.map(x=>R[x]).join('')+'|'+ord.flatMap((x,j)=>ord.slice(0,j).map(y=>M[x][y])).join('');if(best===null||key<best)best=key;return}
 function perm(rem,p){if(!rem.length){go(i+1,ord.concat(p));return}for(let z=0;z<rem.length;z++){if(rem.slice(0,z).some(w=>twin(w,rem[z])))continue;perm(rem.filter((_,j)=>j!==z),p.concat(rem[z]))}}perm(cells[i],[])}
 go(0,[]);return best;
}
function canon(E){let {M,R}=mr(E);return components(M,R).map(c=>canonOne(c.M,c.R)).sort().join(';')}
function family(k){let F=new Map([['',[]]]),counts=[1];for(let t=1;t<=k;t++){let G=new Map;for(let E of F.values()){let n=E.length?Math.max(...E.flat())+1:0,S=new Set(E.map(e=>e.join(',')));
 for(let i=0;i<=n;i++)for(let j=i;j<=n+(i===n?1:0);j++){if(S.has([i,j].join(',')))continue;let H=[...E,[i,j]],key=canon(H);if(!G.has(key))G.set(key,H)}}F=G;counts.push(F.size);console.log(JSON.stringify({t,count:F.size}))}return {F,counts}}
function three(M){let n=M.length,order=Array.from({length:n},(_,i)=>i).sort((a,b)=>M[b].reduce((x,y)=>x+y,0)-M[a].reduce((x,y)=>x+y,0)),colors=Array(n).fill(-1);function go(k){if(k===n)return true;let i=order[k],banned=0;for(let j=0;j<n;j++)if(M[i][j]&&colors[j]>=0)banned|=1<<colors[j];for(let c=0;c<3;c++)if(!(banned>>c&1)){colors[i]=c;if(go(k+1))return true;colors[i]=-1}return false}return go(0)}
function sufficient(M,R){return components(M,R).every(({M,R})=>{if(!R.some(Boolean))return three(M);let alive=new Set(R.map((_,i)=>i));for(;;){let old=alive.size;for(let i of alive)if(!R[i]&&[...alive].reduce((s,j)=>s+M[i][j],0)<=1)alive.delete(i);if(alive.size===old)break}return alive.size<=2})}
function test(E){let {M,R}=mr(E);if(sufficient(M,R))return true;for(let u=0;u<M.length;u++){let G=M.map((r,i)=>r.map((v,j)=>i!==j&&(i===u||j===u)?1-v:v));if(sufficient(G,R))return true}return false}
function bip(A){let col=Array(A.length).fill(-1);for(let i=0;i<A.length;i++)if(col[i]<0){col[i]=0;let q=[i];for(let x of q)for(let y=0;y<A.length;y++)if(A[x][y]){if(col[y]<0){col[y]=1-col[x];q.push(y)}else if(col[y]===col[x])return false}}return true}
function prune(B){let keys=new Set(B.map(canon)),cache=new Map,next=[],witnesses=0,checks=0;for(let E of B){let survive=true;for(let i=0;i<E.length;i++)if(E[i][0]!==E[i][1]){let F=E.filter((_,j)=>j!==i),labels=[...new Set(F.flat())],n=Math.max(...E.flat())+1;labels.push(n,n+1,n+2);let A=labels.map(()=>labels.map(()=>0)),S=new Set(F.map(e=>e.slice().sort((a,b)=>a-b).join(',')));
 let norm=F.map(e=>e.slice().sort((a,b)=>a-b)).sort((a,b)=>a[0]-b[0]||a[1]-b[1]);let K=JSON.stringify(norm);let m=cache.get(K);if(!m){m=new Map;cache.set(K,m)}
 for(let j=0;j<labels.length;j++)for(let l=j+1;l<labels.length;l++){let x=Math.min(labels[j],labels[l]),y=Math.max(labels[j],labels[l]),p=[x,y].join(',');if(S.has(p))continue;let k=m.get(p);if(k===undefined){k=canon([...F,[x,y]]);m.set(p,k)}checks++;if(keys.has(k))A[j][l]=A[l][j]=1}
 if(bip(A)){survive=false;witnesses++;break}}
 if(survive)next.push(E);}return {next,witnesses,checks}}
function run(k){let {F,counts}=family(k),B=[...F.values()].filter(E=>!test(E)),rounds=[B.length],stats=[];console.log(JSON.stringify({initial:B.length}));while(B.length){let r=prune(B);stats.push({from:B.length,to:r.next.length,checks:r.checks});console.log(JSON.stringify(stats.at(-1)));if(r.next.length===B.length)break;B=r.next;rounds.push(B.length)}return {counts,rounds,stats,B}}

function strongGood(M,R){return components(M,R).every(({M,R})=>{if(!R.some(Boolean))return three(M);let alive=new Set(R.map((_,i)=>i));for(;;){let old=alive.size;for(let i of alive)if(!R[i]&&[...alive].reduce((s,j)=>s+M[i][j],0)<=1)alive.delete(i);if(alive.size===old)break}
 if(alive.size<=2)return true;let rr=[...alive].filter(i=>R[i]);return alive.size===3&&rr.length===2&&!M[rr[0]][rr[1]]})}
function strongTest(E){let {M,R}=mr(E);if(strongGood(M,R))return true;for(let u=0;u<M.length;u++){let G=M.map((r,i)=>r.map((v,j)=>i!==j&&(i===u||j===u)?1-v:v));if(strongGood(G,R))return true}return false}
// Return true only if the finite conservative replacement graph can contain an odd cycle through e.
// Tarjan edge-block decomposition; every simple cycle lies in one block.
function blockOdd(A,eu,ev){let n=A.length,disc=Array(n).fill(-1),low=Array(n),stack=[],clock=0,answer=false,found=false;
 function visit(u,parent){disc[u]=low[u]=clock++;for(let v=0;v<n;v++)if(A[u][v]){if(disc[v]<0){stack.push([u,v]);visit(v,u);low[u]=Math.min(low[u],low[v]);if(low[v]>=disc[u]){let block=[],e;do{e=stack.pop();block.push(e)}while(e[0]!==u||e[1]!==v);if(block.some(([x,y])=>x===eu&&y===ev||x===ev&&y===eu)){found=true;let V=[...new Set(block.flat())],B=V.map(()=>V.map(()=>0));for(let [x,y]of block){let i=V.indexOf(x),j=V.indexOf(y);B[i][j]=B[j][i]=1}answer=!bip(B)}}}
 else if(v!==parent&&disc[v]<disc[u]){stack.push([u,v]);low[u]=Math.min(low[u],disc[v]);}}}
 for(let u=0;u<n;u++)if(disc[u]<0)visit(u,-1);if(!found)throw Error('representative edge absent');return answer}
function replacementGraph(E,i,keys,extra=null){let F=E.filter((_,j)=>j!==i),V=[...new Set(E.flat())].sort((a,b)=>a-b),n=V.length,next=Math.max(...V)+1,S=new Set(F.map(e=>e.slice().sort((a,b)=>a-b).join(','))),fresh=extra??(2*n+4),lab=V.concat(Array.from({length:fresh},(_,i)=>next+i)),A=lab.map(()=>lab.map(()=>0)),cache=new Map;
 for(let u=0;u<lab.length;u++)for(let v=u+1;v<lab.length;v++){let x=lab[u],y=lab[v],a=u<n?x:next,b=v<n?y:(u<n?next:next+1),p=[a,b].join(',');if(S.has(p))continue;let k=cache.get(p);if(k===undefined){k=keys.has(canon([...F,[a,b]]));cache.set(p,k)}if(k)A[u][v]=A[v][u]=1}
 let [x,y]=E[i].map(v=>lab.indexOf(v));return {A,lab,n,x,y}}
function strongPrune(B){let keys=new Set(B.map(canon)),next=[],checks=0;for(let E of B){let keep=true;for(let i=0;i<E.length;i++)if(E[i][0]!==E[i][1]){let {A,x,y}=replacementGraph(E,i,keys);checks++;if(!blockOdd(A,x,y)){keep=false;break}}if(keep)next.push(E)}return {next,checks}}
function runStrong(B){let U=B.filter(E=>!strongTest(E)),rounds=[U.length],stats=[];while(U.length){let {next,checks}=strongPrune(U);stats.push({from:U.length,to:next.length,checks});if(next.length===U.length)break;U=next;rounds.push(U.length)}return {rounds,stats,B:U}}

function allowedPairGraph(E,i,variants,keys,mem){
 // variants are full selected edge sets with the same distinguished edge position i.
 let V=[...new Set(variants.flat(2))].sort((a,b)=>a-b),n=V.length,next=Math.max(...V)+1,lab=V.concat(Array.from({length:2*n+4},(_,i)=>next+i)),A=lab.map(()=>lab.map(()=>0)),cache=new Map;
 let rests=variants.map(P=>P.filter((_,j)=>j!==i)),sets=rests.map(F=>new Set(F.map(e=>e.slice().sort((a,b)=>a-b).join(','))));
 function keytest(F,a,b){let H=[...F,[a,b]],k=H.map(e=>e.slice().sort((a,b)=>a-b).join(',')).sort().join(';'),v=mem.get(k);if(v===undefined){v=keys.has(canon(H));mem.set(k,v)}return v}
 for(let u=0;u<lab.length;u++)for(let v=u+1;v<lab.length;v++){
 let a=u<n?lab[u]:next,b=v<n?lab[v]:u<n?next:next+1,p=[a,b].join(',');let ok=cache.get(p);
 if(ok===undefined){ok=rests.every((F,j)=>!sets[j].has(p)&&keytest(F,a,b));cache.set(p,ok)}if(ok)A[u][v]=A[v][u]=1;
 }
 let [x,y]=E[i].map(v=>lab.indexOf(v));return{A,lab,n,x,y,cache};
}
function pairPrune(B){let keys=new Set(B.map(canon)),mem=new Map,next=[],tests=0,removedTypes=0;
 for(let E of B){let keep=true,cross=E.flatMap(([a,b],i)=>a!==b?[i]:[]);
 for(let i of cross){let {A,lab,n,x,y,cache}=allowedPairGraph(E,i,[E],keys,mem),nextLabel=lab[n],valid=new Map;
 for(let [p,ok] of cache)if(ok){let [a,b]=p.split(',').map(Number),V=E.slice();V[i]=[a,b];let good=true;
 for(let j of cross)if(j!==i){let B0=allowedPairGraph(E,j,[E,V],keys,mem);tests++;if(!B0.A[B0.x][B0.y]||!blockOdd(B0.A,B0.x,B0.y)){good=false;break}}
 valid.set(p,good);if(!good)removedTypes++;
 }
 for(let u=0;u<lab.length;u++)for(let v=u+1;v<lab.length;v++){let a=u<n?lab[u]:nextLabel,b=v<n?lab[v]:u<n?nextLabel:nextLabel+1;A[u][v]=A[v][u]=valid.get([a,b].join(','))?1:0}
 if(!A[x][y]||!blockOdd(A,x,y)){keep=false;break}
 }if(keep)next.push(E)}
 return {next,tests,removedTypes};
}
function runPair(B){let rounds=[B.length],stats=[];while(B.length){let r=pairPrune(B);stats.push({from:B.length,to:r.next.length,tests:r.tests,removedTypes:r.removedTypes});console.log(JSON.stringify(stats.at(-1)));if(r.next.length===B.length)break;B=r.next;rounds.push(B.length)}return {rounds,stats,B}}

function assert(b,m){if(!b)throw Error(m)}
// The size-seven public census is an independent regression of the unflagged old screen.
const old7=run(7);
assert(old7.counts.join(',')==='1,2,5,14,38,107,318,972','size seven family');
assert(old7.rounds.join(',')==='147,70,31,12,4,0','old size seven closure');
const A=run(8);
assert(A.counts.join(',')==='1,2,5,14,38,107,318,972,3111','size eight family');
assert(A.rounds.join(',')==='870,622,413,265,188,169,166','old closure');
const B=runStrong(A.B);
assert(B.rounds.join(',')==='142,120,101,88,75,61,54','strengthened block closure');
const C=runPair(B.B);
assert(C.rounds.join(',')==='54,13,3','pair intersection closure');
const final=C.B.map(E=>({E,roots:E.filter(([a,b])=>a===b).length,radii:new Set(E.flat()).size}));
assert(final.length===3&&final.every(x=>x.roots===5&&x.radii===5),'terminal five rooted radii');
let tris=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tris.push([i+','+j,i+','+k,j+','+k]);
let triplePack=0;for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)for(let k=j+1;k<tris.length;k++)if(new Set([...tris[i],...tris[j],...tris[k]]).size===9)triplePack++;
assert(triplePack===0,'triangle packing also explicitly checked');
console.log(JSON.stringify({old7:old7.rounds,counts:A.counts,old8:A.rounds,old8stats:A.stats,block:B.rounds,blockstats:B.stats,pair:C.rounds,pairstats:C.stats,final,triplePack}));
