# A local step-two disagreement in every 8-by-12 Parts tile block

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. On the fixed rational Parts double cover, suppose arbitrary physical tile labels from at most six colors admit a proper exact selector on all strict points. No global periodicity, color action, measurability, or shape regularity is assumed.

Use staggered physical indices \((k,n)\) with center \(kA+nd\), \(d=(B-A)/2\). Call the step-two bond at \((k,n)\) changed if the tile outputs at \((k,n)\) and \((k+2,n)\) differ. **Every rectangle of 8 consecutive columns and 12 consecutive staggered rows contains a changed step-two bond with both of its endpoints in the rectangle.** Uniformly over large translated boxes, the lower limiting fraction of changed step-two bonds is at least \(1/72\).

The result localizes and trims the finite proof of [the horizontal 2A-period obstruction with arbitrary rows](parts-horizontal-two-arbitrary-rows.md), rather than inferring an arbitrary-label statement from a global-period hypothesis.

## 1. Fit the geometric witnesses in eight columns

Suppose no step-two bond changes inside a particular 8-by-12 rectangle. Within each of its rows all four tiles of either parity then have the same output. Read that row as two letters, in the order of the *absolute* even and odd column indices, irrespective of the start column of the block. All geometric arguments below concern only actual parent tiles in this rectangle.

For each of the previously recorded height-four and height-five equality cuts, count the span from the least to greatest horizontal parent index of its path pair, **including** both actual parents of every endpoint and every quadratic bridge along the paths. The new exact replay checks all parent memberships and paths, all their vertical membership in the advertised band, and actual horizontal spans. Every proof spans at most eight columns, and only three span exactly eight.

For a witness spanning at most seven columns, there are two consecutive integer horizontal translations fitting its parents in the eight-column block; choose the parity required for whichever symmetry image of a cut is used. Vertical translation by \(d\) leaves the column index unchanged. The central inversion used for row reversal negates the column index and so does not change span. For an exact-width-eight witness there is only one horizontal placement after choosing orientation, hence its *required tile-equality condition* must be invariant under swapping both parity columns in every row if it is to be used regardless of placement parity. The two width-eight height-four cuts do have that invariance, tested on their generated equivalence relations. Omit the single width-eight height-five cut and its symmetry images, since it does not pass this test. All remaining cut instances can consequently be placed inside our specific eight-column rectangle, with the chosen height-four/five row positions inside its 12 rows. Every pattern that violates one of these usable masks is impossible in the local block, without assigning any outside labels.

## 2. Finite trims and the missing terminal row

For clarity number the rectangle rows \(0,\ldots,11\) by a geometric translate. The exact replay using only the usable width-eight cuts gives:

| Height | Words before edge pruning | Words after one round, already stable |
|---|---:|---:|
| 4 | 203 | 199 |
| 5 (frontier from height-four core) | 55 | 2 |

The 199 height-four core words all use all six names; the two height-five words remain
\[
 U=01\;23\;14\;52\;40,\qquad V=01\;23\;40\;35\;14 .
\]
Here one round deletes a word if it lacks a compatible predecessor or a compatible successor. This check applies in a finite block: a height-four word with both shifted neighboring words present in the block has both required neighbors before trimming. Its core membership is therefore guaranteed for starts \(1,\ldots,7\). The height-five words starting at \(1,\ldots,6\) both have central height-four subwords and thus belong to the tested height-five frontier; none can violate the usable height-five masks. For starts \(2,\ldots,5\) both neighboring height-five words are among them, so these **four** central starts must lie in the height-five core. No periodic extension outside the block is used in this trimming.

These four height-five words alternate \(U,V\) because the overlap graph has exactly two opposite edges. Swapping horizontal parity in every row interchanges the canonical words \(U,V\); if necessary apply a geometric translation by \(A\) to the entire hypothetical labelling and rectangle. It suffices to handle \(U\) at the last core start, row 5. Globally rename its six colors to the names of \(U\). For each of the other three core starts, an overlap with its successor sees all six names, so the canonical patterns determine the preceding actual pair uniquely. Thus the rows with indices \(-3,\ldots,4\) **relative to row 5** agree with the model \(01,23,14,52,40,35\) of period six. This is a finite backward lift, not a claim about further rows.

The terminal witness also needs relative row \(-4\), absolute row 1. The window \(-4,\ldots,-1\) starts in the guaranteed height-four core, and \(-4,\ldots,0\) starts in the pretrimmed height-five allowed frontier. There are just \(6^2\) options for the two letters of row \(-4\): we already saw all six names on the central overlap. The exact replay appends each option to these two windows (using their known remaining rows), canonicalizes, and checks height-four **core** membership and pretrimmed height-five **live** membership respectively. Their intersection is the singleton pair \((1,4)\), exactly the terminal model's row at relative \(-4\). It is important not to assume that the height-five window starting at \(-4\) is a core word; the proof uses only its pretrimmed membership.

The five-point terminal contradiction has all actual parent row indices in \([-4,4]\) and column indices in \([-3,0]\), as checked directly from its two unit links and four quadratic bridges. Place it with the above row 5 as origin, and place its four-column span anywhere in the eight-column block with the parity required by the word. At least two consecutive horizontal placements are available. Every needed row and tile color is now known, so the exact pair of implication paths gives a contradiction inside the block.

## 3. Density and exact replay

Write \(D(k,n)=1\) for a changed horizontal step-two bond at its left endpoint. The theorem gives, at every rectangle start \((k_0,n_0)\),
\[
       \sum_{a=0}^{5}\sum_{b=0}^{11}D(k_0+a,n_0+b)\ge1 .
\]
For an \(N\)-by-\(N\) box sum over all starts of **entire rectangles** within the box. There are \((N-7)(N-11)\) such starts, each contributing at least one, while each actual bond inside the box can contribute to at most \(6\cdot12=72\) summands. Thus the number of changed internal step-two bonds is at least \((N-7)(N-11)/72\), uniformly in translates. Dividing by \(N(N-2)\) proves the claimed limiting lower bound. This sliding count includes the effect of inter-rectangle bonds; a disjoint tiling of boxes alone would not give the stated denominator.

Run from the repository root:

    python3 -B verify_parts_local_step_two.py

Use the [local verifier](verify_parts_local_step_two.py) with the [horizontal verifier](verify_parts_horizontal_two_bands.py), [shared certificate](parts-horizontal-two-bands.cert.json), and [exact arithmetic helper](verify_parts_index_four_periods.py) (the last supplies exact arithmetic and does not load its own certificate on import). It checks the geometry and exact spans of the recorded cuts, the parity-invariance test, both finite single-round trims, the parity exchange of the two core words, the 36 choices for the additional terminal row, and the exact terminal footprint and implications. It reads no discovery sample or solver output.

For comparison, keeping every exact cut without the width-eight test, the full original parent-column range \([-4,4]\) and a parity change fit within ten columns. Fourteen rows then leave six consecutive height-five core starts, allowing placement of the original terminal witness without testing a predecessor row. The 8-by-12 argument above uses actual per-witness bounds and the exact missing-row check to improve that more immediate localization.
