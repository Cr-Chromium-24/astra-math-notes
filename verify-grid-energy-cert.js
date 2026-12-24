
const gcd=(a,b)=>{a=a<0n?-a:a;b=b<0n?-b:b;while(b){[a,b]=[b,a%b]}return a||1n};
const F=(a,b=1n)=>{if(b<0n){a=-a;b=-b}let g=gcd(a,b);return [a/g,b/g]};
const add=(f,g)=>F(f[0]*g[1]+g[0]*f[1],f[1]*g[1]);
const neg=f=>[-f[0],f[1]],sub=(f,g)=>add(f,neg(g)),abs=f=>f[0]<0n?neg(f):f,mul=(f,g)=>F(f[0]*g[0],f[1]*g[1]),div=(f,g)=>F(f[0]*g[1],f[1]*g[0]);
const cmp=(f,g)=>{let d=f[0]*g[1]-g[0]*f[1];return d<0n?-1:d>0n?1:0};
const mn=(f,g)=>cmp(f,g)<0?f:g,mx=(f,g)=>cmp(f,g)>0?f:g,zero=F(0n);
const fl=(f,U)=>{if(f[0]<0n)throw Error("floor negative");return f[0]*U/f[1]},ce=(f,U)=>(f[0]*U+f[1]-1n)/f[1];
function boxHat(d,h,lo,hi){
 let a=mx(zero,sub(h,abs(sub(d,lo)))),b=mx(zero,sub(h,abs(sub(d,hi))));
 return [mn(a,b),cmp(lo,d)<=0&&cmp(d,hi)<=0?h:mx(a,b)]
}
function bound(L,h,dx,dy,Mn=512,U=10n**12n){
 const M=BigInt(Mn);
 let angLo=0n,angHi=0n,sumLo=0n,sumHi=0n,swap=(p)=>[neg(p[1]),neg(p[0])];
 for(let j=0n;j<M;j++){
  let a=j,b=j+1n,Da=M*M+a*a,Db=M*M+b*b;
  let X=[F(M*M-b*b,Db),F(M*M-a*a,Da)],Y=[F(2n*M*a,Da),F(2n*M*b,Db)];
  let wlo=F(2n*M,Db),whi=F(2n*M,Da);
  for(let q=0;q<4;q++){
   let [lx,ux]=boxHat(dx,h,...X),[ly,uy]=boxHat(dy,h,...Y); 
   angLo+=fl(wlo,U);angHi+=ce(whi,U);
   sumLo+=fl(mul(wlo,mul(lx,ly)),U);
   sumHi+=ce(mul(whi,mul(ux,uy)),U);
   [X,Y]=[swap(Y),X];
  }
 }
 let lo=div(F(sumLo,angHi),mul(L,L)), hi=div(F(sumHi,angLo),mul(L,L));
 return {lower:lo,upper:hi,sums:[sumLo,sumHi,angLo,angHi]};
}
function n(f){return Number(f[0])/Number(f[1])}
function fixture(){
 let L=F(1n),h=F(1n,2n),a=bound(L,h,h,zero),b=bound(L,h,h,h),diag=bound(L,h,zero,zero);
 if(diag.upper[0]!==0n||cmp(a.upper,b.lower)>=0||a.lower[0]<=0n)throw Error("fixture");
 return {a:a.sums.map(String),b:b.sums.map(String),diag:diag.sums.map(String),lo:n(mul(F(4n),a.lower)),hi:n(mul(F(4n),a.upper))};
}

const got=fixture(); if(JSON.stringify(got.a)!==JSON.stringify(["5509599399","5792405551","6279277784548","6287090286584"])||JSON.stringify(got.b)!==JSON.stringify(["58897909557","60100398013","6279277784548","6287090286584"]))throw Error("exact sums"); console.log("PASS",got);