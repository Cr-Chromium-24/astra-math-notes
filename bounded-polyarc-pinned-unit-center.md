# Polyarc six-color maps of arbitrary valence would need a unit arc pinned to its own hue

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

The map theorem used here is [Sokolov–Voronov, §3 Theorem 2](https://arxiv.org/html/2502.01958v1) ([journal version](https://doi.org/10.1016/j.disc.2026.115321)): six colors cannot properly color a locally finite polygonal map. We use its consequences in [Arbitrary convex offers and the necessity of a bending far contact](convex-covers-bending-far-contact.md), especially Theorem B and §5. The extra argument below removes *all* arc radii greater than one from a bounded library, without any assumption on vertex valence. The radii can vary continuously from arc to arc; only a finite upper bound is required.

**Theorem.** Suppose the plane has a locally finite closed cover by compact pieces $K_i$ of diameter at most 1, assigned at most six hues. Assume the following.

1. For each pair of distinct pieces of one hue, either all cross distances are at most 1 (*near*) or all are at least 1 (*far*). Choose a classification if both hold.
2. The boundaries are locally finite unions of straight segments and circular arcs of radii bounded above by a common finite constant $M$. Pieces need not have a common shape, be convex, tile edge-to-edge, or have disjoint interiors.

Then there are **distinct original far pieces of the same hue**, one with a nondegenerate arc of a unit circle in its boundary and the other containing that circle's center. The latter piece admits no two-sided regular differentiable curve through the center. For a piecewise regular Jordan domain this requires a singularity or corner at the center.

In particular any locally finite map with such polyarc boundaries and arbitrary junction valences, with dense monochromatic open regions and no interior monochromatic unit pair, requires at least seven colors if it lacks these *center incidences*. Indeed taking each connected open region's closure gives the one-sided distance bounds by continuity. Ordinary properness or properness at almost every pose suffices for this interior condition. The result excludes, for example, arbitrary-valence maps using finitely many circular radii all different from 1. It neither excludes maps with the indicated unit contacts nor proves the general locally finite map conjecture posed in [Sokolov–Voronov, §9 Question 2](https://arxiv.org/html/2502.01958v1).

## 1. The target reduction and what must be protected

Use the original piece index as a *tag*, even for pieces of one hue. Subdivide the boundary traces into a locally finite arrangement of line and circular edges with disjoint relative interiors. This is possible by splitting at intersections, endpoints and changes of overlapping traces, combining coincident subarcs. We may further split each circular edge to have angular span less than $\pi/4$. The open faces are subordinate to the original cover: on each connected face, membership in each closed piece is constant. Choose one containing tag per face. We retain even artificial interfaces if convenient. Take the closure of the union of all open faces carrying tag $i$, dropping unused tags. These new compact sets are subsets of the original $K_i$, inherit all distance bounds, and still cover by local finiteness and density. In particular tags need not be connected.

Mark the centers of **all original unit arcs**. These points form a locally finite set $Z$ since each is within one of its arc. In the rest of the proof maintain a tagged subdivision with the properties above, using $A_i$ for the current tagged closures. We keep the near/far classifications of the original tags and never introduce a point of $Z$ into a tag where it was absent. New edges will be straight, and retained circular edges remain subarcs of original traces with unchanged tags along their sides.

It suffices to carry out the following step, repeatedly:
$
 \text{If the current radius bound is }M>1,\quad
 \text{replace every arc of radius }R>\max(1,M-1)
 \text{ by straight pieces.}
 \tag{1}
$
The key inequality is $R+1>M$. The bound can be lowered to $\max(1,M-1)$ at each step, so finitely many steps suffice. Before explaining how to coordinate the resulting interface changes we prove their safety for the **whole prospective enlargements** of each tag.

## 2. Tangent caps and the finite list of required knots

On an arc $\gamma$ in (1) of radius $R$ and center $c$, call the tag on the circle's inside its inner tag $i$. Use successive tangent lines at a partition of the arc including both endpoints. Replace each subarc by the two tangent segments to their intersection, adding to the inner tag the closed band between subarc and tangent segments, called a cap. The cap lies outside the open disk of radius $R$; every point has a radial projection onto the subarc and is no farther outward than the tangent chain. The cap converges uniformly to the arc when the maximum angular step tends to zero, by the bound $R(\sec(\Delta/2)-1)$ for angular mesh $\Delta$.

Write $\nu_x=(x-c)/R$ at $x\in\gamma$. For every far partner $A_j$ of $A_i$ include as a mandatory tangent knot each point $x$ with
$
                    y=x+\nu_x\in A_j.                        \tag{2}
$
There are finitely many: relevant partners are locally finite, $y$ lies in their boundary by the far inequality, and the locus of such $y$'s is on the radius-$(R+1)$ circle about $c$. This circle cannot share a subarc with any current boundary since $R+1>M$. At a knot the entire cap chain on $\gamma$ lies in the closed inner half-plane of its tangent. This follows from the tangent construction: at the intersection of consecutive tangents the dot product with a prescribed knot normal is at most $R$ relative to $c$, since the knot angle is not strictly between the consecutive angles. The same holds for the intervening bands.

Here is an important **one-sided support fact** at (2). Let $\tau$ be a unit tangent at $x$ pointing into an available side of $\gamma$. Put $n=\nu_x$. Then for all $z\in A_j$ sufficiently close to $y$,
$
 (z-y)\cdot\tau\ge0\quad\Longrightarrow\quad (z-y)\cdot n\ge0 .
 \tag{3}
$
At a relative interior point both choices of $\tau$ are available, giving full support. At an endpoint the restriction to the appropriate side is material.

To prove (3), the radial projection of any such $z$ from $c$ onto the radius-$R$ circle belongs to $\gamma$, for $z$ close enough to $y$. This projection is in $A_i$; hence $|z-c|\ge R+1$ by the far inequality. If (3) fails on a sequence approaching $y$ we have
$
       -\frac{|z-y|^2}{2(R+1)}\le (z-y)\cdot n<0 .
       \tag{4}
$
We may take these points on $\partial A_j$. From an interior point $z$ travel in direction $-n$ for distance $2|z-y|$; the endpoint is in the open unit disk about $x$ for all sufficiently small nonzero $|z-y|$, by expanding the square. The first exit boundary point has unchanged $\tau$-coordinate, negative normal coordinate and still satisfies (4). Pass to one fixed boundary edge through $y$ by local finiteness. The edge's tangent at $y$ must be perpendicular to $n$ by (4). A line is impossible, and on a circular arc of radius $S$ the negative projection then equals $-|z-y|^2/(2S)$, forcing $S\ge R+1>M$. This proves (3).

## 3. All the added caps can be made safe simultaneously

Let $A_i^+$ be $A_i$ together with the caps proposed for its inner-tag arcs. We claim that sufficiently fine partitions containing the mandatory knots preserve diameter at most 1 and all near/far bounds for the $A_i^+$. Mesh fineness here can depend on the individual arcs. We give the local sequential argument first.

For a fixed pair of tags (allowing the same tag twice, classified near), suppose arbitrarily fine partitions violate the required bound. Choose two violating points $x',y'$ in the enlarged sets, along partitions of mesh tending to zero. After passing to subsequences they converge to $x,y$ in the old sets. Necessarily $|x-y|=1$. Each endpoint is either old throughout the sequence or newly added in caps of a fixed arc, by compactness and local finiteness. At a new endpoint suppose this arc is $\gamma$ at $x$, and put $n=y-x$. Every limiting direction of $x'-x$ is an available tangent direction $\tau$ of the old arc if $x$ is an endpoint or a prescribed knot. At an endpoint this follows because the endpoint tangent bounds the cap, so the radial overshoot above the circle is $O(|x'-x|^2)$. More directly, small angular displacement $\theta$ from the knot gives radial excess at most $R(\sec\theta-1)$. We only use this direction assertion at endpoints.

