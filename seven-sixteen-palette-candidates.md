# Seven remaining candidates with exactly sixteen unit-equilateral palettes

In a proper ordinary six-coloring of the real or real-algebraic plane that realizes exactly sixteen unordered unit-equilateral triangle palettes, the realized lists occupy **at most seven orbits under relabeling (1,695 labeled lists)**. No regularity or measurability is assumed.

The [initial census](sixteen-palette-frontier.md) starts with 21 orbits (4,845 labeled lists). Rooted link and continuum tests and the earlier [261111 exclusion](six-pair-261111-full-exclusion.md) leave 15 (4,245 labeled lists). Each mask is the least allowed bitmask under relabeling, indexing increasing triples lexicographically from bit zero. The next eight exclusions remove 2,550 labeled lists:

| Mask | Labeled lists | Proof |
|---:|---:|:---|
| 122879 | 360 | [Exclusion](122879-full-exclusion.md) |
| 131067 | 180 | [Exclusion](131067-full-exclusion.md); [terminal reduction](131067-terminal-types.md) |
| 229359 | 180 | [Exclusion](229359-full-exclusion.md) |
| 243711 | 360 | [Exclusion](243711-full-exclusion.md) |
| 245695 | 360 | [Exclusion](245695-endgame.md); [local reduction](245695-core-local.md) |
| 245743 | 720 | [Exclusion](245743-full-exclusion.md) |
| 261117 | 360 | [Exclusion](261117-full-exclusion.md) |
| 520157 | 30 | [Exclusion](520157-full-exclusion.md); [turn-field construction](520157-turn-fields.md) |

The proofs use charged-pair and same-hue crescent obstructions, signed successor graphs, and a different winding argument for 520157: its three circle-packing types would pair three diameters with no fixed point. The [census code](verify-sixteen-palette-frontier.js) verifies the initial lists and sizes; the later geometric exclusion notes link their own finite replays as needed.

| Remaining mask | Labeled lists |
|---:|---:|
| 98303 | 360 |
| 229119 | 360 |
| 241663 | 90 |
| 245631 | 120 |
| 245727 | 360 |
| 245758 | 360 |
| 262140 | 45 |

The seven lists are necessary candidates, not examples. The [lower bound of sixteen](at-least-sixteen-triangle-palettes.md) is unchanged until every surviving orbit at sixteen is excluded. No conclusion on six-colorability follows.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
