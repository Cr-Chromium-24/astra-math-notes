# Excluding the 98303 palette list

**Theorem.** No proper six-label unit-distance coloring of the real plane or of its real-algebraic points can avoid all four of
\[
                            256,\quad 346,\quad 356,\quad 456
\]
on unit equilateral triangles.

Use the signed thin \(12\) site \(p=0\) from [the bridge](98303-bridge.md). By [the marking theorem](98303-thin-marked.md) and [the radial triangle test](98303-radial-triangle.md), with the notation there, the remaining leaf \(b\) is marked and an exceptional word occurs. Name the two active pairs \(I=hc,\ J=sd\) so that every exceptional word alternates \(hb,c6\); by [the antipodal deletion, §1](98303-no-antipodal.md) we have \(h=2\) for \(b=5\), and \(h=1\) otherwise. Here \(h,s\) are the two hubs and \(b,c,d\) the three leaves. Ordinary words alternate \(I\) or \(J\) with lists containing \(b\). Angles are in degrees.

## 1. A short interval and an absent leaf

Use limiting directions \(u,v\) from the common \(hs,hd\) continua through \(p\). They have agreeing projection signs on every \(h\)-bearing arc and disagreeing signs on \(J\) arcs. Since an exceptional word uses \(h\) on all three projective axes, the angle \(\alpha\) between \(u,v\) is strictly below 60, and positive by the compulsory \(J\). By rotating and reflecting the coordinates put \(u=e_{-90},v=e_{\alpha-90}\), \(e_t=(\cos t,\sin t)\). The opposite-sign interval of axes is \(0<t<\alpha\) modulo 180.

Thus for generic offsets in \((0,\alpha)\) the hexagon with spokes \(t+60i\), \(i=0,\ldots,5\), is ordinary with **one** \(J\) and two \(I\)'s: the axis \(t\) must use \(J\) at one end, and the other two axes use \(I\). For offsets in \((\alpha,60)\) every ordinary word uses three \(I\)'s. Every exceptional word occurs in this latter interval after a shift by a multiple of 60.

We claim \(p\notin F_b\). Suppose otherwise. By the graph restriction in [the bridge, §4](98303-bridge.md), connectedness forces the edge \(db\) if \(h=2\), or \(cb\) if \(h=1\). In a one-\(J\) word a list between \(I,J\) must be \(b6\), since the other four labels are excluded by adjacency and \(b\) cannot occur alone.

* If \(h=2,\ b=5\), the row \(I,b6\) cannot complete both labels of \(db\). The choice from \(b6\) must be 6, and neither \(2\) nor \(c\) from \(I\) completes \(b\) with 6.
* If \(h=1,\ b\ne5\), the row \(J,b6\) must complete both labels of \(cb\). This requires \(s=2\) from \(J\) with 6, and thus \(c\ne5\); hence \(d=5\). Now the spoke \(b6\) between \(I,J\) is opposite an \(I\). The bilateral tangent list on this axis must avoid \(h,c\) by the opposite \(I\), and must lie in \(D(b6,J)\) by adjacency to \(J\), with \(D\) as in the bridge. It cannot use \(b,6\), nor \(s,d\) since \(sd6=256\) is forbidden. This is empty, impossible.

This proves the claim.

## 2. A joint limit of the two exceptional orientations on one side is impossible

Suppose both orientations of the exceptional word occur along generic sequences tending to the same offset from the **same** side. At each limiting spoke \(x\) on the circle about \(p\) all of \(h,c,b,6\) are supported, with \(hb,c6\) robust by their approaching arcs. The labels \(h,c\) have a common limiting secant direction there, namely the tangent on that side.

Take two adjacent such points \(x,y\) and any open \(J\) bearing about \(p\), also generic at \(x,y\) and avoiding parallels. The two lists at \(x,y\) in this same absolute bearing are disjoint subsets of \(h,c,b,6\) by transverse contact. They cannot be singletons since both centers support all four labels. Thus they partition the four labels into two pairs. Neither \(hb,c6\) is possible at either center by robustness, and \(h6\) is not an arc pair. Consequently one list is \(hc\). At that center the [large-component pair-cone lemma](large-component-pair-cones.md) applies by the hub finiteness of the bridge, §1. The limiting secants of \(h,c\) must have opposite strict signs on this radius, contradicting their common direction.

## 3. A through-label at an \(I\) end

Let \(q\) be an endpoint of a full \(I\) seam from \(p\), with a one-sided arc of \(I\) there. Suppose an exceptional slot approaches this same position and **one of \(h,c\)** in that slot persists on a through-arc of the circle about \(p\) at \(q\). We claim that \(q\) marks \(s\). In either case the through-label is absent from every open angular slot on the circle about \(q\), since unit contact from \(q\) transverse to the through-arc is impossible. The [signed endpoint theorem](large-component-literal-endpoint-charge.md) applies to \(hc\) by §5 of the bridge.

If \(h\) persists, the exceptional slot was \(hb\), so \(q\in F_b\). On the cycle through \(hc\) at \(q\) take the other edge incident to \(c\). If it is \(cs\), its only common completion choice avoiding \(h\) is the pair \(bd\): using 6 with a leaf cannot complete \(c\). Every adjacent angular row would then contain \(b\), giving a common mark of \(p,q\), impossible by [reciprocal switches](reciprocal-switch-single-hue.md) and \(p\notin F_b\). If the edge is \(cb,cd\) or \(c6\), every common completion avoiding \(h\) must use \(s\): otherwise two leaves and 6 would be required in a palette. This gives the claimed mark.

