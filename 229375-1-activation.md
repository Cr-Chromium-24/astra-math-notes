# 229375, part 1: a signed contact from an indispensable hue

[Overview](229375-full-exclusion.md) · [Next: angular tools](229375-2-switches.md)

We assume a proper coloring omits the three unordered unit-equilateral palettes 256,356,456. Call 1,2,3,4 the lows and 5,6 the highs; write H={5,6}. We may permute 2,3,4. The only allowed palette containing both highs is 156.

## 1. Preparation

Pass to the [same-allowed-list dense opening](closed-list-palette-dense-open.md), whether starting with the ordinary plane or its real-algebraic points. Thus in the real plane we have disjoint genuine open sets of dense union with the proper-pair and allowed-triangle laws for genuine points. Write Fᵢ for their closures. A genuine point cannot be unit from its own closed hue by approximation and translation. Thus distances from a closed hue point to a connected subset of its own closed hue cannot strictly straddle one, and each component of one hue has diameter at most one.

Sweep 5 to 6: take the open subset X of the genuine 5 set having no closed 6 unit neighbor. Remove its closure from the genuine 5 set and add X to the genuine 6 set. The union remains dense, properness is preserved, and any changed triangle had just one high, so the triangle law is preserved too. Now take the interiors Oᵢ of the final closures Fᵢ as genuine opens. This does not change the closures; a tiny common translation into the preceding opens verifies the laws. Every final F₅ point has a closed 6 unit witness by compactness of unit directions.

For each x in F₅ choose a limiting genuine 56 unit pair x,y through x (the notation denotes the limit). Indeed for each genuine 5 in the approximating sequence, first find its closed 6 unit witness, then use a common tiny translation to realize that witness genuinely keeping 5. At a genuine 56 pair each unit apex is genuine 1: translate slightly to realize the apex genuinely within both endpoint margins, and use that the same rule holds throughout a neighborhood. Therefore for n=y−x,
\[
x+R_{60}n,\ x+R_{-60}n\in F_1 .
\]
This holds for one n per point, not necessarily for every closed 6 witness.

## 2. Deletion of 15
For any connected component C of F₁, C∩F₅ is finite, even bounded by an absolute constant. For x there choose n above, and for each apex choose a sign recording whether C is entirely inside or entirely outside the closed unit disk about that apex (weak inequalities, including its boundary in both senses). This follows from same-hue nonstraddling; choose arbitrarily at equality throughout. Bin n in finitely many arcs of chord diameter below 1/8. If x and x′ share signs and bin, put d=x′−x, u=R_{±60}n, u′=R_{±60}n′. For the inward sign one has u·d≥|d|²/2 and u′·d≤−|d|²/2. For the outward sign the inequalities reverse. Either way,
\[
|u\cdot d|\le |d|^2/2+|d|/8 .
\]
For d≠0 one of the two 120°-separated directions has absolute projection at least |d|/2. Thus |d|≥3/4. Since diam C≤1, the elementary packing bound gives finiteness uniformly, even over all bins and signs.

In particular **15 is never robust**. Here and below use the [connected robust graph](robust-contact-cycles-closed-cover.md) Gₚ on supported labels Sₚ={i:p∈Fᵢ}, joining labels with a nondegenerate compact common continuum in every neighborhood. Graphs nearby are subgraphs of Gₚ. The only possible triple continua are 256,356,456, with none of four labels. Indeed the [common-star veto](common-star-no-genuine-support-continuum.md) requires a full triangle on the complementary labels for any triple continuum; this leaves 156,256,356,456 before deleting 15. The same two-apex estimate applies to points of C with an incident limiting genuine 56 edge in either orientation. It does not delete 16: neutral 6 vertices without a 5 neighbor are not entitled to the two-apex rule.

## 3. Ports and packing

A true contact ij at p is a nondegenerate compact common continuum through p, not just a robust edge nearby. A true contact iH means such a continuum in Fᵢ∩(F₅∪F₆). At each of its points some literal root ih is robust, by boundary bumping and the finite closed cover. When only one of them is robust at p, a short subcontinuum through p gives that literal contact. We will not generally resolve iH as a single literal.

On signed mesh walks at each low i retain all single low-low incidences xij=−xji, and just the sum Hᵢ=xi5+xi6 for the high port. At 1 this is the single incidence x16. Put Zᵒᵢ equal to the closed locus where some simple robust cycle uses i other than the triangle i56. For i=1 this is the full cycle locus Z₁.

For each such cycle choose an edge not incident with i, different from 56. There is one by the triangle exception. Every common peripheral choice at this root omitting i must include a fixed label. Indeed the common choices of a low-low edge are the remaining low pair and the pairs of a remaining low with a high: after omitting i the other remaining low is compulsory. For 16 the choices are 23,24,34. For kh with k in 234, h in H, they are the pairs of the other three lows and the pair 1h′, with h′ the other high. After omitting i=1 the two remaining lows are compulsory; after omitting i≠1 the label 1 is compulsory. This is the fixed-mark premise of [large-component cycle packing](large-component-cycle-packing.md). Thus the Zᵒᵢ sites on components of Fᵢ of diameter at least δ>0 are locally finite, summed across those components.

The same test supplies all four low unit witnesses at any site carrying a cycle other than a triangle i56. For each low choose such an edge avoiding it and 56. If its unit witness were absent, the remaining star-contained link would contradict the common-star veto on arbitrarily small witnessing continua.

## 4. Unconditional signed activation

This step uses the full cycle packing for an indispensable hue, here i=1. It supplies a nonzero signed total without a prescribed three-color guard or a clear rim.

