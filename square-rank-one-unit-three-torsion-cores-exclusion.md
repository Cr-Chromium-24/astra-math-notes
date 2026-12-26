# Exclusion of the algebraic-unit rank-one square branch with three torsion cores and two infinite outsiders

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing date). **Theorem, independently checked twice; exact complete certificate:** the specified full-square five-root residual of radial rank eight, support seven, cannot exist when its angular group has rank one modulo torsion with algebraic-unit nonroot free generator, its three core self steps have finite order and two outsider self steps infinite order, and all three actual core crosses have infinite order. This closes the exactly-two-infinite-root algebraic-unit torsion-core branch under the earlier square selector and adjacent-torsion reduction. Other mixed unit layouts and all-infinite unit square remain open; NOT a plane six-color result or a whole rank-eight result.

Dependencies: prior fixed-middle theorem `square-torsion-core-middle-order-exclusion.md` (including same-middle order obstruction), endpoint-order theorem `square-torsion-core-endpoint-order-exclusion.md` (so all three core full-self torsion orders pairwise distinct, non-prime-power), orientation-free path theorem `three-ring-orientation-free-character.md`, and earlier independently verified joint-order<=512 squareclass exclusion `torsion-core-squareclass-through512.md`. The current proof makes the entire remaining denominator panel explicit, without using qualitative compactness finiteness or a numerical cutoff.

## 1. Elementary Galois kernel constraint on torsion orders

Write core half-self roots x_i (torsion), nonzero full-self phases u_i=x_i² of exact orders N_i, L=lcm(N_1,N_2,N_3). Actual cross z_ij=η_ij t^p_ij with p_ij!=0, η root of unity. At any number-field embedding, positive conjugate radii r_i=1/|x_i−x_i^-1|>=1/2 correspond to torsion phases. The absolute real cross trace is
  |z_ij+z_ij^-1| = |r_i²+r_j²−1|/(r_i r_j).
Thus |r_i−r_j|<=1 iff |z_ij|=1. By rank-one, all three gaps simultaneously <=1 (small), or all >1 (large); at least one large embedding by Kronecker for t algebraic-unit nonroot. The earlier Minkowski argument shows the SAME site is middle radius in every large embedding.

**Lemma.** For each distinct triple i,j,k of core indices, let g=gcd(N_k,lcm(N_i,N_j)). Then necessarily
  N_k=g, or N_k=2g with g odd.
In particular every maximal odd prime-power exponent among the three N_i occurs on at least two orders. Every maximal 2-exponent >=2 likewise occurs on at least two orders; the sole possible unique maximal prime exponent is 2^1, one even order and two odd orders.

Proof. Rebase at one large embedding. Suppose a primitive multiplier fixes the first two full-self torsion phases (indeed fixing their positive radii suffices). Every such cyclotomic embedding extends to the ambient field. Their absolute cross trace is then fixed, and since large-gap, >2. The maximum of |z_ij| and |z_ij|^-1 is uniquely determined by this absolute trace via reciprocal quadratic roots; since p_ij!=0, this fixes max(|t|,|t|^-1) across the two embeddings. Hence all three cross absolute traces are fixed. The new third radius R has large gaps to each of the two fixed radii r_i,r_j, so
  R²−2r_i cosh(ℓ_ik) R+r_i²−1=0,
  R²−2r_j cosh(ℓ_jk) R+r_j²−1=0,
where ℓ_ab=|p_ab| log max(|t|,|t|^-1) is unchanged. Subtraction is linear in R, with nonzero constant r_i²−r_j² because radii distinct. Its coefficient cannot vanish since a solution exists. Thus R uniquely fixed, so the primitive multiplier sends third full-self phase to itself or its negative.

Among primitive multipliers fixing first two full-self phases (congruent 1 mod lcm(N_i,N_j)), the available residue classes modulo N_k are exactly all units congruent1 mod g, by CRT and extension to L. Consequently φ(N_k)/φ(g)<=2. If g>2, residue −1 incompatible with 1 mod g, so kernel has size1. Primewise φ ratio1 forces N_k=g or2g with g odd. If g<=2, φ(N_k)<=2 ⇒ N_k∈{1,2,3,4,6}. Identity order1 is absent; prime powers excluded by previous theorem. All orders divisible3 are also impossible: if torsion self T has order divisible3, choose the two infinite outsider self steps U,V and orient allowable path centered at T. Pick U with v3 of its nonzero free coefficient at least that of V. In subgroup K=<T,U>, both T,U not in 3K; V not in 3K by its free coefficient. The prior orientation-free character theorem 3colors this selected path, contradicting residual. This establishes N_k not any of the small exceptional orders. The prime exponent conclusion follows immediately from N_k/g in {1,2} with sole nontrivial ratio when g odd.

## 2. Conditional counts at distinguished middle

