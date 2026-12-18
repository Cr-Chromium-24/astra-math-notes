# A matched five-site with an active isolate has no unequal strict five-neighbor

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

Use one fixed ordinary/binary/witnessed-triple terminal dense-open proper six-color sample in a high unit component with no four–five edge. Let \(Y\) be a five-site whose active graph contains two disjoint edges and an isolated hue. Then \(Y\) cannot have an independently strict exact-five unit neighbor \(X\) with a different five-list.

**Proof.** The hypothesized \(X\) is an actual different five-list neighbor, while \(Y\) has no order-four neighbor. Thus the [Hamiltonian robust graph theorem](five-cut-hamiltonian.md) and its [cover clarification](five-cut-1a-cover.md) give a robust five-cycle at \(Y\). Active edges are not robust, so the active graph is contained in the complementary pentagon. Removing an active isolate leaves a four-vertex path as the upper graph. Its two disjoint edges must be the outer edges. The active graph is therefore either an exact \(2K_2\) with isolate or an exact \(P_4\) with isolate.

The [general \(P_4\)-plus-isolate theorem](p4-isolate-vs-strict-unequal-wide-combination-v1.md) excludes the latter. For \(2K_2\) plus isolate, [automatic retention](strict-endpoint-automatic-retention-v1.md) supplies the hypothesis of the [isolate-private proof](two-matching-isolate-private-vs-strict-v1.md) or the [active-private proof](two-matching-active-private-vs-strict-v1.md). Relabeling the four active hues of a matching is legitimate here because no robust graph at \(Y\) is required. Those proofs exclude both low primaries and at least one high primary, with their linked geometric arguments and exact verifiers. ∎

This is a restriction on an existing candidate pair of neighbors, not a theorem selecting a strict site or different five-list neighbor. Full neighbors, equal lists and arbitrary pairs of nonstrict sites are not excluded.
