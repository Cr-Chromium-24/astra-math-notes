// Standalone JS (ES2020+), no imports. Run with: node verify.js
// Closed central arc, all two-generated groups of order <= 114.
// Generate actual marked pairs in invariant-factor groups, and use their
// full character table. Deduplicate by recovering each pair's kernel HNF.
// A short separate test checks three-speed baselines, not a proof of unbounded cases.
const result = (function () {
  "use strict";
  function check(v, why) { if (!v) throw new Error(why); }
  function primes(d) {
    const p = [];
    for (let i = 2; i*i <= d; ++i) {
      if (d % i === 0) { p.push(i); do { d /= i; } while (d % i === 0); }
    }
    if (d > 1) p.push(d);
    return p;
  }
  const H = new Map();
  let groups = 0, presentations = 0, tested = 0, noncyclicBad = 0;
  for (let s = 1; s*s <= 114; ++s) for (let t = s; s*t <= 114; t += s) {
    const n = s*t; groups++;
    // ID = u*t + v represents (u mod s, v mod t).
    const el = Array.from({length:n}, (_,id) => [Math.floor(id/t), id % t]);
    const central = el.map(([u,v]) => {
      let mask = 0n;
      el.forEach(([U,V], id) => {
        const numerator = ((t/s)*u*U + v*V) % t;
        if (3*numerator >= t && 3*numerator <= 2*t) mask |= 1n << BigInt(id);
      });
      return mask;
    });
    const mul = el.map(([u,v]) => Array.from({length:n+1}, (_,k) =>
      ((k*u) % s)*t + (k*v) % t));
    const neg = el.map(([u,v]) => ((s-u)%s)*t + (t-v)%t);
    for (let x=1; x<n; ++x) {
      const digits = new Map();
      for (let k=0; !digits.has(mul[x][k]); ++k) digits.set(mul[x][k], k);
      const a = digits.size, d = n/a, ps = primes(d);
      for (let y=1; y<n; ++y) {
        // y modulo <x> must have full quotient order d, not a proper divisor.
        const j = digits.get(mul[y][d]);
        check(j !== undefined,"quotient does not have claimed exponent bound");
        if (ps.some(p => digits.has(mul[y][d/p]))) continue;
        tested++;
        const miss = (central[x] & central[y]) === 0n;
        const twiceX = mul[x][2 % n], twiceY = mul[y][2 % n];
        const dbl = n%3 !== 0 && (x===twiceY || x===neg[twiceY]
                                    || y===twiceX || y===neg[twiceX]);
        const fiveX = mul[x][5 % n];
        const exc = n===13 && (y===fiveX || y===neg[fiveX]);
        if (s>1 && miss) noncyclicBad++;
        check(miss === (dbl || exc) && !(dbl && exc), "wrong classification");
        const b = (a-j)%a, key = [a,b,d].join("/");
        const verdict = miss ? (dbl ? "D" : "13") : "hit";
        if (H.has(key)) check(H.get(key)===verdict,"inconsistent HNF class");
        else H.set(key,verdict);
      }
    }
  }
  // Separately check every allowed HNF was covered, not just the total count.
  for (let n=1; n<=114; ++n) for (let a=1; a<=n; ++a) if (n%a===0) {
    const d=n/a;
    for (let b=0; b<a; ++b) {
      if (a===1 || (d===1 && b===0)) continue;
      presentations++;
      check(H.has([a,b,d].join("/")), "missing nonzero HNF pair");
    }
  }
  const v=Array.from(H.values()), D=v.filter(x=>x==="D").length,
    X=v.filter(x=>x==="13").length;
  check(H.size===presentations && presentations===10526 && D===292 && X===2
        && noncyclicBad===0, "unexpected counts");
  const bad13=Array.from(H).filter(kv=>kv[1]==="13").map(kv=>kv[0]).sort();
  let triples=0;
  for (let a=1;a<=40;a++) for (let b=a;b<=40;b++) for (let c=b;c<=40;c++) {
    // Independent exhaustive grid: all k / (3*largest power of 3 in the three heights).
    const v3pow=x=>x%3===0 ? 3*v3pow(x/3) : 1;
    const den=3*Math.max(v3pow(a),v3pow(b),v3pow(c));
    let found=false;
    for (let k=0;k<den;k++) {
      const r=[a,b,c].map(x=>(x*k)%den);
      if (r.every(j=>j===0 || (3*j>=den && 3*j<=2*den))
          && r.filter(j=>j===0).length<=1) {found=true;break;}
    }
    check(found,"three-speed check failed");
    triples++;
  }
  // Equal norms on all four projective points over F3 force the zero equation.
  let normEquations=0;
  for(let A=0;A<3;A++)for(let B=0;B<3;B++)for(let G=0;G<3;G++)for(let C=0;C<3;C++){
    const fit=[[1,0],[0,1],[1,1],[1,-1]].every(([u,v]) =>
      (A*u*u+B*u*v+G*v*v-C)%3===0);
    if(fit) {check(A===0 && B===0 && G===0 && C===0,"primitive norm survived"); normEquations++;}
  }
  check(normEquations===1,"missing zero equation");
  return {groups, generatingOrderedPairs:tested, distinctNonzeroHNF:presentations,
          misses:D+X, doubling:D, order13:X, order13HNF:bad13,
          noncyclicMisses:noncyclicBad, threeSpeedTriples:triples, normEquations};
})();
console.log(JSON.stringify(result, null, 2));

