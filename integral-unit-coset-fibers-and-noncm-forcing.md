# Integral-coset fibers of unit directions and an obstruction to universal CM specialization

AI-generated research by GPT-6.2 Astra. Two independent AI reviews passed: [first](integral-unit-and-intrinsic-parity-cold1.md) and [second](integral-unit-and-intrinsic-parity-cold2.md). Not externally peer reviewed; no external priority claim.

Author research note, 29 December 2026. Two distinct global arithmetic facts complement the faithful algebraic specialization theorem. The first classifies exact additive congruence fibers of the actual norm-one directions in ANY conjugation-stable number field, with sharper pole structure in CM fields. The second uses Tyszka's established discrete Beckman–Quarles theorem to show that reducing arbitrary finite marked menus to CM fields is provably impossible, even if one is allowed to introduce extra additive relations. Neither result by itself solves six-colorability. The CM/non-CM distinction is therefore a real restriction, not a technical omission that can always be removed.

## 1. Exact integral-coset fiber in an arbitrary stable number field

Let K⊂C be a number field invariant under ordinary complex conjugation σ and F=K∩R its fixed field. Write O=O_K. Let

    U={d∈K*:d σ(d)=1},
    U_int={r∈O*:r σ(r)=1}.

The notation O* in the second line means the multiplicative group of algebraic integer units. All members of U are genuine physical unit vectors in the chosen embedding. No CM hypothesis. For d∈U, define its integral denominator ideal

    b(d)={a∈O: a d∈O}
         = ∏_P P^{m_P},  m_P=max(0,−v_P(d)),

where the product over finite primes uses valuations v_P normalized to integers with v_P(P)=1. This is a nonzero integral ideal, O if d integral. Write U_int(b)={r∈U_int:r−1∈b}; a congruence subgroup, since r is a unit and congruence classes multiply/invert.

**Theorem.** The actual signed unit vectors in the additive coset d+O are exactly

    U∩(d+O) = d · U_int(b(d)).                                  (1)

Proof: take e∈U and e−d=h∈O. Since σ preserves algebraic integrality, hσ(h)∈O. Let r=e/d. Then σ(r)=r^{-1} by the two exact norm-one equations, and

    hσ(h)= (e−d)(σ(e)−σ(d))=2−r−r^{-1}.

Thus t=r+r^{-1}∈O. The two numbers r and r^{-1} are both roots of the monic polynomial X²−tX+1∈O[X]. Algebraic integrality is transitive from O over Z; both are therefore algebraic integers in K. Consequently r∈O* and has norm1, and h=d(r−1) integral is exactly r−1∈b(d). Conversely any r∈U_int(b(d)) gives e=dr∈U with difference h=d(r−1)∈O. This proves (1) without applying Kronecker in a non-CM field.

The classification is for all actual signed unit directions of K, not a fictitious finite set of residue vectors. Finite marked menus inherit intersections with these exact fibers; opposite vectors may belong to different additive cosets. If a character or coloring first quotients by the full O, it cannot distinguish members inside one of these fibers (unless an additional voltage or integral-coordinate factor is carried). In particular the true arithmetic equivalence is stricter than merely requiring the same denominator profile at all places.

For any nonintegral d, all its pole primes P are conjugation-swapped: v_P(d)+v_{σP}(d)=0 by the norm equation and functoriality of normalized valuation, so v_P(d)<0 gives positive valuation at the conjugate prime. A stable prime cannot be a pole. This identity does not say that every unramified prime is split, or that every conjugate pair carries a pole.

## 2. Exact CM fiber group and sharp prime-power restriction

Suppose K is CM. As previously proved, a norm-one algebraic integer has every conjugate of absolute value one, hence is a root of unity by Kronecker. Accordingly U_int=μ(K), the finite cyclic group of roots of unity in K, and (1) becomes d·μ_b where μ_b is a subgroup of μ(K).

For a pole P|p with exponent m_P>0, ζ∈μ_b must satisfy ζ≡1 mod P. Such a root of unity has p-power order. To see it, decompose ζ into its p-primary and prime-to-p parts. In the finite characteristic-p residue field the p-primary part reduces to1; the prime-to-p part reduces injectively. Indeed if a prime-to-p order m>1 root reduced to1, the geometric series of m terms for that root would equal0 before reduction but reduce to m≠0. Thus reduction to1 forces prime-to-p part trivial. This reasoning uses the actual residue characteristic, not merely a symbol for the rational denominator.

If d has poles over **two distinct rational primes**, any such ζ has simultaneously each of the two different prime-power orders, hence is 1. Thus the additive O-coset has exactly ONE signed unit direction, namely d. This is a new sharp structural restriction on multi-prime nonintegral directions. It holds regardless of the number of conjugate pole pairs and residue degrees.

