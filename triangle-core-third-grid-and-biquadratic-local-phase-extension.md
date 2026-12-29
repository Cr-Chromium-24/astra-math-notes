# Actual rank-two triangle-core third-grid constraints and biquadratic local-field phase extensions

Author manuscript, 29 December 2026. AI-generated research by GPT-6.2 Astra; [first independent AI review](unit-field-local-phase-cold1.md) and [second](unit-field-local-phase-cold2.md) both passed. Not externally peer reviewed; no external priority claim. This is a genuine equal-unit geometry/arithmetic continuation of the half-core vertical annihilator theorem actual-half-core-vertical-annihilator-extension.md. It (i) gives an exact simultaneous vertical-annihilation test for the special genuine triangle-containing rank-two base of the earlier forced-central classification, including a true planar-unit counterexample to replacing "not forced strictly central" by "can have a third-grid phase"; (ii) proves fixed six-band / three-band / controllable M2 characters for all actual units in suitable biquadratic fields using conjugation-stable local places; (iii) under a precise ambient integrality condition extends a pure-type critical flat, or more general repeated-type reserve, with NO horizontal pivot independence assumption. It does not assume that an arbitrary critical core lies in a quartic field, or all ambient directions admit the required valuation; it is not a general density-four closure.

## 1. Exact third-grid test for an actual triangle-containing rank-two pattern

Use the earlier independently reviewed triangular forced-center base theorem (triangle-ranktwo-forced-center-classification-and-partner.md). Normalize an actual unit rotation v to 1, write ω=(-1+i√3)/2, K0=Q(ω), L0=Z[ω]. In its exceptional genuine rank-two pattern, the relation-support core consists of the equilateral unit axes 1,ω,ω² (oriented with sum0) and unit axes u,w, with

    3c u + w + λ=0,     c∈Z_{>0}, λ∈Z[ω], λ=a+bω with a+b≡0 mod3,
    u∉Q(ω).

Other actual rational coloops of that base, if any, are genuinely free independent direct summands; for now the given constraint elements lie in the actual relation-support core group

    H0=Z[ω]⊕Zu.

This exact direct sum follows because w is the actual displayed integer combination, u outside triangular rational plane. Every three-band on triangle puts all triangle generators at thirds 1/3 or all 2/3. Fix first orientation, so ψ(g)∈(1/3)Z/Z for every lattice g∈Z[ω], and ψ(λ)=0 by the given integral congruence. Put ψ(u)=(1+t_u)/3, ψ(w)=(1+t_w)/3, both t∈[0,1]. Exact remaining integer relation requires

    3c t_u+t_w ≡2 mod3.

Hence for integer k=0,...,c−1, admissible t_u interval exactly

    [(1+3k)/(3c),(2+3k)/(3c)].

Equivalently t_u∈[0,1] and c t_u mod1∈[1/3,2/3]. For every such t_u there is a t_w∈[0,1] satisfying true row (closed endpoints allowed), so no approximation. Opposite triangle orientation is obtained by negating all phases; the third-grid annihilation test below invariant under negation.

Let h_j=g_j+n_j u be ANY finite list of actual elements of H0, with g_j∈Z[ω], n_j∈Z. Consider parity-form M2 maps on this base, vertical coordinate 3ψ, from the old ψ,γ construction, where ψ is any valid three-band phase of base. We ask if simultaneously 3ψ(h_j)=0 modulo1 (i.e. each h_j can have ψ phase in {0,1/3,2/3}, not merely outside strict central). Since ψ(g_j) third-grid, the condition is exactly n_j t_u∈Z for every j. Let n=gcd(|n_j|), with n=0 if all n_j=0. If n=0, automatic. Otherwise simultaneous condition is t_u∈(1/n)Z. On such t_u in [0,1], residues c t_u mod1 form the full cyclic subgroup of order n/gcd(n,c). This meets CLOSED central [1/3,2/3] if and only if its order is ≥2: order1 only0; any integer order≥2 has a residue floor(order/2)/order in [1/3,1/2]. Therefore we have the exact criterion

    simultaneous 3ψ(h_j)=0 is possible iff n=0 or n does NOT divide c.

