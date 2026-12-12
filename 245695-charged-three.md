# No three active slots at a signed carrier in 245695

Use $M_+$ in the coordinates of [strict seams](245695-strict.md). This is a **signed-site** statement. It is not asserted for an abstract cycle alone.

At a site $p$ suppose there is a circulation on the robust graph with at least one nonzero coefficient incident to 1, and that for **each** nonzero edge incident with a core hue there is a nondegenerate continuum of that pair through $p$. Call 1 a signed carrier there. An active slot is an exact $1j$ slot with $j$ supported at $p$.

**Claim.** Each generic angular chart at such a site has at most two active slots. The exchanged statement holds for 2.

These hypotheses are available at the signed start and every full active seam end in [charged polarity, §1](245695-charged-polar.md). For the stronger simultaneous formulation, in the [endpoint fan construction](98047-literal-endpoint-charge.md) make the ball about the endpoint clear of all other $Z_*$ rather than merely $Z_1$ sites; place fans at **all** $Z_*$ sites in the large disk, choosing its boundary disjoint from those sites. Local finiteness makes both choices possible. Off the fans every coefficient incident to any core vanishes. Thus the very same fan circulation with nonzero incoming coefficient has the promised continua for the finitely many nonzero edges incident to any core, by the whole-disk connected-group argument and a common subsequence. The starting winding uses those fans as well. Nonzero coefficients lie on simple cycles through their own edges, and if $1j$ is incoming we can choose $j$ and some other nonzero neighbor as our two charged neighbors at that end.

## 1. Middle and outer seams

Suppose that one chart has three active slots. By [charged polarity](245695-charged-polar.md) all have one companion $j$; another chart has lower count by [nonsaturation](245695-charged-nonsaturation.md). The three selected full $I=1j$ seams are disjoint closed components by [strict length](245695-strict.md). Their three interior bearings can be individually signed to have positive projection on all limiting $F_1$ secants and all negatives of limiting $F_j$ secants at $p$, by double-arc isolation. These signed vectors lie in a common open semicircle and occupy three different axes of the $60^\circ$ grid, hence are three consecutive grid vectors. The indicated secants lie strictly in a cone of width $60^\circ$.

Call the middle signed direction's seam the middle seam. Its two endpoint radii, with that same sign, lie strictly between the extreme signed vectors by strict length. So does the endpoint radius of each outer seam reached by moving toward the middle signed direction. Hence no indicated secant can be perpendicular to any of these four signed radii. The reciprocal endpoint circles near but not at $p$ therefore miss **both** $F_1,F_j$. In the terminology of the nonsaturation proof both middle ends are ordinary, and each outer seam has at least one ordinary end.

## 2. Middle pairs

Use the [standalone replay](verify-245695-charged-three.js). The following are the precise changes to the general angular tests in [nonsaturation, §1](245695-charged-nonsaturation.md).

* Use all counts, without assuming saturation at any site. At the center choose two distinct nonzero neighbors $a,b$ of 1, overestimating them by neighbors on cycles through the respective edges. At each tested endpoint choose such a pair including the incoming neighbor $j$. By [charged polarity](245695-charged-polar.md) reject any mixed triple or word with 1 opposite the projected slot $ab$ at the site in question. At fixed support we may merge identical word families by graph union, which relaxes the fit conditions. The center supports at least four non-6 labels: $1,j,a,b$, since the active edge $I$ itself cannot be robust there.
* Guess $M$ exactly as the union of the labels in all actual **projected** generic center words. Isolated unit witnesses need not be included. Require the retained words to use only $M$ and together to cover $M$; a singleton tangent label cannot belong to $M$. Require a triple with the specified companion and a word of lower count.
* On at least two of the three unoriented tangent axes of **each** word one may delete 1 and $j$ from the bilateral tangent set. Indeed at most one axis modulo $\pi$ can meet the cone in §1. On the other axes, failure of avoidance in arbitrarily small angular sectors near the center would give a limiting secant on that axis. Require the resulting tangent set to be nonempty and any singleton outside $M\cup R(S_p)$, as a singleton forces genuine through-lines in a sector. Allow one axis to fail this test.
* In reciprocal near-offset tests use the fixed edge $I$. With $W$ the center word and $V$ the end word, require both $W_0=I$ and $W_0\ne I$ alternatives. Indeed the generic interior slots are exact $I$, and the other side is clear of $I$ by finiteness of full seams and disjointness for this companion. At an ordinary end require $V_0\cap I=\varnothing$; at an arbitrary end omit that last condition. Use the full simultaneous translation, fit, common alternator, apex, forced slot-zero and slot-1/5 through-arc tests in the cited §1. Retain the triple, lower count and coverage of $M$ after each paired reduction.