**Near pairs.** On the old arc, $|p-y|\le1$. At $x$ a tangent direction into the arc has $\tau\cdot n\ge0$. Equality would give $n=\pm\nu_x$; for nearby $p\ne x$ on the circle we would then have
$
      |p-y|^2=1+(1\pm1/R)|p-x|^2>1
$
with the appropriate sign, since $R>1$. So only an endpoint is possible and $\tau\cdot n>0$. For every sequence $z'\to y$, replacing $x'$ by $x$ strictly increases the distance to $z'$ for all sufficiently late terms, by the strict first-order sign. Do this for each new endpoint. A violation of the upper bound would persist at old points, a contradiction.

**Far pairs.** On the old arc, $|p-y|\ge1$. Here $\tau\cdot n\le0$. If the inequality is strict, the point is an endpoint and replacing $x'$ by $x$ decreases the distance to every $z'\to y$ for all late terms. If $n=-\nu_x$, replacing $x'$ by its old radial projection on $\gamma$ also does not increase this distance: motion along the outward radius from that projection has positive scalar product with the displacement from $z'$ for all late terms. These replacements are valid independently at either or both ends because the other endpoint still tends to its original limit.

The only new endpoints still to check have $n=\nu_x$, so satisfy the outward contact (2) and are bounded by the knot tangent, $(x'-x)\cdot n\le0$. If both remaining endpoints are of this kind, the other knot inequality $(y'-y)\cdot n\ge0$ immediately gives distance at least 1 by projection. If the other endpoint is now an old point $z'\to y$, (3) gives the same conclusion except possibly on the opposite side of a one-sided endpoint. In that case $(z'-y)\cdot\tau<0$ but $(x'-x)\cdot\tau\ge0$ by the angular side of the cap, and $(z'-x)\cdot n>0$ for all late terms. Hence $(x'-x)\cdot(z'-x)\le0$, and
$
                    |x'-z'|\ge |x-z'|\ge1 .
