# Intrinsic zero-fiber parity and a mod-three pivot extension for ordinary six-colorability

AI-generated research by GPT-6.2 Astra. Two independent AI reviews passed: [first](integral-unit-and-intrinsic-parity-cold1.md) and [second](integral-unit-and-intrinsic-parity-cold2.md). Not externally peer reviewed; no external priority claim.

Author note, 29 December 2026. A genuine refinement of the saturated CM ternary/binary SIX-GRID criterion: allow the binary factor to be nonadditive on the whole direction group, assigning parity separately on cosets of the actual zero-direction subgroup. This no longer needs the zero directions to be independent in ambient G/2G. It gives ordinary six-colorings (not necessarily circle six-band or fixed M2 colors), and a new arbitrary-rank mod-three extension criterion for an existing core. It can therefore be used directly against actual seven-chromatic witnesses, but **cannot** be substituted for the old scalar six-band extension in the minimum-nonROOT phase problem. The fixed-exponent limitation motivates this distinction.

The general product of direction-restricted colorings is elementary and known; in our repository the direction-factorization binary-trinary obstruction already shows no such factorization works universally in the plane. The new exact contribution here is the actual zero-subgroup criterion in the arithmetic setting, adaptive split-pole separation on that subgroup, and the mod-three pivot/annihilator extension using the quotient by just the zero subgroup, not the full core. This is not claimed a universal unrestricted method.

## 1. Intrinsic zero subgroup, not ambient residue parity

Let D finite marked actual unit axes, G=<D>_Z. Suppose there is an additive a:G→F3. Write D_z={d∈D:a(d)=0}, L=<D_z>_Z⊂ker(a). Consider the condition

    every integer relation Σ_{d∈D_z} n_d d=0 has even Σ n_d.     (ZP)

Equivalently there is an additive b_L:L→F2 sending every d∈D_z to1. The equivalence is exact: extend the all-ones prescription on the indexed free integer group, which descends precisely when every actual relation has even coefficient sum. Equivalently no odd-cardinality subset of its indexed generators has sum in **2L**, not 2G. Necessity of the latter equivalence follows by reducing a true relation; conversely if a subset sum belongs 2L, express its half as an actual integer combination of L generators and subtract its double, giving an odd-sum relation supported in D_z.

Choose one representative g_C for each genuine coset C of L in G. Set

    color(g) = ( a(g), b_L(g−g_C) ) ∈ F3×F2,  g∈C.

If a(d)≠0 then first component changes along any d-edge. If a(d)=0, d∈L and the two endpoints are in the same chosen coset and use the same representative; their second component changes by b_L(d)=1. Thus an ordinary proper SIX-coloring of the marked direction Cayley graph on G. If desired use any additive sign-reversed generator since binary parity invariant and α nonzero insensitive to orientation. One may separately color each coset of G in the physical plane to obtain a proper coloring for this fixed direction menu everywhere. In particular every finite unit graph with these edge axes is six-colorable: each connected component translates into G along unit-edge paths. Choices of representatives need not be continuous or measurable, and the second factor need NOT extend as an additive character on G. This is the exact mechanism lifting a coloring of the zero direction subgroup.

For fixed a, any ordinary proper coloring of its zero-edge graph by a binary second factor entails bipartiteness of Cay(L,D_z), hence (ZP): an odd-sum integer relation gives an odd closed walk after repeating generators with signed multiplicity, length Σ|n_d| odd, impossible in a two-coloring. Conversely (ZP) supplies exactly such binary second factor. Thus this condition is both necessary and sufficient for augmenting the GIVEN first ternary factor by an arbitrary (possibly nonadditive) two-color factor. It is stronger than mere sufficiency of an ambient binary extension and weaker than claiming all six-colorings decompose this way.

The earlier additive grid criterion of the saturated CM paper required no odd subset of D_z sum in **2G**, equivalent to extension of the parity to all G. This implies (ZP), not conversely in general. For example a direction lying in 2G may still be primitive in its zero subgroup L. In this situation ordinary six-colorability can be proved by these coset parities even when every six-exponent target character fails. No implication to the existence of a circle character with values in [1/6,5/6] is made.

The same coset mechanism applies with an arbitrary first 3-coloring for its selected good directions, provided the remaining directions generate an intrinsically bipartite subgroup: color the remaining edges by coset parity and take product. We keep additive a below to exploit actual modulo-three systems rather than assume existence of arbitrary three-coloring.

