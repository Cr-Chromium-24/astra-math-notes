'use strict';
// Exact finite geometry proof. Node.js >=18, no external dependencies.
// Place the named positive-control JSON beside this script; node script (or --regenerate for deterministic replay).
function calc(){
const eq=(b,s)=>{if(!b)throw Error(s)},D=243,A8=new Uint8Array(D*D),M8=new Uint8Array(D*D),inv=new Uint8Array(D),neg=new Uint8Array(D);
const digits=Array.from({length:D},(_,u)=>{let a=[];for(let i=0;i<5;i++){a.push(u%3);u=Math.floor(u/3)}return a}),pack=a=>a.reduceRight((x,y)=>3*x+(y%3+3)%3,0);
for(let x=0;x<D;x++)for(let y=0;y<D;y++){let a=digits[x],b=digits[y];A8[x*D+y]=pack(a.map((z,i)=>z+b[i]));let c=Array(9).fill(0);for(let i=0;i<5;i++)for(let j=0;j<5;j++)c[i+j]+=a[i]*b[j];for(let k=8;k>=5;k--){c[k-5]+=c[k];c[k-4]+=c[k]}M8[x*D+y]=pack(c.slice(0,5))}
for(let x=0;x<D;x++){neg[x]=A8[x*D+x];if(x)for(let y=1;y<D;y++)if(M8[x*D+y]===1){inv[x]=y;break}if(x)eq(inv[x],'degree5 modulus reducible '+x)}function pow(x,n){let y=1;while(n){if(n%2)y=M8[y*D+x];x=M8[x*D+x];n=Math.floor(n/2)}return y}
let beta=0;for(let x=2;x<D;x++)if(pow(x,121)===1&&pow(x,11)!==1){beta=x;break}eq(beta,'beta');const add=(x,y)=>A8[D*x+y],mul=(x,y)=>M8[D*x+y],key=a=>a.reduceRight((s,t)=>s*D+t,0),plus=(a,b)=>a.map((v,i)=>add(v,b[i])),minus=(a,b)=>a.map((v,i)=>add(v,neg[b[i]])),prod=(a,b)=>{let c=new Uint8Array(7);for(let i=0;i<4;i++)if(a[i])for(let j=0;j<4;j++)if(b[j])c[i+j]=add(c[i+j],mul(a[i],b[j]));for(let k=6;k>=4;k--){c[k-4]=add(c[k-4],c[k]);c[k-2]=add(c[k-2],neg[c[k]])}return Array.from(c.slice(0,4))},one=[1,0,0,0],power=(a,n)=>{let b=one;while(n){if(n%2)b=prod(a,b);a=prod(a,a);n=Math.floor(n/2)}return b},g=[0,beta,0,0],N=1936;const G=[one];for(let i=1;i<=N;i++)G.push(prod(G[i-1],g));eq(new Set(G.slice(0,N).map(key)).size===N&&key(G[N])===1,'order');const tr=new Map;for(let i=0;i<=N/2;i++){let K=key(plus(G[i],G[N-i]));eq(!tr.has(K),'trace');tr.set(K,i)}
const V=N/4,AS=[null],AI=[null];for(let i=1;i<=V;i++){let a=minus(G[i],G[N-i]),iv=power(a,3**20-2);eq(key(prod(a,iv))===1,'amp inv');AS.push(a);AI.push(iv)}
let E=Array.from({length:V+1},()=>new Map),edges=0,nonloop=0,pairs=0;for(let i=1;i<=V;i++)for(let j=i;j<=V;j++){pairs++;let target=plus(prod(AS[i],AS[j]),plus(prod(AS[i],AI[j]),prod(AS[j],AI[i]))),z=tr.get(key(target));if(z===undefined)continue;let T=plus(G[z],G[N-z]);eq(key(prod(AS[i],prod(AS[j],T)))===key(plus(plus(prod(AS[i],AS[i]),prod(AS[j],AS[j])),prod(prod(AS[i],AS[i]),prod(AS[j],AS[j])))),'raw chord');E[i].set(j,z);E[j].set(i,z);edges++;nonloop+=(i!==j)}return {beta,N,V,pairs,edges,nonloop,E:E.map(q=>[...q])}}

