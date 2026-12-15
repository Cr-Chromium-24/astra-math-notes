# 3. The angular sectors of a dual square

Part of [Equal four-label edges](equal-four-edges.md). We use [contacts](equal-four-1-contacts.md) and [entry](equal-four-2-entry.md). Our square centers are high-edge endpoints or dual poles of complementary triples. Their four labels are partitioned into two diagonals, the only missing robust edges. When a dual pole has a high neighbor, this partition is necessarily also the partition of Part 2. Write h for the number of high neighbors.

## 1. Thresholds when h>0

Take a high edge x=0, y=e₀, with exact central labels 1234 and outsiders k,m. On Γₓ near y use A=12 above, B=34 below, and on Γ_y near x use 13 above, 24 below. This naming is possible by the different matchings. Call a direction upper or lower according to its vertical sign.

There are true contacts 14,23 at x with limiting rays strictly to the right and left respectively. Indeed take interior radii a,b of A,B just above and below y at bearings ±δ. The opposite signs at x of Part 2 §1 are positive for 1 on a and 4 on b, negative for 2,3 respectively, by the true 13,24 arms through x. In the closed sector through the right horizontal between −Ja and Jb, only 1,4 can occur sufficiently near x: the forbidden limiting signs exclude 2,3 even on the bounding rays. On those rays the transverse test at a,b forces respectively 4 and 1. The annular rectangle crossing of Part 1 gives a true common 14 continuum K with limiting bearings in [−90+δ,90−δ]. Similarly a 23 continuum L has limiting bearings in [90+δ,270−δ]. Thus all four cross contacts are true.

Take any such limiting bearings α,β of K,L respectively. For any nonhorizontal w∈Γₓ reduce its bearing modulo 180 to θ∈(0,180). The necessary central tests are
                        
                1 ⇒ θ≤α+90,       4 ⇒ θ≥α+90,
                2 ⇒ θ≤β−90,       3 ⇒ θ≥β−90.

In fact at an upper w the 13 arm through x gives both labels the inner role whenever present, and the 24 arm the outer role. Use K,L and nonstraddling for the projections of α,β on w. The lower case reverses both roles and projections. Thus all A bearings precede all B bearings modulo 180. At −y neither 2 nor 3 is possible: L has points strictly closer than one to −y from its leftward secant while the 13 and 24 arms on Γ_y have only farther points off x. In particular neither diagonal occurs there.

Any additional high neighbor z has the identical four labels. Its nonhorizontal direction pins K,L to Γ_z, because their two labels have opposite roles. There is at most one such z since a nondegenerate continuum cannot lie on two distinct circles. Thus h≤2. When z=e_a is in the upper semicircle both thresholds equal a. All A intervals are in [0,a] or [180,180+a], B in the complementary sectors. Neither diagonal occurs at the antipode of either high neighbor, applying the same test with the other neighbor chosen first.

## 2. No high equilateral triangle

If h=2 take the high neighbors at 0°,a with 0<a<180 by choosing axes and labels. One cannot have a=60. Otherwise x=0,y=e₀,z=e₆₀ form an equilateral triangle of high centers with the same four labels and three different matchings. Translate that triangle by e_{60j+t}, j=0,…,5, for generic small positive t. In each column the three translated lists are disjoint by transversality (choose all memberships locally constant and avoid parallelism). Each site without an outsider must contain one whole diagonal of its own row center: otherwise its list lies in a robust cross edge there. Two such sites in a column are impossible since different matchings intersect. Hence exactly one slot is without outsiders, and the two others carry one distinct outsider each.

Near the original three vertices the outsiders are absent, so the outsider-free rows in successive columns are
                        
                               x,x,y,y,z,z.

No outsider repeats in adjacent columns of one row. Starting with k at y₀ forces
                 
                  z₀=m, y₁=m, z₁=k, z₂=m, x₂=k,
                  z₃=k, x₃=m, x₄=k, y₄=m, y₅=k,

contrary to y₀. This proves the assertion.

## 3. Primary states, endpoints and cells

A primary interval carries a given diagonal with opposite radial roles relative to the center. For h>0 the roles at nonhorizontal positions follow from §1; use the closures from interval interiors to include high switches. For h=0 we work only at an actual dual pole of a partnership. Each central hue has a one-sided arm through the pole on one of the two original triple circles by Part 1 §3. At any rim point carrying that hue, its comparison to the arm is strict somewhere: the rim point cannot be the arm's own circle center since that center lacks the hue. Thus a local radial role exists and persists by this strict witness. The two primary states in either case are the closures of interiors of the opposed-pair loci. Use maximal nondegenerate closed intervals for their arcs. A start or end means in positive angular order. A gap is a component of the open complement of both states.

The two exterior labels are compulsory as a union outside the primary states. Indeed, on an open interval without them take a dense open set of constant lists. Each must include a diagonal by the robust cross-edge test. For h=0 both roles must occur because both open radial sides of the interval have to be covered. Cross labels of opposite roles cannot persist over an interval: their fixed true common continuum through the center would be pinned to every one of its unit circles. Hence an opposed diagonal occurs. The same reasoning works for h>0 off the horizontal, or use §1. The primary states can meet only at a high switch. No opposed interval of one diagonal, including its limiting points off high sites, can be antipodal to one of the other: the two inward labels would have their true common continuum through the center in two externally tangent closed disks by nonstraddling. The antipodes of high sites have already been excluded.

