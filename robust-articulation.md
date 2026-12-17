# A robust cut vertex forces a pair of tangent circles

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Use a fixed sample terminal under [ordinary preparation, §§2–4](nonfull-edge-preparation.md). Thus there are six disjoint open sets, dense in union, each avoiding unit distance. Write Fᵢ for their closures, S(x) for the labels of the closures containing x, and Γₓ for the unit circle about x. Let Y have order m=|S(Y)|≥4. A label h at Y has witness W if W is at unit distance and also carries h. A pair of labels at Y is robust if every neighborhood of Y contains a nondegenerate compact connected set common to their closures. It is active if an open arc of Γ_Y has exactly this pair for its list. We use [the contact tools, §1](equal-four-1-contacts.md), in particular robust connectedness and the closed-set crossing argument, and the [boundary cuts](high-link-cuts.md) for a patch whose boundary avoids the closed order-at-least-four locus.

**Theorem.** If deleting h disconnects the robust graph at Y, then there are exactly two remaining components G₁,G₂. Label h has exactly two witnesses, W₁,W₂, antipodal about Y. On an open arc through Y of each Γ_(Wᵢ), the union of the closed supports in Gᵢ covers the arc. The closed h component through Y has the two opposite directions perpendicular to W₁−Y among its limiting secants.

Neither the high graph component of Y nor the orders of the witnesses are prescribed. Arc coverage in a group does not say that the other letters are absent.

## 2. An arc for each component

Shrink to a ball about Y allowing only S(Y) and no robust edges between different components of the deleted graph; this is possible by closedness of robust edge loci. Wherever h is absent, the list belongs entirely to one component by robust connectedness.

Fix one component G, and call a point internal if its entire list lies in G. This is an open condition. There must be internal points arbitrarily near Y with unit witnesses in the **original open** hue h. Otherwise work in a smaller closed ball with no such witnessed internal points. Transfer all old open points of the G labels inside a small open patch Ω to h, removing the closed patch from each old open label of G. Use an arbitrarily small patch of the size and shape allowed in ordinary preparation, with closure in this ball, diameter below one, boundary nowhere dense and boundary missing all order-at-least-four points.

Indeed the new opens are disjoint and dense in union: the transferred portions are open, and only the boundary needs to be disregarded for density. Every actual gain of h, including on the boundary, occurs at an old internal point. Such a point is in the old closed union of G, and if it did not carry h originally no other component could be represented. Even an old **closed** h witness at a gain is impossible: approximate the witness by old open h points and translate the internal point by the same displacements inside the open internal region in the larger ball. Hence no closed link is created, since two gains cannot be a unit apart. This also proves properness. Inside Ω the labels of G disappear; on the boundary a gain can raise an internal order only to |G|+1≤m−1. Thus the entire closed patch loses order m. This is a forbidden rank m move.

Take such internal points tending to Y, their open h witnesses tending along a subsequence to W. This is a closed h witness. The unit circles of the approaching witnesses avoid Fₕ. On any connected piece in our ball the component represented is constant, by disjoint closed alternatives. Short arcs of a common fixed angular length about the internal points therefore have lists in G. In the limit an arc on Γ_W through Y is covered in G.

Two different components cannot give the same W. Otherwise a common short arc through Y is covered in both groups, giving a robust cross edge by a finite closed cover on successively shorter arcs and passage to a fixed pair.

## 3. Transverse and tangent circles

Set Y=0. Suppose two components give W₁,W₂ on nonparallel lines. Use the two local coordinates
                   
                       |x−W₁|²−1,   |x−W₂|²−1,

a change of coordinates by the inverse function theorem. In each closed quadrant of a sufficiently small coordinate disk there is a nondegenerate h continuum from 0 to its outer arc. To see this, cover the disk by the two relatively closed sets
                   
                    Fₕ ∪ ⋃_{i∈G₁} Fᵢ,     Fₕ ∪ ⋃_{i∉G₁} Fᵢ.

Their intersection is just Fₕ locally. The two bounding coordinate half-axes of the quadrant belong to the respective sets by the arcs of §2. Cross in the annular quadrant, homeomorphic to a rectangle, then pass to a Hausdorff limit as its inner radius goes to zero. Only compulsory, not exclusive, side memberships are needed.

This is impossible. The union of the four continua is connected through 0, so by nonstraddling against W₁,W₂ it must be confined to one closed quadrant. The opposite quadrant meets it only at 0, a contradiction.

Consequently the distinct witnesses supplied to the components are antipodes and there are exactly two components. Rotate so their witnesses are (1,0),(−1,0). Near 0 their circles have equations
                   
                    x=±f(y),      f(y)=1−√(1−y²).

Apply the identical two-set crossing between these curves in each thin closed strip 0<ε≤y≤δ and −δ≤y≤−ε, with δ small and fixed. As ε tends to zero this yields two h continua through 0 with respective limiting directions up and down, since f(y)=O(y²). Any h witness off the horizontal line would strictly straddle them taken together. This proves every assertion.
