'use strict';
function audit(){
const fail=x=>{throw Error(x)},ck=(x,msg)=>{if(!x)fail(msg)},gcd=(a,b)=>b?gcd(b,a%b):Math.abs(a),norm=(a,n)=>(a%n+n)%n;
const unitsCache=new Map(),units=n=>{if(!unitsCache.has(n))unitsCache.set(n,Array.from({length:n},(_,i)=>i).filter(i=>gcd(i,n)===1));return unitsCache.get(n)};
const sc=10n**22n,fl=(x,y)=>y<0n?fl(-x,-y):x>=0n?x/y:-((-x+y-1n)/y),ce=(x,y)=>-fl(-x,y);
const lo=a=>a.reduce((x,y)=>x<y?x:y),hi=a=>a.reduce((x,y)=>x>y?x:y);
const I=x=>[BigInt(x)*sc,BigInt(x)*sc],rat=(p,q)=>[fl(BigInt(p)*sc,BigInt(q)),ce(BigInt(p)*sc,BigInt(q))],add=(a,b)=>[a[0]+b[0],a[1]+b[1]],minus=a=>[-a[1],-a[0]],sub=(a,b)=>add(a,minus(b)),mul=(a,b)=>{let v=a.flatMap(x=>b.map(y=>x*y));return [fl(lo(v),sc),ce(hi(v),sc)]},rec=a=>{ck(a[0]*a[1]>0n,'pole');return [fl(sc*sc,a[1]),ce(sc*sc,a[0])]},mag=a=>a[0]>0n?a:a[1]<0n?minus(a):[0n,hi([-a[0],a[1]])],sqr=a=>mul(mag(a),mag(a)),sqroot=x=>{if(x<0n)fail('negative sqrt');if(x<=1n)return x;let a=1n<<BigInt(Math.ceil(x.toString(2).length/2)),b=(a+x/a)>>1n;while(b<a){a=b;b=(a+x/a)>>1n}return a;},sqrt=a=>{let l=sqroot(a[0]*sc),u=sqroot(a[1]*sc);return [l,u+(u*u===a[1]*sc?0n:1n)]};
function atanInv(q){let u=[0n,0n],n=0;for(;;n++){let t=rat(1,(2n*BigInt(n)+1n)*BigInt(q)**BigInt(2*n+1));let v=n%2?sub(u,t):add(u,t);if(t[1]<=1n)return [lo([u[0],v[0]]),hi([u[1],v[1]])];u=v;}}
const pi=sub(mul(I(16),atanInv(5)),mul(I(4),atanInv(239))),H=rat(1,2),quarter=rat(1,4),L2=rec(sqrt(I(3))),cmax=add(I(1),L2);
const T=new Map();function sinpi(a,b){a=norm(a,2*b);if(a>b)return minus(sinpi(a-b,b));if(2*a>b)return sinpi(b-a,b);let q=gcd(a,b);a/=q;b/=q;let id=a+'/'+b;if(T.has(id))return T.get(id);let x=mul(pi,rat(a,b)),t=x,s=x;for(let j=1;j<=12;j++){t=mul(mul(t,sqr(x)),rat(1,2*j*(2*j+1)));if(j%2)s=sub(s,t);else s=add(s,t);}let next=mul(mul(t,sqr(x)),rat(1,26*27));s=[s[0]-next[1],s[1]];T.set(id,s);return s;}const cospi=(a,b)=>sinpi(2*a+b,2*b);

const MAX=945000, phi=new Uint32Array(MAX+1),om=new Uint8Array(MAX+1);for(let n=0;n<=MAX;n++)phi[n]=n;
for(let p=2;p<=MAX;p++)if(phi[p]===p)for(let n=p;n<=MAX;n+=p){phi[n]-=phi[n]/p;om[n]++;}
const ratio=n=>phi[n]/2**om[n],lcm=(a,b)=>a/gcd(a,b)*b,bnd=I(1),bands=[[H,L2],[L2,bnd],[mul(H,rec(sinpi(2,9))),mul(H,rec(sinpi(1,9)))],[bnd,sqrt(I(3))]];
const Nlist=[];for(let N=3;N<=3080;N++)if(N%3&&om[N]>=2){let yes=false;for(let j=Math.ceil(19*N/120);120*j<=21*N;j++)if(gcd(j,N)===1){yes=true;break}if(!yes)Nlist.push(N)}
let geoN=[],seeds=[],totalC=0,nProof=0;
function fzero(N,n,k,j){let R=1/(2*Math.sin(Math.PI*k/N)),a=R*Math.cos(2*Math.PI*j/n),b=R*Math.sin(2*Math.PI*j/n);return {R,a,D:1-b*b}}
function exactZero(N,n,k,j){let R=mul(H,rec(sinpi(k,N))),a=mul(R,cospi(2*j,n)),b=mul(R,sinpi(2*j,n)),D=sub(bnd,sqr(b));if(D[0]<=0n)return null;let e=sqrt(D);return {R:mag(R),a,e,largest:add(mag(a),e)}}
function classes(n,g,L){let A=[];for(let a of units(g)){
 let p=(a||g),q=((g-a)%g||g),t=Math.min(p,q);if(t>L){A.push(a);continue}
 let ok=false;for(let s of new Set([p,q])){for(let x=s;x<=L;x+=g)if(gcd(x,n)===1){ok=true;break}if(ok)break}
 if(!ok)A.push(a)
 } return A}
for(let N of Nlist){
 let C=N===10?12:N,M=2*N,limit=N===10?3696:Math.floor(C*ratio(M)*65345280/92160),count=0,ls=0,remain=0;
 // independent enumeration by the gcd divisor, then the progression n=g*q with gcd(q,M/g)=1
 for(let g=1;g<=M;g++)if(M%g===0)for(let n=g; n<=limit; n+=g)if(n>=3&&n!==4&&gcd(n/g,M/g)===1){
  const L=Math.floor(n/C),A=classes(n,g,L);if(!A.length)continue;ls=Math.max(ls,n);count+=A.length;totalC+=A.length;
  for(let a of A){let eliminated=false;
   outer:for(let k of units(M).slice().reverse()){let c=norm(a*k,g);for(let j=c||g;j<n;j+=g)if(gcd(j,n)===1){let f=fzero(N,n,k,j);if(f.D<=1e-10||Math.abs(f.a)+Math.sqrt(f.D)<=1+1/Math.sqrt(3)+1e-8)continue;let u=exactZero(N,n,k,j);if(u&&u.largest[0]>cmax[1]){eliminated=true;nProof++;break outer}}}
   if(eliminated)continue;remain++;let m0=lcm(lcm(M,n),4),z0=units(n).find(j=>j%g===a),Tlim=5*ratio(m0);seeds.push({N,n,a,m0,z0,Tlim});
  }
 }
 geoN.push([N,limit,count,ls,remain]);
}
function physP(N,n,k,z){let x=fzero(N,n,k,z*k),res=[];if(x.D>1e-10)for(let s of [-1,1]){let r=x.a+s*Math.sqrt(x.D);if(r*r<=.25+1e-12)continue;for(let sign of [-1,1])res.push({k,s,sign,R:Math.abs(x.R),r:Math.abs(r),t:sign*Math.sqrt(r*r-.25)})}return res}
function validWitness(seed,p,j,n){let w=exactZero(seed.N,seed.n,p.k,seed.z0*p.k);if(!w)return false;let r=add(w.a,mul(I(p.s),w.e)),v=sub(sqr(r),quarter);if(v[0]<=0n)return false;let t=mul(I(p.sign),sqrt(v)),R=w.R;r=mag(r);let den=mag(add(cospi(j,n),mul(mul(I(2),t),sinpi(j,n))));
 if(r[0]*sc>den[1]*cmax[1])return true;if(den[0]===0n)return false;
 let f=mul(r,rec(den));if(mag(sub(f,r))[0]>sc||mag(sub(f,R))[0]>sc)return true;
 return bands.some(([a,b])=>[f,r,R].every(x=>x[0]>a[1]&&x[1]<b[0]))
}
let count=0,closed=0,surv=[],bad=0,dr=[];
for(let seed of seeds){const {N,n:n0,a:a0,m0,z0,Tlim}=seed,pp=units(m0).slice().reverse().flatMap(k=>physP(N,n0,k,z0));
 let rr=[],num=0;
 for(let n=N;n<=Math.floor(Tlim*1001/3);n+=N){let g=gcd(n,m0);if(phi[n]*2**om[g]>5*phi[g]*2**om[n])continue;
  const jj=units(n).map(j=>[j,Math.cos(Math.PI*j/n),Math.sin(Math.PI*j/n)]),J=Array.from({length:g},()=>[]);for(let row of jj)J[row[0]%g].push(row);
  for(let a of units(g)){count++;num++;let elim=false;
   outer:for(let p of pp)for(let [j,c,s] of J[(a*p.k)%g]){let v=p.r/Math.abs(c+2*p.t*s),flag=v>1+1/Math.sqrt(3)+1e-8||Math.abs(v-p.r)>1+1e-8||Math.abs(v-p.R)>1+1e-8||[[.5,1/Math.sqrt(3)],[1/Math.sqrt(3),1],[1/(2*Math.sin(2*Math.PI/9)),1/(2*Math.sin(Math.PI/9))],[1,Math.sqrt(3)]].some(([l,h])=>[v,p.r,p.R].every(x=>x>l+1e-8&&x<h-1e-8));
     if(!flag)continue;if(validWitness(seed,p,j,n)){elim=true;closed++;break outer}else bad++;
   }if(!elim)rr.push([n,a]);
  }
 }dr.push([N,n0,a0,num,rr.length]);if(rr.length)surv.push({N,n0,a0,m0,rr});
}
return {Nlist,geoN,totalC,nProof,seeds:seeds.length,maxM:Math.max(...seeds.map(s=>s.m0)),maxT:Math.max(...seeds.map(s=>s.Tlim)),count,closed,bad,surv};}
console.log(JSON.stringify(audit()));
