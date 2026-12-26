// Independent all-prime v2 audit. Alternative floor-sum by maximum height,
// independent interval intersection for integer theorem, positive finite p17 checks.
function ck(x,m){if(!x)throw Error(m)}
function gcd(a,b){while(b)[a,b]=[b,a%b];return a}
function fs(n,m,a,b){
 if(!n)return 0;
 let z=n*(n-1)/2*Math.floor(a/m)+n*Math.floor(b/m);a%=m;b%=m;if(!a)return z;
 let q=Math.floor((a*(n-1)+b)/m);if(!q)return z;
 return z+q*n-fs(q,a,m,m-b+a-1)
}
let sieve=new Uint8Array(19001);for(let i=2;i*i<=19000;i++)if(!sieve[i])for(let j=i*i;j<=19000;j+=i)sieve[j]=1;
function good(p,d,e){let lo=Math.floor(p/3)+1,hi=(p-1)/2;for(let k=lo;k<=hi;k++){let x=d*k%p,y=e*k%p;if(3*Math.min(x,p-x)<p&&3*Math.min(y,p-y)<p)return true;}return false}
let primeCount=0,ratioCount=0,pairCount=0,maxCand=0,fail=[];
for(let p=5;p<=19000;p++)if(!sieve[p]){
 primeCount++;let l=Math.floor(p/3)+1,h=(p-1)/2,n=h-l+1,ds=[];
 for(let d=2;d<=h;d++){let cnt=fs(n,p,d,d*l+p-l)-fs(n,p,d,d*l+l-1);ck(cnt>=0&&cnt<=n&&Number.isInteger(cnt),"count");
  if(p<=151){let z=0;for(let k=l;k<=h;k++)if(Math.min(d*k%p,p-d*k%p)>=l)z++;ck(z===cnt,"brute count")}
  ds.push({d,cnt});ratioCount++;
 }
 ds.sort((a,b)=>b.cnt-a.cnt||a.d-b.d);let z=0;
 for(let i=0;i<ds.length;i++){if(ds[i].cnt*2<n)break;for(let j=i;j<ds.length;j++){if(ds[i].cnt+ds[j].cnt<n)break;
   z++;pairCount++;if(!good(p,ds[i].d,ds[j].d))fail.push([p,Math.min(ds[i].d,ds[j].d),Math.max(ds[i].d,ds[j].d)]);
 }}maxCand=Math.max(maxCand,z);
}
const expect=[[11,3,4],[13,3,4],[17,3,4],[17,4,5],[23,6,7],[29,3,4]];fail.sort((a,b)=>a[0]-b[0]||a[1]-b[1]||a[2]-b[2]);ck(JSON.stringify(fail)===JSON.stringify(expect),"exceptions");
ck(primeCount===2156&&ratioCount===9567978&&pairCount===4892&&maxCand===15,"counts");
// Lattice-bounded integer theorem, strict interval intersections instead of event sweep.
const cmp=(a,b)=>a[0]*b[1]-b[0]*a[1];
function intGood(a,b,c){
 let i=0,j=0,k=0;while(i<a&&j<=b&&k<=c){
  let L=[[3*i+1,3*a],[3*j-1,3*b],[3*k-1,3*c]],U=[[3*i+2,3*a],[3*j+1,3*b],[3*k+1,3*c]];
  let lo=L.reduce((x,y)=>cmp(x,y)>=0?x:y),hi=U.reduce((x,y)=>cmp(x,y)<=0?x:y);
  if(cmp(lo,hi)<0)return true;
  if(!cmp(U[0],hi))i++;if(!cmp(U[1],hi))j++;if(!cmp(U[2],hi))k++;
 }
 return false
}
let primitive=0;for(let a=1;a<=71;a++)for(let b=1;b<=71;b++)if(a!==b)for(let c=b;c<=71;c++)if(c!==a&&gcd(gcd(a,b),c)===1){ck(intGood(a,b,c),"integer phase");primitive++}
ck(primitive===148731,"integer census");
function menu(p){let sq=new Map;for(let i=0;i<=(p-1)/2;i++)sq.set(i*i%p,i);let N=2;while(sq.has(N))N++;return Array.from({length:p},(_,h)=>sq.get((4+N*h*h)%p)??-1)}
for(let [p,d,e]of fail){let A=menu(p);if(p===17&&d===3&&e===4)ck(A.includes(d)&&A.includes(e),"sole arithmetic");else ck(!A.includes(d)||!A.includes(e),"other arithmetic")}
const D=menu(17);ck(JSON.stringify(D)==="[2,-1,4,-1,1,-1,-1,7,3,3,7,-1,-1,1,-1,4,-1]","p17");
const E=[],paths=[];for(let i=0;i<3;i++){for(let j=i+1;j<5;j++)E.push([i,j]);paths.push([i,3,4],[i,(i+1)%3,3],[i,(i+2)%3,4]);}
let valid=0,pth=0,tri=0;
for(let h=0;h<17**4;h++){let V=[0,...Array.from({length:4},(_,i)=>Math.floor(h/17**i)%17)],w=(i,j)=>D[(V[i]-V[j]+17)%17];
 if(E.some(([i,j])=>w(i,j)<0))continue;valid++;
 if(paths.some(([m,a,b])=>good(17,w(m,a),w(m,b)))){pth++;continue}
 let S=new Set(V.slice(0,3));if(S.size===1){tri++;continue}
 ck(S.size===2,"p17 no path");let cross=E.filter(([i,j])=>j<3&&V[i]!==V[j]).map(([i,j])=>w(i,j));
 ck(cross.length===2&&cross[0]===cross[1]&&cross[0]!==1&&good(17,cross[0],0),"p17 triangle");tri++;
}
ck(valid===909&&pth===899&&tri===10,"p17 census");
console.log(JSON.stringify({PASS:true,primeCount,ratioCount,pairCount,maxCand,fail,primitive,valid,pth,tri}));
