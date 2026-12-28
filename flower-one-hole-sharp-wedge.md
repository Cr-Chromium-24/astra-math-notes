# Exact first-order classification and sharp local gap area for the one-hole flexed six-flower

Author manuscript, 29 December 2026 Beijing. This is an exact new refinement of the already audited one-hole deformation, and a local obstruction to plugging its remaining hole by direct relabeling alone. It applies to that particular family of deformed old-color maps with their retained colors fixed. It is not a full larger disk, not an arbitrary-coloring obstruction, and not a claim that Kempe changes outside the hole cannot help. Two independent mathematical reviews passed.

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Setup and result

Use the exact moving map of [flower-one-prescribed-hole.md](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/flower-one-prescribed-hole.md) and [flower-one-hole-linear-size.md](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/flower-one-hole-linear-size.md). In particular the same twenty-point flex deletes only P0 T0, with R(t)=sqrt(R0²+t), Δ=R(t)−R0, P=P0(t), p*=P0(0)=(r,0). Write c=cos18°, R0=sqrt((25+9sqrt5)/10). For t>0 sufficiently small the audited partial coloring retains the entire closed larger disk except original-owner E0 points in B(p*,28Δ). All other old assigned colors and boundary owners are to remain fixed. The derivative of ℓ(t)=|T0(t)−P(t)| is ℓ'(0)=5 sqrt5/3=:L, while |P'(0)|<1/40 (both from the verified derivative computation of the linear-size companion). Only E0/E0 and E4/G0 have possibly wrong untrimmed old cell extrema in this flex; the second is already handled by that theorem. In particular all untrimmed V0 same-hue cell bounds and E0 versus distinct same-hue cell separations are still valid.

We prove:

**Theorem.** There is a proper partial extension of exactly this retained-color map whose missing area is

    (125/(18 cos18°) + o(1)) t²
      = (250 R0²/(9 cos18°) + o(1)) Δ².

Numerically the leading coefficient in Δ² is about 131.796735. Conversely ANY proper extension that keeps all the originally retained points' colors fixed must leave a missing set with outer area at least that leading asymptotic coefficient (liminf). In moving coordinates u=(x−P(t))/t the sharp first-order forced blank region is the open triangle

    K = { u : 72° < arg u < 108°,  0 < u · n54 < L },

where nφ is the unit vector at angle φ in the original petal-zero coordinate system (x-axis horizontal). “Sharp first-order” means every fixed u in K is eventually uncolored in any retained-color extension; almost every fixed u outside its closure is eventually colored by our explicit extension, and the scaled missing indicators converge almost everywhere to 1_K. The angular/line boundary of K itself is not classified. The theorem preserves ordinary pointwise unit-distance properness; added points may be chosen only in the original E0 cell interior, which loses at most zero area of cell boundaries.

## 2. Exact old contact inventory for hue V0 and other hue blockers

The old equality inventory at P0, restricted to V0's hue (hue 1), is particularly simple:
- In V0 the maximum distance from P0 is 1, attained exactly on the radius-one S− to S+ arc centered at P0. Its radial angles fill [−18°,18°].
- E2 (same hue 1) has minimum distance 1 from P0, attained exactly on its first central arc joining P2,P3, centered at P0, with radial angles [162°,198°].
- The other two hue-1 cells F1 and G3 have distance strictly greater than 1 from P0 throughout.

These facts are rechecked in `verify-flower-one-hole-sharp-wedge.js`, using the exact radical field arithmetic of the previous closed-flower checker, with independent point-versus-boundary extrema enumeration for this specific contact inventory. It tests all hue-1 endpoints, segment feet when relevant, the two radial directions on each noncentral arc and the center-anchor case. V0 has 11 tests, F1 10, E2 11, G3 10. Exact equalities are precisely the two anchored arcs and their duplicated endpoint tags. All other compared signs are strict in the desired direction. The script also checks |Q+−P0|<1<|U+−P0| and the reflected |Q−−P0|<1<|U−−P0|. Thus both F0 and G4 already have actual interior unit neighbors of P0: approximate these strictly opposite-sign endpoint tests by interior points, then use connectedness. These are hues 4 and 3 respectively, and the strict signs persist for all p near P(t). The script checks that the angle α of Q+−P0 lies strictly between 36° and 54°; the other boundary tangent of the E0 cone at P0 is 108° (old regular pentagon geometry).

The E4 lower opposing radius-one arc centered at P0 is the reflection of the old q1 T0 arc, with directions [−72°,−54°]. It is unchanged in the sense that its continued center is still P(t) and its radius remains exactly one. E4's old hue is 5. Only the upper q1 T0 arc changes center as described in the published deformation.

## 3. Upper bound: the V0-safe lower angular sector

For any fixed η>0 and all sufficiently small t, every point p=P(t)+s d within the original hole with s>0, d unit of angle |arg d|≤72°−η, is safe for hue 1. We use this for the original-owner E0 interiors which have not yet been assigned.

