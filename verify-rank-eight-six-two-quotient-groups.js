// Exact universal two-quotient-group exclusion for rank-eight shortest-six radial systems.
// Standalone binary JS checker; no approximate geometry or solver answers.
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

function pairedCore(A,B,j){
 let q=A+B-j,ma=(1<<A)-1,mb=((1<<j)-1)|(((1<<(B-j))-1)<<A),F=1<<q,G=1<<(q+1),
 config=seq(q).map(i=>1<<i);
 for(let i=0;i<q;i++)if(ma>>i&1)config.push(F|(1<<i));for(let i=0;i<q;i++)if(mb>>i&1)config.push(G|(1<<i));
 return {q,ma,mb,config};
}
function shortTests(config,q,extra=2){
 let k=config.length,S=(1<<q)-1,tests=[];
 function dfs(i,L,x){if(L.length>q+extra)return;if(i===k){if(L.length>=q&&x===S)tests.push(L);return}dfs(i+1,L,x);dfs(i+1,L.concat(config[i]),x^config[i]);}
 dfs(0,[],0);return tests;
}
function orderFast(config,q,tests){
 let ans=config.slice(0,q),left=config.slice(q),given=new Set(ans);
 while(left.length){let best=-1,k=-1;
 for(let i=0;i<left.length;i++){let v=left[i],cnt=[0,0,0];for(let T of tests)if(T.includes(v)){let rest=T.filter(x=>x!==v&&!given.has(x)).length;if(rest<=2)cnt[rest]+=(T.length===q?10:1);}let z=cnt[0]*1000000+cnt[1]*1000+cnt[2];if(z>best){best=z;k=i;}}
 let x=left.splice(k,1)[0];ans.push(x);given.add(x);
 }return ans;
}
function fastFrame(A,B,j,pools,raw,extraRelax=true,explicitExtras=0,opts={}) {
 let {q,ma,mb,config}=pairedCore(A,B,j),F=1<<q,G=1<<(q+1),D=q;
 if(explicitExtras&1)config.push(F|ma);if(explicitExtras&2)config.push(G|mb);
 let extra=[];
 if(extraRelax&&!(explicitExtras&1)&&(A===2||A===3))extra.push(ma);
 if(extraRelax&&!(explicitExtras&2)&&(B===2||B===3))extra.push(mb);
 let valTests=shortTests(config,q,opts.more??2),c0=config;config=orderFast(config,q,valTests);
 let tests=valTests.map(T=>T.map(v=>config.indexOf(v)).sort((a,b)=>a-b)),k=config.length,S=(1<<q)-1,testByMax=Array.from({length:k},()=>[]);for(let t of tests)testByMax[t[t.length-1]].push(t);
 let keys=Object.fromEntries(Object.entries(pools).map(([q,T])=>[q,new Set(T.map(([U,F])=>canon(U,F)))])),testCache=new Map,passCache=new Map,frames=0,feasible=0,levels=Array(k-q+1).fill(0),survive=[];
 function check(U,F){
  let key=ekey(U)+';'+ekey(F);if(testCache.has(key))return testCache.get(key);let z;
  if(F.length===q){let loops=F.filter(e=>{let[a,b]=xy(e);return a===b}),cross=F.filter(e=>!loops.includes(e));z=keys[cross.length].has(canon(U.concat(loops),cross));}
  else{let A=U.concat(F),raw=ekey(A);if(passCache.has(raw))z=passCache.get(raw);else{z=!pass(A);if(passCache.size>100000)passCache.clear();passCache.set(raw,z);}}
  if(testCache.size>250000)testCache.clear();testCache.set(key,z);return z;
 }
 function ok(U,st,ids){return check(U,ids.map(i=>st[i]))}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*tags);return z}
 function complete(U,st,n){
  frames++;if(opts.noMom){feasible++;if(survive.length<10000)survive.push({U,st,n});return;}
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},rhs=emb(1n<<BigInt(n+1),S,n+2),L=[],options=[],used=new Set(U.concat(st));
  for(let i=0;i<k;i++){
   rhs^=emb(mom(st[i]),config[i],n+2);let T=[];
   for(let e of expand(n))if(!used.has(e)){let r=st.slice();r[i]=e;if(tests.filter(T=>T.includes(i)).every(T=>ok(U,r,T))){L.push(emb(mom(e),config[i],n+2));T.push(e)}}
   options.push(T);
  }
  for(let x of extra){for(let r=1;r<=n;r++)L.push(emb((1n<<BigInt(r))^1n,x,n+2));L.push(emb(1n<<BigInt(n+1),x,n+2));}
  if(span(L)(rhs)===0n){feasible++;if(survive.length<10000)survive.push({U,st,n,opts:options});}
 }
 let groups=[];for(let x of [1,2,3]){let I=seq(q).filter(i=>((ma>>i&1)|((mb>>i&1)<<1))===x);if(I.length)groups.push(I)}
 for(let [U,T] of raw[q]){let [V,W]=compact(U,T),n=Math.max(...V.concat(W).flatMap(xy))+1;
  function dfs(st,n){levels[st.length-q]++;if(st.length===k){complete(V,st,n);return}let idx=st.length,used=new Set(V.concat(st));for(let e of expand(n)){if(used.has(e))continue;let t=st.concat(e);if(testByMax[idx].every(ids=>ok(V,t,ids)))dfs(t,Math.max(n,1+e%64));}}
  function assign(g,R,P){
   if(g===groups.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(V,P,ids)))dfs(P,n);return}
   let I=groups[g];function choose(start,chosen){if(chosen.length===I.length){let Q=P.slice();I.forEach((v,i)=>Q[v]=chosen[i]);assign(g+1,R.filter(e=>!chosen.includes(e)),Q);return;}for(let i=start;i<R.length;i++)choose(i+1,chosen.concat(R[i]));}
   choose(0,[]);
  }
  assign(0,W,Array(q).fill(null));
 }
 return {A,B,j,q,config,extra,tests:tests.length,frames,feasible,levels,survive};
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

