# Two active triangles: isolation and the signed fan

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use [the edgeless full-center setting](edgeless-full-graph.md), [three-class windings](edgeless-full-winding.md) and [the 1749 exclusion](edgeless-full-1749.md). At a high center C=0 the only remaining graphs E, rows 5941 and 7100 of [the table](full-center-ten-graphs.md), consist of two triangles on complementary triples A and B plus a matching of two or three cross edges. We obtain a signed six-sector fan at **this very center**, without a second preparation. Throughout, angles are measured in degrees.

## 1. A short isolation test

At each vertex v matched across the triangles the complement H of E has degree two, with both neighbors in the opposite triangle. These neighbors make an active edge. Deleting that pair in the robust graph G isolates v, so the [two-sector rule](active-pair-deletion.md) forces a genuine open sector of v at C. In particular v has a nontrivial component through C.

At least two vertices of A are matched. They form an active pair with two nontrivial components. Their full rays have opposite strict signs at an interior activation radius by full-center §1. Thus they cannot coexist sufficiently near C off C itself: a sequence of common points would supply a common limiting direction. In particular C is isolated among full sites, hence among high sites. Every three of the six labels contain an active pair and such a pair can coexist near C only at a full site. Consequently the punctured neighborhood has order at most two. The [punctured-binary hull rule](punctured-binary-hulls.md) applies separately to each center hue in our terminal sample. All six components through C are nontrivial.

## 2. Angular hulls and actual contacts

For each label i let Dᵢ be its full limiting ray set at C. They are nonempty compact sets covering the direction circle. For any active pair, the two full sets lie strictly in opposite open semicircles by full-center §1 and the nontrivial components. Thus the shortest closed angular hulls Lᵢ of the Dᵢ have lengths below 180 and active neighbors have disjoint hulls.

The intersection graph of the Lᵢ contains G since robust contacts accumulating at C supply shared limiting directions. It lies in H, which is triangle-free, and is connected of minimum degree at least two. No hull can be contained in another, since the smaller would have a second neighbor making a triangle. In particular no hull is a point. Each neighbor of a hull contains an endpoint of it and no two neighbors can contain the same endpoint. The intersection graph and hence G itself must be the six-cycle.

Number the vertices in increasing angular order around this cover by 0,…,5. Explicitly, the terminal endpoint of each arc meets its next neighbor, which continues farther, and lies in the initial overlap part of that neighbor. There is no triple intersection and no containment. The cover therefore runs once around the direction circle with each hull having a private open interval between its two overlaps. Choose one private direction dᵢ in each, in order. The two triangles alternate around the cycle and each active cross edge joins opposite vertices. After choosing the starting vertex, write

                  aᵢ=2i,    bᵢ=2i+3 modulo six,    i modulo three,

with the a's in A, b's in B. If a cross edge is missing let it be a₀b₀.

At sufficiently small positive radii the direction dᵢ carries only i. Throughout the closed wedge from dᵢ to dᵢ₊₁ only i and i+1 can occur sufficiently near C off C, by compactness and the absence of every other hull there. Apply [rectangle crossing, §1](equal-four-1-contacts.md) between those angular sides on truncating between radii η and a fixed small δ. Then send η to zero, taking a Hausdorff limit. This gives a true common continuum through C for i,i+1 in that wedge. Choose a limiting direction rᵢ of this continuum at C. It lies strictly between dᵢ,dᵢ₊₁ and is a true ray of **both** hues. The sectors

                        Iᵢ=[rᵢ₋₁,rᵢ]

tile the direction circle and have positive lengths below 180 since Iᵢ⊆Lᵢ. Lift them to the real line with rᵢ₊₆=rᵢ+360.

## 3. Choosing a pair of opposite signs

For a real angle t write x(t) for the unit radius of bearing t+90. Positive projection on x(t) corresponds to bearings in (t,t+180). Avoid the finitely many angles modulo 360 at which t or t+180 is a sector endpoint.

For every i∈S(x(t)), both ends of Iᵢ are true rays of the same component through C. Opposite strict projections would give distances strictly straddling one from x(t). Hence the whole shorter arc Iᵢ lies strictly inside one of the two sign semicircles.

Both signs occur in S(x(t)). Otherwise if all are positive, for each label there is a point of its component through C strictly nearer than one to x(t). These finitely many strict inequalities persist with x(t) moved slightly outward, while C is then farther than one. Nonstraddling excludes all the labels there and the other labels are already absent nearby. If all signs are negative shift inward instead.

Let p,q be the lifted sector indices containing t,t+180 respectively. For any positive and negative choices, take the lifts f,h of their indices satisfying

                         p<f<q,      q<h<p+6.

In particular 2≤q−p≤4 and 2≤h−f≤4. Every opposite-sign pair is nonadjacent on the cycle, so all are active except at most the missing a₀b₀. An exact two-label list is active. On a three-label list there are two cross-sign choices, so at least one is active. Select an active pair with these opposite signs.

## 4. Lifted weight

On generic grids of 6N points t at spacing 60/N avoiding the exceptional angles, make the choices of §3 periodically. Thus f,h each increase by six upon increasing t by 360. All active pairs are attained on sufficiently fine grids by their exact intervals. Selections at spacing 60 are disjoint by transversality.

For all sufficiently fine grids any two consecutive selections share a label, since a contrary subsequential limit would have four rim labels. A shared label retains its sign: its sector has positive length and cannot be wholly on opposite sides of two semicircles shifted by less than that length. Its lifted index stays unchanged as the same real sector copy is used (the two shifted semicircles together have span less than 360). Therefore a transition between distinct pairs changes just one index f or h, by at most two since 2≤h−f≤4 at both ends.

Give that transition weight equal to the increase of f+h. This is determined by the ordered pair of unordered selections: it is the unique integer of absolute value at most two congruent modulo six to the incoming label minus the outgoing one. The reverse weight is its negative. The cyclic total is

                                12.

Every transition requires the triple formed by the two pairs somewhere on the rim for sufficiently fine grids, by compactness. More precisely at any limit of such transitions as the mesh size tends to zero, the triple is present at the limiting position. No regularity of the switch loci is required.