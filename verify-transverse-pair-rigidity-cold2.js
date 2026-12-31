// Transverse pair rigidity: independent exact finite checks.
// Run: node verify-transverse-pair-rigidity-cold2.js
// All integer intermediates are smaller than 2^53.
const mod=(a,n)=>((a%n)+n)%n;
const gcd=(a,b)=>b?gcd(b,a%b):a;
const C=(j,N)=>N<=3*j&&3*j<=2*N;
const D=(j,N)=>j===0||C(j,N);
const R={};

{
 const rows=[[1,0],[0,1],[1,1],[1,2]], v=[[0,0],[0,1],[0,2],[1,0],[1,1],[1,2],[2,0],[2,1],[2,2]];
 let four=[0,0],three=[0,0];
 for(const omit of [-1,0,1,2,3]){
  const J=[0,1,2,3].filter(j=>j!==omit);
  for(let b=0;b<3**J.length;b++)
   for(let c=0;c<(omit<0?1:3);c++){
    const count=new Map();
    for(const [x,y] of v){
     const ev=j=>mod(rows[j][0]*x+rows[j][1]*y,3);
     if(omit>=0&&ev(omit)!==c)continue;
     const zeros=J.filter((j,h)=>(ev(j)+Math.floor(b/3**h))%3===0);
     count.set(zeros.join(','),true);
    }
    const arr=omit<0?four:three;
    if(count.has(''))arr[0]++;
    else if(J.every(j=>count.has(String(j))))arr[1]++;
    else throw Error("grid "+[omit,b,c]);
   }
 }
 R.grid={four,three};
}

{
 let graphs=0,bad=0, small={};
 for(let N=2;N<=600;N++)if(gcd(N,6)===1){
  for(let s=1;s<N;s++)if(gcd(N,s)===1){
   graphs++;
   let found=false;
   for(let k=1;k<N&&!found;k++)found=D(k,N)&&D((s*k)%N,N);
   const expect=[s-2,s+2,2*s-1,2*s+1].some(x=>mod(x,N)===0)
       ||N===13&&(s===5||s===8);
   if(found===expect)throw Error("slope "+[N,s,found]);
   if(!found){bad++;if(N<=18)(small[N]??=[]).push(s);}
  }
 }
 R.graphs={graphs,bad,small};
}

{
 let primes=0,relations=0;
 for(let p=5;p<=97;p+=2)if(Array.from({length:Math.floor(Math.sqrt(p))-1},(_,k)=>k+2).every(k=>p%k)){
  primes++;
  const X=Array.from({length:p},(_,k)=>k).filter(k=>D(k,p));
  // One projective representative for each relation; last nonzero coefficient 1.
  for(const [A,B,Cc] of [[1,0,0],...Array.from({length:p},(_,a)=>[a,1,0]),
       ...Array.from({length:p*p},(_,k)=>[k%p,Math.floor(k/p),1])]){
   relations++;
   let ok=false;
   for(const x of X){if(ok)break;for(const y of X){if(ok)break;
     if(Cc===1){const z=mod(-A*x-B*y,p);ok=(!!(x||y||z))&&D(z,p);}
     else if(mod(A*x+B*y,p)===0)ok=true; // z is free, so choose z central.
   }}
   if(!ok)throw Error("rank-two "+[p,A,B,Cc]);
  }
 }
 R.rank2={primes,relations};
}

{
 let speeds=0,exceptions=0;
 for(let m=1;m<=18;m++)for(let n=m;n<=18;n++)if(gcd(m,n)===1){
  for(let q=1;q<=120;q++){
   speeds++; let ok=false;
   for(const v of [m,n,q]){if(ok)break;const N=3*v;
    for(let k=0;k<N&&!ok;k++){
     const a=m*k%N,b=n*k%N,c=q*k%N;
     ok=D(a,N)&&D(b,N)&&(a!==0||b!==0)&&C(c,N);
    }
   }
   const fail=m===1&&n===2&&q%6===0;
   if(ok===fail)throw Error("integer speeds "+[m,n,q]);
   if(!ok)exceptions++;
  }
 }
 let fractions=0; // verify the h+1/3 obstruction at every tested nonintegral height.
 for(let d=2;d<=55;d++)for(let a=1;a<=120;a++)if(gcd(a,d)===1){
  fractions++;if(!Array.from({length:d},(_,h)=>h).some(h=>C(a*(3*h+1)%(3*d),3*d)))throw Error("denominator "+[a,d]);
 }
 R.heights={speeds,exceptions,fractions};
}
console.log(JSON.stringify(R));
