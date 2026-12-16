# No mixed low primaries at a one-active four–six edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## Fixed sample and theorem

Use exactly assumptions 1–4 of [Two through double-outsider primaries](one-active-through-doubles.md), with the [compulsory marker correction](one-active-bb-6-markers.md) wherever its proof is used. See also [the mixed-edge setup and Parts 1–5](one-active-ab-mixed-edge.md).

Briefly, six open sets in the real plane are disjoint, have dense union, and each avoids distance one. Use the closed supports Fᵢ, list S(z) of labels they give at z, and unit circle Γ_z. A pair of labels at z is active if it is the exact list on an open arc of Γ_z; it is robust if every neighborhood of z contains a nondegenerate compact common continuum. A label passes through a site on a circle if it is present on an entire open arc containing the site.

Fix a component of the graph joining high sites (order at least four) at unit distance; lower orders are low and order six is full. In this component assume that adjacent nonfull sites have equal lists, there are no five-sites or full–four–four unit triangles, and no four-site with two active pairs adjoins a full site. Keep the linked active-label robust degree, full witness and exact-three assumptions, the supported-interface prohibition at the specified four-sites and full sites, and the two-sector, short-wedge and punctured-clearance hypotheses at full sites.

Let Y,X be unit neighbors in this component, Y a four-site with sole active pair P and X full. Write Q=S(Y)∖P, and k,m for the outsiders to Y. The two common unit neighbors U,V are the primaries.

**Theorem.** The primaries cannot both be low with

                       S(U)=P∪{k},       S(V)⊇{k,m}.

In particular, if both primaries are low then **both have the same list P∪{k}** after naming the outsiders. Indeed the [primary tests, §2](dual-four-six-1-rules.md) give only singles and doubles, [two doubles](one-active-double-primaries.md) and [singles with different outsiders](four-six-distinct-outsiders.md) are excluded, and the theorem excludes a mixed choice.

## Proof and dependencies

Suppose the displayed mixed choice holds. By [the mixed-edge result](one-active-ab-mixed-edge.md), k passes through U on Γ_X. That result includes the exclusion of a connected k ray at X with strictly opposite projections toward the two primaries whenever m passes through V.

* **If m passes through V**, [Part 6 §1](one-active-ab-6-detached.md) excludes any open k arc on Γ_Y sufficiently near X, by applying the preceding result also at rotated edges. Sections 2–3 prove the separate conclusion that the k component through X is a singleton. [Part 7](one-active-ab-7-projection.md) uses §1, not just this singleton conclusion. A line through a binary region yields a local test for the [supported-interface prohibition, §1](dual-four-six-2-local-moves.md); its application with the two possible robust neighbors of k at X is contradictory.
* **If m fails to pass through V**, [Part 8](one-active-ab-8-recurrence.md) forces a second full neighbor of Y, then infinitely many gaps of state k. At their endpoints it applies the mixed-edge result in rotated frames and obtains conflicting true rays in the same label at Y. This adapts [the full-angle recurrence, §§1–3](one-active-bb-same-extra.md) with the [no-complementary-partner lemma, §5](full-six-edges-1-rules.md). It does not apply the two-double theorem to a mixed configuration.

These alternatives exhaust the mixed case. The repeated single list and cases involving a full primary remain outside the exclusion. All comparisons take place on one sample and component. There is no assertion that a prescribed component survives a replacement, or that a general six-coloring must give this configuration.

For context, see [Sokolov and Voronov on map-type colorings](https://arxiv.org/abs/2502.01958) and the [Hadwiger–Nelson project](https://github.com/kooshi/hadwiger-nelson) for related boundary geometry. The scope here is the fixed sample and component above.
