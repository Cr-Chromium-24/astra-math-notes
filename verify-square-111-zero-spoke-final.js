function sixGrid(){
const m=480,g=(a,b)=>b?g(b,a%b):a,mod=(a,n)=>(a%n+n)%n,div=n=>Array.from({length:n},(_,i)=>i+1).filter(i=>!(n%i));
function prime(p){for(let d=2;d*d<=p;d++)if(p%d===0)return false;return p>=2;}function pow(a,n,p){let r=1;while(n){if(n%2)r=r*a%p;a=a*a%p;n=Math.floor(n/2)}return r;}
let primes=[];for(let k=1500;primes.length<3;k++)if(prime(k*m+1))primes.push(k*m+1);
let E=primes.map(p=>{let h=2;for(;;h++){let q=pow(h,(p-1)/m,p);if([2,3,5].every(l=>pow(q,m/l,p)!==1)){h=q;break;}}let R=Array.from({length:m},(_,i)=>pow(h,i,p));let z=i=>R[mod(i,m)],dif=i=>mod(z(i)-z(-i),p),sum=i=>(z(i)+z(-i))%p,ts=new Map;for(let i=0;i<=m/2;i++)ts.set(sum(i),i);return{p,dif,sum,ts};});
let rows=[],ctr=[0,0,0];for(let n of div(m)){let N=n/g(n,2);if(N%3===0||N<3||[2,5,7].some(p=>{let a=N;while(a%p===0)a/=p;return a===1}))continue;
for(let j=0;j<m;j++){ctr[0]++;let y=m/n,e=E[0],w=e.ts.get(mod(-e.dif(y)*e.dif(j),e.p));if(w===undefined)continue;ctr[1]++;if(E.slice(1).some(e=>mod(e.dif(y)*e.dif(j)+e.sum(w),e.p)!==0))continue;ctr[2]++;
for(let k of new Set([w,mod(-w,m)])){let z=mod(k-m/4,m);rows.push([m,y,j,z,N]);}}}
return{primes,ctr,rows};}

