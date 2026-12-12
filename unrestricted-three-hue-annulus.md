# A three-hue annulus law and counts of distinct cycle sites

Use the proper six-hue dense-open setting of [unrestricted unit-circle gaps](unrestricted-unit-cycle-gaps.md), with its terminology for robust graphs and $Z$, the closed set of robust cycle sites. **Local finiteness is not assumed.** Suppose
$$
                    |S(h)|=3,\qquad S(h,1)\cap Z=\varnothing .
$$
Write $T$ for the other three hues. The unit circle has a canonical literal circulation from its tree charts, as in [the path construction](component-lifted-circulation.md).

**Theorem.**

1. This literal circulation is $d$ times the triangle on $T$, with $d\equiv3\bmod6$, in either choice of orientation.
2. There are at least **five distinct sites of $Z$ strictly inside** and at least **five strictly outside** the unit circle. In each group they can be taken on common-contact continua crossing that circle with opposite-side partners. For each $i\in T$, at least three actual $F_i$-components with all cross distances at least one each contain such a crossing with a partner of another hue in $T$.
3. The set $Z$ meets both radial shells
$$
           \left[\frac1{2\sin40^\circ},1\right),\qquad
           \left(1,\frac1{2\sin20^\circ}\right]
$$
about $h$.

Here “partner” in a common contact refers to a different literal label on the continuum and to a second cycle site on the opposite side of the rim; without isolation no individual integer charge is asserted. The proof below also gives a stronger count for triangular charges.

## 1. A fixed coarse graph on a clear annulus

Choose any $3/4<a<1<b<3/2$ for which the closed annulus of radii $a,b$ about $h$ misses $Z$. Such a choice exists by compactness. Fix a small positive $\epsilon$ and use the clusters of [unrestricted gaps, §1](unrestricted-unit-cycle-gaps.md) with the large-member threshold $\delta=(b-a)/2$. Take $\epsilon$ sufficiently small for that conclusion and for all relevant cluster diameters to be at most $1+\eta<\sqrt2\,a$.

Every chart on the annulus can be taken in a tree and of radius less than $\epsilon$. Thus the lifted signed count $B$ on the unit circle is independent of the sufficiently fine subdivisions and of any homotopy of the loop in this annulus. To see this, the path proof in [the disk theorem, §1](component-lifted-circulation.md) works with the cluster lifts: an entire small cell lies in a single cluster of each label in its tree, so each cell still contributes zero after lifting. Intermediate changes of labels cancel using words in the graph at that point. In particular $B$ is the same on all circles strictly within the annulus homotopic to the original circle.

Each nonzero edge of $B$ has a spanning contact as in [unrestricted gaps, §3](unrestricted-unit-cycle-gaps.md). The proof there works unchanged with these radial bounds and the middle circle at one: no chart can give a cycle, so a carrying group with nonzero count on the middle circle reaches both boundaries and has a limiting continuum. Only labels in $T$ can occur by nonstraddling; the continuum belongs to both relevant $P_U$'s, the compact unions of large true components in their clusters.

For each $s\in(a,b)$, move the center arbitrarily little so the radius-$s$ circle still lies within the annulus and separates its two boundaries. The finite family $P_U$ for vertices of $B$ has diameter at most one within each member and the uniform same-hue cross-sign property of unrestricted gaps, §1. The extremal-pair perturbation of [the three-hue degree proof, §1](three-hue-lifted-degree.md) uses only these properties and compactness. We can therefore make the displacement so no two points of the same hue in these sets on the new circle are unit apart. Each spanning contact still meets the new circle.

Use the midpoint of the shortest trace arc of $P_U$ on that circle to represent each vertex of $B$. This choice has strictly positive scalar product with all radial directions of the **entire cluster** on the new rim, since the cluster's trace subtends less than $90^\circ$ by $1+\eta<\sqrt2\,a$, and contains the trace of $P_U$. Other clusters occurring on the walk may use their own full-trace midpoints. The whole-edge argument of unrestricted gaps, §2, gives total angular winding one.

Consequently [the three-hue angular proof, §§2–3](three-hue-lifted-degree.md) applies with $P_U$ in place of components. In brief, the angular intervals $I_U$ of the large-member traces, one per incident cluster, have length strictly below $\alpha(s)=2\arcsin(1/(2s))$. Their unions $L_i$ for individual labels are disjoint from their respective shifts by $\alpha(s)$. They cover the circle by angular winding one. A partition of unity on suitably small enlargements gives a map $f$ to the literal triangle, and on the support graph the literal projection is homotopic to $f$ composed with its angular map. In particular any walk of angular winding $w$ projects to literal winding $dw$, where $d$ is the literal coefficient of $B$. The disjoint-shift inequality gives
$$
                   \operatorname{dist}\left(
                  d\alpha(s)/(2\pi),\mathbb Z\right)\ge1/3 .
