"use strict";
const tab=[[0,102,228,0,0,0,15],[102,128,252,174,12,21,18],[128,156,280,202,15,24,21],[156,185,308,230,18,27,24],[185,215,338,260,21,30,27],[215,251,370,288,24,36,33],[251,289,410,330,30,39,36],[289,325,443,360,30,45,42]];
function sine(num,den,upper){
 const a=BigInt(num),b=BigInt(den),m=upper?9:7,F=upper?362880n:5040n;
 let S=0n,f=1n;
 for(let j=1;j<=m;j++){f*=BigInt(j);if(j%2)S+=(j%4===1?1n:-1n)*(F/f)*a**BigInt(j)*b**BigInt(m-j);}
 return [S,F*b**BigInt(m)];
}
function sector(x,y,n){
 const l=BigInt(x),h=BigInt(y);
 if(n%3 || n<6 || x>y)throw Error("bad panel");
 let [u,v]=sine(355,113*n,true),[s,t]=sine(666,106*n,false);
 if(2n*h*u>=100n*v||((h-l)**2n*v*v+4n*l*h*u*u)>=10000n*v*v||2n*l*s<=100n*t)throw Error("sector panel "+[x,y,n]);}
for(const [a,A,b,t,n,m,k] of tab){if(n){sector(a,t,n);sector(t,b,m);}sector(b-100,A+100,k);}
console.log("PASS 22 sector certificates");
// Geometry in units of 10^-5; distance tests use exact BigInt ratios.
{
const X=92200n,Y=50002n,Z=4900n,R=1400n,T=100000n**2n;
const P=[[R,0n],[X-Z,0n],[X+Z,Y/2n],[X-Z,Y],[R,Y],[0n,Y-R],[0n,R]];
const sub=(p,q)=>[p[0]-q[0],p[1]-q[1]],dot=(p,q)=>p[0]*q[0]+p[1]*q[1],sq=p=>dot(p,p);
for(const p of P)for(const q of P)if(sq(sub(p,q))>=T)throw Error("diameter");
function gaps(p,a,b){let w=sub(p,a),v=sub(b,a),proj=dot(w,v),N=sq(v);
if(proj<=0n)return sq(w)>T;if(proj>=N)return sq(sub(p,b))>T;
let c=w[0]*v[1]-w[1]*v[0];return c*c>T*N;}
for(let sign of [-1n,1n]){
 const Q=P.map(([x,y])=>[x+2n*X,y+sign*3n*Y/2n]);
 for(const [A,B] of [[P,Q],[Q,P]])for(const p of A)for(let j=0;j<B.length;j++)
 if(!gaps(p,B[j],B[(j+1)%B.length]))throw Error("nearest tiles");
}
if(2n*Y<=100000n || 3n*X-Z<=100000n || 7n*Y<=200000n)throw Error("far tiles");
console.log("PASS strict convex heptagon diameter and intertile gaps");
}
"use strict";
// All geometry in units of 10^-5. Every squared quantity is exact.
const bins=228,rad=1400,X=92200,Y=50002,types=Array.from({length:bins},()=>[]);let rows=[];
for(let b=350;b<24900;b+=1300)for(let a=610;a<92200;a+=2100){
 let v=new Uint8Array(bins),ok=true;
 for(let i=-3;i<=3;i++)for(let j=-8;j<=8;j++){
 const d=(a-2*X*i)**2+(b-Y*(j+(i%2)/2))**2;
 if(d<=rad*rad)ok=false;
 for(let k=0;k<bins;k++){
 if(d>=Math.max(0,1000*k-rad)**2&&d<=(1000*(k+1)+rad)**2)v[k]=1;
 }}if(ok)rows.push(v);
}
rows.sort((a,b)=>a.reduce((s,v)=>s+v,0)-b.reduce((s,v)=>s+v,0));
const n=rows.length, W=Math.ceil(n/32),M=Array.from({length:bins},()=>new Uint32Array(W)),S=Array.from({length:n},()=>[]);
for(let i=0;i<n;i++)for(let k=0;k<bins;k++)if(rows[i][k]){M[k][i>>>5]|=1<<(i%32);S[i].push(k);}
let calls=0,open=Array.from({length:6},()=>new Uint32Array(W));for(let i=0;i<n;i++)open[0][i>>5]|=1<<(i%32);
let pick=[];
function go(d,lo=0){
 calls++;const z=open[d];let w=0;while(w<W&&!z[w])w++;if(w===W)throw Error("cover "+pick);if(d===5)return;
 let pivot=32*w+31-Math.clz32(z[w]&-z[w]);
 for(let k of S[pivot]){let v=M[k],y=open[d+1];if(d===4){let j=w;while(j<W&&!(z[j]&~v[j]))j++;if(j===W)throw Error('cover '+[...pick,k]);}
 else{for(let j=0;j<W;j++)y[j]=z[j]&~v[j];pick.push(k);go(d+1);pick.pop();}}
}
go(0);console.log(JSON.stringify({bins,translations:n,calls}));
