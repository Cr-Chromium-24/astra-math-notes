# A reproducible census at exactly fourteen triangle palettes

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Consider a putative ordinary proper six-label coloring of the real or real-algebraic plane having **exactly fourteen** distinct unordered palettes on unit equilateral triangles. The [fourteen-palette theorem](at-least-fourteen-triangle-palettes.md) makes this the first possible size. The [standalone census](verify_fourteen_palette_frontier.js) applies necessary conditions to actual lists. It gives neither a construction nor a fifteen-palette lower bound.

## 1. Counting and orbit reduction

Index the twenty increasing triples of $123456$ lexicographically from bit zero, so $i$ and $19-i$ are complementary. If $k$ complementary blocks have both faces present, then $s=14-2k$ have just one face. The [five-doubles theorem](five-complementary-palette-pairs.md) gives $k\ge5$, and [eight occupied splits](eight-occupied-splits.md) gives $k+s\ge8$. We leave the latter as the last filter in the following count.

| Doubles $k$ | Labeled inputs | Rooted tests | Initial support | Matching fixed point | At least eight occupied |
|---:|---:|---:|---:|---:|---:|
| 5 | 20,160 | 12,060 | 5,040 | 5,040 | 5,040 |
| 6 | 5,040 | 4,680 | 4,680 | 3,240 | 3,240 |
| 7 | 120 | 120 | 120 | 120 | 0 |

The first column of counts is $\binom{10}k\binom{10-k}s2^s$. The next three filters are precisely [the thirteen-palette bound, §1](at-least-thirteen-triangle-palettes.md): rooted link connectivity and triangles including two roots after an omission; 2-vertex-connectivity of the initial continuum upper graph after the star and bipartite-link vetoes; and the same connectivity after iterated both-cross-matching deletions. The verifier checks nonbipartiteness after deletion on four vertices by the presence of a triangle.

Taking the least mask over all 720 permutations gives seventeen canonical candidates among the 8,280 labeled lists. Parentheses indicate orbit sizes:

* Five doubles: 81887 (720), 90047 (720), 90095 (720), 90110 (360), 98043 (720), 98046 (360), 98171 (720), 98174 (720).
* Six doubles: 98283 (360), 98285 (720), 98297 (720), 98300 (360), 122873 (180), 229101 (180), 241503 (180), 241534 (180), 243708 (360).

## 2. Explicit older downset certificates

A permutation word gives the successive images of $1,\dots,6$. In each row the image mask $R$ is a bitwise subset of the excluded list $M$, not merely an intersection with it. Thus the corresponding source mask is impossible.

| Source | Permutation | Image $R$ | Excluded $M$ |
|---:|:---:|---:|:---|
| 90095 | 123546 | 106463 | [122847](five-pair-122847-full-exclusion.md) |
| 90110 | 126345 | 187383 | [261111](six-pair-261111-full-exclusion.md) |
| 98046 | 234156 | 260343 | [261111](six-pair-261111-full-exclusion.md) |
| 98171 | 132465 | 220863 | [229055](five-pair-229055-full-exclusion.md) |
| 98174 | 216345 | 195447 | [261111](six-pair-261111-full-exclusion.md) |
| 98283 | 213465 | 195063 | [261111](six-pair-261111-full-exclusion.md) |
| 98300 | 563412 | 261108 | [261111](six-pair-261111-full-exclusion.md) |
| 122873 | 123456 | 122873 | [122873](two-incomplete-wheel-exclusions.md) |
| 243708 | 123456 | 243708 | [243708](two-incomplete-wheel-exclusions.md) |

For an exact scope check, the verifier also compares all seventeen masks under all permutations with the thirteen prior excluded masks pinned in [the dense-opening catalogue, §3](universal-profile-preserving-dense-open.md), the five distinct targets in the table, [241647](five-pair-241647-full-exclusion.md), [131064](131064-full-rail-profile-exclusion.md) and [245724](245724-full-exclusion.md). Exactly the same nine orbits fall in those downsets. The eight masks not removed by these tests are $81887,90047,98043,98285,98297,229101,241503,241534$, comprising 4,140 labeled candidates. The statement concerns the named exclusions, not completeness of all possible geometric arguments.

## 3. Further deductions, with dependencies separated

Using the [joint exclusion of 229101 and 98285](reciprocal-switch-profiles-229101-98285.md) leaves six masks and 3,240 labeled lists:
$
                 81887,\quad90047,\quad98043,\quad98297,\quad241503,\quad241534 .
$

* Applying [the 98297 exclusion](98297-reciprocal-carriers.md) to this six-mask list removes 720 labeled candidates.
* Independently, applying [the 241534 exclusion](241534-full-exclusion.md) to the same six-mask list removes 180.

With both additional results the remaining candidates are
$
                    81887,\quad90047,\quad98043,\quad241503 ,
$
with respective multiplicities 720, 720, 720 and 180, totaling **2,340 labeled lists**. The verifier separates each step; it verifies the combinatorial deductions, not the geometric premises of the linked proofs.
