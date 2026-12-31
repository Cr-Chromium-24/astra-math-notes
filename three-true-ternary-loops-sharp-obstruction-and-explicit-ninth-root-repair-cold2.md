# Independent Cold2 review: Three true ternary loops and the ninth-root repair

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 1 January 2027 (Beijing).

**Verdict: PASS**, for the actual eleven-axis finite menu and the stated quantifier over order-dividing-three characters on its whole group. I examined the frozen v1 and the earlier two-ternary-bases theorem, without using the other review. This is a counterexample to removing all loop restrictions at surplus three, not a sharp classification by the *number* of loops.

**Geometry and group.** Work in complex physical coordinates. The moduli are exact: the product of the conjugate numerators of u and v is 36, and α is a ratio of conjugates. The genuine quadratic spaces K and ωK intersect only at zero, since a nonzero common element would put ω in K, while the two quadratic fields have different square classes. The unrotated pair u,v is a rational basis as their sum and difference give 1/3 and η/3. Within K, any coincidence between the pair and its rotated pair would require α equal up to sign to 1, u/v or v/u. The absolute real parts of the latter possibilities are 1 and 17/18, different from 1417/1418. No αu or αv is ±1 either, since that would give |Re α|=1/6. This leaves five distinct unoriented axes in K including 1, the five corresponding multiplied by ω, and ω²=−1−ω in neither summand.

**Independent integer computation.** On the basis u,v, multiplication by η has columns (−17,−18), (18,17). The α numerator and denominator simplify to (−1417+9η)/1418. Thus the two rotated columns are (−785,−81)/709 and (81,−632)/709. The other block is the identical ω copy. All L belong to 3H₀. In particular the literal H in these coordinates is the direct sum of two copies of Z²+(1/709)NZ², N=[[-785,81],[-81,-632]]. In fact 709 is prime (trial division up to 26), det N=709² and N has rank one modulo 709, so H/H₀≅(Z/709)². This extra index calculation is not needed for the manuscript, but pins down the actual group. Coordinate denominators are units at both 3 and 9; N≡709I modulo 9. Thus reduction relative to the four B slots gives the true H/nH (n=3,9), not a lift from a fictional lattice. B and D are disjoint ternary bases, and precisely the three L are zero columns.

**Two distinct conclusions.** The actual identity 1+ω+ω²=0 survives in the subgroup of every global ternary character's marked zeros. A binary character with value 1 on all three would send this equality to 1=0. In particular the marked zeros are not rationally independent. Independently, assign each B coordinate 4 mod 9; the four D coordinates reduce to the same slots, and the L evaluations are 24,24,−48, all 6 mod 9. The obtained character really has order nine since 4 is a unit. Both 4/9 and 6/9 belong to the closed central third. The three half-open equal strips give a proper coloring: two phases in the same strip have circular distance strictly less than 1/3; use any coset representatives if coloring the full plane for this finite direction list. The construction gives no non-P, non-W, whole-plane unit-distance obstruction, nor a negative result about ternary characters defined on smaller subgroups.

**Independent runnable replay** (Node.js; integer numerators with common denominator 709, explicit reduction rather than inverse local endomorphisms).
```js
const md=(x,n)=>(x%n+n)%n;
const axes=[[709,0,0,0],[0,709,0,0],[0,0,709,0],[0,0,0,709],
 [-785,-81,0,0],[81,-632,0,0],[0,0,-785,-81],[0,0,81,-632],
 [2127,2127,0,0],[0,0,2127,2127],[-2127,-2127,-2127,-2127]];
const coords=n=>axes.map(a=>a.map(v=>md(v*(n===3?1:4),n))); // 709^-1
const evals=(n,z)=>coords(n).map(a=>md(a.reduce((v,q,i)=>v+q*z[i],0),n));
const arr=n=>Array.from({length:n**4},(_,u)=>Array.from({length:4},(_,i)=>Math.floor(u/n**i)%n));
let allLoops=arr(3).filter(z=>evals(3,z).slice(-3).every(t=>t===0)).length;
let central9=arr(9).filter(z=>evals(9,z).every(t=>3<=t&&t<=6)).length;
console.log(allLoops,central9,evals(9,[4,4,4,4]).join(','));
```
Output: `81 50 4,4,4,4,4,4,4,4,6,6,6`. All 81 ternary characters kill all three L; among the 9⁴ characters on the ninth grid, 50 centralize every mark. No numerical approximation or random sampling is involved.
