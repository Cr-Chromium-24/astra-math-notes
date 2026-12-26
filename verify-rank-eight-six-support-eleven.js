// Standalone exact rank-eight shortest-six eleven-signature exclusion.
// Finite binary combinatorics, no approximate geometry or solver assumptions.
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
 function perm(P,R){if(!R.length){if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(U,P,ids)))dfs(P,n);return}for(let i=0;i<R.length;i++)perm(P.concat(R[i]),R.filter((_,j)=>j!==i))}
 if(options.allOrders)perm([],F);else if(tests.filter(t=>t[t.length-1]<q).every(ids=>ok(U,F,ids)))dfs(F,n);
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
 fcache.clear();let autos=sigAutos(config,S,q,D),k=config.length;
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

function reorder(config,q){
 let S=(1<<q)-1,k=config.length,best=null,ans=null;
 function score(c){let a=Array(k-q).fill(0);for(let mask=0;mask<1<<k;mask++){let ids=seq(k).filter(i=>mask>>i&1);if(ids.length<q||ids.reduce((s,i)=>s^c[i],0)!==S||ids[ids.length-1]<q)continue;let j=ids[ids.length-1]-q;a[j]+=ids.length===q?10:1;}return a;}
 function perm(p,r){if(!r.length){let c=config.slice(0,q).concat(p),a=score(c);if(!best||a.some((x,i)=>x>best[i]&&a.slice(0,i).every((v,j)=>v===best[j]))){best=a;ans=c;}return;}for(let i=0;i<r.length;i++)perm(p.concat(r[i]),r.filter((_,j)=>j!==i));}
 perm([],config.slice(q));return ans;
}

function normalizedPanels(){
 let panels=[],bits=n=>seq(n).map(i=>1<<i),mk=(q,z)=>bits(q).concat(z),wt=n=>n.toString(2).replace(/0/g,"").length,add=(kind,q,out,D,par)=>panels.push({kind,q,config:mk(q,out),D,par});
 for(let q of [3,4]){let f=1<<q,z=bits(q).map(e=>f+e);if(q===3)z.push(f);add("410ball",q,z,q+1,[]);}
 add("410tetra",3,[8,11,13,14],4,[]);
 add("410square",2,[4,5,6,7],3,[]);
 for(let A of [2,3])for(let B=1;B<=2;B++)for(let j=0;j<=Math.min(A,B);j++){
 let q=A+B-j,f=1<<q,g=1<<(q+1),t=A===2?[0,1,2]:[1,2,4],b=((1<<j)-1)|(((1<<(B-j))-1)<<A);
 add("320",q,t.map(x=>f^x).concat(g,g^b),q+2,[A,B,j]);
 }
 for(let A of [2,3])for(let B=0;B<=4;B++)for(let j=0;j<=Math.min(A,B);j++){
 let q=A+B-j,f=1<<q,g=1<<(q+1),t=A===2?[0,1,2]:[1,2,4],b=((1<<j)-1)|(((1<<(B-j))-1)<<A);
 if(t.every(x=>wt(x^b)<=3))add("311",q,t.map(x=>f^x).concat(g,f^g^b),q+2,[A,B,j]);
 }
 for(let A=1;A<=2;A++)for(let B=1;B<=A;B++)for(let j=0;j<=B;j++){
 let q0=A+B-j,a=(1<<A)-1,b=((1<<j)-1)|(((1<<(B-j))-1)<<A);
 for(let x=0;x<=j;x++)for(let y=0;y<=A-j;y++)for(let z=0;z<=B-j;z++)for(let w=0;w<=3-x-y-z;w++){
 let c=((1<<x)-1)|(((1<<y)-1)<<j)|(((1<<z)-1)<<A)|(((1<<w)-1)<<q0),q=q0+w,f=1<<q,g=1<<(q+1);
 if([c,c^a,c^b,c^a^b].every(k=>wt(k)<=3))add("221",q,[f,f^a,g,g^b,f^g^c],q+2,[A,B,j,x,y,z,w]);
 }}
 return panels;
}
function panelKey(o){
 let {q,config}=o,out=config.slice(q),M=(1<<q)-1,best=null;
 if(o.kind.startsWith("410"))return "410:"+q+":"+out.join(",");
 let perms=[];function rec(a,r){if(!r.length){perms.push(a);return}for(let i=0;i<r.length;i++)rec(a.concat(r[i]),r.filter((_,j)=>i!==j));}rec([],seq(q));
 for(let f of out)for(let g of out)if((f>>q)!==(g>>q)){
 let qq=[0,f>>q,g>>q,(f>>q)^(g>>q)],lo=[0,f&M,g&M,(f&M)^(g&M)];
 for(let perm of perms){let T=out.map(c=>{let k=qq.indexOf(c>>q),m=((c&M)^lo[k]);let z=0;for(let i=0;i<q;i++)if(m>>i&1)z|=1<<perm[i];return z|(k<<q);}).sort((a,b)=>a-b);
 let s=q+":"+T.map(x=>x.toString(16).padStart(2,0)).join("");if(best===null||s<best)best=s;
 }}
 return best;
}

