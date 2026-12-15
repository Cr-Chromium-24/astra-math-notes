# An equal five-label edge in the dense-open model

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Statement

Let six pairwise disjoint open subsets of the Euclidean plane have dense union, each avoiding distance one. Write Fᵢ for their closures, S(x) for the labels of the closures containing x, and Γₓ for the unit circle about x. A point is **high** if its list contains at least four labels, low otherwise.

At x the **robust graph** on S(x) joins i and j if every neighborhood of x contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ, possibly detached from x. The **active graph** on S(x) joins i and j if the exact list {i,j} occurs on a nonempty open subarc of Γₓ.

Fix any five-label set S. Take a component C of the graph on the points with **exact** list S, joining them at unit distance (graph connectivity by finite paths). Suppose:

1. Every high point at distance one from a point of C has list S.
2. At each point of C every label incident to an active edge has robust degree at least two there.

**Theorem.** C has no edge.

Equivalently, given the degree condition on such a component containing an edge, some edge from that component leads to a high point with a different list. The degree condition follows, for example, if at the specified vertices no leaf of the robust graph has two unit witnesses in its hue on nonparallel lines: active intervals provide those witnesses and robust graphs are connected.

The hypotheses concern only this component and its neighbors. There is no assumption about which ordinary unit-equilateral palettes occur, or about finiteness or differentiability of interfaces. No numerical screen or computer certificate is used. The theorem by itself does not exclude different-list high edges or show that any high edge must occur. It does not settle the plane six-coloring question.

## Proof map

The imports are [contact and partial-pole tools, §§1–2](equal-four-1-contacts.md) and [the five-label triangle theorem](equal-five-triangle.md), including [its first part](equal-five-triangle-1-fan.md). The four-label and full-six edge obstructions are not needed. Suppose XY is an edge of C. Call the unique label outside S the outsider.

1. [Rows, switches and the slit](equal-five-edges-1-rules.md). Each endpoint has a maximum-degree-two active graph containing a matching of size two. A change between using and not using the outsider gives a robust triple. Opposite disjoint pairs can transfer a true arm to the center even with only one full side.
2. [A separate active pair](equal-five-edges-2-split.md). A three-state lift and opposite-arm comparisons eliminate the three active graphs having a component of size two.
3. [Paths and four-cycles](equal-five-edges-3-parity.md). A different winding argument excludes all charts with the outsider on an antipodal pair. A parity reversal reduces to two walks in the disjointness graph.
4. [Detours and alignment](equal-five-edges-4-detours.md). Complementary triples and signs rule out unequal detours. Two endpoints of path or four-cycle type cannot coexist.
5. [Five-cycle frame](equal-five-edges-5-frame.md). After a possible replacement along the neighboring circle, a five-cycle endpoint admits five true contacts in a prescribed circular order. This gives a five-entry list of possible active pairs as a function of the tangent direction.
6. [Paired five-cycles](equal-five-edges-6-paired.md). Align the two direction lists, compare translated primaries and exclude the last change of senders between rows.
7. [Mixed endpoints](equal-five-edges-7-mixed.md). Use the reversal at the path or four-cycle endpoint against the angular frame at the five-cycle endpoint. The final matching fails by an antipodal contact or by strict angular order.

These cases exhaust the active graphs forced in Part 1.
