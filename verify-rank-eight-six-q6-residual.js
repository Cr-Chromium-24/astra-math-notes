// Exact rank-eight shortest-six radial systems: q=6 exclusion.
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

function demand(got,want,tag){if(JSON.stringify(got)!==JSON.stringify(want))throw Error(tag+': '+JSON.stringify(got)+' != '+JSON.stringify(want));}
let fam=family(6),bad=[...fam[6].values()].filter(E=>!pass(E)),all={},pools={};
demand(fam.map(x=>x.size),[1,2,5,14,38,107,318],'unflagged');demand(bad.length,8,'bad');
let AR=[[8,0],[37,0],[84,3,1],[110,14,10],[84,25,23],[37,22],[8]],CR=[[8,0],[25,0],[39,3,1],[33,8],[14,7],[3],[0]];
for(let q=0;q<=6;q++){let a=stages(bad,q,6,false),b=stages(bad,q,6,true);demand(a.rounds,AR[q],'all flag '+q);demand(b.rounds,CR[q],'cross flag '+q);all[q]=[...a.B.values()];pools[q]=[...b.B.values()];}
function pairAnyQ(A,B,j,q,pools,raw,opts={}) {
 let ma=(1<<A)-1,mb=((1<<j)-1)|(((1<<(B-j))-1)<<A),F=1<<q,G=1<<(q+1),D=q,config=seq(q).map(i=>1<<i).concat(seq(q).filter(i=>ma>>i&1).map(i=>F|(1<<i)),seq(q).filter(i=>mb>>i&1).map(i=>G|(1<<i))),explicitExtras=0,extraRelax=false;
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
 let groups=[];for(let x of [0,1,2,3]){let I=seq(q).filter(i=>((ma>>i&1)|((mb>>i&1)<<1))===x);if(I.length)groups.push(I)}
 for(let [U,T] of raw[q]){if(opts.stop&&frames)break;let [V,W]=compact(U,T),n=Math.max(...V.concat(W).flatMap(xy))+1;
  function dfs(st,n){if(opts.stop&&frames)return; levels[st.length-q]++;if(st.length===k){complete(V,st,n);return}let idx=st.length,used=new Set(V.concat(st));for(let e of expand(n)){if(used.has(e))continue;let t=st.concat(e);if(testByMax[idx].every(ids=>ok(V,t,ids)))dfs(t,Math.max(n,1+e%64));}}
  function assign(g,R,P){if(opts.stop&&frames)return;
   if(g===groups.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(V,P,ids)))dfs(P,n);return}
   let I=groups[g];function choose(start,chosen){if(chosen.length===I.length){let Q=P.slice();I.forEach((v,i)=>Q[v]=chosen[i]);assign(g+1,R.filter(e=>!chosen.includes(e)),Q);return;}for(let i=start;i<R.length;i++)choose(i+1,chosen.concat(R[i]));}
   choose(0,[]);
  }
  assign(0,W,Array(q).fill(null));
 }
 return {A,B,j,q,config,extra,tests:tests.length,frames,feasible,levels,survive};
}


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
 let z;if(F.length===q){let loops=F.filter(e=>{let[a,b]=xy(e);return a===b}),cross=F.filter(e=>!loops.includes(e));z=fullKeys[cross.length].size!==0&&fullKeys[cross.length].has(canon(U.concat(loops),cross))}
 else z=!passes(U.concat(F));
 if(fullTestMemo.size>250000)fullTestMemo.clear();fullTestMemo.set(raw,z);return z;
}
function threeCasePartial(r,opts={}){
 let {q,F,G,a,b,c,z,cfg}=configFrom(r),D=q+2,S=(1<<q)-1,
 valTests=testSet(cfg,q,opts.extra??2),config=orderFast(cfg,q,valTests),
 k=config.length,tests=valTests.map(T=>T.map(v=>config.indexOf(v)).sort((a,b)=>a-b)),
 testByMax=Array.from({length:k},()=>[]),testBySig=Array.from({length:k},()=>[]),frames=0,unique=0,feasible=0,levels=Array(k-q+1).fill(0),survive=[];
 tests.sort((a,b)=>a.length-b.length);for(let T of tests){testByMax[T[T.length-1]].push(T);for(let i of T)testBySig[i].push(T)}
 function ok(U,st,ids){return generalTest(U,ids.map(i=>st[i]),q)}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*tags);return z}
 const seenFrames=new Set,identity=[seq(k)];fcache.clear();
 const rows=[];for(let alpha=1;alpha<1<<D;alpha++){let I=seq(k).filter(i=>pc(alpha&config[i])%2);if(I.length)rows.push({alpha,I});}rows.sort((a,b)=>a.I.length-b.I.length);const rowAt=Array.from({length:k},()=>[]);for(let r of rows)rowAt[Math.max(...r.I)].push(r);let rowPrune=Array(k-q+1).fill(0);
 function partial(U,st,n){
  let l=st.length,R=rowAt[l-1];if(!R.length)return true;
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},u=1n<<BigInt(n+1),used=new Set(U.concat(st)),choices=expand(n).filter(e=>!used.has(e)),M=Array(l).fill(null);
  function get(i){if(M[i]!==null)return M[i];let T=testBySig[i].filter(T=>T[T.length-1]<l),L=[];for(let e of choices){let old=st[i];st[i]=e;if(T.every(T=>ok(U,st,T)))L.push(mom(e));st[i]=old;}M[i]=L;return L;}
  for(let {alpha,I} of R){let rhs=(pc(alpha&S)%2)?u:0n,L=[];for(let i of I){rhs^=mom(st[i]);L.push(...get(i))};if(span(L)(rhs)!==0n)return false;}
  return true;
 } function complete(U,st,n){
  frames++;let key=frameCanon(U,st,identity);if(seenFrames.has(key))return;seenFrames.add(key);unique++;
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},u=1n<<BigInt(n+1),used=new Set(U.concat(st)),choices=expand(n).filter(e=>!used.has(e)),options=Array(k).fill(null);
  function get(i){if(options[i]!==null)return options[i];let T=[];for(let e of choices){let old=st[i];st[i]=e;if(testBySig[i].every(T=>ok(U,st,T)))T.push(e);st[i]=old;}options[i]=T;return T;}
  for(let {alpha,I} of rows){
   let rhs=(pc(alpha&S)%2)?u:0n,L=[];
   for(let i of I){rhs^=mom(st[i]);for(let e of get(i))L.push(mom(e))}
   if(span(L)(rhs)!==0n)return;
  }
  let rhs=emb(u,S,n+2),L=[];
  for(let i=0;i<k;i++){rhs^=emb(mom(st[i]),config[i],n+2);for(let e of get(i))L.push(emb(mom(e),config[i],n+2))}
  if(span(L)(rhs)===0n){feasible++;if(survive.length<(opts.cap??20000))survive.push({U,st:st.slice(),n,opts:options});}
 }
 let groupMap=new Map;
 for(let i=0;i<q;i++){let v=(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2)|((z>>i&1)<<3);if(!groupMap.has(v))groupMap.set(v,[]);groupMap.get(v).push(i)}
 let groups=[...groupMap.values()];
 for(let [U,T] of all[q]){let [V,W]=compact(U,T),n=Math.max(...V.concat(W).flatMap(xy))+1;
  function dfs(st,n){levels[st.length-q]++;if(st.length<k&&!partial(V,st,n)){rowPrune[st.length-q]++;return;}if(st.length===k){complete(V,st,n);return}let idx=st.length,used=new Set(V.concat(st));for(let e of expand(n)){if(used.has(e))continue;st.push(e);if(testByMax[idx].every(ids=>ok(V,st,ids)))dfs(st,Math.max(n,1+e%64));st.pop();}}
  function assign(g,R,P){
   if(g===groups.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(V,P,ids)))dfs(P,n);return}
   let I=groups[g];function choose(start,chosen){if(chosen.length===I.length){let Q=P.slice();I.forEach((v,i)=>Q[v]=chosen[i]);assign(g+1,R.filter(e=>!chosen.includes(e)),Q);return;}for(let i=start;i<R.length;i++)choose(i+1,chosen.concat(R[i]));}
   choose(0,[]);
  }
  assign(0,W,Array(q).fill(null));
 }
 return{r,q,config,tests:tests.length,frames,unique,feasible,levels,rowPrune,survive};
}
function orderMoment(cfg,q,tests,weight=1){
 let D=q+2,rows=[];
 for(let alpha=1;alpha<1<<D;alpha++){let L=cfg.filter(c=>pc(c&alpha)%2);if(L.length)rows.push({L,w:(L.length<=2?40:L.length===3?20:L.length===4?8:2)*weight});}
 let ans=cfg.slice(0,q),left=cfg.slice(q),given=new Set(ans);
 while(left.length){let best=-1,k=-1;for(let i=0;i<left.length;i++){let v=left[i],cnt=[0,0,0];
  for(let T of tests)if(T.includes(v)){let rest=T.filter(x=>x!==v&&!given.has(x)).length;if(rest<=2)cnt[rest]+=(T.length===q?10:1);}
  for(let {L,w} of rows)if(L.includes(v)){let rest=L.filter(x=>x!==v&&!given.has(x)).length;if(rest<=2)cnt[rest]+=w;}
  let score=cnt[0]*1000000+cnt[1]*1000+cnt[2];if(score>best){best=score;k=i;}
 }let x=left.splice(k,1)[0];ans.push(x);given.add(x);}
 return ans;
}
function threeCaseProject(r,opts={}){
 let {q,F,G,a,b,c,z,cfg}=configFrom(r),D=q+2,S=(1<<q)-1,
 valTests=testSet(cfg,q,opts.extra??2),config=opts.order?orderMoment(cfg,q,valTests,opts.order):orderFast(cfg,q,valTests),
 k=config.length,tests=valTests.map(T=>T.map(v=>config.indexOf(v)).sort((a,b)=>a-b)),
 testByMax=Array.from({length:k},()=>[]),testBySig=Array.from({length:k},()=>[]),frames=0,unique=0,feasible=0,levels=Array(k-q+1).fill(0),survive=[];
 tests.sort((a,b)=>a.length-b.length);for(let T of tests){testByMax[T[T.length-1]].push(T);for(let i of T)testBySig[i].push(T)}
 function ok(U,st,ids){return generalTest(U,ids.map(i=>st[i]),q)}
 function emb(m,c,tags){let z=0n;for(let i=0;i<D;i++)if(c>>i&1)z^=m<<BigInt(i*tags);return z}
 const seenFrames=new Set,identity=[seq(k)];fcache.clear();
 const rows=[];for(let alpha=1;alpha<1<<D;alpha++){let I=seq(k).filter(i=>pc(alpha&config[i])%2);if(I.length)rows.push({alpha,I});}rows.sort((a,b)=>a.I.length-b.I.length);const rowAt=Array.from({length:k},()=>[]);for(let r of rows)rowAt[Math.max(...r.I)].push(r);let rowPrune=Array(k-q+1).fill(0),dedup=Array(k-q+1).fill(0),seenDepth=Array.from({length:k-q+1},()=>new Set);
 const projections=Array(k+1).fill(null);
 for(let l=q;l<k;l++){
  let eligible=rows.filter(r=>Math.max(...r.I)<l),basis=[],span0=[0];
  for(let r of eligible)if(!span0.includes(r.alpha)){basis.push(r);span0=span0.concat(span0.map(v=>v^r.alpha));}
  if(basis.length){
   let pcfg=config.map(c=>basis.reduce((z,r,i)=>z|((pc(c&r.alpha)%2)<<i),0)),pS=basis.reduce((z,r,i)=>z|((pc(S&r.alpha)%2)<<i),0),I=seq(l).filter(i=>pcfg[i]);
   projections[l]={basis,pcfg,pS,I};
  }
 }
 function partial(U,st,n){
  let l=st.length,P=projections[l];if(!P)return true;
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},u=1n<<BigInt(n+1),used=new Set(U.concat(st)),choices=expand(n).filter(e=>!used.has(e)),M=Array(l).fill(null);
  function get(i){if(M[i]!==null)return M[i];let T=testBySig[i].filter(T=>T[T.length-1]<l),L=[];for(let e of choices){let old=st[i];st[i]=e;if(T.every(T=>ok(U,st,T)))L.push(mom(e));st[i]=old;}M[i]=L;return L;}
  for(let {alpha,I} of P.basis){let rhs=(pc(alpha&S)%2)?u:0n,L=[];for(let i of I){rhs^=mom(st[i]);L.push(...get(i))};if(span(L)(rhs)!==0n)return false;}
  if(P.basis.length===1)return true;
  let embed=(m,c)=>{let r=0n;for(let j=0;j<P.basis.length;j++)if(c>>j&1)r^=m<<BigInt(j*(n+2));return r};
  let rhs=embed(u,P.pS),L=[];for(let i of P.I){let c=P.pcfg[i];rhs^=embed(mom(st[i]),c);for(let m of get(i))L.push(embed(m,c));}
  return span(L)(rhs)===0n;
 } function complete(U,st,n){
  frames++;let key=frameCanon(U,st,identity);if(seenFrames.has(key))return;seenFrames.add(key);unique++;
  let mom=e=>{let[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^(1n<<BigInt(n+1))},u=1n<<BigInt(n+1),used=new Set(U.concat(st)),choices=expand(n).filter(e=>!used.has(e)),options=Array(k).fill(null);
  function get(i){if(options[i]!==null)return options[i];let T=[];for(let e of choices){let old=st[i];st[i]=e;if(testBySig[i].every(T=>ok(U,st,T)))T.push(e);st[i]=old;}options[i]=T;return T;}
  for(let {alpha,I} of rows){
   let rhs=(pc(alpha&S)%2)?u:0n,L=[];
   for(let i of I){rhs^=mom(st[i]);for(let e of get(i))L.push(mom(e))}
   if(span(L)(rhs)!==0n)return;
  }
  let rhs=emb(u,S,n+2),L=[];
  for(let i=0;i<k;i++){rhs^=emb(mom(st[i]),config[i],n+2);for(let e of get(i))L.push(emb(mom(e),config[i],n+2))}
  if(span(L)(rhs)===0n){feasible++;if(survive.length<(opts.cap??20000))survive.push({U,st:st.slice(),n,opts:options});}
 }
 let groupMap=new Map;
 for(let i=0;i<q;i++){let v=(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2)|((z>>i&1)<<3);if(!groupMap.has(v))groupMap.set(v,[]);groupMap.get(v).push(i)}
 let groups=[...groupMap.values()];
 for(let [U,T] of all[q]){let [V,W]=compact(U,T),n=Math.max(...V.concat(W).flatMap(xy))+1;
  function dfs(st,n){levels[st.length-q]++;if(opts.dedup&&st.length<k){let key=frameCanon(V,st,[seq(st.length)]),D=seenDepth[st.length-q];if(D.has(key)){dedup[st.length-q]++;return;}D.add(key);}if(st.length<k&&!partial(V,st,n)){rowPrune[st.length-q]++;return;}if(st.length===k){complete(V,st,n);return}let idx=st.length,used=new Set(V.concat(st));for(let e of expand(n)){if(used.has(e))continue;st.push(e);if(testByMax[idx].every(ids=>ok(V,st,ids)))dfs(st,Math.max(n,1+e%64));st.pop();}}
  function assign(g,R,P){
   if(g===groups.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(V,P,ids)))dfs(P,n);return}
   let I=groups[g];function choose(start,chosen){if(chosen.length===I.length){let Q=P.slice();I.forEach((v,i)=>Q[v]=chosen[i]);assign(g+1,R.filter(e=>!chosen.includes(e)),Q);return;}for(let i=start;i<R.length;i++)choose(i+1,chosen.concat(R[i]));}
   choose(0,[]);
  }
  assign(0,W,Array(q).fill(null));
 }
 return{r,q,config,tests:tests.length,frames,unique,feasible,levels,rowPrune,dedup,survive};
}


