// Exact rank-eight, shortest-seven radial selector exclusion.
// All labels fit six-bit fields: at most 28 named + 2 fresh radii.
// No approximate distances, solver status, or unstated geometric inference.
'use strict';

const enc=(a,b)=>64*Math.min(a,b)+Math.max(a,b), xy=e=>[e>>6,e%64], seq=n=>Array.from({length:n},(_,i)=>i);
const distinct=a=>[...new Set(a)];
const ekey=a=>a.slice().sort((x,y)=>x-y).join(',');
function graph(E,F=[]){
 let vs=distinct(E.concat(F).flatMap(xy)).sort((a,b)=>a-b), D=new Map(vs.map((v,i)=>[v,i])), n=vs.length, W=seq(n).map(()=>Array(n).fill(0));
 for(let [arr,c] of [[E,1],[F,2]])for(let e of arr){let [a,b]=xy(e);let i=D.get(a),j=D.get(b);if(W[i][j])throw Error('duplicate');W[i][j]=W[j][i]=c;}
 return W;
}
function comps(W){
 let seen=new Set(),ret=[];for(let v=0;v<W.length;v++)if(!seen.has(v)){let V=[v];seen.add(v);for(let i=0;i<V.length;i++)for(let j=0;j<W.length;j++)if(W[V[i]][j]&&!seen.has(j)){V.push(j);seen.add(j)}ret.push(V.map(i=>V.map(j=>W[i][j])))}return ret;
}
const kmemo=new Map;
function canon(E,F=[]){
 const raw=ekey(E)+';'+ekey(F);
 if(kmemo.has(raw))return kmemo.get(raw);
 let words=[];
 for(let W of comps(graph(E,F))){
 let n=W.length,grp=new Map;
 for(let i=0;i<n;i++){let s=W[i][i]+','+W[i].filter(x=>x===1).length+','+W[i].filter(x=>x===2).length;if(!grp.has(s))grp.set(s,[]);grp.get(s).push(i)}
 let groups=[...grp.keys()].sort().map(k=>grp.get(k)),best=null;
 function rec(g,p,word){if(g===groups.length){if(best===null||word<best)best=word;return}
 function perm(q,rem){if(!rem.length){let next=word+q.map((v,t)=>p.concat(q.slice(0,t+1)).map(w=>W[v][w]).join('')).join('');if(best!==null&&next>best.slice(0,next.length))return;rec(g+1,p.concat(q),next);return}for(let j=0;j<rem.length;j++)perm(q.concat(rem[j]),rem.filter((_,k)=>k!==j));}
 perm([],groups[g]);
 }
 rec(0,[],'');words.push(best);
 }
 let key=words.sort().join('|');if(kmemo.size>200000)kmemo.clear();kmemo.set(raw,key);return key;
}
function compact(E,F=[]){let lab=new Map;function trans(e){let [a,b]=xy(e);for(let v of [a,b])if(!lab.has(v))lab.set(v,lab.size);return enc(lab.get(a),lab.get(b));}return [E.map(trans),F.map(trans)]}
function expand(n){let arr=[];for(let i=0;i<=n;i++)for(let j=i;j<=n+(i===n?1:0);j++)arr.push(enc(i,j));return arr}
function family(k){let all=[new Map([['',[]]])];for(let t=0;t<k;t++){let D=new Map;for(let E of all[t].values()){let n=E.length?Math.max(...E.flatMap(xy))+1:0;for(let e of expand(n))if(!E.includes(e)){let P=E.concat(e),key=canon(P);if(!D.has(key))D.set(key,P)}}all.push(D)}return all}
function radial3(W){
 let c=W.map(()=>-1),ord=seq(W.length).sort((a,b)=>W[b].filter(Boolean).length-W[a].filter(Boolean).length);
 function rec(i){if(i===ord.length)return true;let x=ord[i];for(let k=0;k<3;k++){if(W[x].some((v,j)=>v&&j!==x&&c[j]===k))continue;c[x]=k;if(rec(i+1))return true;c[x]=-1}return false}return rec(0);
}
function good(W){return comps(W).every(C=>{
 let R=C.map((r,i)=>!!r[i]);
 if(!R.some(Boolean))return radial3(C);
 let a=new Set(seq(C.length));let change=true;
 while(change){change=false;for(let v of a)if(!R[v]&&[...a].filter(w=>v!==w&&C[v][w]).length<=1){a.delete(v);change=true}}
 if(a.size<=2)return true;
 let rr=[...a].filter(v=>R[v]);return a.size===3&&rr.length===2&&!C[rr[0]][rr[1]];
})}
function passes(E){let W=graph(E);if(good(W))return true;for(let v=0;v<W.length;v++){let T=W.map((r,i)=>r.map((e,j)=>i!==j&&(v===i||v===j)?1-e:e));if(good(T))return true}return false}
const passmemo=new Map;
function pass(E){let k=canon(E);if(!passmemo.has(k))passmemo.set(k,passes(E));return passmemo.get(k)}
function bip(W){let c=W.map(()=>-1);for(let s=0;s<W.length;s++)if(c[s]<0){c[s]=0;let Q=[s];for(let i=0;i<Q.length;i++)for(let j=0;j<W.length;j++)if(W[Q[i]][j]){if(c[j]<0){c[j]=1-c[Q[i]];Q.push(j)}else if(c[j]===c[Q[i]])return false}}return true}
function stages(BAD,q,m=7,crossOnly=true){
 let B=new Map;
 for(let A of BAD)for(let mask=0;mask<1<<A.length;mask++){let F=A.filter((_,i)=>mask>>i&1);if(F.length!==q||(crossOnly&&F.some(e=>{let [a,b]=xy(e);return a===b})))continue;let U=A.filter(e=>!F.includes(e)),k=canon(U,F);if(!B.has(k))B.set(k,[U,F]);}
 let rounds=[B.size];
 while(true){
 let N=new Map;
 for(let [key,[U,F]] of B){
 let ok=true;for(let i=0;i<U.length;i++){
 let e=U[i],[a,b]=xy(e);if(a===b)continue;let rest=U.filter((_,j)=>j!==i),fixed=rest.concat(F),lab=distinct(fixed.flatMap(xy)),n=lab.length?Math.max(...lab)+1:0;lab.push(n,n+1,n+2);let W=lab.map(()=>lab.map(()=>0));
 for(let v=0;v<lab.length;v++)for(let w=v+1;w<lab.length;w++){let z=enc(lab[v],lab[w]);if(!fixed.includes(z)&&B.has(canon(rest.concat(z),F)))W[v][w]=W[w][v]=1}
 if(bip(W)){ok=false;break}
 }
 if(ok)N.set(key,[U,F]);
 }
 if(N.size===B.size)break;
 B=N;rounds.push(B.size);
 }
 return{rounds,B};
}
function allSubsets(arr,k){let ret=[];for(let mask=0;mask<1<<arr.length;mask++){let T=arr.filter((_,i)=>mask>>i&1);if(T.length===k)ret.push(T)}return ret}
function span(vectors){let rows=new Map;let reduce=x=>{while(x){let i=x.toString(2).length-1;let y=rows.get(i);if(y===undefined)break;x^=y}return x};for(let v of vectors){let x=reduce(v);if(x)rows.set(x.toString(2).length-1,x);}return reduce;}