For an ordered pair of ordinary middle ends, their guaranteed alternating sets must be disjoint by strict length and the unit gap. A hue forced in the local reciprocal $V_0$ at one end cannot belong to the other end's support: the guaranteed arc through $p$ is transverse to that unit witness. Intersect the surviving center families, recheck the triple, lower count and $M$, and recheck common-alternator support agreement with each end. These steps preserve all actual generic center words, not merely the ones near the endpoint bearings.

The 125 surviving ordered pairs have the following $S_p,j,M$ and multiplicities. The two optional replay parts, split at support bitmask 31, have 14 and 111 respectively.

| $S_p$ | $j$ | $M$ | count |
|---|---:|---|---:|
| 1235 | 3 | 1234 or 12346 | 2 each |
| 1245 | 4 | 1234 | 4 |
| 1345 | 3 | 1234 | 2 |
| 1345 | 4 | 1234 | 4 |
| 12456 | 4 | 1234 | 2 |
| 12456 | 5 | 12345 | 22 |
| 12456 | 5 | 1235 | 21 |
| 13456 | 3 | 1234 or 12345 | 20 each |
| 13456 | 3 | 1235 | 14 |
| 13456 | 4 | 1234 or 12345 | 4 each |
| 13456 | 5 | 1235 | 4 |

## 3. The outer test

A hue missing at $p$ but occurring somewhere in **each** retained center word can be a guaranteed alternator at at most one unit neighbor. Indeed, if two distinct neighbors alternate it, take generic simultaneous charts in common absolute bearings. A center occurrence forbids that hue at both neighbors' equal absolute bearings by transverse unit translation. This fixes their entire alternating bits identically on that chart. The [same-phase diameter theorem](same-phase-alternator-diameter.md) and its midpoint argument now put $p$ in that closed hue, a contradiction. Thus each such hue already alternating at a middle end must be excluded from the guaranteed alternators at all outer ends. This does not require that the hue itself alternate at $p$.

If just one middle end has any forced reciprocal slot-zero labels, its corresponding through-arcs at $p$ allow unit witnesses of those labels only there and at its antipode. Of the disjoint outer seams at least one has neither endpoint there or at the antipode. Choose that seam, and exclude all such labels from both its endpoint supports. If neither or both middle ends have forced labels, impose no restriction of this type.

Starting with the joint center family, test an ordinary and an arbitrary end for that outer seam under these restrictions. Require disjoint guaranteed alternators and the cross-end through-arc restrictions of §2 for them. The replay gives **43** surviving middle pairs, **all with $S_p=12456,\ j=5$**. This necessary conclusion is already valid before the next two eliminations and therefore can be applied after exchange without circularity.

## 4. Two exterior rays or a reciprocal triple

In one case, at both middle ends the exterior $W_0\ne15$ forces $V_0=2$. Moreover $2\in M$ and whenever 2 occurs in a retained center word it occurs also in the antipodal slot. Write $p=0$, $e(t)=(\cos t,\sin t)$, $J$ for quarter-turn, and $[a,b]$ for the middle seam with $0<b-a<\pi/3$. By closedness and density the two short exterior reciprocal arcs
$$
        e(a)-e(a+\delta)\quad(\delta<0),\qquad
        e(b)-e(b+\delta)\quad(\delta>0)
$$
are in $F_2$ and connected through $p$, with limiting rays $Je(a),-Je(b)$. For a unit witness $e(t)\in F_2$, nonstraddling against that connected set gives
$$
                  \sin(t-a)\sin(t-b)\le 0 .
$$
Hence $t$ modulo $\pi$ lies in $[a,b]$. A generic occurrence of 2, moved slightly to avoid the endpoints, and its antipode would then put 2 in the interior of this full $15$ seam, impossible.

In each of the remaining **42** cases the replay checks $2\in M$ and that every retained center word using 2 has three exact $25$ slots. Thus some **actual** chart has three active slots for carrier 2, with companion 5. At this site the two distinct nonzero neighbors of 1 have to be 2 and 4: there is no 3, edge 16 is impossible, and edge 15 is nonrobust by the original active slot. Therefore 2 is indeed a signed carrier for the same circulation, by its nonzero 12 coefficient and the simultaneous property above. Exchange $1,2$ and $4,5$. The support remains $12456$, but the three active slots now have companion **4**, contradicting the necessary conclusion of §3. Only the symmetric witness consequences of the priority order were used. This proves the claim.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
