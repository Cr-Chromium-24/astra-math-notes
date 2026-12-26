# Last squared-residue order2/4 exceptions: all sufficiently large primes excluded for two deep self inverse classes

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing local date. For a local-unit place of a rank-one full-square residual, with common deep integer α=K e and G∈Fp* and exactly two normalized inverse classes, this excludes class ratios c whose squared residue order is 2 or4 at every prime
    p > 5000^8 = 390625000000000000000000000000.
Together with preceding large-prime generic and doubling exclusions, no deep residual with exactly two inverse classes survives at ANY prime above this explicit very large bound. This is an infinite-prime-family closure, not a claim of small prime exhaustion, three-class closure, shallow/zero exclusion, or global square/plane. No exhaustive prime range scan.

## 1. Forced equality and between-free components

Use existing full-square selectors, deep p-adic rank-one notation as in previous two-class manuscripts: three cores, two outsiders, actual K5-minus-outsider-pair; nine paths (i,i+1,3),(i,i−1,4),(i,3,4) middle first. Self full steps in order-p free subgroup H of Q=Z/p^(r+1); actual local self residues trivial. A mixed path with one same-class and one other-class leaf always colors when same-class doubled shift D higher or lower, by the companion all-prime mixed path theorem (Cold PASS). Hence any used such repeated actual pair is forced equality k=K.

The two inverse classes have ratio c, squared residue order ℓ=2 or4. Thus c²=−1 for ℓ2, or c⁴=−1 for ℓ4. In the large prime range c is not signed doubling/inverse nor signed5/inverse (substitute these small rational ratios in defining polynomials and clear denominators). By the exact two-good/one-small phase theorem (Modular `plane6_two_good_one_small_and_large_prime_two_class_v1.md`), any mixed equality path colors unless its normalized same-class doubled shift relative to own full self is ±1 or ± the other self ratio. A repeated-class equality edge's fine label δ=(M_i−M_j)/p^K modp therefore satisfies
    δ²/(G²u⁴) ∈ {−3,c²−4},
where u is its own normalized half-self and c ratio to other class. These are the potential forced-bad squared fine-step magnitudes, nonzero and possibly nonsquare (then omitted). Each forced edge equality implies same coarse M modp^K, so a forced triangle has a common coarse label. Its triangle of fine differences from two inverse step-pairs would require one squared magnitude quadruple the other (p>3), i.e. c²=−8 or13/4. Incompatible with c²=−1 or c⁴=−1 at this large p (clear small rational denominators; only finitely small prime factors). Thus forced triangle impossible.

Now consider any genuine selected path with both leaves the same class C and middle the other B (two between-class edges). H has a character putting both selfs in proper thirds: signed ratio c not doubling/inverse, use Global p>64 simultaneous-pair proof (or Modular two-good/one-small theorem with dummy shift). Both doubled cross residues have order ℓ and can be oriented the SAME generator: orient each actual cross z to reduce to the same middle/leaf ratio, allowed by physical ± cross shifts. Denote p-primary doubled steps by D_P,E_P.

If one of D_P,E_P lies outside H and the other inside, first choose residue phase j/ℓ putting the inside step near-zero (at least one choice), then extend H character to the outside p-step with that fixed residue phase: coset grid size ≥p, meets closed near-zero third arc. If both outside, choose residue phase j=0; uniform extension of chosen H character yields each marginal >1/2 for near-zero (relative p-order ≥p), so joint success by union bound. Every such case colors. Hence in any failed selected two-between path with same-class leaves, **both p-primary doubled shifts lie in H**. Subsequent choices of H character are unrestricted provided selfs proper.

## 2. Algebraic independence bound for three local phase coordinates

Suppose B and C are the two distinct full-self classes in H, normalized C=1 (using inverse of its nonzero Fp coordinate), B=c. Suppose two between cross doubled p-primary shifts incident to two same-class leaves have difference Δ in H normalized relative to C, and those leaves form an actual forced-bad equality pair. This relation does not require that their pair is used as a same-class spoke in the same selected path, only that some selected mixed path forces its equality. Let leaf half-self inverse class u. Orient the two between crosses with identical residue middle/leaf. Their exact logarithm potential formulas (deep integer case)
    p_{ij} L = log(M_i)−log(M_j) mod depth 2K e
