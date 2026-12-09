# The connected P7 tip components are monochromatic

AI-assisted working manuscript, not peer reviewed. In a hypothetical weak P7 coloring,
use the relative fine phase opening in the double guard unit
shadow \(U\), hence in \(W\subset U\), the open set of actual
34 unit-edge tips. Each connected component of \(W\) is a.e.
one of the single fine labels 1 and 2, and has diameter at most
one. A unit edge between distinct \(W\) components is
not ruled out.

## 1. A localized two-label no-host lemma

Let \(G\) be an open set using exactly two permitted labels
\(a,b\) almost everywhere, both with relative open representatives
modulo null sets. Assume the two pruned triangle links
\(L_a\setminus\{b\}\) and \(L_b\setminus\{a\}\) are bipartite.
Then \(G\) is pointwise the disjoint union of its maximal
relative open pure-\(a\) and pure-\(b\) regions. No connected
component of \(G\) uses both labels.

First record the local form of the
[open guard dilation](p7-open-guard-shared-support.md):
if \(B(p,r)\) is globally a.e. phase \(b\) with \(0<r\le 1/40\),
then the closed ball \(\overline B(p,11r/10)\) has a neighborhood
at each point containing no open pure-\(a\) site. This does
not require global openness of either label. For \(y\) in the
dilation put \(d=|y-p|\). One compact angular arc of width
\(2\arcsin(7/8)>2\pi/3\) satisfies \(|u\cdot(y-p)|\le(7/8)d\).
Throughout it,
\[
 \big||y+u-p|^2-1\big|\le (77/40)r+(121/100)r^2<2r-r^2 .
\]
Thus the shell arc about \(y\) lies in the open unit shadow of
the pure-\(b\) ball, which is globally \(b\)-free a.e. by
properness at every fixed direction and density-one representatives.
The strict arc inclusion persists for nearby centers, where
the short-arc open-root veto for \(L_a\setminus\{b\}\)
excludes any pure-\(a\) open root.

Inside \(G\) take the maximal relative open pure regions
\(G_a,G_b\), obtained by union of all a.e. pure balls in \(G\).
These agree with the fine phases there a.e. by the assumed
relative openness and second countability. If a point
\(x\in G\) lies in both relative supports, choose \(p\in G_b\)
arbitrarily near \(x\). Put \(d=\operatorname{dist}(p,\overline{G_a})\),
with ordinary planar closure. The distance is positive,
at most \(|p-x|\), and attained at a point in \(G\) when \(p\)
is chosen sufficiently close to the interior point \(x\).
Then \(B(p,d)\subset G\setminus\overline{G_a}\), hence is
a.e. phase \(b\), and \(d\le1/40\) can be assumed. Dilation
excludes all open \(a\) sites in a neighborhood of the
nearest support point, contradiction. Thus the two supports
do not meet in \(G\). Their union covers \(G\) because the
two phases cover a.e. in \(G\); exactly one relative support
at a point implies its pure label fills a ball there. This
shows \(G=G_a\mathbin{\dot\cup}G_b\), as claimed.

## 2. P7 consequences

On \(W\) the only labels are 1 and 2 and both are relatively
open modulo null by fine phase opening. Their pruned links
are the cycles \(34,36,45,56\) and \(34,35,46,56\).
Thus each connected \(W\) component is a.e. one label.
A connected open pure phase has all its internal point
distances \(<1\): properness excludes any exact unit pair
of open pure sites, and the continuous distance image from
one point contains all intermediate radii. Consequently its
closure has diameter at most one. The same proof works on
every T-only open subregion of \(U\), not just \(W\).
For every 34 hinge, its opposite tips (distance \(\sqrt3\))
must always belong to different \(W\) components.

The analogous local no-host holds for labels \(5,6\) on
V-only open subregions of \(U\). Their pruned links are the
paths with edges \(12,14,23\) and \(12,13,24\). Therefore any
common relative support point of 1 and 2 in \(U\) must also
be in the relative support of \(V=\{5,6\}\), and conversely
any common point of 5 and 6 requires T support. Otherwise a
small ball in \(U\) is a two-label host and contradicts §1.

