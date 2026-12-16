# Isolated switch rows and the opposition requirement

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 6 §1](neither-five-6-three-axes.md), [alternation](neither-five-8-alternation.md) and [the common switch phases](neither-five-9-common-phases.md). Thus in the chosen component there is a different five–five edge but no four–five edge and no matched endpoint of any different five–five edge. Write Σ(Y) for the switch set of either endpoint Y, at absolute angular phase. At every such phase all six sites on the ring have order at least five, and all retain the missing label of Y.

## 1. Isolation at every five-spoke

Suppose s∈Σ(Y) and X=Y+e_s has order five. Then s is isolated in Σ(Y).

Otherwise take distinct sₙ→s in that set and write vₙ=e_s−e_(sₙ). Choose ρ>0 so the lists near Y and X, to distance 2ρ, are contained in their respective five-lists. Starting at Y, alternate steps e_s and −e_(sₙ). Inductively the resulting sites Y+jvₙ, X+jvₙ have the original lists of Y,X respectively for all nonnegative integers j with j|vₙ|≤ρ. Indeed each step is a switch direction of the current five-site, so the new site has order at least five and hence its required exact list. The step is therefore another different five–five edge and the switch set at its end is still Σ(Y) by Part 9. The two original five-lists are different because X carries the label missing from Y.

Take a convergent subsequence of the unit directions of vₙ. The closed high locus then contains the segment of length ρ from Y in the limiting direction: each point is approached by rounding the number of steps down to a multiple of |vₙ|. This contradicts [total disconnection](high-link-cuts.md).

Thus at this phase each of the five-centers Y and the five-sites on its ring has two whole generic sides with opposite sending parities, since the phase belongs to their common switch set. This does not presume that all accumulation phases have five-sites on their rings.

## 2. Opposition

Take one such phase as zero, Y=0 with missing label k, Wⱼ=e_(60j), uⱼ=e_(60j+t), indices modulo six. For sufficiently small t on either side of zero write yⱼ for the list at uⱼ. Classify each Wᵢ as

* **O** if of order five and its row sends on the parity opposite to Y's, at the same absolute angular offsets;
* **R** otherwise, that is, full or an agreeing five-site.

The classification is the same on both sides because all involved five-rows flip. In a column j in which yⱼ nonsends, a translated slot Wᵢ+uⱼ at R must have at least two labels. At O it has that center's missing label. These positions are all transverse at sufficiently small nonzero offsets. Consequently every nonsending yⱼ omits all the letters missing from O sites. In particular there are at most three distinct such letters.

Normalize to **even** sending positions for Y on positive offsets. Partition the cyclic row into three successive blocks

                    (0,1),   (2,3),   (4,5).

**At least two blocks contain O sites.** Otherwise by a rotation through a multiple of 120° the four positions W₄,W₅,W₀,W₁ are R. By the y₀ sending side, W₀ has a true k ray of bearing 90°. On positive offsets the column

                    u₁,   W₄+u₁,   W₅+u₁

uses three pairwise disjoint lists of size at least two. The first misses k by parity and the second near Y, so the third has k, giving a true k ray at W₀ of bearing 150°. On negative offsets y₄ nonsends. In the column

                    u₄,   W₁+u₄,   W₀+u₄

the same reasoning forces k at W₀+u₄. But at radii just below 240° the two true k directions 90°,150° at W₀ have opposite strict projections. This is impossible.

In particular every five-center in the comparison has at least two opposite-parity five-neighbors on this ring. The block order matters: this comparison alone does not forbid four successive R starting at an odd position.

## 3. Repeated omissions among O sites

Two O sites with the same omitted letter must be antipodal. They cannot be adjacent by [Part 5](neither-five-5-repeated.md); if separated by 120° then both send that letter toward Y on the same angular side, contrary to the two-ray comparison [in Part 9 §2](neither-five-9-common-phases.md). In particular, if there is just one letter omitted among O sites, there are exactly two O sites and they are opposite.

No geometric realizability of any of these patterns is asserted.