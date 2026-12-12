# Four candidates for a fifteen-palette plane six-colouring

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

A **unit-triangle palette** is the unordered triple of labels on a unit equilateral triangle. A proper colouring with six labels has twenty possible palettes. The [fifteen-palette lower bound](at-least-fifteen-triangle-palettes.md) requires at least fifteen to occur.

**Result.** If an ordinary proper six-colouring of the real Euclidean plane, or of its real-algebraic counterpart, realizes exactly fifteen palettes, its list belongs to one of the following four orbits under relabeling. The mask indexes the twenty triples of labels $1$ through $6$ in lexicographic order starting at bit zero.

| Allowed-list mask | Distinct labeled lists |
|---:|---:|
| 81919 | 180 |
| 98047 | 360 |
| 241535 | 360 |
| 245630 | 120 |
| **Total** | **1,020** |

The [exact-fifteen census](fifteen-palette-frontier.md), with its [replay](verify_fifteen_palette_frontier.js), starts from all $\binom{20}{15}=15{,}504$ labeled lists in 43 orbits. After filtering by the known necessary conditions and the [five clique-list exclusions](five-fifteen-clique-exclusions.md), the pinned census retains six orbits. Two independently verified results remove the other two: [245725 by componentwise parity](245725-full-exclusion.md) and [98299 by two grouped guard changes](98299-grouped-guard-exclusion.md). Both proofs are allowed-list exclusions; the transfer only needs to preserve palette avoidance, not exact realization of the original list.

None of these four lists is known to be realizable. This result does not exclude six-colourings using sixteen or more palettes and does not decide whether the chromatic number is six or seven. For the known lower bound of six and the transfer background, see [The Euclidean plane is not five-colorable](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026).
