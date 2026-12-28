function sixGrid(){
const m=480,g=(a,b)=>b?g(b,a%b):a,mod=(a,n)=>(a%n+n)%n,div=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>!(n%i));
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;}function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r;}
let primes=[];for(let k=1500;primes.length<3;k++)if(prime(k*m+1))primes.push(k*m+1);
let E=primes.map(p=>{let h=2;for(;;h++){let q=pow(h,(p-1)/m,p);if([2,3,5].every(l=>pow(q,m/l,p)!==1)){h=q;break;}}let R=Array.from({length:m},(_,i)=>pow(h,i,p));let z=i=>R[mod(i,m)],dif=i=>mod(z(i)-z(-i),p),sum=i=>(z(i)+z(-i))%p,ts=new Map;for(let i=0;i<=m/2;i++)ts.set(sum(i),i);return{p,dif,sum,ts};});
let rows=[],ctr=[0,0,0];for(let n of div(m)){let N=n/g(n,2);if(N%3===0||N<3||[2,5,7].some(p=>{let a=N;while(a%p===0)a/=p;return a===1}))continue;
for(let j=0;j<m;j++){ctr[0]++;let y=m/n,e=E[0],w=e.ts.get(mod(-e.dif(y)*e.dif(j),e.p));if(w===undefined)continue;ctr[1]++;if(E.slice(1).some(e=>mod(e.dif(y)*e.dif(j)+e.sum(w),e.p)!==0))continue;ctr[2]++;
for(let k of new Set([w,mod(-w,m)])){let z=mod(k-m/4,m);rows.push([m,y,j,z,N]);}}}
return{primes,ctr,rows};}

const data=sixGrid();const assert=(b,m)=>{if(!b)throw Error(m||'assert')},g=(a,b)=>b?g(b,a%b):a,m=480,mod=x=>(x%m+m)%m;
const A=[[1,1,0],[1,-1,0],[-1,1,0],[-1,-1,0],[0,0,1],[0,0,-1]],D=A.flatMap((a,i)=>A.slice(i+1).map(b=>a.map((x,j)=>x-b[j])));let determinants=new Set;for(let a of D)for(let b of D)for(let c of D)determinants.add(Math.abs(a[0]*(b[1]*c[2]-b[2]*c[1])-a[1]*(b[0]*c[2]-b[2]*c[0])+a[2]*(b[0]*c[1]-b[1]*c[0])));
assert([...determinants].sort((a,b)=>a-b).join()==='0,4,8,16','Mann determinant cover');
assert(data.ctr.join()==='1920,44,44','mod substitution counters');
// For all non-golden candidates, assert the exact index formulas for the 3 parametric families.
let groups=[0,0,0,0];for(let [m,y,chi,z,N] of data.rows){let f0=[0,m/2].includes(chi)&&[0,m/2].includes(z),f1=[m/12,5*m/12,7*m/12,11*m/12].includes(chi)&&[y,-y,y+m/2,-y+m/2].map(mod).includes(z),f2=[y+m/4,y-m/4,-y+m/4,-y-m/4].map(mod).includes(chi)&&[2*y,-2*y,2*y+m/2,-2*y+m/2].map(mod).includes(z);if(f0)groups[0]++;else if(f1)groups[1]++;else if(f2)groups[2]++;else {assert(N===10,'unexpected exceptional order');groups[3]++;}}
console.log(JSON.stringify({determinants:[...determinants].sort((a,b)=>a-b),primes:data.primes,counts:data.ctr,rows:data.rows.length,groups}));
