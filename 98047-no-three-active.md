# No three-active chart at a 1-center or 2-center in 98047

Work in the finally minimized purified representative. Use the [definitions and exclusion of saturation](98047-no-saturated.md): a 1-center $p$ has a robust cycle through 1 and a nontrivial $F_1$ component. A slot with exact pair $1j$ is active when $j$ belongs to $S_p$.

**Theorem.** At every 1-center each generic six-slot chart has at most two active slots. This holds also with 2 as the central hue, by the simultaneous $1,2$ and $4,5$ exchange. No incoming arc or charge at the center is required.

## 1. One middle seam and two outer seams

Suppose some chart has three active slots. These lie on one parity. There is also a chart with fewer than three by nonsaturation. Use [strict seam length](98047-strict-seam-length.md); every selected full seam has angular length strictly below $60^\circ$, and its two endpoints carry robust cycles through the literal pair. There are only finitely many full seams for each companion at $p$, by [core-cycle local finiteness](98047-core-cycles-locally-finite.md) on its unit circle. Distinct seams with the same companion are disjoint closed components.

For each of the three slots sign its unit direction $u$ so that the signed vector $\sigma u$ has strictly negative dot product with every limiting $F_1$ secant at $p$, by [opposite center cones](98047-double-arc-center-isolation.md). If all three companions are the same $j$, the same holds for every **negative** limiting $F_j$ secant. The three signed vectors are in an open semicircle and on three different axes of the $60^\circ$ grid. They are therefore three consecutive vectors, with first and last $120^\circ$ apart. All the indicated secants lie strictly inside a common angular cone of width $60^\circ$.

Call the seam at the middle signed vector the middle seam; the others are outer. At each endpoint of the middle seam the radius, signed as in that slot, stays strictly between the first and last vectors, by strict seam length. The same applies to the end of each outer seam obtained by moving in angle towards the middle signed vector. No indicated secant can be perpendicular to any of these signed radii. Hence the reciprocal circle centered at the endpoint, in a punctured neighborhood of $p$, avoids $F_1$, and in the uniform-companion case avoids both $F_1,F_j$. Call this last property **ordinary**. Thus in the uniform case the two middle ends are ordinary, and each of the other two seams has at least one ordinary end.

## 2. Replay rules

Use the [standalone replay](verify-98047-no-three-active.js). The state generation and paired-word tests are those of [the saturation proof, §1](98047-no-saturated.md), now keeping **all** generic chart types, not only saturated words. Write $W$ for words about $p$, $V$ for words about a candidate endpoint $q$, indexed from the reciprocal bearings with the same small angular offset. The slot pairs $W_m,V_{m+3}$ at any common generic offset must pass unit translation. The following details specify the extra tests.

* Each support set $S$ forces the unit witnesses
$$
 R(S)=\bigcup_{i\in S} R_i,\qquad
 R_6=12345,\quad R_4=13,\quad R_5=23,\quad R_1=R_2=R_3=\varnothing