Let n denote order of distinguished middle, N_1,N_2 endpoint orders, joint L=nB. Some large embedding means middle radius >1.5, so n>=10 (sin(π/9)>1/3). All orders not divisible3 and non-prime-power as above. Normalize middle phase to 1/n by primitive multiplier; its radius M_n=1/(2 sin(π/n)). Consider primitive multipliers fixing this phase, k≡1 mod n.

Let g_i=gcd(N_i,n) and B_i=N_i/g_i. The prime exponent lemma says: if any prime's exponent in L exceeds that in n, BOTH endpoints have full maximal exponent, except possible unique prime2 exponent1 when n odd and only one endpoint even. Thus normally B_1=B_2=B; in that exception one B_i=B and the other B/2 (B even with v2(B)=1). For primes dividing B that already divide n, the ratio φ(N_i)/φ(g_i) contributes the entire prime-power factor of B; for new primes, φ of that prime-power. The potential missing factor2 is φ(2)=1, irrelevant. Therefore both conditional residue orbits have the SAME size
  A=φ(L)/φ(n)=B0 φ(C),
where C is the product of all full prime-power factors of B at primes not dividing n, B0=B/C. In the exception one endpoint orbit omits prime2, but cardinality unchanged. Also A>=φ(B).

Each endpoint phase orbit under these multipliers is uniform over units in its denominator N_i congruent to initial numerator modulo g_i. Represent phases by AP numerator c_i+g_i j, j mod B_i. For an interval of centered or ordinary phase length ℓ<=1, parameter interval has length ℓ B_i. Möbius inclusion-exclusion over new primes gives count differing from ℓ A by at most E_i=2^ω(C_i) (each divisor's interval progression count differs by <=1); here C_i=C except possibly C/2 in exceptional missing2. Thus E_i<=E=2^ω(C). In particular normalized error <=E/A <=sqrt(30/B), because A=B0 φ(C) and φ(C)/2^ω(C)>=sqrt(C/30), as proved by elementary factorwise bound. (Using sqrt(60/B) is a conservative common bound also from individual B_i>=B/2; below we intentionally allow this looser bound.)

As before, low endpoint (radius<M_n−1) forces other high (radius>M_n+1) in same primitive lift by synchronization and fixed middle. For n>=13, phases in [1/6,5/6] certainly low (radius<=1<M_n−1); for n=10..12, phase in [1/3,2/3] certainly low (radius<=1/sqrt3<3/5<M_n−1). High phase must have centered magnitude <1/16 (M_n+1>= M_10+1>13/5, sin(π/16)>5/26). Therefore
  13/24 <= 2 E/A  for n>=13;
   5/24 <= 2 E/A  for n=10..12.                       (1)
These are sharper exact constraints than using a square-root error bound. Even with looser sqrt(60/B), they imply respectively B<=817, B<=5529 by squaring and integer floor.

For n>=13, at every primitive lift at least one endpoint radius>=M_n−1 (both in small case, high endpoint in large). Since M_n−M_(n/2)>1, this needs centered phase <2/n. Among available AP residues for each endpoint, at most floor(4B_i/n)+1 <=floor(4B/n)+1 lie in that arc. Uniform distribution and union covering every lift yields
  A <= 2(floor(4B/n)+1).                                 (2)
If n>4B, A<=2.

## 3. Moderate panels: every joint order <=190

Treat n=10,11,12 or n>=13 with (n<=4B or n<=24). The first set B<=5529 yields L<=66348. The second n<=3268, B<=817, A>=φ(B) and (2). Exact integer census over n=13..3268,B=1..817 subject to n<=4B or n<=24 and φ(B)<=2(floor(4B/n)+1) yields 3897 coarse panels, max nB=24960. Thus a sieve array to 66348 suffices, proved before using it (no truncation).

Companion `verify-torsion-core-general-moderate-orders.js` uses exact totient sieve and prime-power marks. Enumerate these pairs, exclude n divisible3 and n prime power, B divisible3 (joint L would contain forbidden factor3), test exact A=φ(L)/φ(n), E=2^(number distinct primes dividing B but not n), then (1) and (2) for applicable n. Result: exactly 18 conservative (n,B) panels, maximum joint order L=190. This is even before requiring actual endpoint order divisors or endpoint radii. All covered by earlier exact torsion-core N<=512 squareclass theorem, which has precisely current hypotheses. No additional Galois geometry needed for these moderate panels.

## 4. Large panels: A=1 is impossible

Remaining n>=25 and n>4B. By (2), A<=2. As before, primewise φ ratio factors give B∈{1,2,3,4,6}; if A=1 then B=1 or B=2 with n odd.

All torsion core orders distinct by prior two no-repeat theorems. If B=1, L=n, both endpoint orders are proper divisors of n and hence <=n/2. Both endpoint radii then <=M_(n/2)<M_n−1 in the normalized middle embedding, impossible (low forces other high). If B=2, n odd and L=2n, neither endpoint order equals n. If neither equals L, both divide L with quotient>=3, so <=2n/3 and both radii <=M_(2n/3)<M_n−1 (prior derivative bound n>=24). Contradiction. Thus precisely one has order L (orders distinct), the other <=L/3 and low. The order-L endpoint must be high, so its centered numerator modulo L has magnitude <L/n=2 and equals 1. Normalize its sign to phase 1/L.

Primitive k=n+2 modulo L=2n (n odd) gives middle phase2/n, radius M_(n/2)>=147/88, and order-L endpoint phase1/2+1/n with radius <25/49, low by >1. The other endpoint must be high and therefore its centered numerator modulo L has magnitude <L/(n/2)=4. Its order <=L/3 means this numerator has gcd with L >=3 (unchanged under primitive multiplier). The only possibility is magnitude3 and gcd3, requiring 3|L, hence 3|n, already excluded. Thus A=1 impossible.

## 5. Large panels: complete generic A=2 affine menu

Now A=2 and B∈{2,3,4,6}. There are exactly two primitive multipliers mod L fixing middle phase 1/n, kernel of reduction U_L→U_n of size A. In each endpoint's conditional phase orbit, size also A=2, at most one residue with centered phase <2/n (because n>4B). Since every lift has at least one such endpoint, the two small-phase events each occupy exactly one lift and are disjoint. The other endpoint in each lift has radius <=M_(n/2)<M_n−1, hence the small-phase endpoint is genuinely high, with centered joint phase numerator magnitude <L/n=B.

Choose base lift with high endpoint1 and independently choose phase signs so that its numerator α satisfies 1<=α<B. The other lift is nonidentity kernel multiplier K=1+s n mod L for some 1<=s<B, involution because kernel order2. Choose sign so endpoint2 has high numerator β at this other lift, 1<=β<B. Then in base lift its numerator c≡K β ≡β+s n β mod L (since K^-1=K), so c=β+j n mod L for j≡sβ modB. For arbitrary primitive k mod L, writing τ=k/L and restricting k≡1 mod B, the three phases modulo one are the affine forms
  middle B τ; endpoint1 α τ; endpoint2 β τ + j/B.       (3)
Finite pattern over-menu B∈{2,3,4,6}, 1<=α,β<B, 0<=j<B, omitting α=β,j=0 (literally equal endpoint phase). Other conditions e.g. K order2, particular end orders, prime-power exclusions need not be used: over-cover safe. Actual k mod L primitive ensures all phase orders nonzero and distinct by setup.

Companion `verify-torsion-core-general-large-affine.js` adapts the exact affine-interval checker already developed for repeated endpoints. Every one of 189 patterns (11 literally equal-endpoint patterns omitted) has a certified interval of τ (minimum width 71/4096). Centered phase extrema for affine rational forms over each grid cell computed exactly including integer/half-turn crossings; radius bounds from BigInt Machin π/sine Taylor monotonic grid; certify endpoint gap strictly (1,2), or a gap >1 and another <1, or gap >1 and middle strictly extreme. Thus every actual τ in merged interval contradicts synchronization/fixed-middle. Use same elementary progression primitive count from endpoint theorem §5, D=B, guaranteeing hit once L>=T_D(Δ); exact arithmetic threshold for all patterns <=9625. For clarity, if q_i are ascending primes not dividing D, choose first r0 with Δ ∏_{i<=r0}(q_i−1)>D·2^r0. Then any r>=r0 primes outside D automatically give positive count; for r<r0 guarantee once L>=floor(D·2^(r0−1)·∏q_i/(Δ ∏(q_i−1)))+1, products i<r0. This follows direct Möbius error bound 2^r, no unknown asymptotic.

Finite check for each pattern enumerates every n>=25 and n>4B with L=nB<T_D(Δ), exact A=φ(L)/φ(n)=2, and distinct nonzero numerators B,α,c=β+j n up to sign. This is an over-cover without requiring actual order relationships. If L<=512 prior theorem excludes actual configurations; otherwise seek primitive k congruent1 mod B in the certified open interval by exact gcd. If none, would exhaust all primitive k with direct BigInt geometric contradiction (no unknown-as-proof). Author replay: 18,412 finite valid instances, 5,843 L<=512 prior, 12,569 explicit primitive interval hits, zero fallback or leftovers. All complete. Witness and exact counters preserved `torsion-core-general-large-affine-result.json`.

## 6. Conclusion and scope

Every possibility for n and A now unavailable. Hence no full-square rank-one algebraic-unit configuration with three torsion core full-self phases (pairwise distinct radii), two infinite outsider self phases, and all three core actual crosses non-torsion. Together with earlier reduction identifying this as the exactly-two-infinite-root branch, this excludes that branch. Prior no-repeat theorems and N<=512 sieve are essential dependencies, all actual finite arithmetic is explicitly checkable. No claim that other unit branches (three infinite selfs with torsion-outsiders missing edge, adjacent pair, single torsion, all-infinite) follow, nor that all rank-eight unit graphs or whole plane six-colorability solved. Independent double review completed.
