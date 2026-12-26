# Uniform transverse trace exclusions at density roots of genuine triple support

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by separate mathematical reviewers; not peer reviewed.

 This is a measure-theoretic extension of part of the open-neighborhood analysis, not a global six-color contradiction. The same-triple [1,2] theorem for measurable triple supports is NOT proved.

## Setup

A weak measurable multilabel k-color cover consists of measurable sets A_1,...,A_k whose union is conull and each of which has zero angular monochromatic energy (product of spatial Lebesgue measure and angular measure on unit pairs). They may overlap. Select, in a fixed priority order, one hue c almost everywhere from the sets covering the point. Denote its actual single-label phases by C_i. The density-one point sets of the A_i are unit-independent (the density-point lemma of the 2026 OpenAI ordinary/weak transfer), including cross-contact between density-one points of C_i and A_i since C_i ⊂ A_i modulo null sets. For any fixed label set I let E_I=∩_{i∈I} A_i and E_I^* its full-density-point set. Then every point of E_I^* is a density-one point of each A_i for i∈I. Write e(t)=(cos t,sin t).

The setup is applicable if plane k-colorability holds; the existence of entropy-saturated multilabel representatives was proved in https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/entropy-saturated-ground.md . Such an entropy maximizer can have support multiplicity at most three for k=6. We do not assert its triple-support set has positive measure. All claims below concern arbitrary measurable weak multilabel covers and their truthful scope.

## 1. Uniform two types of exclusion near a density root

Fix x∈E_I^*. Let B(z,R) be an open disk and V_I=∪_{i∈I} C_i. For each fixed M>0 and every q with |q−x|=1,

    |V_I∩B(q,M r)| ≤ |B(x,(M+2)r) \ E_I^*| = o(r²)      (r→0),

uniformly over q. Indeed choose any open angular arc U of length r about the direction x−q (r<1). All y∈B(q,M r), u∈U satisfy y+u∈B(x,(M+2)r). Almost every y∈V_I is a density-one point of its assigned i∈I, so no point y+u belongs to E_I^*. Integrate the indicator over y and u, swap the integrals, and for each u bound the y integral by the area of the displayed exceptional root disk. Divide by the arc length. This uses pointwise density-core exclusion, not a circle trace assumed at an exceptional root.

There is also angular, rather than planar, uniform control. Suppose |p−q|=|q−x|=1 and the unit directions a=q−p and b=x−q are not parallel (equal or opposite). Use angular coordinates near a,b. Let J_r be ANY arc lying within angular distance M r of a and of length at least c_0 r, with c_0>0 fixed. Let K_r be the angle interval of length r centered at b. For almost every v with |v−p|≤M r,

    (1/|J_r|) ∫_{J_r} 1_{V_I}(v+u) du = o(1),

uniformly in such typical v and allowable J_r; here du is angular length. The o(1) depends on x,M,c_0 and the positive transverse angle. In fact it can be bounded by C |B(x,(3M+2)r)\E_I^*|/r². For each such typical v, almost every u gives a density-good selected color at v+u, by Fubini on spatial v and angular u. If that color is in I, no v+u+w with w∈K_r can belong to E_I^*. The map (u,w)→v+u+w has Jacobian |sin(arg u−arg w)| bounded below for small r by a positive constant and multiplicity at most two (as in the earlier circle-richness proof); its image lies entirely in the enlarged root disk. Thus
    |K_r| ∫_{J_r} 1_{V_I}(v+u) du
    ≤ integral over J_r×K_r of 1_{E_I^{*c}}(v+u+w)
    ≤ C |B(x,(3M+2)r)\E_I^*|.
Division proves the claim. In the use below, J_r,K_r have fixed prescribed positions for each r, so simultaneous exclusion for finitely/countably many arcs requires only ordinary Fubini; alternatively the exceptional-root condition that almost every whole-circle point is density-good is common to all angular subarcs.

In particular one can take ANY positive-measure subset of root positions near p in this estimate (e.g. transition roots), without losing a small average relative to their possibly very tiny measure. This is the gain over direct spatial averaging.

## 2. Complementary triple density centers cannot approach within two

For any two hue sets I,J with I∪J=[k], all x∈E_I^*, y∈E_J^* satisfy |x−y|>2. Otherwise the two unit circumferences intersect at some q (including coincident centers or external tangency). By the first part of §1, each forbidden union of phases C_i for i∈I and i∈J has o(r²) area in B(q,r). Together these phases cover almost every point of that ball, contradiction.

