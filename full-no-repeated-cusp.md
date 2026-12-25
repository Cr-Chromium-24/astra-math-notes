# A normalized full-support site cannot have a repeated antipodal cusp hue

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This sharpens the previous normalized valence bound t=6,d≤7 to d=6 exactly. It concerns the regular locally finite map class and the checked curvilinear degree-normalized angular profile. No claim about full sites with arbitrary repeated-sector profiles before preparation or general measurable/proper plane colorings.

## 1. Scope

Let p be a full-support point in a locally finite Jordan semialgebraic map with six proper open hue interiors U_i and closure supports F_i. Use the degree-normalized property from 'curvilinear-wedge-degree-preparation.md':
* Any repeated hue occurs in exactly two local sectors, both with zero limiting angle and antipodal limiting rays.
* Each singly occurring positive sector has limiting opening at most π; zero-opening singles are permitted.
* The local limiting sector openings sum to 2π and are in their fixed cyclic order.

We use the previous checked incident sign uniqueness: if q is unit from p and supports hue h, all h regions incident at p have one common strict sign relative to S(q,1), and the matching sign at q relative to S(p,1). In particular the limiting directions of all actual hue-h sectors at p must lie in the corresponding closed semicircle of directions (take limits in |p+r e-q|²-1=r²-2r(q-p)·e). A fixed positive-opening interior direction or cusp-sector directional limit suffices for this inequality; no straight radial cusp is assumed.

Because p is full, its entire unit circle is in the boundary (no actual hue interior can be unit from p). Generic rim arcs have one actual inside and one actual outside label, both supported at p. The finitely many vertices/arc changes can be avoided along any given six-angle orbit by avoiding finitely many base angles. We call an angle generic here if additionally its tangent rays avoid all finitely many limiting sector boundary rays at p.

At generic adjacent positions distance one apart on S(p), the two side-label palettes are disjoint. Indeed if a hue occurred at both, the corresponding short adjoining rim pieces could be angularly perturbed to yield chord distances both strictly below and above one. Approximate those pairs from the two fixed actual connected adjoining hue regions; their connected product cannot then avoid distance one. This uses only actual side labels and finite local incidence.

## 2. Tangent-ray counts and maximum occurrence capacity

Fix a generic six-angle orbit q_j=p+e(theta+j*pi/3), j mod6. Its six limiting tangent rays at p are the equally spaced rays at angles theta+pi/2+j*pi/3. The opposite tangent ray to each is also in the list.

Every repeated hue is unavailable in either rim palette at every q_j: its two antipodal limiting cusp directions have strictly opposite projections on q_j-p by genericity (neither is tangent). So the required common half-plane of limiting directions fails for either sign.

Let s be the number of singly occurring hues. For each such hue h, define m_h to be the number of these six tangent rays strictly inside its limiting sector. A zero-opening single has count zero. The positive limiting sectors partition all six generic rays, and each has opening≤π, so
                0≤m_h≤3,        Σ_h m_h=6.                 (2.1)
No two opposite rays occur inside one sector because of the width bound and genericity.

For a given singly occurring hue h, each of its m_h strictly interior tangent rays disqualifies it from NEAR and FAR shared support at exactly the two opposite directions whose separating line has that ray. They are distinct pairs. Therefore the eligible positions for h (using only the necessary limiting angular condition) consist of 3−m_h consecutive NEAR positions and their opposite 3−m_h consecutive FAR positions. To see the consecutive assertion, the NEAR normals must have the whole limiting sector within their centered closed semicircle, i.e. lie in a single interval of length π minus sector opening; generic endpoints do not cause ambiguity. The two blocks have equal cardinality by 180° reversal. Any actual inside rim occurrence of h must be in its NEAR block, and any actual outside occurrence in FAR block. The two blocks are disjoint at generic directions.

By adjacent palette disjointness, all actual occurrence positions of one hue form an independent set in the cyclic six positions, with at most one occurrence at each position. Thus the following exact capacity upper bounds apply:
    m_h       0   1   2   3
    capacity  3   2   2   0 .
