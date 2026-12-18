# An equal-list exterior tip activates a spanning fork

In the same fixed joint ordinary/binary/witnessed-triple/triple-core terminal no-four–five high component, take a strict unit triangle with pairwise different five-lists, in the sense of the audited triangle result. Let W be its exterior high tip across an edge. **If W is five and has the same list as either parent of that edge, then its active graph contains two incident edges and a disjoint third edge using all five hues.** This does not say that W has exactly these three edges. In particular, if the active graph of W has an isolated hue, W cannot have the same list as either strict parent. Both unequal edges are then retained in the same component D, since the other strict parent is a high primary for each. This includes exact matching with an isolate; it does not exclude an active graph merely containing two disjoint edges.

Use [the one-ended retaining-activations argument](one-ended-strict-retaining-activations-v1.md) for the equal parent. It supplies exactly two distinct genuine robust cuts of the equal parent's pentagon, both active at W; no fan is assumed at W. For the other parent use the component-role argument of that same note. Each of its shared true hue components has one strict role, which is constrained by any recorded inner arm. When an opposite-role edge is the middle edge of the shared robust four-path, it produces an exact activation at W: the W-private outsider of the source is nonrobust to both cut colors, so no outsider triple is possible, and a central triple is excluded by the same one-ended J argument. The four rows below have the source private hue equal to its active isolate. We do **not** assume the general existence of a shared cut for a strict source omitting that isolate; here the inherited role bits force it in the displayed menu.

The new geometry needed to read the cut roles is precisely [the inherited-role lemma](strict-reflection-exit-inherited-roles-v1.md). At either parent, the old arm across the shared edge reverses its sign when compared to W instead of the opposite interior vertex; the old arm on the other old edge keeps its sign. Every new true cut into Γ_W must have the same role bit with respect to both old axes for every hue retained on those comparisons; two new cut arms have different sign bits. These signs hold for true components, not for arbitrary same-side support at the source. Full support at W is inferred only from actual strict component points.

## Exact four-row extraction, not a re-exhaustion of new charts

Run [strict-outer-equal-fork-overlay-v1.js](strict-outer-equal-fork-overlay-v1.js) with the audited strict-triangle-outer-v3.js filename as its argument. It reuses its whole feasibility solver, changing only the target exterior tip's wildcard mask to one of the two parent five-lists. The other two exterior masks remain unrestricted. Normalize the checked edge to OQ, with O,P,Q as in v3. There are four surviving profiles. The small overlay then enumerates the at-most-32 possible component-role assignments on the shared hues at each parent, applies the preceding sign rules, and records only the activations warranted by equality or a middle cut. It repeats no other geometry-to-row modeling.

Digits denote the corresponding unordered hue pairs. The bit integer is the original checker's three-edge radial flip parameter.

| Missing hues at O,P,Q | Missing at W | Flip | Forced from O | Forced from Q |
|---|---:|---:|---|---|
| 5,1,0 | 0 | 3 | 23 | 34,15 or 24,15 |
| 5,2,3 | 5 | 4 | 01,23 or 23,04 | 14 |
| 5,3,2 | 5 | 4 | 23,04 or 01,23 | 14 |
| 5,4,0 | 0 | 1 | 23 | 12,45 or 45,13 |

In each option the displayed three distinct edges have degree multiset (1,1,1,1,2), so they form a two-edge path and a disjoint edge, covering all five hues. The extraction does not classify tips whose five-lists are different from both parents or full tips. The statement applies to an exterior tip of an already strict triangle, not to an arbitrary high primary of the initial strict edge if its third vertex is nonstrict.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