Choose genuine x in O_i with genuine y_j in every other O_j at unit distance, by the finite obstruction to a five-coloring as in [the indispensable-hue theorem](every-hue-robust-cycle.md) (translate a finite graph not colorable with five labels into the genuine opens; if no i vertex saw all the others, recolor the independent i vertices separately). Let C be the F_i component through x, compact and contained strictly inside the open unit disk about x by genuine noncontact. The site set P=C∩Z_i is finite. It is nonempty by the same indispensable-component result. Work in a large closed square about x. Make all site disks, enlarged local transfer disks and relatively clopen choices of [large-component charge transfer, §§2–3](large-component-charge-transfer.md) for this C and its sites, with projected modifications for 234 as in §§3,5. Use a relatively clopen part B⊂F_i in the square around C, sufficiently close that B remains strictly in the unit disk and Z_i∩B is in the small site disks. Shrink those disks in advance so their closures avoid x, have G_z⊆G_p throughout the disk about p, and have the following margin. Each y_j has a neighborhood in O_j, so distances from y_j to F_j uniformly avoid the interval (1−δ,1+δ) for some fixed δ>0. The site disks have radius <δ/10 and lie inside the open unit disk about x. These extra requirements are compatible with the clopen choices.

Use the genuine-vertex robust meshes of [the indispensable-hue theorem](every-hue-robust-cycle.md) through the binary contour construction. Subdivide original triangle boundaries by their common edge paths, flag i by 1, all other labels by 0, and each coning barycenter by 1 if any boundary vertex has hue i and by 0 otherwise. Interpolate linearly. Take **all** components of the positive region (level ≥1/2) with original triangle chart centers in B, not just the component through x or just one of its boundary loops. Indeed every original triangle meeting a positive component has its chart center supporting i. Membership of those centers in B is consistent along a connected component for fine meshes by positive separation of the two clopen sides. The selected union contains x in its interior, is away from the exterior square boundary, and is inside the open unit disk about x. Its oriented boundary loops (positive on the left) have total winding one about x.

Within each original triangle the contour arcs run along the maximal non-i runs of boundary words, in the positive boundary order of that triangle. The two marks of such an arc are the first and last hue of the run. At shared edges marks match. A change j to k, j≠k, occurs only where the chart center belongs to Z_i since the non-i walk joins two distinct neighbors of i. Hence for a selected change its center lies in the disk of a unique site p. Cut the arc at one point and insert a straight trip to p and back, splitting its incoming and outgoing marks at p. This preserves total winding. Each intervening path marked j stays in the unit disk about x and is strictly on one side of the circle about y_j: original segments are within mesh error of F_j and inserted trips are shorter than δ/3, with both labels supported at their assigned site.

For each marked j and each assigned site p, use the single branch θ_j(p) of the argument about x chosen exactly as in [the incidence cycle, §3](indispensable-component-incidence-cycle.md). On the inner side of the circle about y_j cut along the ray away from y_j; on the outer side cut along the ray toward y_j. These rays avoid the respective regions inside the disk about x. Thus a path marked j from p to q contributes exactly θ_j(q)−θ_j(p); a loop with no changes contributes zero. Grouping by sites yields

                   2π = Σ_p Σ_j θ_j(p) x_ij(p).

Here x_ij(p) is the sum of the oriented ij net coefficients of **all** original triangle walks with chart center in B and in the site disk of p. Indeed each run from j to k contributes +1 to ij and −1 to ik in that triangle, and a run without change contributes zero. Every such triangle with incident changes has all its contour arcs selected by the positive-component rule. No estimate on the number of tiny loops or changes is used.

Consequently some site p has a nonzero incident total on a subsequence of fine meshes.

## 5. Simultaneous low balances

Use the local clopen cuts of [charge transfer, §3](large-component-charge-transfer.md) for the four lows, selecting these at every candidate site in advance. We record the projected modification, also used in [262135, part 1](262135-1-setup.md).

At each low i use just Zᵒᵢ in choosing the cuts. A triangle boundary walk with any nonzero projected total at i decomposes into simple cycles, at least one not i56. For a grouped port join triangles carrying **either** of its literal steps by connected components of their closed union. Sum both incoming coefficients for that port. A group having a nonzero subtotal in the local disk must reach outside it by internal cancellation and consistent clopen membership for the tested hue. A Hausdorff limit is a nondegenerate continuum in Fᵢ∩(F₅∪F₆). The centers of nonzero projected contributions in these groups accumulate at the site: use the smaller site disk inside the local transfer disk, isolated from all other Zᵒᵢ sites on components of diameter at least half the local disk radius, as in the cited proof. For literal ports use the literal groups. On an edge literal at both low ends the totals agree up to orientation: a group contributing to only one of the two cuts would limit to a common continuum through p, so its chart centers at the other end must belong to that end's chosen relatively clopen part too.

Thus at the site of §4 we have

* a nonzero incidence of 1;
* balanced signed totals at each low, with H₁+H₂+H₃+H₄=0;
* true contacts through p for every nonzero port, grouped for Hᵢ unless resolved separately.

The totals can be taken from one sufficiently fine mesh after passing to a common subsequence for the finite patterns of nonzero entries. No stabilization of magnitudes or simultaneous literal circulation resolving 5 and 6 is assumed.

We also use the [literal endpoint transfer](large-component-literal-endpoint-charge.md) with the same cuts, at endpoints of exact 1j seams described in part 2. All such pairs have no triple continuum after §2. Thus at each such endpoint we get the same conclusions with x1j nonzero: the full packing is available at 1, and the other low transfers are local as above.
