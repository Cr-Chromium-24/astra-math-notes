# A forced passage at a mixed four–six edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Fixed-sample assumptions

Six disjoint open subsets of the real plane have dense union and individually avoid distance one. Use their closed supports Fᵢ, lists S(z) of supported labels, and unit circles Γ_z. A label passes through a site on a circle if it occurs throughout an open arc containing the site. A pair in S(z) is **active** if an open arc of Γ_z has that exact list, and **robust** if each neighborhood of z contains a nondegenerate compact common continuum. A witness for a label at z is a point carrying it at distance one from z.

Fix a component of the graph joining high sites (order ≥4) at distance one. Sites of order six are full, sites below order four low. Use exactly assumptions 1–4 of [Two through double-outsider primaries](one-active-through-doubles.md), including the following local conditions:

1. In the component, adjacent nonfull sites have equal lists. There are no five-sites, no unit triangles with one full and two four-sites, and no four-site with two active pairs next to a full site.
2. At component vertices every activated label has at least two robust neighbors, and at full vertices every label has a witness. Assume no active pair at any exact three-site.
3. At full vertices and at four-sites of the component adjacent to full sites, forbid the [supported-interface data, §1](dual-four-six-2-local-moves.md) for sources with two nonparallel witnesses. At full vertices impose the [two-sector rule](active-pair-deletion.md).
4. At full vertices forbid the two local data of the linked assumptions for distinct source i and target h when an active pair omits h: confinement of the nearby closed i support to a [single wedge, §3](dual-four-six-2-local-moves.md) of tangent aperture strictly between 0 and 180 degrees with straight or circular arms in h; or absence of any closed h witness at every i point of a punctured neighborhood.

## Theorem

Take unit neighbors Y,X in the component, with Y a four-site having sole active pair P and X full. Write Q=S(Y)∖P and k,m for the outsiders to Y. The two common unit neighbors U,V are low, with

                     S(U)=P∪{k},      S(V)⊇{k,m}.

**Unconditionally within these hypotheses, k passes through U on Γ_X.**

If in addition m passes through V on Γ_X, then:

* No open arcs on Γ_X with exact list Q occur arbitrarily near Y.
* For every limiting unit direction d of nonzero displacements from X in a connected subset of F_k containing X,
  
                    (d·(U−X))(d·(V−X)) ≥ 0.

Thus a mixed edge with m passing through V and even one such connected k ray with opposite strict signs is impossible; the passage at U need not be assumed. This does not exclude tangencies, equal signs or the absence of any arm. No assertion is made about detached directions, other primary types, or the preservation of a given edge by a replacement of the sample.

## Proof map

[Part 5](one-active-ab-5-common-passage.md) proves the passage at U without either passage assumption. It uses preliminary local arguments of Part 1, not the conditional conclusions of Parts 1–4. If m passes through V, both passages are therefore available for the following chain.

[Part 1](one-active-ab-1-q-frame.md) proves the exact-Q assertion and, assuming opposite strict signs, forces a first row of slots on Γ_X. [Part 2](one-active-ab-2-antipodes.md) determines the second four-site and the two possible endpoint words. [Part 3](one-active-ab-3-first-form.md) excludes the first word by creating a second mixed edge on Γ_Y. [Part 4](one-active-ab-4-last-entrance.md) excludes the other by following the last change to the terminal word.

The local inputs include the [contact and primary tests, §§1–2](dual-four-six-1-rules.md) and [binary projection, §4](full-six-edges-1-rules.md). The rotated cases use the [distinct singles exclusion](four-six-distinct-outsiders.md) and [two low doubles exclusion](one-active-double-primaries.md), including the [compulsory marker correction](one-active-bb-6-markers.md) to the underlying through proof. No finite search is a premise. All comparisons concern the same fixed sample; no implication from an arbitrary six-coloring to this configuration is claimed.

For context, see [Sokolov and Voronov on map-type colorings](https://arxiv.org/abs/2502.01958), which uses different hypotheses, and the [Hadwiger–Nelson project](https://github.com/kooshi/hadwiger-nelson) for related support and boundary arguments. The local result above does not settle six-colorability of the plane.
