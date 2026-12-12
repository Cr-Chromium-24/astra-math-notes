# A reproducible census at exactly fifteen triangle palettes

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Scope.** Suppose an ordinary proper six-label coloring of the real or real-algebraic plane uses exactly fifteen distinct unordered palettes on unit equilateral triangles. With just the exclusions listed below, the possible lists reduce to six orbits under color permutation, or 1,740 labeled lists. This is a census relative to specified tests, not an assertion that those lists occur or that no further exclusions are known. In particular, this census **retains 245725 at every stage**. It neither establishes sixteen palettes nor settles six versus seven.

## 1. Inputs and initial filters

Index increasing triples of $123456$ from bit zero in lexicographic order, so $i$ and $19-i$ are complementary. With $k$ doubly occupied complementary blocks, there are $s=15-2k$ singly occupied blocks. Thus $5\le k\le7$, and at least eight blocks are occupied automatically. The [standalone verifier](verify_fifteen_palette_frontier.js) generates all $\binom{10}{k}\binom{10-k}{s}2^s$ lists at each $k$. Each entry below is **orbits / labeled lists**, using the least mask over all 720 relabelings.

| Doubles $k$ | Input | Root tests | Initial support | Matching fixed point |
|---:|---:|---:|---:|---:|
| 5 | 24 / 8,064 | 16 / 6,120 | 10 / 3,780 | 10 / 3,780 |
| 6 | 16 / 6,720 | 13 / 6,420 | 12 / 6,240 | 12 / 6,240 |
| 7 | 3 / 720 | 3 / 720 | 3 / 720 | 3 / 720 |
| Total | 43 / 15,504 | 32 / 13,260 | 25 / 10,740 | 25 / 10,740 |

The three filters are the same as [the fourteen-palette census, §1](fourteen-palette-frontier.md), using [the thirteen-palette bound, §1](at-least-thirteen-triangle-palettes.md). Require connected rooted links with triangles and, for each omitted hue, at least two other roots retaining link triangles after the omission. Require 2-vertex-connectivity of the continuum upper graph after the common-star and one-sided bipartite vetoes, and again after iterated deletion when a two-edge matching link lacks required cross edges. The last test deletes nothing further here.

The resulting masks, with orbit sizes in parentheses:

* Five doubles: 81919 (180), 90111 (360), 98047 (360), 98175 (720), 122847 (360), 229055 (360), 229087 (360), 243695 (360), 245691 (360), 245739 (360).
* Six doubles: 98287 (360), 98299 (360), 98301 (720), 122875 (720), 122878 (360), 229103 (720), 229118 (360), 241535 (360), 243709 (720), 245630 (120), 245693 (720), 245742 (720).
* Seven doubles: 131065 (180), 229357 (180), 245725 (360).

## 2. Eight older containments

Use exactly the 21 prior downsets pinned in [the fourteen-palette census, §2](fourteen-palette-frontier.md) and its verifier. The permutation word lists the successive images of labels 1 through 6. The image mask is bitwise contained in the target.

| Source | Permutation | Image | Excluded target |
|---:|:---:|---:|:---|
| 122847 | 123456 | 122847 | [122847](five-pair-122847-full-exclusion.md) |
| 122878 | 126345 | 195575 | [261111](six-pair-261111-full-exclusion.md) |
| 229055 | 123456 | 229055 | [229055](five-pair-229055-full-exclusion.md) |
| 229118 | 234156 | 260599 | [261111](six-pair-261111-full-exclusion.md) |
| 243695 | 123456 | 243695 | [243695](five-pair-243695-local-opening.md) |
| 245691 | 123456 | 245691 | [245691](five-pair-245691-full-exclusion.md) |
| 245739 | 123456 | 245739 | [245739](five-pair-245739-supporting-disks.md) |
| 245742 | 536412 | 261109 | [261111](six-pair-261111-full-exclusion.md) |

All other masks survive comparison under all relabelings with those 21 targets. This leaves **17 orbits / 7,500 lists**.

## 3. Further exclusions and reproducible stopping point

First use the [three exclusions 122875, 229103, 243709](three-fifteen-face-exclusions.md), plus [245693](245693-full-exclusion.md), [131065](131065-full-exclusion.md) and [229357](229357-full-exclusion.md). The result is **11 orbits / 4,260 lists**:
$
81919,\ 90111,\ 98047,\ 98175,\ 98287,\ 98299,\ 98301,\ 229087,\ 241535,\ 245630,\ 245725.
$

Next apply the [five exclusions with clique lists](five-fifteen-clique-exclusions.md), namely 90111, 98175, 229087, 98287 and 98301. This gives the following **6 orbits / 1,740 lists**.

| Doubles | Remaining representatives and multiplicities | Labeled total |
|---:|:---|---:|
| 5 | 81919 (180), 98047 (360) | 540 |
| 6 | 98299 (360), 241535 (360), 245630 (120) | 840 |
| 7 | 245725 (360) | 360 |

The verifier checks the combinatorial reductions and counts; the cited geometric exclusions are separate inputs. Each additional exclusion of one of these six representatives would remove its full listed multiplicity.
