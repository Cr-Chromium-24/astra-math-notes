# Four alternating exception neighbors in a short guard arc are forbidden in 90111

Research note. The allowed weak triangle profile 90111 comprises all palettes containing hue 1 and the residual palettes \(234,235,236,246,345\). Work in any same-profile weak measurable six-coloring with dense union of the genuinely monochromatic open sets \(O_i\); put \(F_i=\overline{O_i}\). The profile's dense-open purification gives such a sample if the weak profile is feasible.

**Theorem.** There are no \(x\in O_1\) and four distinct neighbors on \(S(x,1)\) in the genuine open phases \(O_2,O_3,O_2,O_3\) in that order along one angular arc of width strictly less than \(120^\circ\). The reverse order of the hues is equally excluded. More generally, for a fixed \(x\in O_1\), let \(C\) be the \(F_1\) component containing \(x\) and \(R_C=\max_{p\in C}|p-x|\). For any set of finitely many distinct genuine \(2,3\) neighbors on \(S(x,1)\) in an angular arc of width \(<2\arccos(R_C/2)\), the corresponding cyclic word in \(\{2,3\}\) has at most two changes.

This uses the genuine 90111 four-closure frontier structure, and not deterministic angular traces or pointwise behavior of the weak sample at exceptional vertices. No claim is made that the prohibited motif must occur; this does not exclude the profile.

## 1. Closed frontier input

Use the established [90111 frontier theorem](five-pair-90111-countable-four-hue-contact.md): the \(F_1\) component \(C\) through \(x\in O_1\) is compact, and its filled hull \(K\) (adjoin all bounded complementary components) has outer frontier \(\Gamma=\partial K\subset C\cap\partial F_1\subset F_2\cup F_3\). Also
\[
       (F_2\cap F_3)\setminus F_1\ \subset\ F_T, \qquad
       F_T=F_4\cup F_5\cup F_6 .                                   \tag{1}
\]
This is the true binary exterior collar conclusion, using the localized exception support hardenings. It is not a conclusion about arbitrary \((F_2\cap F_3)\).

There is no exact unit pair between \(O_i\) and \(F_i\). Thus the connected distance image from \(x\in O_1\) excludes 1 and \(R_C<1\). The filled hull is still inside the closed radius-\(R_C\) disk centered at \(x\), since its exterior is connected and unbounded. The contour approximation supplies compact filled sets \(K_n\supset K\) with \(\Gamma_n=\partial K_n\) disjoint from \(F_1\), \(K_n\to K\) and \(\Gamma_n\to\Gamma\) in the Hausdorff metric. For clarity, one takes closed small dyadic squares meeting \(F_1\) clipped to a large square, keeps their connected component containing \(C\), and fills; the unions of squares are nested and intersect in \(C\). At late stages their boundaries miss \(F_1\), since a boundary point of \(F_1\) would make all incident small squares marked and in the same component, giving an interior point instead. A compact exterior path from any point outside \(K\) eventually also misses these approximations, so the filled sets intersect in \(K\). Convergence of the outer frontiers follows by taking limits, and conversely by crossing \(\partial K_n\) on short segments from \(\partial K\subset K_n\) to points outside \(K\) that are eventually outside \(K_n\).

Finally the [global guard-cone theorem](guard-global-cone-six-contacts.md) bounds \(C\cap F_T\) by six. We will put two distinct members of \(C\cap F_T\), in fact of \(C\cap F_2\cap F_3\cap F_T\), against **each cyclic change** in the chosen neighbor word.

## 2. The disjoint curvilinear rectangles

Write the chosen neighbor sites as \(y_j=x+u_{\theta_j}\), \(j=1,\ldots,m\), in increasing order in one unwrapped angle interval, and let \(\ell_j\in\{2,3\}\) be their genuine pure-open hues. If \(m=1\) the claim is empty. Choose \(R\in(R_C,1)\) with
\(\theta_m-\theta_1<2\arccos(R/2)\), possible by strictness and continuity. Choose \(0<r_0<R\) with the closed disk \(\overline B(x,r_0)\subset\operatorname{int}K\).

