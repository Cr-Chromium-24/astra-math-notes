# A thin 229119 site marks the remaining leaf

Use [the thin word list](229119-thin-words.md), including its preparation, signs and notation. We show that \(b\) is an actual alternating mark. Some arguments parallel [the 98303 all-antipodal exclusion](98303-no-antipodal.md); we give the checks because the guard link has changed.

## 1. Adjacent exchanges

Suppose two adjacent points \(r,t\) on a limiting six-spoke chart on the circle about zero each are approached by exact \(I=hc\) and by \(B\) slots. They support \(h,c,b\) and have robust \(hc\). At **any** open \(J=sd\) bearing about zero, chosen simultaneously generic at \(r,t\) and off the finitely many parallels, the corresponding lists at \(r,t\) are \(hb,c6\) in some order.

Indeed at the same absolute bearing the three lists form a translated unit equilateral triangle. They are disjoint, and each choice of labels from two lists extends to the third, by [the translated-triangle argument, §2](98303-no-antipodal.md): realize one genuinely, adjust transversely on the open second arc, and use successive tiny common translations preserving the earlier genuine margins. The lists at \(r,t\) use only \(h,c,b,6\). The only possible singleton is 6. If one were 6, each label of the other list would have to complete **both** \(s6,d6\), giving only \(h\) if \(d\in34\) or only 3 if \(d=5\). This is impossible. The lists thus partition four labels into two pairs. Neither can use \(hc\), robust at both centers, and \(h6\) is not a possible pair. This proves the assertion.

If \(J\) occurs at antipodes in an open chart at zero, this adjacent exchange is **impossible**. In using this assertion assume the two \(J\) positions are the bearings of \(r-t\) and \(t-r\) on the limiting grid and approach those bearings. Compare both on the approaching charts. The order of the two lists cannot switch between these positions: a list at \(t\) approaching \(r\) gives its robust edge at \(r\), so that same list cannot be an open slot at \(r\). Thus one of the neighbors uses \(c6\) at both antipodes. There the robust edge \(hc\) forces 6 from each such slot in its common completing pair, and the neighboring slot must use the unique common guard-link neighbor of \(h,c\) (the other hub if \(c\in34\), and 3 if \(c=5\)). This places that label at consecutive slots, impossible.

## 2. Deleting the all-antipodal form

Suppose a chart \(I,J,B,I,J,B\) occurs, and approach a limiting grid with that form. In comparison with any other ordinary form approaching the same grid, no adjacent \(I,B\) can exchange to \(B,I\) by §1: the two \(J\)'s are in exactly the indicated directions. Likewise with \(I,J\) interchanged.

Nor can the two opposite \(I\)'s both become \(J\). The sign of the product of the \(u,v\) projections changes. Passing to subsequences at least one of those two projections switches sign at the first spoke, hence also at its opposite. Either kind of slot meets the corresponding common continuum \(K_0\) or \(K_v\), so both limits put the same nondegenerate continuum on two different unit circles, impossible. Similarly the two \(J\)'s cannot both become \(I\).

These prohibitions force the original ordinary pattern, at the level of symbols. In detail, opposite \(I,J\) are impossible by the sign product. If both old \(B\)'s change, their new pairs agree, say \(I\). Both adjacent old \(I\)'s then become \(J\) by the exchange prohibition, impossible. If only the last \(B\) changes to \(I\), the first \(I\) must become \(J\), and its opposite cannot be \(I\) nor can it be \(B\) next to the unchanged \(B\). The other single changes are symmetric. If both \(B\)'s remain, adjacency and the antipodal prohibition similarly leave only the old pattern.

Take the closed set of angles where the indicated two \(I\)'s, two \(J\)'s and two \(b\)'s all hold as supports. This contains an interval and is not the entire circle by transverse unit noncontact. At an endpoint of a component interval of positive length, generic charts on the interval have the given pattern. No different ordinary form can approach, so an exceptional form must approach, with \(h=2,c=4,s=1,d=3,b=5\) after naming \(I,J\) appropriately. In fact near this endpoint it has just one possible orientation. On the old \(J\) axis the \(u,v\) signs disagree. On its exceptional replacement they agree, since one end carries \(h\), common to \(K_0,K_v\). Only one of \(u,v\) can be normal to that axis, since their projections agree on open \(I\) but disagree on open \(J\), so their directions are neither equal nor opposite. One fixed sign must switch. If both orientations approached, the reversing continuum would again lie on both circles: the old \(J\)'s approach both points and the \(h\) approaches each of them in one of the two orientations.

At the old \(I\) point where the exceptional slot is \(hb\), an \(I\) seam therefore ends with a through-arc of \(h\). Indeed the old pair fills the interval up to the endpoint, and exceptional slots missing \(c\) approach from outside. The full component is confined to that circle by [literal-pair confinement](one-component-literal-pair.md). A through-arc of \(h\) rules out all open \(h\) slots at the endpoint by transversality. Yet the endpoint has a robust cycle through \(h\) by [strict chords](229119-strict-chords.md). Take a nonincident edge of this cycle: by the fixed-label property in [the projected start, §1](229119-projected-start.md), every adjacent row avoiding \(h\) must contain one fixed non-6 label. This is a mark, impossible since the old chart at zero uses **each** non-6 label at two antipodal places, excluding it as a mark at every unit neighbor by equal-bearing contact. This proves the deletion.