function variants(A){if(A===1)return [[0]];if(A===2)return [[],[0],[0,(1<<A)-1]];if(A===3)return [[],[0],[(1<<A)-1]];return [[],[0]]}
function extensionCase(core,E,D,pools){
 let {q,ma,mb,A,B,j}=core,k0=core.config.length,S=(1<<q)-1,F=1<<q,G=1<<(q+1),config=core.config.concat(E),k=config.length,tests=[];
 for(let mask=0;mask<1<<k;mask++){let L=seq(k).filter(i=>mask>>i&1);if(L.length>=q&&L.reduce((v,i)=>v^config[i],0)===S)tests.push(L)}
 let tm=Array.from({length:k},()=>[]);for(let T of tests)tm[T[T.length-1]].push(T);
 let keys=Object.fromEntries(Object.entries(pools).map(([q,L])=>[q,new Set(L.map(([U,F])=>canon(U,F)))])),testCache=new Map,passCache=new Map,frames=0,feasible=0,levels=Array(k-k0+1).fill(0),survive=[];
 function check(U,F){let key=ekey(U)+';'+ekey(F);if(testCache.has(key))return testCache.get(key);let z;if(F.length===q){let loops=F.filter(e=>{let[a,b]=xy(e);return a===b}),cross=F.filter(e=>!loops.includes(e));z=keys[cross.length].has(canon(U.concat(loops),cross));}else{let A=U.concat(F),raw=ekey(A);if(passCache.has(raw))z=passCache.get(raw);else{z=!pass(A);if(passCache.size>100000)passCache.clear();passCache.set(raw,z);}}if(testCache.size>200000)testCache.clear();testCache.set(key,z);return z;}
 function ok(U,st,ids){return check(U,ids.map(i=>st[i]))}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*tags);return z}
 function complete(U,st,n){frames++;let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},rhs=emb(1n<<BigInt(n+1),S,n+2),L=[],opts=[],used=new Set(U.concat(st));for(let i=0;i<k;i++){rhs^=emb(mom(st[i]),config[i],n+2);let T=[];for(let e of expand(n))if(!used.has(e)){let r=st.slice();r[i]=e;if(tests.filter(T=>T.includes(i)).every(T=>ok(U,r,T))){L.push(emb(mom(e),config[i],n+2));T.push(e)}}opts.push(T);}
 if(span(L)(rhs)===0n){feasible++;survive.push({U,st,n,opts});}
 }
 let seed=new Map,identity=[seq(k0)];for(let o of core.survive){let key=frameCanon(o.U,o.st,identity);if(!seed.has(key))seed.set(key,o);}
 for(let {U,st,n} of seed.values()){
  if(!tests.filter(T=>T[T.length-1]<k0).every(T=>ok(U,st,T)))continue;
  function dfs(st,n){levels[st.length-k0]++;if(st.length===k){complete(U,st,n);return}let used=new Set(U.concat(st)),i=st.length;for(let e of expand(n))if(!used.has(e)){let r=st.concat(e);if(tm[i].every(T=>ok(U,r,T)))dfs(r,Math.max(n,1+e%64));}}
  dfs(st,n);
 }
 return {A,B,j,q,E,D,config,tests:tests.length,seed:seed.size,frames,feasible,levels,survive};
}

