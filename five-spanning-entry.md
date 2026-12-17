# Entry to a mixed edge without prescribing a spanning endpoint

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use [the spanning-endpoint theorem, §1](five-spanning-mixed.md), including the sample and high-component hypotheses. Thus 𝒟 is any component containing an edge of the retained graph of passage-free unit edges between different five-lists; the underlying component of the high unit graph contains no four–five edge. A mixed edge has precisely one high and one low common unit neighbor.

**Entry lemma.** Assume every matched vertex of 𝒟 has a spanning active path, possibly closed to a cycle. If any edge of 𝒟 has a high primary then some edge of this same 𝒟 is mixed. No matching is assumed at either end of the first edge.

## 1. What a low edge must do in the absence of a mixed edge

Suppose no edge of 𝒟 is mixed. A two-low edge is one with both primaries low. At such an edge call the endpoints Y,X; let h,k be their private letters respectively. Use [the primary table and compatibility](neither-five-1-primaries.md), with the [deficiency test](neither-five-2-deficiency.md). Recall that a primary containing k but not h, say kab, makes Y matched: the low switch ab has a disjoint active mate there. Thus Y has a spanning path by hypothesis. Exchange for a primary carrying h but not k.

* Two single-private primaries on the same side would have identical lists by compatibility, impossible by [path Part 3](five-path-3-repeated.md).
* Two single-private primaries on opposite sides give two matched endpoints directly. Their lists need not be compared.
* With a single and a double, name the single kab. The double must be kha after interchanging a,b if needed. If Y is an exact spanning path, [path Part 4](five-path-4-mixed-hub.md) leaves the middle case, [Part 5](five-path-5-common-arc.md) makes X matched and [Parts 6](five-path-6-middle-signs.md) and [7](five-path-7-middle-close.md) exclude its resulting spanning path. If Y is cyclic, [Part 8](five-path-8-mixed-cycle.md) makes X matched and excludes its spanning path as well.

Thus **every edge of 𝒟 with a low double-private primary has two low double-private primaries**: it has two low primaries by absence of a mixed edge, and the single-double alternative has just failed. This is exactly the second hypothesis needed for [path Part 18](five-path-18-three-returns.md); it does not require absence of edges with both primaries high. By that result these double-double edges also have both endpoints matched.

We have shown that every two-low edge has two matched endpoints. We used the earlier single-double results only when both primaries were low.

## 2. A finite path in the retained graph

Pick a matched vertex of 𝒟 by [same-edge selection](neither-five-14-same-edge.md), which requires just the ordinary and binary assumptions in this fixed sample. Follow a finite path in 𝒟 from this vertex to the given edge with a high primary, including that edge if necessary. Take the first edge with a high primary along this walk. Its initial vertex is matched, either by choice or by the preceding two-low edge. Hence the [spanning-endpoint theorem](five-spanning-mixed.md) now gives a mixed edge of 𝒟, a contradiction. This proves the entry lemma.

## 3. Component consequence

With [the path conclusion, Part 26 §5](five-path-26-first.md), it follows that in each such 𝒟 at least one of these two alternatives holds:

1. A matched vertex has an isolated label in its active graph.
2. An edge has one high primary and one low primary.

Indeed if 1 fails, every matched vertex has a spanning path by [the primary alternatives, proof](five-path-primary-alternatives.md): use the robust pentagon with its cover clarification and the exact fork exclusion. Part 26 gives at least one edge with a high primary; the entry lemma gives 2. The first outcome permits either two disjoint edges and an isolate or a three-edge path and an isolate. These alternatives are not claimed exclusive and are not asserted for each prescribed edge. No site has been transported from another sample.