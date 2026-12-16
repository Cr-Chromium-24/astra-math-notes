# A low primary at a four–six edge needs both outsiders

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Fixed sample and claim

Use the precise assumptions of [A four–six edge must have a full common neighbor](four-six-full-primary.md), including [AA passage](one-active-aa-passage.md), the [Part 17 order clarification](one-active-aa-17a-orders.md) and the [mandatory double-outsider marker correction](one-active-bb-6-markers.md).

Thus there are six disjoint open subsets of the real plane, dense in union, each avoiding distance one. Write S(z) for the list of hues in whose closures z lies, and Γ_z for its unit circle. A high site has at least four labels, a full site all six; other than the high sites we call sites low. Join high sites at distance one and use one fixed component, with precisely [assumptions 1–4](one-active-through-doubles.md) there. These include restrictions on orders, edges and active pairs, robust-degree, witness and exact-three conditions, and local no-move hypotheses including [active-pair deletion](active-pair-deletion.md). An active pair at z consists of two of its labels occurring as the exact list on an open arc of Γ_z.

**Theorem.** Let YX be an edge in this component, Y of order four and X full. Any low common unit neighbor U of Y,X carries **both** labels absent at Y, possibly with one further label.

Indeed at least one common neighbor is full by the full-common-neighbor theorem. The [primary tests, §2](dual-four-six-1-rules.md) give two possibilities for a low one: a single, with exactly one outsider and the sole active pair of Y, or a double, with both outsiders. We exclude the single.

## Proof guide

Take Y=0, X at bearing 0°, U at 60°, V at 300°, A=X+U, B=X+V and C=2X. Suppose U is a single. The other common neighbor V is full.

* [Passage, Parts 1–3](four-six-single-passage.md). The single outsider k occurs throughout an open arc of Γ_X containing U.
* [Part 4](four-six-single-4-shoulder.md), [Part 5](four-six-single-5-low-pole.md), [Part 6](four-six-single-6-high-pole.md). If A were high, its list and activation would repeat those of Y. Reflection, opposite-slot and angular comparisons exclude both orders available at B. Hence A is low.
* [Part 7](four-six-single-7-low-shoulders.md), [Part 8](four-six-single-8-four-list.md). The site B cannot be full, and C cannot have order four. When C is full, the two full incidences at A force a triple. The resulting active graph and projection tests again contradict either possible order at B. Thus C is low.
* [Part 9](four-six-single-9-degree.md), [Part 10](four-six-single-10-complementary.md). A low B would have two full incidences. Its possible triples fail by degree, sector deletion and a complementary-pole split. So B has order four.
* [Part 11](four-six-single-11-double.md). At BX the low common neighbor C must be another single. Its outsider passes through C by Parts 1–3.
* [Part 12](four-six-single-12-different.md), [Part 13](four-six-single-13-shared.md). Different active pairs at Y,B would force a strict sign conflict or disconnected groups after removal of one label. With the same active pair a hue passes through A. This forces opposite one-sided patterns on Γ_V at X by applying the full-common-neighbor theorem at any putative intermediate high site. The resulting true rays give incompatible comparisons.

All incidences used for new high vertices stay in the same sample and the same high component. The proof uses no computational premise. It leaves open both a double with a full common neighbor and two full common neighbors. It asserts neither existence of such an edge nor preservation of a chosen site, edge or component under a preparation.