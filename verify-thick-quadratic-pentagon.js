// Exact verifier for thick-quadratic-pentagon-specialization.md
// Node JS or hosted JS: no external dependencies.
function verifyThickPentagonFamily(){
const assert=(x,msg)=>{if(!x)throw Error(msg)};
const primes=[3,7,11,19,23,31,43,47,59,67,71,79,83];
const sq=primes.map(p=>new Set(Array.from({length:p},(_,j)=>j*j%p)));
function admissible(M){return M%2===1&&primes.every((p,i)=>{let m=M%p,v=((15*m*m-4)*(m*m+4)%p+p)%p;return !sq[i].has(v)})}
let first=0,first77=0;for(let m=1;m<=210903;m+=2){if(admissible(m)){if(!first)first=m;if(m%77===0&&!first77)first77=m}}
assert(first===26061&&first77===210903,"minimum scan");
function factor(n){let a=[];for(let p=2n;p*p<=n;p=p===2n?3n:p+2n){let k=0;while(n%p===0n){n/=p;k++}if(k)a.push([p.toString(),k])}if(n>1n)a.push([n.toString(),1]);return a}
let cases=[];
for(let M0 of [first,first77]){
 let M=BigInt(M0),a=15n*M*M-4n,b=M*M+4n,D=a*b,ct={},fa=factor(a),fb=factor(b);for(let [p,e]of fa.concat(fb))ct[p]=(ct[p]||0)+e;
 let d=1n,h=1n;for(let [p,e]of Object.entries(ct)){if(e%2)d*=BigInt(p);h*=BigInt(p)**BigInt(e>>1)}
 assert(h*h*d===D&&d%8n===7n,"squarefree reduction");
 assert(primes.every((p,i)=>!sq[i].has(Number(d%BigInt(p)))),"stable prime sieve");
 cases.push({M:M0,D:String(D),d:String(d),h:String(h),fa,fb,residues:primes.map(p=>Number(d%BigInt(p)))});
}
assert(cases[0].D==="6919194937971887975"&&cases[0].d==="276767797518875519","first factors");
assert(cases[1].D==="29677156628345781982103"&&cases[1].h==="1","second factors");
const Plo=1500n,Phi=1515n,Nlo=10450n,Nhi=10500n,Blo=699n,Bhi=700n;
const qloNum=4n*Plo*(Blo*Nlo+Plo*Plo),qloDen=Phi**3n+100n*Nhi*Nhi;
const qhiNum=4n*Phi*(Bhi*Nhi+Phi*Phi),qhiDen=Plo**3n+100n*Nlo*Nlo;
assert(10n*qloNum>39n*qloDen&&10n*qhiNum<41n*qhiDen,"T ratio bounds");
assert(2n*31n**8n*1000n<81n*10n**8n*210903n,"eight iteration range");
let counts={};for(let p of [7,11]){let vals=[];for(let x=0;x<p;x++){let rhs=((x**4-14*x*x-15)%p+p)%p,k=0;for(let y=0;y<p;y++)if(y*y%p===rhs)k++;vals.push(k)}assert(vals.reduce((a,b)=>a+b,2)===8,"point count");counts[p]=vals}
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a},Q=(a,b=1n)=>{let g=gcd(a,b),s=b<0n?-g:g;return[a/s,b/s]},add=(a,b)=>Q(a[0]*b[1]+b[0]*a[1],a[1]*b[1]),neg=a=>[-a[0],a[1]],sub=(a,b)=>add(a,neg(b)),mul=(a,b)=>Q(a[0]*b[0],a[1]*b[1]),div=(a,b)=>Q(a[0]*b[1],a[1]*b[0]),sqQ=a=>mul(a,a),scale=(a,b)=>mul(a,Q(BigInt(b))),equal=(a,b)=>a[0]===b[0]&&a[1]===b[1];
let D=BigInt(cases[1].D),M=210903n,x=Q(2n,M),y=Q(1n,M*M),f=x=>sub(add(Q(15n),scale(sqQ(x),14)),sqQ(sqQ(x)));
assert(equal(scale(sqQ(y),D),f(x)),"initial rational point");
let rationalHeights=[];
for(let t=0;t<2;t++){
 let x2=sqQ(x),P=f(x),alpha=div(scale(mul(x,sub(Q(7n),x2)),2),scale(y,D)),beta=div(sub(sub(Q(14n),scale(x2,6)),scale(sqQ(alpha),D)),scale(y,2n*D));
 let h=neg(div(add(scale(mul(alpha,beta),2n*D),scale(x,4)),add(Q(1n),scale(sqQ(beta),D))));
 let X=add(x,h),Y=add(add(y,mul(alpha,h)),mul(beta,sqQ(h)));
 assert(equal(scale(sqQ(Y),D),f(X)),"actual osculating point");
 let N=add(sub(sub(Q(105n),scale(x2,45)),scale(sqQ(x2),21)),mul(x2,sqQ(x2))),
     ratio=sub(Q(1n),div(scale(mul(P,add(mul(sub(Q(7n),x2),N),sqQ(P))),4),add(mul(P,sqQ(P)),sqQ(N))));
 assert(equal(div(X,x),ratio),"osculating rational formula");
 x=X;y=Y;rationalHeights.push([x[0].toString().length,x[1].toString().length]);
}
const build=function build(M0,r,h=1,extra=false){
let M=BigInt(M0),K=M*M+4n,D=(15n*M*M-4n)*K;
let gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a},norm=z=>{let g=z[4];for(let i=0;i<4;i++)g=gcd(g,z[i]);return z.map(x=>x/g)}
let mul=(a,b)=>norm([a[0]*b[0]+D*a[1]*b[1]-a[2]*b[2]-D*a[3]*b[3],a[0]*b[1]+a[1]*b[0]-a[2]*b[3]-a[3]*b[2],a[0]*b[2]+D*a[1]*b[3]+a[2]*b[0]+D*a[3]*b[1],a[0]*b[3]+a[1]*b[2]+a[2]*b[1]+a[3]*b[0],a[4]*b[4]])
let conj=z=>[z[0],z[1],-z[2],-z[3],z[4]],sig=z=>[z[0],-z[1],z[2],-z[3],z[4]],key=z=>z.join(',');let i=[0n,0n,1n,0n,1n],one=[1n,0n,0n,0n,1n],u=norm([-M*K,-2n,2n*K,-M,4n*M*K]),v=sig(u);
function pow(z,k){if(k<0){z=conj(z);k=-k}let p=one;for(let j=0;j<k;j++)p=mul(p,z);return p}
let DS=new Map;for(let a=-h;a<=h;a++)for(let b=-h;b<=h;b++){let z=mul(pow(u,a),pow(v,b));for(let j=0;j<4;j++){DS.set(key(z),z);z=mul(z,i)}}
let den=[...DS.values()].reduce((a,b)=>a*b[4]/gcd(a,b[4]),1n),S=[...DS.values()].map(z=>z.slice(0,4).map(x=>x*(den/z[4])));
let V=[[0n,0n,0n,0n]],MP=new Map([[key(V[0]),0]]),l=0;
for(let depth=0;depth<r;depth++){let n=V.length;for(let v=l;v<n;v++)for(let s of S){let z=V[v].map((x,j)=>x+s[j]),k=key(z);if(!MP.has(k)){MP.set(k,V.length);V.push(z)}}l=n}
let Adj=V.map(()=>[]);let edges=0,added=0;let unit=z=>z[0]*z[0]+z[2]*z[2]+D*(z[1]*z[1]+z[3]*z[3])===den*den&&z[0]*z[1]+z[2]*z[3]===0n;
for(let v=0;v<V.length;v++)for(let s of S){let z=V[v].map((x,j)=>x+s[j]),w=MP.get(key(z));if(w!==undefined&&w>v){Adj[v].push(w);Adj[w].push(v);edges++}}
if(extra){let SS=new Set(S.map(key));for(let a=0;a<V.length;a++)for(let b=0;b<a;b++){let z=V[a].map((x,j)=>x-V[b][j]);if(unit(z)&&!SS.has(key(z))){Adj[a].push(b);Adj[b].push(a);edges++;added++}}}
return {M:M0,D:D.toString(),den:den.toString(),N:V.length,edges,added,S:S.map(z=>z.map(String)),V:V.map(z=>z.map(String)),Adj}
};
let G=build(first,2,1,true);assert(G.N===685&&G.edges===1404&&G.added===48&&G.S.length===36,"exact induced graph count");
let GD=BigInt(G.D),den=BigInt(G.den),V=G.V.map(z=>z.map(BigInt)),S=G.S.map(z=>z.map(BigInt)),A=G.Adj.map(z=>new Set(z));
let isunit=z=>z[0]*z[0]+z[2]*z[2]+GD*(z[1]*z[1]+z[3]*z[3])===den*den&&z[0]*z[1]+z[2]*z[3]===0n;
assert(S.every(isunit),"actual step norms");
for(let v=0;v<G.N;v++)for(let w=0;w<v;w++){let d=V[v].map((x,j)=>x-V[w][j]);assert(isunit(d)===A[v].has(w)&&A[v].has(w)===A[w].has(v),"induced exact pair "+v+","+w)}
function dsat(G,k){let n=G.N,C=new Int8Array(n);C.fill(-1);let count=G.Adj.map(a=>new Int16Array(k)),sat=new Int8Array(n),remain=n,nodes=0;function go(){nodes++;if(!remain)return true;let v=-1;for(let j=0;j<n;j++)if(C[j]<0&&(v<0||sat[j]>sat[v]||sat[j]===sat[v]&&G.Adj[j].length>G.Adj[v].length))v=j;if(sat[v]>=k)return false;let maxUsed=-1;for(let c of C)if(c>maxUsed)maxUsed=c;for(let c=0;c<k&&c<=maxUsed+1;c++){if(count[v][c])continue;C[v]=c;remain--;for(let w of G.Adj[v])if(count[w][c]++===0)sat[w]++;if(go())return true;for(let w of G.Adj[v])if(--count[w][c]===0)sat[w]--;C[v]=-1;remain++}return false}let ok=go();return {ok,nodes,C: ok?[...C]:[]}}
let r=dsat(G,3);assert(r.ok&&r.C.length===G.N&&r.C.every(c=>c>=0&&c<3),"three colours generated");
for(let v=0;v<G.N;v++)for(let w of G.Adj[v])assert(r.C[v]!==r.C[w],"three-colour edge");
return {first,first77,cases,counts,qbounds:[String(qloNum)+"/"+String(qloDen),String(qhiNum)+"/"+String(qhiDen)],rationalHeights,graph:{N:G.N,edges:G.edges,added:G.added,den:G.den,threeColourNodes:r.nodes}};
}
if(typeof module!=="undefined"&&module.exports)module.exports=verifyThickPentagonFamily;
if(typeof require!=="undefined"&&typeof module!=="undefined"&&require.main===module)console.log(JSON.stringify(verifyThickPentagonFamily()));
