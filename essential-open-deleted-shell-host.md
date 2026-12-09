# An open deleted-label component has only one measurable shell host

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This uses the trace inputs of
[opposite deleted transition roots](opposite-deleted-transition-roots.md),
but the opposite-label nonlinear theorem itself is not needed here. It
requires neither BV nor fractional Sobolev regularity. It does not assert
that a deleted phase has any essential open component in an arbitrary
weak measurable coloring, or prove unrestricted deletion connectivity.

Use its notation: the two deleted phases are \(A_a,A_b\) of a finite
weak proper coloring, while their complement splits a.e. into measurable
\(E,F\) with product-a.e. zero cross unit pairs. Write
\[
  O_b=\{z:\text{some open ball about }z\text{ is }A_b
                            \text{ up to planar null sets}\}.
\]
This is open and is contained in \(A_b\) up to a null set, by a countable subcover. Define \(O_a\)
the same way. Write \(L_{E,A_a},L_{F,A_a},L_{E,F}\) for their direct
transition loci with translation area divided by \(|h|\), as defined
in the cited notes. Denote closed essential support by \(H_E,H_F\).

## 1. Same-deleted roots cannot have an essentially open third vertex

Suppose \(x\in L_{E,A_a}\), \(y\in L_{F,A_a}\) and \(|x-y|=1\).
Then neither equilateral third vertex \(z\) of the edge \(xy\) belongs
to \(O_b\).

As in the reference proof, the two roots have grouped traces supported
on \(E,A_b\) and on \(F,A_b\), respectively. The fixed unit-center
shell transfer excludes simultaneous \(E,F\) presence at matching
angles. Each trace has \(A_b\)-presence measure at most \(1/2\) by
Sixty-degree Exclusion; the \(E,F\)-presence masks are thus complementary
of mass \(1/2\), with deterministic traces. In particular each \(A_b\)
mask alternates at every 60-degree step a.e.

Let \(v=y-x\), and suppose \(z=x+R_{\pm\pi/3}v\in O_b\). The trace
at \(x\) must be actual \(A_b\) on an open angular interval containing
\(z-x\): choose a shorter arc whose sampled points are in an
essential \(A_b\) ball; along the realizing sequence the same is
true eventually at each direction there. A point of a typical
sampling in that ball has density-one of \(b\), and dominated
convergence passes this to the trace. The angular 60-degree flip
then places trace \(E\) a.e. on an open interval \(I\) containing \(v\).

Fix any \(w\in S^1\) not parallel to \(v\). The two-sum map near
\((v,w)\) is locally a diffeomorphism, with first direction in \(I\).
The grouped palette density transfer on angular-a.e. such first
directions excludes \(F\) at almost every resulting point in an
open spatial neighborhood of \(x+v+w=y+w\). Therefore \(F\) has
zero area in that neighborhood. Along *every* realizing sequence
of typical circles at \(y\), the sampled point for this fixed \(w\)
is eventually inside this open neighborhood, so cannot be \(F\)
apart from the countable union of angular-atypical sets of those
samplings. It follows by dominated convergence, for angular-a.e.
\(w\), that the \(F\) coordinate of the trace at \(y\) is zero.
This contradicts its \(1/2\) mass. Swapping \(a,b\), or the orientation
of \(xy\), gives the other cases.

This particular argument requires an essentially open patch. If \(z\)
is only a spatial density-one point of \(A_b\), it still shows that
the \(A_b\) mask at \(x\) has angular density zero at \(v\): were its
upper density positive, the two angles \(v,R_{\pm2\pi/3}v\), with the same sign as the specified third vertex, separated
by 120 degrees carry the same \(A_b\) mask, and the product of their
small \(A_b\) subsets has positive relative area along a sequence.
The nonparallel sum diffeomorphism about that pair maps those sets
to a positive relative area in small disks about \(z\) where \(A_b\)
has spatial density zero. This contradicts density-one of \(A_b\)
at \(z\). Having \(E\) angular density one at a single direction
rather than a genuinely open all-\(E\) arc does not justify the
open-neighborhood exclusion at \(y+w\).

## 2. Unit shadow of an essentially open component

**Theorem.** If \(U\subset O_b\) is a nonempty connected open set, then
\[
                  (U+S^1)\cap H_E=\varnothing
       \quad\text{or}\quad (U+S^1)\cap H_F=\varnothing .
\]
Moreover the whole open shadow also avoids \(H_{A_b}\), so it uses
a.e. only \(A_a\) and at most one of the two retained groups.