function chart(q,config,S,D,shapes,options={}){
 const k=config.length, testByMax=Array.from({length:k},()=>[]),tests=[];
 for(let mask=0;mask<1<<k;mask++){let ids=seq(k).filter(i=>mask>>i&1);if(ids.length<q)continue;if(ids.reduce((v,i)=>v^config[i],0)!==S)continue;tests.push(ids);testByMax[ids[ids.length-1]].push(ids)}
 let count=[0,0,Array(k-q+1).fill(0)],survive=[],testCache=new Map,goodCache=new Map,stageKeys=Object.fromEntries(Object.entries(options.cross7??{}).map(([q,x])=>[q,new Set(x.map(([U,F])=>canon(U,F)))]));let stage8=Object.fromEntries(Object.entries(options.cross8??{}).map(([q,x])=>[q,new Set(x.map(([U,F])=>canon(U,F)))]));
 function check(U,F){
 if(F.length===q){let raw=ekey(U)+';'+ekey(F);if(testCache.has(raw))return testCache.get(raw);let fixed=U.concat(F.filter(e=>{let [a,b]=xy(e);return a===b})),flags=F.filter(e=>{let [a,b]=xy(e);return a!==b}),z=stageKeys[flags.length].has(canon(fixed,flags));if(testCache.size>500000)testCache.clear();testCache.set(raw,z);return z}
 let A=U.concat(F),raw=ekey(A);if(goodCache.has(raw))return goodCache.get(raw);let fixed=U.concat(F.filter(e=>{let [a,b]=xy(e);return a===b})),flags=F.filter(e=>{let [a,b]=xy(e);return a!==b}),z=stage8[flags.length]?stage8[flags.length].has(canon(fixed,flags)):!pass(A);if(goodCache.size>500000)goodCache.clear();goodCache.set(raw,z);return z;
 }
 function ok(U,st,ids){return check(U,ids.map(i=>st[i]))}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(tags*i);return z}
 function complete(U,st,n){
 count[0]++;if(options.noMom){count[1]++;survive.push({U,st,n});return}
 let m=e=>{let [a,b]=xy(e);return (1n<<BigInt(Math.min(a,n)))^(1n<<BigInt(Math.min(b,n)))^(1n<<BigInt(n+1))},tags=n+2,
 rhs=emb(1n<<BigInt(n+1),S,tags),base=new Set(U.concat(st)),L=[],opts=[];
 for(let i=0;i<k;i++){rhs^=emb(m(st[i]),config[i],tags);let T=[];for(let e of expand(n)){if(base.has(e))continue;let rep=st.slice();rep[i]=e;if(tests.filter(ids=>ids.includes(i)).every(ids=>ok(U,rep,ids))){L.push(emb(m(e),config[i],tags));T.push(e)}}opts.push(T);}
 if(span(L)(rhs)===0n){count[1]++;survive.push({U,st,n,opts})}
 }
 let ao=options.start??0,eo=options.stop??shapes.length;
 for(let ix=ao;ix<eo;ix++){
 let [U,F]=compact(...shapes[ix]),n=Math.max(...U.concat(F).flatMap(xy))+1;
 if(options.onlyFixedLoops&&U.some(e=>{let [a,b]=xy(e);return a!==b}))continue;
 function dfs(st,n){count[2][st.length-q]++;if(st.length===k){complete(U,st,n);return}
 let used=new Set(U.concat(st)),idx=st.length;for(let e of expand(n)){
 if(used.has(e))continue;let t=st.concat(e);if(testByMax[idx].every(ids=>ok(U,t,ids)))dfs(t,Math.max(n,1+e%64))
 }}
 if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(U,F,ids)))dfs(F,n);
 }
 return {count,survive,tests:tests.length,seed:[ao,eo]};
}
function sigAutos(config,S,q,D){
 // enumerate GL(D,2) only for D<=4
 let ans=[],m=1<<D;
 function rec(b,seen){if(b.length===D){
  let f=x=>b.reduce((v,y,i)=>v^((x>>i&1)?y:0),0);
  if(f(S)!==S)return;
  let ix=config.map(x=>config.indexOf(f(x)));if(ix.some(i=>i<0)||ix.slice(0,q).some(i=>i>=q))return;
  ans.push(ix);return
 }
 for(let x=1;x<m;x++)if(!seen.includes(x))rec(b.concat(x),seen.concat(seen.map(y=>y^x)));
 }rec([],[0]);return ans;
}
const fcache=new Map;
function frameCanon(U,st,autos){
 let raw=ekey(U)+';'+st.join(',');if(fcache.has(raw))return fcache.get(raw);
 let best=null;
 for(let p of autos){
 let E=Array(st.length);for(let i=0;i<st.length;i++)E[p[i]]=st[i];
 let lab=distinct(U.concat(E).flatMap(xy)),lmap=new Map(lab.map((v,i)=>[v,i])),n=lab.length,W=seq(n).map(()=>Array(n).fill(0));
 let place=(e,c)=>{let [a,b]=xy(e).map(x=>lmap.get(x));if(W[a][b])throw Error('dupframe');W[a][b]=W[b][a]=c};
 for(let e of U)place(e,1);for(let i=0;i<E.length;i++)place(E[i],2+i);
 let words=[];
 for(let C of comps(W)){
 let m=C.length,gr=new Map;
 for(let i=0;i<m;i++){let k=C[i][i]+':'+C[i].filter(Boolean).sort((a,b)=>a-b).join(',');if(!gr.has(k))gr.set(k,[]);gr.get(k).push(i)}
 let groups=[...gr.keys()].sort().map(k=>gr.get(k)),vbest=null;
 function rec(i,ord,s){if(i===groups.length){if(vbest===null||s<vbest)vbest=s;return}
 function perm(q,r){if(!r.length){let t=s+q.map((v,j)=>ord.concat(q.slice(0,j+1)).map(w=>String.fromCharCode(65+C[v][w])).join('')).join('');if(vbest!==null&&t>vbest.slice(0,t.length))return;rec(i+1,ord.concat(q),t);return}for(let j=0;j<r.length;j++)perm(q.concat(r[j]),r.filter((_,k)=>k!==j))}
 perm([],groups[i]);
 }rec(0,[],'');words.push(vbest);
 }
 let key=words.sort().join('|');if(best===null||key<best)best=key;
 }
 if(fcache.size>300000)fcache.clear();fcache.set(raw,best);return best;
}
function closure(config,S,q,D,frames,options={}){
 let autos=sigAutos(config,S,q,D),k=config.length;
 let map=new Map;for(let o of frames){let key=frameCanon(o.U,o.st,autos);if(!map.has(key))map.set(key,o)}
 let counts=[map.size],reasons=[];
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(tags*i);return z}
 while(map.size){
 let N=new Map,reason=[0,0,0];
 for(let [key,{U,st,n,opts}] of map){
 let m=e=>{let [a,b]=xy(e);return (1n<<BigInt(Math.min(a,n)))^(1n<<BigInt(Math.min(b,n)))^(1n<<BigInt(n+1))},tags=n+2,
 rhs=emb(1n<<BigInt(n+1),S,tags),base=new Set(U.concat(st)),L=[],filtered=[];
 for(let i=0;i<k;i++){
  rhs^=emb(m(st[i]),config[i],tags);
  let T=[];
  for(let e of opts[i]){
   let rep=st.slice();rep[i]=e;if(map.has(frameCanon(U,rep,autos))){L.push({i,e,v:emb(m(e),config[i],tags)});T.push(e);}
  }filtered.push(T)
 }
 if(span(L.map(x=>x.v))(rhs)!==0n){reason[0]++;continue}
 N.set(key,{U,st,n,opts:filtered});
 }
 reasons.push(reason);if(N.size===map.size){map=N;break}map=N;counts.push(N.size);
 }
 return{counts,reasons,autos:autos.length,survivors:[...map.values()]};
}

