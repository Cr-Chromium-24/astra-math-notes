# Convex envelopes of the two open P7 guard supports cannot cross

AI-assisted working manuscript, not peer reviewed. In a hypothetical weak P7 coloring take
the essentially open guard phases \(O_3,O_4\) and closed essential
supports \(H_i=\overline{O_i}\). This note uses the short open-root
arc veto and totally disconnected common support proved in
[p7-open-guard-shared-support.md](p7-open-guard-shared-support.md).
It is a global support restriction, not a P7 exclusion or a
uniform bound forcing an exterior 5-chromatic pose.

## 1. Convex one-guard envelopes omit the opposite support

Let \(C\subset H_b\) be any compact connected set of diameter
less than \(2\), and let \(K=\operatorname{conv}C\). Write \(a\)
for the other guard. Then
\[
             H_a\cap(K\setminus C)=\varnothing,
             \qquad H_a\cap\operatorname{int}K=\varnothing .
\]

For \(y\in K\setminus C\), the compact connected set of radial
directions \(E=\{(p-y)/|p-y|:p\in C\}\) cannot lie within any
open semicircle: that would put every \(p-y\) in the same
strict open half-plane, violating \(y\in\operatorname{conv}C\).
Therefore \(E\) is either the circle or includes a closed arc
of width at least \(\pi\). Each \(u\in E\) comes from a point
\(p\) with \(0<|p-y|<2\) (because \(|p-y|\le\operatorname{diam}C\)
by convexity of the norm), so \(|y+u-p|<1\). For each unit \(u\)
there is also a \(q\in C\) with \(u\cdot(q-y)\le0\), again by
convexity. As \(q\ne y\), \(|y+u-q|^2=1-2u\cdot(q-y)+|q-y|^2>1\).
Hence \(y+E\) lies in the open strict straddle shadow of \(C\),
which is guard-\(b\)-free. In particular one compact subarc with
width \(>2\pi/3\) is in this shadow, and the same holds when \(y\)
is shifted a little by openness and compactness. The open-root
veto excludes \(O_a\) throughout that neighborhood. Thus
\(y\notin H_a\).

Finally if \(y\in H_a\cap\operatorname{int}K\), then there are
nearby \(O_a\) points in the interior. All such points are
outside \(C\subset H_b\), since the two open representatives
are disjoint and \(O_a\cap H_b=\varnothing\). This contradicts
the first conclusion.

## 2. Opposite convex envelopes have disjoint interiors

Let \(C_3\subset H_3,C_4\subset H_4\) be compact connected sets
of diameter \(<2\), and write \(K_i=\operatorname{conv} C_i\).
Suppose \(o\in\operatorname{int}K_3\cap\operatorname{int}K_4\).
The radial direction sets of \(C_3,C_4\) about \(o\) each span
an arc strictly greater than \(\pi\), or are the entire circle:
they are connected, and containment in a closed semicircle
would put \(o\) on a supporting line of the respective hull,
contrary to interiority. Their common directions therefore
include a nontrivial open arc.

For each common direction \(u\), let \(r_i(u)>0\) be the radial
boundary of \(K_i\) about \(o\). A point of \(C_3\) on that ray
has radius at most \(r_3(u)\) and at least \(r_4(u)\), by §1
since \(C_3\) cannot meet \(\operatorname{int}K_4\). The analogous
point of \(C_4\) has radius at most \(r_4(u)\) and at least
\(r_3(u)\). All the inequalities are equalities, so the common
radial boundary point belongs to both \(C_i\). Radial boundary
is continuous for a compact convex body about an interior
point (its reciprocal is the continuous gauge after
translation). A nontrivial compact subarc of directions
therefore gives a nonsingleton connected set in
\(H_3\cap H_4\), contradiction. Thus the hull interiors are
disjoint.

## 3. Full support components and a same-guard distance gap