$$
The integer $d$ is fixed, since it is the literal projection of the same $B$. Taking $s$ on both sides of one proves $d\equiv3\bmod6$. Varying the clear annulus gives the two radial-shell conclusions exactly as in [the degree proof, §4](three-hue-lifted-degree.md): a clear shell would allow a slightly larger angular variation than $60^\circ/|d|\le20^\circ$.

## 2. At least nine cluster vertices on a winding cycle

Take $1<s<b$ in §1, so $\alpha(s)<60^\circ$. Select a simple cycle of nonzero angular winding $w$ in the support of $B$. It has at least nine vertices, since the literal winding is $dw$ and the literal triangle has three edges. For the rest of this section use only the angular intervals of vertices on this cycle: these still cover the angular circle by its nonzero winding.

Fix $i\in T$. Every open gap in this cycle's union $L_i$ has length at most $2\alpha$, where $\alpha=\alpha(s)$. Indeed if a gap interval had greater length, at each pair of directions $t,t+\alpha$ inside it the two available label sets would be nonempty disjoint subsets of a set of two labels, hence opposite singletons. On the connected interval of such $t$'s the first singleton is constant by closedness of the two remaining label unions, with the second constant and opposite. These intervals overlap for a gap longer than $2\alpha$, a contradiction.

Thus $L_i$ does not fit in two arcs of length $\alpha$: the complementary gaps would have total length at least $2\pi-2\alpha>4\alpha$. It follows that $L_i$ contains three directions pairwise farther apart than $\alpha$. Here is the circular packing detail. If there were no such triple, a maximal family at pairwise distances greater than $\alpha$ would have at most two members. Their **radius**-$\alpha$ arcs would cover $L_i$, leaving a gap of length at least $(2\pi-4\alpha)/2>\alpha$. Cut there and work linearly. From the leftmost point cover length $\alpha$ to the right, and from the rightmost point cover length $\alpha$ to the left. Any point still uncovered, together with both extremes, would give a forbidden triple, since the gap across the cut exceeds $\alpha$. This proves the assertion.

The three directions belong to distinct clusters of hue $i$, pairwise of the far type: near trace arcs have combined length strictly below $\alpha$ by the perturbation. Thus choosing any incident crossing continuum at each of these vertices gives three actual components of this hue, with all cross distances at least one.

## 3. Distinct inside and outside sites

Keep the same $\epsilon$ and $B$. Extend the meshes through the disk of radius three about $h$, now permitting general charts inside and outside the clear annulus, with all chart radii tending to zero. For each edge of the selected winding cycle, some group of carrying triangles has nonzero signed count on the radius-one rim, by the grouping argument in [unrestricted gaps, §3](unrestricted-unit-cycle-gaps.md). The whole group lies in both clusters and meets that rim, so cannot meet the outer radius-three boundary by the diameter bound. On summing separately on the two sides, the group must have a triangle with nonzero edge coefficient on each side. Its chart center lies in $Z$ with that edge on a cycle; the clear annular margin keeps these centers strictly to their respective sides for fine meshes.

Take Hausdorff limits of the groups and limits of the selected centers simultaneously for the finite edge list. This gives nondegenerate contact continua in the corresponding pairs of clusters, meeting $\Gamma=S(h,1)$, and containing a site of the indicated kind on either side by closedness. Each lies in the relevant $P_U$'s as well, since the two sites are radially separated by at least $b-a$. The argument of §2 therefore applies to these very continua.

A single chosen inside site can serve at most two edges of the simple cycle. Indeed it belongs to at most one cluster of each of the three labels of $T$, and a simple cycle of length at least nine has at most two edges on any three vertices. The same applies outside. Thus there are at least $\lceil9/2\rceil=5$ distinct sites on each side. This does not count colors as components or assume distinct sites for successive edges.

## 4. A count when inside charges are triangular

Assume now that $Z$ is locally finite and all nonzero charges strictly inside the unit circle use just three component vertices each. Use the actual lifted circulation $A(h,1)$ of [the disk theorem](component-lifted-circulation.md); the same nine-vertex bound holds by the three-hue degree proof. There must be at least **seven** charged sites inside. If $h$ itself is charged, there must be at least **nine**, including $h$.

Indeed group the nonzero inside triangular circulations by chains of shared unoriented lifted edges. The sum of any group is supported on the support graph of $A(h,1)$, because distinct groups cannot cancel an edge between them. At least one group has nonzero angular sum. Its support contains a winding cycle and therefore at least nine distinct vertices labeled in $T$. A connected group of $n$ triangles uses at most $n+2$ vertices: start with three and append a triangle sharing an edge at each step. This proves the seven bound.

If $h$ is charged and occurs in this group, its additional three vertices have labels outside $T$, so $n+2\ge12$. Otherwise its own group needs at least one more site to cancel an edge incident with a label at $h$, since the total sum is supported on $T$. Together with the seven this gives at least nine.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
