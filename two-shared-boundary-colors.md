# Two boundary colors at a split transmitter

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the hypotheses and notation of [the extreme-marker lemma](two-shared-extreme-marker.md): in particular (T), O dual, and a high A primary at 0 degrees which is a split dual receiver.

## 1. A bracketing obstruction

Suppose an A lift has two low extreme points of one exterior color, with projections \(u\le0\le v\). This is impossible if the opposite exterior class of B has a low-ended primary interval about its designated 60 or 300 tip. Here “about” allows the tip to be an endpoint.

For A color h consider the complementary B interval about 300, say \([240+b,300+c]\). Its length is strictly below 60 by the identical-triple test, so \(0\le c<b\le60\). These ends are of color g. They have opposite effective signs in the sense of [the close-cell test](two-shared-close-cell.md), since their exterior arms leave the interval in opposite directions in a single lift. Thus [the midpoint obstruction](two-shared-midpoint-cell.md) applies, requiring the directions of their **sum** and of the **difference** of the A endpoint radii to differ by more than 60 modulo 180. These directions are
\[
                     90+(b+c)/2,\qquad 90+(u+v)/2 .
\]
But \(u>R-180\ge c-60,\ v\ge0,\ b\le60\), so \(b+c-u-v<120\); the reverse difference is at most \(v<60\). This is a contradiction. The A color g case follows by reflection, exchanging h and g.

## 2. Both colors occur

**Claim.** The A state has low boundaries of both colors. Consequently the capacity and ordered two-class conclusions of [extreme marker §1](two-shared-extreme-marker.md) hold for both types.

If there is any high B point, it forces two low A extremes, the last of one lift and the first of the opposite lift. Indeed for a positive-lift B point at \(60+s\), the tips are A at \(s,180+s-60\), and all high A projections are strictly between \(s-60,s\), since \(l\le s-60,\ d\ge s\). For a negative lift exchange the two lifts. The other two extreme positions cannot both be high by the marker lemma §2. Thus there are at least three low A boundaries, sufficient by the two-per-color capacity.

Suppose now that B has no high point. Then both designated tips of B are on low-ended intervals of the class in question whenever the corresponding complementary A color occurs. In fact that A boundary bounds the number of low B boundaries of the complementary color by two. Each B interval of that class has two low ends both of its class, and the class is the closure of its interval union, so there is exactly one such interval.

If the second A lift is absent the two extremes of the first are low by the marker lemma. Thus at least one low A color occurs; a single color contradicts §1 because that lift contains bearing 0. When both lifts are present at least two of their four extremes are low, since the first of either and the last of the other cannot both be high. If there is just one low color there are exactly two low extremes, and no additional low boundary of A.

If the two high extremes belong to one lift, applying the left and right marker tests to it puts both positive and negative A projections on the other lift. Its two low ends therefore violate §1. Otherwise the two high extremes must both be first or both last. Reflect to make them both first. Each marker gives a low A anchor on the other lift with an exterior-double gap at the same projection in its own lift. The two positive projections cannot coincide. In the lift having the later anchor and earlier gap, take the first A position after that gap. It is a low boundary: the low tip has an open interval free of A, and its projection is at or beyond all high A positions. The new boundary is not the final extreme of that lift, since A is the closure of its interior and the part after the gap is nonempty. This is an additional low boundary, the last contradiction.

*Independently checked AI-assisted working proof; not peer reviewed.*
