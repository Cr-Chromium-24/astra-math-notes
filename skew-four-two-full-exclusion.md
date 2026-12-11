# No selector for the full skew four-plus-two construction

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Fix the three-layer strict hex geometry of the skew cover. In fine coordinates a point represents $(a+b e^{i\pi/3})/2$, $Q(a,b)=a^2+ab+b^2$, and a unit difference has $Q=4$. The open shape is $\max(|a|,|b|,|a+b|)<1$. The A/B centers are $(2i,2j)$, $(1+2i,2j)$; C's are $(c+2i,1+d+2j)$, with
$
\max\bigl(|c-1/2|,|d|,|c+d-1/2|\bigr)<1/4000.
$
A and B use the same four hues, each with an arbitrary injective parity row, while each C tile independently gets one of the other two hues. The final selector may choose between offers pointwise, with no period, no constancy assumption on chart interiors, and no requirement of standalone propriety for C. **No ordinary or weak measurable proper selector exists** for any such matching. This is an obstruction for this stock family, not a result on the unrestricted plane.

The earlier [forced-C tile graph theorem](skew-four-two-forced-c-graph.md) treats every relative A/B matching except $0321$ and its isometrically equivalent $2103$, after A is globally normalized to row $0123$. Its proven tile inequalities also fix the two possible global C label assignments in the $0321$ case: write C hues as signs, so
$
  \ell_{i,j}=(-1)^i s_j,\qquad (s_0,s_1,s_2,s_3)=(+,-,-,+)
$
(up to inverting all signs), with $s_j$ of period 4 in the index $j$. In particular the actual tiles $C_{0,0}$ and $C_{2,-1}$ have the **same** hue, say $\gamma$, even though no period was assumed. Equivalently the downward-right forced inequality $C_{0,0}\ne C_{1,-1}$ and the horizontal forced inequality $C_{1,-1}\ne C_{2,-1}$ already imply this one equality in a two-hue palette; the latter follows by translating the odd-row horizontal certificate by $(2,-4)$ and applying the fixed shared-hue permutation. We need only this local consequence.

## 1. Two open lips with identical two-element lists

Define the function
$
 \psi(u)=\frac{2-u-\sqrt{4-12u-3u^2}}2\qquad(0\le u\le1/5).
$
It increases strictly on this interval and satisfies $0<\psi(u)<3/10$ for $0<u\le1/5$. Indeed its derivative is $\bigl[-1+(6+3u)/\sqrt{4-12u-3u^2}\bigr]/2>0$, and the radicand at $1/5$ is $37/25>36/25$. We will also use $\psi(u)>u$ for $0<u\le1/5$: at $v=u$ the polynomial $v^2+(u-2)v+u^2+2u$ equals $3u^2>0$, and $v=u$ lies strictly below the midpoint of its roots, so it lies below the smaller root $\psi(u)$.

Let $r=1/10$ and define the open connected lips
$
\begin{aligned}
 X &=\{(3/2-t,1-e):1/40<t<r,\quad 0<e<\psi(t+r)\},\\
 Y &=\{(7/2+s,-1+z):1/40<s<r,\quad 0<z<\psi(s+r)\}.
\end{aligned}
$
These are connected subgraphs of strictly positive continuous functions, followed by invertible affine maps. Both have raw list exactly $\{2,\gamma\}$ everywhere, as follows.

Write $\delta=c-1/2$. On $X$, the only possible A center is $(2,0)$, hue 2, and its relative coordinates and sum are $-1/2-t,1-e,1/2-t-e$, all strictly in $(-1,1)$. The only possible B center is $(1,0)$, but its relative sum $3/2-t-e>11/10$ fails. Its sole C tile is $C_{0,0}$, with relative coordinates and sum
$
1-t-\delta,\quad -e-d,\quad 1-t-e-\delta-d .
$
All lie strictly in $(-1,1)$, using $1/40<t<1/10$, $0<e<3/10$, and the above bounds on the three phase shifts. Other layer centers cannot pass both individual axial inequalities since the center spacing in each coordinate is 2.

On $Y$, the A candidate $(4,0)$ fails via relative sum $-3/2+s+z<-11/10$. The B candidate $(3,0)$ has row $0321$ hue 2 and passes all three tests $(1/2+s,-1+z,-1/2+s+z)$. The sole C tile is $C_{2,-1}$, with relative coordinates and sum
$
-1+s-\delta,\quad z-d,\quad -1+s+z-\delta-d
$
strictly in $(-1,1)$. These strict lists require no seam convention and hold uniformly throughout the given phase range.

## 2. The whole bipartite unit graph connects the two forced seeds

