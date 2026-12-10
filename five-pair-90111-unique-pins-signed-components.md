# A 90111 pin has one cusp pair and a signed exception-component obstruction

Research note. Use the hypotheses and notation of the [90111 short-arc and finite pinning theorem](five-pair-90111-short-arc-alternation-veto.md). Thus \(O_i\) are genuine pure opens in a same-profile dense-open weak sample, \(F_i=\overline{O_i}\), and \(C\) is one component of \(F_1\) meeting \(O_1\). Set
\[
   B_C=C\cap F_2\cap F_3\cap(F_4\cup F_5\cup F_6),\qquad
   P_C=\bigcup_{p\ne q\in B_C}\big(S(p,1)\cap S(q,1)\big).
\]
Use also the [global guard cone theorem](guard-global-cone-six-contacts.md): \(|B_C|\le6\), \(\operatorname{diam}C\le1\), and all secants of \(C\) from any \(p\in B_C\) are contained in a global cone of aperture \(\le120^\circ\). Here \(S(p,1)\) denotes the exact unit circle. None of the claims below treats an arbitrary common support point on a circle as an actual pair of genuine neighbors.

**Main consequence (§4).** There are no bi-oriented pins in a full same-profile dense-open 90111 sample. The common closed pure-open support \(F_2\cap F_3\) is locally contained in a Lipschitz graph at every point of the open guard unit shadow \(O_1+S^1\), and has finite length on each compact subset of that shadow. The 90111 profile itself is not excluded.

## 1. Uniqueness and the pinned short arc

Each \(y\in P_C\) has a **unique** unordered pair \(\{p,q\}\) contributing it. Otherwise \(S(y,1)\) contains at least three distinct points of \(B_C\). Their shorter circular angles are pairwise at most \(60^\circ\), by \(\operatorname{diam} C\le1\). With one point at angle zero, the other two unwrap in \([-60^\circ,60^\circ]\); the span is at most \(120^\circ<180^\circ\), so in fact the whole span is at most \(60^\circ\). From a middle point the secants to the two outer points make angle \(\pi-\gamma/2\ge150^\circ\) by the inscribed angle formula, where \(\gamma\le60^\circ\) is their angular spread. This contradicts the global cone at the middle point.

Consider shrinking opposite-shell gaps: \(x_n\in O_1\cap C\), \(a_n\in O_2\), \(b_n\in O_3\), \(|x_n-a_n|=|x_n-b_n|=1\), \(a_n,b_n\to y\), \(x_n\to x\). For all sufficiently large \(n\) their shorter angular gap about \(x_n\) is arbitrarily small. The opposite narrow rectangles from the short-arc theorem supply two distinct points of \(B_C\). By its finite pinning proof these pairs can be taken to be the fixed \(\{p,q\}\) for all sufficiently late \(n\): any other repeatedly occurring pair, by finiteness and the intermediate-shell contacts, would also contribute \(y\), contradicting uniqueness. In particular \(y\in P_C\).

Every limiting \(x\) lies on the closed shorter arc of \(S(y,1)\) from \(p\) to \(q\), an arc of width \(\le60^\circ\). If \(x=p\) or \(x=q\) this is immediate. Otherwise \(|x-y|=1\) and the two narrow rectangles in polar coordinates about \(x_n\) converge to the two branches of \(S(y,1)\) from \(x\). More explicitly, write \(\theta=\arg(y-x)\). If a cusp point has distance \(r>0\) from \(x\), its direction from \(x\) is \(\theta-\arccos(r/2)\) on the minus branch and \(\theta+\arccos(r/2)\) on the plus branch. The sign remains fixed on a subsequence. At \(y\), this is a rotation from direction \(x-y\) by \(+2\arcsin(r/2)\) on the minus branch and by \(-2\arcsin(r/2)\) on the plus branch. These angular distances from \(x-y\) are at most \(60^\circ\) each, because all points involved lie in \(C\). The two cusps are on opposite sides of \(x\) on an arc of width at most \(120^\circ<180^\circ\), and their chord is at most 1. The arc is therefore the shorter one and has width at most \(60^\circ\).

