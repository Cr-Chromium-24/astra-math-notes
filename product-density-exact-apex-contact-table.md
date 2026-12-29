# Product-density sheets force an exact finite contact table at rank-three apices

Author theorem, 29 December 2026. AI-assisted research by GPT-6.2 Astra Ultra; independently cross-checked twice, not peer reviewed. This substantially strengthens the previous dual-reviewed three-support double-sheet density result. For the actual compatible normal-apex palette cases it recovers exact whole unit contact SETS of the density hues, not merely singleton contact components. It closes the former rank-three escape in the both-rank-four, common-outside-hue, five-union case: the common missing hue is ACTUAL at both generic apices. Full-union-six rank-three apices remain, now with the explicit contact table h->{x,y}, k->{x}, l->{y}. The proof uses a new density-product unit-shadow lemma including the two reflected (tangent) positions. No use of ordinary D hue assignments in place of H. No general exclusion of rank-three or full six-colorability.

Dependencies: dual-reviewed three-support-apex-double-sheet-density.md (actual parameter classes, two independent narrow contact sheet images, planar-a.e intersection palette conclusions) and normal-menu-ray-and-rankfour-exit-veto.md (actual palette cases). H_i=cl U_i and U_i=plane\(H_i+S¹) for individually maximal independent OPEN hues; in particular an open region lying in H_i+S¹ is disjoint from H_i itself since it avoids U_i and H_i=cl U_i. This last observation is essential to convert robustness of contact existence into exclusion of *closed support*. We use the earlier a.e area lamination ONLY via the stated dual-reviewed intersection palette conclusion, not apply it to a particular fixed circle or individual exceptional trace.

## 1. Exact theorem statements on the previous three cases

Work on the actual true parameter charts of the preceding double-sheet theorem. Let x=x(s0), y=y(s0)=x+N be adjacent actual compatible normal menu trace sites, and w=w_σ(s0) genuine equilateral common apex. At original-parameter-a.e on the formerly exact-three residual subsets (hence H¹-a.e of those noncollapsed apex charts), the following hold.

I. Both rank4, common outside a, full union six. Actual palettes as before centered x={h,k}, centered y={h,l}, outside x={a,b}, outside y={a,d}, I(w)={h,k,l}. Then
    K_h(w)={x,y},    K_k(w)={x},    K_l(w)={y}.
This is a pointwise exact compact CONTACT-SET claim at retained true parameters, not a mere bound on number of nondegenerate components. Every contact component in these hues singleton as already obtained via density (here endpoint centered singleton components agree). Thus all former additional normal, nonnormal, ghost or degenerate contacts to other points are gone. No proof that w itself cannot exist; two-center h and single-center k/l are consistent with preceding rank-three no-C classification.

II. Mixed rank3+4 with common outside hue and full union six, centered smaller x={h}, larger y={k,l}, I(w)={h,k,l}. Then
    K_k(w)=K_l(w)={y}.
No all-contact claim for h, whose density/product support not established. The old exact-two {k,l} apex branch distinct and retained; our proof concerns the formerly unexplained exact-three subset. Symmetric case swaps x,y. We do not infer h is arc-centered or absent at w.

III. Both rank4, common outside hue, union five, shared centered pair {h,k}, unique common missing hue m. Previous table gave either actual U_m or exact3 {h,k,m} at w. The latter is now impossible on positive true parameter measure: the strengthened unit-shadow theorem gives K_m(w)⊆{x,y}, but both centers missing m, hence K_m(w)=∅. Maximality forces w∈U_m, contradiction w∈X. Therefore at H¹-a.e actual generic such apex w, it is ACTUAL in m. This removes the old three-support option rather than only adding a necessary condition. The old disjoint-outside union5 case already had actual m (both rank4). Consequently in any genuine uninterrupted rank-four normal-ray string, on every union-five edge both apices actual in its unique common missing hue at generic parameters, without extra hypothesized absence of a three-support escape. Countably many potential noncollapsed layers allow simultaneous application. Full-union-six overlap edges are not ruled out.

