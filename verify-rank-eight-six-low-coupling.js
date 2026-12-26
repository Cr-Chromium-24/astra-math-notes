// Exact low-coupling exclusion for rank-eight shortest-six radial systems.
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

const pc=x=>x?1+pc(x&(x-1)):0;
const perm3=[[0,1,2],[0,2,1],[1,0,2],[1,2,0],[2,0,1],[2,1,0]];
function offs(mask){let A=pc(mask),s=[];for(let i=0;i<6;i++)if(mask>>i&1)s.push(1<<i);if(A===0)return[[0]];if(A===1)return[[0,...s]];if(A===2)return[s,[0,...s],[0,...s,mask]];if(A===3)return[s,[0,...s],[...s,mask]];return[s,[0,...s]];}
function stab(T){const Z=new Set(T);return Array.from({length:64},(_,i)=>i).filter(v=>T.every(t=>Z.has(t^v)))}
function typ(a,t){return pc(a)+':'+t.length+':'+t.includes(0)}
function keyOf(r){let a=[r.a,r.b,r.c],t=[r.x,r.y,r.w],s=Array.from(new Set(stab(t[0]).flatMap(u=>stab(t[1]).flatMap(v=>stab(t[2]).map(w=>u^v^w))))),best=null;
 for(let P of perm3){let a2=P.map(i=>a[i]),types=P.map(i=>typ(a[i],t[i])).join(';');
 for(let z of s){let c=r.z^z,prof=Array.from({length:6},(_,i)=>((a2[0]>>i&1)|((a2[1]>>i&1)<<1)|((a2[2]>>i&1)<<2)|((c>>i&1)<<3))).sort((a,b)=>a-b).join(',');let key=types+'#'+prof;if(best===null||key<best)best=key;}}
 return best;
}
function fullSig(r){return [1,2,4,8,16,32,...r.x.map(x=>64|x),...r.y.map(x=>128|x),...r.w.map(x=>192|(x^r.z))]}
function shortestSigSets(sig){let S=63,out=sig.slice(6),ret=[],shorter=0;
 for(let mask=0;mask<1<<out.length;mask++){let x=0,L=[];for(let i=0;i<out.length;i++)if(mask>>i&1){x^=out[i];L.push(out[i])}if(x>>6)continue;let y=x^S,R=[1,2,4,8,16,32].filter(v=>y&v).concat(L);if(R.length<6)shorter++;if(R.length===6)ret.push(R)}
 return{ret,shorter};
}
function menu(T){let a=T.reduce((v,x)=>v|(x^T[0]),0),A=pc(a);if(A>=4)return{bad:'A>=4'};
 let choices=offs(a).filter(L=>L.length===T.length);for(let L of choices){let S=new Set(L);for(let v of L){let d=T[0]^v;if(T.every(t=>S.has(t^d)))return{a,A,L,d};}}
 throw Error('no menu '+T);
}
function newProfile(sig,B){
 let vals=[0];for(let v of B){if(vals.includes(v))throw Error('dependent');vals=vals.concat(vals.map(x=>x^v));}
 let basis=B.slice();for(let v of sig)if(!vals.includes(v)){basis.push(v);vals=vals.concat(vals.map(x=>x^v));if(vals.length===256)break;}
 if(vals.length!==256)throw Error('rank');
 let C=sig.map(v=>vals.indexOf(v)),G=[1,2,3].map(x=>C.filter(c=>c>>6===x).map(c=>c&63));
 if(G.some(T=>!T.length))return{bad:'two groups'};
 let M=G.map(menu);if(M.some(m=>m.bad))return{bad:'A>=4'};
 let [a,b,c]=M.map(x=>x.a),[x,y,w]=M.map(m=>m.L),z=M.reduce((v,m)=>v^m.d,0),q=pc(a|b|c|z);
 return{a,b,c,x,y,w,z,q,A:pc(a),B:pc(b),C:pc(c),N:sig.length};
}
function configFrom(r){
 let indices=seq(6).filter(i=>((r.a|r.b|r.c|r.z)>>i&1));
 let m=x=>indices.reduce((s,i,j)=>s|((x>>i&1)<<j),0),q=r.q,F=1<<q,G=1<<(q+1),a=m(r.a),b=m(r.b),c=m(r.c),z=m(r.z);
 let cfg=seq(q).map(i=>1<<i).concat(r.x.map(x=>F|m(x)),r.y.map(x=>G|m(x)),r.w.map(x=>F|G|m(x^r.z)));
 return{q,F,G,a,b,c,z,cfg};
}
function testSet(config,q,maxExtra=2){
 let out=config.slice(q),S=(1<<q)-1,rows=[];
 for(let mask=0;mask<1<<out.length;mask++){let x=0,L=[];for(let i=0;i<out.length;i++)if(mask>>i&1){x^=out[i];L.push(out[i])}if(x>>q)continue;let y=x^S,R=seq(q).map(i=>1<<i).filter(v=>y&v).concat(L);if(R.length>=q&&R.length<=q+maxExtra)rows.push(R)}
 return rows;
}
const fullKeys=Object.fromEntries(Object.entries(pools).map(([q,T])=>[q,new Set(T.map(([U,F])=>canon(U,F)))]));
const fullTestMemo=new Map;
function generalTest(U,F,q){
 let raw=ekey(U)+';'+ekey(F)+';'+q;if(fullTestMemo.has(raw))return fullTestMemo.get(raw);
 let z;if(F.length===q){let loops=F.filter(e=>{let[a,b]=xy(e);return a===b}),cross=F.filter(e=>!loops.includes(e));z=fullKeys[cross.length].has(canon(U.concat(loops),cross))}
 else z=!pass(U.concat(F));
 if(fullTestMemo.size>250000)fullTestMemo.clear();fullTestMemo.set(raw,z);return z;
}
function threeCase(r,opts={}){
 let {q,F,G,a,b,c,z,cfg}=configFrom(r),D=q+2,S=(1<<q)-1,
 valTests=testSet(cfg,q,opts.extra??2),config=orderFast(cfg,q,valTests),
 k=config.length,tests=valTests.map(T=>T.map(v=>config.indexOf(v)).sort((a,b)=>a-b)),
 testByMax=Array.from({length:k},()=>[]),testBySig=Array.from({length:k},()=>[]),frames=0,feasible=0,levels=Array(k-q+1).fill(0),survive=[];
 for(let T of tests){testByMax[T[T.length-1]].push(T);for(let i of T)testBySig[i].push(T)}
 function ok(U,st,ids){return generalTest(U,ids.map(i=>st[i]),q)}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*tags);return z}
 function complete(U,st,n){
  frames++;
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},rhs=emb(1n<<BigInt(n+1),S,n+2),L=[],options=[],used=new Set(U.concat(st));
  for(let i=0;i<k;i++){
   rhs^=emb(mom(st[i]),config[i],n+2);let T=[];
   for(let e of expand(n))if(!used.has(e)){let old=st[i];st[i]=e;if(testBySig[i].every(T=>ok(U,st,T))){L.push(emb(mom(e),config[i],n+2));T.push(e)}st[i]=old;}
   options.push(T);
  }
  if(span(L)(rhs)===0n){feasible++;if(survive.length<(opts.cap??20000))survive.push({U,st:st.slice(),n,opts:options});}
 }
 let groupMap=new Map;
 for(let i=0;i<q;i++){let v=(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2)|((z>>i&1)<<3);if(!groupMap.has(v))groupMap.set(v,[]);groupMap.get(v).push(i)}
 let groups=[...groupMap.values()];
 for(let [U,T] of all[q]){let [V,W]=compact(U,T),n=Math.max(...V.concat(W).flatMap(xy))+1;
  function dfs(st,n){levels[st.length-q]++;if(st.length===k){complete(V,st,n);return}let idx=st.length,used=new Set(V.concat(st));for(let e of expand(n)){if(used.has(e))continue;st.push(e);if(testByMax[idx].every(ids=>ok(V,st,ids)))dfs(st,Math.max(n,1+e%64));st.pop();}}
  function assign(g,R,P){
   if(g===groups.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(V,P,ids)))dfs(P,n);return}
   let I=groups[g];function choose(start,chosen){if(chosen.length===I.length){let Q=P.slice();I.forEach((v,i)=>Q[v]=chosen[i]);assign(g+1,R.filter(e=>!chosen.includes(e)),Q);return;}for(let i=start;i<R.length;i++)choose(i+1,chosen.concat(R[i]));}
   choose(0,[]);
  }
  assign(0,W,Array(q).fill(null));
 }
 return{r,q,config,tests:tests.length,frames,feasible,levels,survive};
}

