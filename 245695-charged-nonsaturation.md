# No saturated charged center in 245695

Use [strict active seams](245695-strict.md) and [charged polarity](245695-charged-polar.md) in the relabeled $M_+$ convention. Work at a center $p$ carrying hue 1 with two distinct charged neighbors as in the latter note. A center is **saturated** if every generic six-slot angular chart has three active slots, with active meaning an exact $1j$ whose labels are both supported at $p$. The claim is that $p$ is not saturated. It applies by exchange to carrying hue 2. This supersedes the earlier exploratory saturation test, which did not exploit charged polarity.

## 1. Universal angular rules

Use the [standalone replay](verify-245695-charged-nonsaturation.js). For all centers and candidate seam ends, take supported sets and connected subgraphs of the global robust bound $K_5+\{46,56\}$ with a cycle through 1. Apply [the strict-seam row and word tests, §2](245695-strict.md) with **no** unit-separated-end exterior restrictions. That is, use projected slots $456\mapsto45$, common peripheral rows, the per-label transversal test, disjointness, the $15,24,45$ versus 6 guard veto, and the bilateral tangent test. A singleton tangent hue is excluded if it occurs in the word, in $R(S)$, is 1, or belongs to an opposite unit center's support. Merge identical row families at fixed support by union of graphs, then the same for word families. Further compression after filters by the same word-family rule is harmless.

The paired-word rules are those of [98047 nonsaturation, §1](98047-no-saturated.md). Use all rotations and the same small offset from reciprocal bearings. Each actual word has a simultaneous partner, the slots $W_i,V_{i+3}$ at equal absolute bearings disjoint with the guard veto. Use guaranteed alternators from intersections of adjacent unions, with [reciprocal switch](reciprocal-switch-single-hue.md) tests for common alternators: support agreement, equal reciprocal bits, both values near reciprocal bearing if supported. For near offsets $W_0,V_0$ fit the opposite supports and robust graphs. A hue forced at a slot 1 or 5 of either site across all local options cannot be supported at the other site, by transverse contact with the forced through-arc. A slot-zero hue forced in this way cannot occur in any generic word of the opposite site, since a through-arc admits only normal unit witnesses at its interior point. Iterate these deletions to stability. In the ordinary-end test also exclude near pairs where a common alternator absent from the centers is required by $R(W_1\cup W_5\cup V_1\cup V_5)$: neither equilateral apex can have a witness in this hue by the reciprocal-switch theorem. These are local closed-support implications at the limiting apices. Projection never adds a membership: the bit-1 sets of a forced projected alternator have actual membership, which suffices for the switch theorem. In fact if 6 is a forced projected alternator it agrees with actual 6 membership on all generic charts, since a projected zero already has a neighboring 6.

## 2. The seams rotate in trios and cannot switch companions

Assume saturation. By charged polarity every chart uses a single companion on its three active slots. There are at most two possible active companions, since two charged incident edges at 1 must be retained, while active pairs cannot be robust at the center. Every full active seam therefore has two rotations by $120^\circ$ and $240^\circ$ that are themselves full seams of the **same** companion. Indeed the generic interior pieces are exact and rotate into the same pair by uniformity in the chart. Passage to the closed arc gives inclusion, and rotating back excludes any extension. The three are distinct by strict length. There are only finitely many full seams by core-cycle local finiteness at their endpoints.

If distinct seams meet they have different companions $j,k$, since the same pair gives disjoint components. Their interiors cannot overlap by the triple-continuum bound. Thus they switch at their meeting $q$. The center supports all five non-6 hues. The endpoint has cycles through both $1j,1k$, and its unit circle has no angular 1 slot since a through-arc in $F_1$ passes through $q$. In the near-offset comparison require both $W_0=1j$ and $W_0=1k$, allowing only these alternatives. The first replay checks the following counts of centers, endpoints and passing pairs. In each retained case $q$ alternates the **least** label outside $1jk$ among the non-6 colors.
$$
\begin{array}{c|rrr}
 jk&\text{centers}&\text{ends}&\text{passing}\\\hline
 23&17&21&18\\
 24&27&18&17\\
 25&13&20&10\\
 34&8&19&5\\
 35&4&24&0\\
 45&9&20&6