function threeCaseLookahead(r,opts={}){
 const {q,a,b,c,z,cfg}=configFrom(r),D=q+2,S=(1<<q)-1,k=cfg.length,full=(1<<k)-1,initial=(1<<q)-1;
 if(q!==6)throw Error('this lane uses no unaffected representatives');
 const tests=testSet(cfg,q,opts.extra??2).map(T=>T.map(v=>cfg.indexOf(v)).sort((a,b)=>a-b)).sort((x,y)=>x.length-y.length),
 masks=tests.map(T=>T.reduce((s,i)=>s|1<<i,0)),ord=orderFast(cfg,q,testSet(cfg,q,opts.extra??2)).map(v=>cfg.indexOf(v)),
 dual=seq((1<<D)-1).map(a=>a+1).map(alpha=>({alpha,I:seq(k).filter(i=>pc(alpha&cfg[i])%2)})).sort((x,y)=>x.I.length-y.I.length),
 levels=Array(k-q+1).fill(0),dedup=levels.slice(),rowPrune=levels.slice(),holePrune=levels.slice(),terminal=levels.slice(),
 seen=levels.map(()=>new Set),plans=new Map,frames=[];let visits=0;
 function key(st){let L=new Map;for(let i=0;i<k;i++)if(st[i]>=0)for(let x of new Set(xy(st[i])))L.set(x,(L.get(x)??0)|(1<<i));return [...L.values()].sort((a,b)=>a-b).join(',')}
 function plan(mask){
  if(plans.has(mask))return plans.get(mask);
  const assigned=seq(k).filter(i=>mask>>i&1),missing=seq(k).filter(i=>!(mask>>i&1)),ready=Array.from({length:k},()=>[]),holes=Array.from({length:k},()=>[]);
  for(let j=0;j<tests.length;j++){const rest=masks[j]&~mask;if(!rest){for(let i of tests[j])ready[i].push(tests[j]);}
   else if((rest&(rest-1))===0)holes[31-Math.clz32(rest)].push(tests[j]);}
  const free=missing.filter(i=>!holes[i].length),eligible=dual.filter(R=>free.every(i=>pc(R.alpha&cfg[i])%2===0));
  const basis=[],sp=[0];for(let R of eligible)if(!sp.includes(R.alpha)){const now=sp.map(v=>v^R.alpha);sp.push(...now);basis.push(R);}
  const pcfg=cfg.map(v=>basis.reduce((s,R,j)=>s|((pc(v&R.alpha)%2)<<j),0)),pS=basis.reduce((s,R,j)=>s|((pc(S&R.alpha)%2)<<j),0);
  const I=seq(k).filter(i=>pcfg[i]!==0);
  const P={assigned,missing,ready,holes,free,basis,pcfg,pS,I};plans.set(mask,P);return P;
 }
 function ok(st,T){return generalTest([],T.map(i=>st[i]),q)}
 function dfs(st,mask,n){
  const depth=pc(mask)-q;++levels[depth];const tag=key(st);
  if(seen[depth].has(tag)){++dedup[depth];return;}seen[depth].add(tag);
  ++visits;if(opts.report&&visits%10000===0)opts.report({visits,levels,rowPrune,holePrune,terminal,dedup,depth});
  const P=plan(mask),used=new Set(st.filter(e=>e>=0)),candidates=expand(n).filter(e=>!used.has(e)),u=1n<<BigInt(n+1),
   mom=e=>{const[a,b]=xy(e);return (1n<<BigInt(Math.min(n,a)))^(1n<<BigInt(Math.min(n,b)))^u},Cand=Array(k).fill(null),M=Array(k).fill(null);
  function get(i){
   if(Cand[i]!==null)return Cand[i];const assigned=st[i]>=0,old=st[i],T=assigned?P.ready[i]:P.holes[i],onlyLoop=assigned&&opts.crossPref&&xy(old)[0]===xy(old)[1],out=[];
   if(!T.length&&!onlyLoop){Cand[i]=candidates;return candidates;}
   for(const e of candidates){const[a,b]=xy(e);if(onlyLoop&&a!==b)continue;st[i]=e;if(T.every(T=>ok(st,T)))out.push(e);}
   st[i]=old;Cand[i]=out;return out;
  }
  function moments(i){if(M[i]===null)M[i]=[...new Set(get(i).map(mom))];return M[i];}
  // A true unassigned class is nonempty: every actual radial type satisfies all one-hole selectors.
  for(const i of P.missing)if(P.holes[i].length&&!get(i).length){holePrune[depth]++;return;}
  // Joint projection kills only completely unconstrained unassigned classes. Every other unassigned
  // class contributes arbitrary span of admitted one-hole candidate moments, with no compulsory rep.
  for(const {alpha,I} of P.basis){let rhs=pc(alpha&S)%2?u:0n,L=[];for(const i of I){if(st[i]>=0)rhs^=mom(st[i]);L.push(...moments(i))}if(span(L)(rhs)!==0n){rowPrune[depth]++;return;}}
  if(P.basis.length>1){
   const embed=(m,v)=>{let z=0n;for(let j=0;j<P.basis.length;j++)if(v>>j&1)z^=m<<BigInt(j*(n+2));return z};
   let rhs=embed(u,P.pS),L=[];for(const i of P.I){const v=P.pcfg[i];if(st[i]>=0)rhs^=embed(mom(st[i]),v);for(const m of moments(i))L.push(embed(m,v));}
   if(span(L)(rhs)!==0n){rowPrune[depth]++;return;}
  }
  if(mask===full){terminal[depth]++;if(frames.length<10000)frames.push(st.slice());return;}
  let index=-1,menu=null;
  for(let i of ord)if(!(mask>>i&1)){const L=get(i);if(menu===null||L.length<menu.length){index=i;menu=L;}}
  if(!menu.length){holePrune[depth]++;return;}
  for(const e of menu){st[index]=e;dfs(st,mask|1<<index,Math.max(n,1+e%64));st[index]=-1;}
 }
 const G=new Map;for(let i=0;i<q;i++){const p=(a>>i&1)|((b>>i&1)<<1)|((c>>i&1)<<2)|((z>>i&1)<<3);if(!G.has(p))G.set(p,[]);G.get(p).push(i);}
 const groups=[...G.values()];
 for(const [U,T] of all[q]){
  if(U.length)throw Error('unexpected inactive');const [V,W]=compact(U,T),n=Math.max(...W.flatMap(xy))+1;
  function assign(g,R,A){
   if(g===groups.length){if(tests.filter((_,i)=>(masks[i]&~initial)===0).every(T=>ok(A,T)))dfs(A,initial,n);return;}
   const I=groups[g];function choose(start,L){if(L.length===I.length){const B=A.slice();I.forEach((v,i)=>B[v]=L[i]);assign(g+1,R.filter(e=>!L.includes(e)),B);return;}for(let j=start;j<R.length;j++)choose(j+1,L.concat(R[j]));}
   choose(0,[]);
  }
  assign(0,W,Array(k).fill(-1));
 }
 return{r,config:cfg,tests:tests.length,visits,levels,dedup,rowPrune,holePrune,terminal,frames,plans:plans.size};
}

