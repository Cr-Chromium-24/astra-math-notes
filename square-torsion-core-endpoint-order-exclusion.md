# No repeated torsion full-self order among the three torsion cores of a rank-one unit square

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 Beijing local date. This extends the fixed-middle theorem `square-torsion-core-middle-order-exclusion.md` to eliminate repeated orders at the two endpoints. All three torsion core full-self orders must therefore be pairwise distinct, non-prime-power, in the specified exactly-two-infinite-root rank-one square branch. This is NOT a full exclusion of the torsion-core branch or any whole rank-eight/plane result. It uses the earlier double-audited torsion-core N<=512 exclusion for a finite set of small leftovers.

## 1. Geometric and arithmetic setting

Use the previous fixed-middle theorem's hypotheses and consequence: three torsion core roots with distinct radii, all three actual core crosses non-torsion, algebraic-unit nonroot free generator rank one. Every primitive Galois embedding gives either all three gaps <=1 (small) or all three gaps >1 (large); some large embedding exists. In all large embeddings the same distinguished site is the middle radius, since the largest absolute free cross exponent is unique and exceeds sum of others by the Minkowski argument. Denote middle order n and suppose both endpoints have equal order N, necessarily n!=N by previous theorem. The endpoint pair cannot have a conjugate gap in (1,2]: in a small embedding gap<=1, and in a large embedding both adjacent gaps >1 sum to endpoint gap >2. If N<=12, both endpoint radii <2 and >=1/2 in every embedding, making a large embedding impossible. Thus N>=13.

Normalize one endpoint phase to 1/N via primitive multiplier. Its radius M_N=1/(2 sin(π/N)), the other endpoint radius <=M_(N/2), since distinct and same order. As previously proved M_N−M_(N/2)>1 when N>=13. Every primitive lift fixing the normalized endpoint gives a large embedding, where middle radius > lower endpoint radius+1>=1.5. Therefore middle n>=10: for n<=9, sin(π/n)>=sin(π/9)>1/3 using π>3.14 and sin x>=x−x³/6. The normalized middle lies in centered phase interval |θ|<1/6, all its conditional primitive images have cos(2πθ)>1/2. Apply the conditional primitive-multiplier concentration lemma (previous fixed-middle manuscript §2) with group of lifts modulo N: putting g=gcd(n,N), its conclusion is
  n=a g, a=1 or 2, and if a=2 then g odd.
Write N=B g, gcd(a,B)=1 and a!=B. This restricts n's relation to the equal endpoint denominator, no assumed upper bound on either.

## 2. Uniform bound on B by conditional low/high count

Instead normalize middle phase 1/n. The primitive multipliers fixing it give the residue orbit of each endpoint uniformly on units modulo N congruent to its numerator c_i modulo g, of size A=φ(N)/φ(g). Write B=B0 C, where C comprises the complete prime-power factors of B at primes not dividing g and B0 the remaining factors. Then A=B0 φ(C). Each conditional residue is c_i+g j modulo N, with j mod B; primitivity forbids exactly one residue class modulo each prime dividing C. For an interval of full-circle phase length ℓ<=1 (a wrapped centered interval can be represented by one real interval of integer residues), parameter j has interval length ℓ B. Möbius inclusion-exclusion gives count differing from ℓ A by at most 2^ω(C): each divisor's progression count differs from its length by at most 1, for open or closed intervals. Thus normalized conditional probability differs from ℓ by at most
  2^ω(C)/(B0 φ(C)) <= sqrt(30/B),
using φ(C)/2^ω(C)>=sqrt(C/30), the already established elementary factorwise inequality.

At normalized middle M_n, an endpoint below M_n−1 (low) forces the other endpoint above M_n+1 (high), by synchronization and fixed middle. This gives P(low endpoint1)<=P(high endpoint2) for the same primitive multiplier distribution. If n>=13, M_n>2, so phase in [1/6,5/6] gives radius<=1<M_n−1. For 10<=n<=12, phase in [1/3,2/3] gives radius<=1/sqrt3<3/5<M_n−1 (M_10=(1+sqrt5)/2>8/5). In either case a high endpoint has radius >M_n+1>=M_10+1>13/5, implying centered phase magnitude <1/16: sin(π/16) > 5/26 by the elementary bounds sin x>=x−x³/6, 3.14<π<22/7, and R(1/16)<13/5. Consequently for n>=13,
  2/3−1/8 <= 2 sqrt(30/B),  hence B<=floor(69120/169)=408;
and for n=10,11,12 similarly
  1/3−1/8 <= 2 sqrt(30/B),  hence B<=2764.

If n>=13, at least one endpoint radius >=M_n−1 in every primitive lift (both in small case, high endpoint in large case). Since M_n−M_(n/2)>1, this endpoint's centered phase is strictly less than 2/n. Among residues in its conditional progression mod N, at most floor(4B/n)+1 lie in this interval. Uniform probabilities and union bound give
  A <= 2(floor(4B/n)+1).                         (1)