If \(c\) persists, the exceptional slot was \(c6\), so \(q\in F_6\). Take another nonzero incident coefficient at \(h\) in the signed endpoint conclusion. For \(hb\) or \(hd\) every common completion avoiding \(c\) uses \(s\), again giving the claim. The only remaining possibility is \(hs\). In this case the matching transfer to the other hub from the same endpoint conclusion gives a signed \(12\) site \(q\) with companion \(hc\) at \(h\) and another companion at \(s\). If thin, it would have a compulsory exact \(sc\) arc by the bridge, impossible. Thus two leaves are marked at \(q\), necessarily \(b,d\) since \(c\) has no arc.

The two marks cannot occur together on any generic list there: its neighboring list would have only \(h,s,6\) available, since \(c\) has no arc. The robust edge \(hs\) would require 6 on that neighbor, yet \(h6,s6\) are impossible arc pairs, no triple arc uses a hub, and 6 cannot be alone since \(q\in F_6\). Thus \(b,d\) alternate complementarily, covering the circle about \(q\). As \(p\notin F_b\), this gives a through-arc of \(d\) about \(q\) at \(p\). This contradicts the open \(J\) arc about \(p\). The claim follows.

## 4. Excluding a simple ordinary/exceptional boundary

Call the ordinary orientation \(N_0\) if the active \(I,J\) slots are the even positions, \(N_1\) otherwise. A simple boundary for this step has these properties:

* On one side all generic words are ordinary with fixed orientation and with fixed \(I,J\) positions.
* Locally at each of those \(I\) positions, every generic chart has that same pair or the slot of a single fixed exceptional orientation. Exceptional words occur arbitrarily close.

At each such \(I\) position there is a full seam end. In fact one side has the whole pair by closedness and the approaching exceptional list omits one label; the full common component is confined to the circle by [pair isolation](one-component-literal-pair.md). The label in common with the exceptional slot persists on a through-arc by closedness. Thus each of those limiting spokes marks \(s\) by §3.

If there are three \(I\)'s this is impossible by [the marked unit-neighbor bound](marked-unit-neighbors.md). Its hypotheses hold because \(p\) is on a nondegenerate \(hs\) continuum and has an open \(J\) arc. If there are two \(I\)'s the two marks are at spokes \(120^\circ\) apart, and \(p\in F_s\). But the remaining \(J\) slot supplies a one-sided open \(s\) arc at another spoke of the same hexagon, impossible by [the one-sided spoke obstruction, §1](245758-no-five-cycle.md). That obstruction uses only one hue and applies here with no change of palette hypotheses. Hence a simple boundary is impossible.

## 5. The boundary is forced

On \((0,\alpha)\) the ordinary orientation is constant on generic charts. Otherwise take a maximal subinterval of constant generic orientation with an endpoint in this open interval approached by the other orientation. Such an endpoint exists by openness of the chart classes and density. Use the two adjacent fixed \(I\)-type spokes at the endpoint (indices 1 and 2). They exchange \(I\) and \(b\)-bearing slots, with a whole \(I\) side at one of the spokes, so the radial formula (1) of [the triangle test](98303-radial-triangle.md) applies. On the connected interval of \(J\) axes \(0<\theta<\alpha\) its left side has constant sign, and its right side changes sign at the endpoint offset. The formula applies densely there by using either orientation of each generic \(J\) axis, since both sides flip under \(180^\circ\) shift. This is a contradiction.

We claim there is **no** ordinary interval at all in \((\alpha,60)\). Take any maximal subinterval of fixed ordinary orientation there, in the sense that every generic word in it has that orientation. If an endpoint is interior to \((\alpha,60)\), the other ordinary orientation must occur arbitrarily close from the exterior side of the subinterval. Indeed otherwise only exceptional words could cause maximality, and by §2 at most one exceptional orientation occurs arbitrarily close on that side. This would give a simple boundary with three \(I\)'s, excluded in §4.

At such an interior endpoint \(\gamma\) therefore apply the radial formula to spokes \(\gamma,\gamma+60\). For \(0<\theta<\alpha\) we have \(u\cdot e_\theta<0\) and \(\sin 3(\theta-\gamma)<0\). Thus the side of \(I\) at the first spoke must be the **left** side. It follows that any maximal interval of \(N_0\) reaches the left boundary \(\alpha\), and any maximal interval of \(N_1\) reaches the right boundary 60. If there is any ordinary interval and also an exceptional one, the ordinary interval has an interior endpoint, and the opposite ordinary orientation occurs arbitrarily close on its exterior side. All intervals of that opposite orientation reach the other boundary of \((\alpha,60)\), so the two ordinary intervals abut, leaving no room for an exceptional interval. But an exceptional interval does exist there by §1. This proves the claim.

At \(\alpha\) itself we now have a fixed ordinary orientation and two \(I\)'s plus \(J\) on one side. On the other side there is only the exceptional form, of one fixed orientation sufficiently close by §2. This is the simple boundary with two \(I\)'s, the final contradiction. No finiteness of the boundaries of angular charts was assumed.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
