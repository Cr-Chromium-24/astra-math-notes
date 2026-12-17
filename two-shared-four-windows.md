# The four incoming windows and the second A lift

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the split transmitter theorem](two-shared-opposite-intervals.md), with (T) in a single prepared sample. Put \(O=0,\ X=e_0\), a high A primary and a split dual receiver at X. Use [the two lifts](two-shared-extreme-marker.md) and measure all angles in degrees. The two opposite intervals of O are
\[
 B_h=[r,60+a],\qquad B_g=[240+b,300+c],
 \qquad 0\le a<r\le60,\quad 0\le c<b\le60,\quad a<b.
\]
Here h,g are the two exterior colors, the intervals translate to J containing g and I containing h at X respectively, and \(c\) in the formulas is numerical. The strict order of the B classes gives \(a<b\); cf. [the back-step argument §1](two-shared-back-step.md).

## 1. Extreme positions

Every A point has projected bearing in \((c-60,r)\). High A points have their two shifts in B, hence lie only in the positive lift and have bearings in
\[
                         [\max(r,b)-60,\min(a,c)] .
\]
Indeed in the negative lift the shifts would require an offset at most \(a-60\) and at least b. All high A receivers are split: one shift is in each of the two low-ended B intervals, whose exterior colors force different translated pairs.

Any two low A boundaries of color h in one lift, with projected positions \(x_1,x_2\), have
\[
                                 x_1,x_2<b-60 .
\]
Indeed the [midpoint test](two-shared-midpoint-cell.md) against \(B_g\) gives
\[
                             |b+c-x_1-x_2|>120
\]
by the same difference and sum directions as [the bracketing calculation](two-shared-boundary-colors.md), §1. Both projections are below 60, so \(x_1+x_2<b+c-120\); each exceeds \(c-60\), giving the assertion. Two g boundaries in one lift must both lie above a by reflection.

The negative A lift is empty or a **single** interval
\[
                         [180+u',180+v']
\]
of length strictly below 60 and with different colors at its two ends. It has at most four boundaries by capacity, all low. An interval with two ends of one color is prohibited by [the close-cell test](two-shared-close-cell.md) against the complementary B interval, since each pair has opposite effective signs and the intervals have length at most 60. Two disjoint intervals each with different end colors would each contain projected zero by the preceding paragraph, impossible.

For strict length, two low A boundaries at unit distance cannot have the same color by complementary coverage. If the colors differ, write the points as v and w, and k for the exterior at v. On the circle of w through v only k is available locally from the complementary cover. But v has two partners on the B interval of opposite color. Each provides a distinct further pole carrying k, namely \(v+p\) for a partner p, by [the partial pole tools §§2–4](equal-four-1-contacts.md). A through k arc on the circle of w leaves only w and its reflection in v as possible unit k witnesses at v, and w lacks k. This is impossible.

## 2. The windows

The following table lists all possible predecessors of O. It does not assert existence in any particular row or uniqueness. For a variable \(z\in(0,60)\), the two exterior-double tips are the bearing plus or minus 60, and the primary anchors are the bearing plus or minus 120. Entries in the two anchor columns are actual bearings modulo 360.
\[
\begin{array}{c|c|c|c}
 \text{bearing}&\text{window}&\text{A anchor}&\text{B anchor}\\\hline
 300+z & c<z\le a &180+z&60+z\\
 180+z & c<z\le a &300+z&60+z\\
 120+z & b\le z<r &z&240+z\\
 z & b\le z<r &120+z&240+z
\end{array}
\]
Indeed every incoming site is split by [the predecessor theorem](two-shared-predecessor.md), with low tips and one low anchor of each type. Its direction cannot project strictly inside either primary range by the true shared cross at O. Hence it cannot project strictly between 60 and 120; multiples of 60 are excluded as in [the marker proof §2](two-shared-extreme-marker.md). In each row the B anchor falls strictly between 60 and 120 in projection so the anchor identities and one of the two window bounds follow. For the remaining bounds, \(300+z\) itself or the A anchor there must be strictly after the B interval ending at \(300+c\); similarly z itself or the A anchor there must be strictly before r.

In particular at \(a<z<b\) there is no predecessor anywhere on the six-slot orbit. No two exterior doubles can then occur at adjacent positions of that orbit by [the repeated-double test](two-shared-forces-mixed.md), item 2. An exterior double in an open region off the primary states therefore has both 60-neighbors in the primary states there: if such a neighbor were in an open exterior region too, it must either be a double or have a single available exterior locally through against that double.

*Independently checked AI-assisted working proof; not peer reviewed.*
