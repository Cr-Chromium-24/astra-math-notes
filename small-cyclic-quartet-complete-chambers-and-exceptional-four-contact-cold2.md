# Independent Cold2 review: the small cyclic quartet and the exceptional order-four contact

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

**Verdict: PASS, within the manuscript’s stated rank-one quartet setup.** Source: `small-cyclic-quartet-complete-chambers-and-exceptional-four-contact.md`. Reviewed directly, without consulting Cold1. This is an exact finite classification of an affine mechanism, an exact within-type criterion, and several necessary or sufficient restrictions. It is not a disproof of P, an exclusion of every minimum non-W quartet, or a statement of six-colorability of the plane.

## 1. Coordinates, generation, and finite reduction

An extension of a fixed old circle character to the generated larger group exists by divisibility of the circle. Its alternatives form a translate of Hom(K,T); for K=Z⊕C_n this contributes one common continuous parameter with speeds h_i and one torsion parameter k modulo n. Subtracting h_i times the first torsion residue normalizes the first mark without changing that character family. With the first free coordinate equal to one, subtracting h_i times the first generator from each other generator gives the entire torsion-generating test; the resulting residues together with n must have gcd one. Permuting equal speeds, shearing the splitting, and multiplying by torsion units preserve the arbitrary-offset property. They do not identify or permute actual old phases for purposes that would need such a symmetry.

Use axis baseline starts u_i on circles of circumference 1/h_i, fix u_1=0 by shifting free time. At torsion index k, every endpoint is u_i plus multiples of 1/B with B=max(h_i)lcm(3,n): this accounts for its period, its displacement by k, and its length 1/(3h_i). The three floor indices and strict ordering of the three nonzero fractional parts of Bu_i therefore determine the order of all endpoints, including fixed ties within one axis; coordinates from different axes have no generic ties. One representative uses fractional parts 1/4, 2/4, 3/4 in each order. The torus success set is compact, since it is the projection of finitely many closed constraints with a compact time circle. Its complement is open, so no failure can hide solely on walls. On each grid representative, any nonempty intersection of three of the proper periodic closed arc unions contains a component endpoint, and all such endpoints are grid times. Thus both the author’s start-event algorithm and my grid-time occupancy algorithm are exact, including isolated contacts.

I ran the complete unaltered §6 body with only its print sink redirected. I separately generated ALL four-digit arrays (not only those with leading zero), took their true generator test, constructed each orbit by closure under one shear and unit scalings, and obtained independent success tests by bitsets of ALL time ticks, not by testing candidate left endpoints. The table below gives (number of generating types; bad types). Both algorithms returned the same complete table.

| n | 1111 | 1122 |
|---|---|---|
| 1 | 1; 0000 | 1; 0000 |
| 2 | 2; 0001, 0011 | 5; 0001, 0011, 0111 |
| 3 | 3; 0011 | 7; 0011 |
| 4 | 5; 0011, 0013 | 15; 0011 |
| 5 | 5; 0011 | 13; 0011 |
| 6 | 10; 0011 | outside this small table |
| 7 | 7; 0011 | outside this small table |

Across 74 types my early-exit implementation examined 1,299,107 generic representatives; every favorable type was tested on all its cells, each bad type needed only one open-cell failure. The reduction plus exact finite enumeration proves the stated small table, not just a sampled lower bound. The complementary larger-order reduction is an explicitly imported theorem, not established by these finite replays.

## 2. Continuous criterion in the 0013 type

Write the three phases for a,c,d as x,y,z with free translation suppressed. I=2a−c−d and J=2(c−d) lie in M. Going from k to k+1 changes D=y−z by 1/2, giving exactly both roots of 2D=α(J); the minimum absolute lift is ||α(J)||/2≤1/4. Choose any fixed admissible root with |D|≤1/3 and compatible singleton lifts, whose midpoint m is well-defined modulo one. Going from k to k+2 leaves D unchanged and sends m to m+1/2, without changing x. Hence the minimum of dist(x,m) for this root is ||α(I)||/2, independently available for each root. An arc of length 1/3 contains the singleton segment and x just when |D|≤1/3 and dist(x,m)≤1/3−|D|/2: in real lifts, the union of possible such arcs around the short segment is its midpoint interval of precisely that half-width. Consequently placement is equivalent to 2||α(I)||+||α(J)||≤4/3. Equality works. Independent choices here come from a parity of k followed by k versus k+2, not a product of fictitious character groups. For a,b plus a singleton the pair must have separation ≤1/3; if so translate it into C and use the singleton’s entire quarter-grid, which necessarily meets the closed interval of length 1/3. The same calculation applies with b in place of a.

As a **supplementary** check, with x fixed to zero and y,z independently at the 48 ticks, direct placement via all four k and all 48 shifts matched the formula for all 2,304 triples (2,268 successes, including all 64 equalities). The repeated-pair test also matched on every one of 2,304 inputs. This finite check does not prove the continuous formula; the preceding all-real argument does. The supplied bad starts (0,23,5,18)/48 give 23/48 for the repeated separation and each I norm, 22/48 for the J norm: 68/48>4/3.

## 3. From universal phase failure to actual group restrictions

