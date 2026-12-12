# Synchronized tangents: a recurring four-hue pin for noncircular maps

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

A fixed curvature radius on each primitive edge is unnecessary. The key is to sample **one common finite set of tangent directions**, not a separate fine partition for each edge. Even along noncircular parallel unit offsets with a continuum of contacts this preserves separation. The argument works at tangential cusps and permits curvature approaching zero or infinity.

## 1. Statement and the finite-window input

Consider a locally finite embedded subdivision of the Euclidean plane by simple arcs, meeting only at shared endpoints after splitting; there are finitely many edges and vertices on each compact set. Its connected open faces are assigned at most six hues, and their union contains no unit pair of one hue. No condition on the colors of the edges themselves is needed. There is no bound on junction valence. Assume that after locally finite splitting, each edge is a regular $C^1$ arc up to its ends, $C^2$ in its relative interior, and on that interior is one of

* a segment;
* a strictly bending arc with $0<|\kappa|<1$;
* a unit circular arc;
* a strictly bending arc with $|\kappa|>1$.

Here $\kappa$ denotes signed curvature. No monotonicity of curvature is assumed. In particular this includes regular analytic primitives analytic through their endpoints: split at the finitely many zeros of $\kappa,\kappa-1,\kappa+1$, treating identically constant cases separately. It also includes regular polynomial and Bézier primitives. In a locally finite semialgebraic subdivision the same splitting works, with one-sided graph parametrizations at singular endpoints: projection onto the limiting tangent gives a $C^1$ graph with derivative tending to zero there, and the smooth semialgebraic open pieces have finitely many sign intervals for the three tests. For this last observation one can equally use the one-variable semialgebraic monotonicity theorem on graph pieces, choosing between the two coordinate projections to keep slopes bounded before rotating to the limiting tangent.

**Theorem.** Subject to the finite-window polygonal input below, every translated closed square of side 12 contains a point $c$ incident to at least four distinct original open-face hues, with the following property. A nondegenerate original unit arc about $c$ has inner hue $B$, outer hue $A\ne B$. At $c$ a face of hue $B$ is near the inner face and a face of hue $A$ is far from the outer face. Here incidence means closure membership, and near or far means that **all** distances across the two face closures are respectively $\le1$ or $\ge1$. In particular a noncircular replacement for all the unit seams, even using arbitrarily high valences, cannot give a six-coloring in this class. The same conclusion holds in every open radius-9 disk since $6\sqrt2<9$.