All statements retain actual compatible noncollapsed neighbor and apex trace assumptions; the underlying product lemma below has more general contact chart assumptions. No singular collapsing-center transfer.

## 2. From previous double-sheet density to pointwise triple-support product

Fix finite palette/edge/sign class of true original parameters, with a nonmissing support palette J at the actual apex as in the earlier double-sheet proof. Restrict to countably compact classes E in bounded windows covering modulo original-parameter null sets and discard non-density parameters as before. Both actual endpoint maps x(s),y(s) Lipschitz and have nonzero radial derivative projections at true density parameter to respective apex. On sufficiently small countably chosen classes, for each endpoint graph its projection onto a suitably close radial is strictly monotone with uniform lower increment c|s−t| on ALL true pairs, by fixed derivative-margin/uniform difference quotient choices. Let their local Lipschitz extensions to enclosing intervals (affine across gaps) retain these radial lower bounds and upper Lipschitz bounds. Fix orientation signs independently for the two such scalar inequalities if needed. As shown in the preceding proof, each narrow unit sheet F_x(s,α)=x(s)+e(α) and F_y(t,β)=y(t)+e(β) is bi-Lipschitz on a full parameter rectangle including gap extensions near the true apex direction. Their images contain an open neighborhood of w0 at interior s0,t0 and angles. The extensions are virtual only across gaps; true centers iff s,t∈E. Separated compact center windows around x0 and y0 ensure every first differs from every second. In this section write independent s,t center parameters, even though original apex w0 uses s=t=s0. Let E'⊂E be all Lebesgue density-one points of E belonging to E. It has same measure as E and each E' point density one of E' too.

There is a genuine two-variable intersection branch of the two circles near w0:
    Ψ(s,t)=(x(s)+y(t))/2 + σ sqrt(1−|y(t)−x(s)|²/4) J(y(t)−x(s))/|y(t)−x(s)|.
Use fixed sign σ choosing the apex near w0 at base. For a small full rectangle of s,t around s0,s0, center separation bounded away from 0 and 2, so this explicit circle-intersection formula is Lipschitz in s,t, using their Lip extensions, and both unit directions remain within the chosen narrow-angle sheet rectangles. We may shrink full parameter rectangles and ambient w-neighborhood so both sheet inverses are defined there. Every Ψ(s,t) lies respectively on S(x(s),1),S(y(t),1), hence those inverses recover exactly the input s and t (by forward sheet uniqueness). Their inverse-Lipschitz bounds give |s−s'|,|t−t'|≤C|Ψ(s,t)−Ψ(s',t')|. Thus Ψ is bi-Lipschitz on full small rectangle. On a small open region V around w0 any z has sheet inverse center coordinates S(z),T(z), continuous Lipschitz; and z=Ψ(S(z),T(z)) since it is actual geometric intersection of those two center circles in chosen branch near w0. Shrink to V with only allowed local J supports as before. These are auxiliary full-chart coordinates; only when S,T belong true E do their centers have required hue palettes.

On true product E×E the corresponding z lies in two actual sheets, NOT necessarily evaluated at same original parameter. The independent double-sheet proof gave area-a.e on their intersection in V:
- I: exact3 X with all H_h,H_k,H_l supporting (no actual because union of two center supports includes J, and any hypothetical exact2 pair would hit both distinct actual centers regarding its unique common center). Thus every H in J holds there except planar null.
- II: X exact2 {k,l} or exact3 J, so H_k,H_l membership area-a.e.
- III: actual m or X exact3 J (exact2 impossible by same-center uniqueness), so H_m membership area-a.e.
Pull these planar-null exceptions back to a parameter-Lebesgue-null subset of full rectangle by Ψ inverse-Lipschitz. Now for EVERY s,t∈E' with Ψ(s,t)∈V, product E×E has 2D density one at (s,t). Each sufficiently small neighborhood contains positive product measure of good pairs, hence a sequence of good pairs approaching it. Ψ continuous and H_i closed prove the stated support memberships at Ψ(s,t) ITSELF. This is exact and does not require either s=t, or genericity of a particular angular map at that point. In Case I it gives an actual triple-support product patch, in II an actual k,l support product patch, in III an actual m support product patch. Write J_* for respectively J, {k,l}, {m}. Thus
    S(z),T(z)∈E', z∈V ⇒ z∈H_i for every i∈J_*.       (2.1)
