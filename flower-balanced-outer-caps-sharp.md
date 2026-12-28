# Balanced outer-cap flex: a smaller sharp quadratic blank and a true unit-matching lower bound

Author manuscript, 29 December 2026 Beijing. This is a different moving map from the earlier P0–T0 one-hole flex and its sharp wedge refinement. It improves the achieved leading blank area from approximately 131.796735 Δ² to 46.669483 Δ², by changing the deleted core bar and balancing two outer cap defects. It does not colour the entire larger disk. The lower bound is for extensions preserving this particular moving map away from two explicitly small neighbourhoods, not arbitrary six-colourings.

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Statement and moving map

Use the exact Gibbs–Parts closed disk and its already audited twenty-point finite flex, as used in [flower-one-prescribed-hole.md](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/flower-one-prescribed-hole.md) and [flower-one-hole-linear-size.md](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/flower-one-hole-linear-size.md). All previous full extremal inventories, including the stronger nonanchor stationary exclusions in §3 of the former, are prerequisites. Write R0²=(25+9√5)/10, r=1/(2 cos18°), c=cos18°, s=sin18°, τ=(1+√5)/2, and X=r+τ c. At the reference map the upper and lower outer corners of O0 are U=(X,1/2), L=(X,−1/2); its inward upper/lower corners are S=(r+c,s), s0=(r+c,−s). Here s0 is a point, unlike the scalar s.

Set t=R(t)²−R0², Δ=R(t)−R0. Delete **only the core bar U0 L0** instead of P0 T0. Preserve the other 29 bars, all ten outer squared radii R0²+t, and the gauge P0_y(t)=0. Use exactly the same auxiliary Q_i,q_i,W_i rules and inward angular perturbation S_i=P_i+Rot(−√t)(P_i−P_(i+3)), s_i=P_i+Rot(+√t)(P_i−P_(i+2)). All interior arcs retain their original moved centre and unit radius, with **no virtual-centre exception**. Outer arcs remain on the circle R(t); straight sides join the continued endpoints. The old embedded disk map and owners persist by the inherited finite distinct outgoing tangent-ray argument, unaffected by which bar is deleted. Keep the original colour labels of the 26 cells.

Let U=U0(t), L=L0(t) where it is clear they are moving, ℓ=|U−L|, and λ=ℓ'(0). The exact derivative computation in the accompanying script, with the gauge and real quadratic-extension arithmetic, gives

    λ = (15√5−25)/2 > 0,   ℓ=1+λt+O(t²).

Define w = tan18°+1/(2X), and C = wλ²/4. For all sufficiently small t>0 there is a pointwise proper partial six-colouring of the entire closed disk D_R(t), changing/removing only O0-owner points within the open balls B(U,100t), B(L,100t), such that its missing Lebesgue area is

    (C+o(1)) t² = (R0² w λ² + o(1)) Δ².

The coefficient in Δ² is approximately 46.66948309582463, rigorously between 46 and 47. Conversely, for any family of proper partial colourings of D_R(t) which retain every original assigned colour outside these two balls (but may modify arbitrary colours inside them), the liminf of missing outer area divided by t² is at least C. No measurability assumption is needed for the lower bound. Both assertions refer to this specific moving map.

## 2. Actual uncut map stability, and localisation of the only defect

The exact old contact inventory says that outside the two central families C/C and C/O_i, every old equal extremal pair is either a listed endpoint–endpoint pair or P_j versus an original unit arc centered at P_j; all other nonanchor and stationary equality types are excluded. This is the stronger characterization in §3 of the previously verified qualitative one-hole note, not merely a list of edge lengths.

In our flex all P_j bars are retained, so the same central Reuleaux body proof and its near-inner-arc C/O_i normal cone proof (§2 of that note) apply without any clipping. In particular the point P_j is not red, and the inward perturbation is still order √t dominating O(t) geometric movements. The old S_i/L_i and s_i/U_i lengths become strictly shorter, exactly as in the old proof; no lower-bound test involved them.

