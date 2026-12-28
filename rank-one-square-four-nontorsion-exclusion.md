# Exactly four infinite self rotations cannot occur in the rank-one full square

**Theorem (27 December 2026).** Consider the exact h=8, d=7 five-ring full-square residual with rational rank one for its angular group. If exactly four of the five full self rotations are of infinite order, one of its genuine selectors is properly colorable. Thus this entire case is excluded, whether the torsion ring is a core or one of the two outsiders. The proof treats both odd and even torsion order, including unbounded orders, and places no algebraic-unit condition on the free generator.

The grid, character, and finite-word arguments are specific to this angular selector. They do not classify the three-infinite case with two torsion outsiders, unrestricted angular rank or all radial supports, and they do not settle six-colorability of the plane.

## Why the argument works

Retain a torsion ring T and an infinite ring D, with another infinite ring Y as an actual leaf. If the free coordinate of Y is divisible by a higher power of three than that of D, there is always a proper three-coloring of this path, regardless of its cross rotations. To prove this, first try characters of the actual angular group. The cases missed by the characters have only a few possible doubled cross displacements. Concrete finite strips then color the missed cases; the positive hue gain on translating by Y is shared by both retained rings, so one can attach the prescribed leaf without changing its middle.

* [Even torsion order](four-infinite-even-torsion-high-leaf.md). The torsion subgroup projects to a 2- or 4-site cycle. Eighteen three-layer blocks suffice for every cyclic seam and required total hue gain.
* [Odd torsion order](four-infinite-odd-torsion-high-leaf.md). Part I of the [two-phase classification](mixed-adjacent-two-phase-and-order-thirteen.md) reduces nonzero free slopes to five universal types and a single order-13 exception. A triple of strips has a common initial row and allows both neutral gains and the required twisted ending. Period-six extensions on two separate arcs prove the claim for arbitrary odd circumferences, not just small tests. Zero free slope is handled by a shorter independent construction.

With T at a core, the three genuine paths on which T is middle force the four infinite free coordinates to have the same 3-adic valuation. With T at an outsider, the three core-pair paths form a directed cycle, again forcing equality for the cores. The [orientation-independent three-ring criterion](three-ring-orientation-free-character.md) on a genuine path finishes each placement. No all-core path or outsider–outsider edge is inserted. Earlier four-root local algebra and the separate [five-infinite case](rank-one-square-five-nontorsion-exclusion.md) are not assumptions of this result.

## Reproducible checks

Use Node.js 18 or newer in this directory, with the two attached JSON data files. All programs run locally without packages, solvers or network access.

```sh
node verify-mixed-adjacent-phases-thirteen.js
node verify-four-infinite-even-blocks.js
node verify-four-infinite-even-full-cylinder-replay.js
node verify-four-infinite-even-transfer-reconstruction.js
node verify-four-infinite-odd-blocks.js
node verify-four-infinite-odd-full-cylinder-replay.js four-infinite-odd-cylinders-1.json four-infinite-odd-cylinders-2.json
node verify-four-infinite-odd-lifted-coordinate-replay.js four-infinite-odd-cylinders-1.json four-infinite-odd-cylinders-2.json
```

The even-order certificate contains 18 rectangles (576 defining inequalities). One independent implementation tested 696 twists and checked 425,088 edge inequalities in extended cylinders; another reconstructed the transitions without using the tabulated words. The odd-order data contain 565 generic seed triples plus 13 for the exceptional torsion order, giving 1,734 individual cylinders. The original verifier checks 384,984 seed inequalities and 10,878 predecessor-window equalities, then makes 1,470 direct expansions (621,000 further inequalities). A separate table covers all 96 zero-slope seed rectangles (11,544 inequalities). An independent verifier additionally checks 8,064 actually concatenated 3-/6-/9-layer tests and 6,067,776 edge constraints, plus 368 zero-slope expansion tests. A second independent verifier constructs the actual wrapped lifted coordinates and checks the end layers, both signs of the physical crosses, and the two independent circumferential expansions. Both internal reviews read the unbounded proof as well as testing the certificates. These are working research notes, not an externally peer-reviewed publication.
