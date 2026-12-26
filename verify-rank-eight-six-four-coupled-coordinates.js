// Exact rank-eight shortest-six radial systems: q=4 exclusion.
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

const zeroPanels=[[3,3,2,4,[276,5172,1958,120,2862,234,0]],[3,3,3,4,[92,1724,628,40,954,122,0]]];
let zeroSet=new Set;
for(let [A,B,j,q,levels] of zeroPanels){let z=pairAnyQ(A,B,j,q,pools,all,{noMom:true});demand([z.frames,z.levels],[0,levels],'zero panel '+[A,B,j,q]);zeroSet.add([A,B,j,q].join());}
function hasZeroPair(r){let M=[r.a,r.b,r.c];for(let i=0;i<3;i++)for(let j=i+1;j<3;j++){let a=M[i],b=M[j],A=pc(a),B=pc(b),t=pc(a&b);if(A&&B&&zeroSet.has([Math.max(A,B),Math.min(A,B),t,r.q].join()))return true;}return false;}
let raw=[];
function norm(L,n,k){
 if(n===0){
  let [a,b,c,z]=[0,0,0,0];L.forEach((v,i)=>{if(v&1)a|=1<<i;if(v&2)b|=1<<i;if(v&4)c|=1<<i;if(v&8)z|=1<<i});let A=pc(a),B=pc(b),C=pc(c),q=pc(a|b|c|z);if(A>3||A<B||B<C||q!==4)return;
  for(let x of offs(a))for(let y of offs(b))for(let w of offs(c)){let N=6+x.length+y.length+w.length;if(N<12)continue;if(!x.every(i=>y.every(j=>w.every(h=>pc(i^j^h^z)<=3))))continue;raw.push({A,B,C,q,N,a,b,c,z,x,y,w});}return;
 }
 for(let i=k;i<16;i++)norm(L.concat(i),n-1,i);
}
norm([],6,0);demand(raw.length,1612,'raw q4');let map=new Map;
for(let r of raw){let k=keyOf(r);if(!map.has(k))map.set(k,r);}
let profiles=[...map.values()];demand(profiles.length,338,'q4 profiles');
function score(r){let t=shortestSigSets(fullSig(r)).ret.length,sc=[0,0,1,10,23,22,8][r.q],S=Array(16).fill(0);for(let i=0;i<6;i++){let p=((r.a>>i&1)|((r.b>>i&1)<<1)|((r.c>>i&1)<<2)|((r.z>>i&1)<<3));if(p)S[p]++};let fact=n=>n<=1?1:n*fact(n-1),num=fact(r.q)/S.reduce((v,w)=>v*fact(w),1);return r.q*1e6+sc*num*100-t;}
let stats={},orbits=new Map;
for(let r of profiles){
 let sig=fullSig(r),{ret,shorter}=shortestSigSets(sig),bad=null,keys=new Set;
 if(shorter)bad='shorter';else if(hasZeroPair(r))bad='direct';else for(let B of ret){
  let p=newProfile(sig,B);if(p.bad){bad=p.bad;break;}let k=keyOf(p);if(!map.has(k))throw Error('missing q4 key');if(hasZeroPair(p)){bad='alt direct';break;}keys.add(k);
 }
 let k=bad??'remain';stats[k]=(stats[k]??0)+1;
 if(!bad){let all=[...keys].sort(),key=all[0],choices=[...keys].map(k=>map.get(k)).sort((a,b)=>score(a)-score(b));if(!orbits.has(key))orbits.set(key,{r:choices[0],keys:all,score:score(choices[0])});}
}
demand(stats,{"remain":92,"two groups":47,"A>=4":33,"direct":133,"alt direct":33},'q4 census');
demand(orbits.size,56,'unrooted GL orbits');console.log(stats);
let expected=[{"mode":0,"r":{"A":3,"B":1,"C":1,"q":4,"N":13,"a":56,"b":4,"c":4,"z":56,"x":[8,16,32],"y":[0,4],"w":[0,4]},"config":[1,2,4,8,18,20,24,32,63,33,62],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[92,477,144,0,0,0,0,0],"rowPrune":[67,0,126,0,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":1,"C":0,"q":4,"N":12,"a":56,"b":4,"c":0,"z":56,"x":[8,16,32],"y":[0,4],"w":[0]},"config":[1,2,4,8,18,20,24,33,62,32],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[92,477,144,0,0,0,0],"rowPrune":[67,0,126,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":1,"C":0,"q":4,"N":12,"a":28,"b":32,"c":0,"z":0,"x":[4,8,16],"y":[0,32],"w":[0]},"config":[1,2,4,8,17,18,20,32,40,48],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[92,1724,628,2,0,0,0],"rowPrune":[0,0,595,2,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":1,"C":0,"q":4,"N":13,"a":28,"b":32,"c":0,"z":0,"x":[0,4,8,16],"y":[0,32],"w":[0]},"config":[1,2,4,8,17,18,20,16,32,40,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[92,1724,628,2,0,0,0,0],"rowPrune":[0,0,595,2,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":1,"C":1,"q":4,"N":13,"a":28,"b":32,"c":32,"z":0,"x":[4,8,16],"y":[0,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,32,40,48,56],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[92,1724,628,2,0,0,0,0],"rowPrune":[0,0,595,2,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":1,"C":1,"q":4,"N":14,"a":28,"b":32,"c":32,"z":0,"x":[0,4,8,16],"y":[0,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,16,32,40,48,56],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[92,1724,628,2,0,0,0,0,0],"rowPrune":[0,0,595,2,0,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":0,"C":0,"q":4,"N":12,"a":28,"b":0,"c":0,"z":32,"x":[0,4,8,16],"y":[0],"w":[0]},"config":[1,2,4,8,17,18,20,16,32,56],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[92,1724,628,2,0,0,0],"rowPrune":[0,0,595,2,0,0,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":0,"q":4,"N":12,"a":12,"b":48,"c":0,"z":48,"x":[4,8],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,36,40,32,17,18,60],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[138,2586,1086,213,148,56,0],"rowPrune":[0,0,962,206,0,54,0],"dedup":[]},{"mode":1,"r":{"A":2,"B":2,"C":0,"q":4,"N":13,"a":12,"b":48,"c":0,"z":48,"x":[0,4,8],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,16,60,32,36,40],"tests":28,"frames":0,"unique":0,"feasible":0,"levels":[138,2040,738,229,2881,0,0,0],"rowPrune":[0,0,654,114,214,0,0,0],"dedup":[28,340,24,4,109,0,0,0]},{"mode":1,"r":{"A":2,"B":2,"C":0,"q":4,"N":12,"a":12,"b":48,"c":0,"z":0,"x":[4,8],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,48,36,40,32],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[138,2040,738,1490,1082,0,0],"rowPrune":[0,0,654,66,1076,0,0],"dedup":[28,340,24,152,1,0,0]},{"mode":1,"r":{"A":2,"B":2,"C":0,"q":4,"N":13,"a":12,"b":48,"c":0,"z":0,"x":[0,4,8],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,36,40,48,16,32],"tests":28,"frames":0,"unique":0,"feasible":0,"levels":[138,2040,738,1490,63,0,0,0],"rowPrune":[0,0,654,66,63,0,0,0],"dedup":[28,340,24,152,0,0,0,0]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":15,"a":44,"b":48,"c":32,"z":0,"x":[4,8,32],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,4,8,17,18,24,36,40,56,44,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,24,0,0,0],"rowPrune":[0,0,1830,0,0,0,24,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":16,"a":44,"b":48,"c":32,"z":0,"x":[0,4,8,32],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,4,8,17,18,24,16,36,40,56,44,32,48],"tests":256,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0,0],"rowPrune":[0,0,1830,0,0,0,0,520,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":15,"a":28,"b":48,"c":32,"z":0,"x":[4,8,16],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,4,8,17,18,20,36,40,56,44,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,24,0,0,0],"rowPrune":[0,0,1830,0,0,0,24,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":16,"a":28,"b":48,"c":32,"z":0,"x":[0,4,8,16],"y":[0,16,32,48],"w":[0,32]},"config":[1,2,4,8,17,18,20,16,36,40,56,44,32,48],"tests":256,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0,0],"rowPrune":[0,0,1830,0,0,0,0,520,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":2,"q":4,"N":15,"a":28,"b":48,"c":48,"z":32,"x":[4,8,16],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,20,36,40,56,60,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,24,0,0,0],"rowPrune":[0,0,1830,0,0,0,24,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":2,"q":4,"N":16,"a":28,"b":48,"c":48,"z":32,"x":[0,4,8,16],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,20,16,36,40,56,60,32,48],"tests":256,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0,0],"rowPrune":[0,0,1830,0,0,0,0,520,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":14,"a":44,"b":48,"c":0,"z":0,"x":[4,8,32],"y":[0,16,32,48],"w":[0]},"config":[1,2,4,8,17,18,24,44,32,48,36,40],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,0,0,0],"rowPrune":[0,0,1830,0,0,100,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":15,"a":44,"b":48,"c":0,"z":0,"x":[0,4,8,32],"y":[0,16,32,48],"w":[0]},"config":[1,2,4,8,17,18,24,16,44,32,48,36,40],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0],"rowPrune":[0,0,1830,0,0,0,244,520,0,0],"dedup":[]},{"mode":1,"r":{"A":2,"B":2,"C":2,"q":4,"N":14,"a":12,"b":48,"c":48,"z":32,"x":[4,8],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,36,60,32,48,40,56],"tests":40,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,1955,1462,0,0,0,0],"rowPrune":[0,0,1207,93,1368,0,0,0,0],"dedup":[71,621,36,185,2,0,0,0,0]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":15,"a":12,"b":48,"c":48,"z":32,"x":[0,4,8],"y":[0,16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,16,36,40,56,60,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,2762,86172,6684,1872,0,0,0],"rowPrune":[0,0,1830,0,0,0,1608,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":12,"a":56,"b":36,"c":0,"z":56,"x":[8,16,32],"y":[4,32],"w":[0]},"config":[1,2,4,8,24,18,20,33,62,40],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,1958,0,0,0,0],"rowPrune":[0,0,1907,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":13,"a":56,"b":36,"c":0,"z":56,"x":[8,16,32],"y":[0,4,32],"w":[0]},"config":[1,2,4,8,24,18,20,33,62,40,32],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,1958,2,0,0,0,0],"rowPrune":[0,0,1708,2,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":13,"a":44,"b":48,"c":32,"z":0,"x":[4,8,32],"y":[16,32],"w":[0,32]},"config":[1,2,4,8,17,18,24,36,40,56,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,0,0],"rowPrune":[0,0,1830,0,0,100,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":14,"a":44,"b":48,"c":32,"z":0,"x":[4,8,32],"y":[0,16,32],"w":[0,32]},"config":[1,2,4,8,17,18,24,36,40,56,32,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,24,0,0],"rowPrune":[0,0,1830,0,0,0,24,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":14,"a":44,"b":48,"c":32,"z":0,"x":[0,4,8,32],"y":[16,32],"w":[0,32]},"config":[1,2,4,8,17,18,24,16,36,40,56,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0],"rowPrune":[0,0,1830,0,0,0,244,520,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":15,"a":44,"b":48,"c":32,"z":0,"x":[0,4,8,32],"y":[0,16,32],"w":[0,32]},"config":[1,2,4,8,17,18,24,16,36,40,56,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0],"rowPrune":[0,0,1830,0,0,0,0,520,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":12,"a":44,"b":48,"c":0,"z":32,"x":[4,8,32],"y":[16,32],"w":[0]},"config":[1,2,4,8,17,18,24,36,40,56],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,0,0,0],"rowPrune":[0,0,1830,26,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":13,"a":44,"b":48,"c":0,"z":32,"x":[4,8,32],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,24,36,40,56,32],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,0,0],"rowPrune":[0,0,1830,0,0,100,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":13,"a":44,"b":48,"c":0,"z":32,"x":[0,4,8,32],"y":[16,32],"w":[0]},"config":[1,2,4,8,17,18,24,16,36,40,56],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,0,0,0,0],"rowPrune":[0,0,1830,26,0,0,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":14,"a":44,"b":48,"c":0,"z":32,"x":[0,4,8,32],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,24,16,36,40,56,32],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0],"rowPrune":[0,0,1830,0,0,0,244,520,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":13,"a":28,"b":48,"c":32,"z":0,"x":[4,8,16],"y":[16,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,36,40,56,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,0,0],"rowPrune":[0,0,1830,0,0,100,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":14,"a":28,"b":48,"c":32,"z":0,"x":[4,8,16],"y":[0,16,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,36,40,56,32,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,24,0,0],"rowPrune":[0,0,1830,0,0,0,24,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":14,"a":28,"b":48,"c":32,"z":0,"x":[0,4,8,16],"y":[16,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,16,36,40,56,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0],"rowPrune":[0,0,1830,0,0,0,244,520,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":1,"q":4,"N":15,"a":28,"b":48,"c":32,"z":0,"x":[0,4,8,16],"y":[0,16,32],"w":[0,32]},"config":[1,2,4,8,17,18,20,16,36,40,56,32,48],"tests":128,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,520,0,0],"rowPrune":[0,0,1830,0,0,0,0,520,0,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":1,"q":4,"N":13,"a":12,"b":48,"c":16,"z":32,"x":[4,8],"y":[0,16,32],"w":[0,16]},"config":[1,2,4,8,36,40,32,17,18,56,60],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,484,792,136,0,0],"rowPrune":[0,0,1870,446,0,132,0,0],"dedup":[]},{"mode":1,"r":{"A":2,"B":2,"C":1,"q":4,"N":14,"a":12,"b":48,"c":16,"z":32,"x":[0,4,8],"y":[0,16,32],"w":[0,16]},"config":[1,2,4,8,17,18,16,40,36,32,60,56],"tests":44,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,330,3483,136,112,0,0],"rowPrune":[0,0,1207,185,262,104,112,0,0],"dedup":[71,621,36,4,123,0,0,0,0]},{"mode":1,"r":{"A":2,"B":2,"C":2,"q":4,"N":13,"a":12,"b":48,"c":48,"z":32,"x":[4,8],"y":[16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,56,36,40,60,48],"tests":24,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,1955,19,0,0,0],"rowPrune":[0,0,1207,93,19,0,0,0],"dedup":[71,621,36,185,0,0,0,0]},{"mode":1,"r":{"A":2,"B":2,"C":2,"q":4,"N":14,"a":12,"b":48,"c":48,"z":32,"x":[0,4,8],"y":[16,32],"w":[0,16,32]},"config":[1,2,4,8,17,18,16,56,36,60,48,40],"tests":44,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,330,3483,0,0,0,0],"rowPrune":[0,0,1207,185,262,0,0,0,0],"dedup":[71,621,36,4,123,0,0,0,0]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":12,"a":44,"b":48,"c":0,"z":0,"x":[4,8,32],"y":[16,32],"w":[0]},"config":[1,2,4,8,17,18,24,36,40,48],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,2532,1212,18,458,60,0],"rowPrune":[144,0,1094,0,0,60,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":13,"a":44,"b":48,"c":0,"z":0,"x":[4,8,32],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,24,36,40,32,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,692,100,0,0],"rowPrune":[0,0,1830,0,0,100,0,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":13,"a":44,"b":48,"c":0,"z":0,"x":[0,4,8,32],"y":[16,32],"w":[0]},"config":[1,2,4,8,17,18,24,16,36,40,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,8660,1480,0],"rowPrune":[0,0,1830,0,99,0,1480,0],"dedup":[]},{"mode":0,"r":{"A":3,"B":2,"C":0,"q":4,"N":14,"a":44,"b":48,"c":0,"z":0,"x":[0,4,8,32],"y":[0,16,32],"w":[0]},"config":[1,2,4,8,17,18,24,16,36,40,32,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,26,343,11545,1724,0,0],"rowPrune":[0,0,1830,0,0,0,1724,0,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":12,"a":12,"b":48,"c":48,"z":32,"x":[4,8],"y":[16,32],"w":[16,32]},"config":[1,2,4,8,17,18,36,40,60,48],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,2532,1212,2806,392,38,0],"rowPrune":[144,0,1094,0,240,38,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":13,"a":12,"b":48,"c":48,"z":32,"x":[0,4,8],"y":[16,32],"w":[16,32]},"config":[1,2,4,8,17,18,16,36,40,60,48],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,2762,64018,5712,22,0],"rowPrune":[0,0,1830,760,0,5600,22,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":1,"C":1,"q":4,"N":12,"a":12,"b":16,"c":32,"z":0,"x":[4,8],"y":[0,16],"w":[0,32]},"config":[1,2,4,8,17,18,36,56,32,48],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,5172,2172,8836,472,0,0],"rowPrune":[0,0,1830,0,472,0,0],"dedup":[]},{"mode":1,"r":{"A":2,"B":1,"C":1,"q":4,"N":13,"a":12,"b":16,"c":32,"z":0,"x":[0,4,8],"y":[0,16],"w":[0,32]},"config":[1,2,4,8,17,18,36,56,32,48,16],"tests":28,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,1955,19,0,0,0],"rowPrune":[0,0,1207,93,19,0,0,0],"dedup":[71,621,36,185,0,0,0,0]},{"mode":2,"r":{"A":2,"B":1,"C":0,"q":4,"N":12,"a":12,"b":16,"c":0,"z":32,"x":[0,4,8],"y":[0,16],"w":[0]},"config":[1,2,4,8,17,18,16,36,56,32],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[276,3777,1326,330,1702,0,0],"rowPrune":[0,0,1207,262,176,0,0],"dedup":[71,621,36,4,33,0,0]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":12,"a":12,"b":36,"c":40,"z":48,"x":[4,8],"y":[4,32],"w":[8,32]},"config":[1,2,4,8,17,18,33,62,40,52],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[552,2862,1208,3632,120,0,0],"rowPrune":[402,0,1048,0,112,0,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":12,"a":36,"b":40,"c":48,"z":0,"x":[4,32],"y":[8,32],"w":[16,32]},"config":[1,2,4,8,17,24,34,52,40,56],"tests":16,"frames":0,"unique":0,"feasible":0,"levels":[552,10344,4344,5276,144,0,0],"rowPrune":[0,0,4110,0,144,0,0],"dedup":[]},{"mode":0,"r":{"A":2,"B":2,"C":2,"q":4,"N":13,"a":36,"b":40,"c":48,"z":0,"x":[4,32],"y":[8,32],"w":[0,16,32]},"config":[1,2,4,8,52,56,48,17,34,24,40],"tests":32,"frames":0,"unique":0,"feasible":0,"levels":[552,10344,4344,472,10208,488,0,0],"rowPrune":[0,0,4110,0,0,488,0,0],"dedup":[]},{"mode":2,"r":{"A":2,"B":2,"C":2,"q":4,"N":14,"a":36,"b":40,"c":48,"z":0,"x":[4,32],"y":[0,8,32],"w":[0,16,32]},"config":[1,2,4,8,34,40,32,17,52,24,56,48],"tests":40,"frames":0,"unique":0,"feasible":0,"levels":[552,6792,2430,2043,43270,2423,0,0,0],"rowPrune":[0,0,1988,327,542,2415,0,0,0],"dedup":[180,1080,68,197,4300,8,0,0,0]},{"mode":2,"r":{"A":2,"B":2,"C":2,"q":4,"N":15,"a":36,"b":40,"c":48,"z":0,"x":[0,4,32],"y":[0,8,32],"w":[0,16,32]},"config":[1,2,4,8,17,24,16,34,52,40,56,32,48],"tests":64,"frames":0,"unique":0,"feasible":0,"levels":[552,6792,2430,2043,43270,2423,0,0,0,0],"rowPrune":[0,0,1988,327,542,2415,0,0,0,0],"dedup":[180,1080,68,197,4300,8,0,0,0,0]},{"mode":1,"r":{"A":2,"B":2,"C":1,"q":4,"N":12,"a":20,"b":24,"c":32,"z":0,"x":[4,16],"y":[8,16],"w":[0,32]},"config":[1,2,4,8,17,34,56,20,36,48],"tests":14,"frames":0,"unique":0,"feasible":0,"levels":[552,1740,29946,9924,4,0,0],"rowPrune":[279,117,1662,9686,4,0,0],"dedup":[180,261,3297,214,0,0,0]},{"mode":2,"r":{"A":2,"B":2,"C":1,"q":4,"N":13,"a":20,"b":24,"c":32,"z":0,"x":[4,16],"y":[0,8,16],"w":[0,32]},"config":[1,2,4,8,34,36,32,17,56,20,48],"tests":26,"frames":0,"unique":0,"feasible":0,"levels":[552,6792,2430,2043,31814,2148,0,0],"rowPrune":[0,0,1988,770,467,2146,0,0],"dedup":[180,1080,68,197,3387,2,0,0]},{"mode":2,"r":{"A":2,"B":2,"C":1,"q":4,"N":14,"a":20,"b":24,"c":32,"z":0,"x":[0,4,16],"y":[0,8,16],"w":[0,32]},"config":[1,2,4,8,17,20,16,34,56,36,32,48],"tests":44,"frames":0,"unique":0,"feasible":0,"levels":[552,6792,2430,2043,43270,2423,0,0,0],"rowPrune":[0,0,1988,327,542,2415,0,0,0],"dedup":[180,1080,68,197,4300,8,0,0,0]}];
let panels=[...orbits.values()].sort((a,b)=>a.score-b.score);
let vis=0,prune=0,dup=0;
for(let [i,{r}] of panels.entries()){
 let mode=expected[i].mode;let z=mode===0?threeCasePartial(r,{extra:20}):threeCaseProject(r,{extra:2,order:mode===1?1:0,dedup:true});
 let got={mode,r:z.r,config:z.config,tests:z.tests,frames:z.frames,unique:z.unique,feasible:z.feasible,levels:z.levels,rowPrune:z.rowPrune,dedup:z.dedup??[]};
 demand(got,expected[i],'q4 panel '+i);demand(z.frames,0,'no complete frame');
 vis+=z.levels.reduce((s,v)=>s+v,0);prune+=z.rowPrune.reduce((s,v)=>s+v,0);dup+=(z.dedup??[]).reduce((s,v)=>s+v,0);
 console.log({i,N:r.N,mode,levels:z.levels,rowPrune:z.rowPrune,dedup:z.dedup??[]});
}
demand([vis,prune,dup],[972339,136530,33175],'totals');
console.log('PASS: all rank-eight shortest-six q=4 profiles excluded by exact partial tensor geometry and projection.');