const expectedQ6=[{"i":44,"r":{"A":3,"B":2,"C":1,"q":6,"N":13,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[8,16],"w":[0,32]},"config":[1,2,4,8,16,32,65,66,68,136,144,192,224],"tests":32,"visits":3472,"levels":[480,3661,103,0,0,0,0,0],"dedup":[114,656,2,0,0,0,0,0],"rowPrune":[177,370,28,0,0,0,0,0],"holePrune":[0,2559,73,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0],"frames":[],"plans":4},{"i":45,"r":{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[1,2,4],"y":[0,8,16],"w":[0,32]},"config":[1,2,4,8,16,32,65,66,68,128,136,144,192,224],"tests":64,"visits":8851,"levels":[480,7116,296,119,2528,0,0,0,0],"dedup":[114,1300,10,12,252,0,0,0,0],"rowPrune":[0,698,55,19,0,0,0,0,0],"holePrune":[0,4923,196,0,2276,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":46,"r":{"A":3,"B":2,"C":1,"q":6,"N":14,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[8,16],"w":[0,32]},"config":[1,2,4,8,16,32,64,65,66,68,136,144,192,224],"tests":64,"visits":40124,"levels":[480,7116,244,106,1460,35500,0,0,0],"dedup":[114,1300,8,12,156,3192,0,0,0],"rowPrune":[0,699,49,4,324,0,0,0,0],"holePrune":[0,4959,165,2,0,32308,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":47,"r":{"A":3,"B":2,"C":1,"q":6,"N":15,"a":7,"b":24,"c":32,"z":0,"x":[0,1,2,4],"y":[0,8,16],"w":[0,32]},"config":[1,2,4,8,16,32,64,65,66,68,128,136,144,192,224],"tests":112,"visits":47291,"levels":[480,7116,296,119,1460,43088,0,0,0,0],"dedup":[114,1300,10,12,156,3676,0,0,0,0],"rowPrune":[0,662,52,13,88,0,0,0,0,0],"holePrune":[0,4959,199,6,0,39412,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":48,"r":{"A":3,"B":2,"C":0,"q":6,"N":12,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[8,16],"w":[0]},"config":[1,2,4,8,16,32,65,66,68,136,144,224],"tests":16,"visits":911,"levels":[480,626,18,0,0,0,0],"dedup":[114,99,0,0,0,0,0],"rowPrune":[333,65,6,0,0,0,0],"holePrune":[0,449,12,0,0,0,0],"terminal":[0,0,0,0,0,0,0],"frames":[],"plans":4},{"i":49,"r":{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[1,2,4],"y":[0,8,16],"w":[0]},"config":[1,2,4,8,16,32,65,66,68,128,136,144,224],"tests":32,"visits":2596,"levels":[480,2657,70,0,0,0,0,0],"dedup":[114,496,1,0,0,0,0,0],"rowPrune":[231,281,24,0,0,0,0,0],"holePrune":[0,1830,45,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0],"frames":[],"plans":4},{"i":50,"r":{"A":3,"B":2,"C":0,"q":6,"N":13,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[8,16],"w":[0]},"config":[1,2,4,8,16,32,64,65,66,68,136,144,224],"tests":32,"visits":36022,"levels":[480,2301,88,100,1460,35500,0,0],"dedup":[114,429,4,12,156,3192,0,0],"rowPrune":[248,260,14,0,324,0,0,0],"holePrune":[0,1564,54,0,0,32308,0,0],"terminal":[0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":51,"r":{"A":3,"B":2,"C":0,"q":6,"N":14,"a":7,"b":24,"c":0,"z":32,"x":[0,1,2,4],"y":[0,8,16],"w":[0]},"config":[1,2,4,8,16,32,64,65,66,68,128,136,144,224],"tests":64,"visits":40108,"levels":[480,7116,232,102,1460,35500,0,0,0],"dedup":[114,1300,8,12,156,3192,0,0,0],"rowPrune":[0,711,53,2,324,0,0,0,0],"holePrune":[0,4959,153,0,0,32308,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":52,"r":{"A":2,"B":2,"C":2,"q":6,"N":12,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[16,32]},"config":[1,2,4,8,16,32,65,66,132,136,208,224],"tests":16,"visits":1485,"levels":[720,771,337,0,0,0,0],"dedup":[198,126,19,0,0,0,0],"rowPrune":[483,162,318,0,0,0,0],"holePrune":[0,352,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0],"frames":[],"plans":3},{"i":53,"r":{"A":2,"B":2,"C":2,"q":6,"N":13,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[4,8],"w":[0,16,32]},"config":[1,2,4,8,16,32,65,66,132,136,192,208,224],"tests":32,"visits":72792,"levels":[720,3772,1078,3350,73228,0,0,0],"dedup":[198,700,86,408,7964,0,0,0],"rowPrune":[330,864,632,878,0,0,0,0],"holePrune":[0,1798,154,0,65264,0,0,0],"terminal":[0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":54,"r":{"A":2,"B":2,"C":2,"q":6,"N":14,"a":3,"b":12,"c":48,"z":0,"x":[1,2],"y":[0,4,8],"w":[0,16,32]},"config":[1,2,4,8,16,32,65,66,128,132,136,192,208,224],"tests":64,"visits":89122,"levels":[720,10158,2373,4289,83647,0,0,0,0],"dedup":[198,1848,193,482,9344,0,0,0,0],"rowPrune":[0,2015,1435,1418,0,0,0,0,0],"holePrune":[0,5216,424,0,74303,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":55,"r":{"A":2,"B":2,"C":2,"q":6,"N":15,"a":3,"b":12,"c":48,"z":0,"x":[0,1,2],"y":[0,4,8],"w":[0,16,32]},"config":[1,2,4,8,16,32,64,65,66,128,132,136,192,208,224],"tests":112,"visits":145556,"levels":[720,10158,3236,6012,142800,0,0,0,0,0],"dedup":[198,1848,224,608,14492,0,0,0,0,0],"rowPrune":[0,1518,1476,1088,0,0,0,0,0,0],"holePrune":[0,5216,730,0,128308,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":56,"r":{"A":3,"B":3,"C":2,"q":6,"N":14,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[16,32]},"config":[1,2,4,8,16,32,65,66,96,132,136,160,208,224],"tests":64,"visits":24961,"levels":[1440,19504,886,325,7584,0,0,0,0],"dedup":[438,3536,8,40,756,0,0,0,0],"rowPrune":[0,1905,183,21,0,0,0,0,0],"holePrune":[0,13425,622,0,6828,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":57,"r":{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[4,8,32],"w":[0,16,32]},"config":[1,2,4,8,16,32,65,66,96,132,136,160,192,208,224],"tests":96,"visits":25769,"levels":[1440,19504,1672,372,7584,0,0,0,0,0],"dedup":[438,3536,33,40,756,0,0,0,0,0],"rowPrune":[0,1313,341,68,0,0,0,0,0,0],"holePrune":[0,13425,1178,0,6828,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":6},{"i":58,"r":{"A":3,"B":3,"C":2,"q":6,"N":15,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[16,32]},"config":[1,2,4,8,16,32,65,66,96,128,132,136,160,208,224],"tests":96,"visits":140275,"levels":[1440,19504,880,325,4380,129264,0,0,0,0],"dedup":[438,3536,8,40,468,11028,0,0,0,0],"rowPrune":[0,1844,156,21,264,0,0,0,0,0],"holePrune":[0,13489,643,0,0,118236,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":59,"r":{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[1,2,32],"y":[0,4,8,32],"w":[0,16,32]},"config":[1,2,4,8,16,32,65,66,96,128,132,136,160,192,208,224],"tests":160,"visits":143262,"levels":[1440,19504,1657,372,4380,131704,0,0,0,0,0],"dedup":[438,3536,33,40,468,11280,0,0,0,0,0],"rowPrune":[0,1255,283,46,176,0,0,0,0,0,0],"holePrune":[0,13489,1221,22,0,120424,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":8},{"i":60,"r":{"A":3,"B":3,"C":2,"q":6,"N":16,"a":35,"b":44,"c":48,"z":0,"x":[0,1,2,32],"y":[0,4,8,32],"w":[16,32]},"config":[1,2,4,8,16,32,64,65,66,96,128,132,136,160,208,224],"tests":160,"visits":143262,"levels":[1440,19504,1657,372,4380,131704,0,0,0,0,0],"dedup":[438,3536,33,40,468,11280,0,0,0,0,0],"rowPrune":[0,1255,283,46,176,0,0,0,0,0,0],"holePrune":[0,13489,1221,22,0,120424,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":8},{"i":61,"r":{"A":3,"B":3,"C":1,"q":6,"N":14,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[4,8,16],"w":[0,32]},"config":[1,2,4,8,16,32,65,66,80,132,136,144,192,224],"tests":56,"visits":9951,"levels":[1440,10038,698,2,0,0,0,0,0],"dedup":[438,1780,9,0,0,0,0,0,0],"rowPrune":[484,751,162,2,0,0,0,0,0],"holePrune":[0,6967,525,0,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":5},{"i":62,"r":{"A":3,"B":3,"C":1,"q":6,"N":15,"a":19,"b":28,"c":32,"z":0,"x":[1,2,16],"y":[0,4,8,16],"w":[0,32]},"config":[1,2,4,8,16,32,65,66,80,128,132,136,144,192,224],"tests":104,"visits":119481,"levels":[1440,19504,1409,335,4380,106500,0,0,0,0],"dedup":[438,3536,29,40,468,9576,0,0,0,0],"rowPrune":[0,1452,262,23,972,0,0,0,0,0],"holePrune":[0,13489,1035,8,0,96924,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":63,"r":{"A":3,"B":3,"C":1,"q":6,"N":16,"a":19,"b":28,"c":32,"z":0,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0,32]},"config":[1,2,4,8,16,32,64,65,66,80,128,132,136,144,192,224],"tests":176,"visits":143262,"levels":[1440,19504,1657,372,4380,131704,0,0,0,0,0],"dedup":[438,3536,33,40,468,11280,0,0,0,0,0],"rowPrune":[0,1255,283,46,176,0,0,0,0,0,0],"holePrune":[0,13489,1221,22,0,120424,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":8},{"i":64,"r":{"A":3,"B":3,"C":0,"q":6,"N":13,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[4,8,16],"w":[0]},"config":[1,2,4,8,16,32,65,66,80,132,136,144,224],"tests":32,"visits":9445,"levels":[1440,10038,185,0,0,0,0,0],"dedup":[438,1780,0,0,0,0,0,0],"rowPrune":[484,1153,45,0,0,0,0,0],"holePrune":[0,6967,140,0,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0],"frames":[],"plans":4},{"i":65,"r":{"A":3,"B":3,"C":0,"q":6,"N":14,"a":19,"b":28,"c":0,"z":32,"x":[1,2,16],"y":[0,4,8,16],"w":[0]},"config":[1,2,4,8,16,32,65,66,80,128,132,136,144,224],"tests":56,"visits":118723,"levels":[1440,19504,660,305,4380,106500,0,0,0],"dedup":[438,3536,8,40,468,9576,0,0,0],"rowPrune":[0,2011,127,1,972,0,0,0,0],"holePrune":[0,13489,472,0,0,96924,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0],"frames":[],"plans":7},{"i":66,"r":{"A":3,"B":3,"C":0,"q":6,"N":15,"a":19,"b":28,"c":0,"z":32,"x":[0,1,2,16],"y":[0,4,8,16],"w":[0]},"config":[1,2,4,8,16,32,64,65,66,80,128,132,136,144,224],"tests":104,"visits":119377,"levels":[1440,19504,1327,314,4380,106500,0,0,0,0],"dedup":[438,3536,30,40,468,9576,0,0,0,0],"rowPrune":[0,1526,275,10,972,0,0,0,0,0],"holePrune":[0,13489,960,0,0,96924,0,0,0,0],"terminal":[0,0,0,0,0,0,0,0,0,0],"frames":[],"plans":8}];
for(const want of expectedQ6){const got={i:want.i,...threeCaseLookahead(want.r,{extra:2,crossPref:true})};demand(got,want,'q6 dynamic profile '+want.i);if(got.terminal.some(Boolean))throw Error('terminal');console.log({i:got.i,N:got.r.N,levels:got.levels,dedup:got.dedup,rowPrune:got.rowPrune,holePrune:got.holePrune,terminal:got.terminal});}
console.log('PASS: all 23 q6 residual linear orbits excluded by cutoff-free exact one-hole projected tensor tests.');