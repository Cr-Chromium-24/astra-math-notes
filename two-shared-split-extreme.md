# A split extreme requires two nearby incoming sites

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the prepared two-shared assumptions](two-shared-edge-types.md), including (T), and [the transmitter convention](two-shared-predecessor.md). Put a dual transmitter O at the origin with primary types A and B. Let \(X=e_0\) be a high A point, dual, with **split translates** in [the tip table](two-shared-mixed-order.md). In the lift of the projective A sector containing 0 assume X is the **first** point. Angles are in degrees. The opposite case of a last point follows by reflection.

**Theorem.** There are two predecessors \(Q\to O,\ P\to O\) at bearings q,p with
\[
                       -60<q<0<p<60,\qquad p-q>60 .
\]
In fact take q largest in its displayed range; there is still such a p.

## 1. Restriction on incoming bearings and exterior comparisons

Use [corridors §§1–2](two-shared-corridors.md), with the [rank clarification](two-shared-corridors-errata.md). We do **not** assume nonrepetition of exterior doubles. The B projective range is \([L,R]\subset(0,180)\) with \(L\le60,\ R\ge120\); A is in \((R-180,L)\) modulo 180. Assign the B classes by translation through X. With exterior names h,g chosen accordingly, the 60 tip is in \(B_h\), the 300 tip in \(B_g\), and both have B on the decreasing side, by the tip table and the one-sided calculation of corridors §1. In projection \(B_h\) precedes \(B_g\).

Every repeated exterior double at spacing 60 consists of an incoming predecessor and a low tip, by [item 2 of the transmitter existence proof](two-shared-forces-mixed.md). The predecessor indeed supplies the approaching shared arcs by the edge types. Conversely each predecessor at z has exterior-double neighbors at \(z\pm60\), and low primary anchors of different types at \(z\pm120\), by [the predecessor theorem](two-shared-predecessor.md) and the tip table. Near z on the rim the exterior hues switch: they cover since the shared cross cannot activate at O; at the predecessor the two have strict opposite signs on an interior activation radius, so each can occupy only one of the opposite tangent rays. Thus each punctured side has just its one exterior letter. At the tips \(z\pm60\) the exterior hues also cover locally, since at most one central hue is available. The choices there on the two punctured sides are opposite the corresponding ones at z by transversality.

The bearing of any predecessor cannot project to the **interior** of the B range. Indeed its shared cross has a true arm at O perpendicular in the limit to its bearing. For the member of B in this cross, the role at all B points taken in upper representation is fixed by the opposite pure tangent sectors from A, choosing a radius close enough to 0 in the A sector. A tangent to a bearing strictly between two B representatives would have opposite strict projections at them, impossible by nonstraddling. Also, there are only finitely many predecessors: each pins its shared cross at O to its own circle by opposite radial sides, and a fixed true continuum of that cross through O determines a unique circle on any nondegenerate initial part.

On A-free intervals compare at spacing 60 using the ranks
\[
                             B_h<h<g<B_g .
\]
The comparison sign can change only at a repeated exterior double. Indeed the argument in corridors §2 excludes all other changes; high B positions do not participate and the generic rank lists are disjoint, not necessarily singletons.

## 2. A first reversal and a separated A portion

The angular interval from just before \(-120\) up to but not including 0 is A-free by the sector bounds and the first-point hypothesis. At \(-120-\epsilon,-60-\epsilon,-\epsilon\) the middle point is \(B_g\), an extreme, for small generic positive \(\epsilon\). Thus the comparisons reverse. A repetition cannot involve a position at or just below \(-60\), where B holds, nor can a predecessor be strictly between \(-120\) and \(-60\), by the B range. This supplies a predecessor at some \(q\in(-60,0)\). Choose the largest such q.

Put \(t=60+q\). The interval \((q,0)\) has neither primary: the B range ends no later than \(180+q\). On this interval compare \(s-60\) to s. The sign is strictly greater at generic parameters, by the comparison just before 0 and the absence of further repetitions: the first positions project strictly inside the B range, and no later predecessor is allowed in the second positions. Hence just after q the exterior at s is h, and those at \(s\pm60\) are g by the switch description.