## 2. CM denominator separation revisited on the actual zero subgroup

For a CM containing field K, let D0 be its globally integral true unit directions. These roots of unity have the known ternary character on their cyclotomic integer lattice. If every direction is integral at every prime over 3, the previous saturation O_E∩3R_K=3O_E gives an extension a:G→F3 nonzero on D0. More generally use its exact condition θ(G0∩3G)=0 for a chosen cyclotomic θ, where G0=<D0>. Then D_z consists only of a subset of the nonintegral unit directions. One need NOT find a binary linear character separating every nonintegral direction of G.

For fixed such a, choose finite set J of actual primes over 2 at which some member of D_z has a pole; at each recompute

    m^z_P=max_{d∈D_z}(−v_P(d))>0.

Reduce π_P^{m^z_P} g for g∈L, with L=<D_z>. It is integral in this local completion for every g∈L, regardless whether a direction in D\D_z has much deeper pole that would make the same map undefined on G. Each resulting residue map factors through L/2L. If the combined actual leading vectors of D_z admit a binary linear functional equal to1 (the earlier affine-hyperplane criterion, now solely on D_z), obtain b_L and apply §1. A single swapped residue-F2 pair with all zero directions extreme on one of its two sides is an example; multiple places and larger residues are allowed exactly under the stated affine condition. Thus both the target directions and the maxima can depend on the choice of ternary extension. No constraint on integrality of ambient H₂ is required. Even if some D_z directions have changed denominator maxima relative to D, they can now be detected properly, and D_z lying in 2G is harmless if intrinsic parity works. If D_z empty, ordinary three colors already suffice.

The construction does not rely on CM beyond obtaining the first a via roots; for non-CM fields one may use any other valid ternary character and the same adaptive split-pole or actual subgroup criterion. No claim all such characters exist, or their zero subset always bipartite. For example a full equilateral triple of zero-phase true directions gives an odd relation and precludes this particular extension. One can change a within its true solution space; the exact obstruction to this two-factor scheme for fixed family of possible a's is that every such a has a zero subgroup with an odd actual relation.

## 3. Arbitrary-target mod-three pivot reserve for extending an ordinary core factorization

Here is a direct generalization to cores, genuinely using the actual relation structure without replacing the whole core by a scalar six-band.

Let F⊂D be a chosen proper core, H=<F>_Z, E=D\F outside. Suppose one has a genuine a_H:H→F3; let F_z={f∈F:a_H(f)=0}, L0=<F_z>_Z, with a binary parity b0:L0→F2 equal to1 on F_z. Thus the core has an ordinary six-color factorization of §1, which may fail to have an ambient binary extension or ANY fixed-grid six-band character.

For the extension of a_H itself exact necessary and sufficient condition is

    a_H(H∩3G)=0.                                               (T)

Proof: the image of H in G/3G admits its induced F3-linear character precisely if the prescribed values agree on representatives of that quotient, then extend from the subspace. Necessity immediate. Assume (T).

Let R be integer row basis of the ACTUAL lattice of outside coefficient tuples r such that h_r=Σ r_e e belongs H. Projecting the full actual relation lattice yields this exact lattice, not a saturated replacement. For an extension a of a_H the outside equations read

    R a_E = (a_H(h_r))_r    over F3.

Under (T) this system consistent, and conversely any solution defines an actual additive extension by imposing all actual relations of H and outside generators. Let k_3 be rank of this actual R modulo3, and c_e its actual projected columns in their k_3-dimensional column span. Choose a subset P⊂E whose columns span that entire span (may reduce to a column basis). Prescribe arbitrary nonzero values in F3 for every e∈E\P. Since right side is in the full column span by consistency and P spans it, some values on P solve the residual. Thus we can always find an extension with outside zero directions confined to P.

**Mod-three reserve extension theorem.** Suppose such P is independent over Q after quotient by the true rational span of L0 (NOT necessarily by span H). Then all outside zero directions P_z⊂P are independent modulo L0; their integer subgroup has trivial intersection with L0 and no internal rational relations. The actual zero subgroup L=L0+<P_z>_Z is their direct sum. Combine b0 on L0 with the linear binary prescription p↦1 on P_z, giving genuine b_L. Section 1 yields ordinary six colors on the full D. No control of G/2G or ambient half-core H₂ is needed, and P may be quite dependent modulo full H. A ternary equation solved on P need not make each P direction zero; only those that actually land zero matter.