function finish(r){let E=r.E.map(x=>new Map(x)),N=r.N/2,V=r.V,norm=x=>Math.min((x%N+N)%N,(-x%N+N)%N);let paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);let self=Array.from({length:V+1},(_,i)=>Array.from({length:N/2},(_,t)=>3*norm((t+1)*i)>=N)),near=Array.from({length:N+1},(_,i)=>Array.from({length:N/2},(_,t)=>3*norm((t+1)*i)<=N));let cache=new Map;function path(m,i,j){let y=Math.min(i,j),z=Math.max(i,j),k=(m*(V+1)+y)*(V+1)+z;if(cache.has(k))return cache.get(k);let d=E[m].get(y),e=E[m].get(z);for(let h=0;h<N/2;h++)if(self[m][h]&&self[y][h]&&self[z][h]&&near[d][h]&&near[e][h]){cache.set(k,h+1);return h+1}cache.set(k,0);return 0}
let ntri=0,ntup=0,ncoreeq=0,oneleft=0,bothleft=0,L=[],weakleft=0,strongleft=0;for(let i=1;i<=V;i++)for(let j of E[i].keys())if(j>=i){let ij=[...E[i].keys()].filter(t=>E[j].has(t));for(let k of ij)if(k>=j){let out=ij.filter(t=>E[k].has(t)),C=[i,j,k];ntri++;ntup+=out.length**2;if(i===k){ncoreeq+=out.length**2;continue}let D=out.filter(d=>![0,1,2].some(m=>path(C[m],C[(m+1)%3],d))),EE=out.filter(e=>![0,1,2].some(m=>path(C[m],C[(m+2)%3],e)));oneleft+=D.length*EE.length;for(let d of D)for(let e of EE){if(C.some(m=>path(m,d,e)))continue;bothleft++;if((i|j|k|d|e)&1)strongleft++;else weakleft++;L.push([i,j,k,d,e])}}}return {ntri,ntup,ncoreeq,oneleft,bothleft,strongleft,weakleft,L,cache:cache.size}}
function bandDP(r,tuples){const E=r.E.map(z=>new Map(z)),J=r.N/2,mod=(x,n)=>(x%n+n)%n,norm=(x,n)=>Math.min(mod(x,n),mod(-x,n)),gcd=(a,b)=>b?gcd(b,a%b):a;let path=[];for(let i=0;i<3;i++)path.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);let L=new Map,M=new Map,cert=[],rem=[],trials=0,calls=0;function leaf(n,t,m,d){let key=[n,t,m,d].join(',');if(L.has(key))return L.get(key);calls++;let c=x=>Math.floor(3*mod(x*t,n)/n),g=gcd(n,m),ok=true;for(let k=0;k<g&&ok;k++){let w=[],j=k;do{w.push(7&~((1<<c(j))|(1<<c(j-d))));j=mod(j+m,n)}while(j!==k);let sat=false;for(let f=1;f<=4;f*=2)if(w[0]&f){let q=f;for(let i=1;i<w.length&&q;i++)q=w[i]&((q&(q-1))?7:(7^q));if(q&(7^f)){sat=true;break}}if(!sat)ok=false}L.set(key,ok);return ok}
for(let T of tuples){let w;for(let [m,i,j] of path){let a=[T[m],T[i],T[j],E[T[m]].get(T[i]),E[T[m]].get(T[j])],g=a.reduce(gcd,J),h=J/g;a=a.map(x=>x/g);let key=[h,...a].join(',');if(!M.has(key)){let z=null;for(let n=2;n<=h&&!z;n++)if(!(h%n)&&a.slice(0,3).every(x=>x%n)){for(let t=1;t<=n/2;t++)if(3*norm(t*a[0],n)>=n){trials++;if(leaf(n,t,a[1]%n,a[3]%n)&&leaf(n,t,a[2]%n,a[4]%n)){z=[n,t];break}}}M.set(key,z)}let res=M.get(key);if(res){w=[T,m,i,j,g,...res];break}}if(w)cert.push(w);else rem.push(T)}return {cert,rem,calls,trials,distinctPaths:M.size}}
function replay(r,cert,unfilled){const E=r.E.map(x=>new Map(x)),N=r.N/2,
 mod=(x,n)=>(x%n+n)%n,gcd=(a,b)=>b?gcd(b,a%b):a,
 assert=(b,m)=>{if(!b)throw Error(m)},keys=new Set(unfilled.map(T=>T.join(',')));let vertices=0,edges=0,cycles=0;
for(let [T,m,i,j,g,n,t] of cert){
 assert(keys.delete(T.join(',')),'missing or repeated original tuple');
 assert(m>=0&&m<3&&((i===(m+1)%3&&j===3)||(i===(m+2)%3&&j===4)||(i===3&&j===4)),'path orientation');
 const a=[T[m],T[i],T[j]],D=[E[T[m]].get(T[i]),E[T[m]].get(T[j])];
 assert(g>0&&N%g===0&&(N/g)%n===0&&[...a,...D].every(x=>Number.isInteger(x)&&x%g===0),'wrong quotient');
 const A=a.map(x=>mod(x/g,n)),B=D.map(x=>mod(x/g,n));
 const F=Array.from({length:n},(_,x)=>Math.floor(3*mod(t*x,n)/n)),colors=[F];
 for(let h=0;h<2;h++){let U=Array(n).fill(-1),s=A[h+1],b=B[h],L=x=>[0,1,2].filter(c=>c!==F[x]&&c!==F[mod(x-b,n)]);assert(s!==0,'collapsed leaf');
  for(let k=0;k<n;k++)if(U[k]<0){let sites=[k];for(let z=mod(k+s,n);z!==k;z=mod(z+s,n))sites.push(z);let ok=false;
   for(let first of L(k)){let pred=[new Map([[first,-1]])];for(let n0=1;n0<sites.length;n0++){let e=new Map;for(let c of L(sites[n0]))for(let p of pred[n0-1].keys())if(p!==c){e.set(c,p);break}pred.push(e)}
    let last=[...pred.at(-1).keys()].find(c=>c!==first);if(last===undefined)continue;
    for(let n0=sites.length-1;n0>=0;n0--){U[sites[n0]]=last;last=pred[n0].get(last)}ok=true;break}
   assert(ok,'positive leaf absent');cycles++} colors.push(U)}
 for(let k=0;k<n;k++){for(let h=0;h<3;h++){assert(colors[h][k]!==colors[h][mod(k+A[h],n)],'self');edges++}
 for(let h=1;h<=2;h++){assert(F[k]!==colors[h][k]&&F[k]!==colors[h][mod(k+B[h-1],n)],'actual gauged cross');edges+=2}}
 vertices+=3*n}
assert(keys.size===0,'uncovered tuples');return {words:cert.length,vertices,edges,leafCycles:cycles}}

