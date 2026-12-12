# A quantitative trivalent-junction obstruction for separated tilings

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

In the following **both** metric bounds are non-strict. No congruence, lattice, straightness, smoothness, or arc-splitting assumption is made. The proof counts exact equality cases rather than perturbing a partition into one satisfying strict bounds.

**Theorem.** Consider a locally finite face-to-face tiling of the plane by compact Jordan disks of diameter at most one. By face-to-face here we mean a plane cell decomposition in which distinct disks meet, if at all, in one common vertex or one whole common edge (a Jordan arc with its endpoints). Each tile has a cyclic boundary of finitely many edges with distinct corners; each edge has two different incident tiles; the corners are junctions of valence at least three. At a junction the tiles occur once each in the cyclic order, one per sector. Degree-two subdivisions are not counted. Suppose each tile is assigned one of at most six hues and distinct tiles of the same hue are at distance **at least** one. For any disk of radius $R\ge 1$, let $F_R$ be the number of tiles meeting the closed disk and $V_{3,R}$ the number of trivalent junctions in it. Then
$$
             F_R\ \le\ 24 V_{3,R}+O(R)
$$
with an absolute error constant uniform in the disk's center and the tiling. In particular a tiling with no trivalent junctions, or with zero lower area density of such junctions, requires at least seven hues. In a periodic **geometry**, $F\le 24 V_3$ for the counts per period, with no periodicity requirement on the coloring.

This rules out, for example, arbitrary face-to-face curvilinear grid deformations in this separated class. The hypothesis on different tiles of one hue matters. Avoiding monochromatic unit distances in connected open faces also permits different same-hue faces that are *near* instead of separated. The proof does not automatically cover such pairs.

## Relation to earlier map-coloring results

