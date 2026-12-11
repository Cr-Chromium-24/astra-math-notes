# Genuine unit rims at rough roots, with a length-null exception

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

For a measurable binary partition with no monochromatic unit-equilateral triangle almost everywhere, take its conull regular genuine opens $U_+,U_-$ and common boundary $\Gamma$, as supplied by the symmetry-free NAE regularization. Then
$
 {\cal H}^1\{p\in\Gamma:\Gamma\cap S(p,1)\text{ contains a nontrivial circular arc}\}=0. \tag{1}
$
This is a general binary result. Below it is extended to all nongenuine fine roots of profile 241500, with no assumed contact arc, local connectivity, tangent, or smoothness at the root.

## 1. The double cone from a circular boundary arc

Use $u_t=(\cos t,\sin t)$, $\kappa=\pi/3$. Suppose $p\in\Gamma$, and $p+u_t\in\Gamma$ throughout an open angle interval. The rotated arc $p+u_{t+\kappa}$ cannot stay entirely in $\Gamma$, by the fixed-pivot consequence of the [binary rotation-seed veto](binary-boundary-unit-pair-rotation-veto.md). The two corresponding arc sites give a rotating unit pair not collinear with their pivot $p$. Thus we may choose a closed subinterval $I=[t_0-\alpha,t_0+\alpha]$, with nonempty interior and $0<\alpha<\pi/4$, whose rotated arc lies in one genuine sign open with positive uniform margin $\eta$. Choose rational endpoints for $I$, and a rational positive lower bound on the margin.

