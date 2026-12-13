# No all-antipodal thin chart in 98303

Use [the two-hub bridge](98303-bridge.md), with the signed thin site now called \(p\). Its two compulsory active pairs will be designated, in either order,
\[
                            I=hc,\qquad J=sd .
\]
Here \(h,s\) are the two hubs and \(b,c,d\) the three leaves. Besides \(I,J\) the symbol \(B\) denotes a slot containing \(b\). Write \(K_0,K_v,K_w\) for the nondegenerate common continua of \(hs,hd,sc\) respectively through \(p\), and \(u,v,w\) for any of their limiting unit secants there. On an open \(I\) arc the projections of \(u,v,w\) have respective signs \(+,+,-\) up to common reversal, and on an open \(J\) arc they are \(+,-,+\) up to reversal; use the two signed comparisons of the bridge. Any one such continuum has all distances to a rim point supporting either of its hues weakly on the side specified by the corresponding projection: a positive projection gives distances at most one, a negative one at least one. Indeed the limiting direction gives a strict point on the indicated side and nonstraddling gives the assertion. An exact \(I\) or \(J\) slot is an open arc, also called a seam piece.

**Claim.** A thin site cannot have the cyclic word
\[
                             I,J,B,I,J,B                              \tag{1}
\]
up to rotation and reversal. The two \(B\) slots need not be identical. In particular the unmarked words are reduced to the first and third forms in (1) of the bridge.

We use the slot description at the chosen center only. In particular we will not require a classification of the various terminal graphs.

## 1. Exceptional words

In an exceptional word \((hb,c6)^3\) with corresponding pair \(I=hc\), the hub \(h\) is fixed by the missing leaf \(b\), namely 2 if \(b=5\) and 1 otherwise. Here "missing" means outside the two pairs, not a claim about the center's supports.

Indeed, the row requires a common guard-link neighbor of \(h,b\) for the 6 in the opposite slot by the \(D(hb,\{6\})\) test. This must be \(s\); hence if \(b=5\), \(s=1\). Suppose instead \(h=2,\ b\ne5\). Then \(c\ne5\) because the central edge \(sc\) requires a peripheral choice from \(hb,c6\) avoiding both \(s,c\). This choice uses 6 and must use \(h\) since \(bc6\) is forbidden. Thus \(hc6\) is allowed. Now \(d=5\). In the bilateral intersection
\[
                S(p)\cap D(hb,c6)\cap D(c6,hb)
\]
only \(s,d\) are possible, and \(d=5\) is impossible in the second \(D\) since the only partner with \(56\) is 1, absent from \(hb\). This singleton-or-empty intersection is forbidden by the hub witness test. This proves uniqueness; the associated leaf \(c\) is of course fixed by the chosen pair list.

## 2. A forbidden adjacent exchange

Suppose (1) occurs on a sequence of generic charts tending to the spokes \(q_i=p+e_{\alpha+60i}\), where \(e_t=(\cos t,\sin t)\) uses degrees. Then it is impossible that, for another sequence tending to these same spokes, position 0 contains \(b\) and position 5 is \(I\).

For suppose otherwise. The two unit neighbors \(q=q_0,\ r=q_5\) each support \(h,c,b\) and each has robust edge \(hc\), by the approaching exact arcs and closedness of edge loci. Take the original sequence also generic at \(q,r\), excluding the finitely many parallel exceptions; the old charts are open so this is possible.

At each of the two positions 1 and 4, the slots of \(p,q,r\) are at the same absolute bearing. Their points are a translate of this unit triangle. Their lists are pairwise disjoint by transverse same-bearing contacts. Each choice of two labels from two slots must have a legal completion at the third. Indeed take the first genuinely in its chosen hue nearby, re-solve unit distance to the second arc by transversality, translate a little to make that second point genuinely its chosen hue while preserving the first margin, and complete the triangle. One further small translation makes the third genuine; upper semicontinuity keeps its label on the original list.

The slot of \(p\) is \(sd\). Those at \(q,r\) must therefore be \(hb,c6\) in one order. In detail, they use only \(h,c,b,6\) and cannot be singleton except for 6 since each of the other three is supported at both centers. If one is the singleton 6, the other must contain at least two labels from \(h,c,b\), including a leaf. The pair of that leaf with \(d\) does not allow 6. Thus both have size two and together partition the four labels. A pair \(hc\) is impossible by robustness at both centers, and \(h6\) is not a possible arc. This gives the stated partition.

