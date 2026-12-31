// Run with node. Integer arithmetic throughout; all products are exact within these bounds.
function run() {
// Independent finite checks. Plain JavaScript, no libraries.
// These checks are supplementary, not substitutes for the unbounded proofs.
const gcd=(a,b)=>b?gcd(b,a%b):a;
const mod=(x,n)=>((x%n)+n)%n;
const C=(x,n)=>{x=mod(x,n);return n<=3*x && 3*x<=2*n};
const D=(x,n)=>mod(x,n)==0||C(x,n);
const check=(v,msg)=>{if(!v) throw Error(msg)};
const P=[[1,0],[0,1],[1,1],[1,2]];
const V=Array.from({length:9},(_,k)=>[Math.floor(k/3),k%3]);
const ev=(b,j)=>P[j][0]*b[0]+P[j][1]*b[1];
let quadruples=0,fibers=0,allCovered=0,allCovered3=0;
for(let code=0;code<81;code++){
  const off=P.map((_,j)=>Math.floor(code/3**j)%3);
  const mask=(b,skip=-1)=>P.reduce((M,_,j)=>M|((j!=skip && mod(ev(b,j)+off[j],3)==0)?1<<j:0),0);
  const ms=V.map(b=>mask(b));
  if(!ms.includes(0)){
    allCovered++;
    check(ms.includes(15)&&P.every((_,j)=>ms.includes(1<<j)),'four rows');
  }
  quadruples++;
  for(let skip=0;skip<4;skip++)for(let gamma=0;gamma<3;gamma++){
    const row=V.filter(b=>mod(ev(b,skip),3)==gamma).map(b=>mask(b,skip));
    check(row.length==3,'fiber size');
    if(!row.includes(0)){
      allCovered3++;
      check(P.every((_,j)=>j==skip||row.includes(1<<j)),'three rows');
    }
    fibers++;
  }
}
let slopes=0,failedSlopes=0;
for(let N=2;N<=511;N++)if(gcd(N,6)==1){
  for(let s=1;s<N;s++)if(gcd(s,N)==1){
    let found=false;
    for(let k=1;k<N && !found;k++)found=D(k,N)&&D(s*k,N);
    const bad=[s-2,s+2,2*s-1,2*s+1].some(x=>mod(x,N)==0)||(N==13&&(s==5||s==8));
    check(found!=bad,`slope ${N},${s}`);slopes++;if(bad)failedSlopes++;
  }
}
// All projective coefficient triples over each prime, including zero coefficients.
// For each one test a nonzero D0^3 evaluation in its relation plane.
let planes=0,primes=0;
for(let p=5;p<=79;p++)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,i)=>i+2).every(q=>p%q)){
  primes++;
  const digits=Array.from({length:p},(_,k)=>k).filter(k=>D(k,p));
  function test(a,b,c){
    let found=false;
    for(const x of digits){for(const y of digits){for(const z of digits)if((x||y||z)&&mod(a*x+b*y+c*z,p)==0){found=true;break}
      if(found)break}if(found)break}
    check(found,`relation ${p}:${a},${b},${c}`);planes++;
  }
  for(let b=0;b<p;b++)for(let c=0;c<p;c++)test(1,b,c);
  for(let c=0;c<p;c++)test(0,1,c);
  test(0,0,1);
}
// Exact rational transverse checks: t in [0,d] for q=a/d, a>0.
// A nonempty allowed set is a finite union of closed intervals and points;
// its endpoints occur where some speed is 0, 1/3 or 2/3 modulo one.
// All such t belong to at least one grid below; both-loop-zero is never used.
// Negative q is identical by symmetry.
let transverse=0,exceptions=0;
for(let m=1;m<=16;m++)for(let n=m;n<=16;n++)if(gcd(m,n)==1)
for(let d=1;d<=6;d++)for(let a=1;a<=48;a++)if(gcd(a,d)==1){
  let hit=false;
  for(const [num,den] of [[1,3*m],[1,3*n],[d,3*a]]){
    for(let j=0;j*num<=d*den;j++){
      const x=j*num, u=m*x, v=n*x;
      if((C(u,den)&&D(v,den)||C(v,den)&&D(u,den))&&C(a*x,d*den)){hit=true;break}
    }
    if(hit) break;
  }
  const exc=(m==1&&n==2&&d==1&&a%6==0);
  check(hit!=exc,`transverse ${m}:${n},${a}/${d}`);
  transverse++; if(exc)exceptions++;
}
return {quadruples,allCovered,fibers,allCovered3,slopes,failedSlopes,primes,planes,transverse,exceptions};
}
console.log(JSON.stringify(run()));
