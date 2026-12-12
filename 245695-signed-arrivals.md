# Signed succession and the seventeen arrival rows in 245695

Use $M_+$ in the coordinates of [strict seams](245695-strict.md). Take a **signed carrier** as in [the two-slot theorem](245695-charged-three.md), initially with hue 1; the claims exchange to 2. In particular a single local circulation is available with a nonzero 1-incident edge, and every nonzero edge incident with any core hue has a nondegenerate compact continuum of that pair through the site. Such a site is a vertex if it has any active slot $1j$ (the companion is non-6 and supported there). An arrow goes from a vertex to an endpoint of one of its full active seams if that end is also active, keeping hue 1. Every end has a signing with nonzero incoming coefficient, so an end which is not active has no active slot. A vertex with a parent is an arrival.

**Conclusions.** Some choice of carrier gives a nonempty forward-closed family of arrivals. Every outgoing seam of every arrival has an active end. Every arrival in this family has one of the seventeen rows in §5. At each, exactly four non-6 hues occur, there is only one possible active pair $I=1j$, and the two complementary supported non-6 hues $J=kl$ give charged continua of $1k,1l$ through the site. Neither $I$ nor $J$ is robust there. The word and arrow analysis for these rows is completed in [the endgame](245695-endgame.md).

## 1. Finite signed states and pair tests

Use the [standalone verifier](verify-245695-signed-arrivals.js). In addition to the [generic projected angular tests](245695-charged-nonsaturation.md), use the following rules.

* Generate supports $S$, connected robust upper graphs $g$ with a cycle through 1, and angular words by [strict seams, §2](245695-strict.md). Use the projection $456\mapsto45$ throughout. Reject every singleton tangent label in the same word, in $R(S)$, or equal to 1. A unit 1 witness is available both at an active origin and at all its ends. At fixed $S$ merge equal row sets by graph union and then equal word families by graph union. Apply the two-slot bound for 1.
* Choose two distinct nonzero 1-neighbors $a,b$, overestimated by edges lying on cycles. Put $B=ab$. Forbid any 1 opposite a projected $ab$ by [charged polarity](245695-charged-polar.md). If $2\in B$, require also at most two active 2-slots, since this circulation makes 2 a signed carrier. For each $t\in B\cap\{2,3\}$, there is a further nonzero edge $tu$ with $u\ne1$, on a cycle. Here $u$ is non-6 by the robust upper bound. For some such $u$ require no occurrence of $t$ opposite $1u$. Indeed $t1,tu$ both carry continua through the site; the same polar argument applies, and $1u$ is exact, not a projected triple. This last test is per word, a relaxation of choosing $u$ globally.
* Retain all rotations, storing them by cyclic orbit. At fixed support merge identical remaining word families by taking unions of both $g$ and $B$. Thus the printed $B$ includes both selected neighbors; it need not consist of just those two until its size is checked. Indices are zero-based and kept fixed throughout. There are 150 such states, of which 81 admit at least one active slot.

For a source $p$ and an end $q$ of an $I=1j$ seam, require a cycle through $I$ at $q$ and $j\in B_q$: the incoming signing can be used with this nonzero neighbor selected. Use the paired reductions in [98047 succession, §2](98047-conditional-arrival.md), with the projected words, guard veto, and the common-missing-alternator apex test of [nonsaturation, §1](245695-charged-nonsaturation.md). For precision:

1. Remove tangent singletons supported at the opposite site. At all generic offsets each word must have a simultaneous partner, with $W_i,V_{i+3}$ at equal absolute bearings disjoint and subject to the guard veto. The two words start at reciprocal bearings. The function `rot` records all six possible relative offsets passing this test; testing all starting indices then restores all local positions. Guaranteed alternators, the intersections of all adjacent unions, must agree in support if common.
2. At small offsets $W_0,V_0$ fit the opposite supports and robust graphs, and agree on the common alternators, with both membership values possible when supported. A common alternator missing at both sites must not lie in $R(W_1\cup W_5\cup V_1\cup V_5)$. For one fixed $h\in I$, the inside has $W_0=I,\ h\notin V_0$ and the outside has $W_0\ne I,\ I\setminus\{h\}$ disjoint from $V_0$. Require both alternatives. This is the opposite-cone omission of the cited succession proof, with the same $h$ at the two ends: the interior of a full seam is generically its exact pair, and the exterior generically differs by finiteness and disjointness of seams of that pair.
3. At slots 1,5 any hue forced across all these possibilities is excluded from the opposite support. A forced slot-zero hue is absent in every word about the opposite site. Iterate to stability. As soon as the forced sets can no longer exclude anything and both alternatives and required bits have been found, the local scan may stop: later possibilities can only enlarge the options and shrink the forced sets.
4. Test unordered pairs of surviving end states, repetitions allowed, for the same $h$. Require disjoint guaranteed alternators by strict length. A hue forced at reciprocal slot zero at one end must be absent in the other end's support, by transverse unit contact with the guaranteed through-arc at $p$. Require a common retained source word displaying $I$. In the test with both ends inactive repeat each reduction using the intersected source family and that end's reduced family, rechecking the end-mark and cross-end conditions. For the unrestricted test record any end still having an active word in its individual reduction in a passing pair as a possible active arrival.