The full untrimmed V0/E2/F1/G3 bounds from the inherited theorem imply |P(t)−y|≤1 for y∈V0(t) and |P(t)−y|≥1 in the other three same-hue cells. On a fixed small neighborhood of the old V0 maximal contact arc, the dot product d·(y−P(t)) is uniformly strictly positive for the stated compact direction interval: at t=0 this is true with angular difference ≤90°−η. Away from that arc the original point-versus-cell maximum has a strict gap which persists by compactness. Expanding

    |p−y|²=|P−y|² − 2s d·(y−P) + s²

shows |p−y|<1 for every y∈V0(t) when s>0 sufficiently small. This is uniform for those directions, even for s arbitrarily tiny relative to t, because the untrimmed bound at P is non-strict in the correct direction for every small t. For E2 near its old minimal contact arc the dot product is uniformly strictly negative: angles [162°,198°] are opposite [−18°,18°], giving the same η margin. Its away-contact gap and the strict margins of F1,G3 persist. The analogous expansion therefore gives |p−y|>1 for every point of all three other same-hue cells. This is an exact new recoloring on the lower wedge, not an inference from the numerical Kempe atlas.

Our final extension may simply use the strict tests “all distances to V0(t) <1 and to the other hue-1 cells >1” directly to decide which remaining E0-interior points to recolor 1. Any two new such points lie in the old small hole of diameter 56Δ<1, so are mutually safe. These assignments do not disturb any retained hue.

## 4. Exact first-order test for the old hue E0

Let Z(t) be the actual virtual center of the moved q1 T0 unit arc, continuing P0(0). Put v=Z'(0)−P'(0). Since |q1−P|=|q1−Z|=1 identically and Z(0)=P(0), differentiating gives v·n72=0. Since |T0−Z|=1 with old direction n54 and ℓ'(0)=L>0, differentiation gives v·n54=L. This uniquely determines v (it points at angle −18°, with magnitude L/sin18°), though its explicit magnitude will not be needed.

For each bounded fixed u, p=P(t)+t u. The maximum of |p−y| over E0(t) occurs on q1 T0 for all sufficiently small t (uniformly on compact u sets). Indeed the old point-P0 maximum equals one exactly on that arc (known inventory). Away from the arc and small endpoint neighborhoods there is a strict compact gap. On both adjoining edges heading away from the endpoints along E0, the derivative of distance squared from P0 is strictly negative at the old endpoint (the four strict signs checked in the linear-size companion; here the two E0 signs suffice). By continuity this remains negative on fixed small adjoining subedges for p approaching P0. Thus no new maximum occurs there. The maximum is on the actual continued arc, which is nondegenerate and has directions converging to [54°,72°].

For y=Z(t)+n_t on that unit arc we have uniformly

    |y−p|² = 1 + 2t (v−u)·n_t + o(t).

As the interval of n_t tends to the old interval, it follows that

    lim_{t↓0} (max_{y∈E0(t)} |p−y| − 1)/t
       = max_{54°≤φ≤72°} (v−u)·nφ.              (1)

For a fixed nonzero u in the interior old E0 cone α<arg u<108°, u·n72>0. Thus (v−u)·n72 is strictly negative. Every direction on the intervening arc is a nonnegative linear combination of its two endpoints, with at least one positive coefficient. Therefore the maximum in (1) is strictly negative when u·n54>L, and strictly positive when u·n54<L. At the latter inequality the actual distance at T0 is >1, while the distance at q1 is <1 for all sufficiently small t. The two endpoints are far outside the small hole; the arc is a regular embedded E0 boundary with an interior collar away from P0. Choose points just inside E0 near both endpoints exhibiting the strict opposite signs, and connect through that collar away from the hole. Continuity gives an actual unit neighbor in retained old E0 hue 2. Thus the latter case is a genuine inability to assign hue 2, not just a failure of a closure maximum criterion.

In the case u·n54>L, the strict maximum bound allows p to retain its old hue 2. Distinct same-hue cells have closure minimum ≥1 by the inherited untrimmed bounds. Because these added points are chosen in the E0 INTERIOR, any equality with another closed same-hue cell would contradict that minimum by moving p a little toward the other point inside E0. Hence no actual unit conflict. Two added E0 points also inherit the strict maximum test (or simply their small hole diameter), and old points of E0 are included in the maximum bound. Consequently a sound explicit extension is: among uncolored E0 interiors, first assign hue 2 whenever the full strict E0 diameter-from-point maximum is <1; then assign hue 1 whenever the strict four-cell tests of Section 3 hold. Leave others uncolored. Retain the old assigned outside-of-hole colors exactly.

## 5. All alternative hues blocked in the upper part of the first-order defect