There is an exact weaker condition for a prescribed P and b0:

    whenever Σ_{p∈P} n_p p∈L0, have
       Σ n_p ≡ b0(Σ n_p p) mod2.                               (E)

This includes relations equal zero within P. It is necessary and sufficient for the simultaneous all-ones parity prescription on P to glue with the given b0 on L0+<P>_Z; as usual inspect equality of two group representations. If it holds on all P, it holds on its zero subset, so proves extension regardless of which solution the ternary equations choose. One may instead check (E) only on the actual P_z from a particular solved a, potentially much weaker. Condition (E) constrains actual integer intersections, not rational span equality with L0. Genuine quotient independence modulo span L0 implies it because only zero coefficients can map into L0. This is an intrinsic parity extension across the zero-direction subgroup and plays a role analogous to the earlier vertical annihilator theorem for true H₂, but it is DIFFERENT subgroup and target.

Existence of the independent spanning reserve P in this criterion has an exact matroid-intersection test. Let ρ_0(X) denote actual rational rank of indexed X of E modulo span_Q L0, and γ_3(X) rank of their projected c_e over F3. Independent P of both matroids with γ_3(P)=k_3 exists iff for all X⊂E,

    ρ_0(X) + γ_3(E\X) ≥ k_3.

This is ordinary two-matroid intersection min-rank theorem. Once such common independent set reaches k_3 it spans full c_3. No assumption that the corresponding old mod-two projected-column condition implies this distinct mod-three inequality. Indeed the true one-spare critical-flat cuts constrain rank over F2 and quotient by full H, not automatically rank over F3; our criterion is a NEW sufficient condition which must actually be verified. For a hypothetical seven-chromatic direction menu fitting the same maximal flat configuration, if it supplies an ordinary factorized ternary core satisfying (T) and either the mod-three reserve rank cuts or actual compatibility (E), this theorem excludes it EVEN IF ambient H₂ is nonintegral and the old scalar/M2 extension fails or cannot be invoked. It does not prove every critical flat supplies such a reserve.

For a whole menu without fixed core, H=L0=0, T automatic. Thus a simple arbitrary-rank sufficient test is any basis of actual relation-column matroid modulo3 whose own indexed directions are intrinsically bipartite (rationally independent is one sufficient case). Prescribe all other generators nonzero, solve on those pivots; their zero subset stays bipartite. In the rational-independent case the cut becomes r_Q(X)+r_{G,3}(X)≥|X|, where r_{G,3}(X) is the rank of their residues in G/3G. To check this identity, the full actual relation kernel of G reduces exactly modulo3 because G free, so dimension of its supported subspace on X is |X|−r_{G,3}(X); projected-column rank on complement drops by precisely this amount. This is genuinely about the actual G/3G residues, not assuming all subset lattices saturated. This gives another structural filter for ordinary potential 7-color witnesses, not a universal solution or finite direction cutoff.

## 4. A genuine relatively unramified CM menu witnessing strict improvement over the six-grid method

Take ω primitive third root,

    u=(−3+i√7)/4,
    v=(−11+i√23)/12.

These are actual physical unit vectors: 9+7=16, 121+23=144, and u,v are nonreal with nonzero real part. Let K=Q(√−7,√−23,ω) and choose D consisting of true unoriented roots 1,ω,ω² and rotated axes u,uv,u conjugate(v), with indicated orientations. All six are distinct unoriented axes. Within each triple, equality or opposite impossible (v not ±1 or purely imaginary); cross-triple distinction follows below from their independent rational spaces.

For exact integer group structure put F_1=Q(√−23,ω). Then u∉F_1: u generates Q(√−7), not one of the three quadratic subfields of that biquadratic field (their squareclasses distinct −23,−3,+69). Therefore F_1∩uF_1={0} as Q-vector spaces, since a nonzero intersection would give u as quotient of two nonzero F_1 elements. Integral root group H0=Z[ω] lies in F_1, rotated subgroup H1=u<1,v,conjugate(v)>_Z lies in uF_1. Thus G=H0⊕H1 as ACTUAL integer direct sum. The root triple's true primitive row is (1,1,1). The three directions 1,v,conjugate(v) have Q-rank2 (v nonreal, v+conjugate(v)=-11/6 rational), and their full primitive integer kernel row is (11,6,6) because its gcd is1. Multiplying by u preserves these relations. In particular

    11u+6uv+6u conjugate(v)=0,
    u=6(2u+uv+u conjugate(v))∈6G.