For another localized restriction, the convex hull interior
of a connected pure-\(i\) component of \(W\), \(i\in T\),
is globally a.e. free of both guards 3 and 4, and there are
additional opposite-T exclusions as described below. To see this, let \(C\) be that component
and consider a point \(y\in\operatorname{conv}\overline C
\setminus\overline C\). As in
[the convex-envelope proof](p7-guard-convex-envelopes.md),
the strict straddle shadow of \(\overline C\) contains a
compact shell arc of width strictly greater than \(\pi\)
about \(y\). (Its radial direction image spans at least
\(\pi\), and compactness in the open straddle set allows
slight enlargement of the arc.) Strict witnesses can be
approximated in \(C\); connectedness then puts an actual
pure-\(i\) source at unit distance from every point of the
straddle shadow. That open shadow is thus globally \(i\)-free
a.e. Now use the older density-one-root \(>\pi\) wide-arc
veto for any label \(j\) with \(L_j\setminus\{i\}\)
bipartite. In P7 the other T label and both guards have
this property. At \(y\in\overline C\), its interior relative
to the convex hull need not itself be an open phase;
however if an excluded phase has positive area in the hull
interior, its density-one points there cannot be on
\(\overline C\setminus C\) when that phase is open there.
For arbitrary hull points not known to lie in \(U\), the
guard exclusions still hold by their global openness. For
the opposite T label this argument gives a.e. exclusion
on the part **outside** \(\overline C\), and also on the
part in \(U\) by relative openness there. No assertion for
opposite T on a positive-area boundary \(\overline C\setminus C\)
outside \(U\) is needed or made.

The pure-component result does not force any unit edge or
non-2-colorable motif inside \(W\). It is compatible with
arbitrarily many small pure components. The global exterior
coverage problem remains open.

## 3. Opposite-fine tip envelopes cannot cross

More generally, take two connected open regions \(C,D\)
in phases \(i,j\), respectively, with both mutual pruned
links bipartite. Their convex hull interiors are disjoint,
even if the fine phases are not globally open. Each closure
has diameter at most one. The one-way straddle-shadow rule
from §2 shows \(D\cap\operatorname{int}\operatorname{conv}\bar C
=\varnothing\), hence also
\(\bar D\cap\operatorname{int}\operatorname{conv}\bar C
=\varnothing\) by openness of that interior; likewise the reverse.

If an interior point \(o\) belonged to both hulls, the two
connected radial direction images about \(o\) would overlap
in an arc. On each common ray, a point of \(\bar C\) lies
between the radial hull boundaries of \(D\) and \(C\), and
a point of \(\bar D\) between those of \(C\) and \(D\) in
reverse. Thus the common radial hull-boundary arc is actually
contained in \(\bar C\cap\bar D\), as in the
[opposing guard hull argument](p7-guard-convex-envelopes.md).
The common arc is Lipschitz parametrized by angle: the
radial function of each compact convex body about a fixed
interior point is positive Lipschitz, as the reciprocal
of its Lipschitz Minkowski functional restricted to the unit
circle. At an interior differentiability point the velocity
is nonzero, since it has the nonzero tangential component
given by the radial distance.

Take a small compact subarc \(I\) about such a point.
The open strict straddle region \(\Delta(I)\) is globally
free of both \(i,j\) a.e.: each pair of strict witnesses in
\(I\) can be approximated in \(C\) and also separately in
\(D\), and each open connected source then gives an actual
same-label unit contact to the target. At the chosen
two-sided tangent point a compact nonnormal shell arc of
width \(>2\pi/3\) lies in \(\Delta(I)\), since close source
points occur in opposite tangent directions. The arc stays
in \(\Delta(I)\) for nearby origins, including some open
\(i\) roots of \(C\), a contradiction to the open-root
pruned-link veto. Therefore pure components of \(W\) with
different T labels have interior-disjoint convex envelopes;
the same argument applies to other paired fine groups in
their open regions.

For same-fine pairs of pure components of \(W\), the
near/far dichotomy and far convex hull gap \(\sqrt3/2\)
from the guard-envelope note still apply. Connectedness
of the two original open components and properness give
the uniform sign \(<1\) or \(>1\) for all their actual
cross distances; take closures and use the supporting-face
estimate. This does not force global same-fine convex mergers.

