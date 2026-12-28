
// Exact independent finite rank-eight checker. No geometry/original author data imported.
function assert(v,msg){if(!v)throw Error(msg)}
const norm=(a,b)=>a<b?[a,b]:[b,a], id=(a,b)=>norm(a,b).join(','), uniq=a=>[...new Set(a)];
function graph(E,names=uniq(E.flat()).sort((a,b)=>a-b)){
 const ix=new Map(names.map((v,i)=>[v,i])), n=names.length;
 const A=Array.from({length:n},()=>new Set()),root=Array(n).fill(false);
 for(const [u,v] of E){let i=ix.get(u),j=ix.get(v);if(i===j)root[i]=true;else{A[i].add(j);A[j].add(i)}}
 return {A,root,names}
}
function comps(A,allow=Array.from({length:A.length},(_,i)=>i)){
 let U=new Set(allow),res=[];
 while(U.size){let v=U.values().next().value,Q=[v];U.delete(v);for(const u of Q)for(const w of A[u])if(U.delete(w))Q.push(w);res.push(Q)}
 return res
}
// Component canonization by degree/root cells, no refinement dependency. Equal-neighborhood twins are automorphisms.
function componentKey(A,R,V){
 let cls=new Map;
 for(const v of V){let k=2*A[v].size+Number(R[v]);if(!cls.has(k))cls.set(k,[]);cls.get(k).push(v)}
 const C=[...cls.keys()].sort((a,b)=>a-b).map(k=>cls.get(k));
 const rootWord=C.flatMap(c=>c.map(v=>Number(R[v]))).join('');
 let best=null;
 function twins(v,w){for(const z of A[v])if(z!==w&&!A[w].has(z))return false;for(const z of A[w])if(z!==v&&!A[v].has(z))return false;return true}
 function go(ci,remaining,order,word){
   if(best!==null&&word>best.slice(0,word.length))return;
   if(!remaining.length){if(ci+1===C.length){if(best===null||word<best)best=word;return}go(ci+1,C[ci+1],order,word);return}
   const done=[];
   for(const v of remaining){if(done.some(w=>twins(v,w)))continue;done.push(v);go(ci,remaining.filter(w=>w!==v),[...order,v],word+order.map(w=>Number(A[v].has(w))).join(''))}
 }
 go(0,C[0],[],'');
 return rootWord+':'+best
}
const memo=new Map;
function key(E){
 let V=uniq(E.flat()).sort((a,b)=>a-b),ix=new Map(V.map((v,i)=>[v,i])),G=E.map(([a,b])=>norm(ix.get(a),ix.get(b))),k=G.map(e=>e.join(',')).sort().join(';');
 let r=memo.get(k);if(r!==undefined)return r;
 let {A,root}=graph(G,V.map((_,i)=>i));r=comps(A).map(c=>componentKey(A,root,c)).sort().join('/');memo.set(k,r);return r
}
function census(m){
 let Q=new Map([['',[]]]),counts=[1];
 for(let k=1;k<=m;k++){
   let R=new Map;
   for(const E of Q.values()){
     let n=E.length?1+Math.max(...E.flat()):0,S=new Set(E.map(e=>id(...e)));
     // Add either two old endpoints, one old/one fresh, one fresh root, or two fresh.
     for(let u=0;u<=n;u++)for(let v=u;v<=n+(u===n?1:0);v++)if(!S.has(id(u,v))){
       let F=[...E,[u,v]],K=key(F);if(!R.has(K))R.set(K,F)
     }
   }
   Q=R;counts.push(Q.size);
 }
 return {Q:[...Q.values()],counts}
}
function colorable(A,V,k){
 let H=new Set(V),colour=new Map;
 function f(){
  if(colour.size===V.length)return true;
  let u=null,B=null;
  for(const v of V)if(!colour.has(v)){
    let X=new Set([...A[v]].filter(w=>colour.has(w)).map(w=>colour.get(w)));
    if(u===null||X.size>B.size||X.size===B.size&&A[v].size>A[u].size){u=v;B=X}
  }
  for(let c=0;c<k;c++)if(!B.has(c)){colour.set(u,c);if(f())return true;colour.delete(u)}
  return false
 }
 return f()
}
function screen(E,strong){
 let {A,root}=graph(E);function can(B){
  return comps(B).every(V=>{
    if(V.every(v=>!root[v]))return colorable(B,V,3);
    let S=new Set(V);
    for(;;){let leaves=[...S].filter(v=>!root[v]&&[...B[v]].filter(w=>S.has(w)).length<=1);if(!leaves.length)break;for(const v of leaves)S.delete(v)}
    if(S.size<=2)return true;
    let rr=[...S].filter(v=>root[v]);
    return strong&&S.size===3&&rr.length===2&&!B[rr[0]].has(rr[1])
  })
 }
 if(can(A))return true;
 for(let v=0;v<A.length;v++){
   let B=A.map(S=>new Set(S));for(let u=0;u<A.length;u++)if(u!==v){if(B[u].has(v)){B[u].delete(v);B[v].delete(u)}else{B[u].add(v);B[v].add(u)}}
   if(can(B))return true;
 }
 return false
}
const bip=(A,V)=>colorable(A,V,2);
// Independent edge-block finder by deletion of articulations; no Tarjan lowlink routine.
function oddBlock(A,x,y){
 if(!A[x].has(y))return false;
 let V=comps(A).find(C=>C.includes(x));
 for(;;){let cut=false;
   for(const v of V){
    let C=comps(A,V.filter(w=>w!==v));
    if(C.length<=1)continue;
    let u=x===v?y:x,W=C.find(Q=>Q.includes(u));
    assert(W.includes(x)||x===v,'x block');
    assert(W.includes(y)||y===v,'y block');
    V=[...W,v];cut=true;break;
   }
   if(!cut)return !bip(A,V)
 }
}
function replacement(variants,i,B,mode){
 // All named vertices plus a single generic fresh-fresh pair. Actual fresh graph is a complete or edgeless twin class.
 let named=uniq(variants.flat(2)).sort((a,b)=>a-b),base=1+Math.max(...named),N=named.length;
 const F=variants.map(E=>E.filter((_,j)=>i!==j)),sets=F.map(P=>new Set(P.map(e=>id(...e))));
 const U=[...named,base,base+1],types=[];
 for(let a=0;a<=N;a++)for(let b=a+1;b<=N+1;b++){
   if(b===N+1&&a<N)continue;
   let u=U[a],v=U[b],z=id(u,v);
   if(F.every((P,j)=>!sets[j].has(z)&&B.has(key([...P,[u,v]]))))types.push([u,v])
 }
 function make(T=types){
  let nFresh=mode==='bip'?3:2*N+4,all=[...named,...Array.from({length:nFresh},(_,i)=>base+i)];
  let S=new Set(T.map(e=>id(...e))),A=all.map(()=>new Set);
  for(let u=0;u<all.length;u++)for(let v=u+1;v<all.length;v++){
   let x=u<N?all[u]:base,y=v<N?all[v]:u<N?base:base+1;
   if(S.has(id(x,y))){A[u].add(v);A[v].add(u)}
  }
  let [x,y]=variants[0][i].map(w=>all.indexOf(w));return{A,x,y}
 }
 return {types,make}
}
function one(Q,mode){
 let B=new Set(Q.map(key)),out=[];
 for(const E of Q){
   let C=E.flatMap(([u,v],i)=>u!==v?[i]:[]),ok=true;
   for(const i of C){
    let {types,make}=replacement([E],i,B,mode),G;
    if(mode==='pair'){
      const T=[];
      for(const t of types){
        const P=E.map((e,j)=>i===j?t:e);
        let valid=true;
        for(const j of C)if(i!==j){let H=replacement([E,P],j,B,'block').make();if(!oddBlock(H.A,H.x,H.y)){valid=false;break}}
        if(valid)T.push(t)
      }
      G=make(T)
    }else G=make()
    if(mode==='bip'?bip(G.A,Array.from({length:G.A.length},(_,i)=>i)):!oddBlock(G.A,G.x,G.y)){ok=false;break}
   }
   if(ok)out.push(E)
 }
 return out
}
function close(Q,mode){
 let rounds=[Q.length];while(Q.length){let R=one(Q,mode);if(R.length===Q.length)break;Q=R;rounds.push(Q.length);console.log(mode+': '+rounds.join(','))}
 return {Q,rounds}
}
let {Q,counts}=census(8);
assert(counts.join(',')==='1,2,5,14,38,107,318,972,3111','family');
console.log({counts});
let A=close(Q.filter(E=>!screen(E,false)),'bip');
assert(A.rounds.join(',')==='870,622,413,265,188,169,166','bip');
let B=close(A.Q.filter(E=>!screen(E,true)),'block');
assert(B.rounds.join(',')==='142,120,101,88,75,61,54','blocks');
let C=close(B.Q,'pair');
assert(C.rounds.join(',')==='54,13,3','pairs');
assert(C.Q.every(E=>E.filter(([u,v])=>u===v).length===5&&uniq(E.flat()).length===5),'final');
let tris=[];
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)for(let k=j+1;k<5;k++)tris.push([id(i,j),id(i,k),id(j,k)]);
let pack=0;for(let i=0;i<tris.length;i++)for(let j=i+1;j<tris.length;j++)for(let k=j+1;k<tris.length;k++)if(uniq([...tris[i],...tris[j],...tris[k]]).length===9)pack++;
assert(pack===0,'no disjoint triple');
console.log(JSON.stringify({counts,rounds:[A.rounds,B.rounds,C.rounds],final:C.Q,triplePack:pack}));
