# Filled-hull frontier characterization and Wada-type remaining holes

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Companion to the independently checked `dense-open-support-hole-priority-normal-form.md`. This is an exact consequence for arbitrary dense-open samples after the priority coarsening; not a locally finite map, a conull open sample, a Jordan-block cover, or a full six-color solution.

## 1. Statement

Let V_1,...,V_k be the regular-open dense-open proper sample in the priority-hole normal form, H_i=cl V_i, with finite ordered palette. Every actual domain (a connected component of one V_i) is open simply connected, and for every compact connected C'⊂H_i every bounded complementary component K of C' lies in a single actual domain of hue ≤i.

For an entire connected component C of H_i let U be the unique unbounded component of R²\C and F=R²\U its closed filled hull. Then:

1. L=∂U=∂F is a nonempty compact connected subset of C; F⊂conv C and diam F≤1.
2. Every connected component of int F is EXACTLY an actual domain of hue j≤i. In particular all of int F is already colored by open sample sets; there are no unresolved seams *interior to* the filled hull.
3. Every point of C in int F belongs to V_i; equivalently C\V_i⊂L. Conversely V_i∩C lies in int F.
4. Every bounded complementary component K_0 of C is exactly a single actual domain of a strictly lower hue j<i, and its ENTIRE boundary is also on the unbounded complementary component's boundary:
      ∂K_0 ⊂ ∂U.
   Thus any remaining hole is Wada-like in the precise common-frontier sense. No claim that all complementary domains have identical boundaries, that this itself is impossible, or that every such component has connected interior.
5. Conversely, for any dense-open proper sample, the property in item 2 for every entire H_i component is equivalent to the priority-hole property for ALL compact connected C'⊂H_i. This reduces the arbitrary-subcontinuum normal form to an entire-component filled-hull condition. The other regular-open and simple connectedness properties in the preceding theorem are not replaced by this equivalence.

The hull might have many disjoint actual domains in its interior. Its own nonempty boundary can be a highly nonlocally connected continuum, and actual domains may accumulate onto it from its exterior.

## 2. Elementary outer-frontier connectedness

By the closure-to-open lemma in the predecessor, each component C of H_i is compact connected and diam C≤1. For clarity prove the elementary planar-continuum fact about its outer frontier directly rather than assume regular boundary. Since C bounded, its complement has exactly one unbounded component U: exterior of a sufficiently large closed disk is a connected subset of the complement, and every unbounded component meets it. All complement components are open (the plane is locally path connected). Thus F=R²\U compact, with ∂F=∂U⊂C: a point of ∂U outside C would have a small connected complement-ball meeting U and therefore contained in U, impossible. A point outside conv C joins infinity along a separating outward ray avoiding C, so F⊂conv C.

For n increasing choose all closed dyadic grid squares of side 2^(-n) which meet C, and let P_n be their finite union. These unions connected: each included square meets the same connected C, already contained in the union. Nested because each fine square is inside a coarser dyadic parent meeting C. They lie in the closed sqrt(2)2^(-n) neighborhood of C, so decrease to C. Let U_n be the unbounded complementary component and F_n its filled hull. These F_n are decreasing compact sets containing F, and U_n increasing. Their intersection is F: any x∈U has a finite path in U to a point exterior to one large disk containing every P_n (open connected U path connected). Compact path and exterior continuation have positive separation from C (choose large disk), so for sufficiently large n this path avoids P_n and joins x to infinity, giving x∈U_n. Thus union U_n=U.

The finite grid edge skeleton of included squares is a connected finite plane graph (squares joined by common edges/corners through connected finite union; their skeletons meet). The unbounded face of its skeleton is exactly U_n, since each included square interior is a bounded face and removing all such interiors does not affect the exterior component. The boundary of a face of a connected finite plane graph is the image of a closed edge walk, hence compact connected (elementary planar face traversal, with repeated edges/vertices allowed). Therefore L_n=∂F_n=∂U_n compact connected.

The L_n converge in Hausdorff distance to L=∂F. Any sequence x_n∈L_n along n→∞ has subsequential limits in F by nested compactness. Such a limit cannot lie in int F, since an open ball contained in F would be inside every F_n, excluding L_n. Conversely if x∈L and ε>0, pick y∈U at distance<ε; eventually y∈U_n, while x∈F_n always. The segment from x to y meets L_n at distance<ε from x. Compactness of L and a finite ε-net upgrade this pointwise statement to uniform approximation, while the first gives the opposite uniform approximation by contradiction/subsequence in one bounded window. Thus Hausdorff limit L. A nonempty compact Hausdorff limit of connected nonempty compact sets is connected (if separated into two disjoint nonempty compact subsets, their separated neighborhoods eventually cover and both meet L_n, contradiction). This proves claimed frontier connectedness without any local finiteness assumption.

