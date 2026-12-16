# Two through double-outsider primaries at a one-active four–six edge

> **Required correction:** Read the two-rightward-rays lemma together with the [marker correction](one-active-bb-6-markers.md). The correction distinguishes an inactive pair from a robust pair.

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

## Fixed sample and result

Six disjoint open subsets of the real plane have dense union, and each avoids distance one. Denote their closed supports by Fᵢ, the set of labels present at x by S(x), and the unit circle about x by Γₓ. Use closed membership unless otherwise stated. A hue passes through w on a circle if it occurs throughout an open arc containing w. A site is low below order four, high from order four up, full at six. Join high sites at unit distance and fix one component of this graph.

For a pair of distinct members of S(x), **robust** means that every neighborhood of x contains a nondegenerate compact connected common subset of the two supports; attachment to x is not required. **Active** means that some open arc of Γₓ has precisely this pair as its list. A four-site with two active pairs is dual. A witness for a hue at x is another point in that hue at distance one from x.

Keep all the following hypotheses on this same sample:

1. In the component, every edge joining two nonfull sites has equal lists. There are no five-sites, no unit triangles with one full and two four-sites, and no dual four-site adjacent to a full site.
2. At vertices of the component a label on an active pair has at least two robust neighbors, and all labels at a full vertex have witnesses. At exact three-sites assume there is no active pair.
3. At four-sites of the component with a full neighbor and at full vertices of the component, forbid the supported-interface data of [dual four–six, Part 2 §1](dual-four-six-2-local-moves.md) for a source with two nonparallel unit witnesses. At full vertices impose also the [two-sector rule for active pairs](active-pair-deletion.md). The latter is used via the [repeated-P proof](one-active-repeated-p.md) in the shifted [distinct-outsider test](four-six-distinct-outsiders.md).
4. At full vertices forbid the two local data below. Both involve a source i, a different target h, and **some active pair omitting h** at the center.
   * The whole nearby closed i support is confined to a single closed wedge of tangent aperture strictly between 0° and 180°, with straight or circular bounding arms in h, as in [the wedge test, §3](dual-four-six-2-local-moves.md).
   * In a punctured neighborhood every i point has no closed h witness. Only a special case is needed, at the end of [Part 9](one-active-bb-9-finish.md): h has just one witness at the center, its nearby support there is radially outside, and the i directions at the center have a strict projection sign.

Normalize Y=0, X=e₀, with e_t the unit vector of angle t in degrees. Let YX be an edge of the component with S(Y)=1234, S(X)=1234km and just one active pair P=12 at Y. Both common unit neighbors U=e₆₀ and V=e₃₀₀ are called primaries. We consider **two low double-outsider primaries**: each is low and contains k,m, possibly with one central extra.

**Theorem.** At least one of k,m fails to pass through at least one of U,V on Γ_X.

In particular the four through memberships together are impossible under these assumptions. This result does not treat a double primary with a missing passage, a single-outsider or full primary, or a general six-coloring. No assertion is made about preservation of a chosen site, edge or component by a preparation.

## Why the last two data are local moves

In the wedge case the target has no genuine unit witness from any sufficiently near point of the wedge. Otherwise take counterexamples converging to the center, with genuine witnesses converging to a point on its unit circle. On the limiting witness circle one short step from the center is strictly outside the wedge since its two tangent directions are antipodal. The approximating arcs must cross one bounding arm in h, impossible against a genuine h point. Work well inside the outer cutoff. In the second case the required clearance already holds for all noncentral i points; at the center the target itself occurs, excluding genuine witnesses.

Use the closed cut of [active-pair deletion, §4](active-pair-deletion.md), avoiding on its boundary even the common locus of the pair omitting h. This works because that locus is locally totally disconnected by nonrobustness. Inside an arbitrarily small open patch of diameter less than one transfer the original open i points to h, removing the closed patch from the old open i. The opens stay proper and dense in union. All newly supported h points are old i points, other than the center. In the second case any closed target witness would already be old by diameter and is impossible. In the wedge case a genuinely new target membership is strictly interior to the angular wedge, including at the patch cut. A closed witness could be approximated by old genuine target points, translating the new point with them inside the larger clearance wedge, impossible. Thus neither change creates a closed unit link. The source disappears in the interior and a full list on the cut would have had both avoided labels already, so the whole closed patch clears rank six.

These are explanations of the fixed no-move hypotheses, not an assertion that all such conditions have been realized simultaneously starting from an arbitrary sample.

## Structure and inputs

[Part 1](one-active-bb-1-shoulders.md) shows that the two next positions A=X+U and B=X+V on Γ_X carry one common central pair through. It uses the local tools of [dual four–six, Part 1 §§1–2](dual-four-six-1-rules.md), the [binary projection test, §4](full-six-edges-1-rules.md) and the preceding local conditions. The three choices up to relabeling are:

* **12**, handled by [repeated active shoulders](one-active-repeated-p.md) and its eight parts under the hypotheses above.
* **13** (mixed). [Part 2](one-active-bb-2-mixed.md) handles a whole 12 side and reduces recurrence. [Part 3](one-active-bb-3-recurrence.md), [Part 4](one-active-bb-4-belt.md) and [Part 5](one-active-bb-5-reflection.md) exclude recurrence by complementary triples and the two translated center rows. [Part 6](one-active-bb-6-right-rays.md) proves a shared first-change lemma using only the indicated local parts of the repeated-P proof, not its original horizontal assignments. [Part 7](one-active-bb-7-exterior.md) uses it and the right-hand repeated-P argument to exclude the two exterior sides.
* **34** (complementary). [Part 8](one-active-bb-8-complementary.md) excludes nonrobust 12 at X and two fixed exterior sides. [Part 9](one-active-bb-9-finish.md) excludes accumulating full neighbors on Γ_Y and resolves the last 12 arm, using the last no-move condition in the final step only.

All shifted edges are in the same fixed component by incidence with a known high vertex. The proof uses no finite-search or numerical premise.

---

**Related work.** See [Sokolov–Voronov](https://doi.org/10.1016/j.disc.2026.115321) for the locally finite map-type setting and [Kooshi's six-versus-seven roadmap](https://github.com/kooshi/hadwiger-nelson/blob/main/ROADMAP.md) for related local unit-circle conditions. The argument here concerns only the fixed dense-open sample and the specific hypotheses above.