The only literature input is the radius-3 localization asserted in [Sokolov–Voronov, §9, opening sentence](https://arxiv.org/html/2502.01958v1#S9) for their map theorem. We use precisely [the local convex obstruction, §1](unbounded-polyarc-local-pin.md): writing $Q_a=[-a,a]^2$, no finite closed convex cover of a neighborhood of $Q_5$ in six hues has jointly unit-free open interiors within each hue. That deduction uses the localized trivalent polygonal case and a buffer, not a local version inferred solely from a global theorem. The synchronized replacement in §§2–5 below does not use the literature input.

## 2. Finite tags and the common tangent net

Translate the square to $Q_6$. As in [the finite-window argument, §2](unbounded-polyarc-local-pin.md), cut the map to a generic slightly translated square strictly inside $Q_6$, containing a neighborhood of $Q_5$. Choose its sides transverse to the traces, avoiding old vertices and centers of unit arcs, and its corners off the traces. This is possible: on short strictly bending pieces the projections to either coordinate have finitely many critical points and a line has at most two intersections. The cut sides are fixed walls. Further subdivide each curved piece to total turning below $\pi/4$; each is then a strictly convex graph towards its bending side in suitable coordinates. Use one tag per original open face, even if disconnected by clipping. Let $K_i$ be the closure of the union of the clipped open portions with tag $i$.

Each tag is near itself. Every pair of same-hue tags is near or far, with the classification inherited from the original faces by connectedness of their open product and continuity. Retain these classifications. Mark all original unit-arc centers in the cut square. There are only finitely many, since each is distance one from its arc.

Call the bending side of a curved edge the inner side and the other side the outer side. Move precisely the following edges:

1. all edges with $0<|\kappa|<1$;
2. unit arcs for which **no** near partner of the inner tag, including that tag itself, contains the center.

All other edges remain fixed. For a moving edge write $\nu_x$ for its unit normal pointing to the outer side. Choose a common finite net of unoriented tangent lines through the origin, with maximum angular gap tending to zero. Include in every net:

* every edge endpoint tangent direction;
* the tangent at any moving-edge point $x$ with $y=x+\nu_x$ an arrangement vertex;
* the tangent at any moving-edge point $x$ where $y=x+\nu_x$ lies on a straight edge tangent perpendicular to $\nu_x$, or on a curved edge whose outer normal at $y$ is $-\nu_x$.

The extra list is finite. Indeed in the last two bullets, for a given ordered pair of short edges (or edge and vertex) there is at most one such contact. At a contact write $n=\nu_x$. Any other point $x'$ of the first edge satisfies $n\cdot(x'-x)<0$ by strict convexity. Every point $y'$ of the opposing edge, line segment or singleton satisfies $n\cdot(y'-y)\ge0$. Thus $n\cdot(y'-x')>1$ when $x'\ne x$, precluding a second contact. When $x'=x$, the point $x+\nu_x$ is unique. **No list of contacts with same-facing parallel curved edges is taken.** Such a list need not be finite.

On each moving edge take the tangent lines at all points with direction in the net, endpoints included. Replace the edge by successive tangent segments meeting at their intersections. In coordinates with the edge a convex graph $f$ bending upwards, the replacement $\widetilde f$ is the maximum of these tangent affine functions, between the endpoint abscissas. It lies below $f$. The analogous replacement for downward bending is its reflection. The change uniformly tends to zero: the tangent direction is strictly monotone with continuous inverse on each compact short edge. Consecutive sampled contacts approach each other uniformly, and the intersection of their tangents has abscissa between theirs. In particular an active tangent at a varying abscissa tending to a given point has contact tending to that point. These descriptions also hold in coordinates aligned to any tangent of the edge: its total turning is below $\pi/4$.

For later comparison let
$
              D(t)=1-\sqrt{1-t^2}.
$
In coordinates tangent at zero, an upward bending moving edge begins with $f(0)=f'(0)=0$ and satisfies $0\le f(t)\le D(t)$ near zero on each available side. The upper inequality is strict away from zero in case 1. An upward bending edge with $|\kappa|>1$ instead has $f(t)>D(t)$. Indeed
$
       \frac{d}{dt}\frac{f'(t)}{\sqrt{1+f'(t)^2}}=\kappa(t)
$
in these graph coordinates; compare with $D$ by integration, reflecting the horizontal coordinate for a left germ. This needs only the one-sided continuous first derivative at an endpoint.

## 3. Order and retagging at tangential vertices

Around each vertex use disjoint narrow sectors about the distinct departing rays. In a sector write $t>0$ along the ray, graph ordinates normal to it. The replacement of an upward graph is between zero and the old graph because the endpoint tangent is sampled. The corresponding statement holds below the ray. It remains to check two upward graphs $f<g$ on $0<t\le a$. If only the lower moves, order persists immediately. Only the upper cannot move: a fixed lower strictly bending graph lies at or above $D$, a moving upper one at or below $D$, which contradicts strict order. A fixed straight ray is harmless.

If both move, take a sufficiently small sector end $b<a$ so that all active slopes of $\widetilde f$ for $0\le t\le b$, on sufficiently fine nets, occur also on both original graphs in $[0,a]$. This follows from strict increase and continuity of both derivatives from zero and convergence of the sampled contacts. For such a sampled slope $m$, the tangent intercepts are
$
    b_f(m)=\min_{[0,a]}(f(t)-mt),\qquad
    b_g(m)=\min_{[0,a]}(g(t)-mt).