$$
by [guard saturation](98047-minimal-closed-guard-saturation-and-rolling-arcs.md) and [leaf witnesses](98047-alternate-leaf-witness-core-overlap-veto.md). Thus a singleton bilateral tangent set cannot be a hue in $R(S)$. If a hue alternates at both centers and both lack it, the two unit equilateral apices have no unit witness of that hue by the [reciprocal switch](reciprocal-switch-single-hue.md). In sufficiently near reciprocal charts the hue must then be absent from $R(W_1\cup W_5\cup V_1\cup V_5)$, by closedness.
* Guess $M$ exactly as the union of the labels in all actual generic words about $p$. It need not include isolated rim witnesses. Each surviving center word must use only $M$, and no singleton tangent hue belongs to $M$. Recheck that the full surviving family covers $M$ and still admits both the specified triple and a lower-count word.
* In every word about $p$, at most one of the three unoriented tangent axes from the [common-apex test](98047-simultaneous-arc-centers.md) can meet the open secant cone of §1 modulo $\pi$. On each other axis, short bilateral sectors exclude 1, and in the uniform case also $j$: otherwise there is a limiting secant along that axis. Delete these hues from its $T_m$. The result must still be nonempty, and if a singleton, outside $M\cup R(S_p)$, since a singleton forces genuine through-lines in an open interval of directions, not merely a single line. Allow one axis to fail this deletion test. The test applies to all words, not just the triple in §1.
* For a middle seam of companion $j$, set $I=1j$ and require a robust cycle at the endpoint through that edge. In the local pairs, $W_0,V_0$ fit the opposite supports and robust graphs. Require both possibilities $W_0=I$ and $W_0\ne I$. Indeed there are exact pieces dense on the interior side and no generic $I$ on a sufficiently short exterior side, by finiteness and disjointness of the same-companion seams. Require $V_0$ to avoid 1 for a mixed triple and both hues of $I$ for a uniform triple. When testing an arbitrary endpoint later, drop the latter avoidance condition altogether unless ordinariness is specified.
* As in the saturation proof, a guaranteed slot-zero hue on either side gives a through-arc at the other center. Thus it is absent from all its words: by nonstraddling, all unit witnesses in that hue must lie on the normal through the arc point. An isolated normal witness is allowed; in particular we do not exclude a hue merely because it belongs to $R(S)$. Guaranteed slot 1 or 5 labels must be absent from the opposite supported set. Compute guaranteed alternators by intersecting all adjacent slot unions over the surviving family; impose reciprocal agreement and the required two values near a supported common alternator. All families retained in a test still contain all actual generic words at their sites.

The robust cycle through 1 needs two non-6 neighbors, and each distinct active companion is a missing edge by center isolation. Thus try all $S_p$ containing at least four non-6 hues for the uniform case, all five for the mixed case. Try each middle companion in turn. For the two middle endpoints keep ordered pairs with disjoint guaranteed alternating sets, since their distance is below one by strict length and [the one-hue gap](one-alternating-hue-unit-gap.md). Also require that a guaranteed reciprocal slot-zero hue at either end is absent from the other end's support: its through-arc at $p$ would be transverse to the other end, which is distinct and not antipodal. Intersect their center word families, recheck $M$, the triple and the lower-count word, and reciprocal agreement of support for common alternators, as in the saturation proof. Merging identical word families at fixed support by robust graph union only relaxes the tests.

The columns are center–middle-companion trials, endpoint trials, passing endpoints, pairs passing disjoint marks and this transverse test, and surviving pairs.

| triple | centers | endpoints | pass | disjoint | joint |
|---|---:|---:|---:|---:|---:|
| mixed | 2 | 170 | 3 | 0 | 0 |
| uniform | 106 | 10837 | 314 | 102 | 102 |

Thus only the uniform case remains. The following entries give $S_p,j,M$ and the ordered-pair count. Further spoke tests below start with the joint surviving word family at $p$.

| $S_p$ | $j$ | $M$ | count |
|---|---:|---|---:|
| 1235 | 3 | 1234 or 12346 | 2 each |
| 1245 | 4 | 1234 | 4 |
| 1345 | 3 | 1234 | 2 |
| 1345 | 4 | 1234 | 4 |
| 12456 | 4 | 1234 | 2 |
| 13456 | 3 | 1234 or 12345 | 20 each |
| 13456 | 3 | 1235 | 14 |
| 13456 | 4 | 1234 or 12345 | 4 each |
| 13456 | 5 | 1235 | 4 |
| 12456 | 5 | 12345 | 1 |
| 12456 | 5 | 1235 | 19 |

## 3. All rows except the last two

Write $h$ for the unique missing non-6 label at $p$. The replay verifies that $p$ alternates $h$, as does one middle endpoint. By the [same-phase diameter gap, §4](same-phase-alternator-diameter.md), there cannot be another distinct unit neighbor of $p$ alternating $h$: that would put $p$ in $F_h$. So no end of either outer seam can alternate $h$.

