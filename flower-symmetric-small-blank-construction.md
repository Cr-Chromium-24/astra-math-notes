# Strict six-color partial disk enlargements with small quadratic blank area and local obstruction

29 December 2026 Beijing. Two independent mathematical reviews and exact reproduction scripts accompany each underlying result; working research with GPT-6.2 Astra Ultra, not external peer review.

Fix the previously investigated Gibbs–Parts reference radius R₀. The [one-hole flex](flower-one-prescribed-hole.md) and [linear-size hole construction](flower-one-hole-linear-size.md) already give proper six-colorings on specified subsets of disks of radius R₀+Δ for sufficiently small positive Δ. The following are rigorous **different explicit moving maps**, not the output of numerical gap minimization. Each keeps its stated retained exterior, rigorously recolors part of the missing area, and accounts for all unit edges.

## Exact progress

1. [The sharp one-hole wedge](flower-one-hole-sharp-wedge.md) fills additional regions strictly and identifies the remaining first-order wedge for fixed retained original colors. Optimal leading blank under that restriction: about 131.796735 Δ².
2. [Balanced single outer-cap flex](flower-balanced-outer-caps-sharp.md), then [symmetric five-cap flex](flower-symmetric-five-caps-sharp.md): opposite caps cut and recolored. The respective **sharp local** leading coefficients are about 46.669483 and 9.333897. The latter is sharp for this precise moving map, allowing arbitrary (including nonmeasurable) changes in its ten shrinking cap balls and holding exterior colors fixed. Actual length-one translations force the lower bound.
3. [Symmetric three-end split](flower-symmetric-tripatch-split.md): a stronger rigorous partial-disk construction has leading blank area **(5.464158255…+o(1))Δ²**, more than 95% smaller than the first wedge coefficient. The strict geometric checks include every unchanged old color and added region.
4. For that last moving map, [actual unit four-point chains](flower-symmetric-tripatch-chain-lower.md) enforce a leading **local lower coefficient at least 1.982475006…** when exterior colors outside the fifteen endpoint balls are fixed. The upper coefficient 5.464… is not claimed to be optimal. The [eight-site chain with forced-color leaves](flower-symmetric-tripatch-core-leaf-obstruction.md) shows that even permitting arbitrary repaint inside all twenty marked-core balls cannot remove the entire gap while freezing the exterior; a positive-order quadratic gap remains. These proofs use actual unit edges, not just closed-support contacts, and include arbitrary nonmeasurable local recolorings via outer measure.

These results explain why simply refining the immediate marked-point cuts cannot complete this particular map. A nonlocal change of retained colors or a different map is required. The blank is not zero; no complete larger disk or whole-plane six-coloring has been obtained here.

## Independent mathematical reviews

- First wedge [review](flower-one-hole-sharp-wedge-independent-review.md), [second review](flower-one-hole-sharp-wedge-independent-review-2.md).
- Single [outer cap](flower-balanced-outer-caps-independent-review.md), [five-cap](flower-symmetric-five-caps-independent-review.md), [tripatch upper](flower-symmetric-tripatch-split-independent-review.md), [chain lower](flower-symmetric-tripatch-chain-lower-independent-review.md), [extended core leaves](flower-symmetric-tripatch-core-leaf-independent-review.md), and [independent complete second review of all five](flower-caps-tripatch-complete-second-review.md).

## Reproduction

Original exact checkers: [wedge](verify-flower-one-hole-sharp-wedge.js), [single cap](verify-flower-balanced-outer-caps.js), [symmetric five](verify-flower-symmetric-five-caps.js), [tripatch upper](verify-flower-symmetric-tripatch.js), [unit chain](verify-flower-symmetric-tripatch-chain-lower.js), [core leaves](verify-flower-symmetric-tripatch-core-leaves.js).

Alternate independent exact verification: [wedge outward intervals](verify-flower-one-hole-sharp-wedge-independent.js), [recursive exact radical tower and regenerated geometry, all six](verify-flower-caps-tripatch-independent.js), [second independent outward-interval geometric replay](verify-flower-caps-tripatch-independent-2.js), [second independent exact quartic derivative computation](verify-flower-caps-quartic-independent-2.js). All are standalone Node.js programs. The accompanying proof manuscripts establish the coverage and asymptotic implications of the exact calculations.