$
We have $b_f(m)\le b_g(m)$, strictly for $m>0$ by testing at the positive minimizer for $g$. Both tangents are sampled since the net is common. Thus $\widetilde f\le\widetilde g$; equality is possible only on the initial horizontal segment. The downward case follows by reflection. This proves weak order for the whole fan. The sectors work for all sufficiently fine nets: the original germs fit inside the sectors and new germs are squeezed between them and the tangent ray.

Retag the bands between the ordered graphs by their original tags, discarding collapsed bands. On the remaining compact middle subarcs use thin disjoint graph strips and retain the old tag on each corresponding side of the new edge. These strips can overlap the strictly ordered ends of the sectors, since away from the vertices distinct compact subarcs have positive separation and displacement tends uniformly to zero. The prescriptions there agree. A transverse cut wall stays fixed and no moved germ crosses it. The new tagged closures $\widetilde K_i$ cover the square. In particular:

* A point of $\widetilde K_i\setminus K_i$ lies in a swept band of a moving edge whose **inner** tag is $i$. In an upward graph chart it lies between $\widetilde f$ and $f$. Indeed inside a sector it must have crossed a bounding graph of its own band, and the same holds in an individual strip; pass to closures for trace points.
* Each unchanged curved edge keeps its two original side tags along its relative interior. No originally absent marked center enters any tag, for sufficiently fine nets, by compactness, finiteness and uniform convergence.

The distance check below concerns these actual retagged closures, **not** the old closures enlarged by all swept bands. Shrinking the opposite tag at a parallel contact is essential.

## 4. Limiting contacts and the easy distance cases

Suppose arbitrarily fine nets give a violation. Pass to a sequence with fixed tags $i,j$ (possibly equal), violating points $a\in\widetilde K_i,\ b\in\widetilde K_j$ tending respectively to $x\in K_i,\ y\in K_j$. Necessarily $|x-y|=1$. Pass further so that at each end either the points are old throughout, or they are new throughout in bands of one fixed moving edge. Put $n=y-x$. At a new first end, $x$ lies on its old edge. If $x$ is an endpoint, the direction from $x$ to $a$ tends to the departing tangent $\tau$: in coordinates there, the swept band lies between the endpoint tangent and $f(t)=O(t^2)$. At an interior contact both old tangent directions are available.

**Near.** Every available tangent direction $\tau$ at a new first end has $\tau\cdot n\ge0$, because the old edge stays in the closed unit disk about $y$. Tangency is impossible: if $y$ is on the outer normal, the old graph immediately leaves this disk. If it is on the inner normal, the same follows from $f(t)<D(t)$ in case 1; in case 2 it would be the unit-arc center, forbidden in this near partner by the moving rule. Thus only an endpoint with $\tau\cdot n>0$ is possible. Replacing $a$ by $x$ strictly increases the distance to any point tending to $y$ for all late terms, by the strict first-order sign. Apply the same argument at the other end if needed. A near violation would persist at old points, impossible.

**Far.** Now every available $\tau$ has $\tau\cdot n\le0$. Strict inequality again forces an endpoint; replacing $a$ by $x$ then strictly decreases the distance to any point tending to $y$. If $n$ is the inner normal, replace $a$ by the old graph point of the same abscissa in the tangent chart at $x$. This also cannot increase the distance: it moves toward $y$ in the normal coordinate and cannot overtake the other endpoint. These reductions work independently at either end, even when both require them. Consequently the only case left has a new endpoint with **outer** contact $n=\nu_x$, after interchanging the ends if necessary. For this case we take both violating points as originally chosen in the new tags, without replacing the second end.

## 5. Parallel-offset separation, including one-sided contacts

Use coordinates
$
 x=(0,0),\qquad y=(0,-1),\qquad a=(t,v),\qquad b=(s,-1+u).