Also int F=F\∂F, and R²\L is the disjoint open union U∪int F. Thus the bounded connected components of R²\L are exactly the connected components of int F. This statement allows several distinct bounded components.

## 3. Filled interior is already partitioned into actual domains

Apply the priority property to the compact connected subset L⊂C⊂H_i. Any component D of int F is contained in one actual domain E of hue j≤i. We prove equality.

Recall first that every bounded component K_0 of R²\C is already exactly one actual domain whose hue is strictly below i: apply priority to C. If the containing actual domain had hue i, cl K_0⊂H_i would connect to C along its nonempty boundary and extend the maximal connected component C, contradiction. If it has other hue, it avoids C, lies in K_0 and equals K_0.

If j≠i, E avoids C (all other open hues disjoint H_i). Since D⊂int F lies outside C, it meets a bounded complement component K_0 of C (the only alternative complementary component is U, disjoint F). Connected E entirely in K_0. Since K_0⊂int F, E⊂D by connectedness, giving equality.

If j=i, E must meet C: otherwise its intersection with D lies in a bounded component K_0 of R²\C, already known distinctly lower hue. Then connected E⊂H_i lies wholly in the connected component C, hence E⊂F; openness puts E⊂int F. Connectedness gives E⊂D again.

Thus every D is exactly one actual domain of the corresponding hue≤i. This also proves all x∈int F∩C are actual hue i: each lies in such an actual domain, and other open hues avoid H_i. Conversely if x∈C∩V_i, its entire actual domain E is in C by connectedness, hence x∈int F. This proves item 3.

For K_0 a bounded complement component of C, it is open connected and inside int F, and already actual lower-hue domain; hence it is itself one component of int F. No point of its boundary can be in int F: a small connected ball contained in int F and meeting K_0 would lie in that same connected component, contradiction. Since cl K_0⊂F closed, ∂K_0⊂∂F=∂U. This is the exact Wada-like condition. In particular ordinary enclosed holes separated from the unbounded exterior by a positive-thickness part of C cannot remain; but no positive thickness or local finiteness is proved for C.

## 4. Converse for arbitrary compact subcontinua

Suppose every entire component C of H_i has all components of int F(C) actual domains of hue≤i (the full-hull property), in an arbitrary dense-open proper sample. For any compact connected C'⊂H_i, C' lies in one whole connected component C. The unbounded complementary component of C is contained in the unbounded complementary component of C' by connectedness, unboundedness and inclusion of complements. Consequently F(C')⊂F(C). A bounded complement component K of C' is open connected and within F(C'), hence within int F(C). It is contained in a single component of int F(C), an actual domain of hue≤i. If other hue, that domain avoids C' and is wholly inside K, equality. This is precisely priority condition (c), proving equivalence. The forward implication was §3. No regularity beyond closure-to-open and the indicated conditions is needed for this equivalence.

## 5. Scope and future gap

This adds a strong frontier description to the previous simultaneous regular-open/simply-connected priority normal form. It does not eliminate Wada-like or ghost holes. At the topology-only level, intertwined inward spirals can both approach the entire circle bounding a single disk, with the disk a lower hue and the spiral supports sharing the circle; the circular frontier may be approached by the unbounded exterior as well as by the disk. Thus an argument that simply assumes an ordinary annulus, distinct Jordan boundary curves, or local connectedness of the entire closed support component is unjustified. The previous normal form does not imply local finite boundaries; no regular-map Sokolov–Voronov result is extended merely by this observation. Finding a genuinely unit-distance-specific obstruction to such pathological shared frontiers, or a coarsening which removes their remaining singleton holes, remains open. Earlier same-hue near/far and hull-gap inequalities are logically separate from this topological description.

Public prior results and source acknowledgment same as predecessor: circle-richness dense-open equivalence and prescribed-closure-respecting transfer in https://github.com/Cr-Chromium-24/astra-math-notes, plus classical continuum frontier argument proved explicitly here. No claim of resolving the general ChIP/Hadwiger–Nelson problem.