For m=0 use the independent set bound three on C6. For m=1 use the two opposite consecutive two-position blocks; at most one occurrence in each. For m=2 one position in each block. For m=3 none. In particular a positive count always decreases capacity below three.

Every q_j has TWO distinct actual labels (the two open sides of the full source rim), hence the six positions require twelve occurrences total, counted with multiplicity across positions. All these must come from singly occurring hues.

If there are at least two repeated hues, s≤4. The total single-hue capacity is then strictly less than 3s≤12 because at least one count is positive by (2.1). This is impossible.

Suppose exactly one repeated hue, so s=5. Write n_m for the number of single hues of count m. Then n_0+n_1+n_2+n_3=5, n_1+2n_2+3n_3=6. The capacity sum must be at least twelve, or n_1+n_2+3n_3≤3 (subtract from max 15). If n_3≥1, the count equation would require either another positive count, violating the latter inequality, or n_3≥2, also violating it. Thus n_3=0 and n_1+n_2≤3. The count sum six forces n_2=3,n_1=0,n_0=2. In every generic orbit the sorted counts are therefore exactly
                           (0,0,2,2,2),                      (2.2)
and every capacity is saturated.

## 3. Global angular widths forced by (2.2)

The conclusion (2.2) holds for EVERY generic base theta, not just a finite chosen sample. For a fixed limiting sector of width ω∈[0,π], when the six-ray lattice rotates through one 60° phase, the number of its rays strictly within the sector is either floor(ω/(π/3)) or ceil(ω/(π/3)). If ω/(π/3) is not integral, both values occur on nonempty open subsets of the phase interval: this follows by counting the integers strictly inside an interval of length ω/(π/3) as its left endpoint varies mod1; the two subsets have lengths the fractional part and its complement. Removing finitely many nongeneric phases cannot eliminate either nonempty interval. If the ratio is integral, the count is that integer at every phase away from endpoint coincidences.

Since for each single hue the count must ALWAYS be either zero or two by (2.2), no pair of consecutive values can occur. Its sector width is therefore exactly zero or 2π/3. Since widths sum to 2π there are exactly three positive singles of opening 120°, two zero-opening singles, and the one repeated hue's two zero-opening sectors. The three positive sectors tile the complete limiting angle circle, in order, with only zero-angle directions between them. Their central limiting directions are thus separated successively by exactly 120°.

## 4. Final parity contradiction

Fix any generic orbit again. For each of the three broad 120° singles, its NEAR interval of allowable normals has width 60°, so contains precisely one orbit position; the three such NEAR intervals are spaced exactly120°, hence these three positions occupy one parity class of C6. Their FAR positions are the antipodal ones (shift by three), filling the other parity class. Capacity saturation from (2.2) says each broad hue uses both of its only two available positions. Thus at every orbit position exactly one of the two actual side labels is its broad hue. In one parity class that label is INSIDE (NEAR); in the other it is OUTSIDE (FAR).

The two zero-opening single hues each have capacity three, again saturated. Each has to occupy an independent set of size three in C6, necessarily an entire parity class. Since there is just one remaining side-label slot at every angle after the broad labels, these zero hues occupy the two distinct parity classes. But in a given parity class the remaining slots all have the SAME sign (opposite to the broad label's sign). A zero-opening hue with one fixed limiting direction can use any one sign only at three CONSECUTIVE positions of a generic orbit (the normals in its relevant semicircle). Three consecutive positions cannot contain an entire alternating parity triple. This contradicts saturation.

Thus the one-repeat case is impossible as well.

## 5. Conclusion

Every full-support site in a map satisfying this degree-normalized angular profile is simple in the exact local sense of six distinct hue sectors and no repeats; its true degree is six. Zero-width single sectors still may be present. The proof requires neither witnessing of full sites nor any assumptions about other high or low vertices besides the locally finite regular geometry ensuring actual rim and local sectors. This strengthens the earlier dual-angle valence result (t=6,d≤7), and puts all normalized full sites within the scope of the earlier simple-full packing theorem.

The argument is analytic and involves no numerical sampling or solver. It does not itself exclude full sites, exact-five sites with repeats, or a full six-color map. The regular-map high-support branch remains open.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present conclusions have only their stated regular-map scope.
