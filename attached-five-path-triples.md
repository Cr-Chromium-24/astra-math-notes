# Central triples on the rim of an attached five-vertex active path

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including [binary-component preparation](binary-component-preparation.md). Write Fᵢ for the closed supports and Γ_Y for a unit circle.

**Theorem.** Let Y have order five and label its list 1,2,3,4,5 so that 12,23,34,45 are active there: each is the exact list on some open arc of Γ_Y. Suppose 1,3,5 have nontrivial closed components through Y. Then no open arc of Γ_Y has constant exact list a central triple, meaning three of the five labels of Y. In particular, at generic positions on the circle not carrying the sixth label, the lists are exact active pairs.

There is no assumption on the order of any neighbor of Y. A general active path is not asserted to have the three indicated nontrivial components.

## 1. Direction arcs

The labels 2,4 are also attached (have nontrivial closed components through Y). Deleting the active pair 45 in the robust graph leaves 2 isolated from 1,3 by activity of 12,23. Thus there is a genuine sector of 2 by [active-pair deletion](active-pair-deletion.md). Similarly delete 12 for the sector of 4. We use terminality of ordinary preparation throughout, in particular the robust degree bound at activated labels.

Translate Y to 0. For each i write Iᵢ for the smallest closed arc containing all its limiting directions, using the whole Fᵢ. At an interior radius of an exact active pair its two full direction sets are strictly separated in sign, by [the sign comparison, §1](equal-five-edges-1-rules.md) using the two attached components. Hence every Iᵢ has length strictly below 180°, and arcs of labels joined in the specified path are disjoint. Arcs of robust neighbors meet. In particular
                   
                         13,14,24,25,35

give intersections, since each of 2,3,4 has two active edges and must have robust degree at least two. No assumption on 15 is made.

Suppose a central triple T occurs on an open arc. Choose an interior radius n. By [the triple sign test](two-sided-triple-test.md), two letters i,j have the same true sign toward n but both full signs; the third has the opposite true sign. Here true directions come from the respective components through Y. For either majority letter i, precisely one of the directions perpendicular to n lies in Iᵢ, and no limiting secant in that letter can have this direction. The arc from that perpendicular to the endpoint of Iᵢ on the **wrong** side (opposite to the true sign) has positive length, since its endpoint is realized by limiting secants. Call this subarc the tail. There are no true directions in it.

We shall enlarge such a tail slightly at its terminal endpoint, keeping its perpendicular end fixed. The resulting sector has i points arbitrarily close to Y but neither bounding ray admits i sufficiently near Y, off Y. It still has no true direction of i. Consequently by [the binary sector lemma](binary-sector-extremes.md) it is impossible for the lists at its punctured i points to be contained in i plus one fixed other letter.

## 2. The two interior neighbors 2,4

Neither 2 nor 4 can be a majority letter. Consider I₂. It can meet only I₄,I₅, which are disjoint. Both meetings are compulsory. Neither I₄ nor I₅ can be contained in I₂: they meet I₁ and I₃ respectively, disjoint from I₂. Nor can I₂ be contained in either. Thus these intersections occupy two disjoint end subarcs of I₂. This uses that intersecting arcs of length below 180° intersect in a single interval. In the open middle only 2 occurs sufficiently near Y in any smaller closed angular interval there, by compactness of the limiting-direction sets and coverage, giving true directions.

The tail for 2 would therefore be confined to just one of the two end intersections. Indeed the tail cannot contain any of that open middle. Enlarge slightly at its terminal endpoint as in §1. All but 2 and that one neighbor remain excluded in this short sector, which contradicts §1. For 4 use 1 and 2 as the two neighbors, or reverse the path.

## 3. The remaining overlap

Both majority letters are thus in {1,3,5}. At least one is an outer letter, say 1 by reversal. We show its tail stays away from I₄. On I₁, the intersection with I₄ occupies one end interval, since I₄ meets I₂ and I₁ meets I₃. I₃ must meet I₁, and both I₃ and I₅ are disjoint from I₄. Thus there is a nonempty open interval on I₁ between I₄ and the first intersection with I₃ or I₅, covered only by 1. This supplies the only fact needed: a tail meeting I₄ cannot also meet I₃ or I₅, since it would contain true directions of 1. Such a tail is impossible by the same binary sector argument, since I₂ is excluded too. Therefore the actual proposed tail of 1 and a slight enlargement stay within the region allowing only 1,3,5.

Let j be the other majority letter. Sufficiently near Y no point z of this enlarged punctured sector can carry both 1 and j. Otherwise take a sequence tending to Y. The projections of its directions on n have strictly wrong sign, bounded away from zero by nontangency for 1. Thus z+n is on the radial side of Γ_Y assigned to the majority (inside for true positive, outside for true negative). It is near n, so only 1 and j are possible there and on a short open interval of Γ_z about it: the third letter of T is confined to the other closed side. On this interval both labels are compulsory by the singleton test against z. This activates 1j at z, impossible at order at most three by [the prepared triple rule](prepared-triple-rule.md) and robust connectedness at order two.

Hence at every punctured 1 point sufficiently near Y in this sector only one other fixed label is allowed, the remaining member of {1,3,5}. This is the final contradiction to §1. For the generic assertion use local constancy of lists, [total disconnection of the high locus](high-link-cuts.md) and the impossibility of a central singleton against Y.
