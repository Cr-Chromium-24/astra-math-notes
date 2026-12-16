# Extra detachments and the orientation of a passing edge

Working mathematical manuscript. Hand proof; not peer reviewed. First keep exactly [the repeated row](unequal-five-repeated-row.md) and [Part 13](unequal-five-13-paired-projections.md), with no further component assumption.

## 1. At the passing endpoint

At Y **both a and r have singleton closed components**.

For both d and g there are limiting directions 150° and 210° at Y, by [the cusp contacts, §2](unequal-five-5-cusp.md). Moreover each has at least one vertical limiting direction at Y: apply the two implications of Part 13 to the slot b(t) in its §3, taking subsequences of fixed signs. These are directions of the full supports, not presumed attached.

At an interior radius n of an active pair ij, a true direction of i at the center would force all limiting directions of j to have the same strict sign against n. Indeed the i direction cannot be tangent by the bracket at n. It confines i locally at the arc point to the corresponding radial side by nonstraddling. The other open side consists of genuine j there. Translate genuine j points approaching the center by the fixed unit radius n to see they cannot land on that other side. This gives the weak opposite sign for all limiting j directions, and the bracket gives strictness. Use also [the angular signs, §1](equal-five-edges-1-rules.md).

Apply this with i=a,j=d. We have exact ad arcs cofinally at U and V. If d has direction 90°, it and 210° have opposite strict signs near the U radius; if 270°, it and 150° have opposite strict signs near V. Either excludes any true direction of a. For i=r,j=g, use rg arcs cofinally near L and M, supplied by the cofinal ad samples at U and V respectively. Directions 90° and 210° have opposite strict signs near M; 270° and 150° have opposite strict signs near L. Thus neither a nor r can have a nontrivial closed component at Y, as claimed.

## 2. Under the extra component assumption

Now assume these additional conditions on the component of XY in the unit graph of sites of order at least four:

* there is no four–five edge;
* every unit edge of different five-lists has a private passage at one end.

The passage is unique by [Part 1 §3](unequal-five-1-axial.md); direct such an edge from the passing endpoint to the other. The first assumption lets us reuse all parts of the repeated-row argument at each such directed edge in the same sample.

**The only possible high neighbors of Y are X and Z. At a high Z the edge is directed from Z to Y, and in either case k passes through Z on Γ_Y.**

Indeed any high neighbor W of Y off the XZ axis lacks h, by the uniqueness of its witness Z at Y. It must have list C+k. The edge YW cannot point from Y, since the h witness Z would be off that axis. But if it points from W, Part 13 applied to this edge says that the component of h at Y is a singleton. This contradicts its original passage on Γ_X.

For low Z the passage follows as in [Part 4 §1](unequal-five-4-repetition.md). For high Z the list is adghk, missing r of Y. The witnesses of r at L,M bar r passage through Y on Γ_Z. Thus the second assumption forces k passage at Z.

In particular **there is just one outgoing edge from any passing endpoint** in this directed graph. A possible second high neighbor there is its antipodal incoming neighbor. This imposes no such degree bound at a vertex without outgoing edges.

## 3. No directed step beyond a given high antipode is assumed

For clarity, if Z is high and §2 applies, use the same horizontal direction for the edge Z to Y as for Y to X. Its new U,V are L,M. The new letters in the order (a,d,r,g;h,k) are

                                (g,a,h,d;k,r).

Indeed the two switches are arg, so the first pair is ag. The active graph at Z has exactly the path d–h–g–a by Part 13 and the repeated row reapplied (the three displayed edges already occur). This forces the naming. The conclusion of §1 thus also detaches g and h at Z. Nothing here forces the next antipode to be high.