function demand(got,want,tag){if(JSON.stringify(got)!==JSON.stringify(want))throw Error(tag+': '+JSON.stringify(got)+' != '+JSON.stringify(want));}
let fam=family(6),bad=[...fam[6].values()].filter(E=>!pass(E)),all={},pools={};
demand(fam.map(x=>x.size),[1,2,5,14,38,107,318],'unflagged');demand(bad.length,8,'bad');
let AR=[[8,0],[37,0],[84,3,1],[110,14,10],[84,25,23],[37,22],[8]],CR=[[8,0],[25,0],[39,3,1],[33,8],[14,7],[3],[0]];
for(let q=0;q<=6;q++){let a=stages(bad,q,6,false),b=stages(bad,q,6,true);demand(a.rounds,AR[q],'all flag '+q);demand(b.rounds,CR[q],'cross flag '+q);all[q]=[...a.B.values()];pools[q]=[...b.B.values()];}
let P=[];for(let A=1;A<=6;A++)for(let B=1;B<=A;B++)for(let j=0;j<=B;j++)if(A+B-j<=6)P.push([A,B,j]);
P.sort((x,y)=>(x[0]+x[1]-x[2])-(y[0]+y[1]-y[2]));
const wantCore=[{"A":1,"B":1,"j":1,"q":1,"config":[1,3,5],"extra":[],"tests":1,"frames":0,"feasible":0,"levels":[0,0,0]},{"A":1,"B":1,"j":0,"q":2,"config":[1,2,5,10],"extra":[],"tests":1,"frames":594,"feasible":594,"levels":[2,32,594]},{"A":2,"B":1,"j":1,"q":2,"config":[1,2,5,6,9],"extra":[3],"tests":2,"frames":0,"feasible":0,"levels":[2,32,0,0]},{"A":2,"B":2,"j":2,"q":2,"config":[1,2,5,6,9,10],"extra":[3,3],"tests":3,"frames":0,"feasible":0,"levels":[1,16,0,0,0]},{"A":2,"B":1,"j":0,"q":3,"config":[1,2,4,9,10,20],"extra":[3],"tests":2,"frames":3268,"feasible":1096,"levels":[30,543,160,3268]},{"A":2,"B":2,"j":1,"q":3,"config":[1,2,4,9,10,17,20],"extra":[3,5],"tests":4,"frames":1336,"feasible":88,"levels":[60,1086,320,6536,1336]},{"A":3,"B":1,"j":1,"q":3,"config":[1,2,4,9,10,12,17],"extra":[7],"tests":4,"frames":0,"feasible":0,"levels":[30,543,142,0,0]},{"A":3,"B":2,"j":2,"q":3,"config":[1,2,4,9,12,10,17,18],"extra":[7,3],"tests":7,"frames":0,"feasible":0,"levels":[30,543,142,0,0,0]},{"A":3,"B":3,"j":3,"q":3,"config":[1,2,4,9,10,12,17,18,20],"extra":[7,7],"tests":13,"frames":0,"feasible":0,"levels":[10,181,42,0,0,0,0]},{"A":2,"B":2,"j":0,"q":4,"config":[1,2,4,8,17,18,36,40],"extra":[3,12],"tests":4,"frames":1880,"feasible":976,"levels":[138,2586,1086,23793,1880]},{"A":3,"B":1,"j":0,"q":4,"config":[1,2,4,8,17,18,20,40],"extra":[7],"tests":4,"frames":954,"feasible":682,"levels":[92,1724,628,40,954]},{"A":3,"B":2,"j":1,"q":4,"config":[1,2,4,8,17,18,20,33,40],"extra":[7,9],"tests":8,"frames":328,"feasible":156,"levels":[276,5172,1958,120,2862,328]},{"A":3,"B":3,"j":2,"q":4,"config":[1,2,4,8,17,20,18,40,33,34],"extra":[7,11],"tests":15,"frames":0,"feasible":0,"levels":[276,5172,1958,120,2862,234,0]},{"A":4,"B":1,"j":1,"q":4,"config":[1,2,4,8,17,18,20,24,33],"extra":[],"tests":8,"frames":0,"feasible":0,"levels":[92,1724,634,28,0,0]},{"A":4,"B":2,"j":2,"q":4,"config":[1,2,4,8,17,20,24,18,33,34],"extra":[3],"tests":14,"frames":0,"feasible":0,"levels":[138,2586,936,57,0,0,0]},{"A":4,"B":3,"j":3,"q":4,"config":[1,2,4,8,17,24,18,20,33,34,36],"extra":[7],"tests":26,"frames":0,"feasible":0,"levels":[92,1724,634,28,0,0,0,0]},{"A":4,"B":4,"j":4,"q":4,"config":[1,2,4,8,17,18,20,24,33,34,36,40],"extra":[],"tests":45,"frames":0,"feasible":0,"levels":[23,431,144,4,0,0,0,0,0]},{"A":3,"B":2,"j":0,"q":5,"config":[1,2,4,8,16,33,34,36,72,80],"extra":[7,24],"tests":8,"frames":126,"feasible":8,"levels":[220,4220,2084,195,4454,126]},{"A":3,"B":3,"j":1,"q":5,"config":[1,2,4,8,16,33,34,36,72,80,65],"extra":[7,25],"tests":16,"frames":6,"feasible":2,"levels":[660,12660,6477,585,13362,378,6]},{"A":4,"B":1,"j":0,"q":5,"config":[1,2,4,8,16,33,34,36,40,80],"extra":[],"tests":8,"frames":0,"feasible":0,"levels":[110,2110,930,74,0,0]},{"A":4,"B":2,"j":1,"q":5,"config":[1,2,4,8,16,33,34,36,40,65,80],"extra":[17],"tests":16,"frames":0,"feasible":0,"levels":[440,8440,4052,332,0,0,0]},{"A":4,"B":3,"j":2,"q":5,"config":[1,2,4,8,16,33,36,40,34,80,65,66],"extra":[19],"tests":30,"frames":0,"feasible":0,"levels":[660,12660,5900,558,0,0,0,0]},{"A":4,"B":4,"j":3,"q":5,"config":[1,2,4,8,16,33,40,34,36,80,65,66,68],"extra":[],"tests":54,"frames":0,"feasible":0,"levels":[440,8440,4052,332,0,0,0,0,0]},{"A":5,"B":1,"j":1,"q":5,"config":[1,2,4,8,16,33,34,36,40,48,65],"extra":[],"tests":16,"frames":0,"feasible":0,"levels":[110,2110,996,67,0,0,0]},{"A":5,"B":2,"j":2,"q":5,"config":[1,2,4,8,16,33,36,40,48,34,65,66],"extra":[3],"tests":28,"frames":0,"feasible":0,"levels":[220,4220,1904,135,0,0,0,0]},{"A":5,"B":3,"j":3,"q":5,"config":[1,2,4,8,16,33,40,48,34,36,65,66,68],"extra":[7],"tests":52,"frames":0,"feasible":0,"levels":[220,4220,1904,178,0,0,0,0,0]},{"A":5,"B":4,"j":4,"q":5,"config":[1,2,4,8,16,33,48,34,36,40,65,66,68,72],"extra":[],"tests":93,"frames":0,"feasible":0,"levels":[110,2110,996,67,0,0,0,0,0,0]},{"A":5,"B":5,"j":5,"q":5,"config":[1,2,4,8,16,33,34,36,40,48,65,66,68,72,80],"extra":[],"tests":161,"frames":0,"feasible":0,"levels":[22,422,180,9,0,0,0,0,0,0,0]},{"A":3,"B":3,"j":0,"q":6,"config":[1,2,4,8,16,32,65,66,68,136,144,160],"extra":[7,56],"tests":16,"frames":0,"feasible":0,"levels":[160,3120,1788,240,5694,44,0]},{"A":4,"B":2,"j":0,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,144,160],"extra":[48],"tests":16,"frames":0,"feasible":0,"levels":[120,2340,1154,132,4,48,0]},{"A":4,"B":3,"j":1,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,144,160,129],"extra":[49],"tests":32,"frames":0,"feasible":0,"levels":[480,9360,4946,517,16,192,0,0]},{"A":4,"B":4,"j":2,"q":6,"config":[1,2,4,8,16,32,65,68,72,66,144,160,129,130],"extra":[],"tests":60,"frames":0,"feasible":0,"levels":[720,14040,7212,950,24,288,0,0,0]},{"A":5,"B":1,"j":0,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,80,160],"extra":[],"tests":16,"frames":0,"feasible":0,"levels":[48,936,440,39,2,0,0]},{"A":5,"B":2,"j":1,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,80,129,160],"extra":[33],"tests":32,"frames":0,"feasible":0,"levels":[240,4680,2320,216,10,0,0,0]},{"A":5,"B":3,"j":2,"q":6,"config":[1,2,4,8,16,32,65,68,72,80,66,160,129,130],"extra":[35],"tests":60,"frames":0,"feasible":0,"levels":[480,9360,4518,487,21,0,0,0,0]},{"A":5,"B":4,"j":3,"q":6,"config":[1,2,4,8,16,32,65,72,80,66,68,160,129,130,132],"extra":[],"tests":108,"frames":0,"feasible":0,"levels":[480,9360,4518,654,21,0,0,0,0,0]},{"A":5,"B":5,"j":4,"q":6,"config":[1,2,4,8,16,32,65,80,66,68,72,160,129,130,132,136],"extra":[],"tests":189,"frames":0,"feasible":0,"levels":[240,4680,2320,216,10,0,0,0,0,0,0]},{"A":6,"B":1,"j":1,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,80,96,129],"extra":[],"tests":32,"frames":0,"feasible":0,"levels":[48,936,448,44,0,0,0,0]},{"A":6,"B":2,"j":2,"q":6,"config":[1,2,4,8,16,32,65,68,72,80,96,66,129,130],"extra":[3],"tests":56,"frames":0,"feasible":0,"levels":[120,2340,1116,112,3,0,0,0,0]},{"A":6,"B":3,"j":3,"q":6,"config":[1,2,4,8,16,32,65,72,80,96,66,68,129,130,132],"extra":[7],"tests":104,"frames":0,"feasible":0,"levels":[160,3120,1492,174,7,0,0,0,0,0]},{"A":6,"B":4,"j":4,"q":6,"config":[1,2,4,8,16,32,65,80,96,66,68,72,129,130,132,136],"extra":[],"tests":186,"frames":0,"feasible":0,"levels":[120,2340,1116,180,3,0,0,0,0,0,0]},{"A":6,"B":5,"j":5,"q":6,"config":[1,2,4,8,16,32,65,96,66,68,72,80,129,130,132,136,144],"extra":[],"tests":322,"frames":0,"feasible":0,"levels":[48,936,448,44,0,0,0,0,0,0,0,0]},{"A":6,"B":6,"j":6,"q":6,"config":[1,2,4,8,16,32,65,66,68,72,80,96,129,130,132,136,144,160],"extra":[],"tests":543,"frames":0,"feasible":0,"levels":[8,156,80,5,0,0,0,0,0,0,0,0,0]}],wantFull=[{"A":2,"B":1,"j":0,"q":3,"E":[8,11,16],"D":5,"config":[1,2,4,9,10,20,8,11,16],"tests":16,"seed":724,"frames":0,"feasible":0,"levels":[724,2518,0,0]},{"A":2,"B":2,"j":1,"q":3,"E":[16,21],"D":5,"config":[1,2,4,9,10,17,20,16,21],"tests":16,"seed":40,"frames":0,"feasible":0,"levels":[40,27,0]},{"A":2,"B":2,"j":1,"q":3,"E":[8,16],"D":5,"config":[1,2,4,9,10,17,20,8,16],"tests":16,"seed":40,"frames":22,"feasible":0,"levels":[40,27,22]},{"A":2,"B":2,"j":1,"q":3,"E":[8,16,21],"D":5,"config":[1,2,4,9,10,17,20,8,16,21],"tests":32,"seed":40,"frames":0,"feasible":0,"levels":[40,27,22,0]},{"A":2,"B":2,"j":1,"q":3,"E":[8,11,16,21],"D":5,"config":[1,2,4,9,10,17,20,8,11,16,21],"tests":64,"seed":40,"frames":0,"feasible":0,"levels":[40,27,0,0,0]},{"A":2,"B":2,"j":0,"q":4,"E":[32,44],"D":6,"config":[1,2,4,8,17,18,36,40,32,44],"tests":16,"seed":596,"frames":192,"feasible":0,"levels":[596,1888,192]},{"A":2,"B":2,"j":0,"q":4,"E":[16,32],"D":6,"config":[1,2,4,8,17,18,36,40,16,32],"tests":16,"seed":596,"frames":3215,"feasible":0,"levels":[596,1888,3215]},{"A":2,"B":2,"j":0,"q":4,"E":[16,32,44],"D":6,"config":[1,2,4,8,17,18,36,40,16,32,44],"tests":32,"seed":596,"frames":240,"feasible":0,"levels":[596,1888,3215,240]},{"A":2,"B":2,"j":0,"q":4,"E":[16,19,32,44],"D":6,"config":[1,2,4,8,17,18,36,40,16,19,32,44],"tests":64,"seed":596,"frames":0,"feasible":0,"levels":[596,1888,192,240,0]},{"A":3,"B":1,"j":0,"q":4,"E":[16,32],"D":6,"config":[1,2,4,8,17,18,20,40,16,32],"tests":16,"seed":402,"frames":2986,"feasible":0,"levels":[402,3820,2986]},{"A":3,"B":1,"j":0,"q":4,"E":[23,32],"D":6,"config":[1,2,4,8,17,18,20,40,23,32],"tests":16,"seed":402,"frames":0,"feasible":0,"levels":[402,0,0]},{"A":3,"B":2,"j":1,"q":4,"E":[32],"D":6,"config":[1,2,4,8,17,18,20,33,40,32],"tests":16,"seed":92,"frames":32,"feasible":0,"levels":[92,32]},{"A":3,"B":2,"j":1,"q":4,"E":[32,41],"D":6,"config":[1,2,4,8,17,18,20,33,40,32,41],"tests":32,"seed":92,"frames":0,"feasible":0,"levels":[92,32,0]},{"A":3,"B":2,"j":1,"q":4,"E":[16],"D":6,"config":[1,2,4,8,17,18,20,33,40,16],"tests":16,"seed":92,"frames":740,"feasible":0,"levels":[92,740]},{"A":3,"B":2,"j":1,"q":4,"E":[16,32],"D":6,"config":[1,2,4,8,17,18,20,33,40,16,32],"tests":32,"seed":92,"frames":188,"feasible":0,"levels":[92,740,188]},{"A":3,"B":2,"j":1,"q":4,"E":[16,32,41],"D":6,"config":[1,2,4,8,17,18,20,33,40,16,32,41],"tests":64,"seed":92,"frames":0,"feasible":0,"levels":[92,740,188,0]},{"A":3,"B":2,"j":1,"q":4,"E":[23],"D":6,"config":[1,2,4,8,17,18,20,33,40,23],"tests":16,"seed":92,"frames":0,"feasible":0,"levels":[92,0]},{"A":3,"B":2,"j":1,"q":4,"E":[23,32],"D":6,"config":[1,2,4,8,17,18,20,33,40,23,32],"tests":32,"seed":92,"frames":0,"feasible":0,"levels":[92,0,0]},{"A":3,"B":2,"j":1,"q":4,"E":[23,32,41],"D":6,"config":[1,2,4,8,17,18,20,33,40,23,32,41],"tests":64,"seed":92,"frames":0,"feasible":0,"levels":[92,0,0,0]},{"A":3,"B":2,"j":0,"q":5,"E":[64],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,64],"tests":16,"seed":4,"frames":4,"feasible":0,"levels":[4,4]},{"A":3,"B":2,"j":0,"q":5,"E":[64,88],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,64,88],"tests":32,"seed":4,"frames":0,"feasible":0,"levels":[4,4,0]},{"A":3,"B":2,"j":0,"q":5,"E":[32],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,32],"tests":16,"seed":4,"frames":0,"feasible":0,"levels":[4,0]},{"A":3,"B":2,"j":0,"q":5,"E":[32,64],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,32,64],"tests":32,"seed":4,"frames":0,"feasible":0,"levels":[4,0,0]},{"A":3,"B":2,"j":0,"q":5,"E":[32,64,88],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,32,64,88],"tests":64,"seed":4,"frames":0,"feasible":0,"levels":[4,0,0,0]},{"A":3,"B":2,"j":0,"q":5,"E":[39],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,39],"tests":16,"seed":4,"frames":0,"feasible":0,"levels":[4,0]},{"A":3,"B":2,"j":0,"q":5,"E":[39,64],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,39,64],"tests":32,"seed":4,"frames":0,"feasible":0,"levels":[4,0,0]},{"A":3,"B":2,"j":0,"q":5,"E":[39,64,88],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,39,64,88],"tests":64,"seed":4,"frames":0,"feasible":0,"levels":[4,0,0,0]},{"A":3,"B":3,"j":1,"q":5,"E":[],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65],"tests":16,"seed":1,"frames":1,"feasible":0,"levels":[1]},{"A":3,"B":3,"j":1,"q":5,"E":[64],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65,64],"tests":32,"seed":1,"frames":0,"feasible":0,"levels":[1,0]},{"A":3,"B":3,"j":1,"q":5,"E":[89],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65,89],"tests":32,"seed":1,"frames":0,"feasible":0,"levels":[1,0]},{"A":3,"B":3,"j":1,"q":5,"E":[32,64],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65,32,64],"tests":64,"seed":1,"frames":0,"feasible":0,"levels":[1,0,0]},{"A":3,"B":3,"j":1,"q":5,"E":[32,89],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65,32,89],"tests":64,"seed":1,"frames":0,"feasible":0,"levels":[1,0,0]},{"A":3,"B":3,"j":1,"q":5,"E":[39,89],"D":7,"config":[1,2,4,8,16,33,34,36,72,80,65,39,89],"tests":64,"seed":1,"frames":0,"feasible":0,"levels":[1,0,0]}];
demand(P.length,43,'paired core count');
let cores=[],completePanels=[];
console.log({unflagged:fam.map(x=>x.size),bad:bad.length,all:AR,cross:CR});
for(let [A,B,j] of P){let r=fastFrame(A,B,j,pools,all,true);let {q,config,extra,tests,frames,feasible,levels}=r,got={A,B,j,q,config,extra,tests,frames,feasible,levels};
 demand(got,wantCore[cores.length],'paired core '+cores.length);
 demand(r.survive.length,r.feasible,'no cap in feasible frames');
 cores.push(r);console.log(got);
}
for(let o of cores)if(o.feasible){
 let ma=(1<<o.A)-1,mb=((1<<o.j)-1)|(((1<<(o.B-o.j))-1)<<o.A);
 for(let a of variants(o.A))for(let b of variants(o.B))if(o.A+o.B+a.length+b.length>=6){
 if(o.A===o.B&&a.join(',')>b.join(','))continue;
 let E=a.map(x=>(1<<o.q)|(x?ma:0)).concat(b.map(x=>(1<<(o.q+1))|(x?mb:0)));
 completePanels.push({core:o,E});
 }}
demand(completePanels.length,33,'full panels');
let full=[];
for(let {core,E} of completePanels){
 fcache.clear();let r=extensionCase(core,E,core.q+2,pools),{A,B,j,q,D,config,tests,seed,frames,feasible,levels}=r,got={A,B,j,q,E,D,config,tests,seed,frames,feasible,levels};
 demand(got,wantFull[full.length],'full panel '+full.length);demand(feasible,0,'moment exclusion');full.push(got);console.log(got);
}
console.log('PASS: rank-eight shortest-six, any N≥12 with exactly two occupied outside quotient classes excluded');