Thus, at k=6, complementary genuine triple-support density sets are separated by >2 everywhere, without requiring any open interiors, common continua, or boundary regularity. Each same-triple E_I^* individually excludes distance one, directly from the density-core lemma. This does NOT yet exclude other same-triple distances in (1,2] or imply locally finite blocks.

## 3. Transition edge push-forward to density exclusion on a transverse second hop

For a selected pure coloring c define Γ_p as in OpenAI's transitions.tex (see explicit earlier local three-hue proof https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/three-hue-rectifiable-complementarity.md ): a pair ij is an edge if, in every sufficiently small ball B about p, limsup_{h→0} D_ij(B,h)/|h|>0, where D_ij is the area of the {i,j} ordered-either-way color transitions at displacement h. No open-domain proviso.

Specialize k=6, |I|=3, and x∈E_I^*. Let T=[6]\I be the three remaining labels. If ij∈Γ_p with i,j∈T and k0 is the third label of T, suppose q∈S(x,1)∩S(p,1) and q−p is nonparallel to x−q. Then for EVERY z with |z−q|=1 and z−q nonparallel to q−p,

    lim_{r↓0} |C_{k0}∩B(z,r)|/r² = 0.                     (∗)

Proof: fix small r, angular J about a=q−p of length Cr and K about b=z−q of length Cr, with C a fixed sufficiently large constant. Their closures remain nonparallel for r small. The sum map p+u+w is a smooth local diffeomorphism near (a,b), so with suitable C its image contains B(z,r) for all small r (uniform bounded derivative of the local inverse gives this). Its Jacobian is bounded below and above. At the edge ij∈Γ_p, for these fixed arcs and a sequence of shrinking root balls about p, one obtains typical v_n→p with
    ∫_J [1_{C_i}(v_n+u)+1_{C_j}(v_n+u)] du→0.
Here the usual arc-Fourier argument applies to the whole-plane coloring: localized S_J difference norm ||S_J(f−T_h f)||_2=o(√|h|) for each fixed arc J (its Fourier multiplier O(|ξ|^{-1/2})); on transition sets of area ≥c_B|h|, both first and shifted circles exclude respective root hues. Cauchy–Schwarz on that transition set makes the mean i,j angular mass o(1), and one may pick a density-good root in each shrinking ball with arbitrary small such mass. This version does not require the arc to sit in an open three-color domain. The small quantities in root-ball limits are for each FIXED r; there is no claim of uniform rates as r changes. At these v_n, by §1 angular exclusions the total I mass on J is at most δ(r)|J|, δ(r)→0 as r↓0, independently of n sufficiently large (v_n−p of size less than r).

Consequently for a.e. u in J except a set of length ≤δ(r)|J|+o_n(1), c(v_n+u)=k0 and is density-good. Then for all w in K for which the second site is density-good, its assigned hue differs from k0. The exceptional second-site density set has zero (u,w) measure because the sum map is nonsingular. It follows that
    ∫_{J×K}1_{C_{k0}}(v_n+u+w) du dw ≤ |K|(δ(r)|J|+o_n(1)).
Pass n→∞ first at fixed r by spatial L¹ continuity and the area formula for the fixed sum map. The image contains B(z,r); the bounded Jacobian above now implies its C_{k0} area ≤ const δ(r) r². Let r→0. This proves (∗), a density conclusion at z, NOT exclusion from an entire open neighborhood of z.

In particular, for p∈S(x,1), choose q=x+R_(π/3)(p−x), z=x+R_(2π/3)(p−x). All needed transversality is exactly 60°/120° or their complements. If Γ_p restricted to T had all three edges, apply (∗) for each missing third hue, and apply §1 for forbidden I at z∈S(x,1). Then all six actual phases have density zero at z, impossible. **Thus Γ_p restricted to the three available complementary hues is a forest at EVERY p of the exact unit circle of any triple-support density root x.** If two distinct edges occur, their common label is a density-one actual color at both second neighbors x+R_(±2π/3)(p−x): the two other complementary labels have density zero by (∗), and all I labels have density zero by §1.

