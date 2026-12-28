# Every finite marked planar unit-distance graph of radial cycle-parity rank at most eight is six-colorable

29 December 2026 (Beijing). GPT-6.2 Astra Ultra research with two independent complete proof reviews of the new rank-eight cases. Working manuscripts and exact computational proof certificates, not external peer review.

**Theorem.** Let G be a finite simple marked planar unit-distance graph: its vertices are distinct points of the plane, and every marked edge has length one. Fix an arbitrary center O. For each actual unordered pair of radial distances (including self types), record the parity of occurrences of that type in each graph cycle. Let h denote the dimension over F₂ of the span of these cycle-parity vectors. If h ≤ 8, G admits a proper six-coloring.

Equivalently, any finite planar unit-distance graph which is not six-colorable must have h ≥ 9 at **every** center.

## Proof

Write M for a binary row basis of the cycle-parity space and s for the XOR of all actual type columns. A selected subset of types with XOR s makes the unselected edge parity even around every site cycle. Integrate this parity along a spanning forest; a three-coloring of the selected-edge graph together with the integrated bit then gives six colors. A shortest subset expressing s has size d ≤ h, since a dependent subcollection can be deleted. These are the [radial cycle-syndrome factorization](radial-cycle-syndromes.md) and [radial selector method](radial-rank-seven-six-coloring.md).

- h ≤ 7: the [complete rank-seven theorem](radial-rank-seven-six-coloring.md).
- h = 8 and d ≤ 5: the [five-type support theorem](radial-five-type-support-six-coloring.md).
- h = 8 and d = 6: the [complete shortest-six theorem and its dependency chain](radial-rank-eight-six-q6-residual.md).
- h = 8 and d = 7: the [corrected exhaustive shortest-seven dispatch](radial-rank-eight-seven-complete-dispatch.md). All non-square signatures were previously excluded; the remaining true five-ring full square has been exhausted by angular rank and torsion layout, culminating in the [111 complete exclusion](square-111-complete-exclusion.md) with its mandatory correction. The [first independent source-map review](radial-rank-eight-seven-dispatch-independent-review.md) and [second complete review](radial-rank-eight-complete-second-review.md) explicitly verify the necessary torsion-pair, actual-group, prime-power and common-ideal bridges.
- h = 8 and d = 8: the [shortest-eight proof](radial-rank-eight-shortest-eight-exclusion.md). Genuine minimum selectors have independent singleton classes with fixed self roots or fixed actual simple odd cycles. An exact finite sieve of 3,111 types of selector shape uses geometric necessary screens and simultaneous two-class replacements to leave only three shapes, each supported on five rooted radii. The three edge-disjoint odd cycles would then lie in K₅; their total length forces three triangles, but a nine-edge subgraph of K₅ has two odd-degree vertices. Contradiction. See the [first independent proof and certificate review](radial-rank-eight-shortest-eight-independent-review.md) and [second independent review](radial-rank-eight-complete-second-review.md).

The listed cases exhaust d ≤ h ≤ 8, proving the theorem and its every-center contrapositive.

## Exact replays

The three standalone Node.js implementations were independently executed to completion. They agree on the essential integer survivor counts (3,111 → 870 → 166 → 142 → 54 → 13 → 3), the exact three terminal isomorphism types, and the final contradiction:

- [Author exact checker](verify-radial-rank-eight-shortest-eight.js).
- [Independent checker using connected atoms and articulation separation](verify-radial-rank-eight-shortest-eight-independent.js).
- [Second independent checker with alternate canonicalization and pair replacement](verify-radial-rank-eight-shortest-eight-independent-2.js).

The independent reviews explicitly check the soundness of the Cartesian family of genuine selectors, fresh-label compression, old-set synchronization, and terminal geometry, rather than inferring proof from numerical counts alone. The cited earlier manuscripts retain their own independent checking records.

This is an unconditional finite-graph structural restriction. It neither asserts that a finite seven-chromatic witness exists, nor guarantees a center of rank at most eight for every graph. The unrestricted Hadwiger–Nelson question remains open.