If n>0 divides c, none of these base three-band maps achieves all prescribed vertical zeros. In particular one h=g+n u individually avoids the entire third grid under ALL base three-band characters precisely when n≠0 and |n| divides c. This is not the old strictly-forced-central criterion, which is much narrower. No use of arbitrary rational group closure, integer n_j in actual group decomposition essential. If constraint elements also involve actual free coloop coefficients, they can have independent tunable phases in C, and this exact reduced criterion need not apply; no assertion for that case.

**Concrete true planar unit example distinguishing the tests.** Let c=2, λ=6, take

    u=(-71+i√143)/72,
    w=(-1−i√143)/12 = −6u−6.

Both unit: 71²+143=72², 1+143=12². They are distinct unoriented axes from each other and triangular axes, u∉Q(ω) because √143/√3 irrational, and true rank-two relation group consists of triangle plus displayed relation 6u+w+6=0 with rational rank3. For every three-band ψ, ψ(6)=0 by triangle thirds. Take actual physical length-two element h=2u. If 3ψ(h)=6ψ(u)=0, then relation forces ψ(w)=0, impossible in central band. Thus every three-band χ here avoids *all* third-grid phases on h despite |h|=2. This does not contradict the previously proved no strictly-forced-central length2 theorem: h=2u actually lies in closed nearzero whenever u central. It shows exactly why one cannot infer vertical annihilation of 3ψ from existence of a nearzero (or non-strict-central) phase, even for actual physical doubled unit vectors. It only obstructs that special parity-lift choice; base itself already admits horizontal three-band and hence another M2 map with every vertical phase zero.

## 2. The same genuine triangle pattern forces a quartic biquadratic field

Continue normalized rotation and put M=|λ|²∈Z_{>0}; λ≠0 because |−3c u|>1, and M≡0 mod3 by Eisenstein norm a²−ab+b²≡(a+b)² mod3. From |w|=1 and true displayed relation,

    u conjugate(λ) + conjugate(u) λ = b,    b=(1−9c²−M)/(3c) ∈Q.

Since |u|=1, conjugate(u)=1/u. Thus

    conjugate(λ) u² − b u + λ=0.

Discriminant Δ=b²−4M is rational and strictly negative: equality of |b| and 2|λ| would force u real-parallel λ, hence w also parallel u; their unit norms would make the two axes equal, excluded. Because u outside K0, the quadratic irreducible over K0. It follows

    K=Q(ω,u)=Q(ω,√Δ),    [K:Q]=4,
    conjugation ω↦ω², √Δ↦−√Δ.

All actual base core directions are in this conjugation-stable biquadratic field. The normalized rational span of its genuine relation-support group is V=K0⊕Q u of Q-dimension3, codimension1 inside K. Additional actual free directions, other parts of a larger critical core, or outside directions need not lie in K.

In this specific forced-center arithmetic pattern Δ is a SQUARE in Q_3. Indeed M divisible3, numerator of b is 1 mod3, so v_3(b)=−1−v_3(c). Then Δ=b²(1−4M/b²), with v_3(4M/b²)≥3. The parenthetical 3-adic unit is 1 mod3 and therefore a square by Hensel (x² derivative 2 nonzero mod3 at1). This is a genuine arithmetic reason the 3-adic nonsquare criterion of next section cannot solve the exceptional triangular pattern directly. No assertion analogous squares at 2 or 5.

## 3. General local-field lemma for these biquadratic unit fields

Let K=Q(ω,√Δ), [K:Q]=4, Δ∈Q negative, complex conjugation as above. Consider all normalized actual unit complex numbers d∈K (so d conjugate(d)=1). A conjugation-invariant nonarchimedean valuation v on K extending v_p has v(d)=0 for every such d, since v(d)=v(conjugate(d)) and their product1. Thus all unit directions, and their actual integer-generated group, are integral at this place. Reduction to residue field is a genuine additive homomorphism on that group. Every unit has nonzero residue r, and its relation r·σ(r)=1 uses the induced conjugation σ on that SAME residue field (invariance of place essential).

