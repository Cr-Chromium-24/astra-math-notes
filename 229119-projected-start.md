# The projected two-hub bridge in 229119

Use a [same-allowed-list dense-open representative](closed-list-palette-dense-open.md) of a putative proper unit-distance coloring of the real plane or of its real-algebraic points avoiding the four palettes \(146,256,356,456\). **Rename** the old labels \(2,3,1,4,5,6\) as \(1,2,3,4,5,6\), respectively. Henceforth the missing palettes are
\[
                        156,\quad 256,\quad 346,\quad 456.
\]
The guard-6 link has edges \(12,13,14,23,24,35\); it is two triangles sharing \(12\) with a pendant edge \(35\). The [sixteen-list census, §3](sixteen-palette-frontier.md) gives the upper graph \(H=K_6-\{16,26\}\), with possible triple continua \(356,456\). We call \(1,2\) the hubs and \(3,4,5\) the leaves. We use genuine closures \(F_i\), supports \(S(p)\), connected robust graphs \(G_p\), and cycle loci \(Z_i,Z_{ij}\) as in [the 98303 bridge](98303-bridge.md). Superscripts indicating original labels will not be used.

## 1. Large components and witnesses

For each hub \(i\), the sites of \(Z_i\) on components of \(F_i\) of diameter at least any prescribed \(\delta>0\) are locally finite, summed over those components. Use the [large-component packing theorem, §§2–6](large-component-cycle-packing.md). To check its fixed-label premise take a nonincident cycle edge at such a site. For a non-6 edge, among the common peripheral completing pairs avoiding \(i\) there is just one non-6 choice and any choice involving 6 uses one of its labels as a common guard-link neighbor. There is at most one such neighbor, because the only pairs with two are \(12,34\). For an edge \(6a\), with \(a=3,4,5\), the choices avoiding \(i=1\) lie respectively in \(24\), in \(23,35\), or in \(23,24\). Interchange the hubs for \(i=2\). In all cases a fixed literal label is forced in every adjacent row avoiding \(i\), by genuine wheels on shrinking witnesses.

At such a hub cycle site all of \(1,2,3,4\) have unit witnesses, regardless of component size. Otherwise if hue \(a\) is unwitnessed, every robust edge avoiding \(a\) needs its entire common link on the remaining three labels outside \(a\) and that edge, by [the common-star obstruction](common-star-no-genuine-support-continuum.md) in a small ball whose unit shadow misses \(a\). For \(a=1,2\) the preceding lists preclude this on any cycle edge avoiding \(a\). For \(a=3,4\) take a hub-incident cycle edge avoiding \(a\); even \(12\) has at most one remaining common guard-link neighbor.

## 2. Clearance is projected, not literal

Take a genuine guard disk \(D\subset O_6\) as in [the windmill opening](241663-active-start.md). Project the guard link by \(1\mid25\mid34\). The [projected guard winding, §§1–2](projected-guard-paired-transition.md) gives a fixed rim \(\Gamma\) about a point of \(D\) with nonzero net count on
\[
                           (1\to2)+(1\to5)
\]
on arbitrarily fine synchronized meshes. The winding argument itself needs no clearance, only genuine subdivision vertices.

Let \(P_1\) be the closed locus where some simple robust cycle through 1 uses one neighbor in \(25\) and the other in \(34\). It misses the whole shadow \(D+S^1\). Indeed, each robust edge there forces a common guard-link neighbor at the other apex when the genuine guard varies on the available open arc, by genuine wheels on shrinking witnesses. The shadow misses 6 and allows neither edge \(35\) nor \(45\), since those have no common neighbor. A cycle of the stated kind forces the following labels on that apex arc: the \(1\)-edge to \(25\) forces 3 or 4, the \(1\)-edge to \(34\) forces 2, and the crossing between the classes on the rest of the cycle has to be \(23\) or \(24\) and forces 1. Thus on a subarc there would be at least three fixed labels including a hub, impossible. This gives positive clearance of \(\Gamma\) from \(P_1\), but not a clearance proof for the separate edge loci \(Z_{12},Z_{15}\): for instance the contracted cycle \(125\) does not force three such labels.

## 3. Two alternatives for signed partners

There are two distinct sites \(p,q\) on a common compact continuum of \(F_1\cap F_j\), with one of these alternatives:

1. \(j=2\). At each site the signed \(12\) coefficient is nonzero, with another nonzero incident coefficient \(1k\) and another \(2l\) for leaves \(k,l\).
2. \(j=5\). At each site the signed \(15\) coefficient is nonzero, with another nonzero \(1k\) for \(k\in34\).

Every specified nonzero edge lies on a simple cycle and gives a nondegenerate compact common continuum of its two hues through the site. The two sites need not straddle the rim literally in this conclusion.

To prove this, use the [large-component transfer, §§1–3](large-component-charge-transfer.md) with primary hue 1. The linear functional above replaces the single-edge coefficient in choosing the groups with nonzero rim count. Every triangular cell with nonzero value has chart center in \(P_1\), by decomposing its boundary walk into backtracks and simple cycles. Consequently all selected component limits meet both sides strictly as in §1 of that proof, and the finite clopen selection in §2 there uses \(\operatorname{dist}(\Gamma,P_1)\), not distance to \(Z_1\). Select one block with nonzero rim count, with the same full site set \(C\cap Z_1\) on its limiting \(F_1\) component \(C\). Only disks about sites of \(P_1\) must miss the rim. The others have zero value of the functional on each contributing triangle, by the center-graph containment, but retain their **whole-disk** totals on individual incident edges. Use the additional local transfer to hub 2, so the two hub balances on \(12\) agree, each from a sum of whole triangle walks in the relevant block. A simultaneous circulation on the other labels is not needed.

Some site has a nonzero total of the functional. If **any** site of this block has nonzero signed \(12\) total, take that site, regardless of its side of the rim. The global \(12\) totals in the block cancel, including all the sites in the disks meeting the rim: no group touches the outer boundary. In the finite bipartite incidence argument of §1 of the transfer, join sites to literal \(12\) groups with nonzero subtotals. Some other site thus has opposite total in the same connected part. Concatenate a simple path of at most \(|C\cap Z_1|\) groups; their Hausdorff limits meet at the designated sites by the large-component cuts of §2 there. This gives the compact common continuum. The two hub balances and the local transfer give all other claims in alternative 1. If no site has nonzero \(12\) total, there is a nonzero \(15\) total, and the identical literal pairing argument uses \(15\) instead. Its companion at 1 must now be \(13\) or \(14\). All choices of cases, sites and nonzero incidences may be fixed on subsequences, since the site and edge sets are finite. This proves alternative 2 and the assertion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