The replay also verifies that at most one middle endpoint $A$ has a nonempty set $D$ of labels guaranteed in every local reciprocal list $V_0$ there. For each such hue its through-arc at $p$ on the circle about $A$ implies that its only possible unit witnesses at $p$ are $A,2p-A$. Hence among the two disjoint outer seams we can choose one with neither end supporting any hue in $D$: only one can meet $2p-A$, and neither can contain $A$. Take either seam if $D$ is empty.

Test its ordinary end and its other arbitrary end by §2, discarding guaranteed $h$ alternators and endpoints supporting any hue in $D$. The replay verifies that for **every** such pair, either they share a guaranteed alternator, or a reciprocal slot-zero hue at one is supported at the other. The first contradicts their distance below one, and the second violates the transverse test in §2.

## 4. The row $S_p=12456,\ j=5,\ M=12345$

The replay verifies that at both ordinary middle endpoints the **exterior** alternative $W_0\ne15$ forces $V_0=2$. Translate $p$ to zero. Write $e(t)=(\cos t,\sin t)$, $J$ for counterclockwise quarter-turn, and $[a,b]$, $0<b-a<\pi/3$, for this middle seam in increasing angle. By closedness and density, the two short exterior reciprocal half-arcs
$$
 e(a)-e(a+\delta)\quad(\delta<0),\qquad
 e(b)-e(b+\delta)\quad(\delta>0)
$$
lie in $F_2$ and are connected to $p$. Their limiting rays are $Je(a),-Je(b)$.

For every unit $F_2$ witness $e(t)$ at $p$, the projections on these rays cannot have opposite signs by nonstraddling against their connected union with $p$. Thus $\sin(t-a)\sin(t-b)\le0$, so $t$ modulo $\pi$ must lie in $[a,b]$. But 2 occurs in a generic word by $M$, and the replay verifies that whenever it occurs its antipodal slot contains 2 as well. Vary the angle slightly to avoid the endpoints. One of those exact slots carrying 2 would lie in the interior of the full $15$ seam, impossible.

## 5. The row $S_p=12456,\ j=5,\ M=1235$

All surviving words about $p$ are rotations of $(15,3)^3$ or $(13,25)^3$. Both types occur by $M$ and the active triple. Thus the full $15$ seam at the selected slot has two distinct $120^\circ$ rotations which are also full $15$ seams. Indeed the closure of the generic $15$ slots is exactly the finite union of these disjoint full seams and is invariant under that rotation.

Test an arbitrary endpoint of any of them, without ordinariness. The replay verifies that every such candidate either alternates hue 2 or 3, or has $V_0=2$ throughout the exterior alternative. Each seam has at least one endpoint not alternating 2, since its endpoints are less than one apart. Moreover $p$ alternates 3 and lacks it, so at most one of the six ends can alternate 3, by the same-phase diameter gap. Thus at least two ends yield the exterior $F_2$ half-arcs in §4.

A word of the second type has three exact $25$ slots and $p$ supports both 2 and 5. Applying the signed-vector argument of §1 with central hue 2 puts all limiting $F_2$ secants inside a cone of width $60^\circ$. This use of center isolation does not require a cycle through 2. In particular two exterior half-arcs of the same handedness, both left or both right, are impossible: their limiting rays are $120^\circ$ apart.

For opposite handedness put the left endpoint at angle zero, and write $\ell\in(0,60^\circ)$ for the common length in degrees of the three rotated seams. The chosen right endpoint has angle $b=\ell,120^\circ+\ell$ or $240^\circ+\ell$. The two limiting rays $Je(0),-Je(b)$ have separation $|180^\circ-b|$, strictly below $60^\circ$, hence $b=120^\circ+\ell$. By the same nonstraddling calculation as in §4 all hue-2 unit witnesses project modulo $180^\circ$ into $[0,120^\circ+\ell]$.

Take a word of the second type, moving it slightly to avoid all endpoint directions. Its three $25$ slots project to three directions $t,t+60^\circ,t+120^\circ$, with $0\le t<60^\circ$. Thus $0<t<\ell$. But on this first axis one slot is $25$ and the opposite one $13$, whereas the full $15$ seam occupies angle $t$. This final contradiction proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
