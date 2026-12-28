# A symmetric five-petal cap flex with sharp blank coefficient 9.333896619 Δ²

Author manuscript, 29 December 2026 Beijing. Stronger construction following the balanced outer-cap manuscript. It is not a complete radius enlargement: the blank remains positive. We freeze this in combination with the earlier manuscript so its exact local cap argument need not be duplicated in full. The coefficient below is about one fourteenth of the sharp blank coefficient 131.796735 Δ² for the older single inner wedge, and one fifth of the single outer-cap-pair flex's 46.669483 Δ².

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Exact simple symmetric motion (no higher-dimensional IFT assumed)

Use the reference points, cells, old owner convention, exact old inventories and same S-inward angular perturbation from `flower-balanced-outer-caps-sharp.md` §§1–2. Put R(t)=√(R0²+t), Δ=R(t)−R0, s=sin18°, c=cos18°, X=r+τc as there. All P_i and T_i now stay **fixed at their reference positions**, as do all Q_i,q_i. For U_0(t), take the local intersection of the circle of radius R(t) centered at the origin and the unit circle about T0, continuing the old U_0=(X,1/2). These two reference circles intersect transversely: their radial normals (X,1/2) and (c,−s) are not parallel, with cross product −Xs−c/2<0. The local solution is smooth and real for small signed t by the ordinary two-equation IFT, or directly by the circle-intersection formula. Define L_0(t) by reflection in the horizontal axis, and rotate by i·72° to get U_i,L_i. Reflection sends T0 to T4, so each corresponding U_iT_i and L_iT_(i−1) distance stays exactly one.

Consequently we preserve exactly the needed 25 of the old 30 core bars (the five P–P diagonal bars, ten P–T bars, and ten T–U/L bars), plus all ten new outer radii. The only omitted bar constraints are the five U_iL_i. Use W_i(t) radially on the enlarged disk circle, and S_i(t),s_i(t) moved inward by √t as in the earlier theorem. This makes all S_iL_i and s_iU_i contact lengths strictly smaller, because the first-order angular movement dominates the O(t) exterior cap movement, with the strict old directional signs already verified for the balanced cap construction. All arcs retain their old unit P-centres except the outer arcs on R(t); all continued edges retain the old embedded map and owners by the previous distinct outgoing tangent-ray argument.

Write ℓ=|U_i(t)−L_i(t)|, independent of i. Differentiating the two circle conditions at t=0 gives

    c U_x'(0) − s U_y'(0) = 0,
    X U_x'(0) + (1/2) U_y'(0) = 1/2.

Since ℓ=2U_y(t), its derivative is

    κ = 2/(1+2X tan18°) = (3√5−5)/2 = 0.85410196624968...

The exact algebraic identity is checked by the companion verifier. In particular ℓ=1+κt+O(t²)>1. This is exactly one fifth of the single-pair flex derivative λ, but here obtained directly from an actual symmetric circle solution, not from adding linearized nonsymmetric motions.

## 2. Every unchanged closed-cell same-hue bound and owner

The same finite candidate stability proof in the balanced manuscript §2 applies on the whole enlarged disk except potentially the five O_i/O_i within-cell diameters: the old reference nonanchor stationary exclusion and exact full endpoint/anchor inventories are used unchanged. All interior unit arcs retain their exact P-centred property; the central same-hue body C and its five C/O_i contacts are handled by the same normal cone proof (indeed the P pentagon is now fixed). S_iL_i and s_iU_i are shortened, and no lower same-hue bound ever used those. Every remaining old unit endpoint pair is exactly retained except the five deleted ones. The new exact verifier independently checks all 30 core old unit bars, and verifies that each deleted U_iL_i edge participates among same-hue closed-cell endpoint pairs solely in O_i/O_i, including checking all rotations and all cell pairs tested. Thus there is no new distinct-cell same-hue separation problem even between different O_i cells. Nonanchor candidate limits, coalescing-centre cases and old equality owners are covered precisely as in the prior cap proof, using its already audited complete-reference prerequisites.

In each O_i/O_i, the only limiting possible defects have the same three contact types U_i/L_i, U_i/s_i, L_i/S_i. The latter two remain strictly shorter at their moved marks, and the four strict local inward derivative inequalities in §2 of the balanced manuscript (and reflection/rotation) exclude their entire fixed small contact neighbourhoods. Compactness reduces the only remaining bad pairs to opposite caps of the same petal. These arguments are uniform over the five petals, a finite set.

## 3. Simultaneous five balanced cuts and actual recolouring

At each petal put e_i=(U_i−L_i)/ℓ and h_i=(e_{i,y},−e_{i,x}). Take a_t=(ℓ−1)/2+t^(3/2). From each O_i remove only original O_i-red-owned points with either inward depth from U_i or L_i less than a_t. The exact local strict-depth and diameter argument of §3 in the balanced manuscript is valid with κ instead of λ: each cut lies within the corresponding B(U_i,100t) or B(L_i,100t), each opposing-cap pair retained in O_i has distance strictly smaller than one because (ℓ−2a_t)²+O(t²)<1, and every other contact is safely handled by §2 above. All other old assignments are preserved.

