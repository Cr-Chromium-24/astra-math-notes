// Exact arithmetic replay for the six-palette direction-factorization obstruction.
// Classical W(4,3)=76 is an imported published theorem, not rechecked here.
// The finite graph is symbolic; no attempt is made to materialize its huge walk lengths.
const N=76n,D=37;
let pprev=2n,pcur=1n,q=1n,aps=0n,upper=0n;
for(let d=1;d<=D;d++){
  q*=6n;
  if(d>=2){const x=pcur-36n*pprev;pprev=pcur;pcur=x;}
  const p=pcur,abs=p<0n?-p:p;
  if((p%6n+6n)%6n!==1n||p===0n||abs>2n*q)throw Error('trace arithmetic');
  if(q%6n!==0n||(2n*q+abs)%2n!==1n||abs%3n===0n)throw Error('factor gadget conditions');
  const m=N-2n*BigInt(d);
  if(m<=0n)throw Error('bad progression bound');
  aps+=m;upper+=m*(5n*(2n*q+abs)+6n);
}
let explicit=0;for(let i=1;i<=76;i++)for(let d=1;i+2*d<=76;d++)explicit++;
if(explicit!==1406||aps!==1406n||upper!==2305943967880912809184092797486n)
 throw Error('count discrepancy');
console.log('axes 228; progressions '+aps+'; maximum gap '+D+'; symbolic vertex upper bound '+upper);
