# One remaining candidate with exactly sixteen unit-equilateral palettes

For an ordinary proper six-coloring of the real plane, or of its real-algebraic coordinate plane, that realizes exactly sixteen unordered palettes on unit equilateral triangles, **at most one relabeling orbit (360 labeled lists)** remains. This is a necessary condition without measurability or regularity assumptions, not a construction.

The [four-candidate result](four-sixteen-palette-candidates.md) left 1,125 labeled lists. Three further exclusions remove 765:

| Mask | Labeled lists removed | Proof and exact replay |
|---:|---:|:---|
| 98303 | 360 | [Two-hub exclusion](98303-full-exclusion.md) · [bridge replay](verify-98303-bridge.js) |
| 245727 | 360 | [Matched-seam exclusion](245727-full-exclusion.md) · [local](verify-245727-local.js), [six supports](verify-245727-no-six.js), [marked five](verify-245727-marked-five.js), [exceptional five](verify-245727-exceptional-five.js), [final](verify-245727-full-exclusion.js) |
| 262140 | 45 | [Double-sign and pentagon exclusion](262140-full-exclusion.md) · [exact replay](verify-262140-full-exclusion.js) |

The mask is the least representative after relabeling, as in the [census](sixteen-palette-frontier.md). The only remaining mask is **229119**. Each script is standalone and can be run with Node.js; the analytic arguments are in the corresponding notes. The general lower bound remains sixteen, and the existence of a proper six-coloring is not decided.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