Fix the absolute orientation by denoting the cusps as \(q,p\) in the positive (counterclockwise) order of their **shorter** arc on \(S(y,1)\). For any shrinking-gap sequence with a genuine guard limiting center \(x\in O_1\cap C\), the limiting \(x\) is in the interior of this arc: it cannot be either cusp since \(O_1\) is disjoint from \(F_2\cup F_3\). The minus rectangle therefore uses \(p\) and the plus rectangle \(q\) for all sufficiently late witnesses, since otherwise a fixed opposite branch assignment would survive on a subsequence and violate the branch formula at \(x\). This labeling does not depend on which genuine limiting guard center along the arc is used.

## 2. One orientation separates components; two lock them onto the circle

Suppose along such a sequence the shorter positive angular interval about \(x_n\) runs from the actual 2-neighbor \(a_n\) to the actual 3-neighbor \(b_n\). Then
\[
 |p-a_n|<1<|p-b_n|,\qquad |q-b_n|<1<|q-a_n|.                    \tag{1}
\]
Indeed in the minus rectangle a cusp's angle is \(\varphi=\lambda-\alpha(r)\) for some \(\lambda\) strictly between the two neighbor angles, where \(r\le1\) and \(\alpha(r)=\arccos(r/2)\). For a neighbor of angle \(t\), its squared distance to the cusp minus 1 is \(r^2-2r\cos(t-\varphi)\). For the first neighbor the angular difference is slightly less than \(\alpha(r)\), hence near; for the second it is slightly greater, hence far. There is no wrap or cosine turning point for these sufficiently short intervals, since \(\alpha(r)\in[60^\circ,90^\circ)\). The plus rectangle reverses the signs. The strictness holds because a four-way cusp cannot lie on an actual exception's unit wall. If the short positive interval instead runs from 3 to 2, both sign pairs reverse.

There is no exact unit pair between \(O_i\) and \(F_i\). Thus for an actual open \(i\)-root, its distance from a connected subset of \(F_i\) is entirely \(<1\) or entirely \(>1\), whichever holds at one point of the subset. Equation (1) shows that **neither** the \(F_2\) components **nor** the \(F_3\) components through \(p\) and \(q\) can coincide. It also gives a signed limiting restriction: for the displayed order the \(F_2\) component of \(p\) and the \(F_3\) component of \(q\) are contained in \(\overline B(y,1)\); the opposite two are in its closed exterior. This holds without assuming an open or locally connected germ at either cusp. The \(F_2\) component containing \(y\) cannot contain \(q\), and the \(F_3\) component containing \(y\) cannot contain \(p\), because the corresponding actual roots approach \(y\) and hence see \(y\) at distance \(<1\) while seeing that cusp strictly farther than 1. The reverse orientation interchanges \(p\) and \(q\) in all statements.

Call this pin **bi-oriented in \(C\)** if both orders occur along shrinking-gap sequences with genuine guard limiting centers, which may be different points of the pinned arc. As the absolute branch assignment is the same, the two closed-disk restrictions stack to give:
\[
 \text{each of the four \(F_2,F_3\) components through \(p,q\)
        is contained in \(S(y,1)\).}                              \tag{2}
\]
Every connected component of any \(F_i\) has diameter at most 1: if two points had distance \(>1\), all sufficiently close actual open \(i\) points near the first would strictly straddle that component, giving an exact unit contact. Thus the components in (2) are singletons or closed circular arcs of width at most \(60^\circ\). To see compactness, components of closed sets are closed, and here are bounded by containment in the unit circle; connected subsets of that circle not containing the full circle are intervals in a suitable angular chart. In particular **none of the four components contains a genuine open point of its hue**. A small open pure disk through such a point would lie in the same connected component of \(F_i\), which is impossible for a set contained in a circle. This is about connected components of the closed \(F_i\), not just closures of individual open components.

## 3. The Lipschitz exception requires the two-orientation obstruction