$
The old edge at $x$ bends upward with graph $f$ and $v\ge\widetilde f(t)$. The essential inequality for an old upper boundary $g$ of tag $j$ at $y$, written as ordinate $-1+g(s)$, is
$
             g(s)\le f(t)+D(s-t) .                    \tag{1}
$
It holds at all sufficiently small arguments on the available sides, simply by the old far bound between the two graphs and the sign of the vertical separation. If both graphs start at zero with horizontal tangent and are available on the same side, test at $t=s/2$:
$
             g(s)\le 2D(s/2)<D(s) \quad (s\ne0).       \tag{2}
$
The strict inequality is strict convexity of $D$. Thus an upward bending such $g$ must be of the moving class $0<|\kappa|<1$.

**The common-slope calculation.** Suppose $u\le\widetilde g(s)$ for an upward bending moving $g$ as above. We use either two interior graphs, or two right-hand graphs with origin tangents sampled. Take a sampled tangent of $g$ active at $s$, with slope $m\to0$. For right-hand graphs $m\ge0$. There is a point $t_m\to0$ of $f$ with the same slope by strict increase of its derivative, and its tangent too is sampled. Write $b_f(m), b_g(m)$ for the tangent intercepts, so $b_f(m)=f(t_m)-mt_m$. Set
$
                  s_m=t_m+\frac{m}{\sqrt{1+m^2}} .
$
This belongs to the available interval of $g$ eventually, also in the right-hand case. By the supporting tangent and (1),
$
 \begin{aligned}
 b_g(m)&\le g(s_m)-ms_m\\
       &\le f(t_m)+D(s_m-t_m)-ms_m\\
       &=b_f(m)+1-\sqrt{1+m^2}.
 \end{aligned}
$
Since $u\le ms+b_g(m)$ and $v\ge mt+b_f(m)$, this gives
$
             1+v-u-m(t-s)\ \ge\ \sqrt{1+m^2}.
$
Projecting $a-b$ on the unit vector $(-m,1)/\sqrt{1+m^2}$ proves $|a-b|\ge1$. In particular there is no loss even at exact contact.

**If the horizontal tangent is not among the mandatory directions.** Then $x$ is interior and $y$ is not a vertex by §2. Also $y$ is a boundary point of the old tag $j$: otherwise it would admit a point strictly closer to $x$. It lies on a smooth edge tangent to the horizontal by the far bound. Tag $j$ is on its lower side, since the upper side contains points inside the open unit disk about $x$. The graph cannot be straight or bend downwards, since those are precisely the opposing contacts included in §2. It bends upwards, hence is moving by (2). Therefore $u\le\widetilde g(s)$ and the two-interior calculation applies. This argument does not require the particular horizontal tangent itself to have been sampled.

**If the horizontal tangent is mandatory.** Then $v\ge0$, and we orient the horizontal axis so that $t>0$, taking a subsequence if necessary. A gain is impossible at $t=0$ since the tangent there is sampled. In these coordinates the old edge is available for small positive arguments.

We first have $|x-b|\ge1$ for all late terms. This holds directly for old $b$. If $b$ is new, the strict and inward reductions of §4 applied at the second end give this inequality against the fixed old $x$; in the remaining outward case the common sampled horizontal tangent at $y$ puts $u\le0$. If $u\le0$ the vertical separation alone finishes. If $s\le0$, then
$
          |a-b|^2-|x-b|^2=t^2-2ts+2v(1-u)+v^2\ge0
$
eventually. We may therefore assume $s>0,\ u>0$, and now $|x-b|\ge1$ gives $u\le D(s)=O(s^2)$.

Take a narrow sector at $y$ about the right horizontal ray. In local coordinates there its bounding lines are $u=\pm\epsilon s$, $0<s<d$, with $d$ small. The points $b$ are strictly inside this sector eventually. Its only edge germs are the ones with this departing tangent, and their replacements stay in their original order between the old graphs and the horizontal ray. If $y$ is a smooth interior point of a moving edge, the sampled tangent there allows us to split it at $y$ for this argument, since the two tangent chains meet at the sampled contact. The same local description then applies. A smooth interior edge at $y$ must be horizontal by the far bound.