Fix u∈K, so its angle is strictly between 72° and 108°, it is nonzero, and u·n54<L. For small t, p=P(t)+t u lies inside E0(t) (the strict old local tangent cone persists) and inside the prescribed small hole, as quantified below. We show all six hues have actual unit neighbors of p among the old retained points.

- Hue 2 (E0) is blocked by the continued upper arc collar argument of Section 4.
- Hue 1 (V0): the old lower S− radial direction is −18°. For θ=arg u strictly in (72°,108°) its dot with u is negative, because θ+18°∈(90°,126°). The continued s0 endpoint stays exactly unit from P(t) and its direction tends to −18° (the √t angular perturbation still tends to zero). Thus |p−s0(t)|²>1 by the same expansion with the wrong sign. Approximate s0 by V0 interior points with distance>1. V0 has interior points arbitrarily near P(t) with distance<1. All these are retained hue 1, since only E0-owner points were deleted, and V0 interior is connected. Hence there is a retained actual unit neighbor of hue 1.
- Hue 5 (E4): choose either endpoint of the unchanged lower P(t)-centered unit arc. Its old angle lies in [−72°,−54°]. For the stated θ, the dot with u is strictly negative. (The unsigned angular difference is between 126° and 180° for these strict interior directions.) The same expansion gives a point just inside E4 at distance>1, while E4 has interior points near P at distance<1. Its connected interior is all retained. Hence hue 5 is blocked.
- Hue 0 (red C): C(t) is exactly the intersection of the closed unit disks centered at the P_i(t), from the inherited theorem. The E0 interior point p is outside C(t), so for at least one defining P_j, |p−P_j(t)|>1. Approximate that closed C vertex by interior C points with distance>1. C interior also contains points arbitrarily near P0(t), with distance<1. Its interior is connected and wholly retained red (the old missing points have E0 owner). Consequently an actual red unit neighbor exists.
- Hues 3 and 4: the reflected F0/G4 strict endpoint tests of Section 2 supply interior points with distances on both sides of one. All strict inequalities and cell connections persist for p near P(t), and these entire cell interiors are retained.

These arguments use old assigned exterior points, not a hypothetical simultaneous assignment of several newly filled hole points. Thus every p in this first-order wedge is individually impossible to color without changing some old retained hue. It is not a graph non-six-colorability result, because recoloring those old points is not forbidden in the original problem.

## 6. Area asymptotics and sharpness

The triangle K lies strictly inside the scaled original hole for small t. Indeed the largest possible radial norm of u∈K is L/cos54°. The inherited bounds L<15/4, cos54°=sin36°>29/50 and |P'|<1/40 give

    sup_{u∈K} |u| + |P'(0)| < (15/4)/(29/50)+1/40 < 112/17.

On the other hand 28Δ/t → 28/(2R0) >112/17 because 2R0<17/4. Thus for each compact subregion of K, and in fact all its closure within the indicated strict margin, P(t)+tu lies within the initially prescribed ball about p*. All originally missing points have bounded scaled u by the same linear radius estimate.

Away from the old E0 cone boundary rays and the line u·n54=L and angular ray 72°, for each fixed scaled u the behavior for our explicit extension is now determined. Outside the old E0 cone there are eventually no E0 interior missing points there (actual tangents converge); for angle <72° in that cone, Section 3 gives strict hue-1 tests whenever needed; for u·n54>L, Section 4 gives original hue 2; for angles (72°,108°) and u·n54<L, Section 5 forces a blank in K. All exceptional rays, line, origin, and continued cell boundaries are null in the area calculation. If a scaled point happens to be outside the initial hole it was already retained. Therefore dominated convergence of the bounded scaled missing indicators yields area missing/t²→area(K). The extension uses only distance-extremum tests on the finite semialgebraic cells, so the missing set is measurable for each small t.

For a completely arbitrary retained-color partial extension, any fixed compact subregion K'⊂K is uniformly blocked for small t, by the strict margins and compactness in the preceding arguments. Such an extension must omit the measurable region P(t)+tK', even if its additional uncolored set lacks measurability. Taking K' to exhaust K gives the claimed lower bound on liminf outer area/t². Thus the coefficient is sharp for the fixed initial assigned map.

The triangle has radial corner lengths L/cos18° (ray 72°) and L/cos54° (ray 108°). Their angle separation is 36°, so

    area(K)= L² sin36°/(2 cos18° cos54°)
           = L²/(2 cos18°)
           = 125/(18 cos18°).

Here cos54°=sin36° exactly. As t/Δ→2R0, the equivalent coefficient in Δ² is 250 R0²/(9 cos18°). This gives the stated ~131.796735 and proves an exact small-defect classification, much stronger than the previous coarse bound by the whole one-sided radius-28Δ ball. It also shows why further direct filling of this map inevitably stops: one must change some previously retained colors, e.g. by a genuine geometric Kempe surgery, to obtain an unpunctured larger disk. No universal six-color obstruction is inferred.
