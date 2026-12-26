// Exact combinatorial extension of the frozen full-square five-root residual.
// Input menus are asserted by verify-rank-eight-seven-full-square-five-roots.js.
const menus=[[[1],[2,68],[3],[4,131],[66,196],[67]],[[1],[2,67],[3,132],[4],[68],[196,66]],[[1,132],[2],[3],[67,4],[131],[66,196]],[[1,132],[2],[3],[67,4],[131],[196,66]]],cfg=[2,3,4,5,6,7],n=5,enc=(a,b)=>64*Math.min(a,b)+Math.max(a,b),xy=e=>[e>>6,e%64];
function demand(a,b,label){if(JSON.stringify(a)!==JSON.stringify(b))throw Error(label+': '+JSON.stringify(a)+' != '+JSON.stringify(b));}
for(let M of menus){
 let base=M.flat(),pairs=[];for(let i=0;i<n;i++)for(let j=i+1;j<n;j++)pairs.push(enc(i,j));let missing=pairs.filter(e=>!base.includes(e));demand(missing.length,1,'K5 minus edge');let outs=xy(missing[0]),core=[0,1,2,3,4].filter(i=>!outs.includes(i)),P=new Map;
 for(let mask=0;mask<64;mask++){
  let I=cfg.map((_,i)=>i).filter(i=>mask>>i&1);if(I.reduce((z,i)=>z^cfg[i],0)!==1)continue;
  function f(j,L){
   if(j<I.length){for(let e of M[I[j]])f(j+1,L.concat(e));return;}
   for(let cut=-1;cut<5;cut++){
    let E=new Set(L);if(cut>=0)for(let i=0;i<5;i++)if(i!==cut){let e=enc(i,cut);if(E.has(e))E.delete(e);else E.add(e);}
    let adj=Array.from({length:n},()=>[]);for(let e of E){let[a,b]=xy(e);adj[a].push(b);adj[b].push(a);}
    let seen=new Set(),C=[];
    for(let i=0;i<n;i++)if(!seen.has(i)){let V=[i];seen.add(i);for(let j=0;j<V.length;j++)for(let k of adj[V[j]])if(!seen.has(k)){V.push(k);seen.add(k);}C.push(V);}
    if(C.every(V=>V.length<=2||V.length===3&&V.reduce((s,x)=>s+adj[x].length,0)===4)){
     let v=C.find(V=>V.length===3);if(!v)throw Error('basic geometry already succeeds');
     let mid=v.find(i=>adj[i].length===2),leaves=v.filter(i=>i!==mid).sort((a,b)=>a-b),key=[mid,...leaves].join(',');
     if(!P.has(key))P.set(key,{mid,leaves,cut,chosen:L,after:[...E],triple:v.slice().sort((a,b)=>a-b)});
    }
   }
  }f(0,[]);
 }
 demand(P.size,9,'nine oriented paths');
 let triples=[...new Set([...P.values()].map(v=>v.triple.join(',')))].sort(),want=[];
 for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++){let v=[i,j,k];if(v.some(x=>outs.includes(x)))want.push(v.join(','));}
 demand(triples,want.sort(),'all triples except core');
 for(let v of core){if(!P.has([v,...outs].join(',')))throw Error('both-outsider path absent');}
 let orientations=[];for(let o of outs){let edges=[...P.values()].filter(v=>v.leaves.includes(o)&&v.triple.filter(x=>core.includes(x)).length===2).map(v=>[v.mid,v.leaves.find(x=>x!==o)]);
  orientations.push(edges);demand(edges.length,3,'three core orientations');for(let v of core){demand(edges.filter(e=>e[0]===v).length,1,'cycle outdegree');demand(edges.filter(e=>e[1]===v).length,1,'cycle indegree');}
 }
 for(let [a,b] of orientations[0])if(!orientations[1].some(e=>e[0]===b&&e[1]===a))throw Error('cycles not opposite');
 let coreEdges=[];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)coreEdges.push(enc(core[i],core[j]));
 const coreClasses=coreEdges.map(e=>M.findIndex(T=>T.includes(e)));demand(new Set(coreClasses).size,3,'distinct core classes');demand(coreClasses.reduce((v,i)=>v^cfg[i],0),1,'core triangle genuine selector');
 console.log({core,outs,coreEdges,coreClasses,paths:[...P.values()]});
}
console.log('PASS: every full-square menu supplies nine rooted paths and core triangle selector, with two opposite core cycles and three both-outsider paths.');