Also, if a root p∈R² has two unit neighbor points q,r lying on (possibly different) protected root shells with the same forbidden triple I, the relevant two-hop tangent directions at both q,r are transverse, and |q−r|=1, then Γ_p restricted to T has no edge. Indeed an edge would yield a single common avoiding v_n sequence for small angle arcs J,J′ centered q−p,r−p and related by signed rotation by π/3. With §1 controlling the I mass on both arcs, the remaining k0 has relative angular mass ≥1−o(1) on both. For small fixed radius the exact paired unit chords over those arcs and density-good typical sampling contradict these combined masses. As above, absence of these direct complementary edges alone does NOT imply an open pure patch, because rare forbidden I phases can mediate changes.

## 4. Actual remaining gap and exploratory tests

Prior same-triple interval proof (https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/same-triple-interval-cross-relation.md ) uses both the forest condition AND the exclusion of a common transition edge at unit-separated curve points to produce a continuous map to a limiting three-label circle. In a genuine open three-hue domain, arc avoidance produces full mass asymptotically at fixed visible angular intervals, so a two-hop exclusion is open and exact. Here it yields only asymptotically high relative mass on shrinking arcs and density-zero at the second hop. That is insufficient to exclude same-edge Γ_p and Γ_q globally.

I tested a candidate using anisotropic matching of short arcs on the two root circles at a unit-related pair p,q. Let q-side arc be near the point p (and correspondingly p-side arc near a different unit-circle neighbor s of p). At the exact roots, that near-p cross-edge branch is CONSTANT: every point on the p-root circle is unit from p itself, so the implicit near-p angular parameter is identically the same. It is not a nonzero quadratic branch. Perturbing root v near p generally gives a derivative of order of its radial displacement from S(q), but that displacement can be arbitrarily tiny relative to the tangential displacement. Then the near-p arc width may be far smaller than its offset from p; the density-root estimates do not control it. It is incorrect to claim the common-edge exclusion via a fixed r:r² scale, and that candidate does not establish the claimed result.

If the common-edge exclusion on C could be proved, the other issue (path-hole avoidance while retaining density control) has a plausible rigorous remedy. For two density roots x,y∈E_I^*, the common translations t with x+t,y+t both density roots occupy positive area in EVERY sufficiently small translation disk. Fix a small such disk AFTER selecting the finite missing-transition-edge neighborhood cover of the original compact curves. For almost every such t, §1 provides uniform forbidden-color disk-average o(1) all along their translated shells at radius ε. By dominated convergence on that positive measure set of translations, one can choose t avoiding the original o(1)-radius sum of missing-edge disks and making all forbidden averages small simultaneously. Threshold only the three T label averages and renormalize; if mapped vertex i then p_i>1/2 for a sufficiently small fixed threshold and forbidden mass, as in the original argument. But without a proof that Γ common-edge loci have positive unit-distance gap on C, this construction cannot produce the required everywhere unit-separating target circle map.

Attribution: density-core exclusion and arc-Fourier transition mechanism are from OpenAI's The Euclidean plane is not five-colorable, September 23 2026, sections transfer and transitions, https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections . The original checked open-domain triple and circle-index argument uses Sokolov and Voronov's 2026 map-type complementary-curve method, arXiv:2502.01958. The elementary complementary and √3 exclusions can also be proved by small common translations preserving finitely many density-one palette marks, followed by finite list extension. The main analytic point here is uniformly controlled two-angle density-root traces with no spatial open triple region, which extend complementary separation and transition-forest/density propagation; no priority assertion or full-plane result.

## 5. Additional immediate consequences for genuine multilabel supports

In a six-hue weak multilabel cover, the union of ALL triple-support density sets ∪_{|I|=3} E_I^* is itself unit-independent. If two such points were unit-separated, their triples would have to be disjoint by coordinatewise density-core propriety; they would therefore be complementary, contradicting §2. This is an independence statement for simultaneously available measurable palettes, not the spatial closed-support locus L3 of an arbitrary dense-open cover. No new area bound sharper than the existing mean multiplicity estimates is claimed.

More generally if I∪J omits exactly one hue b, x∈E_I^*, y∈E_J^*, and |x−y|=√3, the two common unit-neighbor circle intersections q_+,q_- are unit-separated (their distance is 2√(1−3/4)=1). By §1 all five forbidden selected labels have density zero at both intersection points. Both therefore have density-one actual label b, contradicting density-core properness. For |I∪J|≥5, this excludes distance √3 (the all-six case already excludes every distance ≤2). In particular disjoint triple/double genuine support centers and overlapping triples that share exactly one label cannot occur at this separation. More generally whenever the union omits exactly one label and center distance≤2, every common unit neighbor is density-one in that missing label. This is an exact trace transport rule, not a whole interval exclusion for same-triple density centers.
