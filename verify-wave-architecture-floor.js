// Rational variance lower bound for the fixed-stagger complete-wave architecture.
const N=128n,U=1000000000n,Q=8n*N;
function rootLo(v){
 let lo=0n,hi=U;
 while(hi-lo>1n){const m=(lo+hi)>>1n;if(m*m*Q*Q<=v*U*U)lo=m;else hi=m;}
 return lo;
}
const bounds=[];
for(let i=0n;i<=N;i++){
 const a=4n*N-i,b=2n*N+i;
 const s=rootLo(Q*Q-a*a)+rootLo(Q*Q-b*b);
 bounds.push([s,s+2n]);
}
let sum=0n;
for(let i=0n;i<N;i++)for(let j=i+1n;j<N;j++){
 const d=bounds[Number(j)][0]-bounds[Number(i+1n)][1];
 if(d>0n)sum+=d*d;
}
// E > 5/(3*pi) * (1/(8*N^2)) * (sum/U^2)
// pi < 355/113 (standard Archimedean bound, or Machin certificate below).
const numer=565n*sum,denom=1065n*8n*N*N*U*U;
function ass(p,m){if(!p)throw Error(m);}
ass(numer*10000000n>22n*denom,'strict uniform > 2.2e-6');
// Elementary Machin upper check: 16 atan(1/5) -4 atan(1/239).
const f=(a,b=1)=>[BigInt(a),BigInt(b)],a=([p,q],[r,s])=>[p*s+r*q,q*s],n=([p,q])=>[-p,q], m=([p,q],[r,s])=>[p*r,q*s];
const lt=([p,q],[r,s])=>p*s<r*q;
function atanSeries(k,terms){let t=f(0);for(let j=0;j<terms;j++){const z=f(j%2===0?1:-1,BigInt(2*j+1)*(BigInt(k)**BigInt(2*j+1)));t=a(t,z);}return t;}
const piUpper=a(m(f(16),atanSeries(5,9)),n(m(f(4),atanSeries(239,2))));
ass(lt(piUpper,f(355,113)),'alternating series upper bound on pi');
console.log('PASS',{bins:Number(N),sum:sum.toString(),numer:numer.toString(),denom:denom.toString(),lowerApprox:Number(numer)/Number(denom)});