On the concentric radius-\(r\) circle about \(x\), the exact unit circle about \(y_j\) has its two intersections at the angles
\[
              \theta_j-\alpha(r),\quad \theta_j+\alpha(r),
              \qquad\alpha(r)=\arccos(r/2),\quad r_0\le r\le R .
\]
This follows by expanding \(|x+r u_t-y_j|^2=1\). There are two disjoint ordered blocks of \(m\) positions, each in the original order: the gap from the last minus position to the first plus position is positive because \(2\alpha(r)\ge2\alpha(R)>\theta_m-\theta_1\); the final cyclic gap is positive since \(2\alpha(r)<\pi\) and \(\theta_m-\theta_1<\pi\). Thus the \(2m\) circle-wall arcs are pairwise disjoint throughout the closed band, with fixed cyclic order.

For each pair of cyclically successive walls, the closed curvilinear rectangle between them is parameterized by \(r\in[r_0,R]\) and the interpolated angle between their two continuous unwrapped angular graphs. Use the first graph plus \(2\pi\) for the final cyclic interval. This is a homeomorphism from a rectangle. The interiors of all \(2m\) rectangles are disjoint, and two intersect only on a shared wall. Their bottoms are in \(\operatorname{int}K\); their tops are outside every sufficiently late \(K_n\).

## 3. A four-way point in each unlike-wall rectangle

In any one such rectangle, the compact set \(\Gamma_n\) restricted to it blocks every path from bottom to top: a path would otherwise go from the interior of \(K_n\) to its exterior without crossing its boundary. By the planar rectangle separation lemma, this compact set has a connected compact subset \(P_n\) joining the two walls. One elementary proof of the lemma is to mark all cells meeting the closed separator in a fine rectangular grid of the parameter rectangle. The finite grid crossing alternative gives a left-right chain of marked squares joined even at corners, or a bottom-top chain of unmarked squares joined across sides. The latter would give a path avoiding the separator (the bottom and top are disjoint from it). A Hausdorff limit of the connected unions of squares in the former case gives the required compact crossing. The finite crossing alternative comes from tracing the outside boundary of the side-connected unmarked cells reachable from the bottom; if they do not reach the top, their upper boundary follows a chain of marked neighbors with vertex contacts allowed.

Suppose the walls have distinct hues, say 2 and 3. Every point on the hue-2 wall has distance strictly positive from \(F_2\): its center is the actual open hue-2 site \(y_j\) and its distance to that center is exactly 1. The wall here is compact, so the distance lower bound is uniform. The same holds for the hue-3 wall and \(F_3\). Meanwhile every point of \(\Gamma_n\) has distance tending uniformly to zero from \(F_2\cup F_3\), since \(\Gamma_n\to\Gamma\subset F_2\cup F_3\). Thus a point of \(P_n\) on the hue-2 wall is arbitrarily close to \(F_3\) for late \(n\), and a point on the hue-3 wall is arbitrarily close to \(F_2\). The continuous function
\[
               f(z)=\operatorname{dist}(z,F_2)-\operatorname{dist}(z,F_3)
\]
has opposite signs on those two sets of wall points. Connectedness of \(P_n\) gives \(z_n\in P_n\) with \(f(z_n)=0\). Such a point is in \(F_T\): it is outside \(F_1\), and either it belongs to both \(F_2,F_3\), so (1) applies, or belongs to neither, so the closed cover by all \(F_i\) applies. By compactness take a limit \(z\in\Gamma\cap F_T\) in the rectangle. Since \(f(z)=0\) and \(z\in F_2\cup F_3\), it lies in both \(F_2,F_3\). Therefore it is off both wall arcs, which miss their own hue. It is also off the bottom and top by the choice of radii. This gives one distinct point of \(C\cap F_2\cap F_3\cap F_T\) in each open unlike-wall rectangle.

The cyclic wall word is the original ordered neighbor word repeated twice. If that word has \(s\) cyclic changes, we have obtained \(2s\) distinct outsider contacts on the **same** guard component \(C\). By the six-contact bound \(2s\le6\), and \(s\) is even for a binary cyclic word, so \(s\le2\). The alternating word \(2,3,2,3\) would have \(s=4\) and force eight distinct contacts. This proves the theorem.

## 4. Finite pinning of vanishing opposite-hue gaps

For a fixed guard component \(C\), set \(B_C=C\cap F_2\cap F_3\cap F_T\), a set of at most six points. Consider an arbitrary sequence \(x_n\in O_1\cap C\), and actual opposite-hue neighbors \(y_n\in O_2,\ z_n\in O_3\) on each \(S(x_n,1)\), with \(|y_n-z_n|\to0\) and \(y_n\to y\). Then
\[
                   y\in P_C :=\bigcup_{\substack{p,q\in B_C\\p\ne q}}
                                  \big(S(p,1)\cap S(q,1)\big).       \tag{2}
\]
In particular \(P_C\) has at most 30 points and is determined by the component, not by the sequence of centers.

