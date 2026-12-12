# Arbitrary convex offers and the necessity of a bending far contact

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

The input from [Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*, §2 Conditions 1–4 and 8 and §3 Theorem 2](https://arxiv.org/html/2502.01958v1) ([journal article](https://doi.org/10.1016/j.disc.2026.115321)) is that a proper locally finite polygonal map of the plane requires at least seven hues. Their polygonal theorem has no valence bound. We reduce a class of covers, not originally maps, to that theorem. In particular we do **not** assume an arbitrary closed convex cover already gives a polygonal map.

## 1. Convex families may overlap

**Theorem A.** Suppose a locally finite family of closed convex sets covers the plane. Give each member one hue. If the union of the **open interiors** of all members of any one hue is unit-distance-free, at least seven hues are required.

No assumptions on common hulls, congruence, orientation, center placement, lower area, equality contacts at the boundary or periodicity are made. The sets can overlap even in positive area. This is an **intrinsic** safety test: it does not outlaw choosing nonconvex safe subsets of unsafe convex offers merely because the untrimmed sets are convex. The separate test in §4 below applies to the actual selected regions.

First remove members of empty interior. The remaining closed members form a locally finite, hence closed, union, still covering: no nonempty open disk can be covered by a locally finite union of points and line segments or lines. In fact each remaining member has diameter at most 1, since a convex interior with a longer pair would contain a unit segment, and its closure is the member itself.

### A local polygonal refinement

At any point $x$, a sufficiently small closed disk $D=\overline B(x,\rho)$ meets only the finitely many members containing $x$. At each $p\in\partial D$, approach $p$ along the circle from the two different sides. On each side some member contains a subsequence and hence $p$, and it contains $x$ as well. From that subsequence choose a nearby point $q\ne p$ with angular separation less than $\pi/3$. The closed triangle $xpq$ is in the chosen member. From $x$ this triangle covers its entire angular interval out to radius at least $\rho\cos(\pi/6)>\rho/2$. The two choices thus cover an angular neighborhood of the direction of $p$ out to radius $\rho/2$. Finitely many such neighborhoods cover the direction circle. So a neighborhood of every point is covered by a **finite family of subordinate closed triangles**.

In each closed unit grid square take finitely many of these neighborhoods covering the square and the corresponding triangles. Cut the square by the finitely many straight lines supporting their sides. The interior of each two-dimensional cell is contained in a triangle interior, since membership in each open triangle is constant there. Label that open cell by a containing member's hue. Across the grid edges take the combined subdivision from both adjacent squares; triangulate further if necessary. This yields a locally finite polygonal mesh, with each open face monochromatic and with no same-hue unit pair among all open faces. At this point some interfaces may be artificial, some vertices may have degree two, and a priori there is no coloring prescribed on the skeleton.

## 2. Converting an open-face mesh to an actual polygonal map

We include details to handle holes, touching islands and the exact unit ties. The argument here applies to **any** locally finite straight triangular mesh with proper open-face colors as above.

For each hue $h$ form $F_h$, the union of the closures of faces of that hue. These are closed, with disjoint interiors. The entire open set $\operatorname{int} F_h$ is unit-distance-free: two alleged interior endpoints could be translated together by an arbitrarily small common vector to avoid the mesh skeleton while staying in that interior, giving two open-face endpoints of hue $h$. Let $U$ run over the components of these open sets. Each $U$ is connected, open and of diameter at most 1, by continuity of distance and the unit prohibition. Its closure $K_U$ is a finite union of closed triangles of the mesh: the open triangles it contains are dense in $U$ and only finitely many meet its bounded neighborhood. Also $\operatorname{int}K_U=U$, since every point of that interior has a small ball in $\operatorname{int}F_h$ meeting $U$.

Let $E_U$ be the unbounded component of $\mathbb R^2\setminus K_U$, and $P_U=\mathbb R^2\setminus E_U$, filling the bounded complementary components. Then
$
       \partial P_U\subset K_U,\qquad
       P_U\subset\operatorname{conv}K_U,\qquad
       \operatorname{diam}(P_U)\le1 .
$
The middle inclusion follows because the exterior of the compact convex hull connects to infinity off $K_U$.

**The outer boundary is a simple polygon.** Its graph consists of finitely many mesh edges with $E_U$ on one side and $U$ on the other, including their endpoints. Indeed each small sector at a mesh vertex is in $U$ or in a complementary component, and consecutive complementary sectors belong to the same component when there is no intervening $U$ sector. If there were more than two outer edge germs at a vertex, one could choose two $U$-sectors separated on both sides by $E_U$-sectors. Join short radial segments in those two $U$-sectors by a simple polygonal path in the connected open set $U$. Truncate the path between a last meeting of the first radial segment and the next meeting of the second, so it forms with the radial subsegments a Jordan loop through the vertex, otherwise in $U$. The two $E_U$-sectors have points on opposite sides of that loop, impossible since $E_U$ is connected and disjoint from the loop. Hence every outer vertex has degree two, giving disjoint simple polygonal cycles. For each cycle, connected unbounded $E_U$ is on the outside and connected $U$ on the inside. Two disjoint cycles cannot both enclose $U$ and both belong to its closure: if nested, the outer one misses the closure of the interior of the inner one. So $P_U$ is a closed Jordan polygon.

**Keep only inclusion-maximal $P_U$.** For different components $U,V$, the connected open set $V$ misses $K_U$, hence lies either in $\operatorname{int}P_U$ or in $E_U$. In the former case $K_V\subset P_U$, hence $E_U\subset E_V$ and $P_V\subset P_U$. If each original component lies in the other's exterior, the two filled interiors are disjoint: otherwise a path in $\operatorname{int}P_U$ from $U$ to their overlap would hit $\partial P_V\subset K_V$, whereas $V\subset E_U$ makes $K_V$ disjoint from $\operatorname{int}P_U$. Thus the filled pieces are nested or interior-disjoint. Equal filled polygons from distinct components cannot occur: both components would occupy the inner side of a generic common outer edge. The family is locally finite because each $P_U$ has diameter at most 1 and contains an original open face. Every member is therefore contained in a maximal member, and the maximal polygons cover the plane with disjoint interiors.

**Filling preserves unit safety among the retained open interiors.** Fix $z\notin P_U$. If $z$ has no unit neighbor in $U$, all distances from $z$ to $U$ are either below 1 or above 1 by connectedness. In the first case $P_U\subset\operatorname{conv}K_U\subset\overline B(z,1)$. In the second case the open disk $B(z,1)$ misses $K_U$, so belongs to $E_U$ because it contains $z$. In both cases $\operatorname{int}P_U$ has no point at distance 1 from $z$. For two retained polygons of one hue, first apply this with $z$ in the second original component, then apply it with the roles reversed and a point of the first filled interior. Each single open polygon is internally safe by its diameter bound.

The retained polygons with their inherited hues have different hues across every shared edge: an interior point of a generic mesh edge on a retained boundary sees the original component on its inner side. Two such sides of the same hue would have been one component of $\operatorname{int}F_h$. Suppress all degree-two subdivision points, treating bends as part of a polygonal arc. Each remaining vertex is incident with at least three boundary arcs. An entire polygonal boundary without junctions, or with just one junction, would have one and the same other polygon on the opposite side along the whole remaining connected arc. By closure the two simple polygonal boundaries would coincide, impossible for distinct bounded Jordan polygons with disjoint interiors.

Finally choose a fixed direction not parallel to any of the countably many polygon sides. At every point $x$, let its hue be the open polygon hue at $x+\epsilon v$ for all sufficiently small $\epsilon>0$ in this direction. This is well defined by local finiteness and the finite local angular fan. A unit pair with equal hues would give an open-interior unit pair by using one sufficiently small $\epsilon$ for both ends. This constructs a proper polygonal map in the sense required by the cited theorem. It proves Theorem A.

## 3. What this excludes

* Theorem A excludes six intrinsically safe families of arbitrary closed convex pieces even if their interiors overlap and no assignment on the original boundaries is known. The same holds for a locally finite family of possibly nonconvex pieces, each itself a finite union of closed convex pieces with the joint same-hue interior safety.
* A measurable six-hue assignment proper for almost every Euclidean pose of a unit edge cannot have each hue class, **up to a null set**, equal to a locally finite union of closed convex pieces. These closed unions cover the plane since their union has full measure. A unit pair inside two same-hue pieces' interiors would survive a whole open set of common rigid motions and yield an actual almost-everywhere violation. This does not infer propriety of arbitrary closed supports from density alone.
* These conclusions are different from the earlier [common-hull Jordan-domain](common-hull-diameter-one-topological.md) and [lattice common-hull](arbitrary-common-hull-lattice-no-six.md) exclusions: no common hull or anchor structure is imposed here, but safety of the convex pieces, or the local condition below, is essential.

## 4. A local far-contact obstruction for nonconvex pieces

Consider a locally finite closed cover by nonempty compact sets $K_i$ of diameter at most 1. Label them by at most six hues. Assume each pair of distinct sets of one hue is either **near** (all cross distances at most 1) or **far** (all cross distances at least 1). If both hold choose either classification. These hypotheses hold in particular for the closures of any locally finite family of monochromatic connected open regions with dense union and no same-hue unit pair among the interiors: continuity on each connected product gives the dichotomy and local finiteness gives the closed cover.

**Theorem B.** There must be a far pair $K_i,K_j$ and $x\in K_i,\ y\in K_j$, $|x-y|=1$, such that the separating normal $n=y-x$ fails to support at least one piece even locally. Interchanging the pieces if needed, there exist $x_k\in K_i$ with $x_k\to x$ and
$
               0<(x_k-x)\cdot n\ \le\ \tfrac12|x_k-x|^2.
               \tag{1}
$
In particular strictly separated diameter-one clusters of each hue are impossible even without any uniform surplus beyond 1.

**Proof.** Otherwise at every unit contact of a far pair there are relative neighborhoods $A\ni x,\ B\ni y$ in the respective pieces such that
$
     n\cdot(a-x)\le0,\qquad n\cdot(b-y)\ge0
      \quad(a\in A,\ b\in B).
$
At any pair $(x,y)$ at distance greater than 1 the projection on the normalized direction from $x$ to $y$ likewise separates sufficiently small neighborhoods by at least 1. These rectangular neighborhoods cover the compact product of the far pair. In the maximum product metric choose a positive Lebesgue number for that cover. For each $i$ choose a mesh size less than $1/4$ and less than every such number for its far partners within distance 2. There are finitely many such partners by local finiteness. Cover $K_i$ by finitely many compact subsets of diameter below this mesh size and replace each subset by its closed convex hull.

For a far pair within distance 2 each product of the two original fragments is in one separating rectangle; the projection separation survives convexification. Far pairs beyond distance 2 are still separated by more than 1, since each new point is within $1/4$ of its original set. Within each piece, and across near pairs, convexification preserves the upper distance bound 1 by convexity of the norm. The new family is still locally finite. Thus all same-hue open interiors are jointly unit-free, since an equality at open endpoints inside a one-sided distance bound is impossible. This contradicts Theorem A. Finally failure of the indicated support supplies the strict lower sign in (1); the upper bound is the expansion of $|x_k-y|^2\ge1$. $\square$

## 5. A forced center incidence for circular caps

Suppose in Theorem B that the boundaries of the pieces consist locally of finitely many straight or circular arcs, with endpoints included. Then at least one circular arc has radius $R\ge1$, with an incidence stronger than just its radius: at some point $x$ of that arc its center is $x+Rn$ and a **different same-hue far piece** contains $x+n$. The point $x$ may be an endpoint. The arc bends toward the forbidden ball of that far point, on the concave side of the first piece.

Indeed the witnesses in (1) may be taken on the boundary. If $x_k$ is interior, follow the segment from $x_k$ to $x_k+2|x_k-x|n$, whose endpoint lies inside $B(y,1)$ for all sufficiently large $k$, by expanding the square. The first exit boundary point still has positive projection and still tends to $x$. A subsequence belongs to one fixed arc through $x$. The inequalities in (1) force the tangent orthogonal to $n$. A straight segment is then impossible. For a circle of radius $R$ with this tangent the projection is exactly $\pm |x_k-x|^2/(2R)$; hence the positive sign, center $x+Rn$, and $R\ge1$.

If every circular primitive has radius at most 1, the forced arc therefore has radius exactly 1 and its center $y=x+n$ belongs to a same-hue far piece. This is not a smooth boundary point of that piece: the arc supplies at least two nonparallel unit vectors $z-y$ with $z\in K_i$. A two-sided regular differentiable curve through $y$ inside $K_j$ would have to be perpendicular to each vector by differentiating the distance minimum, which is impossible. In a piecewise regular Jordan design this requires a singular point or corner of the far piece at the actual center. Thus subunit circular cuts alone, or unit cuts with no such same-hue center incidence, cannot suffice, irrespective of the junction valences. This is a necessary condition, not a construction or an exclusion for arbitrary nonconvex plane colorings.
