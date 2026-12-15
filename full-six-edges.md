# A full-six edge in the dense-open model

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Statement

Let six pairwise disjoint open subsets of the plane have dense union, each avoiding distance one. Write Fᵢ for their closures, S(x) for the labels of the closures containing x, and Γₓ for the unit circle about x. A point is **high** if its list has at least four labels, **low** otherwise, and **full** if it has all six.

A pair ij is **robust** at x when every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ, not necessarily through x. These pairs form the robust graph on S(x). A pair is **active** at a full center x if it occurs as the exact list on a nonempty open subarc of Γₓ.

Take one connected component C of the graph of **full** points joined at unit distance (graph connectivity, by finite paths). Suppose:

1. Every high point at distance one from any vertex of C is full.
2. At each vertex of C, each label belonging to an active pair has degree at least two in the robust graph there.

**Theorem.** C has no edge.

Only these conditions on the chosen component and its neighbors are required. There is no preparation assumption elsewhere, and the theorem does not assume that any unit-equilateral palette is missing. It does not exclude high edges with fewer than six labels, nor does it on its own rule out an arbitrary proper six-coloring of the plane.

## Proof map

The only imports are [basic contact and partial-pole comparisons, §§1–2](equal-four-1-contacts.md) and the [full triangle theorem](equal-six-triangle.md), not the separate combined corollary there. We include the two-full-pole moving-trace argument and all further angular and gate comparisons. There is no computational certificate or numerical premise.

Suppose C has an edge XY. Write X=0, Y=e₀, and let U,V be its two common unit neighbors.

1. [Rules, sectors and poles](full-six-edges-1-rules.md). Both U,V have exact low triples, and all three pairs of each are active at both centers. A primary cannot have a complementary robust partner within transverse range.
2. [Two different primary triples](full-six-edges-2-overlap.md). If different, the triples must overlap in two letters. The active graphs reduce to two forms.
3. [Two five-slot freezes](full-six-edges-3-freeze.md). Both forms contradict the circular trace. Hence U and V have the same core triple T.
4. [Exterior graphs](full-six-edges-4-exteriors.md). Record the active pairs on the other three labels. Neither graph is empty. A two-trace comparison excludes the complete/complete and path/complete cases.
5. [Shoulders and gates](full-six-edges-5-gates.md). A shoulder is one of the four off-axis neighbors of the primary slots on the two circles. A low shoulder controls the opposite primary. We give the coordinate locks, the two-circle trigger and the angular cap.
6. [Projected traces](full-six-edges-6-projections.md). Treat a source whose exterior graph is a single edge. Two high arms spaced by 120° force a third.
7. [Singleton three-stars](full-six-edges-7-singleton-stars.md). A local majority rule, binary sectors and the return comparison exclude those three arms. No mixed-size exterior graphs remain. The surviving pairs are two distinct singletons or two paths with different middle letters.
8. [Matching the common-letter gates](full-six-edges-8-matching.md). For two singletons the shoulder letters in each row are forced to be the same.
9. [An alternating word](full-six-edges-9-parity.md). The required parity change excludes this last singleton case.
10. [Path stars](full-six-edges-10-path-stars.md). With at least one high shoulder, the two-path case forces a synchronized mixed pair with no possible endpoint.
11. [Four low shoulders](full-six-edges-11-four-shoulders.md). The locks and triggers finish the remaining path case.

All case distinctions are on closed supports and cofinal arc lists. In particular no graph of positive-area or generic equilateral palettes is substituted for the full incidence hypotheses.