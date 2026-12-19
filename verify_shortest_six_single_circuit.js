"use strict";
function comps(M,root){let seen=new Set(),out=[];for(let v=0;v<M.length;v++)if(!seen.has(v)){let q=[v];seen.add(v);for(let h=0;h<q.length;h++)for(let j=0;j<M.length;j++)if(M[q[h]][j]&&!seen.has(j)){seen.add(j);q.push(j)}
out.push({M:q.map(i=>q.map(j=>M[i][j])),root:q.map(i=>root[i])})}return out}
function canonC(M,R){let n=M.length,groups=new Map();for(let i=0;i<n;i++){let p=R[i]+','+M[i].reduce((a,b)=>a+b,0);if(!groups.has(p))groups.set(p,[]);groups.get(p).push(i)}
let blocks=[...groups.entries()].sort().map(([k,g])=>g),best;function dfs(idx,p){if(idx==blocks.length){let s=p.map(i=>R[i]).join('')+'.'+p.flatMap((i,a)=>p.slice(0,a).map(j=>M[i][j])).join('');if(!best||s<best)best=s;return}
function perm(s,list){if(!list.length)dfs(idx+1,p.concat(s));else for(let j=0;j<list.length;j++)perm(s.concat(list[j]),list.slice(0,j).concat(list.slice(j+1)))}perm([],blocks[idx])}dfs(0,[]);return best}
function canon(M,R){return comps(M,R).map(({M,root})=>canonC(M,root)).sort().join('|')}
function family(k){let all=[new Map([['',{M:[],R:[]}]])];for(let t=0;t<k;t++){let seen=new Map();for(let {M,R} of all[t].values()){let n=M.length;for(let i=0;i<=n;i++)for(let j=i;j<=n+(i==n?1:0);j++){if(i==j&&R[i]||i!=j&&i<n&&M[i][j])continue;let m=Math.max(n,j+1),T=Array.from({length:m},(_,a)=>Array.from({length:m},(_,b)=>M[a]?.[b]??0)),S=Array.from({length:m},(_,a)=>R[a]??0);if(i==j)S[i]=1;else T[i][j]=T[j][i]=1;let key=canon(T,S);if(!seen.has(key))seen.set(key,{M:T,R:S})}}all.push(seen)}return all}
function radColor(M){let n=M.length,c=Array(n).fill(-1);function dfs(i){if(i==n)return true;for(let x=0;x<3;x++){if(M[i].some((b,j)=>b&&c[j]==x))continue;c[i]=x;if(dfs(i+1))return true;c[i]=-1}return false}return dfs(0)}
function good(M,R){return comps(M,R).every(({M,root:R})=>{
if(!R.some(x=>x))return radColor(M);
let alive=new Set(R.map((_,i)=>i)),go=true;while(go){go=false;for(let x of alive)if(!R[x]&&[...alive].filter(j=>M[x][j]).length<=1){alive.delete(x);go=true}}
return alive.size<=2;})}
function test(M,R){if(good(M,R))return -1;for(let i=0;i<M.length;i++){let T=M.map((row,j)=>row.map((v,k)=>j!=k&&(j==i||k==i)?1-v:v));if(good(T,R))return i}return null}
function edges(M,R){let e=[];for(let i=0;i<M.length;i++)for(let j=i;j<M.length;j++)if(i==j?R[i]:M[i][j])e.push([i,j]);return e}
function mr(E){let labels=[...new Set(E.flat())].sort((a,b)=>a-b);let n=labels.length,M=Array.from({length:n},()=>Array(n).fill(0)),R=Array(n).fill(0);
for(let [x,y] of E){let i=labels.indexOf(x),j=labels.indexOf(y);if(x==y)R[i]=1;else M[i][j]=M[j][i]=1}return {M,R}}
function ky(E){let {M,R}=mr(E);return canon(M,R)}
function bip(adj){let c=adj.map(()=>-1);for(let v=0;v<c.length;v++)if(c[v]<0){c[v]=0;let q=[v];for(let t=0;t<q.length;t++)for(let u=0;u<c.length;u++)if(adj[q[t]][u]){if(c[u]<0){c[u]=1-c[q[t]];q.push(u)}else if(c[u]==c[q[t]])return false}}return true}
function ck(E,P){let X=[...new Set(E.flat())];let A=E.filter((_,i)=>P.includes(i)),U=E.filter((_,i)=>!P.includes(i));function perm(xs){if(xs.length==0)return [[]];return xs.flatMap(i=>perm(xs.filter(j=>i!=j)).map(t=>[i,...t]))}
// Canonicalize once by attaching distinct fixed decorations for wildcard edges via subdividing? Instead compute min flagged word among degree/loop/wilddegree groups, entire graph small
let n=X.length;let W=X.map(x=>X.map(y=>{let i=E.findIndex(([a,b])=>(x==a&&y==b)||(y==a&&x==b));return i<0?0:P.includes(i)?2:1}));let gr={};for(let i=0;i<n;i++){let key=[W[i][i],W[i].filter(x=>x===1).length,W[i].filter(x=>x===2).length].join();(gr[key]??=[]).push(i)}
let rows=[[]];for(let k of Object.keys(gr).sort())rows=rows.flatMap(p=>perm(gr[k]).map(x=>p.concat(x)));return rows.map(p=>p.flatMap((x,i)=>p.slice(0,i+1).map(y=>W[x][y])).join('')).sort()[0];}
function mp(q){let Ebad=[...family(6)[6].values()].filter(({M,R})=>test(M,R)==null).map(({M,R})=>edges(M,R));let B=new Map;for(let E of Ebad)for(let m=0;m<64;m++){let P=E.flatMap((e,i)=>m>>i&1?[i]:[]);if(P.length==q)B.set(ck(E,P),[E,P])}
let rounds=[B.size];let keyCache=new Map;function fast(E,P){let k=JSON.stringify([E,P]);if(!keyCache.has(k))keyCache.set(k,ck(E,P));return keyCache.get(k)}
for(;;){let next=new Map;for(let [k,[E,P]] of B){let ok=true;for(let i=0;i<6;i++)if(!P.includes(i)&&E[i][0]!=E[i][1]){let rest=E.filter((_,j)=>j!=i),lab=[...new Set(rest.flat())],f=Math.max(...E.flat())+1;lab.push(f,f+1,f+2);let adj=lab.map(()=>lab.map(()=>0));for(let a=0;a<lab.length;a++)for(let b=a+1;b<lab.length;b++){let x=lab[a],y=lab[b];if(rest.some(([v,w])=>(v==x&&w==y)||(v==y&&w==x)))continue;let t=E.slice();t[i]=[x,y];if(B.has(fast(t,P)))adj[a][b]=adj[b][a]=1}if(bip(adj)){ok=false;break}}
if(ok)next.set(k,[E,P])}if(next.size==B.size)break;B=next;rounds.push(B.size)}return {rounds,examples:[...B.values()]}}

