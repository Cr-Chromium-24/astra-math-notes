# The projected 229119 bridge forces a nonzero signed 12

Work in the relabeled list with omissions \(156,256,346,456\). We prove that the **no-signed-\(12\) hypothesis** of [the narrow-node reduction](229119-narrow-nodes.md) is impossible. Thus some primary block (from the opening or the endpoint construction, with either hub as primary) has an actual nonzero signed \(12\) coefficient. This is not by itself an exclusion of the list.

Suppose the hypothesis holds. Use the notation \(N,p,c,d,I\) of the reduction. There is a signed \(N\) site \(p\) with an exact open \(I=1d\) arc, and [the marking lemma](229119-narrow-marked.md) gives the mark 2 there. The site does **not** support 2. Each generic word alternates \(T\) (contains 2) with choices of \(I\) or
\[
                            C\in\{c5,c6,c56\}.
\]
We will first exclude every such site with \(c=3\), then use that result when \(c=4\). We use the [uniform completion test](229119-narrow-marked.md), §1, in addition to disjointness on simultaneous generic absolute bearings at unit neighbors. In particular a slot containing \(35\) excludes 6 at the other center, and one containing \(36\) excludes 5: the sole completion of \(56\) is 3.

Each full \(I\) seam on the unit circle about \(p\) is a closed arc of width strictly between \(0\) and \(60^\circ\); its two ends are signed sites with port \(d\) at 1, by [strict chords](229119-strict-chords.md) and [the clopen endpoint theorem](clopen-two-sided-charge.md). The open interior has exact \(I\) on a dense set of generic bearings, since no triple continuum involves 1. At either end non-\(I\) slots approach, else the seam would extend. All cited signed-site tests use whole clopen blocks at these ends, not a claim that the endpoints in question are signed in every other block.

## 1. The case \(c=3,\ d=4\)

Let \(z\) be any end of an \(I=14\) seam. If \(z\) supports 2, it cannot mark 2 by [reciprocity](reciprocal-switch-single-hue.md) with \(p\). By the terminal test of [the reduction, §3](229119-narrow-nodes.md), \(24\) is robust at \(z\) and its rim is covered by \(3,5\). No \(C\) slot at \(p\) is then possible: opposite \(35,356\) the two covering hues are excluded directly; opposite \(36\) they are excluded by disjointness and the uniform completion test. But without \(C\), the rim of \(p\) is covered by \(2,4\), ruling out the robust edge \(24\) at \(z\) by [the circle-cover test](229119-signed-activation.md), §2.

Thus \(z\) lacks 2. Slots of type \(C\) must approach it, so at least one of \(35,36\) is robust there. **No slot at \(z\) can be a subset of \(356\)**. Indeed, if \(35\) is robust, the common peripheral choice in the row of such a slot must use 6 from it, but no hue completes both \(36\) and \(56\). If \(36\) is robust the choice must use 5, equally impossible. Here the peripheral choice always uses one hue from each of two adjacent slots.

At each common generic bearing with \(I\) at \(p\), the slot of \(z\) must therefore contain 2, since it omits \(1,4\). At each \(C\) bearing it omits all of \(356\), by disjointness and uniform completion. It again contains 2 since \(1,4\) are supported at \(z\) and \(14\) is robust there, excluding the singletons 1 and 4 and the slot \(14\). Thus \(z\) marks 2 by alternation at \(p\) and disjointness at consecutive slots. Both ends cannot mark 2 at distance below one, by [the one-mark gap](one-alternating-hue-unit-gap.md). This excludes the case.

## 2. Two normal axes when \(c=4,\ d=3\)

Translate \(p\) to zero. Take unit limiting secants \(v,w\) at zero of the nondegenerate common continua \(K_{14},K_{34}\), respectively, given in [the reduction, §4](229119-narrow-nodes.md). As usual, the clopen local choices for 4 there may be made at every candidate site with the indicated graph before subsequences selecting charges.

On an open \(I=13\) slot the projections of \(v,w\) onto the radius have **opposite** strict signs, by strict pair cones. On an open \(C\) slot they have the **same** strict sign, by nonstraddling on the 4 component through zero. In more detail, a nonzero secant projection gives a strict distance comparison to a point of the corresponding continuum, and hence the same weak comparison throughout it. A zero projection at an interior bearing is impossible since it would give both strict comparisons along the arc against one sufficiently short secant. On either kind of slot the component comparison for a positive projection is distance at most one, and for a negative projection distance at least one. The signs cover a dense family of projective axes: one of the two opposite slots is always \(I\) or \(C\). Consequently **every** limiting direction of every common \(34\) continuum through zero equals \(w\). Indeed on \(I\) all such directions agree in projection sign by the common 3 component, and on \(C\) by the common 4 component. Two different directions would disagree on an open set of axes.

Consider all ends of full \(I\) seams.

