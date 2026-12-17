# Two outcomes in a passage-free component of unequal five-lists

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Theorem

Use the exact setting of [the three alternatives](matched-five-alternatives.md). In particular fix one dense-open six-hue sample avoiding unit distance in each hue, terminal for [ordinary preparation, §§2–4](nonfull-edge-preparation.md) and with the closed components of both labels nontrivial at every order-two point. These conditions are jointly available by [binary-component preparation](binary-component-preparation.md), without preserving a prescribed configuration.

The list of a point comprises the closed supports containing it; order is list size. Work in a connected component of the unit graph on points of order at least four having **no four–five edge**. Retain edges of different five-lists with neither private passage: the letter exclusive to either endpoint does not support a whole open arc through that endpoint on the unit circle about the other. Take **any** component 𝒟 of the retained graph containing an edge.

At a five-site join two labels of its list in the active graph if an open arc on its unit circle has precisely those two labels. Call it matched if there are two disjoint active edges, and cyclic if its active graph is a five-cycle.

**In the same 𝒟 at least one of the following holds:**

1. Some matched site is not cyclic.
2. Some edge has two cyclic endpoints and a common unit neighbor of order at most three carrying both private labels.

If the original component has an edge of different five-lists, [passage-free existence](unequal-five-passage-free.md) gives such a 𝒟. The theorem does not exclude either outcome, other types of high edges, or a triangle of three different five-lists when one of the two outcomes holds.

## Proof

Assume both outcomes fail. The [earlier theorem and proof map](matched-five-alternatives.md), including the [mandatory low-switch clarification](matched-five-7a-switch.md), give a triangle of three pairwise different five-lists with a cyclic vertex in 𝒟.

1. [Part 15](matched-five-15-triangle.md) selects a triangle with a low exterior primary and shows the primary opposite it about its owner is low. [Part 16](matched-five-16-owner.md) excludes the same owner twice. Hence all three exterior primaries are low, with cyclic ownership.
2. [Part 17](matched-five-17-cycle.md) compares the three normalizations, forcing one row and its two rotations. [Part 18](matched-five-18-threshold.md) pins each center's middle threshold using its contact directions and two barred robust triples.
3. [Part 19](matched-five-19-lock.md) forces three columns to keep their initial pairs up to the smallest threshold. The change at this threshold contradicts the low-switch test, including simultaneous thresholds.

All selections and comparisons stay in the fixed sample. No numerical enumeration is used.
