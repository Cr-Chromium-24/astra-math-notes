"use strict";
// Scale point coordinates to Q=10^6, t=tan(theta/2). No floating trigonometry.
const Q=1000000,N=192,M=128;
// Arguments are nonnegative integers < 2^53; perform every nontrivial division with BigInt.
function flo(x,y){return Number(BigInt(x)/BigInt(y))}function ceil(x,y){return Number((BigInt(x)+BigInt(y)-1n)/BigInt(y))}
function floorBin(k,l){
 let A=0n,n=N*N,w=875000,h=500000;
 for(let j=0;j<N;j++){
   const a=j*j,b=(j+1)*(j+1);
   const xl=flo(Q*k*(n-b),M*(n+b)),xh=ceil(Q*l*(n-a),M*(n+a));
   const yl=flo(Q*k*2*N*j,M*(n+a)),yh=ceil(Q*l*2*N*(j+1),M*(n+b));
   let area=0n;
   for(const [L,R,T] of [[0,0,0],[0,0,1500000],[1847000,1848000,750000]]){
     const dx=Math.max(Math.abs(xl-R),Math.abs(xh-L)),dy=Math.max(Math.abs(yl-T),Math.abs(yh-T));
     area+=BigInt(Math.max(0,w-dx))*BigInt(Math.max(0,h-dy));
   }
   // integral theta mass lower in scaled units = area * 2N/(N^2+(j+1)^2).
   A+=area*BigInt(2*N)/BigInt(n+b);
 }
 // xH < .462 and 2/pi >7/11.
 const den=11n*462000n*BigInt(Q); return Number(7n*A*1000000n/den);
}
let small=floorBin(64,64),min=1000000,at=0;
for(let k=176;k<256;k++){let v=floorBin(k,k+1);if(v<min){min=v;at=k;}}

if(small!==169775||min!==152059||at!==255)throw Error('rectangles');
const E=37281n;
if(!(125n*407715n*(E-1n)<19n*100000000000n && 125n*407715n*E>=19n*100000000000n))throw Error('edge floor');
if(!(100n**3n*E**3n>194n**3n*1632n**4n))throw Error('high sites');
const h=1435n,t=2n*E,q=t/h,S=h*q*(q-1n)/2n+q*(t-h*q);
const bound=18n*h*(h-1n)+14n*E-18n*S-114n;
if(bound!==3364704n||bound>=14n*245511n)throw Error('cactus-only floor');
console.log({small,big:min,at,edgeFloor:Number(E),highFloor:1633,cactusOnlyHighFloor:1436});
