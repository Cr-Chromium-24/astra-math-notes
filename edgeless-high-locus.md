# High edges in a six-hue sample: reducing separation to the empty locus

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed. This presentation uses and shortens earlier contact, angular and parity arguments from the same research project.

## Exact statements

A **sample** consists of six disjoint open subsets of the real plane whose union is dense, each avoiding distance one. Write Fᵢ for their closures, S(x) for the supported labels at x and Hₘ for the closed locus |S|≥m. A site is **high** if it lies in H₄ and **full** if it lies in H₆. A high edge joins two high sites at distance one. These are spatial edges; a robust graph instead joins labels at a single site by common nondegenerate continua arbitrarily nearby.

**Main implication, independent of a positive H₄ theorem.** In a terminal sample for [simultaneous preparation, §2](nonfull-edge-preparation.md), if there is no high edge, H₄ is empty. Equivalently, any such terminal sample with a high point has a high edge.

**Conditional entry using a separate antecedent.** The [four-support cycle-site manuscript](four-support-cycle-site.md) asserts that every sample has a high site, indeed one with a robust cycle. Taking its existence assertion as an input, the implication above gives:

1. Every sample has a high edge.
2. Every terminal sample as above has a high edge with **different lists and neither endpoint full**. Hence some such edge there has orders 4–4, 4–5 or 5–5.

For (2), apply existence in the terminal sample itself and use [the nonfull-edge theorem](high-edges-need-different-nonfull-lists.md), whose hypotheses hold there by [preparation, §§3–5](nonfull-edge-preparation.md). For (1), prepare the original sample by that same construction. Every final high site was high originally, as follows from final witness saturation and the decrease of closed links, including at limits. Thus the final edge has its locations high in the original sample. The original lists may be larger; nonfullness and inequality are not transported. We do not require preservation of any preassigned edge, point or component. The four-support existence antecedent is separate from the proof below; its trivalent and port-parity arguments are not reproved by this package.

In connection with ordinary plane coloring, [the dense-open normal form](universal-profile-preserving-dense-open.md) gives a sample from a hypothetical proper six-coloring. The conclusions describe closed supports of samples, not simultaneous values assigned at an original point. **An unequal nonfull edge has not been excluded**, so the six-versus-seven question remains open.

## Proof map of the main implication

Assume a terminal sample has no high edge. All arguments take place in that same sample. We use the [elementary contact tools](equal-four-1-contacts.md), [closed boundary cuts](high-link-cuts.md), [two-sector deletion rule](active-pair-deletion.md) and the fixed conclusions of [simultaneous preparation](nonfull-edge-preparation.md). Specific slices of the earlier equal-four and full-six arguments are identified where used. In particular the low-rim results of the equal-four package do not presume an existing edge: their universal high-edge hypotheses are vacuous here.

### Complementary triples

1. [Prepared triple rule](prepared-triple-rule.md). Deleting a transversely witnessed label cannot disconnect the robust graph. At exact order three even one such label forces all three robust edges.
2. [Partial poles](partner-partial-poles.md). Each side of a complementary partnership has a partial pole; these need not be the same pole.
3. [Five-pole endpoints](edgeless-five-ends.md). A five-center has a path or cycle of active edges on four or five vertices. In the five-vertex case a complementary crossing gives singleton changes in both classes.
4. [Five-pole incidences](edgeless-five-incidences.md). Parity, interval lengths and lift displacement exclude a partnership with a five-label pole.
5. [Dual poles](edgeless-dual-poles.md). All remaining partnerships would have only dual poles; the middle-direction law and opposite-corner intersections exclude these.

### Four and five labels

6. [Four-site and four-path exclusions](edgeless-four-wall.md). A binary wall and projective sector test exclude order four and the four-path at order five.
7. [Pentagonal gate patterns](pentagon-gate-patterns.md). Hand obstruction for two families of six-slot word systems.
8. [Pentagon exclusions](edgeless-pentagon.md). The five-path and five-cycle are impossible, including the cases outside the gate patterns.
9. [Four-cycle cusp](edgeless-four-cycle.md). A parity change forces a third arm incompatible with a unit witness. This rules out the last order-five graph.

### Six labels

10. [Full-center graph](edgeless-full-graph.md). Derives the geometric graph hypotheses, excludes row 2012, and proves the alternating Hamiltonian test at complementary rim triples.
11. [Ten graphs](full-center-ten-graphs.md). Hand classification of the complements, and exclusion of 1788.
12. [Three-row fan](six-center-three-row-fan.md). Excludes 1916 by actual contact directions and a winding comparison.
13. [Three-class windings](edgeless-full-winding.md). Excludes the bipartite rows 1880,1884,2012 and also 1881,5948.
14. [Two tangent transfers](edgeless-full-1749.md). Excludes 1749. The remaining graphs are two complementary triangles joined by a matching of two or three.
15. [Punctured binary hulls](punctured-binary-hulls.md). A local no-move lemma gives nontrivial closed components at a site with a punctured binary neighborhood.
16. [Two-triangle fan](edgeless-two-triangle-fan.md). The two-sector rule implies isolation directly. Step 15 then gives six actual components; their contact directions produce a signed lift of total weight 12.
17. [Cancellation in each real gap](edgeless-two-triangle-cancellation.md). The possible transition graph, signed exchanges and a sharp angular equality exclude 5941 and 7100.

Together these exhaust the high orders, proving the main implication. None of the graph or angular case counts in these seventeen steps requires a search or simulation.