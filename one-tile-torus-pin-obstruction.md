# A one-tile lattice obstruction at every diameter

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

This rules out attempts to repeat a single curved tile by lattice translations, including tiles of diameter below one and **without** a hypothesis that distinct copies of one hue be separated. The argument uses the high-pin prerequisite of the seam method and a topological obstruction on the translation quotient. It does not use any lower bound on seam aperture.

## 1. Statement and scope

Take a locally finite plane subdivision invariant, as an **uncolored** subdivision, under a rank-two translation lattice $L$. The connected open faces form one orbit under $L$. On the torus the skeleton is a finite embedded graph with no isolated vertices or degree-one ends; degree-two bends and subdivisions are allowed. Smooth one-sided regular edge germs up to their endpoints suffice. Open faces are monochromatic and their union has no same-hue unit pair. The hues themselves need not descend to the one-face torus.

**Geometric obstruction.** Such a subdivision cannot have a unit interface arc with different inner and outer hues $B,A$, center $p$ incident to at least four hues, and both of the following properties:

* $B$ is incident at $p$.
* There is an incident open face of hue $A$ at $p$ whose closure is at distance at least one from every point of the closed outer face of the indicated arc.

In particular a doubly pinned four-hue center is impossible.

It follows that at least seven hues are required in each of the following cases:

1. **Arbitrary cell labels, polyarc geometry.** Edges consist of locally finitely many straight or circular primitives, with arbitrary radii. The finite translation quotient bounds the radii of the circular primitives, so the [four-hue double-pin theorem](polyarc-four-hue-center.md) applies. No periodicity of the coloring is required.
2. **Periodic cell labels, broader regular geometry.** Use the curvature-splitting class of the [periodic normal form](periodic-double-pin-normal-form.md), with some common rank-two periods of the subdivision and its coloring. Those periods need not equal the one-face lattice $L$. The normal form and its all-straight exclusion force the forbidden pin in the **original** map. We do not assume that the modified map still has one tile orbit.
3. **Arbitrary cell labels, broader regular geometry, with the local literature input.** If using the local polygonal assertion specified in [the synchronized tangent theorem](synchronized-tangent-noncircles.md), the same original pin follows in this case as well. This last extension alone needs that localization.

These hypotheses include lattice translates of a single bounded open Jordan tile forming a locally finite face subdivision with the indicated boundary pieces. In that example retain all interfaces of **distinct tiles**, even if the two tile labels coincide. The quotient has one connected open face because the tiles form one orbit. No convexity or lower diameter hypothesis is needed. For completely unstructured compact tiles with separated same-hue copies see instead [the lattice contact argument](lattice-tile-separation.md).

## 2. A high point forces an alternating bouquet

Suppose there is a pin as in §1. Every open face has diameter at most one: distances on the connected product of the face with itself include zero and cannot include one. The bound extends to the closure.

Write $G$ for the torus graph and $V,E$ for its vertex and edge counts, inserting a degree-two vertex on any circular component if necessary. The complement of $G$ is connected, since all the open faces in the plane are translates. A small closed regular neighborhood of $G$ has Euler characteristic $V-E$; the complementary compact surface $F$ is connected and orientable with nonempty boundary. This standard thickening just removes boundary collars from the open complement: one uses vertex disks and narrow edge bands in their given cyclic order. Its complementary components correspond to the complementary regions of the graph. Euler additivity along the boundary circles gives
$
               E-V=\chi(F)\le 1.
$
We do not need to assume that the initial embedding is cellular.

The image of $p$ has degree at least four, since its incident sectors carry at least four different hues. Local sectors and degrees are preserved by the covering projection, even if labels are not. As no vertex has degree below two,
$
                2(E-V)=\sum_v(\deg v-2)\ge 2 .
$
Equality is forced. Thus $F$ is a disk, the image of $p$ is the only vertex of degree other than two, and it has degree four. The graph is connected: each component of its thickening has nonempty boundary, while $F$ has just one boundary circle. Suppressing all degree-two subdivisions now gives one vertex and two loops.

