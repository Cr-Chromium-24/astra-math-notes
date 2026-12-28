# Three infinite cores and two torsion outsiders force equal free speeds

**Theorem (27 December 2026).** Consider the specific five-ring full-square residual with radial parameters h=8,d=7 and rational rank one for its angular group. Suppose that precisely the three core full self rotations have infinite order and the two nonadjacent outsider full selves are torsion. Write the three core angular steps as integer powers of a generator of the free quotient, up to roots of unity. If their absolute exponents are not all equal, one of the square's genuine paths has a proper three-color selector. Consequently a failed configuration in this arrangement must have primitive sorted relative speeds **(1,1,1)**. The three actual rotations (and radii) are not being set equal: the core angular torsion factors and signs can differ, and the equal-speed case itself is open.

**Scope and mechanism.** An ordered pair of different cores D,Y is completed by one of the two outsiders T into a genuine rooted path, with D the middle and Y a leaf. The two outsiders give opposite directed cycles; there is no need for an edge between them. Set L=|m_Y|/gcd(|m_D|,|m_Y|). A coloring of the D–T part that gains a common nonzero hue under the actual Y shift extends over the unused leaf, independently of its own crossed offsets. Other parts of the proof use the established orientation-free path selector. The whole physical premises and the field exclusions used to remove small prime-power T orders are essential; the result is not an unqualified statement about arbitrary abstract rotations.

**Proof itinerary.** The existing [even](four-infinite-even-torsion-high-leaf.md) and [odd](four-infinite-odd-torsion-high-leaf.md) higher-leaf lemmas imply equal 3-adic valuations for the three speeds and supply true signed cylinders. They are used here as lemmas on a single genuine path; the global hypothesis of four infinite rings from their earlier application is not assumed. The chord and common-depth premises are those of the [nonunit reduction](square-nonunit-three-infinite-core.md), [shallow two](square-rank-one-shallow2-all-positive.md), [deep positive](rank-one-all-prime-deep-positive-exclusion.md), and the complete positive unit-depth exclusions at [five](square-rank-one-p5-all-positive-unit-depth.md) and [seven](square-rank-one-p7-all-positive-unit-depth.md). Also see [orientation-free paths](three-ring-orientation-free-character.md), [the mixed 3-primary reduction](mixed-torsion-three-primary-selector.md), and the purely cyclic Part I of [the two-phase classification](mixed-adjacent-two-phase-and-order-thirteen.md).

1. [Long indices](equal-core-speed-long-index.md): translated cyclic intervals force the doubled cross to slope 0 or ±1 for L≥9; signed rectangles exclude all these indices. The intermediate 136 arithmetic triples become 60 after the common 3-valuation condition.
2. [Indices 5, 7 and 8](equal-core-speed-indices-five-seven-eight.md): both signs of the actual Y gain and the closed/open arc endpoints leave six relative-speed patterns.
3. [Index 4](equal-core-speed-index-four.md): new short wrapped cylinders handle the unit slopes; at affine slope 2 a rigid true subgroup reduces the problem to two short cyclic words with a common ending. Only 111, 112 and 122 are left at this stage.
4. [Index 2, even free cross](equal-core-speed-index-two-even-cross.md): reduction to signed doubling or an order-13 exception, with a second-order parity-defect construction for genuine two-layer wraps.
5. [Index 2, odd free cross](equal-core-speed-index-two-odd-cross.md): a finite-character reduction, explicit twice-periodic words, and a mechanical coloring for the final primitive two-layer wrap exclude the other cross classes. Both 112 and 122 have a true low-to-high path of index two.

At no point is finiteness of the six earlier speed patterns being confused with finiteness of physical configurations. This restricts a particular finite radial model; it neither produces a six-coloring of the plane nor shows that seven colors are necessary.

**Reproduction (Node.js; no packages).** Run each line in the directory containing the supplied files. Counts check data consistency; the all-order arguments are in the proofs.
```
node verify-equal-core-speed-long-index.js
node verify-equal-core-speed-five-seven-eight.js
node verify-equal-core-speed-index-four.js equal-core-speed-index-four-cylinders.json
node verify-equal-core-speed-index-two-even-cross.js
node verify-equal-core-speed-index-two-odd-cross.js
node verify-equal-core-speed-independent-four.js equal-core-speed-index-four-cylinders.json
node verify-equal-core-speed-independent-characters.js
node verify-equal-core-speed-independent-odd-cross.js
```
Two independent full-chain reviews checked the actual quotient group, both signed seams, index branching, primitive or unrestricted twists where applicable, and lifting positive records to genuine paths. The primary index-four checker validates 113 generic four-layer cylinders and 52 order-13 cylinders, 666 seam agreements and 99,696 edge checks including pumped examples. At index two the finite character counts are 64 and 28 in the first classes; a further 83,928 exact tests leave 27 generic patterns there and a single additional order-13 row. The independent odd-cross implementation directly checks over eight million constraints in its finite regression and reconstruction; none of these finite trials replaces the all-length concatenation or the proof for every mechanical word.
