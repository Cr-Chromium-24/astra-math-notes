# Three infinite self rotations, with an adjacent torsion pair: proof and exact replay

This bundle covers the [specified rank-one full square](rank-one-square-three-infinite-adjacent-torsion-exclusion.md). For the other exactly-three layout, the unconnected pair of outsiders, there is no mutual torsion-ring cross to analyze; the proof cannot be applied to it. We include no new claims about the other four- or five-infinite cases.

## Proof dependencies

* [Square selector and nonunit cases](additive-integer-three-path-all-lengths.md), [orientation-independent three-ring character](three-ring-orientation-free-character.md), and [nontrivial relative angular degree 2 or 4 when the adjacent torsion pair has nontorsion cross](square-odd-prime-rotation-exclusion.md).
* [Common self-depth at a local-unit place](square-rank-one-unit-ideal-arch-bounds.md), [all positive depths at 2](square-rank-one-shallow2-all-positive.md) with its [deep companion](square-rank-one-deep2-unit-place.md), and the corresponding [5](square-rank-one-p5-all-positive-unit-depth.md) and [7](square-rank-one-p7-all-positive-unit-depth.md) results.
* Only two specific previously released Teichmüller/carry arguments are used for a torsion mutual cross: [the unramified chord at 3](teich-chord-rigidity-at-three.md) and the [cubic carry comparison](five-infinite-square-critical-cube.md). Their relevant local formulas apply as stated in [the direct torsion-cross proof](mixed-three-infinite-mutual-torsion-cross.md); no application of the full five-infinite theorem to a mixed layout is made.
* The finite geometry menu uses [the square radius bound](full-square-radius-bound-L3.md), [the 13-bin census and its five original complete exclusions](low-bin-complete-census-13.md) and three additional complete exclusions: [(1,2,4)](plane6-i124-complete-radius-bin.md), [(1,3,4)](plane6-i134-proof.md), [(2,3,4)](plane6-i234-complete-radius-bin.md). No open frontier is an input.
* New details: [3-primary torsion selector](mixed-torsion-three-primary-selector.md), [all primitive multipliers and the cube prohibition](mixed-adjacent-common-band-and-cubic.md), [closed middle-thirds classification and order 13](mixed-adjacent-two-phase-and-order-thirteen.md), [the finite physical-conjugation menu](mixed-doubled-torsion-geometry-menu.md) and [the uniform two-block construction](mixed-doubled-torsion-two-blocks.md). The last integral trace, two eligible leaves, and 55-order descent are proved in the main article.

## Replay

Use Node.js 18 or newer in this directory. No network requests, optional packages, solvers, or input data beyond the indicated files are needed.

```sh
node verify-teich-chord-rigidity-at-three.js
node verify-mixed-three-infinite-mutual-torsion-cross.js
node verify-mixed-adjacent-cubic-carry.js
node verify-mixed-adjacent-phases-thirteen.js
node verify-mixed-doubled-torsion-geometry-menu.js
node verify-mixed-doubled-torsion-two-blocks.js
node verify-mixed-adjacent-torsion-finite-words.js
node verify-mixed-adjacent-torsion-root-traces.js
node verify-mixed-adjacent-torsion-direct.js verify-mixed-adjacent-torsion-finite-words.js verify-mixed-adjacent-torsion-root-traces.js
node verify-mixed-adjacent-torsion-gcd.js verify-mixed-adjacent-torsion-finite-words.js verify-mixed-adjacent-torsion-root-traces.js
```

The primary positive table has 332 word pairs on 44 quotient sizes, and checks 66,512 individual conditions and 16,217 nonzero offsets on a 70-order superset. The geometry restricts to 108 orders prime to 3 and then to 55 after the proven prime-power exclusions. Both independent implementations checked every displacement on the actual 55 full circumferences, with both hue gains: 21,422 cases and 25,410,304 individual constraints per replay. Both also separately rebuilt the nine Boolean fourth-power/squared-power identities and 297 seam tests on all 243 states. One independently reconstructed the primitive fraction count by divisor subtraction and evaluated the explicit trace polynomials by their binomial expansion (all 238,892 field elements, on the 70-order superset). The other tested the 55 orders using 110 polynomial gcds with X^q−X, testing both signs of the trace. In all cases the largest field certificate prime is 30,097.

Two independent internal mathematical reviews checked the entire chain, including the local cubic (all primitive character multipliers), genuine conjugation/half-turn transport, finite order-13 exceptions, signed wrap of the two-block gluing, the relation in the actual group not merely its rational span, and descent of the integral totally real trace to the cyclotomic field. These are reproducible checks, not external peer review.