* An end lacking 2 must be on an axis normal to \(v\) or \(w\). Otherwise the product of the two projections has constant nonzero sign nearby; since \(T\) cannot approach, \(I\) could not give way to another slot. At most one such end lies on each normal axis: near the antipodal bearing all generic slots carry 2, since the original ones omit it.
* An end supporting 2 cannot mark 2 by reciprocity with \(p\). Thus it marks 3 and 5, and its rim is covered by \(4,5\), by the terminal test of the reduction. In particular there are at most **two** such ends by [marked unit neighbors](marked-unit-neighbors.md) in hue 3, using the nontrivial component at \(p\) and its open \(I\) arc. Moreover 4 and 5 alternate complementarily about any such end, since consecutive slots are disjoint.

There are thus at most four distinct ends. No generic word can have three \(I\)'s. Indeed the three positions would be \(120^\circ\) apart and lie in three full seams, each shorter than \(60^\circ\). Those seams have six distinct ends since two such arcs cannot even abut while containing the given two positions. Thus **every** word with \(I\) has also a \(C\).

In fact every end \(z\) supporting 2 is normal to \(w\). On every simultaneous word with an \(I\), the opposite slot at \(z\) in the same absolute bearing misses 3; the slot there opposite a \(C\) misses 4. The \(I,C\) positions have the same parity, and 3 and 4 are both marks at \(z\). Thus at the antipode of the \(I\) bearing the slot at \(z\) contains \(34\). In particular as \(n\) varies over the \(I\) arc up to \(z\), all points \(z-n\) lie in \(F_3\cap F_4\), by density and closedness. This gives a circular common continuum through zero normal there to \(z\). Its tangent ray is \(w\) by uniqueness, proving the assertion.

## 3. The other normal gives a new active 14

Choose a full \(I\) seam. Its ends must lie on **different** normal axes, by their separation strictly between zero and one. In particular the axes are distinct. Let \(q\) be the end normal to \(v\); it lacks 2 by §2. Slots of type \(C\) approach \(q\). The \(w\)-projection keeps its strict sign in a neighborhood, so the \(v\)-projection changes sign between the \(I\) and \(C\) approaches. Each kind of slot uses a hue of \(K_{14}\). By the weak distance comparisons of §2 this whole continuum lies on the unit circle about \(q\). It supplies an open exact \(14\) slot there, since no triple continuum involves 1. This slot is active because \(q\) supports \(1,3,4\) by the \(I,C\) approaches.

Thus \(14\) is **not** robust at \(q\). By the signed \(13\) endpoint conclusion and balance, \(15\) must be the other signed port edge at 1: signed \(12\) is excluded and \(16\) impossible.

If neither \(35\) nor \(36\) is robust at \(q\), the cycle through \(13\) requires \(34\). The graph then contains \(13,15,34\), and its only possible further edges are \(45,46,56\). This is an \(N\) record with \(c=3\), which was excluded in §1 because \(14\) is active. To justify this use of the table in the reverse direction, each graph shape in the reduction admits at most two records with these ports (the two sector branches). For each \(c\), connectivity of the cycle through \(1c\) requires a path from \(d\) to 5 using \(d5,d6,56\), leaving at most five edge subsets: either \(d5\) with arbitrary further choices, or \(d6,56\) together. Hence the 20 \(N\) records on ten graphs in [the reduction, §3](229119-narrow-nodes.md) exhaust **both** branches for each such graph and its sole port pair.

There remains a robust \(35\) or \(36\) at \(q\). As in §1 this bars every slot contained in \(356\). Neither can a slot contained in \(1356\) use 1: singleton 1 is impossible by support, \(13,15\) are robust, and neither \(16\) nor a triple with 1 is an arc. Thus the entire rim of \(q\) is covered by \(2,4\), which must alternate complementarily.

## 4. The final through-arc

Take any full \(14\) seam about \(q\). Its two ends are strictly less than one apart and each is signed with port 4. Let \(r\) be either end. If \(r\) supports 2, it cannot mark 2 since \(q\) marks 2 and lacks it. The terminal test of the reduction would force robust \(24\) at \(r\), impossible by the \(2,4\) coverage about \(q\).

Hence \(r\) lacks 2. The same coverage now gives a through-arc of 4 on the circle about \(q\) through \(r\). Thus no open slot at \(r\) carries 4, since any unit witness transverse to that through-arc is impossible. At \(r\) there is another signed port at 1, either 3 or 5.

* With port 3, every adjacent row avoiding 4 must complete the robust edge \(13\) with \(25\) or \(26\), forcing a mark 2.
* With port 5, a row avoiding both 2 and 4 would have to complete robust \(15\) with \(36\) and robust \(14\) with \(35\). Since the two slots are disjoint, one slot must contain both 5 and 6, and cannot contain 3. The only such list is \(56\). But the cycle through \(15\) requires another edge at 5, one of \(35,45,56\) since 2 is absent. None permits a \(56\) slot: for the first two edges this would require a common guard-link neighbor, and for the last it is immediate.

Every row therefore meets 2, giving this mark at **both** ends in either case, contrary to the one-mark gap. This proves the claim. All calculations used are those of the narrow-node reduction and its cited inputs; no extra search or assumption about finiteness of switch sets is needed.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