const scale=1000000000n;
const g=(a,b)=>b?g(b,a%b):a;
const ok=(yes,msg)=>{if(!yes)throw Error(msg)};
const sig=x=>x>=0n?1n:-1n,abs=x=>sig(x)*x;
const floor=(a,b)=>b<0n?floor(-a,-b):a<0n?-((-a+b-1n)/b):a/b;
const ceil=(a,b)=>-floor(-a,b),ext=(vs)=>[vs.reduce((a,b)=>a<b?a:b),vs.reduce((a,b)=>a>b?a:b)];
const plus=(a,b)=>[a[0]+b[0],a[1]+b[1]],neg=a=>[-a[1],-a[0]],sub=(a,b)=>plus(a,neg(b));
const ii=x=>[BigInt(x)*scale,BigInt(x)*scale],half=[scale/2n,scale/2n];
const times=(a,b)=>{let [l,u]=ext(a.flatMap(i=>b.map(j=>i*j)));return [floor(l,scale),ceil(u,scale)]};
const invert=a=>{ok(a[0]*a[1]>0n,'interval reciprocal');return [floor(scale*scale,a[1]),ceil(scale*scale,a[0])]};
const sq=a=>{let [l,u]=ext([a[0]*a[0],a[1]*a[1]]);return [a[0]*a[1]<=0n?0n:floor(l,scale),ceil(u,scale)]};
const mag=a=>[a[0]*a[1]<=0n?0n:(abs(a[0])<abs(a[1])?abs(a[0]):abs(a[1])),abs(a[0])>abs(a[1])?abs(a[0]):abs(a[1])];
const isqrt=n=>{if(n<2n)return n;let z=n,w=(z+1n)/2n;while(w<z){z=w;w=(z+n/z)/2n;}return z};
const sqrtI=a=>{ok(a[0]>=0n,'sqrt domain');let u=isqrt(a[1]*scale);return [isqrt(a[0]*scale),u*u===a[1]*scale?u:u+1n]};
const cache=new Map;
function sinPi(j,n){j=((j%(2*n))+2*n)%(2*n);if(j>n)return neg(sinPi(j-n,n));if(2*j>n)return sinPi(n-j,n);let h=g(j,n);j/=h;n/=h;let key=j+'/'+n;if(cache.has(key))return cache.get(key);
let lo=0n,hi=0n,fac=1n,al=BigInt(j)*314159n,au=BigInt(j)*314160n,den=BigInt(n)*100000n;
for(let k=0;k<=7;k++){let d=2*k+1;if(k)fac*=BigInt(d-1)*BigInt(d);
let q=fac*den**BigInt(d),L=floor(scale*al**BigInt(d),q),U=ceil(scale*au**BigInt(d),q);
if(!(k%2)){lo+=L;hi+=U;}else{lo-=U;if(k!==7)hi-=L;}}
let z=[lo,hi];cache.set(key,z);return z;}
const cosPi=(j,n)=>sinPi(n+2*j,2*n);
function quad(zy,ny,je,ne){const R=times(half,invert(sinPi(2*zy,ny))),a=times(R,cosPi(2*je,ne)),b=times(R,sinPi(2*je,ne)),disc=sub(ii(1),sq(plus(b,half)));
if(disc[0]<=0n)return {R,disc};let d=sqrtI(disc),t=plus(a,d),u=sub(a,d),r=sqrtI(plus(sq(t),sq(half))),s=sqrtI(plus(sq(u),sq(half)));return {R,disc,ma:plus(mag(a),d),r,s,t,u};}
const unsafe=q=>q.ma&&(mag(q.R)[0]>2n*scale||2n*q.ma[0]>3n*scale);
function finiteSpoke(){let loose=[],left=[[],[]];for(let N=3;N<=3850;N++){if(N%3===0||[2,5,7].some(p=>{let n=N;while(n%p===0)n/=p;return n===1}))continue;
let covered=false;for(let k=Math.ceil(29*N/150);150*k<=31*N;k++)if(g(k,N)===1){covered=true;break;}if(covered)continue;loose.push(N);
for(let s of [1,-1]){let hit=false;for(let k=1;2*k<=N&&!hit;k++)if(g(k,N)==1){let q=quad(k,2*N,s*5*k,2*N);if(unsafe(q))hit=true;}if(!hit)left[s===1?0:1].push(N);}}
ok(loose.length===38&&Math.max(...loose)===145,'quintic sieve');ok(JSON.stringify(left)==='[[10,20,28],[10]]','quintic survivors');
let pref=[],gold=[];for(let n=1;n<=7392;n++){let d=g(n,20);for(let a=0;a<d;a++){if(g(a,d)!==1)continue;let hit=false;for(let k=1;k*24<=n;k++)if(g(k,n)===1&&(k%d===a||(-k%d+d)%d===a)){hit=true;break;}if(hit)continue;pref.push([n,a]);for(let z=1;z<20&&!hit;z++)if(g(z,20)===1){for(let k=0;k<n&&!hit;k++)if(g(k,n)===1&&(k-a*z)%d===0){if(unsafe(quad(z,20,k,n)))hit=true;}}if(!hit)gold.push([n,a]);}}
ok(pref.length===113&&Math.max(...pref.map(x=>x[0]))===660,'gold pref');ok(JSON.stringify(gold)==='[[3,0],[4,1],[4,3],[5,1],[5,4],[6,1],[10,3],[10,7],[20,1],[20,3],[20,7],[20,9],[60,3],[60,7]]','gold low');return{loose:loose.length,quintic:left,golden:gold};}

function finalCensus(){let data=sixGrid(),m=480,tab=[];for(let [m,y,chi,z,N] of data.rows)if(N===10){let hit=false;for(let k=1;k<m;k++)if(g(k,m)===1){let R=times(half,invert(sinPi(2*k*y,m))),r=mag(plus(times(R,cosPi(2*((z+m/4)*k-m/4),m)),cosPi(2*k*chi,m)));if(100n*r[0]>158n*scale){tab.push([chi,z,k]);hit=true;break;}}if(!hit){ok([[96,288],[144,432],[336,48],[384,192]].some(t=>t[0]===chi&&t[1]===z),'unexpected final exact torsion');tab.push([chi,z,'r2=1']);}}ok(tab.length===28,'golden number');return tab;}
console.log(JSON.stringify(finalCensus()));
