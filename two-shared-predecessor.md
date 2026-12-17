# Every dual transmitter must itself receive, with split tips

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the prepared two-shared assumptions](two-shared-edge-types.md), in particular (T): all high edges share exactly two letters. Call C a transmitter if it is dual and has a high [opposed primary](two-shared-primary-boundary.md) X. Write \(C\to X\). This does not require X dual.

**Theorem.** Every transmitter C has a predecessor Z: there is a dual site Z with \(Z\to C\). In each such incidence the two translates in [the tip table](two-shared-mixed-order.md) have **different** pairs. Thus if a high edge exists, there is an indefinitely extendible backwards chain of dual-to-dual incidences with split tips. The assertion does not require the sites of that chain to be distinct.

By [the transmitter existence theorem](two-shared-forces-mixed.md) a high edge supplies a transmitter. We prove the predecessor property at **any** such C.

## 1. Both lifts and their extreme ends

Suppose C has no predecessor. There can be no repeated exterior double at spacing 60 on its circle. Indeed by [item 2 of the existence proof](two-shared-forces-mixed.md), such a repetition has a high pure dual member Z with C mixed on that edge. By [the edge classification](two-shared-edge-types.md) open exact arcs in their common pair on the circle about Z approach C, giving \(Z\to C\).

Call the two primary states of C A,B, with exterior colors h,g. Use the [corridor argument](two-shared-corridors.md) with X a high A primary at bearing 0. Each type occupies two lifts in its own projective sector. Both extreme A points in each lift are low. Both extreme B points in each lift are also low: apply the argument with roles exchanged if there is a high B primary; otherwise it is immediate.

All low primary boundaries are exact robust triples by [the boundary test](two-shared-primary-boundary.md). Any two complementary classes, say A+h and B+g, are completely partnered on this circle by the antipode exclusion. Hence if both classes are nonempty, each has at most two members by [the contact tests §2](equal-four-1-contacts.md), since C is a fixed partial pole.

If either type uses just one exterior color at its low boundaries, the other must also use just that color. Otherwise one point would partner all four extremes. This common-color case is impossible by [the four-span comparison §2](two-shared-forces-dual-mixed.md): from its second paragraph on, it uses precisely the projective sector order, common low-boundary color, the opposite shifts at any high primary and the prohibition of repeated exterior doubles. Explicitly, three ordered ranks on each corridor bound each primary span strictly below 60, gaps are at most 60, and each span with at least one of its adjacent gaps totals at most 60. Counting two nonadjacent spans with their selected gaps leaves two spans and two gaps, insufficient for 360.

Thus each of the four low boundary classes has exactly two members, and the four extreme ends of each type are all its low boundaries. In particular each of its two lifts has distinct low endpoints.

## 2. No high B primary

In this case B consists of precisely two intervals, one in each lift, since all low boundaries have been accounted for. Each interval has two ends of the same exterior by translation at X, so one interval uses h and the other g. The translated pairs therefore differ, making X dual.

Orient as in [the translated table](two-shared-mixed-order.md): X shares ij with C, the inner i pairs with h and the outer j with g, and the true ij arm at X on the circle of C points upward. The arm exists by the true cross at the dual receiver and the opposed radial restrictions from C. Both tips at 60,300 have the B interval on their decreasing side by [the tip calculation in corridors §1](two-shared-corridors.md). Each B interval has length strictly below 60: equality would give identical triples at unit distance. The interval about 60 translates to jg so has end color h; the one about 300 translates to ih so has end color g. Thus in degree notation the intervals are
\[
 [r,60+a],\qquad [240+b,300+c],\qquad
 0\le a<r<60,\quad 0\le c<b<60.
\]
The ordering at X gives \(a\le b\), as detailed at the end of [the two-span test](two-shared-two-spans.md). That test rules out the configuration.

## 3. Both types have high primary points

Use the assignment of [corridors §2](two-shared-corridors.md) on B by a fixed high A primary X and on A by a fixed high B primary Y. Both receivers are dual since each assigned type has low boundaries of both colors. Within each type, the two assigned colors are ordered, one entirely before the other, in the projective sector. Indeed, for B use the upper representatives with X at 0, reflecting if needed to make the true arm at X point upward. Interior translates provide exact activation radii densely, so the order follows by the [tip table §3](two-shared-mixed-order.md) and limits. The cut at 0 is outside the B sector. The same reasoning applies to A. Changing reflection or cut outside the sector preserves this separation into two ordered groups.

Consequently for either primary type there are just two possibilities for its four low ends:

* **Homogeneous lifts:** each lift has two ends of one color, with the other color on the other lift.
* **Mixed lifts:** both starts have one color, both finishes the other.

Indeed the two colors each occur twice and their projective order is fixed. In either case the effective signs for the two points of **each** class differ, in the terminology of [the close-cell test](two-shared-close-cell.md). For a homogeneous lift these are opposite ends in one lift. In the mixed case these are starts or finishes in opposite lifts. The partnered exterior arms are on the side outside the span at each extreme.

In the homogeneous case each class has projected separation less than 60. In fact the ordered four ranks in the corridor of the other type place that extreme class wholly in the first or last 60; its points are strictly inside the corridor. In the mixed case at least one class has projected separation at most 60: the two within-class ranges are disjoint in order, and the whole sector occupied by the type spans less than 120, since the other projected type has the two shifts of a high primary of this type.

If either type has homogeneous lifts, use both short classes for that type and one short class for the other. We can select complementary short classes, contradicting [the close-cell test](two-shared-close-cell.md).

Finally suppose both types have mixed lifts. In the notation of [corridors §2](two-shared-corridors.md), B has one lift in \([L,R]\), the other in \([180+L,180+R]\); A occupies two lifts in \((R-180,L)\) and its translate by 180. Here \(R-L<120\). Each A lift must contain a high primary point: otherwise the only two low boundaries there would force a single interval, whose ends have the same color by translation through Y. For a high A point in the first lift, its shifts give a B mark with projective bearing \(\alpha+60\) in the first B lift and another at \(\alpha+120\) in the second, where \(\alpha\in(R-180,L)\) is the A bearing. For a high A point in the second lift these two assignments reverse, using its representative in the first range. Thus **each** B lift has a mark in \([L,R-60]\) and a mark in \([L+60,R]\) in projection. The two B starts lie in the former interval and the two B finishes in the latter. Both projected separations are less than 60. Again use a short class on A against its complementary B class and apply the close-cell test.

This proves existence of a predecessor. Finally [the repeated-translate theorem](two-shared-wide-switch.md) at the receiver C of any predecessor rules out equal translated pairs at the two tips, since C itself has a high primary point. Hence every such predecessor is split, and the argument can be repeated there.

*Independently checked AI-assisted working proof; not peer reviewed.*