Fix \(y\in F_2\cap F_3\) and an actual pure guard \(x\in O_1\cap C\) unit from \(y\). Put \(e=x-y\) and \(M=F_2\cap F_3\). If the common support fails to have a local radial secant bound
\[
                   |(r-s)\cdot e|\ge c|r-s| \qquad(r,s\in M)
                                                                        \tag{3}
\]
in any neighborhood of \(y\), choose distinct \(r_n,s_n\to y\) in \(M\) whose secants become perpendicular to \(e\). Approximate \(r_n\) by actual 2 and \(s_n\) by actual 3 within \(o(|r_n-s_n|)\). Choose their joint exact unit center tending to \(x\), using the formula midpoint plus or minus \(\sqrt{1-d^2/4}\) times the unit perpendicular to the secant, for secant length \(d\). Such centers lie in a fixed small genuine pure-1 ball about \(x\) for large \(n\), hence in the same connected \(C\). A second sequence is obtained by approximating \(r_n\) in actual 3 and \(s_n\) in actual 2, using the same choice of limiting center. After a subsequence the two shorter angular orders are opposite at all late \(n\): the ordered 2-to-3 secant vectors in the two sequences tend in direction to opposite tangents, while the root-to-shell direction tends to \(y-x\) in both. Equivalently the determinants of the radial direction with the two ordered secant directions have opposite nonzero signs in the limit. The pin is therefore bi-oriented.

Consequently, if the pin has even one attached genuine open point in one of the four indicated exception components, (3) does hold locally at \(y\) for every such genuine guard \(x\) through the pin. The local Lipschitz graph for \(M\) then follows by injective projection along \(e\) as in the prior short-arc theorem. Also (3) holds whenever the genuine \(x\) belongs to a component \(C\) for which \(y\) is not a pin, or is a pin but \(x\) is not on its short arc, by §1. Section 4 uses the full outer frontier to rule out bi-orientation altogether, rather than assume attachment.

## 4. A full guard frontier excludes bi-orientation

The relevant uniqueness is stronger than stated in §1: **no unit circle contains three distinct points of \(C\cap F_T\)**, where \(F_T=F_4\cup F_5\cup F_6\). The same inscribed-angle proof applies to every point of that set by the global cone theorem, whether or not it is a four-way contact.

Put \(K=\operatorname{fill}(C)\), \(\Gamma=\partial K\), and \(S=\Gamma\cap F_T\). The set \(S\) is finite. In the original coloring, \(\Gamma\subset C\cap(F_2\cup F_3)\). Use the exterior contours from the [90111 frontier proof](five-pair-90111-countable-four-hue-contact.md): each \(\Gamma_n\) is compact and path-connected, lies outside \(F_1\), and tends in Hausdorff distance to \(\Gamma\). The same proof gives
\[
            (F_2\cap F_3)\setminus F_1\ \subset\ F_T.             \tag{4}
\]
These are properties of the same partition; no change of sample is made here.

If \(s\ne t\) are points of \(S\), some \(r\in S\setminus\{s\}\) is connected to \(s\) by a continuum lying in \(\Gamma\cap F_i\) for one \(i\in\{2,3\}\). To prove it, choose \(s_n,t_n\in\Gamma_n\) approaching \(s,t\). By compactness and Hausdorff convergence, the maximum distance to \(S\) among points of \(\Gamma_n\cap F_T\) tends to zero whenever that intersecting set is nonempty: otherwise a convergent subsequence would give a point of \(\Gamma\cap F_T\) at positive distance from \(S\). Choose radii \(\epsilon_n\downarrow0\) (or simply \(\epsilon_n\to0\) through positive values) strictly larger than these maximum distances and than \(|s_n-s|, |t_n-t|\). For late \(n\) the closed balls \(D_{n,u}=\overline B(u,\epsilon_n)\), \(u\in S\), are disjoint. They contain all of \(\Gamma_n\cap F_T\), and their interiors contain \(s_n,t_n\) in the respective balls.

Take a continuous path in \(\Gamma_n\) from \(s_n\) to \(t_n\). Let \(\tau_1\) be its first contact with any ball other than \(D_{n,s}\), and \(\tau_0<\tau_1\) its last contact with \(D_{n,s}\) before \(\tau_1\). The times exist by closedness and compactness of the parameter interval; strict inequality is by disjointness. Between them the path avoids all balls, hence \(F_T\), and it avoids \(F_1\) everywhere. The closed cover by all \(F_i\) and (4) make \(F_2,F_3\) a disjoint closed partition on this connected open-parameter image. It is entirely in one \(F_i\), and the endpoints are also in \(F_i\) by closedness. Pass to a subsequence fixing the destination ball center \(r\ne s\) and the hue \(i\). The compact images of the closed subpaths converge subsequentially in Hausdorff distance to a continuum contained in \(\Gamma\cap F_i\); its endpoints in the limit include \(s,r\). Connectedness of the limit follows from compactness and connectedness of each subpath image. This proves the excursion statement.

