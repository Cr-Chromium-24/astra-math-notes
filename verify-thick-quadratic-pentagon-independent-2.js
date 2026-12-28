// Independent JavaScript Cold2 verifier: opposite-depth graph, thick field arithmetic,
// osculating-ratio estimates, reduced elliptic counts, exact radius-2 word ball.
// Distinct integer numerator construction (single unreduced denominator d0^2).
"use strict";
const chk=(p,s)=>{if(!p)throw Error(s)};
const prime=n=>n>=2&&(()=>{for(let k=2;k*k<=n;k++)if(n%k===0)return false;return true})();
const low=Array.from({length:100},(_,i)=>i+3).filter(p=>p<103&&p%4===3&&prime(p));
const mod=(x,p)=>((x%p)+p)%p, leg=(x,p)=>{let r=1;for(let j=0;j<(p-1)/2;j++)r=mod(r*x,p);return r};
const allowed=low.map(p=>new Set(Array.from({length:p},(_,m)=>m).filter(m=>leg(mod((15*m*m-4)*(m*m+4),p),p)===p-1)));
let a0=0,a77=0;for(let m=1;m<=210903;m+=2){if(low.every((p,k)=>allowed[k].has(m%p))){if(!a0)a0=m;if(m%77===0&&!a77)a77=m}}
chk(a0===26061&&a77===210903,"minimal parameters");
const bigD=M=>(15n*M*M-4n)*(M*M+4n), fields=[];
for(let [M0,fa,fb] of [[26061,[9043,1126577],[5,5,809,33581]],[210903,[1063,10559,59443],[181,829,296437]]]){
 const M=BigInt(M0),D=bigD(M),prod=A=>A.reduce((x,y)=>x*BigInt(y),1n);
 chk([...fa,...fb].every(prime)&&prod(fa)===15n*M*M-4n&&prod(fb)===M*M+4n,"exact factors");
 const all=[...fa,...fb],cnt=new Map;for(let p of all)cnt.set(p,(cnt.get(p)||0)+1);
 let h=1n,d=1n;for(let [p,n]of cnt){h*=BigInt(p)**BigInt(n>>1);if(n%2)d*=BigInt(p)}
 chk(h*h*d===D&&d%8n===7n&&low.every(p=>leg(Number(d%BigInt(p)),p)===p-1),"squarefree local field");
 fields.push({M:M0,D:String(D),h:String(h),d:String(d)});
}
chk(100*103<104**2,"thickness arithmetic");
// Exact eigenvalues by direct character expansion, and all generator colors.
const pop=x=>{let n=0;while(x){x&=x-1;n++}return n},depth=[];
for(let m=1;m<=5;m++){
 const n=1<<m,S=[];for(let x=1;x<n;x++)for(let y=1;y<n;y++){
  const j=31-Math.clz32(x&-x);if(31-Math.clz32(y)!==j)continue;
  S.push([x,y]);let c=0;for(let k=0;k+1<m;k+=2)c|=(((x>>k)^(y>>(k+1)))&1)<<(k>>1);
  if(m%2)c|=((x>>(m-1))&1)<<(m>>1);chk(c!==0,"actual pairing generator");
 }
 let lo=1e9,hi=-1e9;for(let a=0;a<n;a++)for(let b=0;b<n;b++){let K=0;for(let [x,y]of S)K+=1-2*((pop(a&x)+pop(b&y))%2);lo=Math.min(lo,K);hi=Math.max(hi,K)}
 chk(S.length===m*n/2&&hi===S.length&&lo===-(m===1?1:n),"exact spectrum");
 depth.push([m,S.length,lo]);
}
// Ratio bounds, exact integer scale 100: P,N,7-z bounds as manuscript.
const [pl,pu,nl,nu,bl,bu]=[1500n,1515n,10450n,10500n,699n,700n];
const qL=4n*pl*(bl*nl+pl*pl),qU=4n*pu*(bu*nu+pu*pu),dL=pu**3n+100n*nu*nu,dU=pl**3n+100n*nl*nl;
chk(10n*qL>39n*dL&&10n*qU<41n*dU&&2000n*31n**8n<81n*210903n*10n**8n,"ratio/torsion interval");
const count={};for(let p of [7,11]){let roots=Array(p).fill(0);for(let y=0;y<p;y++)roots[y*y%p]++;let tabs=[];for(let x=0;x<p;x++)tabs.push(roots[mod(x*x*x*x-14*x*x-15,p)]);chk(tabs.reduce((a,b)=>a+b,2)===8,"curve #");count[p]=tabs}
// Integer group algebra in independent basis (1,i,sqrtD,i sqrtD).
const M=26061n,K=M*M+4n,D=bigD(M),d0=4n*M*K,DEN=d0*d0;
const mul=(a,b)=>{let o=[0n,0n,0n,0n];for(let j=0;j<4;j++)for(let k=0;k<4;k++)o[j^k]+=a[j]*b[k]*(j&k&1?-1n:1n)*(j&k&2?D:1n);return o};
const conj=a=>a.map((t,j)=>j&1?-t:t),sig=a=>a.map((t,j)=>j&2?-t:t),u=[-M*K,2n*K,-2n,-M],v=sig(u),one=[d0,0n,0n,0n];
const g=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){let t=a%b;a=b;b=t}return a};
const key=a=>a.join("|"),plus=(a,b)=>a.map((x,j)=>x+b[j]),minus=(a,b)=>a.map((x,j)=>x-b[j]);
let steps=new Map;for(let a of [conj(u),one,u])for(let b of [conj(v),one,v]){
 let t=mul(a,b);for(let j=0;j<4;j++){steps.set(key(t),t);t=mul(t,[0n,1n,0n,0n]);}
}
chk(steps.size===36,"directions");let divisor=DEN;for(let x of steps.values())for(let t of x)divisor=g(divisor,t);
const den=DEN/divisor,S=[...steps.values()].map(t=>t.map(x=>x/divisor)),Skeys=new Set(S.map(key)),zero=[0n,0n,0n,0n];
const unit=z=>{let [a,b,c,e]=z;return a*a+b*b+D*(c*c+e*e)===den*den&&a*c+b*e===0n};
chk(S.every(unit)&&den===3690237301700581800n,"true norms/den");
let V=new Map([[key(zero),zero]]);for(let a of S){V.set(key(a),a);for(let b of S){let z=plus(a,b);V.set(key(z),z)}}
let P=[...V.values()].sort((a,b)=>{for(let i=3;i>=0;i--)if(a[i]!==b[i])return a[i]<b[i]?-1:1;return 0});
chk(P.length===685,"word ball");let adj=P.map(()=>[]),edges=0,extra=0;
for(let j=0;j<P.length;j++)for(let k=0;k<j;k++){let z=minus(P[j],P[k]);if(unit(z)){edges++;if(!Skeys.has(key(z)))extra++;adj[j].push(k);adj[k].push(j)}}
chk(edges===1404&&extra===48,"induced graph");
let color=P.map(()=>-1),mask=P.map(()=>0),counts=[0,0,0],filled=0;
function greedy(){
 color.fill(-1);mask.fill(0);counts.fill(0);filled=0;
 for(let step=0;step<P.length;step++){let j=-1;for(let i=0;i<P.length;i++)if(color[i]<0&&(j<0||pop(mask[i])>pop(mask[j])||pop(mask[i])===pop(mask[j])&&adj[i].length>adj[j].length))j=i;
 let c=[0,1,2].find(c=>!(mask[j]&(1<<c)));if(c===undefined)return false;color[j]=c;counts[c]++;filled++;for(let k of adj[j])mask[k]|=1<<c;
 }return true
}
chk(greedy(),"greedy color");chk(filled===P.length&&adj.every((N,j)=>N.every(k=>color[j]!==color[k])),"witness all edges");
console.log(JSON.stringify({a0,a77,fields,depth,count,ratio:[qL+"/"+dL,qU+"/"+dU],graph:{vertices:P.length,edges,extra,den:String(den),counts},status:"PASS"}));