The two ends of each loop **alternate** with the two ends of the other around the vertex. Indeed if the two ends of a loop were consecutive, one boundary walk of the orientable thickening would run just along one side of that loop and return immediately to its initial end. It could not be the unique walk traversing both sides of both loops. Equivalently, the product of the cyclic order with the involution pairing loop ends would have a fixed point rather than a single four-cycle.

In the plane, all genuine junctions are therefore translates of $p$. For any edge between consecutive junctions, translating its two endpoint germs to $p$ gives the two ends of the same loop. There is **exactly one** other departing germ on each side in cyclic order.

## 3. A pinned arc cannot stop at a bend

Let $e$ be the open edge, after suppression of degree-two points, containing a relative-interior part of the pinned unit arc. Its two adjacent open faces remain the same along the edge, possibly through many bends. In a small plane neighborhood of any point of $e$, off the edge only those two faces occur.

No open point of hue $A$ or $B$ can be unit from $p$, since both hues are incident there. Indeed translate such a pair by a sufficiently small common vector taking $p$ into an open face of the specified hue while keeping the other endpoint in its open face. Thus at every intersection of $e$ with the unit circle about $p$, a short piece of the circle must run on $e$; it cannot run into either face. An embedded open edge locally containing that two-sided circular interval coincides with it on a neighborhood in the edge. Consequently the intersection is both open and closed in $e$, and is nonempty.

The entire edge is therefore an arc about $p$, including its endpoints by closure. Since it is in the closure of a single face of diameter at most one, its angular length is at most $60^\circ$ and its endpoints are distinct. Write $p=0$, rotate coordinates, and parametrize it by
$
                   u_\theta=(\cos\theta,\sin\theta),
                   \qquad -\alpha\le\theta\le\alpha ,
                   \qquad 0<\alpha\le\pi/6 .
$
In particular, after translating the endpoint germs to the center, their **departing** tangent bearings are
$
                    \pi/2-\alpha,\qquad 3\pi/2+\alpha .
$
The first is the tangent of increasing angle at $-\alpha$, and the second the tangent of decreasing angle at $\alpha$. It is crucial here that the tile symmetries used are translations, with no rotations of the endpoint germs.

## 4. The two angular gaps force a third germ on one side

On a sufficiently small circle of radius $r$ about $p$, each incident germ meets the circle once, in its given cyclic order, with bearing approaching the departing tangent. This follows in a one-sided regular parametrization from strict radial increase close to the endpoint. No nonincident edges meet the small circle.

The two translated endpoint germs delimit, in counterclockwise order from the first bearing above to the second, a long angular interval containing both perpendicular bearings $\pi/2,3\pi/2$. In small fixed angular neighborhoods of those perpendicular bearings, **neither $A$ nor $B$** can occur in open faces for all sufficiently small $r>0$. Indeed the two numbers
$
                      |r u_\theta-u_{\pm\alpha}|^2
                        =1+r^2-2r\cos(\theta\mp\alpha)
$
are strictly on opposite sides of one there. The whole arc belongs to the closed support of each hue. A unit contact between an open point of one hue and its closed support is impossible by the same translation argument as before, so the strict bracket on the connected arc excludes both hues.

In contrast, the specified far face of hue $A$ incident at $p$ has open points on every sufficiently small circle by connectedness. Every such point lies strictly in the left semicircle: in the closed right semicircle some $|s|\le\alpha$ has $u_\theta\cdot u_s\ge\sin\alpha$, incompatible with $|r u_\theta-u_s|\ge1$ when $r<2\sin\alpha$. The far condition here extends to the entire arc because the outer face did not change along $e$.

Thus **within that same long interval**, in order, there is an open point of neither hue near the first perpendicular bearing, an open point of $A$, and another open point of neither hue near the second perpendicular bearing. The two gap points can be chosen on the right-semicircle sides of the perpendiculars, inside the long interval and off the finite set of trace intersections. This requires at least two intervening boundary germs strictly between the translated endpoint germs on that side. Section 2 permits just one. This contradiction proves the geometric obstruction.

The argument concerns one orbit of cells under a lattice of translations. It does not exclude multiple cell shapes per fundamental region, a single shape placed using rotations or reflections, or unrestricted planar six-colorings.
