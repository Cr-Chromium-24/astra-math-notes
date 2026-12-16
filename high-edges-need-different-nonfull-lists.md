# A change of list away from the full sites

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand deduction; not peer reviewed.

Take six disjoint open sets with dense union in the Euclidean plane, each avoiding distance one. Write S(x) for the list of their closed supports containing x. Join high sites, those with at least four labels, at unit distance. A full site has all six labels. A pair of labels at x is active if it is the exact list throughout some open arc of the unit circle about x, and robust if their two supports have nondegenerate compact connected common subsets in every neighborhood of x.

## Fixed assumptions

For the component under consideration assume [conditions 2–4 of the through-double theorem](one-active-through-doubles.md), **not** its condition 1 or its primary chart. These include the active-degree, witness and exact-three requirements, the supported-interface and [active-pair deletion](active-pair-deletion.md) conditions, and the stated local no-move requirements. In addition impose [condition 3 of the dual theorem](dual-four-six.md) at full sites adjacent to dual four-sites (four-sites with two active pairs). In particular this includes the [one- and two-wedge prohibition, §3](dual-four-six-2-local-moves.md) there, without requiring an active pair omitting the target.

## Component statement

**If the component has any edge incident to an order-five or order-six vertex, it contains an edge whose lists are different and neither of whose endpoints is full.** The latter edge can be 4–4, 4–5 or 5–5; it need not touch the original edge.

Suppose otherwise. The component has an edge, so all its vertices are endpoints. The [five–six theorem and its consequences](five-six-nonfull.md) exclude five-sites. Its [triangle lemma](five-six-nonfull-2-triangle.md) excludes a full site in a unit triangle with two four-sites. The [dual theorem](dual-four-six.md) excludes adjacency of a dual four-site to a full one. Thus condition 1 of the through-double theorem now holds as well.

The [full-hexagon combined theorem](four-six-full-hexagon.md) therefore excludes every four–full edge in the component. Since it contains a full site, the whole component must be full, and every high neighbor of each vertex is in it. This contradicts [the full-six edge theorem](full-six-edges.md).

## Global statement

**If the fixed assumptions hold for every component with an edge and the high graph has any edge, there is an unequal-list edge with neither endpoint full.** Otherwise the component statement leaves only edges with two identical four-label lists. This is now a global hypothesis. The active-degree version of [the equal-four edge theorem](equal-four-edges.md) gives a contradiction.

This last step is global, not a conclusion for every component of four-sites. Neither the existence of a high edge nor the simultaneous preparation of the fixed assumptions is assumed as a theorem here. The argument does not exclude unequal nonfull lists or resolve the plane six-color question.