# Corridors between opposed primary spans at a transmitter

**Mandatory correction:** Read the [rank-set erratum to §2](two-shared-corridors-errata.md) with this proof.

Working mathematical manuscript. Hand proof, not peer reviewed.

Work under [the prepared two-shared assumptions](two-shared-edge-types.md), including (T), and use [the opposed primary states](two-shared-primary-boundary.md). Put the dual center C at the origin, with diagonals A and B and exterior hues h,g. Suppose there is at least one high A primary, put at bearing 0. Use degree notation.

**Theorem.** If there are no two exterior doubles on this circle 60 degrees apart, there are two occupied lifts of each primary sector, and both extreme A points in each lift are low. If B has a high primary as well, this also holds for both extremes of B in each lift.

## 1. Tip extension at an extreme point

By [the primary boundary test](two-shared-primary-boundary.md), a high A primary X has B primaries at both 60-neighbors. If A approaches X only from the side of increasing angle, both B neighbors have B intervals approaching them from the **decreasing** side; interchange increasing and decreasing for the reverse case. Here the one-sided premise means A approaches on that side and is absent in a short interval on the other.

To prove this put X at bearing 0. The [single receiver test](two-shared-mixed-bare.md) and [translated tip table](two-shared-mixed-order.md) give bare B at both neighbors unless X is dual with different translated pairs. Bare B supplies full neighborhoods in the primary state. In the last case use the notation
\[
 A=ij,\quad B=cd,\quad S(X)=ijhg,\qquad E=e_{60},\quad F=e_{300}.
\]
Name i inner relative to C and j outer, and use ih,jg as the two activated pairs at X. The true ij contact at X is pinned to the circle of C by the opposite radial restrictions there; hence its actual arm points upward by our one-sided premise. The tip table gives jg translated at E and ih at F, with E allowing only c,d,h and F only c,d,g.

Near the upper representative 60 there are interior exact jg activation radii at X. In their perpendicular tangent sectors the ray near 150 is i and the one near 330 h, since i is confined to the closed inner side relative to C. Thus h near E is confined to the exterior of the open unit disk about X: the h ray has strict negative projection toward E from X, at bearing 120. The decreasing tangent on the circle of C at E points strictly into that disk. This forces cd on that side. At the upper representative 120 use ih activation radii similarly, noting that taking antipodes just interchanges the two tangent sectors. The ray near 210 is g since j is confined to the closed outer side. Its projection toward F, at bearing 240 from X, is positive. The decreasing tangent at F on the circle of C is strictly outward relative to X; g is excluded, again forcing cd. This proves the tip extension without assuming it at arbitrary sides of a boundary.

## 2. Ordered B ranks

Use [the projective sectors of the no-dual argument, §2](two-shared-no-dual.md). Its calculation applies here by disjointness of primary projections and the true cross contacts, not by a prohibition of high primaries. The sector of B avoids 0 and spans a closed projective range \([L,R]\) in \((0,180)\) with
\[
                    L\le60,\qquad R\ge120
\]
by the two tips of our original X. The A sector fits strictly in \((R-180,L)\) modulo 180. Both B lifts are occupied, at 60 and 300 respectively.

By [translation at X](two-shared-primary-boundary.md), each maximal nondegenerate B interval translates to one of at most two fixed pairs. Assign it the color h or g according to the exterior **missing** in that pair. Denote the two closed classes by \(B_h,B_g\), taking closures after the assignment. They are disjoint: a meeting point would translate to a unit neighbor of X carrying all four labels of X, contrary to (T). They exhaust B by its closure-of-interior definition. Each low B boundary carries its class color as its only exterior, by the translation test and passage to limits of interval endpoints. For the latter passage a boundary not itself an endpoint is approached by shrinking intervals, and low order is open.

On an open arc free of A use the closed ranks in this order
\[
                              B_g<g<h<B_h ,
\]
where the middle two are the closures of the exterior traces outside both primaries. For comparisons at angles 60 apart within this arc all B points involved are low: a high B point has A at both shifts. Thus only adjacent rank intersections are possible at either position of such a comparison. An intersection of B and an exterior occurs at a boundary. A repetition of such an intersection at spacing 60 would give identical robust triples at unit distance, contrary to complementary coverage. A repetition of the middle intersection is forbidden by hypothesis.

On a dense open set of comparison parameters the ranks at both positions are unique and different: use locally constant memberships and transversality of the unit chord, hence no same hue can be through at both. The strict comparison sign is constant throughout this generic set within a connected comparison interval. Indeed if the closures of opposite comparisons met, the two limiting rank lists, each a singleton or two consecutive ranks, would have to contain the same consecutive pair. This is the forbidden repetition.

It follows that such an A-free open corridor has length at most 180 degrees. Otherwise four generic positions spaced by 60 would force all four ranks strictly in order; the first of the four can be taken arbitrarily close to an A endpoint of a maximal corridor, where B is absent. Also every occurrence of either B class lies in the first or last 60 of that corridor, with the end determined by its rank and the sign of comparison. Indeed an extreme rank cannot have a generic comparison on its forbidden side; take limits from interval interiors. In particular no B point can be farther than 60 from both ends.

## 3. Long and short corridors

The two A lifts must both be occupied. A single occupied lift would span less than 120, leaving an A-free corridor longer than 180. Each occupied lift has two distinct extreme points, by the definition using closures of nondegenerate intervals.

Write \(v\) for the last point of the A lift near zero and \(180+u'\) for the first point in the next lift. The open arc between them is an A-free corridor. If its length exceeds 120, neither endpoint can be high. Indeed by §1 a high left endpoint puts B points just **beyond** \(v+60\); a high right endpoint puts B points just **before** \(120+u'\). Either gives a B point farther than 60 from both ends.

If instead \(v-u'\ge60\), then \(v>R-120\) and \(u'<L-60\) by the strict sector bounds. The shifted bearing \(v-60\), represented by \(v+120\), is strictly above R in \((0,180)\). Similarly the shift of \(180+u'\) by 60, represented by \(u'+60\), is strictly below L. Thus neither endpoint can be high by the tip requirement.

The same reasoning with the lifts exchanged proves all four assertions for A. If B has a high primary as well, we can restart at that point and exchange the types.

*Independently checked AI-assisted working proof; not peer reviewed.*
