# Three alternatives in a passage-free component of unequal five-lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Setting and result

Take six disjoint open sets with dense union in the Euclidean plane, each avoiding unit distance. At a point p its list S(p) consists of the labels of the closures containing it. Its order is the size of that list. Fix one sample terminal for [ordinary preparation, §§2–4](nonfull-edge-preparation.md), with both closed components through every point of order two nontrivial. These properties can be attained together by [binary-component preparation](binary-component-preparation.md). No particular configuration is carried through a change of sample.

Join points of order at least four at unit distance. Work in one component of this high graph with **no four–five edge**. Components use finite paths. Keep only unit edges between different five-lists with neither private passage. For lists C+h and C+k a private passage means that h supports an open arc through the first site on the unit circle of the second, or k supports such an arc at the second on the circle of the first. Let 𝒟 be **any** component of the retained graph containing an edge.

At a five-site the active graph has its list as vertex set. A pair is active if some nonempty open arc of the unit circle centered there has exactly that pair as its list. Call the site **matched** if two active edges are disjoint, and **cyclic** if the active graph is a five-cycle. A low primary of an edge is a common unit neighbor of order at most three.

**Theorem.** At least one of these occurs:

1. A matched site in 𝒟 is not cyclic.
2. An edge in 𝒟 has two cyclic endpoints and a low primary carrying both private labels.
3. A unit equilateral triangle has three pairwise different five-lists and a cyclic vertex in 𝒟. Both edges at that vertex belong to 𝒟.

The alternatives need not be exclusive. If the original high component has any edge of different five-lists, [passage-free existence](unequal-five-passage-free.md) supplies a component 𝒟 as above. The theorem refines the [same-edge conclusion](neither-five-14-same-edge.md); it does not resolve the alternatives or exclude other orders of high edges.

## Proof map

1. Use the [primary lists](neither-five-1-primaries.md), [deficiency](neither-five-2-deficiency.md), [five-ray fan](neither-five-3-contact-fan.md) and [aligned comparison](neither-five-4-across.md). [Part 1](matched-five-1-deficient.md) handles an unmatched end facing a low double-private primary. [Part 2](matched-five-2-two-cycles.md) uses the [same-edge theorem](neither-five-14-same-edge.md), [repeated row](unequal-five-repeated-row.md) and [paired projections](unequal-five-13-paired-projections.md) to select two cyclic ends with a low primary if outcome 1 fails.
2. Unless outcome 2 holds, that primary is single-private. [Part 3](matched-five-3-single.md), [Part 4](matched-five-4-peripheral.md) and [Part 5](matched-five-5-middle.md) force a specified pair on the return to the other center. [Part 6](matched-five-6-middle-table.md) gives two rows D and F for a low second primary. A high second primary gives outcome 3 by [Part 10](matched-five-10-high.md).
3. For F read [Part 7](matched-five-7-F-events.md) **with the mandatory low-switch clarification [7a](matched-five-7a-switch.md)**. [Part 8](matched-five-8-F-lock.md) synchronizes two angular changes and [Part 9](matched-five-9-F-end.md) gives incompatible signs unless one of the outcomes holds.
4. For D, [Part 11](matched-five-11-D-frame.md) sets up the complementary triples. [Part 12](matched-five-12-D-changes.md) classifies the first changes, including a possible reorientation at another edge of the same 𝒟. [Part 13](matched-five-13-D-signs.md) forces simultaneous full sites, and [Part 14](matched-five-14-D-end.md) contradicts the active degree bound.

The local tools include [contact and pole comparisons](equal-four-1-contacts.md), [the prepared triple rule](prepared-triple-rule.md), [active-pair deletion](active-pair-deletion.md), [the axial and adjacent-switch tests](unequal-five-1-axial.md) and [the sign and low-switch arguments](equal-five-edges-1-rules.md) in the scopes specified in the parts. No numerical screen is used.