If n>4B this implies A<=2. Otherwise n<=1632.

## 3. Moderate orders: complete finite pair grid and residual replay

Moderate panels comprise n=10..12 with B<=2764, or n>=13 with (n<=4B or n<=24), B<=408 and (1). In latter set n<=1632, A>=φ(B) (same prime-factor formula). The integer census over B=1..408,n=13..1632 with n<=4B or n<=24 and φ(B)<=2(floor(4B/n)+1) has 2086 panels and max nB=12870. Hence N<=33168 across both cases, no implicit truncation. Enumerate a=1,2 with n=a g,gcd(a,B)=1, a!=B, g odd if a=2, exact A test when n>=13. This gives 8928 possible endpoint denominators N, with a finite list of possible middle n per denominator.

For each N and every centered primitive c in [2,N/2], test normalized endpoints 1/N and c/N for a primitive multiplier k with gap strictly in (1,2). The first checker `verify-repeated-endpoint-moderate-order-pair-grid.js` computes an exact shared grid on centered phase [0,1/2] of denominator 4096. At each grid phase the radius is enclosed using BigInt Machin π and alternating sine Taylor, outward-rounded to scale 10^6. If a torsion phase falls inside a grid cell, radius is between the radius bounds at its endpoints by monotonicity. Zero-containing cell receives infinite upper bound and is not certified by pair grid. All tested bounds are exact scaled integers. A gap is certified only when its lower endpoint exceeds 10^6 and upper endpoint is below 2·10^6. Candidate order of k values near moderate phases merely speeds the exact scan; all remaining primitive k up to sign exhausted if prior candidates fail. Same-order phases ±1 excluded as equal radii by design. No floating negative inference.

Full author replay: 8928 denominators, max33168, 26,457,051 endpoint pairs, 431,175,374 integer interval checks, 317 exhaustive fallback calls, 93 unexcluded pair menus, all N<=132. The exact census with candidate middle lists is recorded in script EXPECTED and companion result `repeated-endpoint-moderate-pair-grid-result.json`. The grid is deliberately only sufficient; those 93 are NOT assumed possible.

Second exact checker `verify-repeated-endpoint-moderate-residual.js` takes those 93 lists and enumerates every primitive middle numerator d for each listed n, discarding any equal positive radius by rational phase equality. Exhaust all primitive multipliers modulo lcm(n,N) and test a strict mixed-gap or wrong-middle large-gap contradiction using direct BigInt certified radius intervals. 654 distinct candidate triples, 1023 exact geometry tests, 233 trig cache entries; precisely eleven leftovers, all joint denominator <=60:
  (N,c,n,d) = (20,9,10,1), (24,11,12,1), (28,13,14,1),
  (30,11,10,1), (36,17,18,1), (42,11,21,1), (42,13,14,1),
  (42,19,21,2), (48,17,16,1), (60,19,20,1), (60,29,15,1).
These eleven are excluded by the separately proved `torsion-core-squareclass-through512.md` (exact rank-one common-squareclass and local-unit sieve for joint torsion denominator<=512). That theorem has exactly the current setup (three distinct torsion core radii, all three crosses non-torsion, two infinite outsiders, algebraic-unit generator). We do not claim geometry alone excluded these eleven.

## 4. Large orders: finite affine phase patterns

Remaining n>=25 and n>4B. Equation (1) gives A<=2. Primewise factors in φ(N)/φ(g): existing prime p contributes extra p-power, new primes contribute φ(p^e); hence A<=2 implies B in {1,2,3,4,6}. If A=1 then B=1 or B=2 with g odd. B=1 would give N=g and n=2g=2N (since n!=N), impossible by previous fixed-middle theorem's n>=24 ⇒ max order>=n+7. Thus A=1 case B=2 and n=g odd, N=2n.

### A=2
Fix middle phase 1/n. Available endpoint residues under primitive lifts form exactly two distinct residues modulo N, congruent to initial numerator mod g. Each endpoint has at most one centered residue with phase <2/n (because n>4B). The union requirement in (1) thus forces each endpoint to have exactly one such small-phase residue, attained at opposite lifts; at each lift, other endpoint radius <=M_(n/2)<M_n−1. Therefore that lift is large, and the small-phase endpoint is actually high (radius >M_n+1), so its centered numerator absolute value is strictly below N/n = B/a.

Normalize a lift so first endpoint high, and independently choose sign representatives. Let its numerator u, and high numerator v of other endpoint at other lift: 1<=a u,a v<B. The nontrivial kernel multiplier K fixing middle in U_N is 1+s g for some 1<=s<B, order2 in that kernel. Hence the other endpoint's numerator in initial lift is c=K v modulo N (up to sign, harmless). For arbitrary primitive multiplier k modulo L=lcm(n,N)=aBg and τ=k/L, restricting k≡1 mod B, phases modulo1 can be represented as
  middle B τ; endpoint E1 a u τ; endpoint E2 a v τ + s v/B.           (2)
