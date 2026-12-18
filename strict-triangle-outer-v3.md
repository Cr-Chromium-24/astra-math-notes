# All three exterior tips of a three-list strict triangle are high

Use the following fixed joint ordinary/binary/witnessed-triple/triple-core terminal sample and same no-four–five high component; inputs O,P,Q are strict five-sites of a unit equilateral triangle and their lists are pairwise distinct. **Each of the three opposite exterior unit equilateral tips is high.** No assumption about any exterior tip being strict, having five rather than six labels, or having a list distinct from any neighbor is imposed. The new high sites lie in the same high component by unit adjacency.

Use the six-slot model from [the repeated-list proof](strict-triangle-no-repeated-lists-v1.md), restricted here to distinct missing hues. Each central hue has a witness at one of the two neighbors, since their missing hues differ; no one-sender restriction is used. The extra necessary constraints follow below. Enumerate all eight masks for the high-or-low pattern of three exterior tips, in order (other tip of OQ, other tip of OP, other tip of PQ). A low site gets any size-three mask containing the four incident lists (closedness; enlarge a shorter low list). A site allowed high gets the unrestricted size-six mask. This size-six mask is merely a wildcard and does not assert actual full order or any property of the exterior site's own active/robust graph. Every actual sample lifts to one of the eight pattern searches. The two phase signs still share one profile and one consistent radial-role assignment at the input triangle.

The exact output of [strict-triangle-outer-v3.js](strict-triangle-outer-v3.js) is `{"result":[0,0,0,0,0,0,0,38],"details":[]}` after suppressing representative feasible rows; the frozen script itself optionally prints sample rows in details for the all-high entry. Thus no low exterior site is possible in this finite model. The count 38 consists of input profile/role choices that are not ruled out when all three exterior masks are unrestricted. It does not certify actual high configurations. No high-mask five-list restriction, no-repeated-lists conclusion at an exterior triangle, or lifting claim is used.

## Extra local constraints and exterior-tip coupling

1. In any two-cut comparison at a strict site the two cuts cannot have an active hue in common: their true tangent rays are antipodal, whereas an active hue's full arc is shorter than 180°. At a private-sending near-neighbor slot, any additional hue retained by the third vertex must have its radial role on the same side; otherwise the whole side on which we sample is strictly forbidden for it. The approached neighbor's missing hue is still forbidden.

2. If a shared hue occurs on a fixed returning arm at each end of one edge, the signed roles at the other two edges determine the role on this edge. Normalize its endpoints to Y=0, X=e₀, and use p=X−e_φ and q=e_ψ on the two arcs. The identity |p−q|²−1 = 8 cos((φ−ψ)/2) sin(φ/2) sin(ψ/2) gives the strict sign of φψ for sufficiently small nonzero offsets. It must be negative for an inside role and positive for an outside role: compare with a fixed off-circle point in the nontrapped connected component and use nonstraddling. The tangent derivatives at the two ends have opposite projection signs toward the third point of the equilateral triangle. Consequently the product of the arms' two side signs relative to their third-point disks equals the shared hue's role on the original edge (take inside as +1). Equivalently with inside bit 1, the XOR of the three signs is 1. The two other signs come from at least one hue of each cut pair retained by the third vertex. If the common returning hue itself is absent at the third vertex, the distinct retained hue in each pair still fixes the respective tangent sign. This test is consistentArmProducts and depends on actual arcs, not detached robust loci.

With the slot numbering of that row model, the exterior tips are shared limits of these slot pairs:
* other tip of OQ: O slot 2 and Q slot 3;
* other tip of OP: O slot 5 and P slot 4;
* other tip of PQ: P slot 1 and Q slot 0.

An exterior tip's list contains the union from its two slots in **both** generic phases. When a tip is low, one three-element mask therefore contains all four lists (any possible shorter low list can be enlarged arbitrarily for this necessary test). The checker gives each tip an auxiliary mask and links four subset constraints, in addition to the row and column constraints on the 36 variables.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