[Thomassen's nice-coloring theorem](https://doi.org/10.2307/2589618) already gives seven colors in the strict diameter and separation setting. Here both metrics allow equality and the conclusion is a quantitative necessary trivalent-junction density. [Sokolov and Voronov](https://doi.org/10.1016/j.disc.2026.115321) give seven-color lower bounds under different conditions on map vertices and boundary arcs, and for polygonal maps. The result here allows curved Jordan edges, including arcs of unit circles, but assumes single face-to-face intersections and same-hue separation. It is not a generalization of their polygonal theorem.

## 1. Every repeated neighbor hue costs a diameter

Fix a tile $T$, with $k$ corners of valences $t_i$. Its neighbors include $k$ edge neighbors and, at each corner $i$, exactly $t_i-3$ further point neighbors. Each neighbor in this list is a distinct tile by the intersection hypothesis. The incident tiles at any one corner have different hues, so $3\le t_i\le6$.

All the edge neighbors have different hues. Otherwise every pair across two different shared edges has distance exactly one, by separation and the diameter of $T$. But no two distinct points have more than two common points at distance one, so one of the edges would be finite. None of the neighbors has the hue of $T$. Thus $k\le5$.

Call an edge **active for $T$** if its edge neighbor has the hue of a point neighbor at some corner $p$ of $T$. Then the **entire edge** is on the unit circle about $p$, by the same two metric bounds. The corner $p$ is unique, not an endpoint of the edge, and at that corner the matching point neighbor is unique. An edge cannot be active for both incident tiles: an arc determines its center uniquely, so both tiles would contain the center and hence lie in its closed unit disk. At an interior edge point their union contains a neighborhood, impossible.

Writing $a$ for the number of active edges of $T$ and $r=\sum_i(t_i-3)$, we have exactly $r-a$ remaining point neighbors with hues not used on edge neighbors. There are at most $5-k$ such hues. For each, the supporting corners are pairwise at distance one and hence number at most three. In particular
$$
                     a\ \ge\ r-3(5-k).
$$
For a quadrangle with all $t_i\ge4$, this improves to $a\ge r-2$. Indeed the only unused neighbor hue, if it occurs at three corners, gives a unit equilateral triangle. The fourth corner must sponsor an active edge, since it too has a point neighbor and cannot carry the same unused hue there. The two endpoints of this edge would be triangle vertices at distance one from the fourth corner. The only other equilateral apex across this pair is at distance $\sqrt3$ from the remaining triangle vertex, impossible.

## 2. Edge charges

Assign each edge the following weight from the valences at its two endpoints, independent of the tile under consideration:
$$
w(e)=
\begin{cases}
0&\text{if either valence is 3},\\
9/2&\text{if both are 4 and the endpoints are at distance 1},\\
4&\text{if both are 4 and the endpoints are at distance below 1},\\
5/2&\text{if the valences are 4 and 5},\\
1&\text{otherwise}.
\end{cases}
$$
Let $C(T)$ be the sum of the weights of the edges active for $T$, **minus** the weights of all its other edges. By §1 a shared edge contributes at most zero to the sum across its two incident tiles.

Define
$$
 D(T)=30\left(\sum_i(1-2/t_i)-2\right),
 \qquad z(T)=\#\{i:t_i=3\}.
$$
We prove the local inequality
$$
                  C(T)-D(T)\ \ge\ 1-8z(T).                 \tag{1}
$$
For checking the arithmetic, the contributions $30(1-2/t)$ for $t=3,4,5,6$ are $10,15,18,20$, respectively.

## 3. Tiles without a trivalent corner

**Digons and triangles.** A digon, if allowed, has $D\le-20$, and $C\ge-9$. For triangles with valences $444,445,455,555$ the values of $D$ are $-15,-12,-9,-6$; the sums of unsigned weights are at most $13.5,9.5,6,3$, respectively. A six-valent corner of a triangle must sponsor its opposite edge: there are three point neighbors at that corner, with distinct hues, and only two unused hues. If the triangle has exactly one such corner, the two edges at it have weight one and its opposite is active, so $C\ge-1$, while $D\le-4$. For two or three such corners all three weights are one and at least two edges are active, giving $C\ge1$ and $D\le0$.

**Pentagons.** Every point neighbor must match an edge hue, and $5\le r=a\le5$. All corners have valence four, so $C\ge20$ and $D=15$.

**Quadrangles.** Now $4\le r\le6$ by $a\ge r-2$. If $r=6$, all edges are active, and the valences are either $6444$ or $5544$ up to permutation. In the first case $C\ge10$ and $D=5$; in the second $C\ge10$ and $D=6$, whether or not the two fives are adjacent. For $r=5$ the valences are $5444$, so $D=3$, and at most one edge is inactive. The two edges at the five weigh $5/2$ each, the others between $4$ and $9/2$; thus $C\ge 5+4-9/2>4$.

If $r=4$, all valences are four and $D=0$. Three or more active edges give $C\ge12-9/2$. The delicate case is **exactly two** active edges. They have distinct sponsoring corners $p,q$, as each corner has just one point neighbor. The other two corners $u,v$ carry the single unused hue on their point neighbors, so $|u-v|=1$.

There is no four-cycle of unit distances among four distinct points of a diameter-one set. Indeed its opposite vertices would be two different common unit neighbors of a pair at distance $d\le1$, hence at mutual distance $\sqrt{4-d^2}>1$. The two active edges each have both endpoints at unit distance from their sponsor. If one sponsor did not use the other as an endpoint, it would use $u,v$; the other would have to use either $u,v$, giving a four-cycle, or that first sponsor and one of $u,v$, also giving a four-cycle using $uv$. Therefore each sponsor uses the other, and their second endpoints must be the same, say $u$, since otherwise $uv$ again closes a four-cycle. The active edges are $qu,pu$, both with endpoints at unit distance. The two remaining edges $pv,qv$ have endpoints strictly closer than one, again by the four-cycle prohibition. Hence $C=2(9/2)-2(4)=1$, as required.

## 4. Tiles with trivalent corners

Only edges with **both** endpoints nontrivalent can affect $C$. Digons and triangles with $z\ge1$ have $D\le-10$ and $C\ge-9/2$.

For quadrangles with $z\ge2$, we have $D\le0$ and $C\ge-9/2$. For $z=1$ let the other valences be $b,c,d$. Since $r\le 4+3=7$, these sum to at most 16. For sums at most 14, the only triples in sorted order are $444,445,446,455$. The respective values of $D$ are $-5,-2,0,1$ and the two potentially nonzero edge weights sum to at most $9,7,5.5,5$, giving $C-D\ge-6$. For sum 15, $D\le4$ and at least three edges are active, so $C\ge-9/2$; more precisely the triples are $456,555$, and a single inactive edge weighs at most $5/2$. Hence $C-D\ge-6.5$. For sum 16 all four edges are active, and $D\le6$ by $466,556$.

For pentagons $a=r\le5$. If $z=1$, the four remaining valences are either all four, or three fours and a five. In the first case $D=10$, and among three nonzero weights at least two are positive in $C$, so $C\ge8-9/2$. In the second case $D=13$, and all edges are active with the three nonzero weights each at least $5/2$. If $z=2$, then $D\le11$, since the other three valences are at least four and sum to at most 14. When they are all four, $D=5$ and $C\ge-9$; when they sum to 13, $D=8$ and at most one edge is inactive; when they sum to 14 all edges are active. Finally for $z\ge3$, $D\le10$ and at most one edge has nonzero weight. This proves (1) in every case.

## 5. Summing without periodicity

Take all $F_R$ tiles meeting the given disk and the finite cell complex formed by them and their boundaries. This complex is connected, since each tile meets the disk and their union contains the disk. Its Euler characteristic $\chi=V-E+F_R$ is at most one, by the planar Euler formula. Write $E_b$ for edges with just one selected tile and $n_v$ for the number of selected tiles containing each vertex $v$ of the complex. Summing gives
$$
 \frac1{30}\sum_T D(T)
 =2E-E_b-2\sum_v n_v/t_v-2F_R
 \ \ge\ -2\chi-E_b\ \ge\ -2-E_b .
$$
Also $\sum_T C(T)\le (9/2)E_b$, since each internal edge contributes at most zero. Each selected trivalent corner lies within the concentric disk of radius $R+1$ and is counted at most three times. Hence
$$
                  F_R\le 24V_{3,R+1}+60+(30+9/2)E_b .
$$

For completeness the boundary error is uniform even with no lower area bound on tiles. Each boundary edge lies on a selected tile meeting the radius-$R$ circle: the tile touches the disk but the unselected neighbor misses it. Likewise every vertex counted in $V_{3,R+1}-V_{3,R}$ lies in the width-one outer annulus. In the closed annulus $R\le |x|\le R+1$ about the chosen center, choose one point per tile meeting the annulus. Within each hue these points have mutual distances at least one. Their open half-unit disks are disjoint within the hue and fit in a width-two annulus, giving $O(R)$ points over all hues. Each tile has at most five edges and corners. Thus both $E_b$ and $V_{3,R+1}-V_{3,R}$ are $O(R)$, proving the assertion.

Since each tile fits in a unit square parallel to the coordinate axes, $F_R\ge\pi R^2$. In periodic geometry the area densities are the fundamental-region counts divided by its area, as is seen by marking one point on each tile equivariantly; counting marked points instead of intersecting tiles costs only a boundary annulus. This proves the periodic assertion as well.

The conclusion is a restriction on separated tiles with single face-to-face intersections. It does not assert a seven-color lower bound for all separated covers, for colorings allowing nearby same-hue tiles, or for the unrestricted plane.