Now suppose a pin were bi-oriented. Its pinned cusps \(p,q\) belong to \(S\) by the opposite-rectangle conclusion on the filled outer frontier. Apply the excursion statement with \(s=p,t=q\). It yields a connected subset of \(\Gamma\cap F_i\) from \(p\) to another \(r\in S\). By (2) the whole connected \(F_i\) component of \(p\), hence \(r\), lies on \(S(y,1)\). The stronger uniqueness above implies \(r=q\). But (1) for either one orientation already forbids \(p,q\) in one connected component of \(F_i\). This contradiction proves that **no bi-oriented pin exists** in a full same-profile dense-open sample.

By §3, at every \(y\in M\cap U_1\), where \(M=F_2\cap F_3\) and \(U_1=O_1+S^1\), the radial secant bound (3) holds locally for **every** choice of a genuine guard \(x\in O_1\) at distance 1 from \(y\). In particular the finite pins are removable as exceptions to local Lipschitz graph containment for \(M\). Projection onto the corresponding radial direction embeds the local common support bi-Lipschitz into a bounded line interval. Extending the perpendicular coordinate as a Lipschitz function on that interval gives a graph of finite length. Every compact subset of \(U_1\) meets \(M\) in a compact set to which finitely many such charts apply; its intersection with \(M\) therefore has finite \(\mathcal H^1\). This does not assert the stronger cross-secant estimate between two different supports at a pin, where a single orientation may still occur. It also makes no assertion of any such graph or local length bound at the four-way guard contacts themselves: \(U_1\cap F_1=\varnothing\).

## 5. Two additional contacts on opposite disk sides at an active pin

Assume a shrinking opposite-gap sequence at \(y\) has a genuine limiting guard \(x\in O_1\). In the construction of the short-arc theorem, two different neighbors produce four unlike-wall rectangles. The two narrow ones already produce \(p,q\) for late terms by uniqueness. The two broad ones produce two *other* distinct four-way contacts, and finiteness lets us fix them along a subsequence as \(r,t\), distinct from \(p,q\) and each other.

At the limit \(x\), the broad interval between the last minus wall and the first plus wall satisfies
\[
        \theta-\arccos(\rho/2)\le\varphi\le
        \theta+\arccos(\rho/2),\qquad
        \rho=|z-x|,\quad\theta=\arg(y-x),
\]
at the corresponding limit contact \(z=r\). This follows by the explicit wall formulas and convergence of both neighbor angles to \(\theta\). As \(x\) is genuinely open 1 and contacts are in \(F_T\), \(\rho>0\). The displayed interval is exactly \(|z-y|\le1\). At the contact \(z=t\) of the other broad rectangle we obtain the complementary inequality \(|z-y|\ge1\). No third outsider contact can belong to \(S(y,1)\), so in fact
\[
                          |r-y|<1<|t-y| .
\]
Each active pin thus needs four distinct four-way contacts, not just its two pinned cusps.

Moreover \(r\) lies strictly in the half-plane bounded by the line \(pq\) which contains \(y\). Indeed write the chord endpoints as \((\pm a,0)\), \(0<a\le1/2\), and the disk center as \((0,-h)\), \(h=\sqrt{1-a^2}\). At any point \((u,w)\) of the disk with \(w>0\), the dot product between its secants to \(p,q\) is \(u^2+w^2-a^2\le-2hw\), while the absolute cross product is \(2aw\). Its secant angle is at least \(\pi-\arcsin(a)\ge150^\circ\). A non-endpoint in the disk on \(w=0\) has angle \(\pi\). Both cases contradict the global \(\le120^\circ\) cone at \(r\), since \(p,q\in C\). The genuine \(x\) lies in the interior of the short arc, strictly on the opposite side of line \(pq\) from \(y\). Thus \(C\) has points on both sides of line \(pq\): a pin pair with a genuine limiting guard cannot span an edge of the convex hull of \(C\). We do not infer this last statement for a limiting guard center at \(p\) or \(q\), or that any active pin is forced.

*AI-assisted research; not peer-reviewed.*
