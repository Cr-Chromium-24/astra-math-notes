# A one-active four–six edge cannot have two different single-outsider primaries

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Fixed-sample statement

Use the proper dense-open six-label model, closed supports Fᵢ, lists S, unit circles Γ, and robust and active pairs of [Deleting an active pair, §1](active-pair-deletion.md). Suppose Y=0 and X=e₀ are unit neighbors with S(Y)=1234 and S(X) all six labels. Here e_t denotes the unit vector of bearing t in degrees; juxtaposition denotes sets. Write k,m for the labels absent at Y and P=12, Q=34. Assume:

* P is the only active pair at Y.
* At X the two-sector rule of that note holds for the active pair Q whenever Q is active.
* At Y the following split of 1 is forbidden: on a sufficiently small closed disk about Y, F₁ admits two compact pieces with targets 3,4 covering it, meeting only at nonsingletons carrying both targets. At each nonsingleton point of either piece the corresponding target is already present.

The last condition forbids particular supported-interface data from [the local moves, §1](dual-four-six-2-local-moves.md), here at order four. Its source 1 has two nonparallel unit witnesses in the configuration below. The same local proof there works at order four with the interior order bound three instead of five, since that move adds labels only at old singletons, at most one there. We do not perform either local move in this argument.

**Claim.** The two common unit neighbors U=e₆₀,V=e₃₀₀ cannot have lists k12 and m12 respectively.

There is no high-graph component hypothesis. In particular the claim does not require an exclusion of other four-, five- or six-sites, or any previous selection of the edge. It is conditional on the displayed fixed-sample assumptions; the existence of a replacement sample satisfying a preparation rule does not transport the configuration.

## 2. Local facts

Let Wⱼ=e_{60j}, uⱼ=e_{60j+t}, yⱼ=Y+uⱼ and xⱼ=X+uⱼ. Sample generic t where the indicated lists are locally constant, a dense open set by closedness. Use the same notation for points and their lists. Neighboring slots on a circle and corresponding slots in the two rows are disjoint by transverse unit chords. Every xⱼ needs at least two labels, since a singleton cannot face X. Use the elementary tools of [Deleting an active pair, §2](active-pair-deletion.md) and [the contact tools, §§1–2](equal-four-1-contacts.md), in particular nonstraddling and complementary coverage for robust triples (exact three-label sites with all three robust pairs).

Any generic yⱼ omitting the two outsiders is P. Indeed a singleton is impossible against Y, and a four-label arc leaves no hue for a tangent sector at Y. A triple arc gives robust triples with complementary-covered circles. At Y each such circle must locally have the fourth central label throughout, since the outsiders are absent nearby, impossible against X for an arc point off the XY axis. Thus a central-only generic slot is an exact active pair at Y, as claimed.

Assume U=k12 and V=m12. On Γ_X neither 1 nor 2 can pass through U (be supported throughout an open arc containing U) because Y is a transverse witness. Thus each of k1,k2 occurs as an exact pair on generic samples arbitrarily close to U: near U the x₂ slot has at least two labels, and each of 1,2 must separately be absent arbitrarily close. In particular these pairs are active at X and robust at U. Also 12 is robust at U by the low-switch shift: take open k points arbitrarily near X; their circles have short arcs arbitrarily near U running from a two-label ball for k1 to one for k2. The arcs avoid k and have a compulsory 1 and 2 respectively at the ends. They meet the two-list 12 by connectedness, hence a robust 12 edge there by local robust-graph connectedness. Take limits. Thus U is a robust triple; likewise V is robust and m1,m2 are active at X.

## 3. The opposite slots

The label k passes through U on Γ_X. Otherwise x₂=P on open intervals arbitrarily near U. Then x₃=Q there by adjacency and the absence of the outsiders near Y. Both P and Q would be active at X, as well as k1,k2,m1,m2. Deleting Q from the robust graph at X then leaves at least three components: 1 and 2 are isolated, and k,m remain. This violates the two-sector rule. Similarly m passes through V on Γ_X.

Thus k is barred at W₂ by the transverse unit chord to U. The pair P cannot be robust at W₂: on Γ_{W₂} near U this would make k compulsory, since without it only 1,2 would be available, with singletons and the pair-only ball both prohibited. That would give a through-arc in k at U against X. It follows that m passes through W₂ on Γ_Y: any generic y₂ missing m arbitrarily near W₂ would yield robust P there by §2. Thus m is barred at W₃. Likewise k passes through W₄ on Γ_Y, barring k at W₃.

Consequently y₃=P on all sufficiently close generic samples and x₃=Q by the translated column. In particular Q is active at X, and its through-arc at Y excludes Q in opposite vertical punctured sectors at X. The remaining robust graph at X has no edge between P and E=km, by the four activations in §2. The two-sector rule forces one sector to use P and the other E. Indeed apply it at an interior exact Q radius sufficiently near the direction of Y to put both its tangents in the indicated sectors. Each vertical sector is confined to one group by robust connectedness and local absence of crossing edges. Reflect and exchange k,m if necessary so the upper sector uses P.

## 4. Two one-sided binary arcs

Both 1 and 2 have a true upward arm from X on Γ_Y, by the central-only slot rule. Thus near U their supports are inside the closed disk of X and near V outside the open disk, by nonstraddling. For example the upward arm has points strictly closer than one to U, and starts at X, so a point of the same closed hue near U cannot be strictly farther than one from X.

For positive t, y₁ lies outside that disk and y₅ inside, so they give k and m arms respectively from U and V. The m arm near V enters the open disk of X, so F_m near X is inside the closed disk of V. Likewise F_k near X is outside the open disk of U.

Consider the right arm r(t)=U+e_{300+t} for small positive t, starting at X with direction 30°. This lies strictly outside the disk of V, and k is absent by the tangent gap from k through U on Γ_X. Thus it misses E and is Q-covered by the robust triple k12 at U. Likewise the left arm l(t)=V+e_{60+t}, direction 150°, lies strictly inside the disk of U, misses m by the gap at V, and is Q-covered without E.

Choose a unit vector n very close to horizontal pointing right, so X−n is in the interior of an exact Q interval on Γ_X near Y (not Y itself). Two sufficiently near points of F₃,F₄ with the same projection on n must coincide, by [the projection comparison, §2](active-pair-deletion.md).

For each sufficiently small signed nonzero c take the line n·(p−X)=c. Near X it crosses from the E sector below to the P sector above along a segment of length O(|c|), by taking n sufficiently close to horizontal. At the last E point on this segment Q is present: otherwise either only E occurs locally, or a robust edge between P and E is needed. For c>0 this point differs from the point of the right arm with projection c because the arm misses E. Thus that arm point cannot have both 3,4 by the projection comparison. Likewise for the left arm at c<0.

Each arm therefore carries a single constant member of Q, by connectedness. They are different since the arms give opposite strict comparisons to Y, which carries both. Name the right one 3 and the left one 4.

## 5. The split at Y

Near Y the closed support 3 lies outside the open disk of X and 4 inside the closed disk, by those arms. The through P arc at W₃ on Γ_Y excludes both 1,2 in vertical punctured sectors at Y. Hence all sufficiently near 1 points other than Y split by the vertical line into two closed angular pieces: on the left 4 is absent, and on the right 3 is absent (use the uniform nonvertical margin). The pair 12 is locally nonrobust by activation at Y. Therefore any nonsingleton in 1 on the left also carries 3, and on the right also 4, by robust connectedness there. Taking Y in both pieces gives the forbidden split, with nonparallel witnesses U,V for 1. This proves the claim.

---

**Publication note.** This AI-assisted hand proof has not been peer reviewed.
