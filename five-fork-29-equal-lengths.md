# The p arc equals the closed separate-edge span

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the exact fork at Y=0 of [Part 26](five-fork-26-lengths.md) in the jointly terminal sample and high component with no four–five edge. Assume here only the longer alternative of that part:
                   
                        60°≤w≤l≤120°.

The exclusion of the shorter alternative is separate. Use P for the short closed arc of full p directions and I for the open separate-edge span. Rotate to
                   
                 I=(90°,90°+w),    P=[90°−a,90°+w+b],
                 a,b≥0,   l=w+a+b,   δ=w−60°.

**Theorem.** We have a=b=0. If w<120° we can further orient by reflection if necessary so that at all simultaneous generic offsets
                   
             δ<t<60° :   * H K D K H,

at R,U,L,Z,M,V of bearings 60r+t in order, with * either K or D. The assertion does not require constancy of that first position, or of leaf choices. The generic statuses are K (carries k, the hue missing at Y), H (a hub edge pi or pj) and D (the separate edge de), as in Part 26.

## 1. The gaps and the strict interval

For 0<t<60° both R,Z are low by [Part 24](five-fork-24-away-tie.md) and have only K,D as possible generic statuses. On an axis with a perpendicular in P but not in the closure of I, both positions generically have to send. On an axis with both perpendiculars outside P, only H,K are possible. Adjacent generic slots have disjoint lists.

These tests give
                   
               δ<t<δ+b : D K H D K H,
                60°−a<t<60° : D H K D H K.

Indeed the two sending positions forced by a gap are U,M in the first and L,V in the second. Their four neighbors have to be nonsenders of the indicated types. These open intervals do not overlap since l≤120°. On the intervening open interval
                   
                           δ+b<t<60°−a

the statuses on U,L,M,V are constant by [Part 25](five-fork-25-switch-block.md), as P lies strictly in (30°,150°) after subtracting t. In each adjacent pair U,L and M,V one has H and one K.

Suppose the intervening interval and one of the gaps are nonempty. At their common end the four indicated statuses cannot change. Indeed a change exchanges H,K at an adjacent pair. At least one member must be high by the [adjacent low-switch test](unequal-five-1-axial.md). Its neighbor among R,Z must be a low switch kde because the high member retains k and at least one of d,e, barring either passage there. As in [Part 25 §1](five-fork-25-switch-block.md), this makes the other member of the exchanging pair high as well: use [Part 12](five-fork-12-every-edge.md) at order five, or the impossible four active edges from k at order six against low flanks kde and kp with one leaf. No strict sign condition at the common end is used in that step.

This would require low switches at **both** R and Z. On the gap side both have D, so K must occur cofinally on the intervening side at each of R,Z. But K at R requires H at U,V, whereas K at Z requires H at L,M. These demands conflict with the constancy of the four statuses there. This excludes the change. If both gaps are nonempty with no intervening interval, the change directly between their two words is likewise impossible: the D passages at R,Z already exclude the necessary high.

Consequently if there is any gap, after a possible reflection θ↦180°+w−θ we have a=0, b>0 and the word D K H D K H throughout δ<t<60°. Indeed the other four statuses force both D's by adjacency, and the reflection exchanges a,b as well as reversing indices r↦3−r at offset w−t in that interval.

## 2. Excluding the repeated word

More generally suppose a=0 and δ<60°, with the word D K H D K H throughout δ<t<60°, whether or not b is positive. Now use the six fixed sites at t=0. On small negative generic offsets the word is
                   
                             H D K H D K

by reindexing. Thus R and Z retain p. Name d by the genuine sectors of d at Y just below 90° by [Part 1](five-fork-1-projection.md). The other letter e cannot have full direction 90°: its full directions lie in [90°+w,270°] by the opposite signs on the separate-edge activations of [Part 9 §1](five-fork-9-open-span.md), passing to the endpoints of I.

On Γ_Z near Y with tangent 90° only p,d can occur since the leaves miss P. Therefore d is compulsory since Z retains p. This arm is strictly exterior to R off Y while the d rays just below 90° point toward R. By [nonstraddling](equal-four-1-contacts.md) R must miss d. In particular R has K at small positive offsets, which already contradicts the proposed word if δ=0.

For δ>0 both U,M at t=0 have a perpendicular strictly in I. They are low by Part 24, and only K,D are possible on their neighboring generic positions. On small positive offsets R sends, so U has D. Its D passage at t=0 forces R to lack both d,e, whence R is low (order four is impossible). Thus R switches H to K at a low list kp with one leaf. The V slot now switches K to H since D there is impossible at small positive offsets: the axis parameter 120°+t lies beyond w. Hence V must be high by the adjacent low-switch test. At M we have D on the negative side and must have K cofinally, since V has k and at least one of d,e. This again gives the forbidden high with low flanks kde and kp with one leaf, by the argument of §1.

Thus there is no gap, and by reflection neither repeated word on δ<t<60° is possible even when a=b=0. Of the four orientations of the adjacent pairs in §1 this leaves the two in which U,V have the same status. They are exchanged by the stated reflection. Choose H there; then Z has D by adjacency. This gives the theorem, including equality w=l=120° in the assertion on the lengths only.