Each low endpoint has exactly its pair plus one exterior label. Otherwise a neighborhood without either exterior would extend the primary state and hence the interval. Each such endpoint is a robust triple. Indeed the primary pair gives its edge by the intervals. The opposite-side half-box argument of Part 1 §3 applies: on each radial side only its primary and the exterior can occur. Genuine points of both primaries approach on their respective sides. If the exterior also approaches on both sides, binary crossing on each gives both required edges. If not, one side is wholly its primary, putting that label on the rim nearby. Arbitrarily close points of the rim missing the other primary must exist since the interval fails to extend. They give short intervals carrying the exterior as well by closure from the other side, hence a robust edge to the first primary. On the other open side the exterior and its primary both approach, yielding the last edge. The same proof applies to a boundary point approached by interval interiors where the pair fails to extend over a neighborhood, even if there are infinitely many intervals. The radial roles persist there.

Call the classes of low endpoints A+k,A+m,B+k,B+m. Any pair of complementary classes gives a **cell** of all cross partnerships on this rim: endpoints of different diagonals cannot be antipodal and their distance is thus strictly below two. The center is a dual pole for each partnership. Conversely partners using this dual pole occur as such endpoints by Part 1 §3: the common one-sided pair cannot go through against the other pole, which retains at least one member. Their retained pairs must be the diagonals because they are nonrobust at the center. In any cell each class has at most two members, by the three-pole bound at a fixed member of the opposite class. Such endpoint counts never presume global local finiteness.

A partnered endpoint has a true exterior arm on the original rim leading away from the primary interval, by Part 1 §3. In particular its exterior occurs on the other pole. The interval extends for strictly less than 60 if at least one end is partnered. Here are details also useful in a later endpoint test.

## 4. Unit spacings

Every primary interval has length ≤60 by transversality. Suppose a partnered end v is unit from a second endpoint w of the same diagonal or a high switch. Its exterior k has a through-arc on Γ_w near v. If w is low, the exteriors differ by complementary coverage (identical robust triples cannot be unit apart), and the same coverage at w forces k. If w is high, every point on Γ_w without an exterior must include a w-diagonal; none is available near v since the matchings differ. Thus k is again forced. The other pole v+u for any complementary partner u on the original rim is a k witness, hence collinear with v,w. It cannot be w since it is high and carries k. Therefore
                             
                         v+u=2v−w,       u=v−w.

Punctured points of the k through-arc on Γ_w are strictly farther than one from v+u. If w lies 60 away on the active side at v, the outgoing k arm at v on the original rim points toward v+u, contradicting nonstraddling. This is the claimed strict bound. If w lies on the other side we only use the displayed necessary direction, not this contradiction.

In any gap, the comparison of Part 2 §2 gives length ≤120 and opposite exterior ends if longer than 60. A double exterior in a gap has both 60-neighbors in primary states: no low open exterior portion can contain either neighbor. The following local observation will be used several times. Group the arcs touching at high switches into clusters and leave the ordinary arcs as their own clusters. Suppose every cluster is narrower than 120 and each cluster with both adjacent gaps spans more than 120. Then a double exterior inside a gap has its two 60-neighbors in the two immediately adjacent clusters: they cannot both lie on the same cluster or skip a whole cluster and its two adjacent gaps. Any cluster narrower than 60 switches exteriors. On either side of that cluster of width b, in the adjacent open gap up to distance 60−b from its near end, no double exterior can occur because the shifted neighbor would skip the cluster. Thus these open portions have constant exteriors. Choose distances inside them summing to 60−b, possible by the total span bound; the two resulting points are 60 apart with opposite exteriors. Take closures at the ends.

## 5. If there were no cell at a high-edge endpoint

Assume h>0. If both diagonals have low endpoints but there is no cell, all low endpoints use a single common exterior k. The same holds for any boundary approached only by accumulating intervals, by closedness. On an open interval free of B the ordered comparison of Part 2 §2 applies to A<k<m, taking exterior traces from outside A. The extreme states do not meet, and a repeated adjacent-state intersection at spacing 60 would give identical robust triples or two double exteriors, both impossible. Consequently the span of A within that interval is at most 60. Interchange A,B for the other test.

On each open semicircle cut by the high diameter, all A intervals precede all B intervals by §1. Each of the resulting at most four spans has length ≤60 by the preceding argument on slightly shorter open intervals. The first and last spans meet at the chosen high neighbor; the antipode has an open gap. A span with two low ends is strictly shorter than 60 because otherwise identical robust triples occur at unit distance. Every external gap has length at most 60 because its endpoints use the same exterior.

Fewer than four spans cannot suffice: with n spans there are at most n−1 external gaps. With four spans and at most two positive external gaps, equality in the length bounds would be needed everywhere, but at least one span has two low ends. Indeed only one additional high switch is possible and the middle gap is positive.

With four spans and three positive external gaps both middle spans have two low ends. For either such span of length b<60, let r,s be its adjacent gap lengths. If r+b and s+b both exceed 60, the comparisons at spacing 60 from the preceding gap to the following gap would force opposite constant exteriors on two open portions reaching respectively the end of the first gap and the beginning of the second. Yet both must be k. This follows directly by intersecting the first gap with the second shifted back by 60. Thus one of r+b or s+b is ≤60. Counting that pair as one length and the other middle span as strictly below 60 gives a total below 360.

Therefore if there is no cell some diagonal has no low ends. Its entire state must be one arc between the two high switches: any interval requires two ends, the antipode of the original switch is absent and there are at most two high sites. The length is at most 60 and equality is impossible by §2. This remaining case is ruled out in [Part 4](equal-four-4-walls.md).
