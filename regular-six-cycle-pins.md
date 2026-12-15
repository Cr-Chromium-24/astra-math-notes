# A regular six-cycle must have six circular contacts

*Working mathematical note, 15 December 2026. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Not peer reviewed.*

Take six disjoint open hues of dense union on the real plane, each proper at distance one. Write Fᵢ for their closed supports. Use indices modulo six, from 0 to 5. Say a **true contact** of two hues at p is a nondegenerate compact connected subset of their intersection containing p. Its ray can be any limiting direction of its nonzero displacements at p.

**Theorem.** Suppose there are true contacts of i−1 and i at p, one for each i, with respective rays
               qᵢ=e(60i),     e(t)=(cos t,sin t)
in suitable coordinates, angles in degrees. Put mᵢ=e(60i+30). Then, for **one common choice of sign** σ=±1, the whole component of Fᵢ₋₁∩Fᵢ through p lies on the unit circle centered at
               p + σ J qᵢ,    J=e(90) acting by rotation,
for every i. In particular each contains a circular arc starting at p. There can be no such regular six-cycle with even one noncircular contact, for example a segment.

This rules out the straight six-sector flower without assumptions on its extension, including on the outer side of the first unit circle. More generally, apart from the six contact rays and one failure of the circular conclusion, **no sectors are required**. This argument does not rule out the six simultaneous circular contacts, irregular cycles, or general six-colorings.

**Relation to prior work.** Kooshi's [FS116-Y2 §§2.3–2.4](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS116-Y2-construction.md) constructs a straight flower to smaller radius and obstructs the particular extension with prescribed outer lenses. Its terminal cone at radius √3 and tangential gap comparison motivate §4. We derive the outer alternatives directly and do not assume lenses, connected tiles of any prescribed shape, or local finiteness.

## 1. Interior and exterior choices

Set p=0. Distances from any closed hue point to a connected subset of its hue cannot strictly straddle one. Indeed approximate the point by a genuine point of the same open hue, preserving a strict bracket. A point on the connected set at distance one is impossible by approximation within its hue and small translation of the genuine point. In particular a same-hue witness transverse and unit to the interior of an arc in a closed hue is impossible.

Use generic angular charts, open intervals where the six supports at the shifted unit radii e(60j+t) are locally constant. These intervals are dense by closedness and finiteness. Consecutive shifted positions on a chart have disjoint supports, by the transverse rule.

For −30<t<30 and any j, the possible hues in a sufficiently small neighborhood of u=e(60j+t) are
                 strictly inside the unit circle: j−1, j;
                 strictly outside: j+2, j+3.                    (1)
Indeed to approach from inside in hue i, the full component of Fᵢ through 0 must be in the closed unit disk about u, by nonstraddling and passage to the limit. Both qᵢ and qᵢ₊₁ must therefore project nonnegatively on u. For outside approaches both projections must be nonpositive. The rays not perpendicular here give exactly (1). At mⱼ the analogous candidates are j−1,j,j+1 inside and j+2,j+3,j+4 outside, allowing tangencies.

At each position on a generic chart there must be one hue from each row of (1). Every supported hue must be approachable from at least one side by density in its defining open set. For all j simultaneously, the inside choices are either
                     L: j−1       or       R: j.
Indeed a choice j here forces j+1 at the next inside position by disjointness and so on cyclically. Thus there cannot be both choices at any one position. In the same way the outside choices are either
                     A: j+2       or       B: j+3.
In particular the list on each generic slot is exactly the two selected hues.

## 2. At most one switch per side

On the parameter interval (−30,30) the only possible order of inside choices is L followed by R, either part possibly absent. The only possible outside order is B followed by A.

For the first assertion, a switch with earlier R and later L arbitrarily close to a common interior parameter contradicts (1). With earlier v and later w form
                x=e(60(j−1)+v)+e(60(j+1)+w).
It is strictly inside the circle and approaches the corresponding position j. Its summands carry j−1 and j on open arcs. Their transverse unit contacts exclude both from x. For the outside assertion use a later v of type B and earlier w of type A; x is strictly outside and the summands exclude j+2 and j+3. The impossibility of such close transitions proves the stated orders: if two generic parameters were in the opposite order, take the end of the first full stretch of its initial type between them. The closed supports of any forced hue extend over the resulting whole arcs by density.

Suppose first both L and R occur. Write s∈(−30,30) for their dividing angle. Each Fᵢ therefore contains the whole arc of angles
                      [60i+s,60(i+1)+s].                        (2)
In particular mᵢ is an interior point of this arc. At Xⱼ=√3 qⱼ the unit circle passes through mⱼ₋₁ and mⱼ transversely to the arcs (2). Thus j−1 and j are absent even in a neighborhood of Xⱼ.

## 3. The two-part outside order

Assume both B and A occur, still with both inside parts present. On the left of mⱼ a short open arc carries j+2; on the right one carries j+4. We first show they have a true contact through mⱼ.