Apply §§2–3 with just the two neighbor sites, whose short angular gap is \(<120^\circ\) for all late \(n\). The rectangles between the two minus walls and between the two plus walls produce distinct \(p_n,q_n\in B_C\). If the short angular interval of the original neighbors is \((\theta,\theta')\) and a contact \(p_n\) in the minus rectangle lies at \((r,\varphi)\) about \(x_n\), then
\[
                   \theta < \varphi+\arccos(r/2)<\theta' .
\]
The site \(x_n+u_{\varphi+\arccos(r/2)}\) is unit from \(p_n\) and lies strictly between the two given neighbors in the short arc on \(S(x_n,1)\). The plus rectangle supplies the analogous unit neighbor of \(q_n\) at \(\varphi-\arccos(r/2)\), again inside the same arc. The two sites converge to \(y\), since the arc shrinks. By finiteness pass to a subsequence with \(p_n=p,\ q_n=q\) fixed and distinct. Their exact unit contacts pass to the limit, proving (2). The convergence does not require that the limiting center still lie in an open pure phase.

If a compact set of pure hue-1 centers in \(C\) misses all the circles \(\bigcup_{y\in P_C}S(y,1)\), the distances between opposite genuine hue-2 and hue-3 neighbors on any one of their unit circles are uniformly bounded below by a positive number: otherwise compactness gives a sequence as above and a limiting center at unit distance from the pin \(y\). This is a statement about truly realized same-shell neighbors. It does not prohibit arbitrary common support points of hues 2 and 3 on an individual's exact unit circle, since a common support point need not admit simultaneous exact neighboring witnesses on nearby guard circles.

## 5. The common support has local Lipschitz charts in the open guard shadow

Let \(U_1=O_1+S^1\) be the open guard unit shadow and \(M=F_2\cap F_3\). There are countably many components \(C\) of \(F_1\) meeting \(O_1\), since each contains a genuine pure-open ball disjoint from those of other components. Define \(P=\bigcup_C P_C\), countable by §4. Then \(M\cap U_1\), off \(P\), is locally contained in a Lipschitz graph. In particular \(M\cap U_1\) is countably rectifiable and has sigma-finite \(\mathcal H^1\). The claim concerns the common closed pure-open support, not merely a direct measurable transition locus.

Take \(y\in M\cap U_1\), choose a genuine guard \(x\in O_1\) with \(|x-y|=1\), and let \(C\) contain \(x\). The local conclusion holds whenever \(y\notin P_C\). Put \(e=x-y\). If no local cross-secant bound held, one could choose distinct \(p_n\in F_2, q_n\in F_3\) approaching \(y\) with
\[
             \frac{|(p_n-q_n)\cdot e|}{|p_n-q_n|}\ \longrightarrow 0.
\]
Approximate \(p_n\) by \(a_n\in O_2\) and \(q_n\) by \(b_n\in O_3\) with errors \(o(|p_n-q_n|)\), using both closed pure-open supports. For \(d_n=b_n-a_n\ne0\), the two common unit centers of \(a_n,b_n\) are
\[
     (a_n+b_n)/2 \ \pm\
           \sqrt{1-|d_n|^2/4}\,\frac{R_{\pi/2}d_n}{|d_n|}.
\]
The cross-secant limit makes one sign tend to \(x=y+e\). For all large \(n\) those centers are in an open ball about \(x\) inside \(O_1\), hence in the *same* \(C\). Their genuine hue-2 and hue-3 neighbors tend to \(y\) with vanishing gap, forcing \(y\in P_C\) by §4, a contradiction. Thus for some neighborhood of \(y\) and \(c>0\) we have \(|(p-q)\cdot e|\ge c|p-q|\) for every distinct \(p\in F_2,q\in F_3\) there (hence for any pair of common support points). Projection onto the \(e\)-axis is injective with Lipschitz inverse, giving a graph of the perpendicular coordinate over a subset of that axis. Take a countable subcover of these open charts, shrinking to bounded sets if needed. Each graph has finite length on its bounded parameter interval after Lipschitz extension, and the excluded countable set has zero length.

This does not show local Lipschitz regularity of the four-way points on the guard itself: \(U_1\cap F_1=\varnothing\) by exact open-to-closure guard noncontact.

*AI-assisted research; not peer-reviewed.*
