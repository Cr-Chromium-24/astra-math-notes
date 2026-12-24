# No geometric unit edge can cross the two universal leaf-key pairs

Prior notes: [no marked crossing](three-high-cores-no-cross-leaf-keys-no-p4.md) [all-pin neutrality and rhombus chart](two-high-cores-full-signed-neutrality.md), [two-ring pair geometry](two-ring-pair-threshold.md), and [mandatory triple exclusion](five-rings-no-mandatory-triple.md).
**Theorem.** In the exactly-two-high-core, two-low-component residual, where each component is a two-leaf bridge/triangle chain, let A and B be its two disjoint own universal high key pairs. No geometric unit edge joins a key of A to a key of B. This conclusion is stronger than the previously established absence of marked key memberships across opposite leaf rings: it concerns geometric distances even for unmarked edges. An internal geometric unit edge in one own key pair is not ruled out here.

Dependencies already audited: the compatible-choice assignment to two high cores, distinct physical common triples T₁,T₂ with union K=A∪B; no marked cross-key memberships; and the unit three-sum description of cross contacts between two circles, including P4 and C6 equality relations. We use a standalone exact finite screen, [verify-cross-unit-leaf-keys.js](verify-cross-unit-leaf-keys.js), comprising 16 free Boolean contact bits. The geometric proof treats physical identities and marked-vs-geometric edges explicitly.

## 1. Only two compatible choices per pair of opposing leaf rings

The geometric unit-independent triples T₁,T₂ cover all but at most one of the six physical pairs of K. If the one geometric unit edge is a–b with a∈A,b∈B, label the other keys a′,b′. Then the triples are necessarily

    T₁={a,a′,b′},        T₂={a′,b,b′},

the only independent three-subsets of K. The all-four-key union is not geometric independent. Each opposing marked leaf ring contains its own two keys and three nonkeys, with no cross-key members. Each opposing choice of one leaf on each side has compatible certificates assigned to both clusters; all its compatible choices contain one of the respective triples.

To contain T₂ requires selecting B={b,b′} on its side, and a′ and some nonkey x on the A side. This x must be nonunit from a′ and both B keys. Conversely any such x gives that compatible choice. Thus each A-side leaf has a nonempty candidate x pool, independent of the choice of opposite leaf. Each B-side leaf analogously has a nonempty candidate y pool, of its nonkeys nonunit from b′ and both A keys, for the T₁ choice.

Any such x and any such y must be geometrically unit-separated: otherwise the selectable pairs {a′,x} and {b′,y} would be compatible, with only two physical keys. This reasoning also excludes x=y, since identity is nonunit. Within either side the pools for its two leaves are disjoint because the intersection of same-side leaf pin sets is the two universal keys. Each side's combined candidate pool therefore has at least two distinct points, all geometrically unit to every candidate on the other side. The two-common-apices bound makes each combined pool have exactly two sites. Thus there is exactly one x or y per leaf.

Fix a pair of opposing leaf rings and label them a,a′,x,r,s and b,b′,y,t,u. Their exactly two compatible labeled pair choices are

    (a,a′) with (b′,y);     (a′,x) with (b,b′).

This remains an exact statement even if unselected nonkeys on opposite rings coincide. Any compatibility containing T₁ must use both A keys and b′ plus its sole selectable y, and the corresponding assertion holds for T₂. No other compatible physical union is allowed.

## 2. Exact abstract contact screen

Use the geometric (not necessarily marked) unit graph inside each ring and across the rings. Label the five directions on the A ring by their physical points relative to its center c, and on the B ring by d minus the physical point, where d is its center. All are complex unit directions. The following finite relaxations overinclude every actual geometric configuration:

- The cross graph has maximum degree two; each component is an isolated point, an alternating path on at most five vertices, or an alternating six-cycle. These are the audited unit-direction three-sum consequences, and physical identities on opposing rings do not identify vertices in this deliberately labeled cross graph.
- On each shore the same-ring geometric unit graph is a path forest with maximum degree two, because angular steps are ±60° and five sites cannot contain a full hexagon. In addition, neither an internal nor a cross pin can be simultaneously unit from both keys on any shore: their two geometric common unit neighbors are already its two same-side low leaves, not high pins.
- The prescribed cross unit pairs are a–b and x–y. Seven other cross pairs are prescribed nonunit: the other three key-key cross pairs, x to both B keys, and y to both A keys. Therefore only 16 cross contact bits remain unassigned.
- Every A-side pin other than a′ has positive cross degree, and every B-side pin other than b′ likewise. For example, deleting mandatory pin a′ from its five-ring leaves an incompatible 4+5 pair of rings. If a remaining small-shore pin were cross-isolated, it could be matched to a same-ring nonunit partner among the other three (internal unit degree at most two). At most two opposite pins would then be forbidden and the surviving three contain a geometric nonunit pair. This gives a compatible choice, a contradiction. The argument on the other shore is symmetric.
- Internally a–a′ and a′–x are nonunit, as are b–b′ and b′–y. For each labeled pair-pair with no cross unit edge, except the two exact prescribed compatible choices, at least one of those two pairs must be internally unit. This logical clause includes every case even when some labeled pins happen to be the same physical non-key on opposite shores, since the compatibility test is exactly vanishing of all geometric unit edges among the chosen labels.

The verifier enumerates the 2^16 cross masks. It first checks the degree, forbidden-common-key-neighbor, and isolation conditions, then the cross component conditions. For each remaining mask it imposes all internally forced edges arising from clauses whose other term is a known internal nonunit. It then checks whether the other clauses can be covered by internal edges, branching on the two terms of each unhit clause and rejecting any added edges that violate the internal graph conditions. All those internal graph conditions are hereditary under removing edges; therefore a true realization always supplies a branch that is retained. The search stops adding edges when every clause is covered; any further unneeded edges can only narrow the geometric set. Counters after the successive screens are

    1806, 821, 55, 6.

The final six cross row masks (B pin order b,b′,y,t,u, and A row order a,a′,x,r,s) are

    [17,8,20,10,5], [9,16,12,18,5], [17,8,20,5,10],
    [1,24,4,18,10], [9,16,12,5,18], [1,24,4,10,18].

They admit 57 stored minimal-by-branch internal edge-pair completions in total (this count need not count every possible internal supergraph). In each mask the component containing a′,b′ is either an alternating four-vertex path with them as its endpoints, or an alternating six-cycle with them at cyclic distance three. The script checks this directly, as well as the row masks and replay counts. No floating point, heuristic timeout, solver uncertainty, or assumption of unit-induced markedness contributes to rejection.

## 3. Distinct opposite leaves are impossible

The geometric unit three-sum rules give equality of the endpoints' direction labels in the four-vertex path, or equality of opposite direction labels in the full cross hexagon. Indeed a full cross hexagon represents two copies of a three-element direction set with equal-label pairs omitted; opposite vertices have the same direction. The four-vertex path is either an induced four-vertex path in such a hexagon, with equality of its endpoints, or the repeated-direction path from a summand multiset {p,p,q}, whose endpoints are both q. The degenerate summand case containing the center displacement itself leaves only matching edges because neither center is a pin, so cannot affect these two cases.

Consequently in every retained mask the directions satisfy a′−c=d−b′, that is,

    d=a′+b′−c.

For a **fixed** A leaf c, the marked key a′ is the same and the opposite universal key b′ occurs at both distinct B leaves. Applying the equality to each opposing leaf forces the same center d twice, impossible. This excludes the geometric cross-key unit edge. There is no inference about the whole-plane six-colorability question.

*AI-assisted research, independently checked; not peer-reviewed.*