A point of $X$ with parameters $(t,e)$ and a point of $Y$ with parameters $(s,z)$ are a unit pair on the smaller-root branch
$
 e+z=\psi(s+t).
$
Indeed substituting $u=s+t$, $v=e+z$ in $Q(2+u,-2+v)=4$ gives $v^2+(u-2)v+u^2+2u=0$. To find a genuine unit neighbor in $Y$ for a point of $X$, choose $s<r$ sufficiently close to $r$ that $\psi(t+s)>e$, and set $z=\psi(t+s)-e>0$. Then $z<\psi(s+r)$ since $t<r$, so the point is strictly in $Y$. Conversely choose $t<r$ close to $r$ for a given $Y$ point to get a genuine $X$ neighbor.

Every finite-walk connected component of the graph with **only** the crossing $X$-to-$Y$ unit edges is relatively open in both lips. At any point $p$ at least one unit neighbor exists in the opposite open lip, so the unit circle has an open arc of such neighbors. Pick two nonparallel unit displacement vectors $u,v$ to this arc. The four moves $u,-u,v,-v$ are a closed crossing walk from $p$. Keep the first and third moves fixed and vary the angles of the second and fourth independently. The endpoint derivative is given by the two independent circle tangents at $-u,-v$, hence has rank two. Every intermediate vertex stays in its originally prescribed open lip for sufficiently small angular changes. The inverse function theorem shows that endpoints of four-edge walks fill a neighborhood of $p$ within its lip. Since each lip is connected, all its points belong to one component; at least one edge between them makes these the same component.

A proper labeling with the common two-element list $\{2,\gamma\}$ must therefore be constant on each lip, with opposite hues across them. Indeed every path within this bipartite graph between points in the same lip has even length, and across lips odd length.

## 3. Both lips require the same hue at a strict seed

Take $t=s=1/20$ and $e=z=1/50$, giving the seeds $x=(1.450,.980)$ in $X$ and $y=(3.550,-.980)$ in $Y$. The [earlier geometric A-only parallelogram](skew-c-free-backbone-and-directed-cut.md)
$
 U=\{-1/2<a<0,\quad 0<a+b<1/2\}
$
relative to an A center, and $-U$ relative to a B center, are usable after the closed inward homothety of ratio $999/1000$ about their respective centers $(-1/4,1/2)$ and $(1/4,-1/2)$. Each resulting closed shrunken set stays strictly geometrically unary for all phases allowed here. Specifically, at an A center its a and a+b coordinates each have distance at least $1/4000$ from both boundary lines of their defining intervals, and $b\in[1/2000,1-1/2000]$; the C right candidate still fails the sum test, C left fails the abscissa test and other C rows fail an axis. B follows by the half-turn.

Use the B2-only set centered at $(-1,4)$ to block hue 2 at $x$, and the A2-only set centered at $(2,0)$ to block it at $y$. The following are exact coordinates and squared $Q$-distance numerators, with coordinates in units $1/4000$:
$
\begin{array}{c|c|c|c}
\text{seed}&\text{near point in its unary polygon}&\text{far point in its unary polygon}
 &\text{squared numerators}\\\hline
(5800,3920)&(-2001,12002)&(-3999,15998)&63126643,\ 123546163\\
(14200,-3920)&(7999,2)&(6001,3998)&29514163,\ 64998643
\end{array}
$
The threshold is $4\cdot4000^2=64000000$. In each case a segment within the shrunken geometric unary set gives an actual unit neighbor of hue 2. Thus both $x,y$ must be $\gamma$, in contradiction to connected bipartite alternation. The arithmetic is entirely rational; the [exact arithmetic replay](verify_skew_four_two_full_exclusion.js) checks the four displayed differences and their location in the shrunken unary polygons.

## 4. Weak scope and the boundary of the theorem

Every assertion needed to contradict a weak selector has a finite strict list framework. If the two necessary local C tile inequalities fail, their previous exact edge certificates already supply such a framework. Otherwise the equality of the two C hues holds, and the ordinary graph-connectivity argument gives one actual finite crossing walk connecting the two strict seeds. Add their two unary-shadow unit edges. A common sufficiently small translation preserves all lists and all fixed unit directions. For weak properness, local $L^1$ shift continuity upgrades a.e.-direction zero monochromatic area to each fixed direction, so a finite collection of fixed edges has no monochromatic event for almost every common translation. This contradicts the finite framework. No choice of boundary completion can help.

The theorem covers A/B parity rows using the same four hues. It does not cover A/B palettes whose union uses five or six hues, nonproper arbitrary A/B tile labels, a C palette overlapping the A/B palette, different relative A/B phases, or C with assignments varying within a single tile.
