# At least fifteen distinct unit-equilateral palettes in any proper plane six-coloring

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In any ordinary proper coloring of the Euclidean plane using six labels, at least **15 of the 20 possible unordered three-label sets** occur on unit equilateral triangles. The same assertion holds on the plane of real-algebraic coordinates. Properness forbids a monochromatic pair at unit distance; no measurability or regularity of the original coloring is assumed.

A palette records only the three labels, not their order or the triangle's position. A profile is a set of permitted palettes, and a coloring whose realized palettes lie in a profile is allowed to omit some of that profile.

## Proof

1. The [fourteen-palette theorem](at-least-fourteen-triangle-palettes.md) already rules out every profile with fewer than fourteen realized palettes.
2. At exactly fourteen, [the frontier census](fourteen-palette-frontier.md) ([exact replay](verify_fourteen_palette_frontier.js)) combines the necessary rooted and complement-pair conditions with previously excluded profiles. The [switch-contact exclusion](reciprocal-switch-profiles-229101-98285.md), the [98297 carrier veto](98297-reciprocal-carriers.md), and the [241534 veto](241534-full-exclusion.md) leave precisely four candidate profiles up to relabeling: 81887, 90047, 98043 and 241503. These are candidates under necessary tests, not examples.
3. The [one-split argument](one-split-reciprocal-exclusions.md) ([exact replay](verify_one_split_reciprocal_exclusions.js)) excludes the first three. At a forced switch hexad, the exact list constraints on adjacent circle centers are incompatible in the two directions.
4. For [the final profile 241503](241503-full-exclusion.md) ([exact replay](verify_241503_full_exclusion.js)), the remaining local configurations force three unit circles at equilateral centers of side $\sqrt3$ to share one hue whose angular availability flips under rotation by $60^\circ$. The [three-circle theorem](three-circles-one-alternating-hue.md) rules this out.

Thus no profile with exactly fourteen realized palettes remains. The subsidiary notes give the precise transfer, geometric hypotheses and integer replays.

This is a necessary condition on a hypothetical proper six-coloring; it neither constructs one nor excludes all six-colorings. For broader context, see the [Hadwiger–Nelson problem and recent finite-graph bounds](https://charlesponeill.com/maths-releases/hadwiger-nelson/).
