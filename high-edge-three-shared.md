# A high edge forces an edge with at least three shared labels

AI-assisted working proof with GPT-6.3 Astra; the component arguments and the final implication were independently checked. Not peer reviewed.

**Theorem.** In one dense-open six-hue sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md), if the high graph has an edge, then some high edge has at least three common closed-support labels. The edge need not be a prescribed one. Here a high site carries at least four closed-support labels, and a high edge is a unit edge between high sites.

**Proof.** Work throughout in the same sample. Any two four-or-more-element subsets of six labels have at least two labels in common. Thus the contrary hypothesis is exactly (T): all high edges share two labels.

With (T) and a high edge, [the mixed-dual edge theorem](two-shared-forces-dual-mixed.md) starts a transmitter walk, and [the predecessor theorem](two-shared-predecessor.md) extends it indefinitely backward. Every incoming incidence has split tips. Except for finitely many initial incidences, the forward continuation needed by [the back-turn theorem](two-shared-back-turn.md) and [the incoming-flip test](two-shared-flip-predecessors.md) is available; the same fixed continuation can be appended to any incoming branch at such an internal site.

At every such source the [opposite-state theorem](two-shared-opposite-intervals.md) supplies exactly two opposite low-ended intervals. The [predecessor uniqueness theorem](two-shared-unique-predecessor.md) gives exactly one predecessor at each sufficiently deep source. Therefore the walk is eventually sparse, contradicting [the no eventually sparse walk theorem](two-shared-no-sparse-chain.md), including its [mandatory fourth-reversal correction](two-shared-fourth-reversal-errata.md). This argument does not require the walk's sites to be distinct.

**Scope.** The theorem does not prove that every hypothetical six-coloring produces a prepared sample with a high edge. It also does not rule out high edges with at least three common labels. It is not a proof that the plane requires seven colors.
