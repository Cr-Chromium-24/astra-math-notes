"use strict";
// Exact sector-band inequalities. Each radius is expressed in hundredths.
const panel=[[78,144,9],[144,210,15],[105,175,12],[175,250,21],[145,209,15],[209,285,24]];
function sine(num,den,upper){
 const a=BigInt(num),b=BigInt(den),m=upper?5:3,F=upper?120n:6n;
 let S=0n,f=1n;
 for(let j=1;j<=m;j++){f*=BigInt(j);if(j%2)S+=(j%4===1?1n:-1n)*(F/f)*a**BigInt(j)*b**BigInt(m-j);}
 return [S,F*b**BigInt(m)];
}
for(const [x,y,n] of panel){
 const l=BigInt(x),h=BigInt(y);
 let [u,v]=sine(355,113*n,true),[s,t]=sine(666,106*n,false);
 if(2n*h*u>=100n*v||((h-l)**2n*v*v+4n*l*h*u*u)>=10000n*v*v||2n*l*s<=100n*t)throw Error("sector panel "+[x,y,n]);}
console.log("PASS: six strict annular-sector interval certificates");
