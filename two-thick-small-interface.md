# One remaining small-component shape and a finite algebraic interface

AI-assisted working manuscript, independently checked, not peer reviewed.

**Theorem.** Let G be a finite seven-vertex-critical graph drawn on distinct Euclidean plane points, with each marked edge a unit segment. The drawing may have additional unmarked unit pairs. Let H be the subgraph induced by vertices of degree at least seven, and suppose H is five-colorable. Suppose the vertices of degree six induce exactly three components and the pin-pair graphs of two of those components have vertex-cover number greater than 156. A pin pair is a pair of nonadjacent high vertices with a common marked low neighbor in the specified component.

Then the third component must have the word **01010**, whose selected blocks are sequential bridges (0) or triangles (1), joined by the omitted bridges of the full block factor. There are at most **2,880** normalized low coordinate charts before further feasibility tests. In each chart all high neighbors of the small component are confined to finite explicitly constructible menus, with no external coordinate seed. This holds for both marked and unit-induced graphs.

The counts are upper bounds on candidate charts, not counts of realizable examples. Nothing here settles the other high-core or component-count branches, the remaining charts, or plane six-colorability. The earlier four-triangle candidate is retained in the proof chain only as an intermediate chart and is then excluded by exact modular specialization.

## Proof guide and checks

1. [Mixed covers, block restrictions, and the six-vertex path](two-thick-small-blocks.md), including [Python replay](verify_two_thick_p6.py).
2. [Finite catalogue and four exact exclusions](two-thick-finite-catalogue.md), including [JavaScript replay](verify_two_thick_catalogue.js).
3. [Midpoint and near-stop geometry; marked exclusion of two more words](two-thick-marked-path-exclusions.md).
4. [Rigid low charts and finite high interfaces](two-thick-rigid-charts.md), including the corrected two-word proof. The intermediate 011110 cap there is superseded by the next step.
5. [Marked exclusion of the remaining four-triangle word](two-thick-modular-exclusion.md), including [modular replay](verify_two_thick_modular.js). This is a proof for the integer exact geometry: it explains why a hypothetical Euclidean solution would specialize to a nonzero common root modulo 1009.

6. [Marked exclusion of the other remaining word 00110](two-thick-00110-exclusion.md), using only its two pair-slot cases, not a search. This removes the formerly unresolved marked-only shape.

Primary background: [Erdős–Rubin–Taylor, Choosability in Graphs](https://www.renyi.hu/~p_erdos/1980-07.pdf), and [Gyárfás–Lehel on critical graphs](https://arxiv.org/abs/1908.05225). The [three-family small-supplier reduction](three-pin-small-supplier.md) and [critical-interface lemmas](finite-critical-interface.md) provide the starting point.
