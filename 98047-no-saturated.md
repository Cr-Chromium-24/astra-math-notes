# No saturated 1-center or 2-center in the finally minimized 98047 sample

Fix the finally minimized purified representative for $98047$, as in [local finiteness of core cycles](98047-core-cycles-locally-finite.md). A **1-center** $p$ supports a simple robust cycle through 1 and a nontrivial $F_1$ component. A slot of an angular chart there is **active** if its exact list is $1j$ and $j\in S_p\cap\{2,3,4,5\}$. A full outgoing seam is the full connected component of $F_1\cap F_j$ containing such a slot arc. A 1-center is **saturated** if every generic six-slot chart there has three active slots. These must be the slots of a single parity.

**Theorem.** No 1-center is saturated. The same holds for 2-centers by simultaneously exchanging 1 with 2 and 4 with 5.

This does not yet exclude a chart with three active slots at some angles but not others. Nor is it assumed that supporting all five non-6 labels implies saturation in this mask.

## 1. The angular tests

Suppose $p$ is saturated. Each outgoing seam is a positive-length closed unit-circle arc shorter than $60^\circ$, with both endpoints on robust cycles using the literal pair, by [strict seam length](98047-strict-seam-length.md). There are finitely many seams, by local finiteness of the through-1 sites on this circle and uniqueness of the full common component for any incident companion and endpoint. At most two companions occur at $p$: each is missing as a robust neighbor of 1 by the common peripheral test at that slot, while a cycle through 1 needs two other non-6 neighbors.

Here are the rules for the [standalone replay](verify-98047-no-saturated.js). At the center and at a possible endpoint $q$, take all supported sets $S$ with connected robust graphs contained in $K_5+\{46,56\}$ having a cycle through 1. The angular lists are singles outside $S$ or pairs from that graph bound: the exceptional triple $456$ is absent by [no circular triple arc](98047-no-circular-triple-arc.md). Use the [strict-length angular tests, §2](98047-strict-seam-length.md) common to all sites: adjacent lists are disjoint with no $15,24,45$ against a 6-containing list, each robust edge has a common peripheral realization in each adjacent row, and each bilateral tangent set is nonempty. A singleton tangent hue is absent from the entire word and from the opposite site's supported set. If $6\in S$, no non-6 singleton tangent hue is allowed, by [the guard witnesses, §2](98047-minimal-closed-guard-saturation-and-rolling-arcs.md). Do **not** use the outside-$I$ restrictions for unit-separated endpoints here.

As usual identical row or word families at fixed support may be merged by graph union; this only relaxes fits and preserves every real cycle requirement. At $p$ keep only three-active words. Write $W$ for a word about $p$ indexed from $p\to q$, $V$ for one about $q$ indexed from $q\to p$, at the same angular offset. Use these tests, repeating the word pruning to stability.

1. Each word requires a partner at general offsets, with $W_m,V_{m+3}$ disjoint and avoiding the same $15,24,45$-versus-6 conflict. Indeed these slots are related by unit translation; choose a generic nonparallel bearing for transversality.
2. At either site the intersection of all adjacent unions over its remaining family is a set of guaranteed alternating hues. For any such common alternator the two centers agree in support by the [reciprocal switch](reciprocal-switch-single-hue.md).
3. Near the reciprocal bearings, require also that $W_0,V_0$ fit the opposite center's support and robust graph by closedness, and agree on the common alternators. A common alternator supported at both sites must be allowed both membership values there. Apply also the special local conditions in §§2 and 4 below.
4. A hue forced in all local pairs at slot 1 or 5 of one word is absent from the opposite center by transverse contact with the resulting through-arc. A hue forced at slot 0 cannot appear in any word about the opposite center, since its through-arc there forbids a transverse unit witness. Use both directions.

All these are necessary by dense simultaneous charts. A list fitting a graph means all its hues are supported and all pairs in it are robust edges. In particular a word family reduced at one spoke still contains **all** actual generic words of its center, not only those near that spoke.

## 2. Distinct full seams at a saturated center are disjoint

Distinct seams with the same companion are different connected components and cannot meet. Different companions cannot overlap on an open piece by the triple restriction. If two different seams with companions $j,k$ meet at $q$, they thus switch there, occupying opposite angular sides. The center supports all five non-6 hues by the companion count. At $q$ both $1j,1k$ are on robust cycles, and there is a through-arc in $F_1$ at $q$, so no word about $q$ can contain 1. In the local pairs of §1 require $W_0=1j$ or $1k$, with both possibilities represented; these are exact on generic charts on their respective open sides.

The first part of the replay gives the following counts. The endpoint candidates have already excluded singleton tangent hues in $12345$, all present at $p$.

