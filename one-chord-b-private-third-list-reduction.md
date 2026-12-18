# The active-b one-chord chart forces a specific five/three pair


*AI-assisted research note for the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed. The result is scoped to the prepared local chart below.*

In one fixed ordinary/binary/witnessed-triple terminal six-hue sample, work in a high unit component with no four–five edge. Let \(YX\) be a retained unequal-five unit edge. At \(Y\) the list is \(a,b,c,d,h\), the exact active graph is the path \(a-h-b-c\) and isolate \(d\), and the exact robust graph is the pentagon \(d-h-c-a-b-d\) plus \(da\). At \(X\) replace \(b\) by \(k\), and assume strictness (the exact robust pentagon and exact active path-plus-isolate with its true fan).

**Necessary outcome.** Of the two common equilateral primaries, precisely one is high; it is nonstrict with exact list \(b,c,d,h,k\), omitting \(a\). The other is an exact triple with list \(ahk\), \(hbk\), or \(bck\). A finite necessary replay, before further low-primary geometry, leaves eight symbolic menus: two, three and three, respectively. This is not a claim that any of those menus is realized.

## Deductions and reproducibility

1. The [high-primary dependency map](one-chord-b-private-dependency-roadmap-v1.md) forces a nonstrict five-site or a full six-site. Neither high primary can be [full](one-chord-b-private-full-primary-exclusion-v1.md) or have [the list of X](one-chord-b-private-repeated-x-five-exclusion-v1.md) or [the list of Y](one-chord-b-private-repeated-y-five-exclusion-v1.md). The labels omitted by those two original endpoint lists are \(b,k\); thus any remaining high primary omits one of \(a,c,d,h\).
2. The third-list cases omitting [\(d\)](one-chord-b-private-third-five-missing-d-exclusion-v1.md) ([replay](one-chord-b-private-third-five-missing-d-exclusion-v1.js)), [\(c\)](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.md) ([replay](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.js)), or [\(h\)](one-chord-b-private-third-five-missing-h-exclusion-v1.md) ([replay](one-chord-b-private-third-five-missing-h-exclusion-v1.js)) are impossible in this exact chart. These are separate exclusions of a five-list, not assumptions on the active graph of the primary.
3. The [same coupled-row result for the missing-\(a\) case](one-chord-b-private-third-five-missing-c-and-a-low-v-v1.md) precludes every high opposite primary and the original retained low-primary table restricts its three labels as stated. The [residual ledger](one-chord-b-private-missing-a-low-opposite-residual-v1.md) identifies the eight symbolic menus and records an additional actual \(a\)-arm for the six double-private menus. The two single-private menus do not inherit that second-arm conclusion.

The JavaScript files use only the Node.js standard runtime and can be run with `node <file>.js`. The finite steps check necessary conditions only; the local geometric inputs and strict-sign contradictions are in the proof notes. No arbitrary six-colouring is shown to contain this edge, and the edge itself is still not ruled out.