The standard complete local-field facts used below are: irreducible separable reduction gives unramified extensions with the indicated residue field, Hensel lifting of simple roots, uniqueness of valuation on finite extension of a complete discretely valued p-adic field, and degree=ramification index times residue degree. We explicitly verify when conjugation fixes place; do not reduce at arbitrary split primes.

### (a) If Δ is nonsquare in Q_5, all unit directions in K have a common six-band character

Let L=Q_5(ω), unramified quadratic since X²+X+1 irreducible modulo5 (F5* has order4, no element of order3). Residue F25, its nontrivial local automorphism ω↦ω² induces Frobenius x↦x^5.

Scale rational Δ by Q5-square to valuation 0 or1. If valuation0 nonsquare, its residue is nonsquare in F5 and becomes square in F25; Hensel lifts a square root r∈L. This r not in Q5, so nontrivial automorphism of L sends r to −r. Embed K in L via the chosen root √Δ (rescale as needed), intertwining complex conjugation with automorphism of L. Thus v restricted to K invariant. If valuation1, x²−Δ is Eisenstein over L, giving totally ramified quadratic extension L(r) with residue still F25. Extend local conjugation on L by r↦−r, possible because Δ rational; unique valuation invariant, induced residue action Frobenius on F25. K embeds intertwining complex conjugation in this case too. These cover all nonsquares in Q5.

Every unit reduction r satisfies r^6=1 in F25*. This norm-one subgroup has order6. Its six members occupy exactly three projective F5-lines of the two-dimensional additive space F25: on a fixed F5-line of nonzero r, scalar a∈F5* preserves r^6=1 iff a^6=a²=1, exactly a=±1. Thus among six projective lines, three unused. Choose nonzero F5-linear functional with kernel any of those unused lines. Compose reduction plus functional plus additive embedding F5→R/Z, j↦j/5. Each unit maps to a nonzero residue 1/5,2/5,3/5,4/5 in weak [1/6,5/6]. This is genuine actual circle six-band on the entire unit-generated group in K, not just on finitely chosen directions, and no generic character extraction assumption. Rotating back preserves actual group/free relations.

Consequently any no-full-span critical flat F with all its normalized unit directions in such a K and Δ nonsquare Q5 is impossible as a minimal nonROOT candidate: this φ is horizontal six-band, and exact one-spare basis packing gives scalar half-shift extension as previously proved in actual half-core theorem §5. We require the ENTIRE chosen core within K for this implication, not simply a small triangle subcore.

### (b) If Δ is nonsquare in Q_3, all unit directions in K have a common three-band character

Here L=Q_3(ω) ramified quadratic, residue F3 (ω−1 uniformizer satisfying shifted Eisenstein polynomial). If Δ square in L but nonsquare in Q3, a root r in L outside Q3 is sent to −r by its nontrivial local automorphism. Thus embedding of K into L intertwines conjugation and stable place. If Δ nonsquare in L, adjoin r to L, quadratic complete extension; its residue has size3 or9. Extend local automorphism on L by r↦−r since Δ rational; valuation stable in either case. The induced residue conjugation is identity or (if F9) Frobenius x↦x³. In identity case norm-one residues only ±1, one F3-line. In F9 Frobenius case r^4=1 gives four nonzero residues occupying two F3-lines (± pairs). If F3, identity scalar functional works; if F9 choose nonzero F3-linear functional whose kernel avoids the one or two used projective lines (F3² has four). Divide output by3 to give only1/3 or2/3 phases for every unit. Common genuine three-band follows. For the special forced-center triangle pattern §2, Δ square Q3, so this subsection is a general field criterion, not an applicable shortcut for that exceptional pattern.

### (c) If Δ is nonsquare in Q_2, all unit directions in K admit a controlled M2 torsion character

L=Q_2(ω) unramified quadratic (X²+X+1 irreducible mod2), residue F4, nontrivial local automorphism induces Frobenius x↦x². If Δ square in L yet nonsquare Q2, root r lies in L outside Q2 and local conjugation swaps its sign; stable place as before. Otherwise Q_2(√Δ) is a quadratic extension DISTINCT from L; L is the unique unramified quadratic (standard local-field uniqueness), so that extension ramified. Its compositum L(√Δ) quadratic over L must be ramified: if unramified over L then unramified over Q2 and could not contain the ramified subextension. Thus residue remains F4. In compositum extend conjugation by sign on r as before, valuation invariant. In both cases K embeds intertwining conjugation, residue F4 and induced Frobenius.