| $jk$ | centers | endpoints | retained pairs | guaranteed hue at switch |
|---|---:|---:|---:|---:|
|23|21|13|18|4|
|24|30|14|17|3|
|25|17|16|10|3|
|34|20|16|9|2|
|35|17|21|18|2|
|45|30|19|32|2|

The replay verifies that in every retained pair each surviving $W$ uses **one** companion on all three active slots. The companion can vary with the word. Also the indicated hue, the least non-6 label outside $1jk$, alternates at $q$.

Rotate this switch about $p$ by $120^\circ$ and $240^\circ$. The same switch occurs at both rotated points by the one-companion property on each word, density, and closedness. Indeed on the two rotated open half-arcs the respective pairs are supported and exact on dense pieces, so neither full component can continue onto the other side. The same guaranteed hue therefore alternates at all three switch points. These are the vertices of an equilateral triangle of side $\sqrt3$, contrary to [the equilateral alternator gap](equilateral-alternator-gap.md). No agreement of phases at the three points was presumed.

## 3. Counting seams and exceptional endpoints

The hue-1 bit on the rim of $p$ alternates under a $60^\circ$ shift on generic charts. Its pure one intervals are exactly the interiors of the full seams: every generic 1 slot is active by saturation, and the seams are a finite disjoint family of closed arcs with exact pieces dense on each. Thus the endpoints form a finite set invariant under $60^\circ$ shifts. Count them in a $60^\circ$ interval with endpoints avoiding the set. That count $m$ is odd, since every endpoint changes the bit. The number $n$ of seams is $3m$. If $m=1$ each seam would have length $60^\circ$, impossible. Hence $n\ge9$, in orbits of three seams each under $120^\circ$ rotation.

For a fixed companion $j$, call an endpoint $q$ **ordinary** if its reciprocal unit circle sufficiently close to $p$, except at $p$, avoids $F_1\cup F_j$. At most four endpoints for that companion can fail this. The proof is [the cone bound, §1](81919-no-saturated.md), which uses only [opposite center cones](98047-double-arc-center-isolation.md): with $p=0$, the cone cut out by all signed $1j$ directions contains every limiting $F_1$ secant and every negative limiting $F_j$ secant and has width less than $\pi$. An exceptional endpoint supplies such a direction perpendicular to its radius, hence on one of at most two boundary rays. Each ray is perpendicular to at most two unit vectors.

## 4. Ordinary endpoints and their joint restrictions

The second part of the replay takes each of the 221 merged saturated center candidates separately. For each possible companion $j$, require a cycle at $q$ through edge $I=1j$. In §1's reciprocal local pairs require
$$
                  V_0\cap I=\varnothing,\qquad
                  W_0=I\quad\text{or}\quad 1\notin W_0 ,
$$
with both alternatives for $W_0$ represented. The first condition is ordinariness. The second follows from disjointness and finiteness at a saturated center, with the full seam on one side of the endpoint and a genuine angular gap to the next seam on the other.

For each surviving endpoint state $r$, record its guaranteed alternating set $H_r$, support $S_r$, and surviving **center** word family $\mathcal P_r$. To permit both ends $r,s$ of the same seam to be ordinary, require
$$
                 H_r\cap H_s=\varnothing,\qquad
                 \mathcal P_r\cap\mathcal P_s\ne\varnothing .
$$
The first follows from strict length and the [one-hue unit gap](one-alternating-hue-unit-gap.md). The second holds because the actual center words, including all rotations, lie in both families. Compute the guaranteed alternating set of their intersection and recheck reciprocal support agreement with each endpoint. This permits repeats among endpoint state indices and does not require the two local offsets to coincide.

There are 35,401 center–companion–endpoint trials and 403 survivors. The disjoint-mark test leaves 10 ordered endpoint-pair trials; the joint center-word test and reciprocal support checks leave 6. All 221 center candidates fall into the following successive classes:

* **219 candidates:** No companion can have a seam with both ends ordinary. Each seam thus uses at least one exceptional endpoint, so at most eight seams are possible, contrary to $n\ge9$.
* **One more candidate:** There is only one possible companion, and every ordinary endpoint alternates in hue 2 or 3. For either hue there are at most six such points on the unit circle, by pairwise distance at least one. At most $12+4=16$ endpoints are possible, fewer than $2n$.
* **Last candidate:** Only companion 5 can have both ends ordinary, and each center word uses at most one $15$ slot. At most four seams can have a companion other than 5, since there is at most one such companion and each of those seams uses an exceptional endpoint. But at most $n/3$ seams have companion 5: in each orbit of three, a generic common chart inside the three rotated seams sees their three active labels simultaneously. Thus $n\le4+n/3$, impossible.

This contradiction excludes saturation. The proof has not used an assumption that the two endpoints have active successors.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