\end{array}
$$
The two rotations are switches as well, with that same alternating label. This contradicts the [equilateral alternator gap](equilateral-alternator-gap.md) on the triangle of side $\sqrt3$. So all seams are pairwise disjoint. As in [98047 nonsaturation, §3](98047-no-saturated.md) the total number $n$ of seams satisfies $n\ge9$: the alternating 1-bit switches an odd number of times per $60^\circ$ sector, giving $n=3m$ with $m$ odd, and $m=1$ would give full $60^\circ$ seams. Here finite disjoint closed seams have genuine open angular gaps; the 1-bit on generic charts is exactly their membership.

## 3. Every occurring companion has a seam with two ordinary ends

Call an end $q=p+u$ of a $1j$ seam ordinary if the punctured reciprocal circle about $q$ near $p$ misses both $F_1,F_j$.

Take a trio of rotated $1j$ seams and one generic interior bearing in each at offsets $120^\circ$ apart. Sign the three vectors to have positive projection on limiting $F_1$-secants at $p$. These signs work for all such secants and all **negative** $F_j$-secants by double-arc isolation. The signed vectors lie in a common open semicircle and use all three distinct axes of the $60^\circ$ grid. They are therefore three consecutive vectors on that grid; the indicated secants lie strictly inside a common cone of width $60^\circ$. Among the three rotations of one endpoint at most one can fail to be ordinary: such a failure gives one of the indicated limiting secants tangent to that reciprocal circle at $p$. The three unoriented tangent axes are $60^\circ$ apart. The same holds for the opposite endpoint trio, so at least one seam of the trio has both ends ordinary.

## 4. Two ordinary ends and the final count

For a companion $j$ and an ordinary end require the cycle through $I=1j$, and locally $V_0\cap I=\varnothing$ with $W_0=I$ on the inside and $1\notin W_0$ on the outside. Both alternatives must occur by finiteness and disjointness. Use §1's rules.

Take two passing ordinary ends for a seam of this companion. Their guaranteed alternating sets must be disjoint by strict seam length. Any forced reciprocal slot-zero hue at one is absent from the other end's support: its through-arc at $p$ would be transverse to the unit contact from the other end, which is distinct and not antipodal. Intersect their surviving center families, requiring some word displaying $I$ at slot zero, and recheck common-alternator support agreement against each end.

If there is just one actual companion, restrict that intersection to words of this one companion, and recheck support agreement. If both companions actually occur, §3 gives a doubly ordinary seam for **each**. Test every combination of the two surviving pairs, requiring common surviving center words displaying each companion and rechecking support agreement at all four ends. These intersections are necessary since the reductions keep all actual generic words of the center, not merely those near the chosen seams.

The counts are: $236$ center–companion choices, $29122$ ordinary-end tests, $279$ passing, $18$ ordered end pairs after disjoint marks and cross-end through-arc, $18$ after intersection and recheck, **2** one-companion cases, and **0** two-companion combinations. The two cases differ only by endpoint order. Both have $S_p=123456,\ I=14$ and guaranteed end marks $35$ and $2$ respectively.

In the one-companion case every 1 slot is also a 4 slot. All limiting $F_1$-secants at $p$ and negatives of all $F_4$-secants lie on one ray: otherwise two would have opposite projections on an open interval of axes, whereas on each generic axis one of the two opposite directions supports an exact $14$ slot. Thus just two directions on the entire unit circle can give nonordinary ends. At least $n-2\ge7$ seams have two ordinary ends. Each yields a distinct endpoint alternating 2 by the preceding calculation, because the test applies to **any** such seam. At most six points on a unit circle can be pairwise at distance at least one, contradicting the [unit gap](one-alternating-hue-unit-gap.md). This proves the claim.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
