# Two-label deletion has no measurable unit cut, without regularity

Research note developed with OpenAI GPT-6.2 Astra Ultra; two independent AI checks; not peer reviewed. Let
\(A_1,\ldots,A_k\) be a finite weak proper Lebesgue partition of the
Euclidean plane: monochromatic unit pairs have zero
\(dx\,d\sigma(v)\)-measure on \((x,x+v)\) for each phase, where \(\sigma\)
is normalized angular measure on the unit circle. Choose two distinct
labels \(a,b\). There do not exist positive-area measurable \(E,F\)
partitioning the union of all other phases a.e. such that
\[
             \mathbf1_E(x)\mathbf1_F(x+v)=0
                                    \quad dx\,d\sigma(v)\text{-a.e.}    \tag{1}
\]
This is irreducibility of measurable **positive-area** cuts. It does not
assert pointwise connectivity for an arbitrary coloring, does not
eliminate six colors, and does not assume BV or fractional
regularity of any phase.

Use the following independently checked inputs:
- [Direct \(E/F\) transition avoidance](fractional-delete-two-irreducibility.md#1-direct-changes-have-only-locally-finite-possible-first-order-loci):
  that part of the earlier note requires **no** Sobolev regularity.
  The direct transition locus \(L_{E,F}\) is closed and locally
  finite because its traces supported on the two deleted labels
  are primary binary traces.
- [Grouped circle transfer and opposite-deleted root obstruction](opposite-deleted-transition-roots.md):
  refine each retained original color by \(E,F\); each pair of
  opposing refined sublabels merges to a proper color by (1).
  Thus the primary palette transfers apply to the grouped forbidden
  pair \(E,F\), and to either proper original deleted label against
  itself. In particular roots of \(L_{E,A_a}\) and \(L_{F,A_b}\)
  cannot be unit neighbors, and vice versa after interchanging
  the deleted labels. These transition roots admit traces on
  \(\{E,A_b\}\) and \(\{F,A_a\}\), respectively.
- [Same-deleted transition obstruction with an essentially open third
  vertex](essential-open-deleted-shell-host.md#1-same-deleted-roots-cannot-have-an-essentially-open-third-vertex):
  if \(x\in L_{E,A_a},y\in L_{F,A_a}\) are unit apart, neither
  equilateral third vertex lies in \(O_b\), the union of open
  balls filled a.e. by \(A_b\).

For clarity, \(L_{g,h}\) denotes the closed locus where
\[
  \limsup_{\ell\to0,\,\ell\ne0}
     |\{q\in B:(c(q),c(q+\ell))\in\{(g,h),(h,g)\}\}|/|\ell|>0
\]
for every ball \(B\) centered at the root, using the four-category
partition \(E,F,A_a,A_b\). On any compact set disjoint from such a
locus, its direct transition area is \(o(|\ell|)\) by a finite
cover of balls witnessing failure of the defining condition.
All directions of \(\ell\) are included. Any refining traces
used below are limits of typical circle samplings for the
indicated finite proper refinement; the group coordinates are
the sums of its relevant original coordinates.

## 1. A deleted-to-deleted transition has a single retained host trace

If \(z\in L_{A_a,A_b}\), the primary
[avoiding-trace lemma](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex)
gives a trace at \(z\) supported on \(E,F\). The original deleted
labels are still two proper labels of the refinement, so the lemma
applies directly to that refinement. We show this trace must be
entirely \(E\) or entirely \(F\).

Let \(\kappa=\pi/3\). Grouped Sixty-degree Exclusion (by the
per-sublabel \(E/F\) merges, or the grouped fixed-center transport
with \(z+e=z+Re+R^{-1}e\)) forbids \(E\) at angle \(t\) and \(F\)
at angle \(t+\kappa\), and also \(F\) at \(t\) and \(E\) at
\(t+\kappa\). If a trace in \(\{E,F\}\) had both coordinates
positive on a positive angular-measure set, the shifted angles
would then allow neither coordinate in that same trace, impossible.
Thus the trace is a deterministic \(E/F\) bit \(m(t)\), and
\(m(t+\kappa)=m(t)\) a.e.

Set \(\phi=\arccos(-5/6)\), an irrational multiple of \(\pi\),
since otherwise \(2\cos\phi=-5/3\) is a rational algebraic integer.
If \(m\) is nonconstant, \(m(t)\ne m(t+\phi)\) on a set of positive
angular measure, by irrational rotation invariance otherwise.
Choose such a \(t\) excluding the finitely shifted null sets for
\(\kappa\)-periodicity and the grouped palette density transfer.
For \(j=0,1,2\) the two angles in
\[
       z_j=z+e^{i(t+2j\kappa)}+e^{i(t+\phi+2j\kappa)}
\]
are nonparallel, and their source groups are different. At each
sum point, the \(E\)-source angle excludes \(F\) in spatial
density, and the \(F\)-source angle excludes \(E\), by the
individual refined-pair merges. Thus all three \(z_j\) have
spatial density one of the union \(A_a\cup A_b\). They form a
unit equilateral triangle: their common radius is
\(\sqrt{2+2\cos\phi}=1/\sqrt3\) and their bearings differ by
\(2\pi/3\).

An exact triangle with all vertices density-one in the two-label
union is impossible even using just product-a.e. nonconflict.
Jitter the common translation in a disk of radius \(r\) and
rotate about the triangle's center through angles in \((-r,r)\).
All sites move by \(O(r)\). For each fixed angle the bad
translation area for a site is bounded by that of the complement
of \(A_a\cup A_b\) in its original site's \(O(r)\)-ball, which is
\(o(r^2)\) uniformly in the angle. Integrating over angles gives
total bad pose volume \(o(r^3)\), so a positive-volume family
puts all sites in \(A_a\cup A_b\). Each unit chord's first endpoint
and angular displacement are nonsingular product coordinates,
so product-a.e. propriety holds on almost every jittered pose.
This gives a proper two-label unit triangle, contradiction.
Hence \(m\) is constant, proving the full \(E\) or full \(F\) trace.

## 2. A same-deleted swap root configuration is impossible

We claim that if \(x\in L_{E,A_a}\), \(y\in L_{F,A_a}\), and
\(|x-y|=1\), then neither equilateral third vertex \(z\) of
\(xy\) can belong to \(H_{A_b}\), the closed essential support
of the other deleted phase.

First, \(z\notin L_{E,A_b}\): otherwise \(z,y\) would be an
opposite-deleted transition unit pair. Likewise \(z\notin
L_{F,A_b}\) by comparing \(z,x\). Also \(z\notin L_{A_a,A_b}\).
In fact §1 would give a full \(E\) or full \(F\) trace at \(z\).
If full \(E\), apply fixed-unit-center shell transfer between
\(z,y\), writing \(y+v=z+v+(y-z)\) on the nonparallel angles.
The grouped trace at \(y\) with support \(\{F,A_b\}\) would
have zero \(F\) weight by cross exclusion, leaving the lone
proper label \(b\), impossible by Sixty-degree Exclusion.
If full \(F\), compare \(z,x\) to reach the same contradiction.

Thus all three transition loci incident with \(A_b\) are
absent at \(z\). There are three centered balls on which
their translation areas are each \(o(|\ell|)\); choose the
smallest common ball \(B\). Since the four categories form a
partition, the sum of those three direct areas equals
\(\|1_{A_b}(\cdot+\ell)-1_{A_b}\|_{L^1(B)}=o(|\ell|)\).
Testing the two coordinate difference quotients against
compactly supported smooth functions in \(B\) gives zero
distributional gradient there. The ball is connected, so the
indicator is a.e. constant. If \(z\in H_{A_b}\) it must be
one, i.e. \(z\in O_b\). This contradicts the already checked
essentially open third-vertex obstruction. The claim and its
version with \(a,b\) or \(E,F\) interchanged follow.

## 3. Every moving-triangle switch costs little-oh without regularity

Fix a reference unit equilateral triangle of ordered vertices
\(v_1,v_2,v_3\), and write \(a_i(p,t)=p+R_t v_i\) on parameter
space \(\mathbb R^2\times S^1\) with product measure \(dp\,dt\).
At almost every pose at least one vertex is in the retained
union, because two original deleted labels cannot properly
color a unit triangle; and no pose has both retained groups
except on a parameter null set by (1). These facts follow
from the finite edge tests, using \((a_i,t)\) as product
coordinates and the uniform angular direction \(R_t(v_j-v_i)\)
on the unit chord. Let \(G(p,t)=1\) if any retained vertex
belongs to \(E\), zero otherwise. Thus zero means there
is an \(F\) witness at almost every pose. For every fixed
shift \(\ell\) these conclusions hold at both old pose and pose
translated by \(\ell\), on a conull set.

Remove the curves on which a site is in \(L_{E,F}\):
\[
 \mathcal M^*=\{(p,t):a_i(p,t)\notin L_{E,F},\quad i=1,2,3\}.
\]
Fix a compact window \(K\subset\mathcal M^*\). Its three planar
site projections are compact and avoid \(L_{E,F}\).
A \(G\)-flip with any direct \(E/F\) change at a site has pose
measure \(o(|\ell|)\) on \(K\), because direct transition areas
are \(o(|\ell|)\) on those projections and the product coordinate
changes have Jacobian one.

Otherwise consider a flip from old group \(E\) to new group
\(F\) (the reverse is symmetric). Each old \(E\) site changes
to a deleted label (no direct \(E/F\) change), and each new
\(F\) site came from a deleted label. These two nonempty sets
of indexed sites are disjoint.

* If some old \(E\)-to-deleted transition and some deleted-to-new
  \(F\) transition use **different** deleted labels, their two
  old site positions form an exact unit pair and cannot both
  lie in the corresponding opposite-deleted transition loci.
  Both loci are closed, so on the compact image of \(K\) as
  ordered pairs of such sites, sufficiently small neighborhoods
  of the two loci cannot occur simultaneously. Outside the
  respective locus neighborhood the transition area on the
  compact planar projection is \(o(|\ell|)\), by finite cover.
  The product-coordinate change bounds this pattern's total
  pose measure by \(o(|\ell|)\).
* If no such pair of different deleted labels occurs, all old
  \(E\) sites change to the same deleted label and all new \(F\)
  sites arise from that label, say \(a\). The new proper
  triangle has at most one \(a\), so there is just one old
  \(E\) site. Likewise the old proper triangle has only one
  \(a\), so there is just one new \(F\) site. The third site
  must be \(b\) in both poses. At almost every pose with this
  pattern its old third site is in \(H_{A_b}\). Restrict to
  the corresponding closed subset of \(K\) with third site
  in \(H_{A_b}\). By §2 the other two old sites cannot both
  be in \(L_{E,A_a}\) and \(L_{F,A_a}\), respectively. Again
  compactness gives disjoint small simultaneous locus
  neighborhoods, and the finite cover estimate plus product
  coordinates bounds all such flips by \(o(|\ell|)\).

There are only finitely many indexed patterns and choices in
these cases. Hence
\[
             \int_K |G(p+\ell,t)-G(p,t)|\,dp\,dt=o(|\ell|).
\]
Testing translations along each coordinate axis gives
\(D_{p_1}G=D_{p_2}G=0\) on \(\mathcal M^*\) in distributions.
Countably many product boxes with closures in \(\mathcal M^*\),
testing product functions and using Fubini and a countable
dense set of spatial test functions, then give vanishing
spatial derivatives on the entire planar slice for a.e. \(t\).
That slice is the plane minus a finite union of translates of
locally finite sets, hence connected: a generic polygonal path
avoids its countable punctures. Thus \(G(\cdot,t)\) is constant
a.e. in \(p\). But for a.e. such \(t\), poses placing vertex 1
in \(E\) have positive measure and force \(G=1\), and poses
placing vertex 1 in \(F\) also have positive measure and force
\(G=0\). This proves the theorem.

## 4. Auxiliary fixed-root support separation (not needed above)

In the same hypothetical cut, even at one fixed root **no
\(E\)-to-deleted and \(F\)-to-deleted transition can coexist**.
The two avoiding traces are \(E,A_c\) and \(F,A_d\), where
\(c,d\) are the remaining deleted labels for their respective
transitions. Let \(e(t),f(t)\) be their \(E,F\) weights.
At the common center grouped 60-degree cross-exclusion gives
\(e(t+\kappa)+f(t)\le1\) a.e. The angular mass of each is at
least \(1/2\) by the presence cap of its complementary original
label, so equality and both masses \(1/2\) hold. Each trace is
deterministic and alternating, as its complementary deleted
weight has total mass \(1/2\) on support of measure at most
\(1/2\), and \(f(t)=1-e(t+\kappa)=e(t)\).

Thus simultaneously \(E,F\) are present on one angular half and
\(A_c,A_d\) on the other. A mixed nonparallel sum excludes
\(E,F,A_c,A_d\) in spatial density. If \(c\ne d\) this is all
four categories, immediately impossible. If \(c=d\), mixed sums
give spatial density one of the other lone deleted color. To
obtain an exact monochromatic triangle, take
\(\gamma=2\arcsin(1/(2\sqrt3))\) with irrational
\(\gamma/\pi\) (\(2\cos\gamma=5/3\)); choose \(t\) in the
positive-measure equality set of \(e(t),e(t+\gamma)\) and
angular-generic for the finitely many mask translations.
The pairs of angles \(t+2j\kappa,\ t+\pi+\gamma+2j\kappa\)
have opposite masks by the period \(2\kappa\) and flip under
\(\pi\). Their exact sums about the root form a unit triangle
of radius \(1/\sqrt3\), all density one in that remaining
color, again impossible.

Consequently \(H_E\cap H_F\subset L_{E,F}\). To justify this
last statement, at a point of both supports, \(1_E\) and
\(1_F\) are a.e. nonconstant on every centered ball. If the
all-balls direct \(E\)-versus-complement condition failed,
the \(L^1\) difference of the indicator would be \(o(|\ell|)\)
on some ball; its zero distributional gradient would make
it constant there. By the finite partition the direct area
against the complement is the sum against \(F,A_a,A_b\).
If the root failed the three individual conditions, shrink
to the minimum of their three witnessing radii and sum the
three little-oh bounds, the same contradiction. Thus some
individual transition is present for \(E\), and likewise for
\(F\). If neither is the direct \(E/F\) transition they are
both transitions to deleted labels at the same root, just
excluded. This identifies a locally finite bound on their
common support, independent of the moving-triangle argument.
