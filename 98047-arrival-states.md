# Charged arrival states in 98047

Work in the finally minimized 98047 representative. The [two-slot bound](98047-no-three-active.md) supplies (H) in [indefinite core succession](98047-conditional-arrival.md). Fix one of the resulting forward cones with a parent for every site; the first parent need not itself belong to that cone. Exchange $1,2$ and $4,5$ if necessary so the carried hue is 1. An **arrival** below is a vertex with a parent. Every outgoing full seam has an active endpoint, and all such active endpoints are again arrivals. An endpoint which is not a vertex is called inactive.

A site is marked if any hue alternates about it, on dense open angular charts under a $60^\circ$ shift. Otherwise it is plain.

**Proposition.** The arrivals fit the seventeen rows below. Every arrival supports exactly four non-6 labels. Its unique possible active pair is $I=1j$; let $J=kl$ be its complementary two supported non-6 labels and $b$ the missing non-6 label. Neither $I$ nor $J$ is robust at the center. There are nondegenerate connected compact sets through the center in each of $F_1\cap F_k,F_1\cap F_l$.

An arrival is marked if and only if it alternates $b$. A plain arrival has a chart with **two active slots**, an exact $J$ slot and all five non-6 labels represented. For each of the four supported non-6 labels individually, all its limiting secants at this plain site lie in a strict open half-plane. All inactive endpoints are marked.

These are statements about the chosen representative; no absolute bound on walk lengths or exclusion of the entire mask is asserted here.

## 1. Four further deletions

Use the [standalone replay](verify-98047-arrival-states.js). The initial enumeration, word ordering and merging are unchanged from the [succession replay](verify-98047-conditional-arrival.js). Indices are zero-based before deleting empty capped families. Of the 29 viable source rows, the eight possible failures of succession (indices 28, 47, 64, 65, 268, 279, 280, 283) were all excluded as arrivals in §3 there.

Write
$$
 R(S)=\bigcup_{i\in S} R_i,\quad R_4=13,\quad R_5=23,\quad
 R_6=12345,\quad R_1=R_2=R_3=\varnothing .
$$
These are required unit witnesses from [leaf minima](98047-alternate-leaf-witness-core-overlap-veto.md) and [guard saturation](98047-minimal-closed-guard-saturation-and-rolling-arcs.md). Thus delete any word whose bilateral tangent test has a singleton hue in $R(S)$. This restriction is on a genuine **sector** in both directions, so one can choose a through-line transverse to any particular witness. A fixed single through-arc alone would only forbid transverse witnesses.

* Index 11 has $S=1234,I=12$. Deleting words with singleton 3 reduces the family to 34 words. Rerun the paired tests of [succession, §2](98047-conditional-arrival.md), with all original possible end states, using this smaller family only at the source. For the two choices $h=1,2$ there are respectively 4 and 7 possible individual ends; in either case there are **zero** compatible pairs. Require disjoint endpoint marks, the cross-end through-arc test, and a common source word displaying 12.
* At indices 75 and 290, every remaining word with slot zero $15$ has a $15:2$ adjacency and a $45:2$ or $46:2$ adjacency, in either order. There are 13 such words per row. At 285 there are six such words, all exhibiting $15:2$; here the support is $13456$ and the union graph lies in the two triangles $134,456$. The [cut-block lemma and its two applications](98047-cut-block.md) exclude all three rows.

On the inactive side, among all original states, 132 have nonempty families after deleting singleton violations of $R(S)$ and keeping only words with **zero** active slots. Each family has a nonempty intersection of its adjacent-union masks, proving the inactive-end assertion.

## 2. Charged continua and the antipodal prohibition

In each remaining row there are four non-6 labels and only one possible active pair $I$. The union graph lacks both $I$ and $J$, and its only possible edges at 1 are $1k,1l$. Both must therefore occur on the actual robust graph, by the cycle. The [literal endpoint charge lemma](98047-literal-endpoint-charge.md) gives the two asserted continua through the center, since an arrival is a full seam endpoint and the actual degree there is two.

Translate the center to zero. On any exact $J$ open slot, choose an interior unit vector $u$. For either hue $a\in J$ no limiting secant of $F_a$ can have zero projection onto $u$: such a sequence would strictly straddle the slot arc, violating nonstraddling. Choose unit limiting secants $d_k,d_l$ from the two charged continua. Their projections on $u$ must have **opposite** signs. If both were positive, fixed sufficiently short points of the two continua would be strictly closer than one to $u$. Every point just radially beyond $u$ would straddle each continuum against zero, thus missing both hues, impossible in the local two-hue neighborhood. For two negative projections use the other radial side.

This argument works even for $J=45$. In fact it gives opposite pure collars near a shorter subarc: the two strict comparisons persist uniformly; on the outer collar the positive-projection hue is excluded and on the inner collar the negative-projection hue is excluded. No limiting secant in either full closed hue can have sign opposite to its chosen charged secant: approximate a contrary sequence by genuine points $z$ of that hue, keeping its limiting direction, and $u+z$ would be in the collar of the same genuine hue at distance one. Thus all limiting secants of each color of $J$ are in the indicated strict half-plane.

In particular there is **no slot containing 1 opposite an exact $J$ slot**. The point $-u\in F_1$ would see both projection signs along the two charged continua, which are connected to one another through zero in $F_1$. Delete those words.

## 3. The resulting table

Counts include every rotation. In the last column retain only words failing to alternate $b$.

| index | support | $I$ | $J$ | $b$ | words | fail $b$ |
|---:|---:|---:|---:|---:|---:|---:|
|9|1234|14|23|5|166|54|
|12|1234|13|24|5|64|18|
|16|1234|12|34|5|166|54|
|29|1235|15|23|4|64|18|
|32|1235|13|25|4|166|54|
|36|1235|12|35|4|166|54|
|48|1245|15|24|3|56|18|
|51|1245|14|25|3|56|18|
|55|1245|12|45|3|56|18|
|66|1345|15|34|2|56|18|
|69|1345|14|35|2|56|18|
|73|1345|13|45|2|176|24|
|269|12456|15|24|3|56|18|
|272|12456|14|25|3|56|18|
|281|13456|15|34|2|56|18|
|284|13456|14|35|2|56|18|
|288|13456|13|45|2|140|0|

Every word in the last column has empty adjacent-union intersection, two active slots, an exact $J$ slot and all five non-6 labels. Thus failing to alternate $b$ on even one chart precludes **any** alternating hue, proving the mark test. At a plain site the displayed $J$ slot gives the two half-planes of §2; the other two are the [opposite center cones](98047-double-arc-center-isolation.md) of the active pair. In particular no supported non-6 hue can approach a plain site on both sides of a regular through-arc. This proves the proposition.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
