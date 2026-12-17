# A high primary at the same five-site fork

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent; independently checked in a separate review. Hand proof; not peer reviewed.

## Statement

Use a fixed sample of six disjoint open sets of dense union in the plane, each avoiding unit distance. A point's list consists of the closed supports containing it. The order is the list size; high means at least four, low at most three. Assume joint terminality as in [witnessed-triple preparation](witnessed-triple-preparation.md), including [binary-component preparation](binary-component-preparation.md) and the [ordinary moves](nonfull-edge-preparation.md). These traits are available together in a new sample. A prescribed edge or component need not survive preparation.

In the unit graph on high sites take a component with **no four–five edge**. Keep just its unit edges between different five-lists with neither private passage. At each end this means that the letter private to that end does not support an entire open arc through it on the unit circle of the other. Let 𝒟 be any component of this retained graph containing an edge.

A pair in a site's list is active if it occurs as the exact list on an open arc of its unit circle. Take any vertex Y of 𝒟 whose active graph is **exactly** a two-edge path and a separate edge, say pi,pj,de. Call p the hub and i,j the leaves. The two common unit neighbors of the ends of an edge are its primaries.

**Theorem.** There is an edge of this same 𝒟 incident with this same Y having at least one high primary. Such a primary has order five or six.

More precisely, take any incident edge YX of 𝒟. If both primaries are low, the private letter at Y must be the hub. In that case another edge YL of 𝒟 has a leaf private at Y. It shares a low primary with YX, double-private for both edges (containing their respective two private letters), and its other primary is high.

The given private-hub edge itself is not asserted to have a high primary. The theorem does not exclude a fork or assert that a fork must be selected. The [matched noncycle theorem](matched-five-noncycle.md) and [robust pentagon classification](five-cut-hamiltonian.md) give a separate selection among four candidate types, only one of which is this fork. The unequal five-list case and the plane problem remain open.

## Proof map

1. [Part 1: sectors and projections](five-fork-1-projection.md) and [Part 2: central triple arcs](five-fork-2-triples.md) make every generic nonsender an exact active pair. Directions of the hub give a short interval of perpendicular lines: separate-edge slots lie inside it and hub-edge slots outside.
2. If both primaries are low and neither is double-private, use the [primary table](neither-five-1-primaries.md). The two lists are complementary or repeated. [Part 3](five-fork-3-complementary.md) excludes the first case. [Part 4](five-fork-4-repeated.md) obtains a matching at each end of any repeated single-private row, and [Part 5](five-fork-5-three-axes.md) excludes such a row at a fork by requiring three endpoint axes of the interval.
3. With a double-private primary, [Part 7](five-fork-7-separate.md) and [Part 8](five-fork-8-leaf.md) exclude two low primaries when the private letter at Y belongs to the separate edge or is a leaf. Thus only a private hub can remain in a two-low row.
4. [Part 6](five-fork-6-hub.md) then supplies YL as stated, by a displaced-slot argument. Apply Part 8 at YL. Its shared primary is low, so its other primary is high. Since that primary is joined to Y it cannot have order four.

All steps are in the one fixed sample and need no numerical enumeration.
