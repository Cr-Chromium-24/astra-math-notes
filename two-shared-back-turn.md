# The back-turn rule without a unique predecessor

Working mathematical manuscript. Hand proof, not peer reviewed.

In a prepared sample with (T) let \(O\to X\to Y\) be consecutive transmitter incidences, with X and Y themselves transmitters. In particular both incoming edges have split dual receivers. There is no bound assumed on the number of predecessors at any site.

**Theorem.** The angle between the two forward directions \(X-O,Y-X\) is strictly greater than 120 degrees.

## 1. A forward window

Use [the four windows](two-shared-four-windows.md) at O, with \(O=0,\ X=e_0\). Write \(A=ij\) and let the translated pairs at X be \(I=ih,\ J=jg\), the images of the lower \(B_g\) and upper \(B_h\) intervals respectively. The ordering and forward-window argument of [the back-step proof §§1,3](two-shared-back-step.md) applies: the two-interval premise at X is supplied by [the split transmitter theorem](two-shared-opposite-intervals.md). Neither calculation of the angular ranges there uses uniqueness of the predecessor. Explicitly Y is either a J point at bearing s or \(180+s\), or an I point at bearing \(300+s\) or \(120+s\), in physical angles about X, with \(0<s<60\). In the forward case reflect and rename if necessary so Y is a J point at s. Its two shifts have type I.

The shift at \(60+s\) lies beyond the translated J interval, giving \(s>a\). The shift \(300+s\) and the translated I interval \([240+b,300+c]\) must belong to one short I interval: the other I interval about \(60+s\) cannot reach this translate, and the two shifts cannot be on one short interval. Thus \(s<b\). Also \(s\le r\), since Y carries both letters of B, incompatible with the transverse B interval at s on the old circle if \(r<s<60\).

The true shared J arm at Y on the circle of X lies on one angular side, by the opposed restrictions and duality. On the other side of \(60+s\) the I state holds by [the tip extension](two-shared-corridors.md), §1. If \(s=r\), the translated J interval approaches Y from above, so I holds just below \(60+s\).

## 2. The first g on the upper gap

On the old circle about O consider the position of bearing \(60+z\) for \(a<z<b\). This is in an open exterior region: it is past the first B interval and below 120, and A cannot be there. Initially it carries h alone among the two exteriors, by the low end of \(B_h\). It carries g on a one-sided neighborhood at parameter s: the I arm of §1 excludes h transversely at the corresponding old positions.

Take the first g position at parameter \(z\le s\). It is a double by closedness and h is through immediately below it. In fact \(z<s\). Otherwise the I arm cannot approach from below, so the J arm at Y approaches from below. At the old positions just below s that J arm excludes j,g by transverse translation. The old h arc just below \(60+s\) excludes h there at spacing 60. But the only primary possible at those old positions is A, which would require j. This contradicts exterior coverage off the primary states.

Thus \(a<z<s\le r\). By [the four-window test §2](two-shared-four-windows.md) both shifted positions at \(z,120+z\) are primary, and neither is B, so both are A. In particular the negative A interval exists, with
\[
                      u'\le z-60<b-60,\qquad
                      z-60\le v'<b
\]
using its strict length bound.

## 3. The colors of the two final A positions

Write v for the final projected position of the positive A lift. Its part strictly beyond a is low, and has only one interval there: the negative lift has already used two of at most four low A boundaries, and two separated portions past a would require at least three more. Thus the positive A state runs from z up to v. We must have \(v\le s\), since otherwise A is through at s against j at Y.

At v the low exterior color is h. If \(v=s\) the J arm must approach from above because A holds immediately below. A g end there would give g through immediately above v on the old circle, contradicting that arm. Here \(v<r\) by the sector bound. If \(v<s\), the old positions at \(w,60+w\) for \(v<w<s\) are both exterior-covered in open gaps. Their choices are unique and constant opposite because there is no repeated double in the window, and the single available exterior on a gap is through. The second choice is g: this follows from the I arm at s when it approaches from below, or from the absence of a double there when \(s<r\), since s is then in the open exterior gap as well. Thus the first is h, giving the assertion by closedness.

The negative finish \(180+v'\) must use g. Otherwise both finishes have h. For \(v'\ge0\), their projected separation is below 60, with opposite effective signs because they finish on opposite lifts. This violates [the close-cell test](two-shared-close-cell.md) against the low \(B_g\) interval. For \(v'<0\), the first positive-lift A position must be low, else [the left marker](two-shared-extreme-marker.md) gives a positive projected point in the negative lift. The two A starts therefore both have g by capacity, are in opposite lifts with projected bearings in \((-60,0]\), and contradict the same test against \(B_h\).

## 4. An impossible repetition

The gap from \(180+v'\) to \(240+b\) is longer than 60, with g at both low ends. Hence it contains a repeated exterior double: otherwise comparing the first position of each pair in this gap at spacing 60 to its second would force unique constant opposite exterior choices, impossible at the limits. Write the repeated positions as \(180+y,240+y\), where
\[
                         a-60<z-60\le v'<y<b .
\]
One must be a predecessor. For \(y<0\) the first projects strictly between the A marks \(v'\) and v, hence is excluded. For \(y>0\) the first could occur only for \(y\le a\) by the four windows, but this again projects strictly between 0 and v. The second is excluded for \(y>0\) by its interior B projection, and for \(y<0\) its representation \(180+(60+y)\) would require \(60+y\le a\), impossible. Multiples of 60 are already excluded. This proves the theorem.

*Independently checked AI-assisted working proof; not peer reviewed.*