let FAM=family(6),bad=[...FAM[6].values()].filter(E=>!pass(E));
const demand=(got,want,tag)=>{if(JSON.stringify(got)!==JSON.stringify(want))throw Error(tag+': '+JSON.stringify(got)+' != '+JSON.stringify(want));};
demand(FAM.map(x=>x.size),[1,2,5,14,38,107,318],'unflagged');demand(bad.length,8,'bad shapes');
let all={},cross7={},AR=[[8,0],[37,0],[84,3,1],[110,14,10],[84,25,23],[37,22]],CR=[[8,0],[25,0],[39,3,1],[33,8],[14,7],[3]];
for(let q=0;q<=5;q++){
 let a=stages(bad,q,6,false),b=stages(bad,q,6,true);
 demand(a.rounds,AR[q],'all flags '+q);demand(b.rounds,CR[q],'cross flags '+q);
 all[q]=[...a.B.values()];cross7[q]=[...b.B.values()];
}
let raw=normalizedPanels(),panels=new Map;demand(raw.length,84,'raw panels');
for(let o of raw){let k=panelKey(o);if(!panels.has(k))panels.set(k,[]);panels.get(k).push(o);}
demand(panels.size,50,'canonical panels');
const codeKey=o=>o.kind+":"+o.q+":"+o.par.join(',');
let expected=new Map(([{"kind":"410ball","q":3,"config":[1,2,4,9,10,12,8],"D":4,"par":[],"multiplicity":1,"count":[0,0,[60,1086,320,0,0]],"n":0,"tests":8},{"kind":"410tetra","q":3,"config":[1,2,4,8,11,13,14],"D":4,"par":[],"multiplicity":1,"count":[0,0,[60,1086,320,0,0]],"n":0,"tests":8},{"kind":"320","q":3,"config":[1,2,4,9,10,8,16,20],"D":5,"par":[2,1,0],"multiplicity":1,"count":[33342,0,[60,1086,320,956,21956,33342]],"n":0,"tests":8},{"kind":"320","q":2,"config":[1,2,5,6,4,8,9],"D":4,"par":[2,1,1],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"320","q":3,"config":[1,2,4,9,10,8,16,21],"D":5,"par":[2,2,1],"multiplicity":1,"count":[1890,0,[60,1086,320,956,21956,1890]],"n":0,"tests":8},{"kind":"320","q":2,"config":[1,2,5,6,4,8,11],"D":4,"par":[2,2,2],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"320","q":3,"config":[1,2,4,9,10,12,16,17],"D":5,"par":[3,1,1],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"320","q":3,"config":[1,2,4,9,10,12,16,19],"D":5,"par":[3,2,2],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"311","q":2,"config":[1,2,5,6,4,8,12],"D":4,"par":[2,0,0],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,8,16,28],"D":5,"par":[2,1,0],"multiplicity":1,"count":[18062,0,[60,1086,320,956,21956,18062]],"n":0,"tests":8},{"kind":"311","q":2,"config":[1,2,5,6,4,8,13],"D":4,"par":[2,1,1],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,8,16,29],"D":5,"par":[2,2,1],"multiplicity":1,"count":[1790,0,[60,1086,320,956,21956,1790]],"n":0,"tests":8},{"kind":"311","q":2,"config":[1,2,5,6,4,8,15],"D":4,"par":[2,2,2],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,8,16,31],"D":5,"par":[2,3,2],"multiplicity":1,"count":[492,0,[60,1086,320,956,21956,492]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,12,16,24],"D":5,"par":[3,0,0],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,12,16,25],"D":5,"par":[3,1,1],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,12,16,27],"D":5,"par":[3,2,2],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"311","q":3,"config":[1,2,4,9,10,12,16,31],"D":5,"par":[3,3,3],"multiplicity":1,"count":[0,0,[60,1086,320,0,0,0]],"n":0,"tests":8},{"kind":"221","q":2,"config":[1,2,4,5,8,10,12],"D":4,"par":[1,1,0,0,0,0,0],"multiplicity":4,"count":[4946,24,[2,32,132,2216,3920,4946]],"n":24,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,9,18,28,16],"D":5,"par":[1,1,0,0,0,0,1],"multiplicity":4,"count":[13050,0,[60,1086,5306,114752,7352,13050]],"n":0,"tests":8},{"kind":"221","q":1,"config":[1,2,3,4,5,6],"D":3,"par":[1,1,1,0,0,0,0],"multiplicity":2,"count":[0,0,[0,0,0,0,0,0]],"n":0,"tests":8},{"kind":"221","q":2,"config":[1,2,4,5,8,9,14],"D":4,"par":[1,1,1,0,0,0,1],"multiplicity":2,"count":[1168,0,[2,32,132,2216,5536,1168]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,9,16,30,17],"D":5,"par":[1,1,1,0,0,0,2],"multiplicity":2,"count":[248,0,[60,1086,5306,114752,7352,248]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,20,24,16],"D":5,"par":[2,1,0,0,0,0,0],"multiplicity":4,"count":[1610,0,[60,1086,320,6536,1240,1610]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,20,25],"D":5,"par":[2,1,0,0,1,0,0],"multiplicity":2,"count":[12340,0,[60,1086,320,6536,13492,12340]],"n":0,"tests":8},{"kind":"221","q":2,"config":[1,2,4,7,8,9,12],"D":4,"par":[2,1,1,0,0,0,0],"multiplicity":4,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,28,17],"D":5,"par":[2,1,1,0,0,0,1],"multiplicity":4,"count":[385,0,[60,1086,320,6536,1240,385]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,21,24],"D":5,"par":[2,2,1,0,0,0,0],"multiplicity":4,"count":[446,0,[60,1086,320,6536,1336,446]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,21,28],"D":5,"par":[2,2,1,0,0,1,0],"multiplicity":4,"count":[188,0,[60,1086,320,6536,1336,188]],"n":0,"tests":8},{"kind":"221","q":2,"config":[1,2,4,7,8,11,12],"D":4,"par":[2,2,2,0,0,0,0],"multiplicity":2,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,19,28],"D":5,"par":[2,2,2,0,0,0,1],"multiplicity":2,"count":[0,0,[60,1086,320,6536,1928,0]],"n":0,"tests":8},{"kind":"221","q":2,"config":[1,2,4,7,8,11,13],"D":4,"par":[2,2,2,1,0,0,0],"multiplicity":1,"count":[0,0,[2,32,0,0,0,0]],"n":0,"tests":8},{"kind":"221","q":3,"config":[1,2,4,8,11,16,19,29],"D":5,"par":[2,2,2,1,0,0,1],"multiplicity":1,"count":[192,0,[60,1086,320,6536,1928,192]],"n":0,"tests":8},{"kind":"410square","q":2,"config":[1,2,4,7,5,6],"D":3,"par":[],"multiplicity":1,"count":[0,0,[2,32,0,0,0]],"n":0,"tests":8},{"kind":"410ball","q":4,"config":[1,2,4,8,17,18,20,24],"D":5,"par":[],"multiplicity":1,"count":[0,0,[552,10344,4344,240,0]],"n":0,"tests":8},{"kind":"320","q":4,"config":[1,2,4,8,17,18,16,32,44],"D":6,"par":[2,2,0],"multiplicity":1,"count":[23064,0,[552,10344,4344,14126,365464,23064]],"n":0,"tests":8},{"kind":"320","q":4,"config":[1,2,4,8,17,18,20,32,40],"D":6,"par":[3,1,0],"multiplicity":1,"count":[5160,0,[552,10344,4344,240,5724,5160]],"n":0,"tests":8},{"kind":"320","q":5,"config":[1,2,4,8,16,33,34,36,64,88],"D":7,"par":[3,2,0],"multiplicity":1,"count":[1512,0,[2640,50640,29508,2340,53448,1512]],"n":0,"tests":8},{"kind":"320","q":4,"config":[1,2,4,8,17,18,20,32,41],"D":6,"par":[3,2,1],"multiplicity":1,"count":[656,0,[552,10344,4344,240,5724,656]],"n":0,"tests":8},{"kind":"311","q":4,"config":[1,2,4,8,17,18,16,32,60],"D":6,"par":[2,2,0],"multiplicity":1,"count":[15824,0,[552,10344,4344,14126,365464,15824]],"n":0,"tests":8},{"kind":"311","q":4,"config":[1,2,4,8,17,18,20,32,56],"D":6,"par":[3,1,0],"multiplicity":1,"count":[2280,0,[552,10344,4344,240,5724,2280]],"n":0,"tests":8},{"kind":"311","q":5,"config":[1,2,4,8,16,33,34,36,64,120],"D":7,"par":[3,2,0],"multiplicity":1,"count":[888,0,[2640,50640,29508,2340,53448,888]],"n":0,"tests":8},{"kind":"311","q":4,"config":[1,2,4,8,17,18,20,32,57],"D":6,"par":[3,2,1],"multiplicity":1,"count":[768,0,[552,10344,4344,240,5724,768]],"n":0,"tests":8},{"kind":"311","q":4,"config":[1,2,4,8,17,18,20,32,63],"D":6,"par":[3,4,3],"multiplicity":1,"count":[72,0,[552,10344,4344,240,5724,72]],"n":0,"tests":8},{"kind":"221","q":4,"config":[1,2,4,8,16,19,36,57,32],"D":6,"par":[2,1,0,0,1,0,1],"multiplicity":2,"count":[2298,0,[552,10344,4344,95172,3560,2298]],"n":0,"tests":8},{"kind":"221","q":4,"config":[1,2,4,8,16,19,32,44,52],"D":6,"par":[2,2,0,0,0,1,0],"multiplicity":4,"count":[520,0,[552,10344,4344,95172,7520,520]],"n":0,"tests":8},{"kind":"221","q":4,"config":[1,2,4,8,16,19,32,44,53],"D":6,"par":[2,2,0,0,1,1,0],"multiplicity":1,"count":[2136,0,[552,10344,4344,95172,7520,2136]],"n":0,"tests":8},{"kind":"221","q":5,"config":[1,2,4,8,16,32,35,64,76,117],"D":7,"par":[2,2,0,0,1,1,1],"multiplicity":1,"count":[64,0,[2640,50640,29508,665544,46896,64]],"n":0,"tests":8},{"kind":"221","q":4,"config":[1,2,4,8,16,19,37,56,32],"D":6,"par":[2,2,1,0,0,0,1],"multiplicity":4,"count":[128,0,[552,10344,4344,95172,3560,128]],"n":0,"tests":8},{"kind":"221","q":4,"config":[1,2,4,8,16,19,32,61,35],"D":6,"par":[2,2,2,1,0,0,2],"multiplicity":1,"count":[72,0,[552,10344,4344,95172,3560,72]],"n":0,"tests":8}]).map(o=>[codeKey(o),o]));
demand(expected.size,50,'reference count');
let rr=[...panels.values()].map(a=>({...a[0],multiplicity:a.length})).sort((a,b)=>Number(a.q>=4)-Number(b.q>=4));
let opt={cross7,allOrders:true},closureCount=0;
for(let p of rr){let config=reorder(p.config,p.q),x=chart(p.q,config,(1<<p.q)-1,p.D,all[p.q],opt);
 let got={kind:p.kind,q:p.q,config,D:p.D,par:p.par,multiplicity:p.multiplicity,count:x.count,n:x.survive.length,tests:x.tests};demand(got,expected.get(codeKey(p)),'panel '+codeKey(p));
 if(x.survive.length){let y=closure(config,(1<<p.q)-1,p.q,p.D,x.survive);demand(y.counts,[3,0],'last moment closure');closureCount++;console.log({closure:y.counts});}
 console.log(got);
}
demand(closureCount,1,'closure panel count');
console.log('PASS: h=8,d=6,N=11 excluded, all 84 normalized and 50 orbit panels accounted for');