All reductions keep every actual generic word. In particular when an end is used as a source one may use its same signing, selected neighbors and state, not a different witness to an abstract cycle. This also allows the mirror test below on the same underlying geometry. No claim is made that a site has a uniquely defined circulation.

## 2. Successors

The columns are sources, ends, individual tests (both $h$'s), passing individual tests, passing unordered pairs including the source and $h$, distinct viable sources, and distinct possible active target indices. An end whose preliminary guaranteed alternators cannot have a disjoint partner may be skipped.

| $I$ | both inactive | sources | ends | tests | pass | pairs | viable | targets |
|---:|:---:|---:|---:|---:|---:|---:|---:|---:|
|12|yes|28|37|0|0|0|0|0|
|12|no|28|51|2810|221|131|6|11|
|13|yes|20|89|920|85|22|4|0|
|13|no|20|92|3640|267|327|9|19|
|14|yes|27|75|1242|104|16|4|0|
|14|no|27|80|4320|329|333|10|17|
|15|yes|16|90|0|0|0|0|0|
|15|no|16|96|3072|276|194|8|14|

The viable sources of the unrestricted tests are:
$$
\begin{array}{c|l}
12&9,14,32,48,79,82\\
13&10,24,28,55,66,112,117,122,144\\
14&6,40,44,56,61,103,107,113,118,142\\
15&25,41,57,68,104,114,119,124 .
\end{array}
$$
The eight possible failures of succession are $24,55,112,117$ for 13 and $40,56,103,113$ for 14. Five of them, $55,112,117,56,113$, do not support 2 and are not possible active arrivals in the unrestricted tests.

In the other three, $24,40,103$, the union $B$ is exactly $25$, so 12 and 15 have nonzero coefficients. Every word with $I=1j$ also contains $2j$. Thus 2 is a signed carrier and has an active slot there. Under $\pi=(12)(45)$ the site must be a viable unrestricted source for $\pi(2j)$ with support $\pi(S)$. All such candidate graphs lack 24 even in their unions, whereas the actual charged 15 becomes 24. This contradiction removes the three.

It follows that every outgoing seam of any arrival, and also every such seam at a signed vertex supporting 2, has an active successor. Now take the [signed start](245695-charged-polar.md) from [the direct paired transition](245695-active-start.md), exchanging if needed; it supports 1 and 2. Any active end of one of its seams and all forward descendants give the claimed nonempty family. We may equivalently take **all** arrivals for the chosen hue. The possible first parent need not itself be an arrival.

## 3. Cut blocks and the extraneous indices

We use [the cut-block lemma](98047-cut-block.md), whose first assertion requires only upper semicontinuity and connectivity of the robust graph and the genuinely approaching unit pairs specified there. If a block $D$ of labels is attached only through $h$ and some genuine points in that block approaching $p$ have genuine $h$ neighbors, a bilateral unit-circle arc through $p$ lies in $\bigcup_{d\in D}F_d$. A closed $h$ witness at a genuine site suffices, by a small simultaneous translation. For a single label $d$ this contradicts any nonempty $F_d$ arc centered at $p$, since its open interval of directions supplies a transverse unit witness.

* At $79,82,144$ take $(d,h)=(5,2),(4,1),(6,5)$, respectively. The graphs allow no other exit, $R_d$ supplies $h$, and every word has $d$. Thus all three are impossible.
* At $119,124$ the block $56$ exits only through 4 and 3 respectively. Use $R_6$. Every word showing the active 15 has an exact $15:2$ adjacency in one order or the other. For any shorter open interval of this 15 slot, every sufficiently nearby genuine 5 point translates along these unit directions into $F_1$, since 5 is impossible there. So does each nearby genuine 6 point: a translated 5 support would give forbidden $256$ with the genuine adjacent 2 point. Pass to closed supports. Adding this interval to the bilateral arc in the block has rank two except at parallel tangents, forcing a point of the exact 15 slot into $O_1$, impossible. This application does **not** need a 3-witness at a 5 point.
* At $142$, the unrestricted 12 test has already failed. Delete just its source words containing 12, and retest 14 against the unrestricted ends. There are 160 tests, 9 passing individually and no passing pair.

**The pendant contact at 68.** The remaining possible arrivals beyond the seventeen are now 9 and 68. At 68 the support is $1345$; its active pair is 15 and 5 has no possible exit except through 3. Take an active end $q$ of such a seam from this site $p$, available by §2. The recorded arrows among the remaining indices give only $q$ of type 118. Its $B=35$ gives, in particular, a nondegenerate continuum $K\subset F_1\cap F_3$ through $q$.

Some $y\in K$ has $|p-y|\ne1$. Otherwise $K$ is on the unit circle about $p$, so contains a one-sided arc from $q$. On the interior side this would overlap the 15 seam in a triple 135 arc; on the other side it would give a bilateral $F_1$ arc through $q$, impossible since $q$ is active in 1. Now $|p-y|-1$ has the comparison sign of $C_1(p)$ against $C_1(q)$, where $C_i(x)$ denotes the closed $F_i$ component through $x$. To recall the sign argument, on any exact interior piece of the seam the opposite center cones give a fixed strict sign against close points of $C_1(p)\setminus\{p\}$. Nonstraddling extends it weakly to the whole component against each point on the piece. Each $x\in C_1(p)\setminus\{p\}$ has a strict comparison to some point there, since it is not the circle center, so nonstraddling extends the sign to $C_1(q)$. Let $x$ approach $p$, using nontriviality.

Every genuine 5 point $z$ sufficiently close to $p$ has the **opposite** strict sign to a fixed exact interior point of the 15 seam by the opposite center cones. It has this same strict sign to $q$, since the seam is connected in $F_5$ and no point on it is unit from genuine $z$. But $|z-y|-1$ has the original strict sign by continuity. Thus $z$ has a unit witness on the connected $K\subset F_3$. The cut-block lemma applied to the single label 5 now contradicts its 15 slot. This removes 68, including the case when the endpoint bearing might be tangent to a limiting secant.

## 4. Index 9

At 9 one has $S=1234,\ I=12$. Take any active end $q$ of such a seam. Repeat the single-end reduction against all remaining indices, including 9 itself. It leaves two end-and-omission possibilities, $q=44,107$ with inside omission 2. Every surviving center word has **two** active slots. Over all fitted simultaneous word pairs still satisfying the inside or outside omission, the 16 interior pairs all have $V_0=14$, and the 50 exterior pairs all have $V_0\ne14$.

Thus the site has at least two distinct full 12 seams by strict length, each with an active end by §2. Each such end gives a reverse 14 seam ending at the original site: the reciprocal near lists on one side are exactly 14 and on the other side are not 14, passing to closure on the first side and using generic exactness for a full seam. But two distinct incoming 14 seams at one point are impossible. Each must be the full common component of that pair through the point, and a nondegenerate circular arc determines its unit-circle center. This excludes 9.

## 5. Arrival table

Here $b$ is the missing non-6 label. The last column is the corresponding index in [the 98047 proof](98047-arrival-states.md), for translation of the later geometric arguments, not an assertion that the word families are identical.

| index | support | $I$ | $J=B$ | $b$ | 98047 role |
|---:|:---|---:|---:|---:|---:|
|6|1234|14|23|5|9|
|10|1234|13|24|5|12|
|14|1234|12|34|5|16|
|25|1235|15|23|4|29|
|28|1235|13|25|4|32|
|32|1235|12|35|4|36|
|41|1245|15|24|3|48|
|44|1245|14|25|3|51|
|48|1245|12|45|3|55|
|57|1345|15|34|2|66|
|61|1345|14|35|2|69|
|66|1345|13|45|2|73|
|104|12456|15|24|3|269|
|107|12456|14|25|3|272|
|114|13456|15|34|2|281|
|118|13456|14|35|2|284|
|122|13456|13|45|2|288|

The checks of $B=J$, uniqueness of the available active pair and absence of $I,J$ from the union graph are included in both replays. Thus each arrival has only two possible incoming pairs, the edges $1k,1l$, with at most one parent per pair. In particular the role is determined by support and the active pair, independent of which incoming signing was chosen.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
