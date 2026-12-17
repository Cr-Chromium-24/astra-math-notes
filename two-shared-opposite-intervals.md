# A split transmitter has exactly two opposite intervals

Working mathematical manuscript. Hand proof, not peer reviewed.

In one [simultaneously prepared sample](nonfull-edge-preparation.md) assume (T): every high edge shares exactly two labels. At a dual transmitter O suppose one [high primary](two-shared-primary-boundary.md) X of type A is a dual receiver with split translates, in the sense of [the translated tip table](two-shared-mixed-order.md).

**Theorem.** The opposite primary state B of O has no high point. It consists of exactly two nondegenerate closed intervals with all ends low, one interval of each exterior color. In particular this holds at every step of a backwards transmitter walk whose destination itself transmits, by [the predecessor theorem](two-shared-predecessor.md).

Use [the extreme-marker notation and tests](two-shared-extreme-marker.md) with X at bearing 0. We have [both low boundary colors](two-shared-boundary-colors.md) in each type, each with at most two low boundaries. A maximal interval with two low ends has them of the same color whenever the **other** type has a high primary, by translation. Such an interval has length strictly below 60, since equality would give identical robust triples at unit distance. Two such intervals of opposite types with complementary colors are impossible by [the close-cell test](two-shared-close-cell.md): the two ends of each are in one lift and their exterior arms leave in opposite angular directions. This last use is for intervals lying in their respective projective sectors, cut as in the close-cell test.

Suppose B has a high point. Both types are then occupied in both lifts, by the opposite shifts. Their projected widths are at least 60 and strictly less than 120, since the two widths sum to less than 180.

## 1. High points in two lifts

If type A has high points in both lifts, each B lift has a point in each of the projected strips
\[
                          [L,R-60],\qquad[L+60,R].
\]
Indeed for a positive-lift high A point at x, the shifted B marks have projections \(60+x,120+x\) respectively in the positive and negative B lifts. For a negative-lift high point the lift assignments reverse. Thus both B extremes in each lift are low: any high B projection belongs to \([120+l,60+d]\), strictly between the two strips. The same implication holds with the types exchanged, using the corresponding strips for A, either by rotating the frame or by the projected high ranges themselves.

The four low B extremes now exhaust the capacities and there are exactly two of each color. The two projected color classes are strictly ordered by [extreme marker §1](two-shared-extreme-marker.md). The two starts must have the earlier color and the two finishes the later: both starts are in the earlier strip and both finishes in the later. In particular neither lift can consist just of low points, since with no other boundary such a lift would be one interval with different colors at its two low ends.

Thus if either type has high points in both lifts, so does the other. For each type, the starts have opposite effective signs (same exit orientation, opposite lifts), likewise the finishes. Each pair of starts and each pair of finishes has projected separation strictly below 60 by the strip widths. Taking complementary color classes for the two types contradicts the close-cell test.

## 2. High points on a single lift of each type

Reflect if necessary to have a high B point in the positive lift, say at \(60+s\), \(0<s<60\), renaming h and g accordingly. All points of both negative lifts are low. Both negative lifts must therefore consist of a single interval each and have the **same** color: their intervals have homogeneous ends, complementary colors are impossible across them, and an individual color permits only two boundaries. The color is g, by 300 in the negative B lift.

The positive A lift has a low last point v with \(v\ge s\) by the high B tip and the strict high range. Its color must be h. Its first point must be high, since otherwise its two low extremes of color h bracket 0 against the negative B interval, contradicting [the bracketing test](two-shared-boundary-colors.md), §1.

Apply [the left marker](two-shared-extreme-marker.md), §2, to that first point. There is a positive projection t at or beyond every high A point, with a low exterior double in the positive A lift and a low A anchor in the negative lift. The latter lift already contains the point of projection \(s-60\) from the high B tip. Its interval has length less than 60, so \(t<s\). In the positive lift, A is absent on a neighborhood of t but present at v, and everything from t to v is low **when of type A**. The first boundary in that lift after t and the final one v must be the ends of a single nondegenerate interval: boundaries are low, there are at most two remaining A boundaries after accounting for the negative lift, and A is the closure of its interior. Its two ends have color h. This contradicts the close-cell test against the negative B interval of color g.

This excludes high B points. Now every B interval has its two low ends colored alike, and both colors occur with at most two boundaries each. The closure-of-interior property gives exactly the two asserted intervals.

## Direct corollary for backward walks

Under the same hypotheses, let the backward transmitter walk continue indefinitely. For each incidence after the initial one, its destination itself transmits, so the [split predecessor theorem](two-shared-predecessor.md) makes the outgoing high primary split. The result above supplies the two low-ended opposite intervals at each such source. The [no eventually sparse walk theorem](two-shared-no-sparse-chain.md) therefore forces infinitely many occurrences of a source with at least two predecessors. The occurrences need not belong to distinct sites. This does not exclude those branching walks.

*Independently checked AI-assisted working proof; not peer reviewed.*
