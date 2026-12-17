# A two-interval chain with a single predecessor must turn back

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the prepared two-shared assumptions](two-shared-edge-types.md), including (T), and [the transmitter convention](two-shared-predecessor.md). A step \(O\to X\) uses one primary type A at O. Its opposite state means O's other primary state B, in the [opposed-pair convention](two-shared-primary-boundary.md). Say that the step has **two opposite intervals** if B is precisely two nondegenerate closed intervals, with all their ends low.

**Theorem.** Suppose
\[
                                O\to X\to Y ,
\]
both steps have two opposite intervals, and O has just one predecessor. Then the angle between the successive **forward** directions \(X-O,\ Y-X\) is strictly greater than 120 degrees. In particular X has primary points of the same type on both lifts of its projective sector: one is Y and the other one of its low anchors from O.

## 1. Ranges

Put \(O=0,\ X=e_0\) and use degrees. Since X transmits, it is dual and receives with split translates. By [the translation rule](two-shared-primary-boundary.md), the opposite intervals of O about the two tips of X translate to two different primary types J,I at X, with J at 60 and I at 300, and each interval has two low ends of the same color. Call their respective exterior colors at O h and g. Thus J contains g but not h, I contains h but not g. Each interval is strictly shorter than 60 by the identical-triple test. Consequently the B intervals are
\[
           [r,60+a],\qquad [240+b,300+c],
             \qquad 0\le a<r\le60,\quad 0\le c<b\le60 .
\]
We allow reflection without requiring the shared arm to point upward, and rename the two colors and translated types in this convention after reflection.

The projected J sector at X is earlier than the I sector in representatives from 0 to 180. Here is the precise lift justification. The true shared arm through X on the circle of O is vertical. Taking it upward, interior exact J and I radii have strict order by [the translated table §3](two-shared-mixed-order.md). As in [the repeated-translate argument §1](two-shared-wide-switch.md), the two pairs of tangent sectors perpendicular to these radii, compared to the common vertical, give the same weak order for any primary mark of either type against exact interior radii of the opposite type. Alternatively use the [sector calculation](two-shared-no-dual.md) with the vertical as one of its true cross directions: the separating line in bearing space from that cross is horizontal, so the projective ordering can be cut at 0. Indeed on the open upper semicircle the two shared hues, whenever present, have the inner role by the vertical, and the two other hues in their respective opposed pairs the outer role. A true contact of the shared J hue and the private I hue has a limiting direction not vertical by its activation signs. Its projection is nonnegative at every upper-represented J and nonpositive at every upper-represented I, giving the desired single separating bearing. For lower representatives reverse both projections and roles. The other arm orientation follows by reflection. Consequently \(a<b\) by the translated marks at \(60+a,60+b\) and disjointness in projection. A primary may be assigned to its limiting sector at a horizontal endpoint; no primary can occur at the actual position of O on the circle of X.

The position of Y in projection is either strictly between 0 and 60, of type J, or strictly between 120 and 180, of type I. Indeed its two shifts are opposite primaries, forcing these bounds by the order and the two anchors, except possibly at horizontal or tip axes. At a horizontal position the two projected shifts are the different anchor types, impossible. At 60 or 120 a shift has bearing 0 modulo 180. More directly, in the lift near an actual tip the position is either the low anchor or its antipodal exterior double, neither high primary. The exterior doubles here are the two common neighbors of O and X.

In the notation of [the split extreme proof §1](two-shared-split-extreme.md), all exterior-double repetitions at O involve the unique predecessor, and that predecessor has two exterior-double low tips and two low primary anchors of different types. In any two open exterior regions matched at spacing 60, away from repetitions the choices are therefore unique, opposite and locally constant. Every exterior double in such a region needs both shifts primary unless it participates in a repetition.

## 2. The sole incoming direction

The B projected range is \([r,120+c]\). A occurs within \((c-60,r)\) modulo 180. Write \(u,v\) for the extremes of the first A lift, containing 0. Each high A point is dual with split translates: the same two opposite intervals have their two different low end colors and are the only possible intervals for the two shifts, which are 120 apart. By [the split extreme theorem](two-shared-split-extreme.md), neither extreme can be high, so \(u<0<v\). In fact the high points can occur only in this lift and only with bearing in
\[
                [\max(r,b)-60,\ \min(a,c)] .
\]
Indeed the two shifts must fit in the two displayed B intervals; in the other lift this would require an angle simultaneously at most \(120+a\) and at least \(180+b\).

The predecessor cannot project strictly between 60 and 120 by the B sector and the true cross test in the split extreme proof. No multiple of 60 is possible: 0 is X; 60,300 are low; 120,240 would have X as a low anchor; 180 would have two B anchors. Thus by reflection we have one of
\[
                            q=120+t \quad\text{or}\quad q=-60+t,
                           \qquad 0<t<60 .
\]

If the second A lift is occupied, write its extremes as \(180+u',180+v'\) with \(c-60<u'<v'<r\). There are at most two low A boundaries of either exterior color, by the [partner bound](equal-four-1-contacts.md) against the opposite B ends. Thus the four low extremes exhaust them. In particular the second lift consists of one interval, strictly shorter than 60 by [the partnered length test §4](equal-four-3-sectors.md), low–low case. Its two ends must have opposite colors: otherwise they and the complementary B interval would violate [the close-cell test](two-shared-close-cell.md). Thus each A lift uses each color once at its extreme ends.

