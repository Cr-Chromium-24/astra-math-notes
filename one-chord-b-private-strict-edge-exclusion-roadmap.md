# Excluding the retained active-b one-chord edge with a strict endpoint

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508). The proof ingredients were independently checked; the note is not peer reviewed.*

**Theorem (fixed prepared chart).** In a fixed ordinary/binary/witnessed-triple terminal dense-open six-hue sample, consider a high unit component with no four–five edge. There is no retained unequal-five unit edge \(YX\) satisfying all the following descriptions:
 
- \(Y\) has list \(\{a,b,c,d,h\}\). Its exact active graph is the path \(a-h-b-c\) and isolated \(d\); its exact robust graph is the pentagon \(d-h-c-a-b-d\) with the added chord \(da\).
- \(X\) has list \(\{a,c,d,h,k\}\) and is strict: its exact robust graph is a pentagon, with exact active path on four vertices plus one isolate, and the associated true fan and nontrapped germs.

The coordinate normalization and the names of the labels are inessential, provided all graphs and labels are relabeled together. The private color at \(Y\) in this theorem is \(b\), not the isolated color \(d\).

**Proof.** The [third-list reduction and proof map](one-chord-b-private-third-list-reduction.md) applies to this exact edge. It requires an equilateral primary with the exact five-list \(\{b,c,d,h,k\}\), and reduces the opposite low-primary configurations to eight necessary menus. The [missing-a exclusion](one-chord-b-private-third-five-missing-a-exclusion-v1.md) proves that this very five-list is impossible. Its [finite verifier](one-chord-b-private-third-five-missing-a-exclusion-v1.js) rejects five of the eight menus and forces four actual circle arms in each remaining one. The proof then uses two active-pair deletions to force opposite \(d\) directions in the same component at the primary; the fixed transverse \(bd\) witness forbids that. Thus neither orientation of the required primary works, contradicting its necessity. ∎

The result excludes this local edge type. It does not show that a hypothetical proper six-coloring must contain such an edge, exclude other private-label positions, or establish that seven colors are necessary for the plane.