const FAM=family(7), bad=[...FAM[7].values()].filter(E=>!pass(E));
const equal=(a,b)=>JSON.stringify(a)===JSON.stringify(b);
const demand=(got,want,tag)=>{if(!equal(got,want))throw Error(tag+': '+JSON.stringify(got)+' != '+JSON.stringify(want));}
demand(FAM.map(x=>x.size),[1,2,5,14,38,107,318,972],'unflagged family');
demand(bad.length,101,'basic bad family');
let cross7={},all7={};
const exCross=[[101,24,11,7,0],[366,87,33,25,7,1,0],[699,190,73,66,63,61],[734,248,132,128],[465,215,171,170],[166,113],[29],[0]];
const exAll=[[101,24,11,7,0],[544,132,58,39,7,1,0],[1494,408,189,148,81,63,61],[2391,789,429,383,317,296,294],[2391,998,696,668,641,630,629],[1494,823,722,715,712,710],[544,406],[101]];
for(let q=0;q<=2;q++){let {rounds,B}=stages(bad,q,7,true);demand(rounds,exCross[q],'cross sieve '+q);cross7[q]=[...B.values()];}
for(let q=2;q<=2;q++){let {rounds,B}=stages(bad,q,7,false);demand(rounds,exAll[q],'all flag sieve '+q);all7[q]=[...B.values()];}

