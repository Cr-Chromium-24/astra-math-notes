# Reproduction guide: the rank-one square with five non-torsion self angles

Use [the theorem and proof map](rank-one-square-five-nontorsion-exclusion.md) for mathematical hypotheses. These finite checks verify specified identities, explicit positive colorings and a covering elimination; a program failing to find a coloring is not used as a proof. All included JavaScript uses standard Node.js without packages, web access, or an external solver.

Run from a checkout of the repository:

    node verify-five-infinite-square-all.js

The wrapper starts the eleven component checkers independently and fails on any nonzero exit status. To reproduce each step manually:

```
node verify-five-infinite-square-30-panels.js five-infinite-square-mod81-words.json five-infinite-square-mod27-low3-words.json
node verify-teich-chord-rigidity-at-three.js
node verify-five-infinite-square-depth-three.js
node verify-five-infinite-square-critical-cube.js
node verify-five-infinite-square-equal-intermediate.js
node verify-five-infinite-square-distinct-menus.js
node verify-five-infinite-square-local-closure.js
node verify-five-infinite-square-joint-twist-transfer.js five-infinite-square-mod81-words.json five-infinite-square-mod27-low3-words.json
node verify-five-infinite-square-joint-twist-enumeration.js
node verify-five-infinite-square-81-reconstruction.js five-infinite-square-mod81-words.json
node verify-five-infinite-square-generic-fibers-independent.js
```

### Key expected findings
- Positive mod81 certificates: 1,094 filled entries, each in both displacement signs (2,188 independently reconstructed full leaf colorings), 13 intentionally unfilled. Low-3 supplement: 12 filled entries. Fractional multiplier exceptions: 2,26,28,40.
- Mandatory two-ring twist: 12 words for step 3 and 14 each for steps 6 and 12, in both cross signs. One test constructs leaf base colors on nine sites and checks all 27 sites in the lift; a separately implemented transfer verifies equivariant colorability. Both give precisely 80. Files: [explicit enumeration](verify-five-infinite-square-joint-twist-enumeration.js), [independent transfer](verify-five-infinite-square-joint-twist-transfer.js). The original [positive table checker](verify-five-infinite-square-30-panels.js) alone does not test this stronger assertion.
- Teich carry elimination: the mod9,27,81 conditions are checked by exact polynomial arithmetic. For `(2e, 3e)` the six admissible oriented pairs give 18 comparisons, none with a common admissible log square. In the critical `(e/2, 2e)` comparison the two F9 possibilities are `2+i, 2−i`, neither 2.
- Equal intermediates: the three needed eliminant gcds are 1, and the four-point log-square cuts and positive four-site path word are checked. Distinct intermediates: generic numerator degree 306, squarefree degree 299; third-affine numerator degree 41, squarefree degree 35.
- Final elimination: generic blocks 2,5,5,14,273. Two have zero lower reciprocal; the other three have no admissible fourth-point fiber. Both exceptional degenerate orientations give gcd 1. In the two third-affine tests only forbidden `l = 0, ±i` remain. A [separate finite-algebra implementation](verify-five-infinite-square-generic-fibers-independent.js) switches F9 coordinate order, expands the relative-square equations separately and checks all three subcases on each valid block, rather than relying on the author's product gcd.

### Already-public inputs
These pre-existing files are not duplicated. The [five-root radial reduction](radial-rank-eight-seven-full-square-five-roots.md), [rank-one angular reduction](square-full-angular-rank-one.md), and [nine-path selector replay](verify-rank-eight-seven-square-nine-paths-triangle.js) specify the object. The integer-selector front end uses the [orientation-free character argument](three-ring-orientation-free-character.md), [unbounded path theorem for low step at least 2](three-ring-unbounded-3adic-low-ge2.md), [low step 1](three-ring-unbounded-3adic-low1.md), [arbitrary common minimum](three-ring-3adic-arbitrary-minimum-scaling.md), [the staircase proof](square-rank-one-3adic-staircase-exclusion.md) and the [final four-level arrangement](square-rank-one-all-infinite-valuation-final-layout.md). Its earlier separate replays are [the staircase](verify-square-3adic-staircase.js) and [the gain words](verify-unbounded-3adic-low1-gain-words.js). The [nonunit square closure](additive-integer-three-path-all-lengths.md) and [positive 3-adic depth](square-rank-one-unit-ideal-arch-bounds.md) identify the remaining unit-and-depth-zero case. Consult the [proved unit/global corollary](five-infinite-square-unit-global-corollary.md) for the exact scope match.