The original uppermost band of tag $j$ in the sector has an actual upper graph $g$: no old point of this tag can reach the upper sector line, by the unit bound against $x$. The band exists because the retagging only retains or collapses old bands and $b$ belongs to the new tagged closure strictly in this sector. Its upper graph remains an upper bound on the new tag there even if the band collapses. Thus $u\le\widetilde g(s)$, denoting an unchanged graph by itself. This graph must bend upward, since a straight or downward germ could not give $u>0$. Its old points belong to $K_j$, so (1)–(2) imply that it is moving. The right-hand common-slope calculation finishes the proof of the far bound.

This proves preservation of **all** classifications for sufficiently fine nets. Finiteness of the tags, edges and marked centers allows one net to meet all the requirements at once.

## 6. The remaining contact is an original double pin

The surviving boundaries are straight segments, arcs of curvature magnitude strictly above 1, and unchanged unit arcs that had an inner near partner at the center. The local convex obstruction forces a far contact $x,y$ of distinct same-hue tags lacking local support at one end, say $x$: for some boundary points $x_k\to x$ of its new tag,
$
        |x-y|=1,\qquad
        0<(x_k-x)\cdot(y-x)\le\tfrac12|x_k-x|^2 .
$
Indeed otherwise the compact-product convexification in [the bending contact argument, §§4–5](convex-covers-bending-far-contact.md) gives a finite convex cover with proper same-hue open interiors. It still covers a neighborhood of $Q_5$, impossible. The same argument there allows the witnesses to be chosen on the boundary by continuing towards the forbidden open unit disk.

Take a subsequence on one fixed germ at $x$. Its tangent is perpendicular to $y-x$; in tangent coordinates with this normal pointing up, its positive height would have to be at most $D(t)$. A straight germ cannot have positive height, and a positively bending germ of curvature greater than 1 lies strictly above $D(t)$ by §2. Hence we have an unchanged unit arc centered at $y$. Its outer tag is the one in the far pair, because the inner side contains points strictly closer than 1 to $y$. On a relative-interior subarc the old side tags are unchanged. Its inner tag had an original near partner containing the center by the rule for keeping this unit arc. The center's membership in the outer tag's far partner is original as well, by marked-center protection. The original open face classifications therefore give both pins.

The two side hues differ: otherwise the outer far partner at the center is near the inner tag, which has points within unit distance of the center. But this far partner has interior points strictly farther than one from a fixed subarc point, since an open set lying outside its open unit disk cannot meet the circle. The subarc also lies in the inner closure, contradicting nearness.

Finally the [gap-hue repainting argument](polyarc-four-hue-center.md) applies verbatim to these maps. For clarity, if a double center has only the two side hues and at most one more, the perpendicular gaps to its pinned arc force a third hue on short rays positively spanning the plane. The rays can avoid the finitely many departing tangents by $C^1$ regularity. Such a hue has positive slack from distance one about the center by the ray argument there. If all double centers in $Q_6$ were of this form, repaint small disjoint squares about those finitely many centers by their slack hues, with radii below a quarter of their own slack, a quarter of their separations from other unit centers, and $1/4$. This is jointly safe as proved there. The new square sides split the old strictly bending germs only finitely often. No new unit trace arises and any surviving double pin in $Q_6$ would already have been present, while the repainted centers are locally monochromatic. This contradicts the double-pin conclusion just proved for the modified map. The theorem follows.

The restriction to finitely many curvature regimes on each compact set matters here. No conclusion is claimed for arbitrary Jordan subdivisions, infinitely oscillating curvature across the threshold, or unrestricted six-colorings. Even within the stated class this is a necessary mechanism, not an exclusion of centers with four or more hues and genuine unit seams.