function dual(q){
let {examples}=mp(q), B=new Set(examples.map(([E,P])=>ck(E,P)));
let result=[],count=0;
for(let [E,P] of examples){let U=E.filter((_,i)=>!P.includes(i)),I=P.map(i=>E[i]);if(!I.every(([a,b])=>a!=b))continue;let x=I[0].find(x=>I.every(e=>e.includes(x)));if(x==null)continue;
let n=1+Math.max(...E.flat());let all=new Set(E.map(e=>e.join()));let fy=e=>[...e].sort((a,b)=>a-b);
function ok(r){let Q=[...U,...r];return B.has(ck(Q,r.map((e,i)=>U.length+i)))}
for(let y=0;y<=n;y++)if(x!=y){let m=Math.max(y+1,n);function dfs(T,l){let i=T.length;
if(i==q){count++;result.push({U,I,x,y,T});return}
for(let t=0;t<=l;t++)if(t!=y){let e=fy([y,t]);if(all.has(e.join())&&I[i].join()!=e.join()||T.some(f=>f.join()==e.join()))continue;
let S=[...T,e],valid=true;for(let h=1;h<(1<<(i+1));h++)if(!ok(I.map((o,j)=>h>>j&1?S[j]:o))){valid=false;break}if(valid)dfs(S,Math.max(t+1,l))}
}dfs([],m)}
}return {count,result}}
function outstars(D,t){let out=[],hist=[];
for(let fr of D){let {U,I,T,x,y}=fr,used=new Set([...U,...I,...T].map(e=>e.join())),n=1+Math.max(...U.flat(),...I.flat(),...T.flat()),C=[];function bad(E){let {M,R}=mr([...U,...E]);return test(M,R)==null}
function DFS(A,l,lo){if(A.length==t){if(bad(A))C.push(A);return}for(let v=lo;v<=l;v++){if(v==x)continue;let e=[v,x].sort((a,b)=>a-b);if(used.has(e.join()))continue;DFS([...A,e],Math.max(l,v+1),v+1)}}DFS([],n,0);hist.push(C.length);for(let A of C)out.push({...fr,A})
}return [hist,out]}function outtrees(D){let out=[],hist=[];for(let fr of D){let {U,I,T,x,y,A}=fr,used=new Set([...U,...I,...T,...A].map(e=>e.join())),n=1+Math.max(...U.flat(),...I.flat(),...T.flat(),...A.flat()),C=[];function bad(E){let {M,R}=mr([...U,...E]);return test(M,R)==null}
function dfs(V,l){let j=V.length;if(j==A.length){C.push(V);return}for(let v=0;v<=l;v++){if(v==y)continue;let e=[v,y].sort((a,b)=>a-b);if(used.has(e.join())&&A[j].join()!=e.join()||V.some(a=>a.join()==e.join()))continue;let W=[...V,e];let ok=true;for(let h=1;h<(1<<W.length);h++){if(!bad(A.map((a,k)=>h>>k&1?W[k]:a))){ok=false;break}}if(ok)dfs(W,Math.max(l,v+1))}}dfs([],n);hist.push(C.length);for(let V of C)out.push({...fr,V})
}return [hist,out]}function moments2(fr,B,extra,omit){let {U,I,T,A,V,x,y}=fr,rr=I.concat(A).map((e,j)=>[...new Set([e.join(),(j<2?T[j]:V[j-2]).join()])].map(k=>k.split(',').map(Number))),n=1+Math.max(...U.flat(),...rr.flat(2)),used=new Set([...U,...rr.flat()].map(e=>e.join())),w=n+2,unit=1<<(n+1),mom=e=>unit^(1<<Math.min(n,e[0]))^(1<<Math.min(n,e[1])),embed=(v,i)=>BigInt(v)<<BigInt(w*i);
for(let [j,e] of extra){rr[j].push(e);used.add(e.join())}let poss=[];if(n>27)throw Error("unexpected label bound");let basis=new Map;const reduce=v=>{while(v){let i=v.toString(2).length;if(!basis.has(i))break;v^=basis.get(i)}return v};const add=v=>{v=reduce(v);if(v)basis.set(v.toString(2).length,v)};
let rhs=0n;for(let j=0;j<5;j++){let off=j<2?0:2,k=j<2?2:3;let opts=rr.slice(off,off+k);let one=rr[j].reduce((a,e)=>a^mom(e),j<2?unit:0);rhs^=embed(one,j);
function ok(e){let os=opts.map((o,i)=>i+off==j?[e]:o);function dfs(S){if(S.length==k){if(k==2)return B.has(ck([...U,...S],[4,5]));let {M,R}=mr([...U,...S]);return test(M,R)==null}return os[S.length].every(a=>dfs([...S,a]))}return dfs([])}
for(let a=0;a<=n;a++)for(let b=a;b<=n+(a==n?1:0);b++){let e=[a,b];if(used.has(e.join())||!ok(e))continue;if(!omit||j!=omit[0]||e.join()!=omit[1].join()){add(embed(mom(e),j));if(b<n)poss.push([j,e])}}
}
for(let z=0;z<w;z++){let v=0n;for(let j=0;j<5;j++)v^=embed(1<<z,j);if(z==x||z==y)rhs^=v;else add(v)}return [reduce(rhs)==0n,poss]}
function closure(fr,B){let extra=[],trace=[];while(1){let [ok,opts]=moments2(fr,B,extra);if(!ok)return [false,trace];let need=[];for(let op of opts)if(!moments2(fr,B,extra,op)[0])need.push(op);if(!need.length)return [true,trace];trace.push(need);let used=new Set(extra.map(([j,e])=>e.join()));for(let [j,e] of need){if(used.has(e.join()))return [false,trace];used.add(e.join())}
extra=[...extra,...need];let {U,I,T,A,V}=fr;let rr=I.concat(A).map((e,j)=>[e,j<2?T[j]:V[j-2]]);for(let [j,e] of extra)rr[j].push(e);let any=false;for(let a of rr[0])for(let b of rr[1])if(!B.has(ck([...U,a,b],[4,5])))any=true;for(let a of rr[2])for(let b of rr[3])for(let c of rr[4]){let {M,R}=mr([...U,a,b,c]);if(test(M,R)!=null)any=true}if(any)return [false,trace]}}
function main(){
 const stars=[];
 for(let q=1;q<=6;q++){let {examples}=mp(q);
 let active=examples.filter(([E,P])=>{let S=P.map(i=>E[i]);return S.every(([a,b])=>a!=b)&&S[0].some(x=>S.every(e=>e.includes(x)))});
 if(q==3)for(let [E,P] of active){let S=P.map(i=>E[i]),F=E.filter((_,i)=>!P.includes(i)),x=S[0].find(x=>S.every(e=>e.includes(x))),L=F.filter(e=>e[0]==e[1]);if(L.length!=1||L[0][0]!=x)throw Error('three spokes without unique fixed root')}
 stars.push(active.length)
 }
 let B=new Set(mp(2).examples.map(([E,P])=>ck(E,P))),u=dual(2).result,os=outstars(u,3)[1],ot=outtrees(os)[1],mo=ot.filter(f=>moments2(f,B,[])[0]),cl=mo.filter(f=>closure(f,B)[0]);
 return {stars,inside:u.length,oneAnchor:os.length,twoAnchor:ot.length,moments:mo.length,closed:cl.length}
}
const got=main(); const expected={stars:[0,12,1,0,0,0],inside:16,oneAnchor:15,twoAnchor:28,moments:6,closed:0}; if(JSON.stringify(got)!==JSON.stringify(expected))throw Error('replay mismatch: '+JSON.stringify(got));console.log(JSON.stringify(got));