imply the following (2K≥K+1). Subtract and double, divide by full-self coordinate 2p^r u to normalize. Since leaves have k=K and δ=(M_a−M_b)/p^K modp, logarithm ratio to leading precision gives δ/u at rational depth K. Thus, up to sign,
    Δ=δ/(G u²) ∈F_p,    Δ²∈{−3,c²−4}.
This includes both possible middle orientations, since all such between crosses chosen common residue and difference sign irrelevant for near/far norms.

We need H characters making BOTH self phases strict proper-thirds and Δ either very near-zero or very near-half-turn. Prove both exist by quantitative Fourier equidistribution of the line k(1,c,Δ) in T³ using NO large finite prime enumerations.

Let K0=1000. There is no nonzero integer relation a+b c+d Δ=0 modp with |a|,|b|,|d|≤K0. For ℓ2, c²=−1 and Δ²=−h with h=3 or5. If a+b c+d Δ=0 then
    (a+bc)²+h d² = (a²−b²+h d²)+2ab c = 0 modp.
Taking conjugate norm at c²=−1, p divides
    N=(a²−b²+h d²)²+4a²b².
N is nonzero: if ab≠0 positive second term; if a=0, equality b²=h d² impossible over rationals unless b=d=0; if b=0, first term only zero when a=d=0. Also N≤(5K0)^4 by writing product over c=±i and Δ square roots ±sqrt(−h), each factor a+b c+d Δ of modulus <5K0. Thus p>N, contradiction.

For ℓ4, c is root of X⁴+1. Δ²=−3 or c²−4. Square relation yields a polynomial P(X) of degree at most2 with integer coefficients:
    (a+bX)²+3d²   or   (a+bX)²−d²(X²−4).
This polynomial is nonzero for (a,b,d) nonzero: constant a²+3d² or a²+4d² vanishes only a=d=0, then b²X² nonzero. X⁴+1 irreducible over Q, so P has no common complex root. Its resultant with X⁴+1 is a nonzero integer, product P over four primitive eighth roots. Factor each P over the two complex square roots of Δ²: factors a+bX±dΔ. At every such complex embedding |X|=1, |Δ|≤sqrt5<3. Therefore absolute integer resultant <(5K0)^8. Actual finite-field c,Δ give P(c)=0, so p divides resultant (integer resultant specialization, or Bezout determinant identity). Contradicts p>(5K0)^8. This proof covers any square-root choice, no unverified field disjointness assumption.

Let h:T→[0,1] be the triangular tent max(0,1−||x||/w) with halfwidth w=1/6. Its complex Fourier coefficient is w sinc²(π n w), including mean w, nonnegative and O(1/n²); normalized Fourier conventions. Sum of absolute coefficients is exactly h(0)=1 by absolute convergence. Translating tent center multiplies coefficients by phases, retaining absolute values. For any of the target center triples (1/2,1/2,0) or (1/2,1/2,1/2), average the product of three corresponding translated tents along coordinates (k/p,kc/p,kΔ/p), k∈Fp. Expanding absolutely convergent Fourier series, only integer frequencies satisfying a+b c+d Δ=0 modp contribute. With all |frequency|≤K0 the only relation is zero, so low contribution is constant w³=1/216. For a single coordinate the sum of absolute coefficients outside |n|≤K0 is at most
    2/(π² w) ∑_{n>K0} 1/n² ≤ 12/(π² K0) < 4/(3K0).
Union bound on high-frequency triples, using absolute total1 for other two coordinates, gives absolute high contribution <4/K0=0.004<1/216. Hence average positive. There exists a k where the desired product strictly positive. Both self phases then lie in I°=(1/3,2/3); for first target norm Δ<1/6, and for second norm Δ>1/3. No numerical approximation or population of the huge prime range. This proves BOTH character-existence claims at every p above threshold.

## 3. Residue allowed masks and linked-leaf paths

For a fixed H character making both self classes proper, and an oriented doubled step with p-primary phase x, residue shifts j/ℓ, define allowed mask S(x)={j∈Z/ℓ: ||x+j/ℓ||≤1/3}. Its cardinality at least ℓ/2. Since both between crosses oriented to common residue generator, a path colors if their masks intersect. Failure requires both masks size exactly ℓ/2, complementary.