Here all actual unit arcs retain precisely their moved old P centre. All ordinary endpoint pairs except U0 L0 retain the required old side of one (equality if unchanged, strictly short for the S-related pairs). The companion exact script independently checks that the deleted unordered pair occurs among same-hue closed-cell endpoint tests **only in O0/O0**. Thus the full extrema stability argument from the old proof, now without any clipping or new boundary features, preserves every other same-hue closure upper/lower bound and its old equality owners. In detail a putative failed extremum as t decreases to zero would have an admissible old limiting equality of an endpoint, stationary-normal or anchor type: the nonanchor stationary types are absent by the inherited exhaustive inclusive inventory, coalescing equal-radius centres have limiting normal distance 0 or twice the common radius, true P anchors remain exactly unit, and the remaining endpoints are on the correct side. The unchanged equality types have their original differing-owner property because each continued vertex/open edge inherits its old owner. The central families are already settled separately.

The old O0 diameter equality pairs are exactly U/L, U/s0, and L/S (and order reversals), by the inherited inventory plus the explicit four-corner endpoint calculation. No P-centred arc anchor is possible in O0/O0 since none of the old P points lies in O0. We now strengthen this for the two latter pairs. At the upper endpoint U the outgoing tangent rays of O0 are S−U and (1/2,−X), respectively along the straight side and the clockwise outer circle. Both have positive projection onto s0−U; at s0 the two outgoing rays L−s0 and Rot90(s0−P0) have positive projection onto U−s0. All four signs are strict, checked in the exact script. Their upper/lower reflections give the same strict signs for L/S. The cones are nonreflex and the boundaries vary in C¹. Consequently every nonzero local inward displacement at either point of either pair strictly decreases their distance, uniformly in small fixed neighbourhoods and small t. To justify simultaneous displacements, first move one point along the straight segment from its marked endpoint, then the other; along these segments the direction to the opposite point stays close to the old contact direction, and the projections have a uniform strict positive margin. Neither segment need be contained in the cell. The marked length |U−s0(t)| and its reflected counterpart are strictly smaller than one by the inward √t perturbation. Therefore all pairs in these contact neighbourhoods have distance strictly less than one.

By compactness of the continued closed cell, any other O0/O0 pair whose distance is at least one for arbitrarily small t must limit to one of the old three equality pairs. Thus only pairs close to opposite outer caps U,L can now require action. This argument does not rely on the largest global O0 extremum excluding local failures near S or s0.

## 3. A balanced cut retaining strict red diameter

Let e=(U−L)/ℓ be the upward unit vector, and h=(e_y,−e_x) its rightward perpendicular. Define depths

    d_U(p) = (U−p)·e,    d_L(p) = (p−L)·e.

At the old map, d_U and d_L are positive for all points of O0 except the corresponding unique cap vertex. This follows immediately from the four boundary pieces: the inner unit arc has |y|≤s<1/2, both straight sides meet a unique corresponding top or bottom endpoint, and the chosen outer minor arc has monotonically varying y between −1/2 and 1/2. Each outgoing U tangent has strictly negative y-component and both outgoing L tangents have strictly positive y-component. By compactness and continuity of the nonreflex local cones, for all small t, depths are nonnegative on the whole deformed O0 and, in a fixed neighbourhood of either cap, bound the inward Euclidean displacement below by a fixed positive multiple. In particular we may use any sufficiently small fixed constant below s, e.g. 1/4, as the projection lower bound for sufficiently small t. Hence for small t the set d_U(p)<a_t, where

    a_t = (ℓ−1)/2 + t^(3/2),

is wholly within B(U,100t), and the corresponding lower cap cut within B(L,100t). Indeed a_t/t→λ/2<2.14 and local bound |p−U|≤4d_U(p) holds; away from the corresponding cap neighbourhood the positive depth has a compact strict lower bound.

Remove only originally O0-red-owned points in either of these two cuts. All retained red points of O0 then belong to the strip d_U,d_L≥a_t. We prove their diameter strictly less than one, including boundaries. It only remains to verify pairs p near U, q near L by §2. Set b=d_U(p)+d_L(q). Since each local cone has a strict inward projection, there is a fixed B such that the horizontal difference |(p−q)·h|≤B b (both endpoints have the same h-projection). Their vertical e-difference is ℓ−b, so

    |p−q|² ≤ (ℓ−b)²+B² b².

For b in a sufficiently small fixed interval [2a_t,b0], the right side is decreasing in b (its derivative is −2ℓ+2(1+B²)b, bounded strictly negative for small b0). At b=2a_t, its value is (1−2t^(3/2))²+O(t²)<1, since a_t=O(t). This covers sufficiently small fixed neighbourhoods of opposite caps, and the old contact/compactness argument covers every other pair. Thus the retained original colouring after the two cuts is proper, with a strict O0 within-cell red diameter; all distinct-cell red bounds were already handled in §2.

