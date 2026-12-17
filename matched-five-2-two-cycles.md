# Selection of a low primary between two active pentagons

Working mathematical manuscript. Hand proof; not peer reviewed. Use the [single-edge setting](neither-five-14-same-edge.md), including the jointly prepared sample. In a component of the high unit graph with no four–five edge, take D to be a component with an edge of the graph of passage-free different five–five edges. As there the two private letters at an edge are those belonging to just one endpoint each. A primary is a common unit neighbor.

**Claim.** Either D contains a matched vertex whose active graph is not a five-cycle, or it contains an edge with both active graphs five-cycles and at least one low primary. Matched means that two active edges are disjoint. No claim is made that the two vertices in the latter conclusion can be prescribed.

Assume the first conclusion fails. Call a vertex cyclic if its active graph is a five-cycle. At least one vertex of D is cyclic by the [single-edge theorem](neither-five-14-same-edge.md).

## 1. Scope of the high-primary argument

At a cyclic vertex Y of D every unit edge to a different five-list belongs to D. Indeed a private passage at Y would give [the repeated row](unequal-five-repeated-row.md), with just three active pairs there, and one at the other end would force the private label of Y to have singleton closed component through Y by [paired projections, §2](unequal-five-13-paired-projections.md). Every label at Y has a nontrivial through-component by [the fan, §1](neither-five-3-contact-fan.md). The no-four conditions in the repeated-row argument hold throughout this high component.

There must be a cyclic vertex Y in D having a different five-neighbor X with a low primary. Otherwise every cyclic vertex in D satisfies hypothesis (*) of [the fan, §3](neither-five-3-contact-fan.md). Start with any cyclic Y and any neighbor X of Y in D. Apply that section at Y and [the across argument](neither-five-4-across.md) to conclude X is matched. Although that argument states a component-wide high-primary hypothesis, only (*) at Y is used through the matching itself: the alignment at Y is given by the fan, the translated lists use just the indicated six positions, and the two disjoint pairs at X are obtained before any alignment at X. Thus X also must be cyclic. Now (*) holds at X too, and the final comparison in the across argument applies: X has two different-list five-neighbors Y and U (both having Y's list), whereas its own alignment allows only one. This is impossible.

## 2. The second cycle at a low primary

Take the edge just found and a low primary. If both private labels occur there, an unmatched end would give the first conclusion of the claim by [the double-private deficiency cut](matched-five-1-deficient.md), in this same D. Thus both are matched and cyclic.

If just one private label occurs, choose the names Y and X here so that the lists are C+h and C+k respectively, and the primary has list kab with a,b in C. We no longer specify which of Y,X was the first cyclic vertex selected in §1. By [the primary table, §2](neither-five-1-primaries.md), ab is active at Y and ka,kb at X; the primary is a low switch at Y. The edge ab has a disjoint active mate at Y: otherwise [the deficiency argument, §2](neither-five-2-deficiency.md) makes the adjacent five-flank X omit one of a,b, impossible. Thus Y is matched and cyclic.

On the circle about X arbitrarily near Y there are generic slots without h by nonpassage. Their lists are within C and need at least two letters. By the punctured order bound of [the fan, §1](neither-five-3-contact-fan.md) they are exact pairs. None is ab by its activity at Y, or directly by the fan's strict separation. Such a pair active at X is disjoint from ka or kb. Thus X also is matched and cyclic. These cases exhaust the low lists by the primary table.
