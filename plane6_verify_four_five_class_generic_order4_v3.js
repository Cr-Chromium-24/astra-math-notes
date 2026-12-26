"use strict";
// Finite structural census for order-four residue conflict patterns. Exact
// integer row reduction (Number safe checks) + BigInt Z[zeta8] determinants.
function ck(b,m){if(!b)throw Error(m)}
const safe=x=>{ck(Number.isSafeInteger(x),"unsafe integer");return x};
const paths=[];for(let i=0;i<3;i++)paths.push([i,(i+1)%3,3],[i,(i+2)%3,4],[i,3,4]);
const gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),row=(I,X)=>{let r=Array(5).fill(0);I.forEach((i,k)=>r[i]=X[k]);return r};
function norm(a){let g=a.reduce((x,y)=>gcd(x,y),0);if(!g)return a;let z=a.map(x=>safe(x/g));if(z.find(x=>x)<0)z=z.map(x=>-x);return z}
function rr(rows){let A=rows.map(a=>norm(a.slice())),k=0;for(let j=0;j<5;j++){let r=A.findIndex((a,i)=>i>=k&&a[j]);if(r<0)continue;[A[k],A[r]]=[A[r],A[k]];for(let i=0;i<A.length;i++)if(i!==k&&A[i][j]){let x=A[k][j],y=A[i][j],g=gcd(x,y);A[i]=norm(A[i].map((a,c)=>safe(safe(a*(x/g))-safe(A[k][c]*(y/g)))))}k++}return A.slice(0,k)}
function triples(I){let out=new Map;let add=R=>{let S=rr(R);out.set(JSON.stringify(S),S)};for(let i=0;i<3;i++)for(let j=0;j<3;j++)if(i!==j)for(let s of[-1,1])add([row([I[i],I[j]],[1,-2*s])]);for(let x of[-1,1])for(let y of[-1,1])add([row(I,[1,x,y])]);for(let W of[[1,5,8],[2,3,10]])for(let a=0;a<3;a++)for(let b=0;b<3;b++)if(a!==b){let V=[W[a],W[b],W[3-a-b]];for(let s of[-1,1])for(let t of[-1,1])add([row([I[0],I[1]],[V[1]*s,-V[0]]),row([I[0],I[2]],[V[2]*t,-V[0]])])}return [...out.values()]}
function classify(S){let piv=new Map(S.map(r=>[r.findIndex(x=>x),r]));let F=Array.from({length:5},(_,i)=>{let r=piv.get(i);return r?{v:r.map((x,j)=>j===i?0:-x),d:r[i]}:{v:Array.from({length:5},(_,j)=>+(i===j)),d:1}});let E=[0,1,2,3,4],rt=i=>{while(E[i]!==i)i=E[i];return i};function v3(n){let a=Math.abs(n),v=0;while(a%3===0){v++;a/=3}return v}
for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){let a=F[i],b=F[j],k=a.v.findIndex(x=>x);if(k<0||!b.v.some(x=>x))return true;if(!b.v[k]||a.v.some((x,l)=>safe(x*b.v[k])!==safe(b.v[l]*a.v[k])))continue;let n=safe(a.v[k]*b.d),d=safe(b.v[k]*a.d);if(Math.abs(n)===Math.abs(d))return true;if(v3(n)===v3(d))E[rt(i)]=rt(j)}let comps=Array.from(new Set(E.map((_,i)=>rt(i)))).map(r=>E.map((_,i)=>i).filter(i=>rt(i)===r)).filter(c=>c.length>=2);return comps.length>1||comps.some(c=>c.length>3||c.length===3&&c.some(i=>i>=3))}
const Ts=paths.map(triples),cache=new Map;
function states(key){if(cache.has(key))return cache.get(key);let ss=[[]];for(let i of key.split(",").filter(x=>x!=="").map(Number)){let next=new Map,seen=new Set;for(let x of ss)for(let y of Ts[i]){let z=rr([...x,...y]),s=JSON.stringify(z);if(seen.has(s))continue;seen.add(s);if(z.length>=5||classify(z))continue;next.set(s,z)}ss=[...next.values()];if(!ss.length)break}cache.set(key,ss);return ss}
function partitions(n){let q=[];function go(a){if(a.length===n){q.push(a);return}for(let j=0;j<=Math.max(...a)+1;j++)go([...a,j])}go([0]);return q}
function positions(C){let N=C.length,out=[];function f(a){let i=a.length;if(i===N){out.push(a);return}let old=a.filter((_,j)=>C[j]===C[i]);for(let x of(old.length?[0,1,2,3]:[0]))if(!old.includes(x))f([...a,x])}f([]);return out}
let patterns=partitions(5).filter(C=>new Set(C).size>=4),cases=[];
for(let A of patterns){let n=new Set(A).size;for(let B of partitions(n))if(B.every(x=>B.filter(y=>y===x).length<=4))for(let T of positions(B)){
 let inds=paths.map((I,i)=>{let [a,b,c]=I.map(j=>A[j]);if(new Set([a,b,c]).size!==3)return -1;if(B[a]===B[b]&&B[a]===B[c]&&((T[a]-T[b])&1)&&((T[a]-T[c])&1))return -1;return i}).filter(i=>i>=0);cases.push({A,B,T,k:inds.join(",")})
}}
ck(cases.length===1196&&new Set(cases.map(x=>x.k)).size===98,"coset census");
// exact Z[zeta8] polynomial coefficients, z^4=-1
const Z=()=>[0n,0n,0n,0n],one=[1n,0n,0n,0n],add=(a,b)=>a.map((x,i)=>x+b[i]),neg=a=>a.map(x=>-x),mul=(a,b)=>{let r=Z();for(let i=0;i<4;i++)for(let j=0;j<4;j++)r[(i+j)%4]+=a[i]*b[j]*(i+j>=4?-1n:1n);return r},nz=a=>a.some(x=>x),unit=(k,s=1)=>{let r=Z();r[k]=BigInt(s);return r};
function det(M){let n=M.length;if(!n)return one;if(n===1)return M[0][0];let r=Z();for(let j=0;j<n;j++){let d=mul(M[0][j],det(M.slice(1).map(row=>row.filter((_,k)=>k!==j))));r=add(r,j&1?neg(d):d)}return r}
function choose(n,r){let z=[];function f(a,j){if(a.length===r){z.push(a);return}for(let i=j;i<=n-r+a.length;i++)f([...a,i],i+1)}f([],0);return z}
function rank(M,g){for(let r=Math.min(M.length,g);r>=1;r--)for(let I of choose(M.length,r))for(let J of choose(g,r)){let d=det(I.map(i=>J.map(j=>M[i][j])));if(nz(d))return {r,d}}return {r:0,d:one}}
function N(a){let [x,y,z,w]=a,A=x*x-z*z+2n*y*w,B=2n*x*z-y*y+w*w;return A*A+B*B}
function cert(M,g){let a=rank(M,g);if(a.r===g)return N(a.d);for(let i=0;i<g;i++)if(rank(M.map(r=>r.filter((_,j)=>j!==i)),g-1).r<a.r)return N(a.d);
for(let i=0;i<g;i++)for(let j=i+1;j<g;j++)for(let k=0;k<4;k++)for(let s of[-1,1]){let z=unit(k,s),U=M.map(r=>r.map((v,h)=>h===j?add(v,mul(z,r[i])):v)),q=rank(U,g);if(rank(U.map(r=>r.filter((_,h)=>h!==i)),g-1).r<q.r)return N(q.d)}
return null}