## 4. Recolouring the safe sectors of both cuts

At U(0), among cells of hue 4, F0 has maximum point distance one achieved only at T0, while E1,G2,V4 have strict minimum distance greater than one. At L(0), hue 3 is the reflected situation: G4 has maximum one achieved only at T4, and V1,F2,E3 have strict minimum greater than one. These are exact closed-cell point-versus-boundary tests in the companion verifier (43 tests on each side, the only two duplicated endpoint tags at T). By §2 their full uncut moving same-hue extrema stay on the correct side, in particular |U−y|≤1 for y in F0 because U is a vertex of F0, and the three other minima remain strict by compactness; similarly for L and G4. The point U-to-T0 direction at the old geometry is n=(-c,s). The corresponding L-to-T4 direction is its reflection.

For p=U+t(x h−d e) with bounded fixed (x,d), d>0, the condition for the new direction to point strictly towards T0 is

    n·(x,−d) = −c x − s d >0, equivalently x<−(s/c)d.

Any such point in the removed upper O0 interior is eventually safe for hue 4. Indeed near the old unique maximum contact T0 the dot product (p−U)·(y−U) has a uniformly strictly positive coefficient of t. Away from that contact the old point-versus-cell distance bound has a fixed strict margin. Expand |p−y|²=|U−y|²−2(p−U)·(y−U)+|p−U|² to obtain strict maximum <1 over all F0. The other hue-4 minima are strictly >1 at the old U and remain so for p approaching U. These arguments are uniform on compact subregions of the strict safe half-cone.

Reflecting about the old horizontal line, the lower removed interior has the same sufficient condition x<−(s/c)d for p=L+t(x h+d e) to be safe for hue 3. Implement these recolourings by the actual strict point-versus-closed-cell distance tests, which are finite semialgebraic tests for each fixed t. New upper hue-4 points are all within one O(t) cap neighbourhood, so their diameter is <1; same for lower hue 3 points. The two added sets use different colours. No old retained colours are altered. We may leave original cap boundary owner points uncoloured if they are removed, since all newly recoloured points may be restricted to the old O0 interior. These boundary losses have zero area and all other old owners remain exactly preserved.

## 5. Actual blockers in the complementary wedge

The old upper O0 cone at U lies between directions S−U and (1/2,−X). In the scaled coordinates (x,d) with d positive inward depth, it has

    −(c/s)d < x < d/(2X).

The first ray is the straight side and the second the clockwise outer-circle tangent. The lower cone at L is its reflection in the old horizontal line. The deformed local cones converge to these strict interior limits in moving coordinates, so every fixed point in their interior lies in the corresponding O0 interior for all small t, and each strict exterior point lies outside. This follows from the regular embedded near-end arcs with distinct outgoing tangent rays.

For x>−(s/c)d and x<d/(2X) at U, hue 4 is actually blocked even if arbitrary colours are changed inside the two radius-100t cap balls. The moved T0 remains exactly unit from U, since the U0 T0 bar is retained. With (−c,s) the limiting direction from U to T0,

    |p−T0(t)|² = 1 −2t[−c x−s d]+o(t) >1.

Choose F0 interior points arbitrarily close to T0(t) with distance>1. The old F0 has interior points near T0 with strictly smaller distance from U: the unique maximum was T0, and all other points have strict <1. Choose one at fixed positive distance from U and L, continuing in the moving cell. In a sufficiently small fixed local T0 neighbourhood its interior connects to points arbitrarily close to T0(t), since the two regular outgoing edges have a nonreflex local wedge there. In particular, both these close points and a path between them can be taken wholly outside the two shrinking cap balls. The intermediate-value theorem gives a retained actual unit neighbour of hue 4. For hue 1,2,3,5 the verifier exhibits cells V0,E0,G4,G0 respectively each with a strictly nearer than unit and a strictly farther than unit point at U(0). Boundary endpoints or segment points with strict margins can be moved into their cell interiors. Choose interior connecting paths in those cells; they are compact subsets of interior, stay a fixed positive distance from the boundary marked U,L, and persist within the moving interiors for small t. They exhibit actual unit neighbours of those four hues for every p near U. Thus in this wedge the sole possible colour is red, or the point must be blank. All these statements are uniform on compact subregions of the strict wedge, including its actual old-cell containment.