## 3. If \(b\) is not marked there is no exceptional chart

Suppose \(b\) is not marked and some exceptional word occurs. Take \(h=2,c=4,s=1,d=3,b=5\), so this word is \((25,46)^3\). Its three \(h\)-positions show the angle between \(u,v\) is less than \(60^\circ\): their strict signs agree on all three projective axes. Hence \(J\) can occur on only one axis in any chart. A word not marking \(b\) is now \(I,J,I,B,J,B\) up to the symmetries, by §2. Both 1 and 3 are therefore barred as marks at **every** unit neighbor.

No \(I\) seam can end at a point with a through-arc in either 2 or 4. In that case every open slot there omits the through-label. On a cycle using \(24\), use the other edge at the non-through end. The common peripheral options avoiding the through-label are:
\[
\begin{array}{c|c|c}
 \text{omitted}&\text{edge}&\text{options}\\ \hline
 2&14&35\\
 2&34&15,16\\
 2&45&13\\
 2&46&13,35\\
 4&12&35,36\\
 4&23&15,16\\
 4&25&13,36
\end{array}
\]
Each row forces mark 1 or 3. (Only the inclusion in the displayed options is needed.)

Now take a common limit grid of ordinary and exceptional words, by connectedness and density. In a neighborhood two fixed projective axes cannot carry \(J\): the closed interval of opposite signs has length strictly below \(60^\circ\). Choose adjacent representatives \(r,t\) of these axes. Every nearby ordinary word has \(I,B\) there in some order, and each exceptional word \(25,46\) in some order.

* If both exceptional orders approach, each point supports \(2,4,5,6\) with robust \(25,46\). Compare their slots on the two antipodal \(J\)'s of the fixed unmarked word at zero. The lists partition \(2,4,5,6\) into two pairs, since no singleton is possible. The only such partition avoiding \(25,46,26\) is \(24,56\). At least one center has robust \(24\) from the ordinary word, so uses \(56\) at both antipodes. Its robust \(25\) forces 3 on each adjacent slot, impossible.
* If both ordinary orders approach, at the same two bearings §1 gives the partition \(25,46\). One center has robust \(25\) by the exceptional approach, so uses \(46\) at both antipodes, forcing 1 in adjacent slots via the robust \(24\). This too is impossible.

Thus there is locally only one order of each kind. The position carrying ordinary \(I\) shares a label with its exceptional replacement, giving a through-arc. Moving from a nearby ordinary interior to an exceptional interior there must be a full \(I\) seam end inside that neighborhood. This contradicts the preceding table.

## 4. The simultaneous reversal

If \(b\) is unmarked, §§2–3 leave every projective axis on generic charts with at least one \(I\) or \(J\) end. Thus \(w=-v\), because their signs are strictly opposite on a dense set of axes. As in [the 98303 reversal, §1](98303-thin-marked.md), the axis normal to \(v\) has \(I\) on one side and \(J\) on the other, since the \(u\) projection does not vanish there. The active end is at one fixed orientation of that axis near it on both sides. Indeed if opposite orientations were used arbitrarily close on different sides, the \(v\) projections on the selected bearings would have the same sign. A positive sign confines \(K_v\) to both limiting closed unit disks; a negative sign does so to \(K_w\). Those disks touch only at zero. This proves the orientation claim by taking the nonempty sets of limiting orientations on the two sides.

Let \(z\) be this common limiting end. The \(I,J\) arcs reach \(z\), making it an end of both full seams. The sign switches for \(v,w\) place both \(K_v,K_w\) on the unit circle about \(z\). Thus \(z\) has open exact \(hd,sc\) slots, since a nondegenerate continuum on a circle contains an arc and no triple continuum contains a hub. In particular neither pair is robust there. The two incoming edges \(hc,sd\) are robust there and on cycles, by the literal endpoints. Use the signed endpoint block from \(hc\) with primary \(h\).

The [same verifier](verify-229119-thin.js) checks that this is impossible. Use \(h=1,s=2,c<d\) by naming the two pairs as needed. In the primary family at \(z\), require port \(c\), robust edges \(hc,sd\), no \(hd,sc\), and a second incident edge at each hub (respectively \(hs\) or \(hb\), and \(hs\) or \(sb\)). Both indicated exact slots \(hd,sc\) must occur somewhere in the retained family. Compare any unmarked ordinary word of the third or fourth kind in the list (the non-all-antipodal forms) with a simultaneous word at \(z\). On equal absolute bearings require disjointness and the two uniform completion tests of [the complementary reduction, §4](229119-complementary-five.md) in every slot, allowing all relative rotations. With the stored representative words, the counts are
\[
\begin{array}{c|r|r|r|r}
 (I,J)&\text{origin words}&\text{terminal records before slot checks}&
          \text{terminal graphs}&\text{matches}\\ \hline
 (13,24)&16&58&26&0\\
 (13,25)&10&65&28&0\\
 (14,25)&4&30&14&0 .
\end{array}
\]
The calculation includes both additional exact slots as family tests, not as mandatory positions in the simultaneous word. The primary family is unpruned by any no-activity hypothesis, and no common circulation between the two endpoint blocks is used. This contradiction proves \(b\) marked.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