const ex=[17,41,73,97,137,193,257,337,353,593,1297,3593,6577,16561,160081], roots=new Map;
for(let p of ex){let a=[];for(let z=1;z<p;z++){let q=z*z%p;if(q*q%p===p-1)a.push(z)}ck(a.length===4,"roots");roots.set(p,a)}
function Mmod(x,p){return (x%p+p)%p}
function invmod(x,p){let a=x,b=p,u=1,v=0;while(b){let q=Math.floor(a/b);[a,b]=[b,a-q*b];[u,v]=[v,u-q*v]}return Mmod(u,p)}
function rankmod(A,g,p){let M=A.map(a=>a.slice()),r=0;for(let j=0;j<g;j++){let z=M.findIndex((a,i)=>i>=r&&a[j]);if(z<0)continue;[M[r],M[z]]=[M[z],M[r]];let q=invmod(M[r][j],p);M[r]=M[r].map(x=>x*q%p);for(let i=0;i<M.length;i++)if(i!==r&&M[i][j]){let u=M[i][j];M[i]=M[i].map((x,h)=>Mmod(x-u*M[r][h],p))}r++}return r}
function residueCert(M,g,p,z){let zz=[1,z,z*z%p,z*z%p*z%p];let A=M.map(r=>r.map(v=>Mmod(Number(v.reduce((s,x,i)=>s+x*BigInt(zz[i]),0n)%BigInt(p)),p))),r=rankmod(A,g,p);
 if(r===g)return true;
 for(let i=0;i<g;i++)if(rankmod(A.map(r=>r.filter((_,j)=>j!==i)),g-1,p)<r)return true;
 for(let i=0;i<g;i++)for(let j=i+1;j<g;j++)for(let k=0;k<4;k++)for(let s of[-1,1]){
  let v=s*zz[k],B=A.map(r=>r.map((x,h)=>h===j?Mmod(x+v*r[i],p):x));
  if(rankmod(B.map(r=>r.filter((_,h)=>h!==i)),g-1,p)<r)return true;
 }
 return false;
}