The reflected lower wedge has identical inequalities in (x,d), with hue 3 blocked by true unit T4 of G4, and the four other nonred hues 1,2,4,5 supplied by V0,F4,F0,E4. The exact tests give strict closer and farther points of these cells as well. These are fixed retained exterior blockers, not closure-only tests or assumptions about the cap recolouring. Therefore both wedge descriptions hold for any proper colouring preserving the stated exterior of both cap balls, even if it alters every colour within the balls.

## 6. Upper area and sharp lower via exact distance-one matching

Write α=s/c=tan18°, β=1/(2X), so w=α+β. In the upper construction of §§3–4, missing points are confined to the two radius-100t cap neighbourhoods. In upper moving scaled coordinates the removed O0 interior strip is d<a_t/t→λ/2; all fixed points of the strict left sector x<−αd therein are eventually coloured hue 4 by §4. For points with d<λ/2 and −αd<x<βd, §5 blocks hue 4 (as well as the other nonred hues), and our construction removes red there. Consequently the upper missing indicator converges almost everywhere to the triangle

    K_U = { (x,d): 0<d<λ/2, −α d<x<β d }.

The boundary rays and limiting depth line are null, and the same argument gives identical K_L in the reflected coordinates. Both moving coordinate changes have absolute area Jacobian t². Their domains are uniformly bounded in the scaled coordinates and disjoint in the physical plane. Dominated convergence, or elementary inner/outer compact exhaustion of these triangles, gives

    missing area / t² → 2 area(K_U)
                         = 2 (w/2) (λ/2)²
                         = w λ²/4.

For the lower bound, consider the open common-section region in (x,d):

    M = { 0<d<λ, −α min(d,λ−d)<x<β min(d,λ−d) }.

Let K be any compact subset of M. For small t put

    p_U = U+t(x h−d e),       p_L = p_U−e
        = L+t[x h+((ℓ−1)/t−d)e].

Thus the physical p_U,p_L are at distance **exactly one**, not merely separated by a first-order approximation. Both lie in the strict actual O0 cap interior wedges for all (x,d)∈K and small t, because (ℓ−1)/t→λ and their lower depths tend to λ−d; the compact subregion has uniform strict margins. Both points lie within the two radius-100t balls (their scaled displacements are bounded well below 100). By the exterior blockers of §5 each can only be red or blank. A proper colouring cannot assign red to both. These matched upper points form a set of area t² area(K), and translation by −e is a measure-preserving bijection to their distinct lower matches. If B_U,B_L are the two corresponding missing subsets of the balls, every matched upper point belongs to B_U or B_L+e. Even for arbitrary nonmeasurable missing sets, subadditivity of outer Lebesgue measure gives

    t² area(K) ≤ μ*(B_U)+μ*(B_L).

The two balls have positive separation for small t, so their outer measures add in the outer measure of their union (Lebesgue outer measure is a metric outer measure). This is at most the total missing outer area. Exhaust M by compact subregions to conclude the desired liminf bound C, since

    area(M) = w ∫_0^λ min(d,λ−d) dd = w λ²/4.

This exact matching argument is stronger than requiring the red portions to have diameter≤1; the lower bound allows arbitrary disconnected red islands, arbitrary recolouring of the cap balls, and nonmeasurable assignments. It is still only an exterior-fixed local obstruction for this moving map. Lastly, t/Δ=2R0+Δ, so the sharp coefficient in Δ² is R0² w λ², as stated.

## 7. Verification

The exact companion `verify-flower-balanced-outer-caps.js` regenerates the 26 reference closed cells and old contact point tests using the former eight-component radical arithmetic, checks the exact 20-point core bar enumeration, deletes U0L0, solves the 40-row derivative system in the quartic field by exact elimination (and independently by outward 80-decimal integer intervals), verifies λ=(15√5−25)/2 and 46< R0²wλ² <47. It verifies the eight cells' candidate point distance extrema and strict blocker witnesses, the deletion's only affected same-hue endpoint pair, the three old O0 endpoint equalities and relevant strict cone/perturbation signs. It relies on the previously audited full nonanchor-inclusive old inventory and finite flex existence, not on a floating map atlas. Its source was actually run successfully, with output reporting λ≈4.270509831248423 and coefficient ≈46.66948309582463. Two independent mathematical reviews passed.

The two-cap blank is therefore a sizeable improvement on the older one-hole sharp coefficient for sufficiently small radius increment, but does not settle existence of any complete larger disk or the Hadwiger–Nelson problem.
