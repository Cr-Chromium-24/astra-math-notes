# Every exterior tip of a strict triangle is matched

The following reduction does not use the exact-matching and exact-path exclusions. Use the fixed jointly terminal no-four–five setting of the audited strict-triangle exterior theorem. At a site, matched means that two disjoint active pairs occur. Let W be an exterior tip to a strict triangle (the three input five-lists are distinct by the audited result). **W is a matched five-site.** The earlier rules already make it exactly fifth order, and if it repeats a parent's list the equal-tip spanning fork makes it matched. Here the target W differs from both strict parents.

## Hypotheses and first model

The ordinary active-degree bound at a five-site is at most two. A graph with no disjoint edges and this degree bound is empty, a single edge, two incident edges, or a triangle on three hues (with other supported hues isolated). Indeed any two edges must intersect; if three are present, their pairwise intersections either all coincide, giving prohibited degree three, or give the triangle. The checker enumerates these four exact graph forms, including the empty case. It does not assume a Hamiltonian robust graph at an unmatched site.

Use the already audited three inner rows and the same parent true-cut menus as the separate exact-matching overlay: inherited radial signs from the old triangle, possible tangent branch of a new actual cut, and exact activations when guaranteed. Indicative known cut pairs must be active in the candidate exact graph at W. The two strict parents supply whole local support sides at W; each open quadrant must have an admissible color. For W=e₁₂₀ the actual parent arms give color exclusions in translated columns at W-row slots 5 and 0 with the confirmed phase signs from the no-full result. We use no W-row variables and do not need the arms to be exact for those column exclusions. The five-mask at W bounds its four close cofinal lists. No generic punctured low list among the four at W may contain a proposed active pair of W.

## Disallowing extra robust pairs, without knowing W's robust graph

Every color pair in a cofinal generic list near W is robust at W, because the pair occurs on nondegenerate open subarcs arbitrarily near W. Apart from excluding the proposed active pairs, the first model does not prescribe which pairs are robust. The only added test is the genuine tangent argument proved in strict-outer-active-path-tip-overlay-v1.md, applicable with any exact active graph at W:

* If a possible robust pair at W crosses the opposite full sides supplied by a strict parent X, a common limiting direction is tangent to Γ_X. At least one member is retained by the other strict parent Z, fixing which of the two nonperpendicular signs relative to Z can occur; conflicting roles of two retained members also rule it out.
* If one member occurs on an actual cut arm at X, its only possible tangent sign at W toward Z is the arm's sign for an inside member, and its reverse for an outside member. This follows from strict true inside/outside distances to the arm's endpoint and the fixed interior arm point, not from a true germ at W. A mismatch rules out robustness.

The checker simply adds every such impossible robust pair to the list blocked in the four W cofinal slot domains. There is no connectedness or degree realization test of an unknown positive robust graph.

## Replay and scope

Run [strict-outer-unmatched-overlay-v2.js](strict-outer-unmatched-overlay-v2.js) with the frozen audited strict-triangle-outer-v3.js filename. The actual output is `{"inputProfiles":38,"beforeTangent":16,"afterTangent":0,"byEdgeCount":[0,0,16,16]}`. The number 16 counts normalized **inner feasible profiles** before the extra tangent exclusion, not realized W-configurations. The pre-tangent candidate forms include both two incident active edges and a triangle (the final vector counts input profiles admitting each candidate edge count, so counts overlap). An early first-solution diagnostic found only the two-edge menus but was not an exhaustion of positive candidates. Every unmatched form is excluded by the zero final count. Do not use incomplete scratch .js v1.

If this and the independent exact-matching overlay both pass audit (in addition to the exact-path and older exterior results), then every exterior W is matched and has no active isolate: the old robust Hamiltonian result embeds its active graph in a pentagon, so matched-with-isolate means precisely exact matching or exact path plus isolate. The older exact-fork exclusion then gives a spanning active path at W. This consequence concerns exterior tips of existing strict triangles in the fixed component, not all high five-sites.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
