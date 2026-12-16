# The matched endpoint can be chosen on a passage-free edge

Working mathematical manuscript. Hand proof; not peer reviewed. This is an additive strengthening of [the matched-end theorem](unequal-five-matched-end.md). We retain one fixed sample terminal for [ordinary preparation, §§2–4](nonfull-edge-preparation.md) with nontrivial closed components of both labels at every exact two-site, obtainable jointly by [binary-component preparation](binary-component-preparation.md).

## 1. Statement

Take a component of the high unit graph containing no four–five edge. Within it form the graph G with just the unit edges of different five-lists with neither private passage. Thus on an edge with lists C+h,C+k, the h support does not pass through the first endpoint on the circle about the second, and likewise for k at the second.

**Theorem.** Every graph component D of G containing an edge contains an edge with at least one matched endpoint: two disjoint pairs are active there. In particular, if the original high component has any edge of different five-lists, it has a **single** edge with both the passage-free and matched-end properties, by [passage-free existence](unequal-five-passage-free.md).

This is not a universal claim about each edge. We do not assume that any specified site or edge survives preparation.

## 2. What can happen on leaving D?

Suppose all endpoints in D are unmatched. We give a scoped rerun of [Parts 1, 2, 5–13](unequal-five-matched-end.md). In this argument a center means a vertex of D unless otherwise specified.

Let Y be such a center, missing k, and X a unit neighbor with a different five-list. The edge lies in D or is a passage edge. In the latter case the passage cannot be at Y: [the repeated-row theorem](unequal-five-repeated-row.md) at a passing endpoint gives active pairs ad and rg there, disjoint. The no-four hypotheses of that theorem hold throughout the high component. Thus a passage edge here must be **incoming**: k passes through X on Γ_Y. We use two consequences:

1. At X there is a whole open arc on Γ_Y carrying k. A switch or any cofinal nonsending samples at X are impossible.
2. Both common unit neighbors of a passage edge are low by the repeated row. Thus if even one common unit neighbor is high, the unequal edge belongs to D.

Conversely each edge of D has both primaries high by [Part 1](neither-five-1-primaries.md) and [Part 2 §4](neither-five-2-deficiency.md): a low primary gives a matching at one of its two endpoints. In particular no directed-passage edge is substituted for the initial edge.

## 3. Local rows and alternation

Here and below we indicate the uses of the old unmatched and passage conditions. The other comparisons, including witness, generic, sign, and robust-degree rules, use the same sample and local hypotheses as before.

* [Part 5](neither-five-5-repeated.md) applies to any repeated-list triangle under discussion containing a center and an unequal edge incident to that center. Every unequal edge in such a high triangle has a high primary, hence is in D by §2 and connectedness along the triangle. This supplies both unmatched repeated endpoints. The same argument includes the third site in the all-different five-list triangle of [Part 7](neither-five-7-flanks.md).
* In [Part 6](neither-five-6-three-axes.md) take any edge of D. Both primaries are high, and the three-axis argument uses just the unmatched center, activations and three high witnesses. In Part 7 an exchanged five-flank also gives an edge of D by the preceding bullet. Nonpassage on the selected edge of D gives the two cofinal statuses as there.
* For [Part 8 §1](neither-five-8-alternation.md), a low switch at the center Y is deficient by unmatchedness. Its two flanks are high and are themselves **switches** by Part 2 §1: on the nonsending samples of the low pair both neighbors must send and on the sending samples neither can send. Take the nearby whole-side end of Part 8 §1, still a low switch with this property. Part 2 §2 forces distinct omissions at its flanks. Thus each is a different five-neighbor of Y. Since they are switches they are not incoming, so their edges belong to D. This contradicts their low primary.
* In Part 8 §2 both positions of a defect have cofinal nonsenders, so neither limiting slot can be an incoming five-neighbor. A different five-neighbor thus gives an edge of D and the Part 7 comparison applies. The same-list or full comparisons in that section are unchanged. Part 8 §3 now gives alternation and the full switched ring at every center. **Only the following restricted correspondence is used:** a five-site at a switch is joined to the center by an edge of D, and every edge of D gives a switch. No switch conclusion is made about an incoming edge.

## 4. Common phases, translations and the final returns

* In [Part 9](neither-five-9-common-phases.md), the five-centers used at a switched ring all belong to D by §3. This applies also to each nearby X switch in Part 9 §1 and the individually chosen end in §3. The newly reached high triangles have the scope of §3 above. Equality of switch sets is needed and obtained only along edges of D.
* In [Part 10 §1](neither-five-10-isolation.md) each step starts at a vertex of D, in a direction of its common switch set. The switch forces order at least five. In the two chosen small neighborhoods the respective five-lists are upper bounds, hence are attained exactly. By §3 the step is in D, **before** invoking common phases for the next step. There is no step through a full site, nor any passage-free inference at a limit of edges. The limiting segment uses only closedness of the high locus.
* The opposed sites in Part 10 §§2–3 and [Part 11](neither-five-11-mixed-triangle.md) are reached at the switched ring. Any triangle of five-sites needed there consists of edges in D by §2. Full flanks are used for slot size and transverse comparisons only, not to extend the path of five-centers.
* [Part 12 §2](neither-five-12-opposite.md) and [Part 13 §2](neither-five-13-matched-end.md) require particular care on the punctured return. The return is on a **whole generic nonsending side** at the opposed center B or X. If a sufficiently close punctured point there is high, it has order five with precisely Y's list by the no-four assumption and local containment. Its unequal edge to the opposed center cannot be incoming: a whole open sending interval at this point contradicts the generic nonsenders. Thus it is an edge of D, giving a switch in contradiction with isolation. This recovers the low punctured return in both proofs. Neither proof needs low order on the other side.

All remaining steps of Parts 12 and 13 now give the same two-flank contradiction at the phase of an edge of D. This proves the theorem. It does not yet exclude the resulting matched configurations.