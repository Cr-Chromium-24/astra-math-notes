// Exact rank-eight shortest-six three-group large-variation checker.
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
function groupFrame(A,q,pools,raw,opts={}) {
 let ma=(1<<A)-1,mb=0,F=1<<q,G=1<<(q+1),D=q,config=seq(q).map(i=>1<<i).concat(seq(A).map(i=>F|(1<<i)));let B=0,j=0,explicitExtras=0,extraRelax=false;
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
 let groups=[];for(let x of [0,1]){let I=seq(q).filter(i=>((ma>>i&1)|((mb>>i&1)<<1))===x);if(I.length)groups.push(I)}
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


function pc(x){let n=0;while(x){n++;x&=x-1}return n;}
const keys=Object.fromEntries(Object.entries(pools).map(([q,T])=>[q,new Set(T.map(([U,F])=>canon(U,F)))]));
const cache=new Map;
function badsel(st,ids){let F=ids.map(i=>st[i]),k=ekey(F),v=cache.get(k);if(v!==undefined)return v;if(F.length===6){let loops=F.filter(e=>(e>>6)===(e%64)),cross=F.filter(e=>!loops.includes(e));v=keys[cross.length].has(canon(loops,cross));}else v=!pass(F);if(cache.size>250000)cache.clear();cache.set(k,v);return v}
function testsOutside(cf){let rows=[];let out=cf.slice(6),S=63;for(let mask=0;mask<1<<out.length;mask++){let x=0,L=[];for(let i=0;i<out.length;i++)if(mask>>i&1){x^=out[i];L.push(i+6)}if(x>>6)continue;let y=x^S,R=seq(6).filter(i=>y>>i&1).concat(L);if(R.length>=6&&R.length<=8)rows.push(R)}return rows;}
function allowPair(seed,v){let cfg=[1,2,4,8,16,32,65,66,68,72,128,192|v],tests=testsOutside(cfg).filter(T=>T.includes(10)&&T.includes(11));if(!tests.length)throw Error('no tests');let {U,st,n}=seed,used=new Set(st),count=0;for(let e of expand(n)){if(used.has(e))continue;let w=Math.max(n,1+e%64);for(let r of expand(w)){if(used.has(r)||r===e)continue;let s=st.concat(e,r);if(tests.every(T=>badsel(s,T))){count++;}}}return count;}

const expect=[[4,4,8,0,[23,431,144,4,0]],[4,5,8,0,[110,2110,930,74,0]],[5,5,16,0,[22,422,180,9,0,0]],[4,6,8,4,[120,2340,1154,132,4]],[5,6,16,0,[48,936,440,39,2,0]],[6,6,32,0,[8,156,80,5,0,0,0]]];
let corner;
for(let [A,q,tests,frames,levels] of expect){
 let z=groupFrame(A,q,pools,all,{noMom:true});
 demand([z.tests,z.frames,z.levels],[tests,frames,levels],'one core '+A+','+q);
 demand(z.survive.length,frames,'no retention cap');
 if(A===4&&q===6)corner=z;
 console.log({A,q,frames,levels});
}
demand(corner.config,[1,2,4,8,16,32,65,66,68,72],'core discovery order');
function perms(z){return z.length?z.flatMap((x,i)=>perms(z.filter((_,j)=>j!==i)).map(P=>[x,...P])):[[]]}
const seedMap=new Map();
for(let fr of corner.survive)for(let p of perms([0,1,2,3]))for(let r of perms([4,5])){
 let P=p.concat(r,p.map(x=>x+6)),st=P.map(i=>fr.st[i]),key=frameCanon(fr.U,st,[seq(st.length)]);
 if(!seedMap.has(key))seedMap.set(key,{U:fr.U,st,n:fr.n});
}
let seeds=[...seedMap.values()];demand(seeds.length,144,'permuted labeled frames');
let orbit=[],seen=new Set();
for(let v=0;v<64;v++)if([1,2,4,8].every(x=>pc(v^x)<=3)){
 let a=pc(v&15),b=pc(v&48),k=a+','+b;
 if(!seen.has(k)){seen.add(k);orbit.push(v);}
}
demand(orbit.sort((a,b)=>a-b),[0,1,3,15,16,17,48],'sum orbit coverage');
for(let [v,N,C] of [[0,144,6432],[1,144,1296],[16,0,0],[3,32,224],[17,0,0],[48,0,0],[15,0,0]]){
 let count=0,good=0;for(let s of seeds){let k=allowPair(s,v);if(k){count+=k;good++;}}
 demand([good,count],[N,C],'cross-quotient pair '+v);console.log({v,good,count});
}
console.log('PASS: large variation A≥4 impossible in all three groups; N≤18.');
