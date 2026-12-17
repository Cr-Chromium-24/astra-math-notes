# Proof status: the two-shared high-triangle step is under repair

Status as of 17 December 2026. This notice records a gap in the current manuscripts, not a counterexample to their claims.

In [Edge types and cyclic high triangles, §2](two-shared-edge-types.md), take the equilateral high triangle with lists (C:ijcd), (X:ijhg), (Y:cdhg). The argument for excluding mixed activations at both (C) and (X) asserts that the unit circle centered at (Y) is covered by (i,j) near (X). Robustness of (hg) at (X) does not give this coverage: an exact (hg) arc approaching (X) is consistent with robustness there. The two-label test does give it if (hg) is robust at the circle center (Y), but it does not cover the case where (Y) has both (cd) and (hg) active. That is precisely the remaining configuration indicated by [Mixed activation, §3](mixed-activation-pinning.md).

The [all-two-overlap exclusion](high-edge-three-shared.md) and [directed entry on a three-shared edge](three-shared-directed-entry.md) use the high-triangle classification downstream and should not be relied on as proved until this step and the dependencies are repaired. In particular the affected common-tip test in [Mixed-bare, §1](two-shared-mixed-bare.md) presumes that such a high triangle does not meet the indexed edge.

The weaker [pair-entry-or-four-overlap theorem](three-shared-pair-entry-map.md) uses full absence of pair entry: it rules out high triangles independently before invoking its local tests. Its stated result, with no requirement that the entry occur on a three-shared edge, is not suspended by this gap. This notice also does not suspend the independent local geometric lemmas that do not use the disputed triangle step. Six-colorability of the full plane remains open.
