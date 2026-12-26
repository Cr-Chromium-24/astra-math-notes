const CERT=JSON.parse(require('fs').readFileSync(process.argv[2]||'square-rank-one-residue128-certificates.json','utf8'));
"use strict";
// Usage node verify-square-rank-one-residue128.js certificates.json
function assert(b,m){if(!b)throw new Error(m)}
const q=128,N=127,poly=131,g=2;
function mul(a,b){let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return s}
const pow=[],log=Array(q).fill(-1);let x=1;
for(let i=0;i<N;i++){assert(x&&log[x]===-1,"primitive field generator");pow.push(x);log[x]=i;x=mul(x,g)}
assert(x===1&&log.slice(1).every(v=>v>=0),"field all nonzero powers");
const cls=[];
for(let k=1;k<=(N-1)/2;k++)cls.push({a:pow[k]^pow[N-k],self:(2*k)%N});
assert(cls.length===63&&new Set(cls.map(c=>c.a)).size===63,"inverse classes");
const C=cls.length,sm=cls.map(c=>{let m=0n;for(let n=1;n<N;n++){let z=n*c.self%N;if(3*z>=N&&3*z<=2*N)m|=1n<<BigInt(n)}return m}),E=Array.from({length:C},()=>[]);
let pairCount=0;
for(let i=0;i<C;i++)for(let j=i;j<C;j++){
 const a=cls[i].a,b=cls[j].a;
 const Z=mul(a,b)^pow[(log[a]-log[b]+N)%N]^pow[(log[b]-log[a]+N)%N];
 let p=-1;
 for(let k=0;k<=(N-1)/2;k++)if((pow[k]^pow[(N-k)%N])===Z){assert(p<0,"unique inverse root class");p=k}
 if(p<0){E[i][j]=E[j][i]=null;continue}
 let I=0n,J=0n;
 for(let n=1;n<N;n++){const z=n*p%N,bit=1n<<BigInt(n);if(3*z>=N&&3*z<=2*N)I|=bit;if(6*z<=N||6*z>=5*N)J|=bit}
 E[i][j]=E[j][i]={p,I,J,G:I|J};pairCount++;
}
const paths=[[0,3,4],[1,3,4],[2,3,4],[0,1,3],[1,2,3],[2,0,3],[0,2,4],[2,1,4],[1,0,4]];
const certMap=new Map();
for(const [rr,indices,colors] of CERT){
 assert(!certMap.has(rr.join(",")),"duplicate certificate");
 certMap.set(rr.join(","),{indices,colors});
}
let core=0,count=0,same=0,tri=0,path=0,res=0,colorChecks=0;
for(let a=0;a<C;a++)for(let b=a;b<C;b++)if(E[a][b])for(let c=b;c<C;c++)if(E[a][c]&&E[b][c]){
 core++;const out=[];for(let d=0;d<C;d++)if(E[a][d]&&E[b][d]&&E[c][d])out.push(d);
 for(const d of out)for(const e of out){
   const r=[a,b,c,d,e];count++;
   const multiplicity=new Map();for(const v of r)multiplicity.set(v,(multiplicity.get(v)||0)+1);
   if([...multiplicity.values()].some(v=>v>=3)){same++;continue}
   const T=E[a][b],U=E[a][c],V=E[b][c],m=sm[a]&sm[b]&sm[c];
   if((m&((T.I&U.I&V.I)|(T.I&U.J&V.J)|(T.J&U.I&V.J)|(T.J&U.J&V.I)))||(T.p===0&&U.p===0&&V.p===0&&m)){tri++;continue}
   if(paths.some(([j,i,k])=>!!(sm[r[j]]&sm[r[i]]&sm[r[k]]&E[r[j]][r[i]].G&E[r[j]][r[k]].G))){path++;continue}
   const key=r.join(","),cert=certMap.get(key);assert(cert,"missing exact coloring "+key);certMap.delete(key);res++;
   const {indices,colors}=cert;assert(paths.some(p=>p.join()===indices.join()),"bad path");
   assert(colors.length===3*N&&/^[012]+$/.test(colors),"bad array");
   const rr=indices.map(i=>r[i]);let get=(i,j)=>colors[i*N+(j%N+N)%N];
   for(let i=0;i<3;i++)for(let j=0;j<N;j++){assert(get(i,j)!==get(i,j+cls[rr[i]].self),"bad self");colorChecks++}
   for(let i=1;i<=2;i++){let p=E[rr[0]][rr[i]].p;for(let j=0;j<N;j++)for(let s of [-1,1]){assert(get(0,j)!==get(i,j+s*p),"bad cross");colorChecks++}}
 }
}
assert(certMap.size===0,"unused certificate");
assert(pairCount===1008&&core===6272&&count===892024&&same===133336&&tri===501424&&path===257194&&res===70&&colorChecks===62230,"census mismatch");
console.log("PASS",JSON.stringify({pairCount,core,count,same,tri,path,res,colorChecks}));