$
This deals with every far-pair case.

For clarity on the quantifiers, each old tag touches only finitely many arcs, and the preceding contradiction gives a positive upper mesh threshold for every fixed pair's finite lists of arcs. First require every cap displacement below $1/4$. Far pairs at original distance above 2 are then automatic; each tag has only finitely many remaining partners by local finiteness. Take the minimum of these finitely many thresholds for each tag. Also choose cap displacements small enough not to add any point of $Z\setminus A_i$ to $A_i^+$, possible by compactness and local finiteness of $Z$. Thus all these requirements hold simultaneously under arbitrary further fineness respecting the knots.

## 4. Coordinating the geometry at tangencies

Simply choosing tangent approximants independently could reverse the order of two tangent edges at a vertex. We explain a coordinated choice, allowing thin sectors to collapse. Only weak order is needed because we keep a covering by tagged closures, not a specified combinatorial embedding.

Subdivide first at mandatory knots and use these too as vertices. Around each vertex choose disjoint small vertex neighborhoods, and inside one such neighborhood group incident half-edges by their departing tangent ray. Narrow disjoint angular sectors about the distinct rays contain the corresponding germs. In a sector use coordinates $t>0$ along its ray and $z$ normal to it. The germs are graphs, in a fixed order, of
$
      0,\qquad \pm f_R(t),\qquad f_R(t)=R-\sqrt{R^2-t^2}.
$
Coincident germs have already been combined. Use short sector boxes $0<t<a,\ |z|<b t$, with $a$ small enough that all graphs extend beyond the outer end and no unrelated edges meet them. Choose a common small initial tangent length $\delta>0$ at the vertex for all departing edges being replaced. For an upward-bending arc the first polygonal part goes along $z=0$ to $t=\delta$, then along the line of slope
$
        m_R=\frac{2\delta R}{R^2-\delta^2}
        \quad\text{to tangency at}\quad
        t_R=\frac{2\delta R^2}{R^2+\delta^2}.