In fact **every** connected component \(C\) of either \(H_i\)
has diameter at most one, even if it contains no open phase
points. The open strict straddle set \(\Delta(C)\) misses
\(O_i\) by the same-support shadow rule, so it also misses
\(H_i=\overline{O_i}\). If \(x,y\in C\) had \(|x-y|>1\),
then \(x\) itself and \(y\) give nearer and farther witnesses
putting \(x\in\Delta(C)\cap H_i\), impossible. Components
of a closed set are closed, hence these components are
compact. Thus the opposing-envelope theorem applies to
every full support component, not just to those carrying
open phase. Any contact between nondegenerate opposite
convex envelopes lies on a separating supporting line.

For two full support components \(C,D\) of the **same**
guard, one of the following holds:
\[
 \forall x\in C,\ y\in D:\ |x-y|\le1
 \quad\text{or}\quad
 \forall x\in C,\ y\in D:\ |x-y|\ge1 .
\]
For every \(y\in D\), \(\Delta(C)\cap H_i=\varnothing\)
puts \(y\) in at least one of the two closed near/far classes
formed from its distances to \(C\). If neither class contains
all of \(D\), connectedness gives a common class point \(y_0\),
where \(C\subseteq S(y_0,1)\), and separate points \(y_-,y_+\)
strictly outside one class each. If \(C\) is nonsingleton it
has infinitely many points, while the two unit circles about
\(y_-,y_+\) each intersect \(S(y_0,1)\) in at most two points.
Choose \(x\in C\) outside both circles. Then
\(|x-y_-|<1<|x-y_+|\), contradicting
\(x\in H_i\) and \(\Delta(D)\cap H_i=\varnothing\).
For singleton \(C\) this contradiction follows directly
from \(\Delta(D)\). This proves uniformity without assuming
either component has an open point.

In the near case \(\operatorname{conv}C\cup\operatorname{conv}D\)
has diameter at most one. In the far case their convex hull
distance satisfies the sharper bound
\[
             d(\operatorname{conv}C,\operatorname{conv}D)
                         \ \ge\ \sqrt3/2 .
\]
First the two hulls cannot intersect: if means \(p\in\operatorname{conv}C\),
\(q\in\operatorname{conv}D\) coincide, write them as expectations of
two independent finitely supported random variables \(X,Y\) in
\(C,D\). Each variance is strictly below \(1/2\), since
\(2\operatorname{Var}X=\mathbb E|X-X'|^2\le
1-\mathbb P(X=X')<1\) for an independent copy \(X'\), and
likewise for \(Y\). Thus \(1\le\mathbb E|X-Y|^2
=|p-q|^2+\operatorname{Var}X+\operatorname{Var}Y<1\), impossible.

Take parallel supporting faces through a nearest pair of hull
points, perpendicular to the joining segment. Their tangent
projections are two overlapping intervals of lengths at most one.
If one is contained in the other, the two cross endpoint gaps
from its ends to the corresponding outer ends sum to at most
the outer interval's length. Otherwise use the inner endpoint
of one of the two interleaved intervals and both endpoints of
the other, whose two gaps sum to that other's length.
Hence a cross endpoint pair has tangent gap at most \(1/2\).
The face endpoints are extreme points of their respective compact
convex hulls and belong to \(C,D\) themselves. Their normal gap
is the hull distance \(d\), so \(1\le d^2+1/4\).
The geometric constant is sharp for these assumptions:
a lower semicircle of radius \(1/2\) and a point
\(\sqrt3/2\) vertically above its center have all cross
distances at least one, and their hull distance is \(\sqrt3/2\).

In particular, all same-guard full envelopes meeting any ball
of diameter \(<\sqrt3/2\) have jointly diameter at most one,
by applying the dichotomy pairwise. This does not assert that
arbitrary same-guard near chains can be merged, nor that
convexification is a proper coloring: far same-guard
components can create new unit distances upon convexifying.
The full-component diameter and supporting-face gap argument
were contributed by the Boundary lane.

These hull restrictions do not yet imply that the complement
contains a positive-pose placement of a 5-chromatic finite
graph. In particular one cannot deduce such a placement from
diameter and disjointness alone without treating the genuine
support-cover problem.

