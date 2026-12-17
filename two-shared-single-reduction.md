# If no edge activates its shared pair at both ends, the high graph has only single activations

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the prepared sample of [the mixed–unmixed dichotomy](two-shared-unmixed-edges.md), with (T) every high edge sharing exactly two labels and (R) no exact shared-pair arcs approaching the opposite high endpoint. Assume also

* (S) No high edge has its shared pair activated at both ends.

**Claim.** No high edge has a dual endpoint. Every endpoint has exactly one activation. Each edge either has two mixed activations on the same shared letter or joins a center activating the shared pair to a center activating its private pair. Call the latter edge directed from the shared center to the private center.

Indeed a dual endpoint must be mixed on every incident edge. Otherwise its opposite endpoint is unmixed by the dichotomy and cannot activate the shared pair by (S), so activates only its private pair. But then the dual end's private activation cannot translate to an activation meeting the shared pair at the opposite end, contrary to [private-pair translation](two-shared-private-pairs.md). The same argument applies to every dual site, including a dual pole.

We verify that [dual entry](two-shared-dual-entry.md) applies with this replacement rather than assuming (N).

* In its §1, a dual site's two shared letters with any high neighbor form a cross pair as above. The last projection step now gives exact shared-pair arcs on the neighbor's circle approaching the dual site, which contradicts (R). In fact the mixed rule also precludes activation at the neighbor.
* In §2 no two high exterior doubles at spacing 60 are possible, by [the high-triangle test](two-shared-triangle-entry.md). For one high and one low the exclusion uses only the transverse cover of §1 and the low site's pair or triple test. Primary states have no high points since a dual never shares a diagonal with a high neighbor. Thus all endpoint and gap conclusions persist.
* In §3, at a putatively high intersection W, D is itself dual and cannot activate the shared jb, so precisely the same ia cover results. The rest of §3 uses only (T), §2 and inputs independent of (N). The angular count of §4 uses no other (N) input.

Hence no dual high edge occurs. The stated alternatives follow from the mixed–unmixed dichotomy and [active entry](two-shared-active-entry.md).

For later use, take a center C with unique activation ij, remaining letters c,d, exteriors h,g. An outgoing neighbor X has exactly ijhg, unique activation hg. Both common neighbors with C are low and have hg with at most one additional letter of cd; they are limits of exact hg arcs on \(\Gamma_X\). An incoming neighbor has exactly cdhg, unique activation cd. Mixed high neighbors have one letter from ij, one from cd and both h,g.

**Repeated exterior doubles.** On \(\Gamma_C\) two positions 60 apart carrying both h,g must consist of an outgoing neighbor and a low site. Two low ones fail by the contact test of [dual entry, §2](two-shared-dual-entry.md) and two high ones would form a triangle. The common-neighbor lists rule out a mixed edge or an incoming edge: on a mixed edge either common list is a triple containing only one of h,g, and on an incoming edge each retains ij with at most one exterior. Every outgoing neighbor does give two repetitions, one in each direction.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