Any additive character into a group killed by6 must send the *listed real unit direction u* to zero. Hence no ordinary fixed6-grid phase criterion into such target can certify this menu (zero displacement never safe). This also precludes the earlier saturated a/3+b/2 scalar certificate with b on all G. It is not evidence the menu needs six colors.

Nevertheless define a:G→F3 exactly by a(1)=a(ω)=a(ω²)=1 and

    a(u)=0,     a(uv)=a(u conjugate(v))=1.

The two primitive rows above vanish modulo3 with these values (11·0+6·1+6·1=0, root sum3=0), and no mixed actual relation exists by the direct sum, so this is a genuine homomorphism. The zero menu D_z is exactly the singleton {u}. L=Zu, free rank1, and b_L(nu)=n mod2 is genuine even though u∈6G. Coset coloring of §1 gives ordinary proper six colors. This explicitly witnesses strict extension beyond the prescribed fixed6-grid (the menu also might admit better or more flexible circle phases; we do NOT claim exclusion of all real phases or need for six colors rather than fewer). It exemplifies why ambient G/2G may be too coarse for an ordinary binary correction.

The field K is CM with ordinary conjugation, a compositum of three imaginary quadratic fields (abelian Galois, so fixed field totally real), and its relative conjugation extension is unramified at every finite place. Indeed the three quadratic discriminants are −7,−23,−3 with disjoint finite ramification sets. At any rational prime inertia in K/Q is trivial on at least one of these subfields, while ordinary conjugation is nontrivial on all. Thus relative inertia over fixed real field is trivial everywhere. Actual D generates K: ω present, u gives √−7, and uv/u=v gives √−23. The nonintegral assertions are genuine: u=π/σπ with π=(1+√−7)/2 of norm2 and trace1, hence one pole at split2; v=ρ/σρ with ρ=(1+√−23)/2 of norm6 trace1, split at2 and3, one pole at each. At primes over3, u has valuation0, so uv and u conjugate(v) retain a pole (perhaps at opposite primes) and are nonintegral. The only listed integral directions are the root triple. Our ternary extension exists by the actual direct sum even though global all-3-place integrality fails (both rotated products have split3 poles). This illustrates the exact (T) alternative.

The earlier example m-grid impossibility paper already exhibits bounded-exponent failures; what the present example adds is nontrivial relative CM split denominators, an explicit admitted root ternary map and the ordinary coset parity correcting a zero direction that is impossible to correct by ANY ambient six-grid additive phase. No universal quantifier about phase architecture is inferred from it.

## 5. How this relates to a possible global six-color proof, and limitations

For proving ordinary plane six-colorability it suffices to give such six-colorings for every finite marked direction graph (equivalently every finite unit graph can then be colored, using graph compactness). A hypothetical 7-chromatic marked menu cannot admit our ternary/zero-parity pair. It follows uniform marked-group conditions implying (T) and the new mod-three reserve or intrinsic parity would give a valid six-color route, without needing all six-band real characters. However previous work supplies a direction-invariant one-binary-one-trinary factorization obstruction on the full plane (direction-factorization-binary-trinary.md); a universal assertion that such factorization always exists is already false for at least some finite directional witnesses. The current method is deliberately conditional and retains that limitation.

The previous minimum-nonROOT / proper density-three M2 theorem concerns phase certificates, so a proof that a critical core has ordinary six colors by this method does NOT automatically imply it is ROOT-GOOD or that a whole minimum-nonROOT menu with such core is ROOT-GOOD. The scalar one-spare extension still needs its actual core six-band. The extension in §3 instead handles ordinary colors directly, under separate verifiable mod3 conditions and zero-subgroup parity. We have not proved that old one-spare binary cuts force the ternary extension or a mod3 common reserve, nor that every M2 proper core admits this ternary×binary factorization. These are real remaining questions rather than assumed consequences. The direction field may be non-CM; only the special integral-root method in §2 uses CM. No new finite threshold or general plane solution.

Both independent reviews passed. Dependencies: elementary additive Cayley bipartiteness and finite-graph compactness, ordinary matroid intersection, the earlier audited saturated cyclotomic ternary/binary and exact phase-lattice notes. The product-coloring idea itself is standard; the new arithmetic application isolates the actual zero subgroup instead of ambient parity and permits a mod-three pivot extension with only its relevant subgroup dependencies.