For ℓ2, singleton {0} occurs precisely ||x||<1/6, singleton {1} precisely ||x||>1/3, by antipodal norm relation. Complementary masks imply circular norm of phase difference >1/6 (reverse triangle inequality). Equal singleton masks imply circular norm difference <1/3 (each lies in an open arc of length1/3). For ℓ4, exactly-two masks occur in four open intervals length1/12, namely (1/12,1/6)→{0,3}, (1/3,5/12)→{2,3}, (7/12,2/3)→{1,2}, (5/6,11/12)→{0,1}. These follow direct four-grid evaluation; endpoints have >=3 good choices. Complement masks corresponding intervals are offset by1/2, hence difference norm>5/12. Equal masks imply difference norm<1/12. Exact finite midpoint/mask sanity checker included, continuous intervals follow by the arc boundaries j/4±1/3.

If a selected two-between path has leaves in same inverse class C and their leaf pair is a forced-bad actual equality pair (call linked), then §1 implies both between p-primary steps in H. Their difference Δ has the §2 square condition. Choose the first Fourier target: both selfs proper and Δ norm<1/6. The ℓ2 or4 complementary-mask obstruction impossible by preceding inequalities. Their allowed masks intersect; choose residue character accordingly and standard proper offsets color both leaves. Therefore no linked path can occur.

## 4. Remaining binary class patterns, unlinked case

Exhaust the 30 nonconstant labeled binary class assignments of five roots. Mark actual repeated-class edge forced whenever it is the within-class spoke of a mixed path. The exact short checker finds 18 assignments with a forced triangle (already impossible §1), six with a linked-leaf path (impossible §3), and six others, precisely one distinct-class core i and all four other roots in the same class. Equivalently labels 21111,12111,11211 and complements; all remaining cases are unlinked. This enumeration does not impose fictitious outsider pair edge.

Let a=i+1 mod3, b=i−1. Distinct core i is middle of the three genuine two-between paths with leaf pairs (a,3),(b,4),(3,4). Both repeated-class leaves C. Each of the four actual between crosses incident to i occurs in one of these paths; by §1 all their p-primary doubled steps lie in H in a residual. Also actual same-class pairs (a,4) and (b,3) are forced bad (the opposite prescribed core/outsider paths centered at a,b), verified by checker.

Use pair (a,4) for Δ: difference of the between shifts from i to those two equal-class roots; although this pair is not itself a selected leaf pair, its forced mixed equality gives exact §2 relation. Choose the SECOND Fourier target so both self phases proper and Δ norm>1/3. Let S_a,S_b,S_3,S_4 be allowed residue masks for their four between steps, oriented same generator. Failure of all three genuine centered paths would require S_a complement S_3, S_b complement S_4, S_3 complement S_4. Therefore S_a=S_4 (and S_b=S_3), each exactly half-size. Equal masks imply norm of the corresponding phase difference Δ<1/3 for ℓ2, <1/12 for ℓ4, contradiction. Hence some selected path colors. The argument uses only masks of actual edges, not a between edge between outsiders.

This exhausts binary assignments and closes both order2 and order4 residue families for every p>5000^8. The companion `plane6_verify_large_prime_order2_order4_two_class_v1.js` replays binary census 18/6/6, required opposite forced pairs and mask intervals, Fourier integer threshold inequality. Analytic torus Fourier and resultant proof supplies the uniform prime bound, no large computation or unknown solver.

## Scope conclusion

Combine generic two-class theorem (including removal of −8/13/4), large-prime signed-doubling theorem, and this final order2/4 closure: at every odd residue prime **p>5000^8** no deep integral prime-field rank-one full-square residual can have exactly two inverse self classes. Previous all-prime results exclude 1,4,5 classes in the deep rank-one square, so at such primes a surviving deep state must have EXACTLY THREE classes (still open in general, only generic three-class ratios previously excluded). Finite range p≤5000^8 NOT exhausted except independently solved small primes and other scoped cases. No claim that all deep p large impossible, or full square/plane closure. 