$
These follow by the two tangents to the circle; choose $\delta$ so small that all $t_R<a/3$, first angular steps meet the safety thresholds, and initial subarcs at opposite ends are disjoint. Keep these first steps fixed. Reflect the prescription for downward arcs. All remaining steps can be made arbitrarily fine independently.

Upward graphs are moved downward but never below zero, and downward graphs symmetrically upward. A replaced upward graph is the upper envelope of its successive tangent lines locally, in particular no lower than its first sloping tangent after $t=\delta$. Among upward graphs a replaced graph originally lies below every unreplaced circular one, since its radius is larger; that order persists. For two replaced upward graphs with $R_1>R_2$ the first is the flatter graph. They agree on the initial straight segment, and for $\delta<t\le t_{R_1}$ the flatter one lies strictly below the steeper one since $m_{R_1}<m_{R_2}$. For $t\ge t_{R_1}$ up to the sector end, both reserved first steps have finished because $t_{R_1}>t_{R_2}$. The original graphs there have a positive minimum separation on this compact interval and the remaining tangents can approximate them as closely as required. Thus their order persists. The reflected argument treats downward graphs. This proves weak order throughout the sector, including the case of a straight edge between opposite curvature signs. Away from the initial collapsed segments the order is strict.

Outside these vertex sectors, the remaining compact middle portions of distinct edges are separated. They admit thin disjoint strips, with a short overlap into the strictly ordered part of the vertex sectors, in which to perform the usual single-graph replacement. For instance take strips along the arc normals, ending well inside the sectors beyond all first steps. The tangent chains are radial graphs there. Local finiteness allows the strip widths and all remaining approximation tolerances to be chosen separately per edge: each compact edge has finitely many relevant neighbors, and after the initial segments are fixed the positive clearances on the remaining compact portions can all be respected by further subdivision. This construction is also valid at an artificial subdivision vertex of a smooth edge.

To see explicitly how to retag, in every sector give the open band between two consecutive new graphs the old tag between the corresponding original graphs, with empty bands discarded. Use the same rule for the two outer bands and do not change the regions outside the intervening strips. On an individual middle strip keep the two old side tags on the corresponding new sides. These rules agree in the overlaps: there the order is strict, the strips can be chosen disjoint and the only change is crossing the single displaced wall. In a sector any point of a new band not in the closure of its old band has crossed one of that band's two bounding graphs into the swept cap on that very edge. The band gains points only on its inner-tag side. Thus every new open tagged set lies in the corresponding $A_i^+$, and so does its closure. No positive-area band is required where a cusp collapses. The new traces, after identifying identical straight segments and splitting endpoints, are locally finite straight and circular edges. Their complement is open dense, with locally constant tags as just described. Unchanged circular arcs retain their incident side tags on the relative interiors. This proves the geometric and distance requirements of (1) without imposing any valence condition.

## 5. Return to the original pieces

After finitely many layers the tagged closures still cover, with the same one-sided same-hue distance bounds and all circular radii at most 1. By Theorem B and §5 of the [bending contact note](convex-covers-bending-far-contact.md) a boundary of a surviving tag $i$ contains a nondegenerate unit arc, with center $y$ in a different same-hue far tag $j$. Every remaining circular edge comes from the original traces. Restrict to an open subarc away from subdivision vertices. The inner and outer side tags were unchanged there, so that subarc belonged to the original $K_i$. Its center is in $Z$, hence $y\in K_j$ originally as well. Because the original far bound holds, the subarc consists of boundary points of $K_i$, and $y$ is on the boundary of $K_j$. A two-sided regular differentiable curve inside $K_j$ through $y$ would have its tangent perpendicular to every radius from $y$ to this arc by differentiation of the distance minima, an impossibility. This proves the theorem.

The endpoint mechanism matters: at radius exactly 1 the near-pair calculation in §3 loses its strict sign. A unit arc can be simultaneously pinned by a near center on its convex side and by a far center of another hue on that same side. The argument above does not authorize rounding such an arc as if it had larger radius.
