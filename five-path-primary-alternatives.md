# Five-lists: an isolated active vertex, a high primary, or two double-private primaries

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Statement

Use six disjoint open sets of dense union in the plane, each avoiding unit distance. The list at a point consists of the closed supports containing it. Order is list size, and high means order at least four. Work in one sample jointly terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including [binary-component preparation](binary-component-preparation.md) and the [ordinary moves](nonfull-edge-preparation.md). A given site or component is not transported to a newly prepared sample.

In a component of the unit graph on high sites containing **no four–five edge**, keep just the edges between different five-lists having neither private passage. This means neither endpoint's exclusive letter covers an open arc through that endpoint on the unit circle about the other. Let 𝒟 be any component of this retained graph containing an edge. On an edge call the two common unit neighbors its primaries. A primary carrying both private letters is double-private.

The active graph at a site has its list as vertex set; an edge means that exact pair occurs on an open arc of its unit circle. Call the site matched if there are two disjoint active edges.

**Theorem.** In the same 𝒟 at least one of the following holds:

1. A matched site has an isolated vertex in its active graph. The graph is two disjoint edges with an isolate or a three-edge path with an isolate.
2. Some edge has a high primary.
3. Some edge has two low double-private primaries and a spanning active path at **each** end. The paths may be closed to cycles.

More precisely, if 1 and 2 fail, every edge has two low double-private primaries or two disjoint low primary lists, and all its endpoints have spanning active paths. Not all edges can have the disjoint form.

This is a component restriction, not the exclusion of an individual disjoint row or a proof that the different-five-list case is impossible. The four–four, four–five and plane six-color questions are not decided by it.

## Proof and dependencies

Assume 1 and 2 fail. Every matched vertex of 𝒟 then has a spanning active path. Indeed [the robust pentagon theorem](five-cut-hamiltonian.md), read with [its direct cover clarification](five-cut-1a-cover.md), puts the active graph inside a pentagon. With a matching but no isolate, the only other possibility is exactly a two-edge path plus an edge, ruled out by the [fork exclusion ending in Part 31](five-fork-31-sixty.md), including its [short-span proof](five-fork-28r-short-exclusion.md). Use the [path projections](five-path-1-projection.md) and [central-triple exclusion](five-path-2-triples.md) under the stated joint terminality.

Write an edge as Y,X with lists C+h,C+k, where C has four letters. By [the primary table](neither-five-1-primaries.md) the low primaries are triples: single-private k+i+j or h+i+j, or double-private kh+i, with the remaining letters in C. At any primary k+i+j the endpoint Y is matched: its switched pair ij has a disjoint active mate by [the deficiency argument, §§2,4](neither-five-2-deficiency.md) since X lacks neither i nor j. Exchange for the other single type.

* **Two singles on the same side.** They have identical lists by compatibility. [Part 3](five-path-3-repeated.md) excludes this with Y spanning when k is the common private letter.
* **Single and double.** Name the private letter in the single k. By compatibility the lists are kij,khi. If Y has exactly a spanning path, [Part 4](five-path-4-mixed-hub.md) forces the middle case. [Part 5](five-path-5-common-arc.md) makes X matched and [Parts 6](five-path-6-middle-signs.md) and [7](five-path-7-middle-close.md) contradict a spanning path at X. With Y cyclic use [Part 8](five-path-8-mixed-cycle.md), again making X matched but excluding such a path.
* **Singles on opposite sides.** Both ends are matched. Two common letters in the primary lists would give a triangle of activations by the primary table, impossible in a pentagon. For one common letter use [Part 9](five-path-9-opposite.md) for the orientations, [10](five-path-10-low-rim.md) for the neighboring low slots, [11](five-path-11-events.md) for the transition phases, [12](five-path-12-synchronize.md) for synchronization and [13](five-path-13-overlap.md) for the contradiction. Thus the two lists are disjoint.
* **Two doubles.** By the preceding cases any edge of 𝒟 with a low double-private primary has two of them. [Part 18](five-path-18-three-returns.md) now gives matched endpoints at every such edge: an unmatched end would have three neighboring matched flanks and three incompatible returns in just two letters. Both ends therefore have spanning paths.

It remains to see that there is an edge with two doubles. Otherwise every edge of this same 𝒟 satisfies the disjoint-list condition (D) with spanning paths. [Part 14](five-path-14-disjoint.md) gives the disjoint frame, [15](five-path-15-middle.md) controls the high sites and reorientation within 𝒟, [16](five-path-16-first.md) handles the first changes, and [17](five-path-17-lock.md) contradicts (D). These comparisons use the local [contact tools](equal-four-1-contacts.md) and [low-switch comparison](matched-five-7a-switch.md) without requiring every matched site cyclic.

This proves the theorem. If the high component contains a different-five-list edge then [passage-free existence](unequal-five-passage-free.md) supplies a component 𝒟 as above. No particular initial edge is prescribed.