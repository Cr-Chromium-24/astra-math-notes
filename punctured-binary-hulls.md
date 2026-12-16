# A trivial component cannot persist at a punctured binary site

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use the sample and rank-move criterion in [the preparation, §§1–2](nonfull-edge-preparation.md). The following is a local form of the compact-hull surgery argument. It needs only the absence of an allowed rank m move at the indicated site; it never re-prepares a modified sample.

**Claim.** Let p have order m≥3 with only sites of order at most two in a punctured neighborhood. If the component of p in any one closed hue Fᵢ of its list is a singleton, then there is an allowed rank m move there. Thus at a terminal site of this kind every such component is nontrivial.

## 1. Compact piece and outer boundaries

Choose Ω=B(p,3r/2) with 0<r<1/4 so small that the closed disk uses only the center labels and has no point other than p with three or more labels. Inside B(p,r) take a compact relatively clopen piece K of Fᵢ containing p. Indeed in the compact intersection of Fᵢ with the closed r-ball take the nested strict 1/n-chain classes of p. These are relatively clopen and their intersection is connected: a separation into two compact pieces would eventually trap the whole classes in two separated neighborhoods with chain steps too short to cross. Thus the intersection is just p and a sufficiently late class misses the boundary.

For every connected component X of K let H(X) be its union with all bounded components of its complement. It is compact connected and still inside B(p,r), with boundary contained in X. Its boundary is connected. In detail, on the sphere H(X) and the closure of the unbounded complementary component including infinity are closed connected sets covering the sphere and meeting on that boundary. If the boundary split into two nonempty disjoint compact parts, a continuous function f on H(X) taking 0 on one and 1 on the other exists by the ratio of distances. Extend exp(2πif) by 1 on the other closed connected set. A real lift on the simply connected sphere is constant on that set and differs from f by a constant integer on H(X), impossible.

Except when X={p}, every point of this outer boundary carries i and exactly one other hue. A singleton i would be interior to Fᵢ and hence to K and X, since K is relatively open. Three labels are impossible away from p. Thus by connectedness and the finite closed cover the same second label h(X) occurs throughout the boundary.

## 2. Choice of disjoint hulls

Distinct hulls are disjoint or one is contained in the other's interior. Indeed two distinct components X,Y are disjoint and each lies in a single complementary component of the other. If Y lies in a bounded complementary component of X, the connected closure of the unbounded complement of X on the sphere misses Y and contains infinity. This puts H(Y) in the interior of H(X). If neither lies in a bounded one, H(X) is connected, disjoint from Y and contains X in the unbounded complement of Y; hence H(X) misses H(Y).

The union K⁺ of all hulls is compact and each hull lies in a maximal one. To see compactness, for any sequence of components pass to a Hausdorff limit W, compact connected in K, thus contained in a component Z. Any limit of points of the corresponding hulls belongs to H(Z): outside it there is a path avoiding Z to outside the disk, and this compact path together with a small ball about its initial point eventually misses all the components in the subsequence. For maximality, among hulls containing a given hull take a sequence with areas tending to the supremum. As just proved a subsequence lies eventually in every prescribed neighborhood of some H(Z), which therefore contains the given hull and has area at least this supremum by continuity of area from above on closed neighborhoods. It is maximal, since a strictly larger hull would contain it in its interior and hence have strictly larger area.

## 3. A single allowed move

Remove K⁺ from the old opens. Fill each nonsingleton maximal hull's interior with its boundary hue h(X). Those interiors are disjoint. Their labels are old center labels and none is i. The new opens are disjoint and dense in union: K⁺ outside the filled interiors lies in K and cannot contain a ball, since such a ball would belong to a single connected component and therefore lie in a filled interior.

An old open point of hue h(X) cannot face a newly filled point of that hue at unit distance: its unit circle would meet the outer boundary since it also exits the small disk, contradicting genuine-to-closed exclusion there. This and diameter give properness. Outside the filled interiors every new closed label is old. Indeed a sequence of filled points tending to such a point has outer boundary points at most as far away along the joining segments, with the same old label. This also handles varying hulls.

There are no new closed links: any gained label is inside a filled interior, and any unit witness is outside the whole closed patch, hence old. Approximate it by old open points of that hue and translate the interior point by the same small displacements within its filled interior. The preceding boundary comparison gives a contradiction.

Inside a filled interior every list is a singleton. Elsewhere the old lists only shrink. The label i disappears near p since K included all its nearby closed support and no fill uses it. Thus the whole closed patch misses Hₘ, as required. This proves the claim.