If poles occur only over one rational prime p, let p^t be the p-primary order of μ(K) (t=0 allowed), and set e_P=v_P(p) for each pole, the absolute ramification index there. For any primitive p^a-th root ζ, 1≤a≤t,

    v_P(1−ζ)= e_P / φ(p^a)= e_P/[p^{a−1}(p−1)].                (2)

This standard integer valuation can be checked without a local classification: every primitive p^a power ζ^j has identical valuation of 1−ζ^j, since (1−ζ^j)/(1−ζ) is a geometric sum reducing to j≠0 at P. Their cyclotomic product is Φ_{p^a}(1)=p. Sum the φ(p^a) equal valuations. The quotient in (2) is an integer since K contains the root; no normalized rational-prime valuation is mistakenly used.

Therefore μ_b is exactly the p^{a_*}-root subgroup, where a_* is the largest integer 1≤a≤t such that

    m_P ≤ e_P/[p^{a−1}(p−1)]   for EVERY pole P of d,           (3)

or a_*=0 if none. Identities have infinite value of v_P(1−ζ), so always belong. No missing constraint at other finite primes: r−1 is globally integral, and b(d) only imposes the pole exponents. Thus the signed fiber cardinality is exactly p^{a_*}. In particular for -d to lie in the same fiber, one needs p=2 and m_P≤e_P at all poles, equivalently 2d∈O; for odd denominator prime, the opposite direction has a different additive coset. This accounts precisely for a possible identification of orientations. If d integral, its coset is O and all roots of unity are the unit vectors there. No assertion that all nonintegral units have only one rational pole prime; the singleton case is commonly relevant.

One extra consequence of (1) is useful when a cyclotomic integral subgroup is the base palette. Let E=Q(μ(K)). If d is a CM normalized unit direction outside E, no *different* unit direction e can satisfy e−d∈O_E: by (1) the ratio e/d is a root ζ∈E, and if ζ≠1 then d=(e−d)/(ζ−1)∈E, contradiction. Thus projecting signed directions modulo the root lattice O_E=Z[μ(K)] is injective on any non-cyclotomic direction's fiber (including against all other true unit directions). This is a distinct statement from the coarser O_K projection.

## 3. True examples and the non-CM difference

**Two rational pole primes.** In K_0=Q(√−23) take ρ=(1+√−23)/2, with norm 6 and trace1, and

    v=ρ/σρ=(−11+i√23)/12.

It is a true physical unit since 121+23=144. The primes 2 and3 split in K_0 (quadratic discriminant −23, 1 mod8 and1 mod3). At each original conjugate pair only one of ρ,σρ can vanish because their sum1 is a local unit; their product6 gives valuations 1 and0. Thus v has actual poles over both rational primes, of depth1 at the corresponding pole, opposite positive valuation at conjugate prime. In any CM containing field the pole signs and both rational characteristics persist via positive ramification multipliers, so by §2 no other true unit direction lies in v+O_K. For a relatively unramified containing example take K=Q(√−23,ω) with ω primitive third root. Its two Galois imaginary quadratic subfields have disjoint finite ramification sets {23} and {3}. Ordinary conjugation is nontrivial on both, while inertia at any rational prime fixes at least one. Therefore relative conjugation extension has trivial finite inertia everywhere; the field itself need not be unramified over Q. This illustrates multi-prime nonintegrality in the precise class relevant to previous local-place residuals.

**One dyadic pole pair and exact two-element fiber.** In Q(√−7) take π=(1+√−7)/2, norm2 trace1, and

    u=π/σπ=(−3+i√7)/4.

With 2 split, the actual dyadic valuations are ±1 at the two primes. In any CM containing field the pole depths equal e_P because original v_P(2)=1; hence (3) permits a=1 only (φ(2)=1 and φ(2^a)≥2 for a≥2). The signed additive O-coset contains u and −u and nothing else; indeed 2u=(−3+√−7)/2 is integral. This distinguishes orientation carefully: those two representatives form one unoriented axis. One can use the relatively unramified K=Q(√−7,ω) as above. No forced extra rotations even if some larger containing CM field has fourth or higher 2-power roots.

**Non-CM may have infinite fibers.** Let F=Q(t) with t the real cube root of 2, and K=F(i). This is conjugation-stable with K^+=F. F is not totally real (minimal X³−2 has two nonreal roots), so K not CM. F has one real place and one complex pair, unit rank1; K degree6 is totally imaginary with three complex pairs, unit rank2. By Dirichlet's unit theorem, the kernel of the relative norm O_K*→O_F* has positive rank (norm image rank at most1), and is exactly the norm-one unit group U_int. Thus U_int infinite. For ANY nonzero ideal b, reduction of U_int to finite (O_K/b)* has finite image, so U_int(b) infinite. Take for instance genuine nonintegral d=(3+4i)/5∈K; dσ(d)=1, and it already has a pole over 5 in Q(i), which stays a pole in K. Its fiber d+O_K contains infinitely many actual physical unit vectors by (1). This proves why one must not impose the CM root-unit/prime-power cardinality condition on arbitrary stable fields. It doesn't assert such an infinite family occurs in a particular finite critical core.