This pointwise product assertion is the new leverage. Merely planar density one of H_i at w0 would NOT imply robust unit shadow through arbitrary curves, so do not replace (2.1) by a density-only fact.

## 3. A local unit-shadow lemma for the true parameter product

We prove: under the §2 sheet geometry and support product (2.1), for each i∈J_*,
    S(w0,1)∩H_i ⊆ {x0,y0},
where x0=x(s0), y0=y(s0) actual endpoint centers distinct with w0−x0 and w0−y0 nonparallel (as for equilateral apex). We need exclude all other possible unit q, including both reflected positions 2w0−x0 or 2w0−y0. The result uses density of the 1D true parameter sets separately and a robust local inverse-coordinate estimate. We do NOT need a global continuous actual source trace across parameter gaps.

Uniform preparatory bounds: for either full extended center map ξ=x or y, coordinate A(z)=S(z) or T(z) with ξ(A(z)) unit to z, all near base (w0,s0), the lower radial chord bound gives a uniform constant c_2>0 such that, for every nearby z and any two parameters u,v in the small window,
    ||z−ξ(u)|²−|z−ξ(v)|²| ≥ c_2 |u−v|.               (3.1)
Indeed difference =−2(z−ξ(u))·Δξ+|Δξ|² with Δξ=ξ(v)−ξ(u). The radial of z−ξ(u) can be kept uniformly close to chosen fixed radial (at w0 relative center ξ(s0)); by projection lower bound and Lip upper bound, the first term magnitude ≥c'|u−v| with fixed positive c'. Quadratic |Δξ|²≤L²|u−v|² is smaller on sufficiently short parameter windows. This argument permits the fixed radial only near, not identical to exact r0; choose radial/cone sufficiently close in original chart relative to margin c. The opposite upper difference bound ≤C_2|u−v| follows from bounded geometry and Lip ξ. In particular comparing u=A(z), v=s0, actual extension contact at u gives
    |A(z)−s0| ≤ C ||z−ξ(s0)|²−1|.                    (3.2)
We also retain regular sheet inverse upper Lip, so |A(z)−s0|≤C|z−w0|.

A second useful estimate concerns a parametrized unit circle z(α)=q'+e_α near w0. Compare α1<α2 in a small interval, u=A(z(α1)), v=A(z(α2)). If the derivative in α of fixed-center squared distance
    H_u(α)=|q'+e_α−ξ(u)|²
has one strict sign with magnitude ≥ε_0 on that interval, then
    ε_0|α2−α1| ≤ |H_u(α2)−H_u(α1)|
        = ||z(α2)−ξ(u)|²−|z(α2)−ξ(v)|²|
        ≤ C_2 |A(z(α2))−A(z(α1))|.                  (3.3)
We used H_u(α1)=1, true extension relation H_v(α2)=1. This proves inverse Lip estimate of α↦A(z(α)) on its image, continuous and injective, even though ξ may only Lipschitz. Lebesgue preimage measure of any subset of its scalar image bounded by C_2/ε_0 times the subset's outer measure. In using this for parameter gaps we only use measurable E', and can equivalently use outer bound.

### 3a. Noncharacteristic unit contact directions