const q=2,D=3,S=1,config=[2,3,4,5,6,7];
const a=chart(q,config,S,D,all7[q],{cross7});
demand(a.count,[3238,114,[61,970,1038,7131,3238]],'full square');
demand(a.tests,8,'all square selectors');
fcache.clear();const b=closure(config,S,q,D,a.survive);
demand(b.counts,[14,4],'necessary replacement closure');demand(b.autos,8,'inside-preserving signature automorphisms');
const actual=[];
for(const fr of b.survivors){
 const {U,st,n,opts}=fr;demand(n,5,'five radius labels');demand(U,[0,65,130,195,260],'five fixed self types');
 if(opts.flat().some(e=>xy(e).some(x=>x>=n)))throw Error('fresh candidate survived');
 let N=n+2,m=e=>(1n<<BigInt(e>>6))^(1n<<BigInt(e%64))^(1n<<BigInt(n+1)),emb=(m,c)=>{let r=0n;for(let i=0;i<D;i++)if(c>>i&1)r^=m<<BigInt(i*N);return r},rhs=emb(1n<<BigInt(n+1),S);
 for(let i=0;i<st.length;i++)rhs^=emb(m(st[i]),config[i]);let L=opts.flatMap((T,i)=>T.map(e=>({i,e}))),ans=[];
 for(let mask=0;mask<1<<L.length;mask++){let x=rhs,used=new Set(U.concat(st)),menu=st.map(e=>[e]),ok=true;
  for(let j=0;j<L.length;j++)if(mask>>j&1){let {i,e}=L[j];if(used.has(e)){ok=false;break}used.add(e);x^=emb(m(e),config[i]);menu[i].push(e);}
  if(ok&&x===0n)ans.push(menu);
 }
 demand(ans.length,1,'one exact class-menu completion');actual.push({st,opts,ans});
 const menu=ans[0],cross=menu.flat();demand(cross.length,9,'nine cross types');if(cross.some(e=>xy(e)[0]===xy(e)[1])||new Set(cross).size!==9)throw Error('not K5 minus edge');
 const edges=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++)edges.push(enc(i,j));
 const missing=edges.filter(e=>!cross.includes(e));demand(missing.length,1,'one missing cross');const outsiders=xy(missing[0]),core=seq(5).filter(x=>!outsiders.includes(x));
 const selected=[];
 for(let i=0;i<config.length;i++)for(let j=i+1;j<config.length;j++)if((config[i]^config[j])===S)for(let e of menu[i])for(let f of menu[j]){
  const A=xy(e),B=xy(f),common=A.filter(x=>B.includes(x));demand(common.length,1,'path');if(!core.includes(common[0]))throw Error('middle not core');
  const v=distinct(A.concat(B));if(v.filter(x=>core.includes(x)).length!==2||v.filter(x=>outsiders.includes(x)).length!==1)throw Error('invalid path triple');
  if(![A,B].some(P=>P.every(x=>core.includes(x))))throw Error('core edge absent');
  selected.push(v.sort((a,b)=>a-b).join(','));
 }
 let wanted=[];for(let x of outsiders)for(let i=0;i<3;i++)for(let j=i+1;j<3;j++)wanted.push([x,core[i],core[j]].sort((a,b)=>a-b).join(','));
 demand(selected.sort(),wanted.sort(),'six core-pair outsider paths');
 console.log({core,outsiders,menu,paths:selected});
}
demand(actual,[{"st":[1,2,3,4,66,67],"opts":[[],[68],[],[131],[196],[132]],"ans":[[[1],[2,68],[3],[4,131],[66,196],[67]]]},{"st":[1,2,3,4,68,196],"opts":[[],[67],[132],[],[131],[66]],"ans":[[[1],[2,67],[3,132],[4],[68],[196,66]]]},{"st":[1,2,3,67,131,66],"opts":[[132],[],[],[4],[],[196]],"ans":[[[1,132],[2],[3],[67,4],[131],[66,196]]]},{"st":[1,2,3,67,131,196],"opts":[[132],[68],[],[4],[],[66]],"ans":[[[1,132],[2],[3],[67,4],[131],[196,66]]]}],'exact residual menu certificates');
console.log('PASS: rank-eight shortest-seven full-square residual exactly five rooted radii, six core-pair-outsider paths.');
