// Second independent exact arithmetic check: no floating-point approximation.
const result = (() => {
  const gcd = (a,b) => b===0n ? a : gcd(b,a%b);
  const lcm = (a,b) => a*b/gcd(a,b);
  const numerators=[3n,3n**3n,3n*3n**5n];
  const denominators=[8n,6n*8n**3n,40n*8n**5n];
  let q=denominators.reduce(lcm,1n);
  let p=denominators.reduce((s,d,i)=>s+numerators[i]*(q/d),0n);
  const factor=gcd(p,q);
  p/=factor; q/=factor;
  // Prove t=alpha/pi > P/Q using strict pi<22/7.
  const P=7n*p,Q=22n*q;
  // E<w, delta>0, and pi-(13/2)E-23delta>0 in this order.
  const angularMargins=[90n*P-11n*Q,42n*P-5n*Q,207n*P-25n*Q];
  // G(a)>96/100, G(b)>86/100; upper width <2.
  const widthMargins=[15n*100n**2n-16n*96n**2n,3n*100n**2n-4n*86n**2n,64n-55n];
  if (p!==503769n||q!==1310720n||[...angularMargins,...widthMargins].some(x=>x<=0n)) throw Error("FAIL");
  return {result:"PASS",lowerBound:[String(p),String(q)],normalizedBound:[String(P),String(Q)],angularMargins:angularMargins.map(String),widthMargins:widthMargins.map(String)};
})();
console.log(result);