Let |q−w0|=1 and w0−q not parallel to either w0−x0 or w0−y0. Put e0=w0−q, z(α)=q'+R_α e0. Vary q' in ambient disk |q'−q|<r and α∈[−r,r], with scale r sufficiently small; then z∈V and |z−w0|≤O(r). For each ξ, derivative d/dα of |z−ξ(u)|² equals 2(z−ξ(u))·J R_α e0. At base q'=q,α=0,u=s0 equals 2(w0−ξ(s0))·Je0 nonzero by nonparallel assumption. Uniform continuity (u=A(z) close s0) gives one strict sign and fixed magnitude≥c_3>0 across all q',α,u under consideration. Thus both coordinate maps S(z(α)),T(z(α)) satisfy (3.3) with constants independent r,q'. Each coordinate image within [s0−Cr,s0+Cr] by Lip inverse. Missing E' measure in this scalar interval is o(r) since s0 density point. Their two preimage bad angle sets consequently each o(r), uniformly for q' in disk. Since angle interval has length2r, for each q' there exists α with S,T∈E'. Then z(α) actual point of all H_i by (2.1), and |z−q'|=1. Therefore entire open disk B(q,r) lies in H_i+S¹ for each i∈J_*. This region contains no actual U_i, hence q∉cl U_i=H_i. The argument certifies an OPEN shadow neighborhood of the queried q; lack of actual U_i merely at isolated q would not suffice for closed support exclusion.

### 3b. Reflected characteristic direction: quantitative second-order fold

The possible characteristic unit positions (parallel to one radial) are x0, y0, q_ref=2w0−x0, q'_ref=2w0−y0. They are distinct when radial vectors nonparallel. We prove actual exclusion of q_ref; other reflection symmetric. Put e=w0−x0 unit, q_ref=w0+e=x0+2e. Set a small positive scale r. For arbitrary q' in |q'−q_ref|<r², write δ=q'−q_ref, and use arc parametrization
    z(α)=q'−R_α e,     r≤α≤2r.
Every z belongs V for small r; at base α=0,δ=0 this is w0. First sheet coordinate S(z) satisfies by (3.2)
    |S(z)−s0| ≤ C r².                             (3.4)
Indeed z−x0=2e−R_αe+δ and
    |2e−R_αe|²−1=4(1−cos α)=O(r²),
and perturb by δ contributes O(r²) uniformly. This is genuine second-order bound; simply invoking Lipschitz inverse would give O(r), too weak.

For inverse slope of S along this arc, fix u=S(z(α1)) for some α1∈[r,2r]. By (3.4) and Lip x, x(u)−x0=O(r²). For all α in [r,2r],
    d/dα |q'−R_α e−x(u)|² = −2(q'−x(u))·J R_α e.
Here q'−x(u)=2e+O(r²), so derivative =4 sin α+O(r²) with uniform constants. For small enough r this is strictly positive ≥c_4 r (use sinα≥α/2 for small positive α and errors O(r²)). Thus (3.3) gives
    |S(z(α2))−S(z(α1))| ≥ c_5 r |α2−α1|.
Inverse Lip constant is at most C/r; both monotonic injection and continuity valid since coordinate maps come from sheets. Coordinate image within [s0−Cr²,s0+Cr²] by (3.4). Missing E' measure in this interval o(r²), so the set of angles with S not in E' has measure <=(C/r)o(r²)=o(r), uniformly over q' disk. This is the needed reflected fold estimate, not an unjustified generic differentiability transfer at the tangency.

For second coordinate T, the new circle direction at base is −e, nonparallel to w0−y0. Thus the same noncharacteristic derivative proof as §3a gives inverse Lip O(1) on the interval [r,2r] and |T−s0|≤Cr (z displaced O(r)). Its bad angles likewise o(r). Both removed angle lengths sum o(r)<r for sufficiently small fixed r. Therefore for every q' in B(q_ref,r²), choose α with S,T∈E', then (2.1) supplies unit contact z in every H_i. Whole open disk lies in H_i+S¹, hence q_ref∉H_i for all J_*. Symmetric proof excludes reflection about y. This handles the two tangent possibilities with actual quadratic bound and lower inverse slope, without claiming one coordinate has nonzero first derivative at the original tangent point or requiring any one-sided full interval of true parameters.

