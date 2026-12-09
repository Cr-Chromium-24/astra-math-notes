# Uniform occurrence of both equilateral roof types at a common site

AI-assisted research note. Not peer reviewed. This is a local quantitative
constraint on weak unit-distance colourings, not a determination of whether
the Euclidean plane is six- or seven-colourable.

In a weak proper measurable colouring, monochromatic unit pairs have zero
area-times-angle measure. The rooted link at a colour \(g\) lists the allowed
pairs of peripheral labels on equilateral unit triangles centred at a vertex
of colour \(g\). Here `centred` refers to the vertex of a unit wheel, not the
triangle's circumcentre. Assume that removing a label \(h\) from this link
makes the remaining link bipartite. Fix one bipartition. Above any pure
open \(g\)-ball of a fixed radius, a uniformly positive area of \(h\)-sites
is the common endpoint of unit edges of **both** roof-bit types, at a
uniformly positive angular rate. The two roofs of a \(gh\) edge are the
two equilateral third vertices, and their bits either agree or disagree.

We use the weighted-circle pair compactness from
[OpenAI, *The Euclidean plane is not five-colorable*, §2](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/spectral.tex):
in joint pose limits, each fixed-distance circular pair marginal is the
product of the local weak limits. See also the related six-ring and
unit-arc directions in the
[Kooshi/Ferrous roadmap](https://github.com/kooshi/hadwiger-nelson/blob/main/ROADMAP.md#1-the-plane-six-against-seven).

## 1. Smoothing a hexad parity identity

**Functional lemma.** Let \(O\subset\mathbb R^2\) be open and \(q:\mathbb R^2\to\{-1,1\}\) measurable. Put \(\kappa=\pi/3\), \(u_t=(\cos t,\sin t)\). If
\[
 \prod_{j=0}^5 q(w+u_{t+j\kappa})=1
\]
at a.e. \((w,t)\in O\times S^1\), then \(q\) has a locally constant representative on \(O+S^1\).

To see this fix an exact \(y_0=w_0+u_{t_0}\) with \(w_0\in O\). Put \(d_j=u_{j\kappa}-u_0\ne0\) for \(1\le j\le5\), and write \(R_t\) for planar rotation by \(t\). Take a small ball about \(y_0\) and an interval \(I\) about \(t_0\) so that \(w=y-u_t\) stays inside \(O\). Reanchor the equation at \(y\) to obtain
\[
 q(y)=\prod_{j=1}^5 q(y+R_t d_j).
\]
The \(j\)-th secondary point \(z_j=y+R_t d_j\) is also one unit from \(w\), in direction \(t+j\kappa\). For each \(j\) choose an independent *absolute* angle interval \(I_j\) very near \(t_0+j\kappa\), so \(z_j-u_{s_j}\in O\) for all \(s_j\in I_j\) and all \(y,t\) in the smaller first windows. Expand each secondary \(q(z_j)\) by the same equation, reanchored at that point with angle \(s_j\). This gives
\[
 q(y)=\prod_{j=1}^5\prod_{\ell=1}^5
       q(y+R_t d_j+R_{s_j}d_\ell)
 \quad\text{for a.e. }(y,t,s_1,\ldots,s_5).
\]
The first substitution uses \((y,t)\mapsto(y-u_t,t)\); for each second substitution, fixing \(t\) and the other controls, the map of \((y,s_j)\) to its center-angle coordinates is likewise a translation of \(y\) at fixed \(s_j\). Thus all a.e. identities are justified by product nonsingularity and Fubini.

For fixed \(j\), the center of \(I_j\) may be shifted arbitrarily slightly to avoid the finitely many angles for which \(JR_{t_0}d_j\) is parallel to \(JR_{s_j}d_\ell\) for some \(\ell\). Then shrink \(I,I_1,\ldots,I_5\). Each map \((t,s_j)\mapsto R_t d_j+R_{s_j}d_\ell\) is injective with a uniformly positive Jacobian lower bound on its rectangular window, by closeness of its derivative to a single invertible matrix and integration along line segments. Average the 25-factor identity in all six control parameters. The resulting bounded function of \(y\) is continuous on the ball: telescope the product difference under a shift \(h\) of \(y\), estimate other factors by one, and integrate each two-control term by its nonsingular map. On compact subballs this is bounded by a constant times a local \(\|q(\cdot+h)-q\|_{L^1}\), tending to zero. The continuous result equals \(q\) a.e. and must therefore be \(\pm1\) everywhere, hence locally constant. Local representatives agree on overlaps, proving the lemma.

## 2. Uniform single-hinge incidence of opposite bits

Fix a finite allowed rooted link \(L_g\) and one omitted label \(h\) for which \(L_g\setminus\{h\}\) is bipartite. For each radius \(r>0\) there is a positive \(\epsilon(r)\) such that if \(B(x,r)\) uses just \(g\) a.e., and the allowed rooted link there is \(L_g\), then the normalized angle times area pose mass of the **opposite** roof-bit type of \(gh\) hinges centered at \(g\) in the ball is at least \(\epsilon(r)\). No restriction on triangle palettes away from centers in that ball, no hardness of roof fine labels, and no guard inradius uniform over the whole coloring are assumed.

Otherwise translate the guard balls to one common origin and extract local fractional weak-* limits and a joint diamond law. Circle pair compactness gives product marginal labels at any two distinct sites of that diamond, including its opposite tips at distance \(\sqrt3\). The first endpoint is hard \(g\) throughout the ball. The limiting joint law has no mass on opposite-bit roofs in the ball, so the opposite type still cannot occur on the \(gh\) branch. Unit properness and the profile rooted at hard \(g\) are retained by the respective pair and triangle laws.

At each spatial site select any supported name *other than \(h\)* if there is such a name, and \(h\) otherwise. This directly gives a weak proper measurable sample: product pair marginals at each unit edge have disjoint positive supports. On any triangle rooted in the hard guard ball, its other two support choices occur with positive joint probability by pair product, since the root is deterministically \(g\); thus every such supported choice respects \(L_g\). This uses no priority-max theorem for triangles elsewhere. Whenever a \(gh\) diamond is realized by the selector with first endpoint in the ball, its \(h\) endpoint is hard \(h\), by the selector's definition. At a.e. such diamond pose, the two tips' full support lists are in \(N(gh)\). Since both endpoints are hard in the joint law, the tip bits agree almost surely. Their pair-product law forces them to have deterministic identical bits: independent binary random variables cannot be a.s. equal unless both are deterministic. Thus the selector, preserving the fixed guard ball and its rooted link, still never realizes the missing roof type. For the opposite-bit type this contradicts the [one-open-guard theorem](active-fiber-rigidity-one-open-guard.md#2-consequence-for-one-sided-bipartite-roof-palettes) applied to the selector. This is the only single-type lower bound we need. The threshold is nonnumeric.



## 3. Stable parity flag lemma


Let \(B\) be a fixed bounded open ball in the plane, \(U=B+S^1\)
its open unit shadow, and \(\sigma\) normalized angular measure.
Let \(P_n\) be measurable weak unit-independent sets. If
\[
 \int_{B\times S^1}
 1_{\{\sum_{j=0}^5 1_{P_n}(w+R^j u)\ {\rm is\ odd}\}}
 \,dw\,d\sigma(u)\ \longrightarrow\ 0,
 \qquad R=R_{\pi/3},
\]
then \(|P_n\cap U|\to0\).

Given any subsequence, extract a local spatial weak-* limit
\(p\) of the indicators and a joint weak-* limit of the finite
six-bit law in pose space. Its two-site marginals are products
of the corresponding spatial \(p\) marginals by weighted-circle
pair compactness. For each two distinct slots this is just the
fixed-separation circular pose at distance \(1,\sqrt3\), or \(2\)
after reanchoring. The limiting joint law has even total count
and disallows adjacent 1s, by the defect limit and weak unit
independence, respectively.

At a.e. legal pose, write \(p_j=p(w+R^ju)\). Two neighboring
\(p_j\)'s cannot be positive (their product would be positive),
so the positive-support sites number at most three. One
positive site is incompatible with parity. With precisely two,
the corresponding bits are independently distributed and a.s.
equal, forcing both to be deterministically 1. With three, they
are an alternating triple; none is hard 1 because if one were,
the two others could not both be 1 (the total would be 3),
contradicting their positive product marginal. Thus all three
are soft. It follows that \(s=1_{\{0<p<1\}}\) is either zero
throughout an a.e. hexad or exactly an alternating mask. In
particular,
\[
                    s(w+u_t)=s(w+u_{t+2\pi/3})
                    \quad\hbox{pose-a.e. in }B\times S^1 .
\]

Here is a direct smoothing proof that \(s\) has a locally constant
representative on \(U\). Fix \(y_0=w_0+u_{t_0}\), \(w_0\in B\),
and let \(d=u_{2\pi/3}-u_0\), where \(u_t=(\cos t,\sin t)\).
For \(y\) near \(y_0\) and \(t\) near \(t_0\), reanchor the
displayed identity at \(y\):
\[
                    s(y)=s(y+R_t d).
\]
The secondary site \(z=y+R_t d\) has the same unit witness
\(w=y-u_t\) in direction \(t+2\pi/3\). Take an independent
absolute angle \(v\) near \(t_0+2\pi/3\), all windows small
enough to keep \(z-u_v\) inside \(B\), and reanchor again:
\[
                    s(y)=s(y+R_t d+R_v d).
\]
Substitutions preserve null sets by Fubini: at fixed angular
parameters each position change is a translation of \(y\), and
the independent angle variable is unchanged. At the base
\((t_0,t_0+2\pi/3)\) the two offset derivatives are independent
(angle \(2\pi/3\)); take a small rectangular pair of angular
windows where the offset map is injective and has Jacobian
bounded below. For example make its derivative uniformly close
to the invertible base derivative and apply the line-segment
difference bound. Averaging the identity over these windows
gives a continuous representative of \(s\) on the small \(y\)
ball: translation differences are bounded by a constant times
the local spatial \(L^1\) translation difference of \(s\), by
change of variables in the offset. Since \(s\) is binary a.e.,
the representative is binary everywhere and locally constant.
These representatives agree on overlaps.

Each exact shell of a center in \(B\) lies in \(U\) and is
connected, so has constant \(s\) representative. It cannot be
all soft: neighborhoods of two adjacent shell points would
then be soft a.e., giving positive pose measure of two adjacent
positive-support flags, already ruled out. The shells cover
\(U\), hence \(p\) is hard a.e. there. The joint law now gives
the exact even parity of this spatial hard flag on \(B\)-rooted
hexads (every coordinate has a deterministic marginal).
The double-angle product smoothing lemma in §1 applies to
\(q=(-1)^p\) on this shadow (extend arbitrarily off the shadow),
making \(p\) locally constant a.e. on \(U\). Again each shell
is constant and cannot be all 1 by adjacent exclusion. Thus
\(p=0\) on \(U\). Test weak-* against \(1_U\) and use the
arbitrary-subsequence argument to get the stated convergence.

## 4. Application to same-site incidence

Fix a radius \(r>0\), a rooted link at \(g\), an omitted
label \(h\), and a bipartition bit on the residual link
(with \(h\) removed). The assumptions are global weak unit
propriety and the stated rooted triangle law inside a pure
\(g\) ball \(B\) of radius \(r\). Nothing is required of the
triangle list outside \(B\). For an actual \(h\)-site \(y\),
let \(m_j(y)\) count normalized angular mass of \(g\) endpoints
in \(B\) for which the two equilateral roof bits have xor \(j\)
(and set scores zero outside \(h\)). Then there is
\(\eta(r)>0\), uniform over all these colorings and balls,
such that \(\int m_0m_1\ge\eta(r)\).

Otherwise translate a sequence of balls to a fixed center
and form the flags \(P_n=\{m_{1,n}>m_{0,n}\}\subset A_{h,n}\).
By reanchoring at the shared endpoint, the total diamond
pose mass disagreeing with its \(P_n\) flag is
\[
     \int_U\min(m_{0,n},m_{1,n})
      \le |U|^{1/2}\Big(\int_U m_{0,n}m_{1,n}\Big)^{1/2}=o(1).
\]
In the \(B\)-rooted six-slot poses, remove the \(h\) slots
(no two are adjacent). A residual edge flips the bit, and
a single omitted gap contributes its hinge style instead
of the even two-edge parity. Therefore an even number of
opposite-style gaps occur around the cycle. Reanchoring
at each of the six \(h\) slots and retaining only the poses
with no flagged-style error shows that the \(P_n\)-count is
even off an \(o(1)\) pose set. Apply §3 to get
\(|P_n\cap U|\to0\). Since \(m_{1,n}\le1\), this implies
\[
       \int_U m_{1,n}
       \le |P_n\cap U|+\int_U\min(m_{0,n},m_{1,n})=o(1).
\]
It contradicts the uniform positive opposite-style
single-hinge incidence (§2) on the same fixed-radius open guard
ball. Hence the claimed nonnumeric uniform bound follows,
without any pair-product hypothesis *between two diamond
styles* and without any assumed hardness of their roof bits.

For example this provides a uniform positive area of common
\(h\) endpoints seeing both styles at a uniformly positive
angular rate: outside the set
\(\{m_0,m_1\ge \eta(r)/(2|U|)\}\) the product integral is at
most \(\eta(r)/2\), and the product is everywhere at most one.
No exclusion of an additional completed palette profile is
claimed by this incidence theorem alone.
