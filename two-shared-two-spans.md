# No two homogeneous opposite-anchor intervals with a mixed transmitter

Working mathematical manuscript. Hand proof, not peer reviewed.

Assume the [two-shared edge hypotheses](two-shared-edge-types.md), including (T). Use a dual transmitter \(C=0\) with diagonals \(A=ij,\ B=cd\) and two exterior letters h,g. Use [the opposed primary states](two-shared-primary-boundary.md). Assume:

* \(X=e_0\) is a high A primary;
* no two exterior doubles on \(\Gamma_C\) are 60 degrees apart;
* the B state consists of precisely two nondegenerate closed intervals in degree notation
\[
              [r,60+a],\qquad [240+b,300+c],
\]
where \(0\le a<r<60,\ 0\le c<b<60\), and \(a\le b\). In these formulas c denotes a real number, not the letter in cd. Both ends of the first interval are low with exterior h, and both ends of the second are low with exterior g.

**Claim.** These data are impossible.

## 1. Four forced A positions

The two primary types have disjoint ordered projective sectors by [no dual §2](two-shared-no-dual.md), which uses only true cross contacts and disjoint closed projections. Thus A occurs only in
\[
         (-60+c,r),\quad (120+c,180+r).
\]
Indeed the projected B sector avoids 0 and contains the span from r to \(120+c\).

The open gaps away from the primary states are exterior-covered. In such a gap every exterior double has both 60-neighbors in primary states, by the prohibition of repeated doubles and transverse exclusion of a through single exterior. On two open exterior gaps compared at spacing 60, the choices are unique, opposite, and locally constant.

On \((60+a,60+r)\) there are no primaries. Its left end has exterior h only. Immediately before the right end the exterior must be g: compare with the points immediately before r, which have h. Thus there is an exterior double at \(60+x\) with \(a<x<r\). Both \(x,120+x\) must be A, since neither belongs to B. On \((240+c,240+b)\) there are likewise no primaries. Immediately after its left end the exterior must be h, comparing with just after \(300+c\); the right end has g. Thus some exterior double at \(240+y\), \(c<y<b\), gives A at \(180+y,300+y\). In particular the second A sector has points on both sides of 180.

## 2. Low extreme ends

Write the first and last A positions within the sector around zero as \(p_-,p_+\), lifting \(300+y\) to \(-60+y\). Likewise write \(p'_-,p'_+\) in the sector around 180. Angles also stand for their points.

Any high A mark has two B neighbors at spacing 60 by the primary boundary test. No such mark can occur in the sector about 180: to have both shifts in B would require its bearing simultaneously at most \(120+a\) and at least \(180+b\). In the sector around zero it must have bearing at least \(r-60\) and \(b-60\), and at most a and c. Thus \(p_+\ge x>a\) and \(p_-\le-60+y<b-60\) are low too.

Both classes of low A boundary points have at most two members. In fact all are robust triples by the primary boundary test, and each partners the two B ends with opposite exterior by the antipodal exclusion. The [three-pole bound](equal-four-1-contacts.md) gives the assertion using just one B end of the appropriate color. The four distinct low extremes therefore exhaust all low A boundaries. The second A sector has exactly one interval \([p'_-,p'_+]\), since there are no high primary points in that sector. Its length is less than 60: at equality the two endpoint triples would either coincide in type at unit distance, or violate the partnered interval test of [sectors §4](equal-four-3-sectors.md), using the low–low case only.

## 3. The end colors

In the nonempty gap \((p_+,r)\) the exterior is h throughout. Indeed the 60-shift lies after \(60+a\) and before 120, an exterior gap. Similarly in \((300+c,360+p_-)\) it is g, by shifting 60 back to the exterior region strictly between 240 and \(240+b\). Thus \(p_+\) has h and \(p_-\) has g.

The two ends of the second A interval must now use g and h once each by the capacity bound in §2. We show \(p'_-\) uses g.


Otherwise \(p'_-\) has h, \(p'_+\) has g. The exterior gaps \((60+a,p'_-)\) and \((p'_+,240+b)\) both have the same exterior at their two ends. Such a gap has length at most 60, since for a longer gap the initial and terminal subintervals spaced by 60 have constant opposite exteriors. Hence
\[
                         p'_-\le120+a,\qquad p'_+\ge180+b,
\]
contrary to \(a\le b\) and the strict interval length bound. Thus \(p'_-\) has g and \(p'_+\) has h.

## 4. The two differences

Use the [close-cell test](two-shared-close-cell.md) with the two g starts \(p_-,p'_-\) of A and the two h ends \(r,60+a\) of the first B interval (one start and one finish). All four are partnered, so each exterior arm leaves on its nonprimary side. The A starts project to \((-60,0)\) in different lifts: \(p'_-\le120+x<180\) by §1. The B pair lies in \((0,120)\) in one lift at separation less than 60. Take the cut for upper representatives just before the projected starts and after the preceding projected B pair. Thus both pairs have opposite effective signs within their class. This is the prohibited close cell.

**Source of the ordering condition.** In an application with a dual mixed receiver at X, with the upper and lower B intervals translating to the two different mixed pairs, orient as in [the tip table §3](two-shared-mixed-order.md). Translation of their interiors gives exact activations densely, by [the translation proof §2](two-shared-primary-boundary.md). The upper translated pair is jg, the lower ih; the upper projective representatives of jg strictly precede those of ih for exact radii, hence \(60+a\le60+b\) by closure. Without this receiver assumption we have included \(a\le b\) explicitly.

*Independently checked AI-assisted working proof; not peer reviewed.*