function run(control,regenerate=false){const need=(b,s)=>{if(!b)throw Error(s)},r=calc(),z=finish(r);need(r.beta===3&&r.pairs===117370&&r.edges===5446&&r.nonloop===4962,'field counts');need(z.ntri===47508&&z.ntup===19661022&&z.ncoreeq===536176&&z.oneleft===15667&&z.bothleft===1045&&z.strongleft===0&&z.weakleft===1045&&z.L.length===1045,'coverage counts');
 const output={N:r.N,beta:r.beta,labelPairs:r.pairs,edges:r.edges,nonloop:r.nonloop,coreTriples:z.ntri,orderedTuples:z.ntup,identicalCore:z.ncoreeq,afterOneOutsider:z.oneleft,afterAllScalarPaths:z.bothleft};
 if(regenerate){let v=bandDP(r,z.L);need(v.rem.length===0&&JSON.stringify(v.cert)===JSON.stringify(control),'regenerated certificate differs');output.bandTrials=v.trials;output.listCalls=v.calls}
 output.direct=replay(r,control,z.L);return output;}
if(typeof require==='function'&&require.main===module){const fs=require('fs'),path=require('path');const control=JSON.parse(fs.readFileSync(path.join(__dirname,'square-p3-1936-positive.json'),'utf8'));console.log(JSON.stringify(run(control,process.argv.includes('--regenerate'))));}