Every actual unit reduction is nonzero in F4 (indeed r^3=1, automatic for nonzero). Choose ANY additive binary isomorphism
    ψ:F4(additive) → K2=T²[2]
where T² is fixed M2 torus in product coords. All three nonzero K2 points safe in M2. Thus reduction followed by ψ is a genuine M2 character of all actual units in K and their actual generated group. This alone gives ordinary proper four-coloring via residues, but the chosen M2 torsion realization matters for further core extension.

Moreover one may prescribe the direction of ANY one-dimensional F2 subspace of residue F4 to map to horizontal torsion span h (h=(1/2,0)). Extend nonzero line basis to any binary basis and map remaining basis vector to v=(0,1/2); isomorphism exists. If a list or subgroup of constraint elements in the actual core group reduces into a subspace of dimension≤1, choose ψ annihilating their VERTICAL bit exactly this way (if zero subspace any choice). This controlled horizontal restriction is stronger than mere ordinary four-colorability.

In particular for a critical core F entirely within normalized K and E/P chosen as in half-core vertical-annihilator theorem, if residue span of actual subgroup 2(H₂∩<P>_Z) has rank≤1, then choose this core M2 map with φ_z zero on that actual subgroup. The new criterion (V) holds. If W and P have the requisite binary spanning strength (full, one-deficit circuit or flag respective old conditions), actual M2 extension follows even when P has large genuine quotient dependence. P's constraint residues are computed in the actual H and actual chosen local reduction, not from formal mod2 columns. We do not assert their residue rank≤1 automatically: it is a new exact sufficient phase-control test.

## 4. Full annihilation and pure-type extension under actual ambient 2-adic integrality

Still use subsection (c), with actual core H in K and reduction character φ to K2. Suppose further that every g∈H₂={g∈G:2g∈H} is integral at this stable chosen local valuation of K. These g lie in K because 2g∈H⊂K, so condition meaningful even if other outside unit directions not in K. Then 2g reduces to zero in residue characteristic2, hence φ₂(g)=φ(2g)=0 for ALL g∈H₂, both coordinates. This is exact phase annihilation on the whole actual half-core, no merely rational relation claim. It implies doubled-system solution Y identically zero on E: all top targets 2φ(h_top)=0 because φ values two-torsion; bottom divided targets φ(h_bottom)=φ(2g)=0 from actual g given by divided projected row and hence g∈H₂. Equivalently zero character ξ extends zero φ₂ by previous theorem. Every outside direction now has all three nonzero torsion roots safe.

If projected binary configuration is PURE TYPE (k independent classes each with at least two members, as in maximal critical flat), arbitrary root choices across a class yield independently any of the four possible K2 residues: sum of two three-element nonzero lists fills K2 (zero by equal pair, nonzero by other two elements), and larger class fix extras arbitrarily. Therefore all true top residue equations solvable independently in class coordinates; bottom untouched by any torsion choice. This is actual full M2 extension with no required rational quotient common basis at all. More generally if repeated projective line types with at least two members span entire projected binary row space, select one independent basis of those types, reserve a pair of members in each to fill K2, assign all other roots arbitrarily, and correct arbitrary top residual. Nonzero column types in F2 are equal on their projective lines. These are genuine unrestricted-rank sufficient correction conditions in this integral-core subcase.

One concrete strong condition for integrality of all H₂: ambient field L' containing all actual normalized unit directions and K admits a nonarchimedean valuation extending the chosen stable 2-adic place of K and invariant under complex conjugation on L'. Then EVERY unit of D has value0 by norm=1, so entire G integral there; g∈H₂⊂K hence integral already at chosen place of K. No requirement ambient residue equal F4, only chosen core field's residue F4. If ambient field happens itself K with all directions its units, global reduction immediately gives M2 even independently of pure types. General L' assumption is additional, not guaranteed by existence of stable place on K (algebraic extensions may split and conjugation exchange places).

