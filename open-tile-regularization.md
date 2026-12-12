# Regularizing a separated cover by connected open pieces

**Theorem.** Suppose a plane cover consists of compact tiles $K_i=\overline{U_i}$, where the $U_i$ are nonempty connected pairwise disjoint open sets. Tile diameters are at most one, and different tiles of a common hue are at distance at least one. There are only finitely many hues. Then there is a cover by **Jordan disks with disjoint interiors**, with the same two weak metric inequalities and using only the original hues.

In particular a cover of this kind requires **at least seven hues**, by [the separated Jordan-disk theorem](disconnected-contacts.md). No connected-complement, boundary accessibility, local finiteness of interfaces, or valence assumption on the original tiles is needed. This does not address arbitrary point colorings: in particular open pieces of one hue at distances below one are an important case not covered by the hypotheses.

The only geometric input to the regularization is the [exterior-unit-disk hull and its strict projection lemma](unit-disk-hull.md). Individual hulls are Jordan disks, but two different hues' hulls may overlap. We handle this by expanding one tile at a time, returning all required connections of the other open sets in thin **bands inside** the expansion. There can be infinitely nested bands: no innermost one is assumed to exist.

For comparison, [Sokolov and Voronov, *On the chromatic number of the plane for map-type colorings*](https://doi.org/10.1016/j.disc.2026.115321), prove seven-color lower bounds for map and polygonal models with different hypotheses. The statement here uses the two weak metric inequalities for a separated cover and does not require a locally finite embedded interface graph.

## 1. Setup

Write $H(X)$ for the complement of the union of the open unit disks missing $X$. By the hull lemma it is a Jordan disk for each of our tiles, lies in its ordinary convex hull, and these envelopes preserve same-hue separation simultaneously. It is monotone and idempotent: the open unit disks missing a set are exactly those missing its hull. The original hulls are locally finite by packing one mark per tile separately by hue, since their diameters are at most one. Hence we have countably many labels. An **open representative** always means the particular connected open set $U_i$ whose closure is the current tile. It need not be the entire interior.

For a bounded connected open set $U$, use **property S** in the following precise form: for every $\epsilon>0$, $U$ can be covered by finitely many connected subsets of $U$ of diameter less than $\epsilon$. We can require these sets to be open: first take a smaller diameter bound, then enlarge each piece by small open balls centered at its points, within $U$. A Jordan-disk interior has property S by uniform continuity of a disk parametrization, using a finite cover of the open round disk by small convex pieces.

We prove the following operation is possible. For one label with tile $X$, writing $A=H(X)$, change the cover only in $A$. The newly chosen tile of this label will be a Jordan disk with open representative its interior. Some other labels may be discarded. Each retained label stays within its **own** current metric envelope, and any open representative previously having property S retains that property. All distinctions between labels, even of a common hue, are kept unless an entire label is discarded.

## 2. The ports and their order

For a label other than the one selected write $Y=\overline U$ for its current tile. Discard this label if $U\setminus A$ is empty. For all remaining labels keep $U\setminus A$. We must reconnect its pieces.

Fix a collar parametrization
$$
 \Phi:\mathbb S^1\times[0,1]\longrightarrow A
$$
which is a homeomorphism onto a closed annular collar inside $A$, with $\gamma(s)=\Phi(s,0)$ parametrizing $\partial A$. Use a disk parametrization, for example. Consider all components $C$ of $U\cap\operatorname{int}A$ for the remaining labels. A **port** of $C$ is a parameter $s$ with $\gamma(s)\in U$ and the adjacent interior portion of $A$ locally in $C$. The local chart of a Jordan boundary makes this well-defined: every point of $U\cap\partial A$ belongs to one such relatively open set of ports $P_C$. Different $C$'s have disjoint port sets. Only components with ports are needed. There are at most countably many, since the components are open and disjoint.

Any two different ports of $C$ can be joined in $U$ by an arc otherwise in $C$, by the boundary charts and connectedness. By strict projection they are in one added arc of $\partial A\setminus X$, and the entire interval between them on this arc is in $\operatorname{int} H(Y)$. Thus all of $P_C$ is in a single such gap. In the linear order on its parameter interval put
$$
                       I_C=(\inf P_C,\sup P_C).
$$
It is open, nonempty, contains $P_C$, and
$$
               \gamma(I_C)\subset\operatorname{int}H(Y)\setminus X.      \tag{1}
$$
Every point of the interval is between two ports. Gaps are proper arcs of angular width at most $60^\circ$ on unit circles.

The intervals form a **laminar family**: two of them are disjoint or one is properly contained in the other. Indeed partial overlap without containment gives alternating ports of the two components, hence crossing arcs in $A$, impossible. Equality is also impossible: both sets of ports would approach both ends of the same interval, so alternating ports could again be chosen. For $I_D\subsetneq I_C$, there is no port of $C$ in $I_D$: use two ports of $D$ bracketing it and a port of $C$ outside $I_D$ for the same contradiction. These assertions include components of the same label. In particular a neighborhood of any port of $C$ misses **every** proper descendant interval, since $P_C$ is open.

## 3. A summable stack

For each relevant label $Y$ choose a continuous function $r_Y(s)$ between zero and one, positive whenever (1) holds at $s$ for this label, such that
$$
             0\le t<r_Y(s)\quad\Longrightarrow\quad
             \Phi(s,t)\in\operatorname{int}H(Y)\setminus X.
$$
Use the distance in the product collar from $(s,0)$ to the closed preimage of the complement of that open region, capped at one. There are only finitely many relevant labels by local finiteness, even if the number of ports is infinite.

Number the components with ports by distinct positive integers $n_C$. Write $Y_C$ for the corresponding label. Set
$$
 w_C(s)=2^{-n_C-2}\min\left(1,\operatorname{dist}(s,\mathbb S^1\setminus I_C),
        \ \min_{D:\ I_D\supseteq I_C}r_{Y_D}(s)\right).
$$
The inner minimum uses only finitely many different functions, includes $C$, and is positive on $I_C$. Thus $w_C$ is continuous, positive precisely there. Put
$$
 d_C(s)=\sum_{D:\ I_D\subsetneq I_C}w_D(s),
 \qquad g(s)=\sum_D w_D(s).
$$
All subseries converge uniformly, and the collection of their sums is equicontinuous, by cutting off a uniformly small tail. We have $g\le1/4$. On $I_C$,
$$
             0\le d_C(s)<d_C(s)+w_C(s)<r_{Y_C}(s),                     \tag{2}
$$
because every term of this subseries includes the ancestor's clearance in its minimum. And $d_C=0$ on $P_C$.

Give $C$ the open band
$$
         L_C=\{\Phi(s,t):s\in I_C,\ d_C(s)<t<d_C(s)+w_C(s)\}.
$$
Bands are connected and pairwise disjoint by nesting. The new representative of a remaining label $Y=\overline U$ is
$$
           U'=(U\setminus A)\ \cup
                  \bigcup_{C:\ Y_C=Y}\big(L_C\cup\gamma(P_C)\big).      \tag{3}
$$
This union is open: at a port the exterior already belongs locally to $U$, and the band comes down to the port throughout a neighborhood of its parameter. It is in $\operatorname{int}H(Y)$ by (2) and the original interior inclusion. Different labels' representatives remain disjoint.

The selected tile becomes the inner disk $A'$ obtained from $A$ by removing the part $0\le t<g(s)$ of the collar. Its boundary is the continuous graph $t=g(s)$; rescale the collar linearly to see that this is a Jordan disk. Use its open interior as representative. This selected tile contains $X$, since where $g(s)>0$ the removed segment misses $X$: all summands are bounded by their geometric weights times the distance to the closed preimage of $X$ from $(s,0)$, capped at one.

Take closures of (3). They and $A'$ cover $A$: for any fixed $s$ the disjoint open band intervals in $[0,g(s)]$ have total length $g(s)$, so are dense there if $g(s)>0$. Only finitely many labels are involved, hence taking their closures suffices. Outside $A$ the original cover remains. All labels are in their current hulls, so both metric inequalities persist.

**Connectivity.** Join any two points of $U\setminus A$ by a polygonal path in $U$. It hits $\partial A$ only finitely many times. Indeed its compact intersection with the boundary misses $X$, hence is covered by finitely many of the relatively open added unit arcs; each straight segment has only finitely many intersections with their circles. Each interior excursion can be replaced by a path via its two ports and $L_C$; isolated tangencies are ports too. The port and its band connect to the exterior locally, so all of (3) is connected. This also explains why bands can be assigned separately to different components of the same label.

## 4. Property S survives the operation

Fix a surviving $U$ with property S. We show the same of (3).

**Small connections outside the disk.** For every $\eta>0$ there is $\delta>0$ such that any polygonal path in $U$ of diameter less than $\delta$ with ends outside $A$ can be rerouted as above inside an $\eta$-neighborhood of its image. Indeed for a pair of excursion ports on a short path, the subarc between them in their gap has diameter equal to their distance, since it is on a unit arc of width at most $60^\circ$. By uniform continuity of $\gamma^{-1}$ its parameter interval has small diameter as well. The equicontinuous $d_C$ vanish at the ports, so are uniformly small throughout that interval. Travel along it at depth $d_C(s)+\lambda w_C(s)$ for a sufficiently small positive $\lambda<1$, with short depth connectors at the two ends. Uniform continuity of $\Phi$ gives the assertion, independent of the number of excursions.

Consequently $U\setminus A$ can be covered by finitely many connected subsets of $U'$ of arbitrarily small diameter. Cover $U$ by sufficiently small connected open pieces in $U$, take for each one a base point of its exterior part if nonempty, and use the union of the small rerouted connections from that base point to the other exterior points of the piece.

**Large bands are finite in number for this label.** In fact the components $C$ of $U\cap\operatorname{int}A$ are a null family, meaning only finitely many have diameter above each positive threshold. Otherwise a sequence of closures of distinct such components would have a nondegenerate compact connected Hausdorff limit $F$. No point of $F$ is in $U$: near a point of $U\cap A$ there is a neighborhood in $U$ whose intersection with $\operatorname{int}A$ is connected, by a Jordan chart. Nor is a point of $F$ in $\operatorname{int}A$: sufficiently small connected sets covering $U$ by property S, whenever they meet a small ball there, stay inside $\operatorname{int}A$. Only finitely many such components can approach that ball.

Thus $F\subset\partial U\cap\partial A$. A nondegenerate continuum in a Jordan curve contains a relatively open subarc. Near an interior point of this subarc, in a small ball, all of $\partial A$ belongs to $\partial U$. Once again take a finite connected cover of $U$ so small that each piece meeting a concentric smaller ball stays in the first ball. Such a piece cannot cross $\partial A$ there. Hence the pieces meeting the smaller ball inside $\operatorname{int}A$ lie in just finitely many of the components, a contradiction.

It follows that the bands with their ports are also a null family for this label. The closures of the port intervals on the circle parametrized by $\gamma$ have Euclidean image diameter at most $\operatorname{diam} C$, since the extreme ports are limits of points of $C$ and the interval follows a short unit arc. Apply uniform continuity of $\gamma^{-1}$. The subseries $d_C+w_C$ are equicontinuous and vanish at the interval endpoints. Thus the full thickness and depth tend uniformly to zero on these small intervals, and uniform continuity of $\Phi$ proves the assertion.

**Finishing the cover.** In a finite connected cover of the exterior part as above, take the diameter bound much smaller than the desired one. Each sufficiently small band together with all its ports can be attached to one of those pieces via a small ball in $U'$ at one port, meeting an exterior point of that piece. The band with ports is connected, since the ports lie in its closure. Attaching any number of such small additions to a given piece keeps its diameter small: each addition stays within its own diameter plus the ball diameter of that piece. For example, use bounds $\epsilon/10$ for the pieces, small bands and ball diameters. Each of the finitely many remaining bands with its ports admits a finite connected cover of arbitrarily small diameter. Use
$$
             (s,\lambda)\longmapsto
                  \Phi(s,d_C(s)+\lambda w_C(s))
$$
on $I_C\times(0,1)$ with $P_C\times\{0\}$ added. This map extends continuously to the compact closed rectangle. Small rectangles of a finite grid, meeting the interior and including the possible bottom points, restrict to connected sets in this parameter domain. This proves property S.

## 5. Iteration, access and filling

Enumerate the original labels and apply the operation once to each, skipping discarded ones. Every tile stays within its original hull by monotonicity and idempotence. Every operation is confined to its own original hull, so only finitely many operations affect any bounded region, or any one label. Passing to the local eventual values gives another cover by closures of connected open representatives with the required metric bounds. Every surviving representative has property S: it acquired this property at its own step and kept it thereafter.

**Access.** Every point $p$ of the closure of such a representative is reachable by a continuous path in the representative except possibly at its last point $p$. For a boundary point choose a sequence approaching it. By the finite small connected open covers, pass to a diagonal subsequence so that from the $n$-th term on the points are in a single open connected piece of diameter below $2^{-n}$. Join consecutive terms there by polygonal paths, appending the limit point at the end. In particular all these paths to finitely many distinct boundary points can avoid the other targets by a fixed positive clearance whenever those targets are outside the open representative.

No three fixed distinct surviving labels have three common points. Indeed three accessible points shared by three disjoint connected open sets give a planar $K_{3,3}$ minor. More explicitly, connect from an interior mark of each set to each target by these paths, and take three disjoint small round disks about the targets, so small that the paths to any one target avoid the other two disks and all marks are outside. Stop each path at the first hit of its own circle. Outside the disks we have three disjoint connected compact networks, one per label, and in the disks radial spokes to the three targets, with distinct ports. For finite drawings one can use polygonal paths to interior points in the small disks along the given approaches, then truncate at first hits. Contract each exterior network to obtain $K_{3,3}$, impossible. This argument also works for any three disjoint connected open sets with access to three common boundary points. In our locally finite cover the triple points are therefore locally finite.

**Filling.** For each current tile $K$ add its bounded complementary components, obtaining $F(K)$, and retain maximal fills. The fill lies in the convex hull of $K$ and its outer boundary is contained in $K$. The fills are locally finite, so every fill lies in a maximal one. We detail the topology because no Jordan property has yet been assumed of the final representatives.

For a bounded hole $D$ of $K$, every point of $\partial D\cap\partial F(K)$ belongs to at least three labels: approach from $D$ and from the unbounded complementary component and use local finiteness and density of the open representatives. The two other labels are different since each open representative misses $K$ and is connected. Thus this intersection is finite. In particular some point of $\partial D$ lies in $\operatorname{int}F(K)$, since a nonempty bounded open set has infinitely many boundary points. A ball there inside the fill joins $D$ to the original open representative of $K$. It follows that $\operatorname{int}F(K)$ is connected: all holes join that one component, and all other interior points are limits of the original representative. Its closure is the fill.

If the open representative of another label lies in a hole, that label's whole fill is inside this fill, since the unbounded complementary region is still connected, unbounded and disjoint from the other label. If two labels are mutually exterior, each original closed tile misses the interior of the other's fill. Their filled interiors cannot intersect: such an intersection would give a common bounded hole, since each of the two holes through the point would be a connected subset of the other label's complement and hence contained in the other hole. At every boundary point of a common hole there would be a triple point, by approach from inside the hole, impossible. Thus the maximal fills have pairwise disjoint interiors. For two different maximal fills of a common hue the lower distance bound persists: contact would have to be on both outer boundaries and hence in both original sets, which is impossible, and the minimum positive distance is likewise attained on the two boundaries.

Every point on a final outer boundary is accessible from the filled interior via the original representative, and also from the exterior via a neighboring filled tile: approach from the outside, choose a fixed other label by local finiteness, and use its original representative. That point is on the other tile's outer boundary since the closed tiles are closures of disjoint open interiors. The next section proves the resulting Jordan-disk conclusion directly.

## 6. The common boundary is a Jordan curve

Here is a proof of the two-sided accessibility criterion used in this setting. Work on the sphere. The open interior $U$ of a maximal fill and its open exterior $V$ are connected, disjoint, and have the same boundary $C$; their union is the complement of $C$. Every point of $C$ is accessible from each side by §5. An access path can be made simple by taking an arc in its image between its ends (equivalently use the elementary fact that a path in a Hausdorff space contains an arc between its distinct ends).

For any finite list of distinct boundary points, in $U$ draw a fan of arcs from a common center, mutually disjoint except at the center, to the listed points, with arc interiors in $U$. To see this, first take disjoint terminal subarcs of access arcs near the different points. Connect their interior ends by a compact polygonal tree in $U$, in a plane chart. A thin regular neighborhood of that finite tree is a closed Jordan disk in $U$. Stop each access tail at its first hit of that disk when traveling in from its boundary point, and use radial arcs in the disk to the center. The same works in $V$.

Concatenating the two fans at their matched boundary points gives disjoint arcs between two centers, except for the centers themselves. Their cyclic orders at the centers are inverse by planar noncrossing. Thus the cyclic order at the $U$-center, with a fixed orientation of the sphere, is independent of the choice of the $U$-fan: hold any $V$-fan fixed. These orders restrict consistently to smaller lists, defining a cyclic order on $C$.

For two different points $a,b\in C$, take a simple arc between them through each side. These two arcs give a Jordan loop $J$ meeting $C$ only at $a,b$. Each open side of $J$ contains points of $C$: near the internal portions of the two arcs it contains points of both $U$ and $V$. Two boundary points $x,y$ on opposite open sides alternate with $a,b$ in the cyclic order just defined. Indeed use the $U$-arc from $a$ to $b$, with an internal point as fan center, and attach one arm on either side of this arc to $x,y$ respectively. To justify the attachments, approach $x$ in $U$ on its side, and continue inside $U$ to a first hit of the $U$-arc. Up to that hit the path stays on the chosen side since it cannot hit the $V$-arc. Follow the same side of a narrow collar of the compact interior subarc to the center, touching the arc only at the center; take a simple subarc of the path. Do the same on the other side for $y$. The two added arms thus arrive in opposite sectors at the center. This gives the asserted alternation.

Both open sides are nonempty on $C$, so their intersections with $C$ are exactly the two open intervals cut out by $a,b$ in the cyclic order. In particular every such order interval is open in $C$ and nonempty. A compact metric space with this property is a circle: choose a countable dense subset, which is order-dense, and identify it in cyclic order with the rational points of $\mathbb R/\mathbb Z$ by the usual back-and-forth enumeration (fix one base point and insert successively in the prescribed intervals). Extend to the whole space by cuts in that dense order. The extension is injective by order-density, and continuous since preimages of the open intervals with rational ends are open. Its compact image contains a dense set and hence is the full circle. This proves that $C$ is a Jordan curve. Its closed bounded complementary disk is exactly the fill, completing the regularization.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