The two lifts use the colors in **opposite order**. Otherwise both starts and both finishes give pairs with opposite effective signs in their respective classes. Each pair must have projective separation greater than 60 by the close-cell test against the complementary B interval. This requires \(|u-u'|>60,\ |v-v'|>60\), impossible since \(u<0<v\), all four lie between \(-60,60\), and \(u'<v'\).

## 3. The forward windows

Suppose Y is forward. Its bearing at X is either \(s\) (J) or \(300+s\) (I) with \(0<s<60\). In both cases
\[
                                   a<s<b .
\]
For J the shift at \(60+s\) is I, so cannot be on the translated J interval. Also the I shift \(300+s\) and the translated I interval \([240+b,300+c]\) must belong to the same I interval at X: the two available intervals are occupied by the two shifts, and the one at \(60+s\) is separated from the translated I interval by more than 60 on both sides. Each has length strictly below 60 by translation through Y and the low endpoints. Thus \(s<b\). For I the shift \(240+s\) is J, so \(s<b\); the other J shift s and the translated J interval \([r,60+a]\) then belong to the same short J interval, giving \(s>a\) (the other shift is more than 60 from that translated interval).

In the J case also \(s\le r\), since Y carries both c,d of O's B pair (here c,d as hue names), impossible against B through at s on the circle of O. Likewise in the I case \(s\ge c\) in numerical notation. We must exclude h through at \(60+s\) in the first case and g through at \(240+s\) in the second: those positions on the circle of O are unit from the opposite-type shifts on the circle of X, transversely. If \(s=r\) in the first case it suffices to find h through at all slightly smaller parameters. Indeed J then approaches Y from the increasing side, which is the only side by its actual shared cross when Y is dual. Thus I approaches \(60+s\) from below by [the tip extension](two-shared-corridors.md), giving the same conflict at nearby parameters. If Y is single, its opposite tips are bare, giving both sides. Likewise if \(s=c\) in the second case, g through at all slightly larger parameters suffices: I approaches Y from below and its J tips extend upward.

## 4. Predecessor at \(120+t\)

The anchor at t is A, and the one at \(240+t\) is B, since the latter projects strictly between 60 and 120. Hence \(v\ge t\ge b>a\). If the second A lift is empty, the full gap \((60+a,240+b)\) has length greater than 180. Its only possible exterior doubles are \(60+t,120+t,180+t\), since every position has a shift in the gap. Thus h is through on \(60+s\) for \(a<s<b\), and g on \(240+s\) for \(a<s<b\), from the adjacent B ends. This excludes both windows.

Otherwise the gap \((v,r)\) has h throughout by comparing its forward shift, an exterior region between \(60+t\) and 120 with no repetition. Thus v has h, u has g and \(180+v'\) has g by the opposite orders. The gap \((180+v',240+b)\) has g on both ends and no repeated exterior pair within it, since the unique predecessor is not in this gap. Its length is at most 60, giving \(v'\ge b\), and \(u'>b-60\) by the strict interval bound.

Also \(u\ge b-60\). Otherwise the A state holds immediately below \(b-60\), since it starts at u and there is no other low end nor any high point up to \(r-60>b-60\). Likewise A holds immediately below b since it ends at \(v\ge b\) and there is no high point above a. This violates transversality at spacing 60.

For \(a<s<b\), the exterior region at \(60+s\) has an exterior shift at \(120+s\), since \(u'>b-60\). No repetition occurs on this comparison, so h holds throughout by the B end at \(60+a\). For \(\max(a,c)<s<b\), the exterior region at \(240+s\) has an exterior shift at \(300+s\), since \(u\ge b-60\). Again no repetition occurs; g holds throughout by the B end at \(240+b\). This excludes both possibilities of §3, including its limiting case.

## 5. Predecessor at \(-60+t\)

Now \(60+t\) is a B anchor and \(180+t\) an A anchor. Thus \(t\le a<b,\ v'\ge t\), and \(c<t\) because the predecessor follows the B interval ending at \(300+c\).

If v has h, both gaps \((60+a,180+u')\) and \((180+v',240+b)\) have equal exterior colors at their respective ends, by the opposite orders. Neither contains a repeated pair since the predecessor is in neither gap. Thus both lengths are at most 60, requiring \(u'\le a-60\) and \(v'\ge b\), impossible. Therefore v has g and u has h. This forces \(v<a\): if \(v\ge a\), compare the gap \((v,r)\) with its forward shift in the exterior region and use absence of repetitions there to get h at v.

On \(a<s<\min(r,b)\) the two positions s and \(60+s\) are thus both exterior, with no repeated pair. The second carries h by the adjacent B endpoint. This excludes the J case, also at \(s=r\) as in §3.

Finally suppose Y has type I at \(300+s\) for \(a<s<b\). We must have \(s-60<u\). Otherwise the A state holds there by the lack of any further low ends and the bound \(b-60\) from below for high points. At an interior position this contradicts the shared i of I and A by transversality (write i for their common hue). At the endpoint u, the exact triple is A+h. An I arm on the circle of X at Y would exclude i and h on the corresponding side at u, leaving just the second member of A, impossible against O. If Y is single only arbitrarily close exact I intervals are needed for this last contradiction.

The two exterior portions at \(240+z,300+z\) for \(c<z<t\) compare without a repetition, giving g at the second by the B end \(300+c\), h at the first. At \(z=t\) both switch as in §1. From t to s and slightly farther the two portions are again exterior, using \(s-60<u\). Hence g is through at \(240+s\), the last contradiction.

*Independently checked AI-assisted working proof; not peer reviewed.*
