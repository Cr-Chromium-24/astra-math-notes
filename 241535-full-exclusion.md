# Reciprocal alternator flags exclude the fifteen-face profile 241535

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In every ordinary proper six-label coloring of the real or real-algebraic plane, some unit equilateral triangle has one of the following palettes:
$
                           145,\quad236,\quad246,\quad356,\quad456 .
$
The same obstruction holds for weak measurable input. The mask of the remaining fifteen triples is $241535$, counting in increasing lexicographic order from bit zero.

We need only cycles through hue 2. The [standalone verifier](verify_241535_full_exclusion.js) combines a length-six switch test with a new endpoint condition: **at a unit pair, common alternating hues must have matching flags at the reciprocal bearings**. This condition makes the [incidence circuit](indispensable-component-incidence-cycle.md) impossible.

## 1. The seed and adjacency tests

Use [ordinary transfer](universal-six-palette-transfer.md) and [same-list dense opening](universal-profile-preserving-dense-open.md), or just dense opening for weak input. Use the notation and tests of [245630, §§1–3](245630-full-exclusion.md), with these specializations:

* The absent split is $145\mid236$. The robust edge upper graph is still $H=\{12,13,14,15,23,24,26,35,36,45,46,56\}$, but there are **no** possible triple lists. Thus a chart list is a singleton or an edge of $H$. The [clique-list rules](five-fifteen-clique-exclusions.md) on two adjacent slots yield 2,472 states, 1,682 cyclic. Merging by identical support and identical ordered row family gives 648 envelopes, 327 cyclic. Write $S_t,G_t,R_t$ for the support, union graph and ordered rows of envelope $t$. For a list to fit, it must be in the support and, when double, an edge of the graph.
* Use the 196 envelopes whose graph contains a simple cycle through 2. An incident edge lies on a cycle exactly when deleting it leaves the connected graph connected. Any actual local robust cycle through 2 is retained in its envelope.
* Put $A(R)=\bigcap_{(x,y)\in R}(x\cup y)$. Mark a first slot by membership of the least hue of $A(R_t)$ if nonempty. Exactly one seed has empty $A(R_t)$. It has support $123456$ and rows $14:23,\ 14:36,\ 15:23,\ 15:26,\ 45:23$ up to reversal. Mark this seed by membership on the pure $145$ side. Each row reverses the mark.
* At a common limit of the two marks use the six switch vertices, with $M$ the union of the two intersections of first slots over each mark separately. At each vertex the hues of $J=S_t\cup M$ have unit witnesses. Use the entire pool of 648 envelopes. Require $M\subseteq S_u$ for a vertex in envelope $u$. Filter both orders of each row by the [Cartesian tangent-sector rule](245630-full-exclusion.md#2-a-tangent-sector-strengthening): root colors $i\in S_u$ for which **every** choice in the first list extends with some choice in the other list to an allowed face with $i$ must form a nonempty set, not a singleton from $J$. Require both pure signs on the filtered family $R'_u$. Set $C_u=A(R'_u)$.
* Apply precisely the candidate, directed and coupled tests of [245630, §3](245630-full-exclusion.md#3-two-rounds-of-the-hexad-test), including coverage of both marks, fits in both directions, translated-triangle pair extension, and all four through-arc intersections. No second round is needed here. The resulting adjacency relation is symmetric: exchange the vertices and reverse the seed row, which exchanges marks. The verifier checks unordered pairs with repetition and counts matches in both orders except for loops.

## 2. A length-six walk

Use the simple parity certificate from the same source: if the flag of one hue in $C$ covers every matched edge and is constant on the neighbors of each vertex, one parity carries that hue. This contradicts the [three-circle theorem](three-circles-one-alternating-hue.md).

Where that certificate fails, look for a closed walk of length six in the adjacency graph. Write the successive envelopes $u_j$, with indices modulo six. Allow loops and repeated states. Impose these further conditions:

1. $(S_{u_{j-1}}\mathbin{\triangle}S_{u_{j+1}})\cap C_{u_j}=\varnothing$. Indeed a flagged hue absent from one neighboring support must occur on a through-arc at the seed center, since adjacent slots of the middle circle alternate that hue. It then cannot occur at the other neighbor, a transverse unit witness. This is the [symmetric-difference rule](241503-full-exclusion.md#4-parity-propagation-and-the-three-circle-contradiction).
2. $C_{u_{j-1}}\cap C_{u_j}\cap C_{u_{j+1}}=\varnothing$. Three consecutive vertices cannot alternate one common hue: adjacent unit centers have opposite bits in the same absolute direction on common generic charts. Thus the outer two would have aligned bits at separation $\sqrt3$, excluded by the [aligned two-center form](three-circles-one-alternating-hue.md).
3. $C_{u_j}\cap C_{u_{j+2}}\cap C_{u_{j+4}}=\varnothing$ for each parity, by the three-circle theorem.

The actual six envelopes must give such a walk. In the enumeration its start may be taken at a vertex of minimum index along that walk. Of 10,339,633 ordered candidate pairs, 10,790 are matched. Of the 196 seeds, 96 have no matches, 73 more fail simple parity, and 15 more fail the walk test. The following twelve remain.

| ID | Support | Envelope edges | $A(R_t)$ |
|---:|:---|:---|:---|
| 1 | 124 | 12, 14, 24 | 5 |
| 2 | 1234 | 12, 14, 23, 24 | 15 |
| 3 | 1234 | 12, 13, 14, 24 | 5 |
| 4 | 12345 | 12, 13, 14, 15, 24 | 35 |
| 5 | 12346 | 12, 14, 23, 24, 26 | 135 |
| 6 | 1256 | 12, 15, 26, 56 | 34 |
| 7 | 12356 | 12, 15, 26, 36, 56 | 34 |
| 8 | 12356 | 12, 13, 15, 26, 56 | 34 |
| 9 | 12456 | 14, 15, 24, 26, 46, 56 | 23 |
| 10 | 12456 | 12, 14, 15, 26, 56 | 34 |
| 11 | 23456 | 23, 24, 35, 36, 45 | 16 |
| 12 | 23456 | 23, 24, 26, 35, 45 | 16 |

## 3. Reciprocal bearings at unit separation

Let $p,q$ have envelopes $t,u$ and distance one. Put $B=A(R_t)\cap A(R_u)$. Take the same small angular offset from bearing $p\to q$ at $p$ and from $q\to p$ at $q$. On simultaneous dense open angular charts write $x,x'$ for the two lists. Then
$
                              x\cap B=x'\cap B .
$
Indeed for any hue of $B$, using the **same** absolute direction at the two centers gives opposite bits. The translated unit contact forbids $11$ by transversality except at the two parallel directions; shifting both directions by $\pi$ forbids $00$ since three shifts of $\pi/3$ flip the flags. The two reciprocal bearings themselves differ by $\pi$, flipping one bit back. Dense offsets on either side suffice, and the charts may be intersected with their six shifts.

Consequently keep only first slots $x$ of $R_t$ fitting $u$ for which some first slot $x'$ of $R_u$ fits $t$ and has this equality on $B$. An empty result excludes this unit pair. Otherwise every hue $b$ common to the kept slots gives a short arc in $F_b$ **through** $q$, by density and closedness. If $a\in S_u\setminus\{b\}$ and its rooted link after deleting $b$ is bipartite, the [guard cone theorem](guard-global-cone-six-contacts.md) is contradicted: the compact subarc would have opposite limiting tangents at an interior point. On the four remaining labels bipartiteness is equivalent to the absence of a triangle.

## 4. No contact circuit

Every envelope in the table has an alternator in $135$. By the [single-hue unit gap](one-alternating-hue-unit-gap.md), at most six actual cyclic centers **through 2** occur on any diameter-one set. Take a genuine 2-site seeing all five other genuine hues at unit distance as in the [every-hue theorem](every-hue-robust-cycle.md). Its $F_2$ component has diameter at most one. Hence the [incidence theorem](indispensable-component-incidence-cycle.md) gives a circuit with consecutive locations distinct. At the ends of a contact with intervening label $j$, the edge $2j$ must lie on a local robust cycle at both locations, hence on an envelope cycle. At each location the two intervening labels differ.

For each of the following blocks all members share an alternating hue. Distinct locations in that block would have distance exactly one. The matrices show the directed test of §3, row to column, with the stated ID orders. A dash means no compatible first slot. Digits give the common hues of all kept first slots. An exclamation mark means at least one of those hues gives the guard contradiction at the target.

* Contact $23$ requires both endpoints in IDs $11,12$, sharing hue 1. Contact $26$ requires both in IDs $6,7,8,9,10$, sharing hue 3. The respective matrices are
~~~text
-    26!
36!  -

-    -    -    4    -
-    -    13!  4    -
-    36   -    4    -
12!  12!  12!  -    12!
-    -    -    4    -
~~~
Every pair fails in at least one direction, including two locations with the same ID. For example, from ID 7 to ID 9 every fitting slot omits 3. Thus in the reverse direction only slots omitting 3 can survive, forcing $12$ through the ID 7 point. This point supports 6, and the link of 6 after deleting 1 has just $25,34$.
* The only remaining contact labels are 1 and 4, since $25\notin H$. Each location therefore needs both $12$ and $24$ on cycles. Only IDs $1,2,3,4,5$ qualify, all sharing hue 5. Their matrix is
~~~text
-    -    -    -    -
-    -    13!  13!  -
-    23!  -    -    2
-    23!  -    -    23!
-    -    13!  13!  -
~~~
Again each pair fails in at least one direction. Thus even consecutive locations of the required circuit cannot exist. This proves the theorem.
