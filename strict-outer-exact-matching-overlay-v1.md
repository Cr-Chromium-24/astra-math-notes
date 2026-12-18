# A strict triangle has no exact-matching exterior tip

Use the same fixed jointly ordinary/binary/witnessed-triple/triple-core terminal sample, no-four–five high component, and strict input triangle as in the audited exterior result. Suppose W is an exterior tip. **Its active graph cannot consist of exactly two disjoint edges and an isolated fifth hue.** This does not prohibit a matching as a subgraph of a larger active graph. It does not use the separate tangent overlay for three-edge paths.

The audited results make W exactly fifth order. If W repeats a strict parent's five-list, the equal-tip fork requires at least three active edges, already impossible. Thus W differs from both parents; normalize it to W=e₁₂₀ across OQ, with the strict input vertices O=0, P=e₀, Q=e₆₀. The other exterior masks stay unrestricted.

## Candidate rows before the two final filters

Use the original audited exterior v3 checker on the three existing rows. Enumerate the W missing hue and a perfect matching on four of its five supported hues; the fifth is the isolated hue. For each strict parent enumerate only the shared true component roles and its new actual cut arms, exactly as in the one-ended retaining-activations and inherited-role notes. Old arms constrain the predicted roles toward W. A new actual arm has compatible common sign toward the two other original vertices on all defined roles of its pair. Distinct new cuts must use different branches. A cut exists if the strict parent’s omitted hue is active (this does not assert a cut if the omitted hue is its isolate). A middle cut, or a cut with outsider excluded by one already known full side, is forced exact at W and must be one of the proposed active pairs. If the omitted hue is active and two cuts occur, its strict direction arc of length less than 180° cannot reach both opposite branches; at least one of the two cuts is therefore exact and we allow either choice unless one is forced.

Use the candidate five-mask for the four cofinal old-rim lists near W. Each proposed active pair of W is forbidden in those punctured low lists by the prepared triple corollary. There is no enumeration or assumption of any robust graph at W.

## Two additional necessary filters

1. **Availability of all four quadrants at W.** Every color retained by a strict parent is confined near W to the full closed side of that parent's circle determined by its actual off-circle component at the parent. This comparison does not require an attached component at W. Each open quadrant of the two transverse circles must admit a color of W whose known roles match the quadrant. A hue missing at one parent is unrestricted for that comparison alone. This availability test is weaker than assigning the colors or asserting that an admissible quadrant is realized by all candidates.
2. **Real-arm columns.** As in the audited no-full exterior overlay, the known actual common arms on Γ_W near O and Q give compulsory pairs in W-row slots 5 and 0 on their specified phase sign. The positive tangent there has role bit 1 toward Q at O and role bit 0 toward O at Q. Thus the corresponding O and Q translated columns both avoid those two arm colors by the transverse unit-chord test. The arm need not have an exact two-list for the column restriction. No other W-row variable or tangent restriction is added.

## Reproduction

Run [strict-outer-exact-matching-overlay-v1.js](strict-outer-exact-matching-overlay-v1.js) with the audited strict-triangle-outer-v3.js filename. It prints `{"inputProfiles":38,"byMode":[20,4,16,0]}`: the entries are the numbers of normalized inner profiles surviving the specified matching feasibility tests (basic conditions only, quadrants only added, arm columns only added, both added). The positive entries are candidates of a necessary model, not realized configurations. Both conditions are necessary in an actual sample and the combined count is zero. This is an exterior-tip result for an already formed strict triangle, not a general exclusion of exact matching on unequal edges or high triangles outside this setup.

---

AI-assisted proof for [the plane unit-distance coloring problem](https://www.erdosproblems.com/508). Independently checked; not peer reviewed.