In the removed upper O_i interiors use the strict point-versus-closed-cell safe-distance tests for the hue of F_i, and in the removed lower O_i interiors use those for G_(i−1). Their limiting safe half-cones are unchanged from the balanced manuscript §4. Each continued T_i stays exactly unit from U_i and T_(i−1) exactly unit from L_i; the strict other-cell minima for those replacement hues persist. The proof of strict safety in the chosen direction from the whole old same-hue cell family is unchanged. All colour permutations under the 72° rotations are the old ones: red is fixed and each rotating non-red hue adds 2 modulo five.

It is important that simultaneously added colour patches do not interact adversely. In the same petal, the upper new hue is 1+(2i+3 mod 5) and the lower is 1+(2i+2 mod 5), different colours. Inside a single new cap patch its diameter is at most 200t<1. For every two different petals, **every pair of their old upper/lower cap vertices has strictly greater than unit distance**. This is checked in the exact verifier for all 40 different-petal unordered cap pairs (and all five same-petal pairs are exactly unit and have distinct replacement hues; the five pairs of same replacement hue are included among the 40 strict ones). Since there are finitely many such pairs, their distance has a common strict positive gap above one at t=0. All new points lie in the O(t) cap balls, and the moved centres converge to the old points. Thus every new point in any cap and every new point in a different petal's cap are strictly farther than one for sufficiently small t, not just their cap vertices. This proves full pointwise compatibility of all ten replacement patches and the entire retained old map.

Boundary owner points removed from the original red cap may be left blank, and newly added points may be restricted to old O_i interiors; any such boundary losses have zero area.

## 4. Sharp total area, with simultaneous lower bound even under arbitrary cap surgery

Let w=tan18°+1/(2X). All ten removed/recoloured sets lie inside the ten indicated radius-100t balls, which are pairwise disjoint with positive separation for small t. The balanced manuscript §§4–6's upper indicator argument now gives each cap the limiting missing triangle in its moving coordinates:

    0<d<κ/2,    −tan18° d < x < d/(2X).

Each has area wκ²/8 after scaling by t². Summing the ten gives total missing area

    (5 w κ² /4+o(1))t²
       = (5R0² w κ² +o(1)) Δ²
       = (9.333896619164928...+o(1)) Δ².

This equality is a limit for the explicit retained-red strip plus strictly safe replacement patch construction, not a numerical estimate. The coefficient is between 9.3 and 9.4 by exact sign tests.

For sharpness, consider arbitrary proper partial colourings of the enlarged disk, required to preserve **all originally assigned colours of this symmetric moving map outside the union of the ten balls**, with arbitrary recolourings, blanks, and measurable or nonmeasurable assignments permitted inside. The true exterior blockers in §5 of the balanced manuscript persist: the strict interior witness paths can be chosen compactly within the old cell interiors, hence away from all ten reference cap vertices simultaneously (they are boundary vertices). The same holds for the local F_i/T_i or G_(i−1)/T_(i−1) blocker paths, taken in a fixed small neighbourhood of the corresponding T vertex, disjoint from all cap balls. Thus in each complementary cap wedge the only possible hue remains red, or blank, although all ten cap balls are allowed to change.

For each petal independently, apply the exact unit-edge matching from balanced §6 with κ in place of λ. For compact subregions of

    M = { (x,d): 0<d<κ,
                  −tan18° min(d,κ−d)<x< min(d,κ−d)/(2X) },

the two actual disk interior points U_i+t(x h_i−d e_i) and its translate by −e_i are both in the exterior-blocked wedges of the opposite caps, and are at distance exactly one. Therefore their union must lose at least one endpoint of every matched pair. The translation and outer-measure argument gives liminf missing outer area within that petal's two cap balls at least wκ² t²/4. More precisely, each compact subregion gives its area lower bound for all sufficiently small t, uniformly in the choice of partial colouring; for the finite five petals take the minimum of those thresholds and sum. The ten balls have positive pairwise separation, so outer measure is additive across the ten physical subsets. Exhaust M by compact subregions to get a total liminf at least 5wκ²/4 after division by t². This matches the upper coefficient exactly, without assuming the new red portions connected or requiring diameter≤1 for a hypothetical arbitrary recolouring.

The result is therefore a much smaller verified positive blank on a larger-radius domain and a sharp local exterior-fixed obstruction for this specific symmetric family. It does not exclude a different global or even nonlocal cap recolouring, and it does not give a full larger disk. The coefficient improvement is achieved by genuine redistribution of the moving-map defect across the five exterior bar pairs rather than artificially counting five independent overlay maps.

## 5. Exact verification

`verify-flower-symmetric-five-caps.js` independently checks the radical circle derivative identity and coefficient, the full 30-bar reference core census and only O_i/O_i deleted-edge tags, the replacement-hue contact and strict blocker point tests for the reference petal, and all 45 unordered cap-pair distances and their replacement hues. Rotations then cover all petals. It was actually run and yielded κ≈0.8541019662496847, coefficient≈9.333896619164928, five same-petal different-hue unit pairs, 40 strict different-petal pairs, and five strict same-replacement-hue pairs. The rigorous local cap proofs and original full-circle extremal inventory are the exact prerequisites specified above. Two independent mathematical reviews passed.