If failure persists over every eligible α on A, then ||α(a−b)|| and ||α(J)|| exceed 1/3 and both ||α(I)|| exceed 5/12 (use ||I||,||J||≤1/2). Each of those four characters stays strictly inside the open central third. With C_A the genuine rational noncoloops and M_0 their integer span, the coloop vectors give independent free integer summands of M: a nonzero coefficient in an integer relation would contradict being a rational coloop. Hold the other old phases fixed and vary one coloop on its closed central third. A nonzero integer coefficient sweeps either a closed arc of length ≥1/3 or the whole circle; it cannot lie strictly inside the open central third. All four quantities are therefore represented by elements of M_0, not merely in its rational span. The identities 2I_a∓J=4(a−c),4(a−d), the analogous b identities, 2J=4(c−d), and a−b∈M_0 give 4(e_i−e_j)∈M_0 for every pair.

For X containing C_A with r(X)<r(F)=R−1 under the manuscript’s extremal hypotheses, the four outsiders contribute at most one to rational rank by those differences, and at most one to rank in the **ambient** G/3G because 4 is a unit modulo 3. Their primitive unit height in the true quotient gives a homomorphism G→Z killing F and taking the outsiders to one (up to the common sign); its reduction supplies the mod-three lower bound independently of any putative intrinsic rank of X. Both increases are exactly one. Thus m3 increases by 4−1−1=2. Since enlarged X still has rank <R, the imported proper-nonspanning ceiling three implies m3(X)≤1. This is vacuous if no such X exists.

For binary absorption N=〈B〉 must span the old flat as specified, and differences have height zero. Any relation on N,i,j has outer coefficients t,−t; admissible t form exactly s_ij Z. Assigning both outer marks value one extends β precisely when β(s_ij(i−j))=0. For two complementary marks of different torsion classes the difference character gives an evenly spaced family of at least two roots; its nearest-to-zero root has norm ≤1/4≤1/3, sufficient for a common free translation to C. In 0013 exactly five tested B-pairs leave such distinct complementary classes (only cd leaves aa-type classes). Failure of P forces all five genuine β tests to fail; merely failing the displayed affine mechanism for fixed A does not. If, as a **sufficient extra hypothesis here**, β extends over N and all relevant height-zero differences, failures imply s_ij odd and β_ext(i−j)=1 at all five edges. In particular the triangle ab,bc,ac contradicts additivity. Odd index of the finite enlargement guarantees extension by multiplying by its odd exponent and applying β. Without extension one cannot combine edge parities in a common group. In using the one-remaining-mark partition argument the outsider must truly be outside the old rational flat, as assumed in the rank-one quartet application.

There is no inference to an arbitrary non-P witness or to the whole plane. I found no blocking error.

## Appendix: independent exact small-table kernel (plain JavaScript)

```js
function independentCyclic(h,n){
  const maxH=Math.max(...h),div=h.map(q=>q===2?2:1),g=maxH*12*n/([3,6].includes(n)?3:1),B=g/4;
  const periods=h.map(q=>g/q), units=[];const gcd=(a,b)=>{while(b){const c=a%b;a=b;b=c}return a}; for(let u=1;u<=n;u++)if(gcd(u,n)===1)units.push(u);
  function word(a){const sorted=[];for(let H=1;H<=2;H++) sorted.push(...a.filter((_,j)=>h[j]===H).sort((a,b)=>a-b));return sorted.join('')}
  const reps=new Map();
  for(let e=0;e<n**4;e++){
    const t=Array.from({length:4},(_,i)=>Math.floor(e/n**i)%n);
    const rem=t.map((v,i)=>(n*3+v-h[i]*t[0])%n);if(rem.reduce(gcd,n)!==1)continue;
    const initial=word(t);if(reps.has(initial))continue;
    let orbit=new Set([initial]);let q=[initial];
    for(let p=0;p<q.length;p++){let v=q[p].split('').map(Number);for(const w of [word(v.map((z,j)=>(z+h[j])%n)),...units.map(u=>word(v.map(z=>z*u%n)))])if(!orbit.has(w)){orbit.add(w);q.push(w)}}
    let canon=[...orbit].sort()[0];for(const w of orbit)reps.set(w,canon);
  }
  const labels=[...new Set(reps.values())].sort(),bad=[];
  const masks=periods.map(per=>Array.from({length:per},(_,r)=>{let mask=0n;for(let z=0;z<g;z++)if((g+z-r)%per<=per/3)mask|=1n<<BigInt(z);return mask;}));
  let cells=0;
  for(const key of labels){
    const t=key.split('').map(Number);
    let witness=null;
    search:for(let u=0;u<periods[1];u++)for(let v=0;v<periods[2];v++)for(let w=0;w<periods[3];w++){
      if(((1<<(u%4))|(1<<(v%4))|(1<<(w%4)))!==14)continue;
      cells++;
      const vec=[0,u,v,w];let ok=false;
      for(let k=0;k<n;k++){const [a,b,c,d]=vec.map((x,j)=>masks[j][(x+k*periods[j]/n*t[j])%periods[j]]);
      if(((a&b&(c|d))|((a|b)&c&d))!==0n){ok=true;break}}
      if(!ok){witness=vec;break search;}
    }
    if(witness)bad.push(key);
  }
  return [h.join(''),n,labels.length,bad,cells];
}
for (const h of [[1,1,1,1],[1,1,2,2]])
  for (let n=1;n<=(h[2]===1?7:5);n++) console.log(independentCyclic(h,n));
```

The finite range is the one in the table; the lcm shortcut in this kernel uses that range. The last returned field counts tested open-cell representatives before early exit.