Pass to a subsequence fixing these two orders. The order cannot switch between positions 1 and 4. Indeed position 1 at \(r\) approaches \(q\), so that slot is a robust edge there; if the orders switch it is the slot used at \(q\) at position 4, impossible at its own robust center. Therefore one neighbor uses \(c6\) at **both** positions. At that center the robust edge \(hc\) forces \(s\) in each slot adjacent to \(c6\): a completion avoids \(c\) and hence uses 6 there, with the other choice a common guard-link neighbor of \(h,c\), necessarily \(s\) if any. The two antipodal \(c6\)'s would force \(s\) at consecutive positions, impossible.

This proves the exchange prohibition. It is invariant under reflections, rotations, and designating the other of the two pairs as the one being exchanged.

## 3. No different ordinary word can approach

At a limit as in §2 take any other sequence of generic words at the same spokes. A pair of old antipodal \(I\)'s cannot both become \(J\). Indeed the relative sign of the \(u,v\) projections changes. Along subsequences at least one of the two projections reverses its strict sign. At the first spoke this puts the entire corresponding continuum \(K_0\) or \(K_v\) on its unit circle by the sided comparisons. The same reversal occurs at the antipodal spoke, putting the same continuum on two distinct circles, impossible. Likewise two antipodal \(J\)'s cannot both become \(I\).

Suppose the new word is ordinary, meaning that its symbols are all \(I,J,B\). Opposite positions cannot be \(I,J\) by the projection signs. If both old \(B\) positions become active, their new pairs have to agree. If both become \(I\), each old \(I\) adjacent to them must become \(J\), since adjacency excludes \(I\) and §2 excludes \(B\). This contradicts the preceding paragraph, and likewise if both become \(J\). If just position 5 changes to \(I\), with position 2 still \(B\), position 0 must become \(J\) by the same argument. Its opposite 3 cannot be \(I\) and cannot be \(B\) next to 2. Again both old \(I\)'s have become \(J\). These cases exhaust single changes by symmetry. Finally if both \(B\)'s remain, adjacency and opposite-pair exclusion leave only the same word or the simultaneous interchange of both pairs, the latter already impossible.

Thus every ordinary word approaching these spokes has the old pattern. This argument is at the level of the three symbols, so additional labels in the \(B\) slots cause no problem.

## 4. A through-arc excludes an exceptional change

If (1) occurs, consider the closed set of bearings with both \(I\) labels at positions \(0,3\), both \(J\) labels at \(1,4\), and \(b\) at \(2,5\). It contains an interval and is not the whole circle (consecutive translates of a full same-hue arc cannot coexist). Use an endpoint of a component interval of positive length. The original chart approaches the endpoint, since generic slots containing both labels of \(I\) or \(J\) have exactly that pair. Outside bearings occur arbitrarily close and can be taken generic. By §3 and finiteness of the word lists, locally all generic words are the original pattern or exceptional, with the latter occurring arbitrarily close.

Call the exceptional type \((hb,c6)^3\), with \(I=hc\), using §1 and reflecting or reindexing (1) as necessary. Its parity is also fixed sufficiently near the endpoint. In fact, on the old \(J\)-axis the signs of \(u,v\) are opposite. On the exceptional chart they agree, by the \(h\) at one position of that axis and common membership in \(F_h\) of the two continua through \(p\). The signs at both old \(J\) spokes are specified by the axis, and at least one of the two projections reverses, even if only the antipode carries \(h\). Only one of \(u,v\) can be normal to this axis, since they must agree on one open set of directions and disagree on another and are therefore not parallel. The reversing continuum is fixed. If both exceptional parities approached the endpoint, this same continuum would be confined to both unit circles at the old \(J\) spokes: both are approached with \(J\) from the old charts and with \(h\) from the exceptional ones. This is impossible.

At one of the old \(I\) positions every nearby generic word now contains \(h\), and at the endpoint there is an end of a full \(I\) seam: an interval on the old side carries the pair, whereas arbitrarily close exceptional slots omit \(c\). Let \(q\) be this end. It has a cycle through \(I\) by [the literal-pair theorem](one-component-literal-pair.md), but a **through-arc** of \(h\) on the circle about \(p\) passes through \(q\), by closedness. Its unit circle has no open \(h\) arc, since any \(h\)-witness transverse to that through-arc would be impossible. By the fixed-label property of [the bridge, §1](98303-bridge.md), a cycle through \(h\) then forces a non-6 mark at \(q\). Yet (1) represents each non-6 label at two antipodes, so no unit neighbor of \(p\) can have any such mark: compare simultaneous generic charts at the same absolute bearings, avoiding the finitely many parallel exceptions. This is the contradiction.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
