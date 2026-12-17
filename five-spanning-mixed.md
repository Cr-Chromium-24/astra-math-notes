# From one spanning endpoint with a high primary to a mixed edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Fix a dense-open six-hue sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including [binary-component preparation](binary-component-preparation.md) and the [ordinary ranks](nonfull-edge-preparation.md). The six open sets are disjoint, dense in union and each avoids unit distance. The list at a point consists of the closed supports containing it; order is its size. High means order at least four, low means order at most three. An active edge at a point is a pair of its labels occurring as an exact list on an open arc of its unit circle. A matched site has two disjoint active edges.

Work in one component of the unit graph on high sites with no four–five edge. Retain just the unit edges of different five-lists without private passage: neither endpoint's exclusive label covers an open arc through that endpoint on the circle of the other. Let 𝒟 be any component of this retained graph with an edge. The two primaries of an edge are its common unit neighbors. Here **mixed** means one primary high and one low, not two low lists of different types.

**Theorem.** Suppose an edge YX of 𝒟 has a high primary and the active graph at Y contains a spanning path. If X is matched, require that its active graph also contain a spanning path. Then some edge of 𝒟 incident with Y or X is mixed.

This is a conditional statement. We do not require a matching at X in advance. We do not claim that YX itself is mixed.

## 2. Proof

Whenever two consecutive neighbors on a regular unit hexagon about a five-center are high, and one is a five-site of list different from the center, its edge to the center has neither private passage. Indeed if either passage occurred, both primaries would have to be low by [the repeated-row theorem](unequal-five-repeated-row.md) applied at the passing end. Its no-four and exact-two component requirements hold by the component and sample assumptions. Thus if the center is in 𝒟 this new edge belongs to the same 𝒟.

Assume no mixed edge in 𝒟 is incident with Y or X. Consider the unit hexagon about Y including X. Its maximal consecutive high run containing X also contains a high primary. The [high-run lemma](five-spanning-runs.md), using [the spanning hexagon theorem](five-spanning-hexagon.md), applies. A nonretaining end of the run is a five-site different in list from Y, with its inside primary high and its outside primary low. By the preceding observation this would give a mixed edge in 𝒟.

So the run consists of three sites. Both ends retain the list of Y and X is in the middle. Apply [the alignment](five-spanning-alignment.md) and [the return comparison](five-spanning-return.md). The latter makes X matched, hence by hypothesis X has a spanning active path.

We may now carry out the identical high-run argument centered at X with Y as its different neighbor. A nonretaining end again gives a mixed edge in 𝒟. Otherwise X too has the three-high alignment, which is impossible by [the return comparison, §1](five-spanning-return.md). Specifically, on the Y row the positive flank at 60° and the negative flank at 300° each carry the private label h of Y on their respective whole short generic sides. The comparison from X requires this same h cofinally on one of the two corresponding unit-shifted slots. This contradicts transverse disjointness, completing the proof.