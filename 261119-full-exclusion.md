# Excluding the seventeen-palette profile 261119

Research note, 14 December 2026. Developed with GPT-6.3 Astra and independently checked within the project; not peer reviewed.

**Claim.** A proper six-label unit-distance coloring of the plane, real or real-algebraic, cannot omit all three unordered unit-equilateral palettes
\[
                       234,\qquad356,\qquad456.
\]
The bits missing are 10,18,19 in zero-based lexicographic order on increasing triples of 123456; the allowed mask is 261119.

The proof uses the [projected guard transition](projected-guard-paired-transition.md) from the earlier sixteen-palette analysis. The new step is that a short row argument forces every relevant cycle center to alternate its own hue 2.

## 1. Setup and guard
Suppose otherwise. Use the same allowed-list dense-open transfer ([same-list normalization](closed-list-palette-dense-open.md); see also [the lower-bound setup](at-least-thirteen-triangle-palettes.md)). This gives disjoint genuine opens O_i of dense union on the real plane and closed supports F_i=cl O_i obeying the genuine unit and equilateral laws. We may use int F_i as the opens: any finite arrangement in these enlarged opens is realized in the earlier opens by a tiny common translation. There is a genuine 3 disk. Otherwise every finite plane configuration could be translated into the other five genuine colors, yielding an ordinary proper five-coloring by compactness, contrary to [the established palette lower bound](at-least-thirteen-triangle-palettes.md): a coloring using at most five labels can realize at most ten palettes.

Let G_p be the connected robust graph on the supported labels: ij is an edge if every neighborhood of p contains a nondegenerate compact continuum in F_i∩F_j. Write Z₁₂ for the sites where a simple cycle of G_p uses 12. There are four immediate exclusions:
* 13 and 14: L₃ with 1 removed is the complete bipartite graph 24|56, and L₄ with 1 removed is 23|56. Use the one-sided bipartite veto as stated in [the common-contact tests](sixteen-palette-frontier.md#1-enumeration-and-tests).
* 25 and 26: the common link for 25 has exactly 13,14,16, and for 26 exactly 13,14,15. Use the [common-star veto](common-star-no-genuine-support-continuum.md).

Thus a simple cycle using 12 has another 1-edge in {15,16} and another 2-edge in {23,24}. The list is invariant under the two independent swaps (3 4) and (5 6). We can therefore normalize **separately at each such cycle** to have 15,12,23 on it. The target mark 2 does not change under these swaps.

## 2. Every site of Z₁₂ alternates 2
At p use simultaneous generic six-slot charts on the unit circle, i.e. exact closed support sets constant on little angular arcs, intersecting the six shifted dense open angular domains. A singleton slot is genuine and avoids every label supported at p. Every two labels on a slot form a robust pair, as their two closed supports share an arc there. Adjacent slots are disjoint: a common label would give a transverse unit contact with a same-hue arc, contrary to nonstraddling. For each edge ij of G_p and each adjacent row X|Y there must be x in X and y in Y with both ixy and jxy allowed. This follows by taking genuine rim wheels on shrinking witnessing continua, retaining the open upper list margins of X,Y, then translating separately to realize i,j at the center ([true wheels on a common continuum](common-star-no-genuine-support-continuum.md#1-true-wheels-on-a-common-continuum)). In particular an exact two-label slot ij is impossible if ij is a central edge.

No nondegenerate continuum can have all of 234: its common link is on 156 and misses 56, hence is star-contained. None can have 123 or 124 from the excluded pairs. Together with the 25,26 exclusions this shows that **no slot with 2 has a third label**. The center supports 2 and has edges 12 and 23. Consequently the only possible 2-bearing slot is **24**.

The common completing pairs of the central edge 15 are exactly
\[
                         23,\quad24,\quad26,\quad34 .
\]
Every row must meet 4: if it omitted 4 it would have to contain 2, which occurs only with 4. Hence 4 alternates.

Take a 4-slot X and an adjacent slot Y. Suppose 2 is absent from X. It is absent from Y too since Y lacks 4. The only remaining completion for 15 is 34, forcing 3 in Y and excluding 3 from X. Now:
* X is 4,45 or 46. It cannot contain 1 by the 14 veto, nor both 5 and 6: the common link of 456 on 123 misses 23 because 234 is forbidden, so is star-contained.
* Y is 35 or 36. A singleton 3 is impossible since the center supports 3; 13 was excluded, 2,4 are absent, and a 356 continuum would have common link on 124 missing 24 because 234 is forbidden.

Follow the chosen simple cycle past 23 at 3. The next edge is 34,35 or 36.
1. For 34, the center supports 4, so X is not a singleton. The only choice avoiding 3,4 from the two disjoint slots is 56, which does not complete 34.
2. For 35, Y cannot be 35 itself. Then Y=36 and the chosen label there must be 6. To complete both 36 and 56 the X label would have to be 1 or 2 (356 and 456 are forbidden), neither available.
3. For 36 interchange 5 and 6 in the preceding local argument; equivalently Y=35 and its chosen 5 again requires 1 or 2 in X.

Contradiction in every case. Thus **every 4-slot is exactly 24**. In particular membership in F₂ alternates under the 60-degree shift on the dense open domain, regardless of the original normalization. This holds at every site of Z₁₂.

## 3. Contradiction
The guard-3 link is the complete tripartite graph on 1|24|56. In the genuine 3 shadow, no support has 3. Of all robust pairs crossing 1 to 24 the only possible one is 12, because 14 is forbidden. Apply the own-mark obstruction of the [projected guard theorem](projected-guard-paired-transition.md) with $E=\{12\}$ and chosen hue 2. Explicitly the one-alternator gap makes Z₁₂ locally finite, projected guard winding gives two distinct Z₁₂ sites on one common 12 continuum, and the [own-alternator component theorem](own-alternator-component.md) forbids two centers alternating 2 on one F₂ component. This proves the claim.

**Scope.** The forbidden triples have exactly 180 distinct relabelings: 2 is the unique label belonging only to $234$, 3 and 4 can be exchanged, 5 and 6 can be exchanged, and 1 is absent from all three. Thus this removes one of the seven exact-seventeen profile classes, leaving six not excluded by this note. The numerical lower bound remains seventeen. The local row proof does not use a computational search.
