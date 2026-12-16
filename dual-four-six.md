# A dual four–six edge forces different nonfull lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof. Not peer reviewed.

## Fixed sample and assumptions

Take six disjoint open subsets of the Euclidean plane with dense union, each avoiding unit distance. Write Fᵢ for their closures and S(x) for the set of supported labels at x. A unit witness of i at x is a point of Fᵢ on the unit circle Γₓ. The **high graph** joins sites of order |S(x)|≥4 at unit distance. Fix one component (finite-path connectivity); call sites of order four, five and six four-sites, five-sites and full sites.

For i,j∈S(x) distinct, ij is **robust** at x if every neighborhood contains a nondegenerate compact connected subset of Fᵢ∩Fⱼ, not necessarily through x. It is **active** at x if some nonempty open arc of Γₓ has exact list ij. A four-site with two active pairs is **dual**.

Assume:

1. **Degree.** At every vertex of the component each label incident to an active pair has at least two robust neighbors.
2. **Witnesses.** At a full vertex X of the component adjacent to a dual four-site, all six labels have unit witnesses.
3. **Two local prohibitions.** At such an X no supported-interface data of [Part 2 §1](dual-four-six-2-local-moves.md) exist for a source with two nonparallel unit witnesses; nor do the one- or two-wedge data of Part 2 §3 exist for any source. These are hypotheses on closed supports of this same sample, including for the original edge.

**Theorem.** If the component contains an edge from a dual four-site to a full site, it contains an edge with **unequal endpoint lists, neither endpoint full**.

This is conditional on the displayed assumptions. The unequal edge can have orders 4–4, 4–5 or 5–5; it need not touch the original edge. We neither construct a replacement sample satisfying the assumptions nor assert preservation of a specified edge or component by a move. In particular this does not settle the six-color question.

## Proof map

Argue by contradiction, imposing equality on nonfull high edges of the component only. Use the [five-site consequence](five-six-nonfull.md) to discard five-sites and its [triangle lemma](five-six-nonfull-2-triangle.md) to discard two four-sites in a unit triangle with a full site. The other imports are local geometry as specified in [Part 1](dual-four-six-1-rules.md), not the stronger component hypotheses of earlier articles.

* [Part 1](dual-four-six-1-rules.md) sets the local rules, the two thresholds, and the primary sites U,V of the dual–full edge YX. [Part 2](dual-four-six-2-local-moves.md) explains the local move data and proves the marker test.
* [3](dual-four-six-3-full.md) rules out either primary full. Each is therefore low and contains one or two of the labels outside S(Y). If each contains one, different central pairs are excluded in [4](dual-four-six-4-different.md), repeated pairs in [5](dual-four-six-5-same-upper.md) and [6](dual-four-six-6-same-lower.md). Mixed counts are treated in [7](dual-four-six-7-mixed-P.md), [8](dual-four-six-8-mixed-Q.md) and [9](dual-four-six-9-mixed-return.md).
* Now each contains both outsiders. [10](dual-four-six-10-two-outsiders.md) classifies the sides. With both outsiders passing through each primary on Γ_X, it eliminates two turns and [11](dual-four-six-11-regular.md) eliminates the regular table. A single loss is handled by [12](dual-four-six-12-single-inward.md) and [14](dual-four-six-14-single-outward.md), with the projection test of [13](dual-four-six-13-projection.md). Part 12 also excludes two losses on the same side. Opposite losses are handled in [15](dual-four-six-15-paired-inward.md), [16](dual-four-six-16-paired-cross.md), [17](dual-four-six-17-paired-return.md) and [18](dual-four-six-18-paired-outward.md).
* Only the shared pair T/T remains. [13](dual-four-six-13-projection.md) and [19](dual-four-six-19-shared.md) give the chamber reduction, valid at **any** such edge of the component. [20](dual-four-six-20-opposed.md) and [21](dual-four-six-21-equal.md) rule out a first change of the resulting slot pattern for opposite and equal markers respectively. Their uses of the reduction at other edges do not presuppose exclusion of T/T.

The witness condition supplies the opposite-union bound of Part 1 §1 where needed. At the original full center the four central labels already have a witness; in the double-outsider and complementary cases both outsiders do too. The only extra witness needed in the repeated-pair branch is the second outsider in Part 6 §3. The interface condition enters through Part 2 §2 in Parts 7, 8, 11, 12, 19 and directly in Parts 10, 12, 16, 17; the wedge condition is used in Parts 10, 12, 14, 19. All occur at the full endpoint of a dual–full edge. No enumeration or computational filter is used.