Assume there is no predecessor in \((t,60)\). There must then be an A position there. Indeed otherwise the comparison of s with \(s+60\) cannot reverse for \(q<s<0\). Initially it is strictly increasing; terminally it is decreasing because of \(B_h\) just below 60.

Denote the extreme A positions in \((t,60)\) by u and v. Both ends of this open range are outside A, t being an exterior-double low tip and 60 a B tip. Thus
\[
                       0<t<u<v<60 .
\]
Every A position here is low: subtracting 60 lands in \((q,0)\) with neither primary. The first boundary u has exterior g, the last v has h. Indeed up to the first position the comparison at \(s,s+60\) is increasing, so the second rank is g or \(B_g\) generically, since the first is an exterior. Similarly after the last position the second rank is h or \(B_h\). Use closedness and disjointness from B near u,v.

There is also an A position at \(180+t\), a low anchor of q. Its other anchor at \(60+t\) projects strictly inside the B range, hence cannot be A. Write \(180+u',180+v'\) for the extreme A points of this second lift. In particular \(v'\ge t\), and the last point is low: if \(v'>t\), its shift down by 60 has bearing \(120+v'>180+q\), beyond the entire projected B range.

## 3. Capacity

There is a low B+h boundary and a low B+g boundary. Indeed the first B point of the lift containing 60 and the last of the lift containing 300 have the indicated colors by the ordered translation. Both are low: any high B point has its two A shifts, forcing its projective bearing strictly between 60 and 120 since A lies strictly in \((-60,60)\) modulo 180. The low A boundaries therefore number at most four by the [partner bound](equal-four-1-contacts.md), two of each exterior class.

If B has a high primary point, each nondegenerate A interval with two low ends is homogeneous by [the translation test](two-shared-primary-boundary.md). The separated portion \([u,v]\) with different colors must then have at least four low boundaries, in addition to the low end \(180+v'\), impossible.

Thus B has no high primary points. By the two colors at u,v the same four-boundary capacity applies to B. Hence B consists of precisely two intervals. As in [the two-span test](two-shared-two-spans.md), with no use here of its nonrepetition hypothesis, these have the form
\[
 [r,60+a],\qquad[240+b,300+c],\qquad
 0\le a<r<60,\quad 0\le c<b<60,\quad a\le b .
\]
Indeed each interval has ends of one color by translation through X and therefore length strictly below 60 by the identical-triple test. The order follows from the translated tip table. The h interval is first.

No high A point can occur in the second lift: its two shifted B positions would require its angle both at most \(120+a\) and at least \(180+b\). Thus \(180+u',180+v'\) are both low. They and u,v exhaust the capacity, so the second lift is a single interval whose two endpoints use g and h in some order.

## 4. The last two tests

If \(180+v'\) uses h, use v and \(180+v'\) against the two ends of the B+g interval. The first pair are finishes in opposite lifts, with \(v,v'\in(0,60)\), and the other pair are a start and a finish on the same interval. Both pairs differ in effective signs and have separation below 60 in projection, contrary to [the close-cell test](two-shared-close-cell.md).

Suppose \(180+v'\) instead uses g. Then \(v'\ge b\). Otherwise the exterior gap \((180+v',240+b)\) is longer than 60, with g at both ends. Thus a repeated exterior double occurs in comparing the initial and final portions at spacing 60, since without it the choices would be constant opposite. The second position \(240+s\), \(v'<s<b\), projects strictly inside the B range and cannot be the predecessor. But a predecessor at the first position \(180+s\) has a B anchor at \(60+s\) (only that type is possible there in projection) and an A anchor at \(s-60\), contrary to the first-point hypothesis.

Apply [the midpoint obstruction](two-shared-midpoint-cell.md) to the two B+h ends and the A+g points at \(u,180+v'\). The first pair has opposite effective signs and separation below 60. Its midpoint direction is \((r+60+a)/2\); the difference vector of the second pair has direction \((u+v')/2\). Both \(u,v'\) lie below r by the projective sector bound. But
\[
              0< r+60+a-u-v' <120
\]
since \(r<60,\ v'\ge b\ge a,\ u>0\). This violates the strict midpoint angle bound, completing the proof.

*Independently checked AI-assisted working proof; not peer reviewed.*