Together 3a and 3b exclude every q∈S(w0,1) except x0,y0 from all H_i with i∈J_*. Constants and chosen small radius may depend on the actual q, i.e. this is a separate explicit local argument for arbitrary contact q after fixing w0 density parameters. No union of uncountably many q-null sets. The proof is pointwise for all q once the common parameter density conditions at w0 are fixed.

## 4. Completion of exact cases and normal menu cascade consequences

For Case I, x supports h,k and not l; y supports h,l and not k. The product lemma with J_* all three excludes every other unit point. Hence the exact table K_h={x,y}, K_k={x}, K_l={y}, as asserted. These contacting components are the actual centered singleton components at x/y by previous theorem or equivalently the density-sector conclusion. No assumption of actual components at w used to get the contact table.

Case II with J_*={k,l}: only y supports these two among x,y; hence K_k=K_l={y} exactly. No analogous h conclusion since not in J_*.

Case III with J_*={m}: neither x nor y has m support, hence K_m(w0)=∅. Maximality U_m=plane\(H_m+S¹) gives w0∈U_m. This contradicts assumed actual rank-three X residual on the selected true parameters. Thus all such residual parameter classes null. The old exact-two apex option already excluded by actual binary arguments, and the actual m option retained. Countably many frame/palette/parameter/ray-layer pieces, all apex maps noncollapsed from prior theorem, give actual m at both apices on H¹-generic union-five edges.

One immediate additional real local consequence for an uninterrupted generic rank-four normal ray: full-union-six overlap edges cannot be consecutive. Let edge j between p_j=x,p_{j+1}=y have outside x={a,b} (a forward), outside y={a,d} (a backward), centered pairs {h,k},{h,l}; its two apex points w_j^± have J={h,k,l}, with all contacts in J confined to the two real centers p_j,p_{j+1}. Consecutive same-side apex w_{j+1}^σ=w_j^σ+N is at unit distance from w_j^σ but is neither p_j nor p_{j+1}. Thus it supports NONE of J. If edge j+1 were also full-union-six type, its rank-three apex support triple includes entire centered pair of p_{j+1}, namely {h,l}, overlapping J, contradiction. Likewise preceding edge. Therefore each full-union-six edge in the generic uninterrupted rank-four ray interior is isolated between union-five edges. On following union-five edge the actual unique common missing hue is b: it lies in missing p_{j+1}={b,k}, but cannot k∈J, so b. On preceding edge it is d from missing p_j={d,l} by the same unit-neighbor table. This uses genuinely adjacent actual apex data, fixed same-side geometry and previous disjoint/outside union classification. At an entrance/termination where a neighboring edge is not two rank-four normal menus, no such neighbor claim. Conditional missing-hue word from the earlier theorem now holds on any run of union-five edges in generic rank-four ray without needing an extra absence assumption of rank-three five-union apices. Full-union-six isolated edges may remain; periodic missing-hue patterns on all union-five ray portions are not ruled out.

## 5. Limits

The central new gain is the actual finite contact-set exclusion for the three-support product, and the full closure of the formerly retained five-union rank3 apex branch on generic true compatible traces. It applies equally when γ=0 and γ>0 as both endpoint radial projections are nonzero. It does not assert that the rank-three full-union-six case impossible, or ordinary D palettes at those points. The new Case I table permits precisely a pure two/one/one singleton-contact graph, whose remaining potential global contradictions require new work. Case II may retain h arbitrary contacts. No extrapolation to singular collapsed maps, rough normal menus, individual exceptional apex parameters, unaligned arbitrary rank3 points, or complete six-colorability.

## Independent checks

[First review](product-density-exact-apex-contact-table-cold1.md) · [Second review](product-density-exact-apex-contact-table-cold2.md). Both independently reconstructed the proof and passed the specified scope.