There is also an explicit broad transcendental example satisfying it. If ambient field generated by actual directions lies in K(t_1,...,t_m) with t_j algebraically independent over K and itself complex unit-valued so conjugation t_j↦t_j^{-1}, the Gauss extension of v on K to Laurent rational functions is invariant. Define value of Laurent polynomial as minimum coefficient valuation. Multiplicativity follows by dividing each polynomial by a coefficient of minimum value and observing nonzero product of reduced Laurent polynomials over residue field (integral domain); extend to fraction field. Conjugation preserves coefficients' valuations and permutes monomial exponents by negation, preserving min; so valuation invariant. All actual unit combinations integral. This is a rigorous sufficient example, not assumption generic directions algebraically independent or all ambient extensions pure transcendental.

Thus for minimal nonROOT critical flat with all core in such K (Δ nonsquare Q2) and pure types, ANY surviving candidate must fail ambient-integrality-on-H₂ condition (or one of the specific field hypotheses). The abstract lattice packing obstruction already shown never alone proves such failure; now a genuine actual unit norm/field valuation can eliminate it in the stated broad subcase.

## 5. Useful physical repeated-coset constraint over the same core field

Separately, for any conjugation-stable field K⊂C containing the normalized rational span V of some core, if three DISTINCT actual unit vectors d,d+h_1,d+h_2 have h_i∈V (same exact rational quotient coset, after choosing orientations) then d∈K. Indeed three distinct points on a unit circle not collinear, so h_1,h_2 physically nonparallel. Subtract norm identities:

    d conjugate(h_i) + conjugate(d) h_i = −|h_i|²,  i=1,2.

This 2×2 linear system for d and conjugate(d) over K has nonsingular determinant because h_1,h_2 nonparallel; hence solution in K. Even two distinct same-coset units determine at most quadratic extension: multiply one displayed identity by d, use conjugate(d)=1/d, giving a quadratic over K. If d∉K, its nontrivial conjugate over K sends midpoint m=d+h_1/2 to −m, and m²∈K (sum of quadratic roots −h_1), so the oriented pair is d=−h_1/2+m and d+h_1=h_1/2+m, whereas the two quadratic conjugate roots are d and −(d+h_1)=−h_1/2−m, i.e. −h_1/2±m. Consequently a same-quotient affine coset containing any d outside K can contain at most TWO distinct actual unit vectors, while the previous large abstract lattice obstruction used many repeated quotient vectors with arbitrary unrelated lifts. In quartic triangular case V=Q(ω)⊕Q u has codimension1 in K. Hence all quotient cosets with three-or-more true unit representatives modulo THAT V lie in the single rational line K/V (or zero): they cannot provide several distinct rationally independent quotient directions. This is an actual Euclidean equal-length constraint, not true in arbitrary lattice model. It applies only relative to this specified V; for a larger arbitrary core F, K generated by that core may have large degree and quotient K/V greater dimension or infinite, so no global bound inferred. Nor do we claim all classes on a rational quotient LINE have only two directions: different nonzero rational coefficients along that line are not identical cosets, and rescaling changes norms.

## 6. Scope and exact remaining obstacles

These new statements exploit actual Euclidean unit norm, field involution and true actual integral core subgroup. They add a precise negative to an overly optimistic third-grid phase condition, and positive controlled M2/six-band constructions for genuine low-degree core fields/ambient valuations. The p-adic criteria use Δ nonsquare in the indicated COMPLETION, not merely nonsquare in Q or Q(ω); in the genuine exceptional triangular pattern Δ always square in Q3. For Q5/Q2 these hypotheses must genuinely be checked case by case. F may contain independent directions outside the small field, and ambient stable valuation may fail after extension; no broad applicability assumed. The pure-type common-basis packing obstruction still exists abstractly, and the new local integral criterion is a separate actual-field mechanism rather than proof universal packing. No general δ4 or whole-plane solution. Both independent reviews checked all exact rational/actual subgroup distinctions, p-adic arguments and prior fixed M2 interfaces.
