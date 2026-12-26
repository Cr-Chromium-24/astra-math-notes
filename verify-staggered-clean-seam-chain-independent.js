"use strict";
// Independent coarse-rational cold verifier. No interval library from author.
const Q=10n**12n, u=866025403784n,v=968245836551n,M=2692582403567n;
function ck(b,m){if(!b)throw Error(m)}
// lower bounds strictly positive, upper endpoints lower+1.
for(let [x,n,d] of [[u,3n,4n],[v,15n,16n],[M,29n,4n]]){
 ck(d*x*x<n*Q*Q&&d*(x+1n)*(x+1n)>n*Q*Q,"radical bracket");
}
const Wlo=u+v,Whi=Wlo+2n,D=Q/20n;
const capLo=(5n*Wlo)/2n+Q*3n/4n+D-(M+1n); // all Wlo integer grid; floor lower
const mod=(n,k)=>((n%k)+k)%k;
function cut(f,k){return mod(k-(f?1:0),6)===0?0n:D;}
function width(f,k){return ((k&1)^f)?v+1n:u+1n;} // f=0 A,1 B
let strict=0,zero=0,sup=0,arc=0,zc=0;
for(let f=0;f<=1;f++)for(let row=0;row<3;row++){
 let k0=2*row-2-f, a=cut(f,k0),b=cut(f,k0+2);
 // All base coordinates have exact Q-grid, D/m=1/50.
 let base=[[2n*a/5n,0n,a],[0n,a,a],[0n,Q/2n-b,b],[2n*b/5n,Q/2n,b]];
 for(let k=k0;k<=k0+2;k++)for(let [x,y,z] of base){
  if(z===0n){zero++;continue}
  let dx=width(f,k)-x,dy=BigInt(k-k0)*Q/4n-y;
  ck(dx*dx+dy*dy<Q*Q,"diameter");strict++;
 }
 for(let sig of [-1,1]){
  let near=k0+(sig===1?3:-1);
  if(cut(1-f,near)===0n){zc++;continue}
  for(let k=k0;k<=k0+2;k++){
   let y=BigInt(k-k0)*Q/4n, L=sig===1?y:Q/2n-y;
   ck(5n*width(f,k)+2n*L<2n*capLo,"support");sup++;
  }
  for(let k=k0;k<k0+2;k++){
   let s=mod(k,6),cy=k-s,center=null;
   if(f===0){if(s===1)center=cy;if(s===4)center=cy+6}
   if(f===1){if(s===2)center=cy+1;if(s===5)center=cy+7}
   if(center===null)continue;
   if((sig===1&&k>center)||(sig===-1&&k+1<center)){
    let off=BigInt(sig===1?center-k0:k0+2-center)*Q/4n;
    ck(M+1n+off<capLo,"Cauchy");arc++;
   }
  }
 }
}
ck(strict===48&&zero===24&&sup===24&&arc===4&&zc===4,"counts");
// Auxiliary width/cut and diameter bounds.
ck(2n*M-3n*Q/4n-(5n*Whi+1n)/2n>0n,"b>0");
ck(D>2n*(M+1n)-3n*Q/4n-5n*Wlo/2n,"D>2b");
ck(v+1n<Q&&u>Q/50n,"width");
ck(4n*(v+1n-u)*(v+1n-u)+Q*Q<4n*Q*Q,"front/front");
ck(4n*(Q/50n)**2n+Q*Q<4n*Q*Q,"base/base");
ck(2n*Wlo-Q>Q,"distant slabs");
ck(Wlo-Q/25n>Q&&Q/2n>2n*D,"holes separated");
console.log(JSON.stringify({PASS:true,strict,zero,sup,arc,zc}));