Use reference vertices \(v_1=0,v_2,v_3\) of an exact unit equilateral
triangle and sample at \(p+R_t v_i\). For a.e. pose at least one
site is in \(E\) or \(F\), since two deleted colors cannot color a
unit triangle, and no two sites carry opposite retained groups
by cross exclusion and product-coordinate Fubini. Write \(G(p,t)\)
for 1 if its group's \(E\), zero otherwise. Define
\[
   \mathcal U^*=\{(p,t): p\in U,\quad
             p+R_t v_j\notin L_{E,F}\ (j=2,3)\}.
\]
As in the [fractional deletion note §1](fractional-delete-two-irreducibility.md#1-direct-changes-have-only-locally-finite-possible-first-order-loci),
\(L_{E,F}\) is a closed locally finite set, and on any compact
planar set avoiding it the direct \(E/F\) transition area for a
common shift \(h\) is \(o(|h|)\), with no Sobolev hypothesis.
The same finite-cover argument gives \(o(|h|)\) for each other
direct transition on compact sets avoiding its own closed locus,
whether or not that locus is discrete.

Fix a compact pose window \(K\subset\mathcal U^*\); the original
and translated anchors both remain in \(U\) for all sufficiently
small shifts. They are a.e. labeled \(b\). A flip of \(G\) with a
direct \(E/F\) change at a sampled site contributes \(o(|h|)\)
in pose measure over \(K\) by the compact projection and the
coordinates \((p+R_t v_j,t)\), whose Jacobian is one. For all
other flips, exactly one old retained \(E\) site becomes \(a\), and
the other site goes from \(a\) to \(F\), or the reverse arrangement
under \(E/F\) exchange. Indeed the anchor remains \(b\); the other
two unit sites cannot use \(b\) in either pose, and the absence of
direct \(E/F\) switches leaves only one witness on either side.

In such a pattern the two original ordered sites and anchor form
an exact unit triangle with the anchor in \(U\subset O_b\).
By §1 they cannot simultaneously have their two sites in
\(L_{E,A_a}\) and \(L_{F,A_a}\), respectively. By compactness of
\(K\), closedness, and the continuity of the pose sites, the
pose sets where both sites are within distance \(\varepsilon\)
of their respective loci are empty for some \(\varepsilon(K)>0\).
(Otherwise take a convergent sequence of such poses.) Outside
those two neighborhoods the respective direct transition area
on the compact site projections is \(o(|h|)\), by finite cover.
Integrating in the angular parameter therefore bounds the remaining
flip poses by \(o(|h|)\) as well. This proves
\(\int_K|G(p+h,t)-G(p,t)|\,dp\,dt=o(|h|)\) on this domain.

Consequently its two distributional \(p\)-derivatives vanish on
\(\mathcal U^*\), by testing coordinate difference quotients
with compactly supported functions. Countably many product
coordinate boxes and Fubini imply for a.e. \(t\) that the
distributional planar derivatives of \(G(\cdot,t)\) vanish on
\(U\setminus\bigcup_{j=2}^3(L_{E,F}-R_t v_j)\). This fiber is
connected: any two points of a connected open planar set are
joined by a finite polygonal path in it, and its vertices or
small subarcs can be displaced inside the open set to avoid the
locally finite punctures. Thus \(G(\cdot,t)\) is a.e. a constant
\(k(t)\) on \(U\). Include original almost-everywhere pose properness
in the conull angle set for this conclusion.

The constant is also independent of \(t\). Choose an open ball
\(B(p_0,r)\subset U\). For any \(t,t'\) in the conull angle set
at sufficiently small angular difference, the maps
\(p'_j=p+R_t v_j-R_{t'}v_j\), \(j=2,3\), both send
\(B(p_0,r/2)\) into \(U\). For generic \(p\) in that smaller ball,
the old pose and both new poses at \(p'_j,t'\) have valid labels
and their indicated pose constants, since only finitely many
translated planar null sets are removed. At least one index
\(j\in\{2,3\}\) is in \(E\) or \(F\) in the old pose.
That indexed point is held fixed in the pose with \(p'_j,t'\),
so its group requires \(k(t)=k(t')\). The conull angle set is
dense, and overlapping short intervals around the circle give
one common \(k\).

If the common group is \(E\), a.e. sampled site \(p+R_t v_2\),
\(p\in U\), is not \(F\), so \(\int_U(\sigma*1_F)=0\).
By Tonelli \(\int_F(\sigma*1_U)=0\). For every
\(y\in U+S^1\), openness of \(U\) gives positive angular measure
of \(S(y,1)\cap U\), hence \((\sigma*1_U)(y)>0\).
Thus \(F\) has zero area in this open shadow and its closed
essential support misses it. The reverse case is identical.
Finally also \(\int_{A_b}(\sigma*1_U)=0\) by original \(b\)
properness and \(U\subset A_b\) a.e.; this excludes \(H_{A_b}\)
from that same open shadow. This proves the theorem.