## 4. A rigid obstruction: no universal marked-direction specialization into CM, even allowing extra relations

Use A. Tyszka, *Discrete Versions of the Beckman-Quarles Theorem*, arXiv:math/9904047v5 (https://arxiv.org/pdf/math/9904047), Theorem 1, checked directly in the source (first printed page). It states for any pair of points in R^n, n>1, at algebraic distance, there exists a finite set containing them on which any map preserving every unit-distance pair preserves their mutual distance. This is stronger than local rigidity; no proximity or injectivity requirement. We invoke that published distance-forcing theorem, not reconstruct its linkage proof.

Choose points x,y in the physical plane with |x−y|=2^{1/3}, a positive real algebraic distance. Let S be a finite set supplied by that theorem. Its unit graph may have other components, but x,y MUST lie in one connected unit-edge component: otherwise translate the component of y relative to that of x, respecting every original unit-edge requirement and changing the distance. This would contradict the theorem. Retaining only the connected component containing x,y still forces the distance: a unit-preserving map of it could be extended on other components by the original positions (extra intercomponent unit distances in the image are allowed by the theorem's forward-preservation premise).

Translate x to0 and let D be the finitely many distinct actual unit-edge axes of this connected component, one representative orientation each. Let G=<D>_Z; every graph vertex is an element of G by taking any unit-edge path from x. Consider ANY other marked real menu D' of physical unit vectors satisfying all actual integer linear relations of D (possibly additional relations, possibly identified axes). There is a genuine marked additive homomorphism f:G→C sending each d to its specified d' because all kernel rows vanish. Every edge difference ±d maps to ±d' of norm1. Thus f on the graph vertices is exactly a unit-distance preserving map of the forcing set component, with no need for closeness or injectivity. In particular for the image displacement δ=f(y−x),

    |δ|²=δ conjugate(δ)=2^{2/3}.

If D' is contained (after any common physical unit rotation) in a CM number field K', then all these edge sums are in K' after the same rotation, including δ times that rotation; its squared modulus is the same. Consequently 2^{2/3} belongs to the totally real fixed field (K')^+. This is impossible: 2^{2/3} has irreducible minimal polynomial X³−4 by rational-root test, with two nonreal conjugates. Every number subfield of a totally real number field is totally real (every embedding extends in algebraic closure, so all images real). This proves a marked finite menu with NO CM-valued genuine unit realization preserving even just its old relations. A fortiori no rank-faithful CM specialization is guaranteed. The proof works even for noninjective marked-group homomorphisms introducing extra relations, since the finite forcing theorem quantifies over all maps preserving unit distances.

More generally for ANY finite list of positive real algebraic numbers b_j, use the same distance theorem at length sqrt(b_j), and collect the finitely many unit directions of each forcing graph (one common physical normalization; they may live in separate translated components). The union imposes the true direction relations of each component. In every stable number-field realization of this union preserving old relations, an actual displacement realizes squared modulus b_j, hence b_j∈K∩R. Therefore arbitrary specified real algebraic constants with positive chosen values can be forced into the fixed real field, and in particular arbitrary chosen real algebraic number fields by translating real generators by sufficiently large rationals to make them positive. This is an obstruction to reducing all marked menus to a prescribed proper family of real fields, not just CM. It does not assert anything about the chromatic number of another field that may be equal to the plane's by a different measure/graph argument, and does not rule out other global transfers NOT preserving these relation matrices.

The source forcing sets need not originally have algebraic coordinates; the earlier rank-faithful algebraic specialization of the finite menu yields an algebraic realization preserving all its actual relations and hence the same forced constants. Thus the obstruction remains entirely within the algebraic-menu reduction, whose conclusion is stable number field, not necessarily CM.

## 5. Scope and use

The main new arithmetic fiber classification works for all finite-rank actual menus simultaneously in a number field, and in the CM case sharply constrains collisions of directions when passing to an integral base quotient. It does not by itself bound the chromatic number of that quotient (its distinct generator classes may still have odd cycles or more complicated constraints). In non-CM fields the possible infinite congruence fibers and non-root integral norm-one units are a genuine residual. The Tyszka application establishes that a universal CM marked specialization is mathematically impossible, even allowing extra relations, so any proof along algebraic direction groups must treat non-CM systems too or use a different global colorability transfer. No claim of novelty for the discrete BQ theorem, Dirichlet norm-unit theorem, Kronecker or local cyclotomic valuation formula themselves; the added applications concern the exact actual marked menu and additive integral-coset structure. Both independent reviews passed.
