# An incoming marker at each high extreme

Working mathematical manuscript. Hand proof, not peer reviewed.

Use a [prepared two-shared sample](two-shared-edge-types.md), so (T) holds. Let O be a [dual transmitter](two-shared-predecessor.md) with diagonals A and B, at the origin. Assume it has a high A primary \(X=e_0\) which is a dual receiver with **split** translates. This applies in particular to an internal step of a backwards transmitting walk, since a receiver which itself transmits has split translates. We use degrees and [opposed primary states](two-shared-primary-boundary.md), taking closures of interiors in the definition. Other high receivers are not initially assumed split.

## 1. Projection and capacity

Use projective coordinates for the A and B sectors with extreme bearings
\[
   R-180<l\le0\le d<L,\qquad
                 0<L\le60<120\le R<180
\]
where A projects into \([l,d]\), B into \([L,R]\), with those endpoints attained. These are [the ordered sectors](two-shared-no-dual.md), §2, as used in [the corridor argument](two-shared-corridors.md). A and B high points have both 60-neighbors primary of the other type, necessarily low. Denote the direct lifts of the two ranges by \(A^+,B^+\), and their translates by 180 by \(A^-,B^-\). We use the same notation for the sets of marks in those lifts. Every high A point has projected coordinate in
\[
                        [L-60,R-120]\subset(d-60,l+60)
\]
and every high B point in
\[
                        [120+l,60+d]\subset(60,120).
\]
Indeed their shifted points have projected bearings \(60+x,120+x\) for A at x, and \(y-60,y-120\) for B at y. For B these representatives are forced: if \(y\le60\), the shift \(y+60\) projects outside the open range \((-60,60)\) of A; likewise for \(y\ge120\).

Assign the opposite B intervals their exterior color by translation through X, namely the exterior missing from the translated pair, as in [corridors §2](two-shared-corridors.md). Name the colors h and g so \(B_h\) contains 60 and \(B_g\) contains 300. Their projected classes are **strictly ordered**, h before g. Indeed the two translated primary types at X have disjoint ordered projective sectors, with cut at horizontal by the actual vertical shared arm, as in [the back-turn proof §1](two-shared-back-step.md); only the split table and true-contact test are used for this ordering. The first point of \(B^+\) and last point of \(B^-\) thus have colors h and g respectively and are low, by the projected high ranges.

Every low primary boundary is a robust triple with the corresponding exterior. Complementary boundary classes are completely partnered, so whenever both are occupied each has at most two members by [the contact bound §2](equal-four-1-contacts.md). Thus there are at most two low A boundaries of either color. Also **every** high A primary is dual: at it the B intervals with low ends of the two colors just found require two distinct translated active pairs by [the translation test](two-shared-primary-boundary.md), §2. At a low boundary not itself an interval end one can take nearby interval ends, of the same color since the opposite exterior is absent locally. Once both low A colors are known to occur, the same statements apply with types exchanged. In either direction a dual receiver gives two ordered projected color classes, if both colors occur. This uses only the vertical shared arm and the ordering of exact interior translates in [the split-table calculation §3](two-shared-mixed-order.md) up to its last sentence, not a requirement that the two particular tips translate differently. For repeated tips this order is also given in [the wide-switch argument §1](two-shared-wide-switch.md). Changing the cut outside the relevant projective sector leaves a strict order or its reverse.

## 2. The marker

Suppose the **first point** of either occupied A lift is high. There exists a projected coordinate
\[
                         R-120\le t<60,\qquad t>0 ,
\]
with a low exterior double (both h and g, hence not primary) at t on that lift, and a low A point at t on the **opposite** lift. In particular the opposite lift is occupied and its last point is low. If the **last point** of an A lift is high, the reflected statement holds, with a negative coordinate at or before all high A projections and a low first point in the opposite lift.

Here is the proof. Write x for the actual angle of the high first point, using a lift to the real line. Just before \(x-60\) there are B intervals. More precisely the B state is through on a short left interval: the shared arm at x is on the increasing side by the first-point premise and the true cross of the dual receiver. In the split case [the one-sided tip test](two-shared-corridors.md), §1, applies. In the repeated-pair case the tips are bare, by [the tip table](two-shared-mixed-order.md).

The open corridor from just before \(x-120\) up to x is A-free: the two tips bound its projected A sector strictly inside \((x-60,x+60)\) modulo 180, and x is first in its lift. For generic small positive \(\epsilon\), in the ordered ranks
\[
                           B_h<h<g<B_g
\]
the middle of \(x-120-\epsilon,x-60-\epsilon,x-\epsilon\) has an extreme rank. The two adjacent strict comparisons therefore have opposite signs. By [the rank argument](two-shared-corridors.md) with its [mandatory clarification](two-shared-corridors-errata.md), the sign changes only at a repeated exterior double at spacing 60. Indeed a repeated primary-boundary intersection would give identical robust triples at unit distance; high B points do not participate in the comparison. The reversal can be taken with the first position strictly between \(x-120,x-60\): near \(x-120\) on the left the second position is B and the tip itself is low B.

One of the repeated exterior doubles is a predecessor by [the transmitter test](two-shared-forces-mixed.md), item 2, and [edge types](two-shared-edge-types.md). It cannot be the first position: a predecessor direction cannot project strictly between two B marks, by the true shared cross at O perpendicular to that direction and its uniform radial role in the B sector, as in [the split-extreme proof §1](two-shared-split-extreme.md). The identical argument works for the A sector. Thus there is a predecessor at \(q\in(x-60,x)\).

Subtract 180 from x and q if the original lift was negative, giving representatives \(\bar x,\bar q\). The preceding sector exclusions imply
\[
                       R-180\le\bar q\le l.
\]
Indeed \(\bar q+180>\bar x+120\ge L\), while \(\bar q<\bar x\le d\). The endpoint possibilities \(\bar q=-60,0\) are excluded: the actual positions 300 and 0 are respectively a low tip and a high A receiver, not predecessors; 120 would have the high X as a low anchor, and 180 would have two B anchors rather than one of each type.

Every predecessor into O is split, so it has low exterior-double tips on this circle at \(q\pm60\), and two low primary anchors of different types at \(q\pm120\), by [the predecessor theorem](two-shared-predecessor.md). Put \(t=60+\bar q\). The anchor at \(q+120\) projects to \(60+t\), strictly in the B range, so the other anchor is A, with projection t in the opposite lift. The tip \(q+60\) gives the stated exterior double. As \(t\ge R-120\), at or beyond all high A points, the opposite lift ends low even if its last point is the anchor itself. Reflection proves the right-end version.

*Independently checked AI-assisted working proof; not peer reviewed.*
