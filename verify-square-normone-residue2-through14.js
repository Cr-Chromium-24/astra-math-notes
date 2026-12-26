"use strict";
const CERT=JSON.parse(require("fs").readFileSync(process.argv[2]||"square-normone-residue2-through14-certificates.json","utf8"));
function assert(ok,m){if(!ok)throw new Error(m)}
const expected=[
 [7,2,1,1,1,1,0,0,0],[19,8,3,4,16,16,0,0,0],
 [67,6,7,11,91,67,24,0,0],[285,38,24,48,680,456,48,176,0],
 [1033,155,76,196,4936,2556,1490,890,0],
 [4179,99,288,1196,88104,21220,41238,25586,60],
 [16427,2008,1072,7232,1268898,153504,767368,347977,49]];
const paths=[[0,3,4],[1,3,4],[2,3,4],[0,1,3],[1,2,3],[2,0,3],[0,2,4],[2,1,4],[1,0,4]];
function verify(d){
 const q=1<<(2*d),Q=q-1,N=(1<<d)+1,poly=expected[d-1][0];
 function mul(a,b){let s=0;while(b){if(b&1)s^=a;b>>=1;a<<=1;if(a&q)a^=poly;}return s}
 let full=[],log=Array(q).fill(-1),z=1;
 for(let k=0;k<Q;k++){assert(z&&log[z]===-1,"field primitive");full.push(z);log[z]=k;z=mul(z,2)}
 assert(z===1&&log.slice(1).every(v=>v>=0),"all nonzero field powers");
 const g=full[Q/N],pow=[];z=1;
 for(let k=0;k<N;k++){pow.push(z);z=mul(z,g)}
 assert(z===1&&new Set(pow).size===N&&g===expected[d-1][1],"norm subgroup");
 let cls=[];for(let k=1;k<=(N-1)/2;k++)cls.push({a:pow[k]^pow[N-k],self:2*k%N});
 const C=cls.length;assert(new Set(cls.map(c=>c.a)).size===C&&cls.every(c=>c.a),"inverse classes");
 const sm=cls.map(c=>{let m=0n;for(let n=1;n<N;n++){let v=n*c.self%N;if(3*v>=N&&3*v<=2*N)m|=1n<<BigInt(n)}return m}),E=Array.from({length:C},()=>[]);let pairCount=0;
 for(let i=0;i<C;i++)for(let j=i;j<C;j++){
   let a=cls[i].a,b=cls[j].a,Z=mul(a,b)^full[(log[a]-log[b]+Q)%Q]^full[(log[b]-log[a]+Q)%Q],p=-1;
   for(let k=0;k<=(N-1)/2;k++)if((pow[k]^pow[(N-k)%N])===Z){assert(p<0,"unique inverse trace");p=k}
   if(p<0){E[i][j]=E[j][i]=null;continue}
   let I=0n,J=0n;
   for(let n=1;n<N;n++){let v=n*p%N,bit=1n<<BigInt(n);if(3*v>=N&&3*v<=2*N)I|=bit;if(6*v<=N||6*v>=5*N)J|=bit}
   E[i][j]=E[j][i]={p,I,J,G:I|J};pairCount++;
 }
 const cmap=new Map();
 for(let [rr,ix,colors] of (CERT[d]||[])){assert(!cmap.has(rr.join()),"duplicate cert");cmap.set(rr.join(),{ix,colors})}
 let core=0,count=0,same=0,tri=0,path=0,res=0,colorChecks=0;
 for(let a=0;a<C;a++)for(let b=a;b<C;b++)if(E[a][b])for(let c=b;c<C;c++)if(E[a][c]&&E[b][c]){
   core++;let out=[];for(let u=0;u<C;u++)if(E[a][u]&&E[b][u]&&E[c][u])out.push(u);
   for(let u of out)for(let v of out){count++;let r=[a,b,c,u,v],ct=new Map();for(let k of r)ct.set(k,(ct.get(k)||0)+1);
     if([...ct.values()].some(x=>x>=3)){same++;continue}
     let T=E[a][b],U=E[a][c],V=E[b][c],m=sm[a]&sm[b]&sm[c];
     if((m&((T.I&U.I&V.I)|(T.I&U.J&V.J)|(T.J&U.I&V.J)|(T.J&U.J&V.I)))||(T.p===0&&U.p===0&&V.p===0&&m)){tri++;continue}
     if(paths.some(([j,i,k])=>!!(sm[r[j]]&sm[r[i]]&sm[r[k]]&E[r[j]][r[i]].G&E[r[j]][r[k]].G))){path++;continue}
     let key=r.join(),cert=cmap.get(key);assert(cert,"missing certificate "+d+":"+key);cmap.delete(key);res++;
     let {ix,colors}=cert;assert(paths.some(p=>p.join()===ix.join())&&colors.length===3*N&&/^[012]+$/.test(colors),"certificate shape");
     let rr=ix.map(i=>r[i]),get=(i,j)=>colors[i*N+(j%N+N)%N];
     for(let i=0;i<3;i++)for(let j=0;j<N;j++){assert(get(i,j)!==get(i,j+cls[rr[i]].self),"self");colorChecks++}
     for(let i=1;i<=2;i++){let p=E[rr[0]][rr[i]].p;for(let j=0;j<N;j++)for(let s of [-1,1]){assert(get(0,j)!==get(i,j+s*p),"cross");colorChecks++}}
   }
 }
 assert(cmap.size===0,"unused cert");
 assert([poly,g,pairCount,core,count,same,tri,path,res].join()===expected[d-1].join(),"census mismatch "+d);
 assert(colorChecks===res*7*N,"edge count");
 return {d,q,N,poly,g,pairCount,core,count,same,tri,path,res,colorChecks}
}
let totals=[];for(let d=1;d<=7;d++)totals.push(verify(d));console.log("PASS",JSON.stringify(totals));