If a distinct $z\in\Gamma$ sufficiently close to $p$ were unit from some $q=p+u_t$ with $t\in\operatorname{int}I$, the arc through $q$ would be transverse to $z-q$. Indeed, writing $\Delta=z-p$, failure of transversality makes $\Delta$ parallel to $u_t$, and $|\Delta-u_t|=1$ gives $\Delta=0$ or $2u_t$. Both are excluded by $0<|\Delta|<1$. The [transverse binary boundary-apex rule](binary-boundary-unit-pair-rotation-veto.md#1-propagation-from-boundary-arcs-no-one-sided-arc-hypotheses) would put both apices of $zq$ in $\Gamma$. But the nominated apex $z+R_\kappa(q-z)$ differs from $p+u_{t+\kappa}$ by $(I-R_\kappa)\Delta$, of length $|\Delta|$, and is genuine for $|\Delta|<\eta$. Therefore no such exact unit contact exists.

For $v=\Delta/|\Delta|$ with $|v\cdot u_{t_0}|\le \frac14\sin\alpha$, the dot products $v\cdot u_{t_0-\alpha}$ and $v\cdot u_{t_0+\alpha}$ have opposite signs and magnitudes $>\frac12\sin\alpha$, by resolving $v$ along $u_{t_0}$ and $Ju_{t_0}$. If also $|\Delta|<\sin\alpha/2$, their continuous interpolation hits $|\Delta|/2$, so $|z-(p+u_t)|=1$ at an interior angle. This is the forbidden contact. In particular, throughout the admissible neighborhood of each marked $p$,
$
    |(z-p)\cdot u_{t_0}|>\tfrac14\sin\alpha\,|z-p|
          \qquad(z\in\Gamma,\ z\ne p). \tag{2}
$

There is an analogous argument for genuine supports in any proper dense-genuine fine sample. Suppose $p\in F_h$ and the entire arc $p+u_I$ lies in $F_h$. At a hypothetical nearby distinct $z\in F_h$ unit from $q=p+u_t$, the same transversality means every sufficiently close $z'\in O_h$ is unit from some slightly shifted point of the arc in $F_h$. This violates same-hue true-to-support unit noncontact: approximate that support point by an $O_h$ site and translate the genuine site by the same small vector. Thus (2) holds with $F_h$ in place of $\Gamma$, with no rotated-apex prerequisite. This variant only implies a length-null result when the arcs in question lie in a fixed planar null set, not for arbitrary arcs of $F_h$.

## 2. Length zero by sweeping the forbidden cone

Group the marked centers by a fixed rational interval $I$, the positive margin lower bound where applicable, and a countable cover by open spatial balls of diameter below the common radius in (2). Within one group $E$, inequality (2) holds for every pair of distinct marked centers. Thus orthogonal projection of $E$ along $u_{t_0}$ is one-to-one with Lipschitz inverse to its image on a line.

Choose a smaller nontrivial closed interval $I_0$ around $t_0$, whose circular chord directions lie in a strictly narrower double cone about $Ju_{t_0}$ than the cone forbidden by (2). Then
$
                     E\times I_0\longrightarrow\mathbb R^2,\qquad
                     (p,t)\longmapsto p+u_t
$
is bi-Lipschitz onto its image. Indeed any nonzero difference of centers and any nonzero circle chord have their unoriented directions separated by a fixed positive angle. The norm of their sum bounds below a fixed multiple of the sum of their lengths, including either zero-vector case; on the short interval chord length is comparable to $|t-t'|$. The upper Lipschitz bound is immediate. If ${\cal H}^1(E)>0$, its projection onto the indicated line has positive length and its product with $I_0$ has positive area. The bi-Lipschitz image would therefore have positive area. For (1), the image lies in the conull-complement $\Gamma$, impossible. The countably many groups can be taken Borel, since membership of a compact arc in a closed support or a fixed closed margin subset of an open phase is a closed condition on its center. The same proof applies to the $F_h$ variant when a fixed null set contains all the arcs in the group.

## 3. Fine rims for profile 241500

The fine literals are $\{\pm e_1,\pm e_2,\pm e_3\}$, with allowed triples precisely a mate pair plus one literal of a different axis. The four sign probes $(1,\pm1,\pm1)\cdot v$ preserve binary NAE and make the genuine fine union $O=\bigcup_h O_h$ conull, since the probes distinguish the six fine literals. Set $F_h=\overline{O_h}$ and $S(p)=\{h:p\in F_h\}$; a nongenuine point has at least two supports. For a pair of distinct literals $P$, let $M(P)$ be its mixed sign probes. It has cardinality four for mates and two for nonmates. If $M(P)\cap M(Q)=\varnothing$, the pairs are nonmates on the same two axes with opposite relative sign, and therefore share a literal. Indeed a mate pair mixes all four probes, and each nonmate pair mixes one of the two complementary two-element sets for its unordered pair of axes. The mixed sets from different unordered axis pairs intersect. On the same pair of axes, complementary mixed sets require opposite relative signs and hence one common literal.

Suppose $p\notin O$ and some open arc of $S(p,1)$ contains no genuinely fine site. The finitely many closed pair intersections cover this compactly shortened arc, hence some nontrivial subarc is in one fixed $F_{q_1}\cap F_{q_2}$ by Baire. Let $Q=\{q_1,q_2\}$, and fix any pair $P\subset S(p)$. If $M(P)\cap M(Q)\ne\varnothing$, then $p$ and the nominated subarc are in the same probe boundary. The bad centers of this case are length-null by (1). Otherwise the pairs share $h$, so both $p$ and the arc belong to $F_h$, and all such arcs lie in the fixed planar null set $F_{q_1}\cap F_{q_2}$. Apply the same-hue variant of §§1–2; the finitely many choices of $P,Q,h$ cause no issue.

It follows that outside an ${\cal H}^1$-null exceptional set $E$ of nongenuine roots, the genuine fine sites are angularly dense on $S(p,1)$. Their angular preimage is open, so the finitely many $60^\circ$ shifts intersect in a dense open set of **wholly genuine six-wheel angles** at that *same exact* root. No smoothness is assumed at $p$. At any such wheel, the genuine edges are in $J_{S(p)}$, the common residual rooted link: tiny translations into each hue of the root support preserve the two genuine peripheral hues. If $|S(p)|\ge3$, an empty common link forces $p\in E$, but a single edge does not: a 6-wheel could alternate that edge. In particular the locus with supports on all three mate axes is length-null, since any three literals on distinct axes have empty common residual link. The analogous conclusion for triples containing a mate pair needs the mate-continuum argument separately and is not asserted merely from angular density.

A further pointwise statement: for **every** center $p$ (even a genuinely fine center), the angular interior $D^\circ$ of its fine nongenuine rim set has $D^\circ\cap(D^\circ+\kappa)=\varnothing$. Indeed simultaneous arcs at consecutive slots would give, by a finite closed Baire split, fixed support pairs $P,Q$ on a common angle subinterval. A common mixed probe makes them two forbidden rotating unit boundary arcs. If their mixed probes are disjoint, they share a literal, and the same-hue unit straddle is impossible between the two circular arcs: the tangent at the first arc is transverse to the connecting unit segment (the angular displacement is $60^\circ$). Both alternatives contradict the hypothesis.

**Scope.** Length-null does not mean empty, isolated, or absence of every arc on a given fine boundary. The fine assertion does not require existence of any mate continuum; such continua in 241500 are already vetoed by the separate wide-arc criterion. Only radii one and exact equilateral rotations are used. We do not identify the support of nongenuine points of an arbitrary nonmeasurable input coloring.
