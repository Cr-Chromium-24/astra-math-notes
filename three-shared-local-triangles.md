# Which high triangles and translated pairs remain without three-shared entry?

**Mandatory scope clarification:** read [the high-emitter erratum](three-shared-local-triangles-errata.md) with the opening observation.

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

Work in one sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md). Sites have lists of closed supports; high means at least four labels and a high edge has high ends at unit distance. Entry \(C\to X\) on a high edge means nonempty open arcs with exact list some pair in \(S(C)\) occur arbitrarily close to \(X\) on \(\Gamma_C\). The pair is then shared by closedness and active at \(C\). Assume

* (T3) every high edge shares at most three letters;
* (R3) **on edges sharing three**, neither direction has entry.

In particular, at every endpoint and cofinal limit of open exact central-pair intervals, if the limit is high it has order four, the emitter has order four and they share exactly two letters. Here and below a central pair is a pair from the circle center's list. This follows immediately by (R3) and counting. We do **not** assume (R), the absence of entry also on two-shared edges.

**Claim.**

1. Every high triangle has only four-site vertices and all its edges share two letters.
2. At any two-shared edge the edge types and cyclic-triangle conclusion of [the two-shared edge classification](two-shared-edge-types.md) hold. In particular no triangle meets a dual four-site (one activating two pairs), and a pure–mixed edge has a dual emitter to the mixed receiver.
3. Every high edge incident to a dual four-site shares exactly two letters.

Here we verify each replacement for the global two-shared assumption before using any chain of transmitters.

## 1. Eliminating triangles involving three shared letters

At a three-shared edge between four-sites, the unique private letter at each end passes through that end on the other's circle. Indeed by (R3) and the [central-only local test](three-shared-active-entry.md), the two exterior labels of the other site cover, only one being available. In a high triangle with lists \(1234,1235\) at two vertices, the third would therefore have neither 4 nor 5 by transversality, hence list \(1236\). Now 4 would pass through the first vertex on both other circles, impossible since every high label is witnessed.

Consider a high triangle \(O,A,C\) with \(O\) of order five; the other two have order four by (T3). We verify the [five-site triangle argument](three-shared-five-triangle.md) with (R3) only. Its §1 gives
\[
  O=0,\quad A=e_0,\quad C=e_{60},\quad
  S(O)=abchr,\quad S(A)=qabc,\quad S(C)=qahr
\]
in degrees. Indeed \(A,C\) cannot share three by the preceding paragraph. Both \(O\)-edges share three. On \(\Gamma_O\) near \(A,C\) respectively the gaps of \(q\) therefore carry \(abc,ahr\), by (R3), and both kinds of gaps occur cofinally since \(q\) cannot pass against the other vertex. All pairs of the respective triples are robust. Translating their intervals by \(C,A\) as in that §1 yields the unique activations \(qh\) at \(C\) and \(qb\) at \(A\) after naming, on exact intervals approaching \(D=A+C\).

The site \(D\) thus retains \(qbh\), and every possible fourth label \(a,c,r\) would share at least three with one of \(A,C\), impossible by the entry observation above. Hence \(D\) is low as needed. The isolation and arm recovery in §2 use only nonentry in both directions between \(O\) and its high neighbors, supplied by (R3) even for a nearby replacement of \(A\) or \(C\). For §3 the cover by \(b,c\) near \(A\) on \(\Gamma_C\) follows **without** assuming (R) on \(A,C\): an exterior-free gap would require the only active pair \(qh\), but \(h\) is absent near \(A\). The remaining arm and straddle tests there use just this cover, the recovered actual arms and complementary coverage at \(D\). This excludes the triangle.

Finally a three-shared edge at a dual four-site would require opposite entry by [dual overlap](three-shared-dual-overlap.md), contrary to (R3). This proves claims 1 and 3.

## 2. The local form of private translation

Fix a two-shared edge with lists \(ijcd,ijhg\) at \(C,X\). In [private translation](two-shared-private-pairs.md) §1, an activation change would require all four central labels, impossible already by (T3). At the selected nonparallel endpoint of a putative common interval of the two private pairs, exact \(cd,hg\) subintervals were cofinal on their respective rows. Thus any high limit there shares exactly two letters with its center by the entry observation. With the compulsory exterior labels the only alternatives at the first limit are \(cdh,cdg,cdhg\), and at the second \(hgc,hgd,hgcd\). The complementary-triple contradiction and the exclusion of simultaneous four-lists in §2 now apply (identical four-lists on a unit edge violate (T3)). The fixed translated-pair conclusion follows by that proof: activation changes require four shared letters. Thus all of the private translation test holds on this particular edge.

## 3. Edge classification

Both centers activate at least one pair by [four-site activation](three-shared-active-entry.md). In [the edge classification, §1](two-shared-edge-types.md), a high common tip of the two sites has exactly \(cdhg\) by §1 above. Every argument at a low tip there uses just this tip's low list, the local contact tests and mixed activation pinning. This includes the two-crossing projection for a sole private activation against a mixed site. Thus the pure–mixed conclusion, including the dual emitter's approach via the pinned exact shared continua, holds.

For §2 of the classification, use §2 above for translation. If both ends are pure dual, a low common tip would have cofinal private intervals from one center. Translating the opposite private activation to the shared pair gives the [three-arc contradiction](two-shared-dual-pair.md), which only needs that approach and translation; it also forbids such an approach at a high common tip of those ends.

On a high triangle all edges are two-shared by §1. The mixed-pair projection and pure–mixed conclusion exclude mixed vertices as in the classification. Pure activation propagates cyclically by §2. If one vertex is dual then all are dual and the exact-interval direction closures match cyclically. No triangle bearing among the six regular directions can be in any such closure, since in one row this would approach another vertex with a pair either absent there or activated there and therefore nonrobust. Thus the six short neighborhoods on any vertex's circle are all exterior-covered by the central-only test, contradicting [the local hexagon test](three-shared-local-hexagon.md) with the other two vertices exterior doubles. This last test requires only (T3).

Consequently the only possible high triangles are cyclic with each center activating only its shared pair with the next one. This also excludes adjacent pure dual ends even if neither common tip is low. The last two paragraphs of the edge classification now use just the low-tip test or cyclic orientation and the exclusion of activation at a receiver of the same pair. This proves claim 2. No prohibition of an isolated two-shared entry has been assumed.