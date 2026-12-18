# No retained edge from the specified one-chord five-site to a strict five-site

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

**Theorem.** Fix one ordinary/binary/witnessed-triple terminal dense-open proper six-color sample, and one high unit component without a four–five edge. No retained unequal-five unit edge \(YX\) in this component has all the following properties:

1. \(Y\) has five-list \(\{a,b,c,d,h\}\) and exact active graph \(a-h-b-c\) plus isolate \(d\).
2. Its exact robust graph is the pentagon \(d-h-c-a-b-d\) plus the one chord \(da\).
3. \(X\) is independently strict: exact robust pentagon and exact active path on four vertices plus an isolate, with the established true nontrapped fan.

**Proof and scope.** An unequal pair of five-subsets of the six colors replaces a single label of \(Y\) by its missing hue \(k\).

- The [active-private exclusion](one-chord-active-private-strict-edge-exclusion.md) handles all four active labels, by separate exact-case proofs for [a](one-chord-a-private-strict-edge-exclusion-roadmap.md), [h](one-chord-h-private-strict-edge-exclusion-roadmap.md), [b](one-chord-b-private-strict-edge-exclusion-roadmap.md) and [c](one-chord-c-private-strict-edge-exclusion-roadmap.md).
- If the replaced label is \(d\), the [two-low exclusion](one-chord-d-private-strict-at-least-one-high-primary-v1.md) forces at least one actual common equilateral primary of order five or six. The [high-primary exclusion](one-chord-d-private-high-primary-exclusion-v1.md) forbids such a primary in this same chart and fixes no return direction. Its [finite verifier](one-chord-d-private-high-primary-exclusion-v1.js) leaves 50 necessary symbolic menus, every one of which puts \(d\) on **both** short branches of the actual unit circle about \(X\) through \(Y\). Since this statement holds for all sufficiently close generic offsets in either phase, closedness gives passage of the private label \(d\), contradicting retention.

These cases exhaust the possible private labels. ∎

The conclusion also holds after consistent relabeling, for example after reversing the active path and interchanging the named chords \(da\) and \(dc\). It makes no claim for a graph with both chords, a different active graph, an equal-list edge, a nonstrict opposite endpoint, or an edge not known to be retained. The proof does not assert that such an edge must occur in every hypothetical plane six-coloring and does not resolve the plane question.