Finite patterns B in {2,3,4,6}, a in {1,2}, gcd(a,B)=1, a!=B, 1<=s<B, 1<=a u,a v<B. All are allowed in over-menu even if actual gcd or kernel restrictions fail. If u=v and B|s v, endpoints equal everywhere (c=u), impossible, omitted. No other assumption on torsion coefficients.

### A=1, B=2
n odd, N=2n. At middle phase 1/n, endpoints have odd centered numerators (order N even); magnitude1 means radius M_(2n)>M_n+1, magnitude>=3 gives radius <=M_(2n/3)<M_n−1. These strict comparisons follow prior M_s derivative lower bound for n>=24 and s>=2n/3: M_s'>133/880. Large status requires one high and other low, and distinct radii mean high unique. Set high endpoint phase 1/(2n) (sign harmless), other numerator c coprime to 2n. At primitive k=n+2 (n odd), middle radius M_(n/2)>=147/88>1.67, former high radius 1/(2 cos(π/n))<25/49, so latter is low by >1; other must high. Its centered numerator c(n+2) modulo 2n then has magnitude <4 (radius >M_(n/2)), odd, hence ±v for v=1 or3. Because c odd,
  c(n+2)≡n+2c mod2n, so c=(n±v)/2+j n modulo2n, j=0 or1.
For k≡1 mod4 and τ=k/(2n), the affine phases become
  middle 2τ; endpoint E1 τ; endpoint E2 1/4+j/2± v τ/2.             (3)
Exactly eight choices over-cover possible signs/lifts.

## 5. Exact mixed interval and primitive arithmetic completion

Third checker `verify-repeated-endpoint-large-affine.js` treats all 166 patterns of (2),(3), omitting five identically equal-endpoint patterns as explained. Set D=B for (2) and D=4 for (3). For each τ cell of denominator4096, compute exact rational minimum/maximum centered phase of each affine form, including extrema 0 and1/2 when integer/half-integer crossings occur. Use the shared 4096-grid radius bounds from exact BigInt trig, lower at grid ceiling of maximum phase, upper at floor of minimum (infinite if zero). A cell is certified if endpoint gap strictly (1,2), or a gap >1 and either another gap <1 or middle strictly extreme among all possible radii in the interval. All actual primitive phases nonzero. Merge consecutive certified cells and choose longest interval (l/4096,h/4096); every actual τ inside has contradiction regardless which interval witness. All patterns have intervals, minimum width 71/4096.

To guarantee a primitive multiplier k≡1 mod D in such an open interval for sufficiently large joint L (D need NOT divide L), let Δ=(h−l)/4096, and r be number of distinct primes dividing L but not D. On parameter progression k=1+D j, all primes dividing D avoided, each remaining prime forbids one residue class of j. Möbius inclusion-exclusion yields number at least
  (Δ L/D) ∏_{p|L,p∤D}(1−1/p) − 2^r.
Let q_j be ascending primes not dividing D. Choose first r0 with
  Δ ∏_{j<=r0}(q_j−1) > D 2^r0.
Such r0 exists, and inequality persists for larger r (q−1>=2 thereafter). For r>=r0, L>=∏ actual primes so count positive by minimal products. For r<r0, put P=∏_{j<r0}q_j and A0=∏_{j<r0}(q_j−1). Count is strictly positive for
  L >= T_D(Δ) = floor(D·2^(r0−1)·P/(Δ A0))+1
because this dominates all smaller r bounds. Checker calculates these by exact integer arithmetic. All T_D<=9625.

Hence only finite L below corresponding thresholds need explicit checks. For patterns (2), enumerate g with L=aBg<T_D, n=a g>=25 and n>4B, a=2⇒g odd, exact φ(N)=2φ(g), u,v coprime N, K=1+s g coprime N, c=K v modN not ±u; these include all actual candidates. For patterns (3) enumerate n>=25 odd with L=2n<T_D and c as displayed, primitive and distinct. If L<=512, apply prior independently audited torsion-core squareclass theorem. Otherwise test all k in open certified interval and congruent1 mod D until gcd(k,L)=1; if none would directly test all primitive k with BigInt radius intervals, never declare UNKNOWN as proof. Exact replay: 3282 finite valid pattern instances, 978 covered by L<=512 prior, 2304 primitive interval hits, zero needing fallback, none remaining. Thus all affine cases excluded for every L, without an arbitrary cutoff.

Companion results `repeated-endpoint-large-affine-result.json` records all interval/threshold witnesses and counters. Grid radii and primitive checks exact; finite arithmetic proved sufficient independent of computational cap. Combined with moderate panels and earlier no middle/endpoint repeat, no repeated core order is possible. The three core orders must be pairwise distinct, non-prime-power in this algebraic-unit rank-one square. Does not eliminate all distinct non-prime-power orders, exactly-three-infinite layouts, all-infinite cases, or overall plane colorability. Independent Cold review requested.