Near mⱼ on the strictly outer side the remaining candidate j+3 is impossible. In fact j+3 occurs immediately to the right of mⱼ₋₁ and immediately to the left of mⱼ₊₁. Both arcs go toward mⱼ, with points strictly nearer than one to it. If x is near mⱼ with |x|>1, at least one of its distances to mⱼ₋₁ and mⱼ₊₁ exceeds one. Otherwise, adding the two disk inequalities and using mⱼ₋₁+mⱼ₊₁=mⱼ gives |x|²≤x·mⱼ≤|x|. Nonstraddling against that endpoint and the arc therefore excludes j+3. Only j+2 and j+4 remain.

For the through-contact, flatten the unit circle in a small chart with angular coordinate t relative to mⱼ and outward radial excess r. In a sufficiently small closed half-box r≥0 the two indicated closed hues cover, by closure. Along r=0, the first alone of the two occurs on the left and the second alone on the right, by (1) on the two open sides (on the right use position j+1). In the closed half-annulus
                  δ ≤ max(|t|,r) ≤ ε,      r≥0,
every path joining the two bottom segments meets the intersection. The rectangle crossing lemma gives a compact connected subset of that intersection joining the inner and outer box boundaries. A Hausdorff limit along δ↓0 is a true contact through mⱼ. Here we use just the usual planar quadrilateral crossing fact, equivalently the two-color Hex lemma followed by the mesh limit.

At X₀ write
                  d₋=|x−m₋₁|²−1,    d₊=|x−m₀|²−1.
These are local coordinates by transversality. By (2) only 1,2,3,4 can occur nearby. The four exterior arcs at m₋₁ and m₀ show that
                  1 requires d₋≥0,    3 requires d₋≤0,
                  2 requires d₊≤0,    4 requires d₊≥0.
For example the 1 arc goes to the left from m₋₁, with points strictly farther than one from X₀; this gives its restriction by nonstraddling. The 3 arc goes to the right, with the opposite strict comparisons. The roles reverse at m₀.

All four hues must be present at X₀. If 1 were missing, then in the half-neighborhood d₋>0 only 2 and 4 would remain. This is impossible since m₀ has a true 24 contact: an open ball using only those hues meets the unit circle about m₀. In such a ball choose a center from which distances to the common continuum straddle one, excluding both hues. Indeed take two distinct points of the continuum sufficiently near m₀; their unit circles each meet the ball on open arcs and meet each other in at most two points. A perturbation from a point of one arc off the other circle gives the strict bracket. The same argument excludes absence of 3; for absence of 2 or 4 use the true 13 contact at m₋₁. Thus, after also shifting the indices, X₀ and X₁ both support 2 and 4.

But the 2 and 4 arcs through m₀ have opposite strict distance comparisons with X₀ and again with X₁. Nonstraddling for each hue against each center puts the entire common 24 continuum through m₀ on **both** unit circles. This is impossible.

## 4. The one-part outside order

Continue with both L and R present. Reflect, relabeling the sectors accordingly, to take the constant outside order A. We adapt the terminal comparison of [FS116-Y2 §2.4](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS116-Y2-construction.md).

For every j the entire arc from mⱼ₋₁ to mⱼ through qⱼ carries j+2. Every x sufficiently near mⱼ with
             |x|>1,     |x−mⱼ₋₁|>1,      |x−mⱼ₊₁|>1
must belong to Fⱼ₊₄. Indeed j+2 and j+3 are both excluded by nonstraddling against their arcs ending or starting at mⱼ, and these are the only other exterior possibilities. This **gap rule** uses only (1) at the midpoint and the forced angular arcs; no outer lens is assumed. It does not require both L and R.

Now take x=(√3,−h) with h>0 sufficiently small. By (2), 0 and 5 are absent. Its distance to m₀ exceeds one and that to m₋₁ is less than one. Hue 1 is excluded by the arc joining m₋₂ to m₋₁, and hue 2 by the arc from q₀ to m₀. Hue 4 is excluded by m₀ and a short fixed radial segment outward from it in the gap rule: that segment has points strictly closer than one to X₀. Finally consider
                       z(t)=m₋₁+t e(−60).
For small t>0 these are outside the unit circle and both neighboring open and closed disks: the squared distance to m₋₂ is 1+t², while that to m₀ increases strictly. Thus the segment including its limit belongs to F₃. Its squared distance to X₀ is 1+t², so for fixed small positive t and then sufficiently small h it strictly straddles one against x, excluding 3 as well. This contradicts coverage.

## 5. The forced pins

We have proved the inside order constant. Take L by reflection if needed (the reflection in the horizontal axis takes label i to −i−1 and interchanges L with R and A with B). Then Fᵢ contains the arc about qᵢ₊₁ ending at mᵢ₊₁=J qᵢ, with inside approaches throughout. Consequently the component of Fᵢ through p lies in the closed unit disk about mᵢ₊₁.

There are also strictly outside approaches to mᵢ₊₁ in hue i−1. If B occurs, it occurs immediately to the right there by §2, and the assertion follows from (1). If only A occurs, the gap rule of §4 gives exactly i−1 on a short outward radial segment. Hence the component of Fᵢ₋₁ through p avoids the open unit disk about mᵢ₊₁.

This pins the entire common component through p to the circle about mᵢ₊₁. Its nondegeneracy gives an arc from p, in the prescribed tangent direction. Undoing a possible reflection gives the one common choice of sign and completes the proof.