let directAssignments=0,directFail=0,directWitnesses=0;
function directScreen(M,g,p,z,c,signs){
 let zz=[1,z,z*z%p,z*z%p*z%p], A=M.map(r=>r.map(v=>Mmod(Number(v.reduce((s,x,i)=>s+x*BigInt(zz[i]),0n)%BigInt(p)),p)));
 let bad=false;
 function rec(X){
  if(X.length<g){for(let u=1;u<p;u++){let okay=true;for(let x of X)if(zz.some(v=>Mmod(x*v,p)===u||Mmod(-x*v,p)===u)){okay=false;break}if(okay)rec([...X,u])}return}
  if(A.some(r=>Mmod(r.reduce((s,v,i)=>s+v*X[i],0),p)!==0))return;
  directAssignments++;
  let U=c.A.map(v=>Mmod(signs[v]*zz[c.T[v]]*X[c.B[v]],p));
  function order(a,b){let q=a*invmod(b,p)%p,r=q*q%p,t=r,n=1;while(t!==1){t=t*r%p;n++;if(n>p)throw Error("group")}return n}
  let okay=paths.some(([i,j,k])=>{
    if(c.A[i]===c.A[j]||c.A[i]===c.A[k])return false;
    let d=order(U[i],U[j]),e=order(U[i],U[k]);
    if(d===2&&e===2||d===4&&e===4)return false;
    for(let h=1;h<p;h++)if([i,j,k].every(v=>3*(h*U[v]%p)>p&&3*(h*U[v]%p)<2*p))return true;
    return false;
  });
  if(!okay){bad=true;directFail++;if(directFail<=8)text({p,z,c,signs,X,U})}else directWitnesses++;
 }
 rec([1]);return !bad;
}

let exTests=0,exFail={},firstFail=[];
let nCases=0,nSignState=0,maxNorm=0n,norms=new Set,nonempty=new Set;
for(let c of cases){let SS=states(c.k);if(!SS.length)continue;nonempty.add(c.k);nCases++;
let g=Math.max(...c.B)+1,cl=c.B.length,free=Array.from({length:cl},(_,j)=>j).filter(j=>c.B.indexOf(c.B[j])!==j);
for(let S of SS)for(let sign=0;sign<2**free.length;sign++){let signs=Array(cl).fill(1);for(let j=0;j<free.length;j++)if(sign>>j&1)signs[free[j]]=-1;
let M=S.map(r=>{let a=Array.from({length:g},Z);for(let i=0;i<5;i++){let z=c.A[i],h=c.B[z],k=c.T[z];a[h][k]+=BigInt(safe(r[i]*signs[z]))}return a});nSignState++;
let d=cert(M,g);ck(d!==null&&d>0n,"generic residue contradiction");if(d>maxNorm)maxNorm=d;norms.add(d.toString());for(let p of ex)if(d%BigInt(p)===0n)for(let z of roots.get(p)){exTests++;if(!residueCert(M,g,p,z)&&!directScreen(M,g,p,z,c,signs)){exFail[p]=(exFail[p]||0)+1;if(firstFail.length<12)firstFail.push({p,z,c,S,signs});}}
}}
ck(nCases===102&&nonempty.size===51&&nSignState===89472&&maxNorm===160081n&&norms.size===58,"counts");
let primes=new Set;for(let s of norms){let n=safe(Number(s));for(let p=2;p*p<=n;p++)if(n%p===0){primes.add(p);while(n%p===0)n/=p}if(n>1)primes.add(n)}
let exception=[...primes].filter(p=>p%8===1).sort((a,b)=>a-b);
ck(JSON.stringify(exception)==="[17,41,73,97,137,193,257,337,353,593,1297,3593,6577,16561,160081]","prime factors");
ck(exTests===155136&&Object.keys(exFail).length===0&&directAssignments===192&&directFail===0&&directWitnesses===192,"all finite prime assignments");
console.log(JSON.stringify({PASS:true,cases:cases.length,masks:cache.size,nonemptyMasks:nonempty.size,nCases,nSignState,maxNorm:maxNorm.toString(),norms:norms.size,exception,exTests,exFail,directAssignments,directFail,directWitnesses}));
