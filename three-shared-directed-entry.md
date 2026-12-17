# Pair entry on a three-shared high edge unless some edge shares four

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent; not peer reviewed. This is a proof map for a necessary configuration.

Take one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md): six disjoint open hues in the Euclidean plane, dense in union, each avoiding unit distance. Write \(S(X)\) for the list of memberships of \(X\) in their **closures** and \(\Gamma_X\) for its unit circle. High means at least four labels. A high edge joins high sites at unit distance. Entry from \(X\) to \(Y\) in a pair \(ij\subseteq S(X)\) means that every neighborhood of \(Y\) contains a nonempty relatively open interval of \(\Gamma_X\) with exact list \(ij\).

**Theorem.** Suppose there is a high edge. In the same sample at least one of the following holds:

1. A high edge shares at least four labels.
2. A high edge shares exactly three labels and admits entry in at least one direction.

In the second alternative the two letters of the entering pair are shared, by closedness. The pair is active at the emitter and robust, hence not active, at the receiver: the intervals give arbitrarily close common continua. The intervals need not give a fixed one-sided arm. When the first alternative fails the possible orders in the second are four–four or four–five, in either orientation.

## Proof

Suppose both conclusions fail. Call the two resulting hypotheses (T3) and (R3), respectively. The issue beyond [entry somewhere](three-shared-pair-entry-map.md) is that **an exact-pair interval can still approach a high neighbor sharing two letters**. The proof below uses component lemmas of that map with explicit replacements, not its conclusion to infer which edge has entry.

1. [Local triangles](three-shared-local-triangles.md), with its [mandatory high-emitter qualification](three-shared-local-triangles-errata.md), shows every high triangle is cyclic on two-shared edges, and every edge meeting a dual site has just two shared letters. It restores private translation and the edge classification on each actual two-shared edge. [Local passage](three-shared-local-passage.md) gives the sole-witness and radial identity at the four-end of every three-shared edge.
2. [The localized transmitter proof](three-shared-local-transmitters.md) precludes dual centers with high opposed primaries. It uses the incidence and walk tests of [the earlier three-label theorem](high-edge-three-shared.md), including the [rank](two-shared-corridors-errata.md) and [frame](two-shared-fourth-reversal-errata.md) corrections, not its global two-shared assumption. [The remaining dual-site and five-pole tests](three-shared-local-no-dual.md) now give unique activation at every four-site and a four-vertex active path plus isolated vertex at every five-site.
3. [Incoming directions](three-shared-incoming-tips.md) supplies local comparisons for pairs at isolated or wall sites, even when common unit neighbors are high. [The wall construction](three-shared-entry-walls.md) starts at a five-site if available, otherwise at a four-end of a high edge. It produces an eligible pair in the same sample and supplies a new wall at **any** such origin. On a four-site circle the lift allows both real high primary states and interpolated detours; no finiteness assumption on wall doubles is made.
4. Choose a pair within one degree of the supremum of eligible separations and construct its wall. The [mixed and pure tests](three-shared-entry-cut.md) exclude all private vertices of that wall. Yet the double-neighbor rule of incoming directions §1 requires at least one, a contradiction.

No replacement of the sample or relocation of a prescribed edge between samples is involved. This theorem forces a specific kind of approach on some three-shared edge under the overlap bound; it does not exclude the approach or resolve six-colorability.