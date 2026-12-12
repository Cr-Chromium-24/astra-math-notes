# No saturated active center in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the purified dense-open $81919$ sample, [nodes](81919-recursive-successor.md), and the incidence convention and saturation definition of [disjoint outgoing seams](81919-disjoint-outgoing.md). A saturated active center would have three active slots in **every** generic six-slot chart.

**Theorem.** No active center is saturated. In particular every active center supports **exactly four non-6 labels**, has a **unique** outgoing companion $j$, and the two other supported non-6 labels are precisely the two robust neighbors of 1 there. Support of 6 is not excluded.

The proof uses a bound on special endpoints that also applies without saturation. A three-active chart at some but not all angles is not ruled out.

## 1. At most four exceptional endpoints per companion

Translate an active center $p$ to zero. Fix an outgoing companion $j$ and put $I=1j$. At each $I$-seam endpoint $q$, examine the reciprocal circle $S(q,1)$ near zero. Call the endpoint **exceptional** if there are nonzero points there in $F_1\cup F_j$ arbitrarily close to zero; otherwise call it ordinary.

For every exact open piece on every full $I$-seam at zero, use its sign $\sigma$ from [center isolation, §2](double-arc-center-isolation.md). Form the closed convex cone
$$
         K_j=\bigcap_{u}\{v:\sigma(u)u\cdot v\le0\},
$$
where $u$ ranges over the unit vectors in those pieces. The cone contains all limiting secant directions of $F_1$ at zero and the **negatives** of all limiting secant directions of $F_j$. This is the full two-hue cone assertion, not just a statement about the connected components through zero.

The cone contains a nonzero vector and is contained in a sector of width strictly less than $\pi$, already by using two nearby distinct vectors in a single exact piece. Thus it has at most two boundary rays, including the case of just a ray. At any endpoint $q$, taking a sequence of exact vectors tending to $q$ and a fixed-sign subsequence gives a supporting inequality $\pm q\cdot v\le0$ on $K_j$. If the endpoint is exceptional, the reciprocal circle gives a unit limiting secant perpendicular to $q$ in one of the two hues. That secant or its negative belongs to $K_j$, hence lies on a boundary ray. Each boundary ray is perpendicular to at most two unit vectors. This proves the four-endpoint bound.

There are at most two outgoing companions in total. A cycle through 1 needs two robust neighbors, the only possible neighbors are $2,3,4,5$, and all outgoing companions are supported but are not robust neighbors. Hence there are at most **eight** exceptional endpoints at one center.

## 2. A saturated center would have a full seam with two ordinary ends

By [disjoint outgoing seams](81919-disjoint-outgoing.md), a saturated center would have at least **nine** full seams and all endpoints are distinct. The bound of §1 gives a seam with two ordinary ends. Fix this seam and let $I=1j$ be its label pair.

**Claim.** At each ordinary end $q$ of this seam, at least **two of the three** labels in $\{2,3,4,5\}\setminus\{j\}$ alternate on the circle about $q$.

The [standalone replay](verify-81919-no-saturated.js) proves the claim with the angular tests of [disjoint outgoing seams, §2](81919-disjoint-outgoing.md). Here are full details of the changes. Take all connected robust graphs with a cycle through 1, applying the same preliminary row and bilateral tangent tests and equal-family mergers. At $p$ retain only three-active words and require some word using $I$. At $q$ require a robust cycle using the literal edge $I$; allow active and inactive ends. When filtering either family at fixed support, identical remaining word families can again be merged by union of the graphs, which only relaxes the fits. A singleton tangent hue must be absent both in the word and in the other site's support.

For $W$ indexed from $p\to q$ and $V$ from $q\to p$, repeat to stability:

1. Every word has to admit an opposite-center partner at general simultaneous offsets with $W_m\cap V_{m+3}=\varnothing$ at all six indices. The sites at the same absolute bearing are unit translates, giving transverse noncontact off two parallel directions. Form the guaranteed alternator masks by intersecting adjacent unions over all remaining words at each site. A common alternator must agree on support at the centers by the [reciprocal switch](reciprocal-switch-single-hue.md).
2. Near the reciprocal bearings also require $W_0,V_0$ to fit the opposite supports and robust graphs by closedness, and to agree on common alternators. A common alternator supported at both centers has to admit both bearing values. Require
$$
 V_0\cap I=\varnothing,\qquad
 W_0=I\quad\text{or}\quad 1\notin W_0,
$$
with both $W_0$ alternatives represented. The first condition is exactly ordinariness. The second holds because the seam is bounded by a change in the hue-1 bit, with exact $I$ on all generic interior charts near that end. In particular there is no outgoing companion switch at the end.
3. Intersect the local possibilities at each index $0,1,5$ separately. A forced hue at an adjacent index $1,5$ is absent at the opposite center by transverse contact with a through-arc. A forced hue at index 0 cannot occur in any word about the opposite center, again by transverse contact with the resulting through-arc. Apply both directions.

Here are the counts up to the exchanges $2\leftrightarrow3$ and $4\leftrightarrow5$. The terminal candidates are counted after the singleton rejection against $S_p$.

| $I$ | $S_p$ | center candidates | terminal candidates | surviving pairs | fewer than two required marks |
|---|---|---:|---:|---:|---:|
|12|1234|1|94|1|0|
|12|1245|1|93|1|0|
|12|12345|80|79|32|0|
|12|12346|2|92|4|0|
|12|12456|2|93|2|0|
|12|123456|134|77|129|0|
|14|1234|1|111|3|0|
|14|1245|1|165|2|0|
|14|12345|64|106|72|0|
|14|12346|1|103|3|0|
|14|12456|1|161|4|0|
|14|123456|112|98|176|0|

This proves the claim.

## 3. Contradiction and structural conclusion

The two ends alternate a common hue by the claim. Their distance is strictly less than one by [strict seam length](81919-strict-seam-length.md), contradicting the [one-hue gap](one-alternating-hue-unit-gap.md). Thus there is no saturated center.

A center with all five non-6 labels would be saturated by the disjoint-seam theorem, and fewer than four are impossible by the cycle and missing outgoing edge. With exactly four the two other neighbors of 1 are forced and the active companion cannot vary. These are necessary conditions in the prepared sample; they need not hold after enlarging the closed lists.