let raw=[];
function norm(L,n,k){
 if(n===0){
  let [a,b,c,z]=[0,0,0,0];L.forEach((v,i)=>{if(v&1)a|=1<<i;if(v&2)b|=1<<i;if(v&4)c|=1<<i;if(v&8)z|=1<<i});
  let A=pc(a),B=pc(b),C=pc(c),q=pc(a|b|c|z);if(A>3||A<B||B<C||q>2)return;
  for(let x of offs(a))for(let y of offs(b))for(let w of offs(c)){
   let N=6+x.length+y.length+w.length;if(N<12)continue;
   if(!x.every(i=>y.every(j=>w.every(h=>pc(i^j^h^z)<=3))))continue;
   raw.push({A,B,C,q,N,a,b,c,z,x,y,w});
  }
  return;
 }
 for(let i=k;i<16;i++)norm(L.concat(i),n-1,i);
}
norm([],6,0);demand(raw.length,192,'raw q<=2');let map=new Map;
for(let r of raw){let k=keyOf(r);if(!map.has(k))map.set(k,r);}
let panels=[...map.values()];demand(panels.length,44,'profile orbits');
const expected=[{"r":{"A":1,"B":1,"C":1,"q":1,"N":12,"a":32,"b":32,"c":32,"z":0,"x":[0,32],"y":[0,32],"w":[0,32]},"config":[1,2,3,4,5,6,7],"tests":16,"frames":0,"feasible":0,"levels":[0,0,0,0,0,0,0]},{"r":{"A":2,"B":0,"C":0,"q":2,"N":12,"a":48,"b":0,"c":0,"z":0,"x":[0,16,32,48],"y":[0],"w":[0]},"config":[1,2,4,7,5,6,8,12],"tests":16,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":0,"q":2,"N":12,"a":48,"b":32,"c":0,"z":0,"x":[0,16,32],"y":[0,32],"w":[0]},"config":[1,2,5,6,4,8,10,12],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":0,"q":2,"N":13,"a":48,"b":32,"c":0,"z":0,"x":[0,16,32,48],"y":[0,32],"w":[0]},"config":[1,2,4,7,5,6,8,10,12],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":1,"B":1,"C":1,"q":2,"N":12,"a":16,"b":32,"c":32,"z":0,"x":[0,16],"y":[0,32],"w":[0,32]},"config":[1,2,4,5,8,10,12,14],"tests":16,"frames":1112,"feasible":8,"levels":[2,32,132,2216,3920,4946,1112]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":12,"a":48,"b":32,"c":32,"z":0,"x":[16,32],"y":[0,32],"w":[0,32]},"config":[1,2,5,6,8,10,12,14],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":13,"a":48,"b":32,"c":32,"z":0,"x":[0,16,32],"y":[0,32],"w":[0,32]},"config":[1,2,5,6,4,8,10,12,14],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":14,"a":48,"b":32,"c":32,"z":0,"x":[0,16,32,48],"y":[0,32],"w":[0,32]},"config":[1,2,4,7,5,6,8,10,12,14],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":12,"a":48,"b":48,"c":0,"z":0,"x":[16,32],"y":[0,16,32],"w":[0]},"config":[1,2,9,10,8,5,6,12],"tests":16,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":13,"a":48,"b":48,"c":0,"z":0,"x":[16,32],"y":[0,16,32,48],"w":[0]},"config":[1,2,8,11,9,10,5,6,12],"tests":32,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":13,"a":48,"b":48,"c":0,"z":0,"x":[0,16,32],"y":[0,16,32],"w":[0]},"config":[1,2,5,6,4,9,10,8,12],"tests":32,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":14,"a":48,"b":48,"c":0,"z":0,"x":[0,16,32],"y":[0,16,32,48],"w":[0]},"config":[1,2,8,11,9,10,5,6,4,12],"tests":64,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":15,"a":48,"b":48,"c":0,"z":0,"x":[0,16,32,48],"y":[0,16,32,48],"w":[0]},"config":[1,2,4,7,5,6,8,11,9,10,12],"tests":128,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":12,"a":48,"b":16,"c":32,"z":0,"x":[16,32],"y":[0,16],"w":[0,32]},"config":[1,2,5,6,8,9,12,14],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":13,"a":48,"b":16,"c":32,"z":0,"x":[0,16,32],"y":[0,16],"w":[0,32]},"config":[1,2,5,6,4,8,9,12,14],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":14,"a":48,"b":16,"c":32,"z":0,"x":[0,16,32,48],"y":[0,16],"w":[0,32]},"config":[1,2,4,7,5,6,8,9,12,14],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":12,"a":48,"b":48,"c":32,"z":0,"x":[16,32],"y":[16,32],"w":[0,32]},"config":[1,2,5,6,9,10,12,14],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":13,"a":48,"b":48,"c":32,"z":0,"x":[16,32],"y":[0,16,32],"w":[0,32]},"config":[1,2,9,10,8,5,6,12,14],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":14,"a":48,"b":48,"c":32,"z":0,"x":[16,32],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,8,11,9,10,5,6,12,14],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":14,"a":48,"b":48,"c":32,"z":0,"x":[0,16,32],"y":[0,16,32],"w":[0,32]},"config":[1,2,5,6,4,9,10,8,12,14],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":15,"a":48,"b":48,"c":32,"z":0,"x":[0,16,32],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,8,11,9,10,5,6,4,12,14],"tests":128,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":16,"a":48,"b":48,"c":32,"z":0,"x":[0,16,32,48],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,4,7,5,6,8,11,9,10,12,14],"tests":256,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":1,"C":0,"q":2,"N":12,"a":48,"b":16,"c":0,"z":32,"x":[0,16,32],"y":[0,16],"w":[0]},"config":[1,2,5,6,4,8,9,14],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":12,"a":48,"b":48,"c":0,"z":32,"x":[16,32],"y":[0,16,32],"w":[0]},"config":[1,2,9,10,8,5,6,14],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":13,"a":48,"b":48,"c":0,"z":32,"x":[0,16,32],"y":[0,16,32],"w":[0]},"config":[1,2,5,6,4,9,10,8,14],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":12,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[16,32],"w":[16,32]},"config":[1,2,5,6,9,10,13,14],"tests":16,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":13,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[16,32],"w":[0,16,32]},"config":[1,2,13,14,12,5,6,9,10],"tests":32,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":14,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[16,32],"w":[0,16,32,48]},"config":[1,2,12,15,13,14,5,6,9,10],"tests":64,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":14,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,9,10,8,5,6,13,14,12],"tests":64,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":15,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[0,16,32],"w":[0,16,32,48]},"config":[1,2,12,15,13,14,5,6,9,10,8],"tests":128,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":16,"a":48,"b":48,"c":48,"z":0,"x":[16,32],"y":[0,16,32,48],"w":[0,16,32,48]},"config":[1,2,8,11,9,10,5,6,12,15,13,14],"tests":256,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":15,"a":48,"b":48,"c":48,"z":0,"x":[0,16,32],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,5,6,4,9,10,13,14,8,12],"tests":128,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":16,"a":48,"b":48,"c":48,"z":0,"x":[0,16,32],"y":[0,16,32],"w":[0,16,32,48]},"config":[1,2,12,15,13,14,5,6,9,10,4,8],"tests":256,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":17,"a":48,"b":48,"c":48,"z":0,"x":[0,16,32],"y":[0,16,32,48],"w":[0,16,32,48]},"config":[1,2,8,11,9,10,5,6,12,15,13,14,4],"tests":512,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":18,"a":48,"b":48,"c":48,"z":0,"x":[0,16,32,48],"y":[0,16,32,48],"w":[0,16,32,48]},"config":[1,2,4,7,5,6,8,11,9,10,12,15,13,14],"tests":1024,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0,0,0,0]},{"r":{"A":1,"B":1,"C":1,"q":2,"N":12,"a":16,"b":16,"c":16,"z":32,"x":[0,16],"y":[0,16],"w":[0,16]},"config":[1,2,4,5,8,9,14,15],"tests":16,"frames":0,"feasible":0,"levels":[2,32,132,2216,5536,1168,0]},{"r":{"A":2,"B":1,"C":1,"q":2,"N":13,"a":48,"b":16,"c":16,"z":32,"x":[0,16,32],"y":[0,16],"w":[0,16]},"config":[1,2,5,6,4,8,9,14,15],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":1,"q":2,"N":14,"a":48,"b":48,"c":16,"z":32,"x":[0,16,32],"y":[0,16,32],"w":[0,16]},"config":[1,2,5,6,4,9,10,8,14,15],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":12,"a":48,"b":48,"c":48,"z":32,"x":[16,32],"y":[16,32],"w":[16,32]},"config":[1,2,5,6,9,10,15,12],"tests":16,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":13,"a":48,"b":48,"c":48,"z":32,"x":[16,32],"y":[16,32],"w":[0,16,32]},"config":[1,2,15,12,14,5,6,9,10],"tests":32,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":14,"a":48,"b":48,"c":48,"z":32,"x":[16,32],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,9,10,8,5,6,15,12,14],"tests":64,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":15,"a":48,"b":48,"c":48,"z":32,"x":[0,16,32],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,5,6,4,9,10,15,12,8,14],"tests":128,"frames":0,"feasible":0,"levels":[2,32,0,0,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":0,"q":2,"N":13,"a":48,"b":48,"c":0,"z":48,"x":[0,16,32],"y":[0,16,32],"w":[0]},"config":[1,2,5,6,4,9,10,8,15],"tests":32,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0]},{"r":{"A":2,"B":2,"C":2,"q":2,"N":15,"a":48,"b":48,"c":48,"z":48,"x":[0,16,32],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,5,6,4,9,10,14,13,8,15],"tests":128,"frames":0,"feasible":0,"levels":[1,16,0,0,0,0,0,0,0,0]}];
let tot=0,surv=[],fullMom=0;
for(let [i,r] of panels.entries()){
 let z=threeCase(r,{extra:20});let got={r:z.r,config:z.config,tests:z.tests,frames:z.frames,feasible:z.feasible,levels:z.levels};demand(got,expected[i],'q<=2 panel '+i);
 tot+=z.frames;fullMom+=z.feasible;demand(z.survive.length,z.feasible,'no retention cap');
 if(z.feasible)surv.push(z);
}
demand([tot,fullMom,surv.length],[1112,8,1],'moment totals');
let x=surv[0],identity=[seq(x.config.length)],D=x.q+2,S=(1<<x.q)-1;
let K=new Map;for(let fr of x.survive){let k=frameCanon(fr.U,fr.st,identity);if(!K.has(k))K.set(k,fr)}
let log=[K.size];
function emb(m,c,t){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*t);return z}
while(true){
 let N=new Map;
 for(let [key,fr] of K){let {U,st,n,opts}=fr,mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},rhs=emb(1n<<BigInt(n+1),S,n+2),L=[],newopts=[];
  for(let i=0;i<st.length;i++){
   rhs^=emb(mom(st[i]),x.config[i],n+2);
   let cand=opts[i].filter(e=>{let t=st.slice();t[i]=e;return K.has(frameCanon(U,t,identity))});
   newopts.push(cand);for(let e of cand)L.push(emb(mom(e),x.config[i],n+2));
  }
  if(span(L)(rhs)===0n)N.set(key,{...fr,opts:newopts});
 }
 if(N.size===K.size){K=N;break}K=N;log.push(K.size);
}
demand(log,[2,0],'necessary replacement closure');
console.log({profiles:panels.length,tot,fullMom,log});
console.log('PASS: all rank-eight shortest-six configurations with q<=2 excluded.');
