# Every five-way star needs a quadrangle nearby

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Consider the separated tilings of [separated trivalent density](separated-trivalent-density.md). The plane is tiled locally finitely by compact Jordan disks with simple finite boundary cycles, with intersections of distinct tiles empty, a single vertex, or one full common edge. Each junction has valence at least three. Tiles have diameter at most one, and distinct tiles of the same hue have distance at least one. At most six hues are available. Neither metric inequality is strict.

**Theorem.** For every five-valent junction $p$, some quadrangle shares a vertex with a tile incident to $p$. The quadrangle may itself be incident to $p$.

The proof is local. It does not change the tiling, even to remove exterior pockets. The finite part uses the [standalone checker](verify_pentavalent_needs_quad.js); all its decisions are on finite sets and small integers. This is a restriction on separated tilings, not on arbitrary point colorings.

**Consequence.** Write $F_R,F_{4,R}$ for the numbers of all tiles and of quadrangles meeting a disk of radius $R\ge1$, and $V_{5,R}$ for its number of five-valent junctions. Then
$$
 V_{5,R}\le25F_{4,R}+O(R),\qquad
 F_R\le1\,600\,000\,000\,F_{4,R}+O(R)
$$
uniformly in the disk center. In particular, curvilinear triangles and pentagons alone do not suffice in this class. Indeed distinct five-valent junctions are at least one apart by [pentavalent rhombi](pentavalent-rhombi.md): the only junctions in the open unit disk about one, apart from itself, are its trivalent short tips. Charge each such $p$ to a quadrangle supplied by the theorem. The quadrangle meets the disk enlarged by one, and every $p$ charged to it is within two of any fixed point on it. Packing disjoint open disks of radius $1/2$ in a disk of radius $5/2$ gives the bound 25. Use the fixed-width boundary estimate in separated trivalent density, followed by $F_R\le64\,000\,000 V_{5,R}+O(R)$ from [mixed low valence](mixed-low-valence.md).

## 1. Local constraints

Every tile has three to five sides. Its edge-neighbors have distinct hues: otherwise the two corresponding edges would be at distance exactly one for every pair of their points, impossible. If a tile $T$ has a point-neighbor whose hue occurs across an edge of $T$, the whole edge is on the unit circle about that vertex. We say the point sponsors the edge, or the edge is active for $T$. Its two endpoints are marked a unit apart from the sponsoring point. A single edge cannot have two different sponsors, or be active for both incident tiles: two centers would give only finitely many common circle points; a single center belonging to both tiles would contradict single-face contact. Two point-neighbors of the same hue at different corners also mark the pair of corners as a unit pair.

Two disjoint marked unit pairs of a tile must alternate on its boundary. Indeed their four endpoints are exposed points of the convex hull, by the unit disk centered at each opposite endpoint. Their order on the Jordan boundary agrees with the hull order up to reversal, since disjoint interior arcs joining alternating hull vertices are impossible. If opposite sides of this convex quadrilateral both had length one, its diagonals would have total length greater than two by strict triangle inequalities at their crossing.

By [the six-valent disk theorem](sixvalent-disk.md) all valences are at most five. At a four-valent junction opposite spokes cannot both be long (a long edge has endpoints a unit apart). Otherwise the two closed unit disks around the far tips would cover a neighborhood of the junction. A nonzero direction with nonpositive dot products against both tip vectors contradicts this.

Let $S$ be the union of the five central tiles at $p=0$. Suppose every tile meeting $S$ is a triangle or pentagon. Use the notation of pentavalent rhombi: the spoke tips read $q,s,r,v,t$ cyclically, and the five sectors between successive spokes, beginning with $q,s$, are $A,B,E,D,C$. Their hues are $0,1,2,3,4$ respectively, the missing hue $M=5$. For $e_\theta$ the unit vector at angle $\theta$ in degrees, choosing orientation suitably,
$$
 q=e_0,\quad r=e_{120+b},\quad v=e_{180+b},\quad
 s=q+r,\quad t=q+v,\qquad 0<b<60 .
$$
The four flanking tiles $A,B,D,C$ have at least four edges, so here all four are pentagons. Their rim paths on the unit circle about $p$ run from $q$ to $x$, $y$ to $r$, $v$ to $w$, and $z$ to $q$. Each path has exactly two edges. The intervening paths $x,s,y$ and $w,t,z$ are backed by distinct missing-hue tiles $U,V$. The six rim intervals with endpoints $q,x,y,r$ and $v,w,z,q$ all have spans at most $60$, giving the following bounds on rim angles:
$$
 b\le x'\le60,\qquad 60+b\le y'\le x'+60,\qquad
 z'-60\le w'\le240+b,\qquad 300\le z'\le300+b .
$$
In particular $|q-y|,|x-r|,|q-w|,|z-v|>1$. The outer path of $E$ has one or three edges with all its vertices on the rim. At most one of its edges is missing-backed; the others lie on the rim.

In the interior of a two-edge flanking path the split vertex is trivalent. An additional point hue would have to sponsor an edge of that pentagon, yet this vertex is strictly less than one from all its other vertices except $p$: for a short tip use that the disk about $s=q+r$ cuts out the closed short rim arc $qr$, and similarly for $t$. The interior splits of a three-edge $E$ path are trivalent for the same reason. At $x$ the only possible sponsor action for $A$ is on $pq$, and only if $x'=60$, since the short tip and interior split are too close. Thus $x$ has valence at most four, and is trivalent if $x'<60$. The corresponding statements hold at $y,w,z$.

## 2. Connected contacts without merging

An exterior tile means one outside the five central tiles. A missing-hue exterior tile meeting $S$ is $U,V$, or touches only $q$ or the path of $E$. In fact $U$ cannot also touch $q$ or $r$ by the strict inequalities above. Its contacts on the rim must be on the short arc $qr$ by $s\in U$. It cannot reach a missing-backed edge of $E$, whose rim endpoints are outside this interval or equal to $r$. Its two common edges with $A,B$ already account for its contact with either. The argument for $V$ is identical. Other missing-hue tiles cannot occur at $s,t,x,y,w,z$, and all flanking splits are trivalent with their known two non-missing neighbor hues. No tile can meet both $q$ and the rim path from $r$ to $v$; a tile backing an edge of $E$ also contains that edge's rim vertices. Thus all missing-hue contacts are connected.

All contacts of a non-missing exterior tile $T$ with $S$ lie on the rim by separation from the hue at $p$. They span at most $60^\circ$, and its contact with each individual sector is connected. Consider a gap between two successive disconnected contacts in its short spanning arc. Use the rim order of the corresponding star boundary vertices from pentavalent rhombi, treating each missing-backed path as occupying its interval between rim ends. A contact of $T$ in the interior of such an edge is impossible. The gap cannot have its endpoints on one sector, and must therefore straddle a long tip or cover $xy$ or $wz$. It cannot straddle two such transitions by the strict inequalities in §1 and the span $rv=60^\circ$.

* Across $q$, contacts in $C,A$ avoiding $q$ must include $z,x$: there is no extra neighbor at either split, and the other edge on either path runs to $q$. Thus $x'+360-z'\le60$, forcing $x'=b,\ z'=300+b$. Both $x,z$ are trivalent, so $T$ would be an edge-neighbor of both $U,V$, impossible.
* Across $r$, the contact in $B$ avoiding $r$ must include $y$. The other contact lies strictly between $r,v$, so $y$ is less than one from $r$ and is trivalent. The contact in $E$ must be its middle edge, since there is no extra neighbor at a split and an end edge would reach $r$ or $v$. The three outer neighbors of this pentagon have hues $0,4,5$; the middle one is not 5. Thus $T$ shares an edge with the missing-hue neighbor of $E$ at an interior trivalent split. It also shares an edge with $U$ at $y$. These are distinct missing-hue neighbors, impossible. The case across $v$ is reflected.
* Across $xy$, the contacts are in $A,B$ and must include $x,y$ themselves. Otherwise a contact away from the endpoint and not merely an extra neighbor at the split would have to reach $q$ or $r$, violating the span bound. Thus $U,T$ share both $x,y$ and so share an edge $xy$. This closes $U$ as a triangle. Conversely a triangular $U$ has such a third edge, and its neighbor wraps from $x$ to $y$. The same holds at $V$.

The two exterior neighbors of $U$ immediately beyond its path at $x$ and at $y$ have equal hue exactly when $U$ is triangular: two different edges would give distinct neighbor hues. Adjoin just the triangular $U,V$ to $S$, replacing the corresponding paths by their third edges. Each such edge connects its wrapping tile's two contacts. The enlarged star is a Jordan disk and all remaining exterior contacts are now connected paths or single points. No original tile has been merged or relabeled. No assumption is made that a third edge $xy$ or $wz$ is itself on the rim.

## 3. Exact enumeration

Here is the finite reduction implemented by the checker. A word is an ordered list of hues; empty words are allowed.

1. **Central words and fans.** The flanking rim words for $A,B,D,C$ are permutations of $23,34,01,12$, respectively, by distinct edge-neighbor hues. The outer word for $E$ is a singleton $0,4,5$ or a permutation of $045$. This gives 144 choices. At each rim vertex the exterior fan begins and ends with the two adjoining outer hues. If these coincide, only that one exterior tile is present; otherwise enumerate all strings of distinct intervening hues avoiding the central tiles there, with the valence caps from §1. Keep the full incidences at $p,s,t$ as well. Check the sponsorship rules on each central tile, rejecting a required unit pair involving $p,s,t$ if impossible by §1; other metric tests can be omitted. Record which central edges are active.
2. **Exterior cells.** Perform the triangular attachments in §2, retaining the original full vertex incidences. Traverse the exterior fans, starting a new cell at every change of hue, including changes at a single vertex. By connected contact, this lists each remaining exterior tile meeting the star exactly once. Its known edge-neighbor list is the preceding exterior tile, the central tiles along its contact edges in order (including any attached triangle), then the following exterior tile. Reject repeated hues or the tile's own hue. Complete this list by a free word of unused distinct hues to length three or five.
3. **One-cell constraints.** Number the incoming edge $0$, the $c$ contact edges $1,\ldots,c$, the outgoing edge $b=c+1$, then the free edges. Vertex $i$ starts edge $i$ in this order. Call the other ends of the incoming and outgoing edges the left and right poles. They are vertex $0$ and vertex $b+1$ modulo the size. At each contact and any pole whose fan is specified, the point-neighbor hues are the full fan minus the tile and its two adjacent neighbors. Apply §1's sponsorship, marked-pair alternation, and opposite-long-spoke tests. For the last test one need only reject a marked long outward edge at a four-valent long tip, opposite the spoke to $p$. Do not allow activation of an already active central edge. No activation information from the attached triangles is needed.
4. **Blocks.** There are at least two nonempty free words. If all are empty, the common pole is within one of $q,r,v$, since each of these rim points belongs to a remaining exterior tile. Those three directions are not in any closed semicircle, so only $p$ is possible, but $p$ is interior to $S$. Exactly one nonempty word would identify two different corners of its tile by following all the empty words around. Now take the cells from one nonempty word to the next, inclusively. They form a consecutive block at a common pole. Complete their ordered fan to length three through five by any additional unused distinct hues, possibly none. At that pole the first cell's first free hue is its predecessor in the fan and the last cell's last free hue is its successor. Recheck the one-cell constraints with this information; reject consecutive cells activating their common edge on both sides.
5. **Links.** Link two consecutive blocks at an identical nonempty cell and word, now testing its two complete pole fans together. When the word has length one, the neighbor $K$ across that edge sees two other edge-neighbors at its ends, with different hues. Both are read off the pole fans, one beyond $K$ in each direction. If the preceding block has no additional sectors, $K$ is its first tile: the hue at the other end is that tile's second free hue, or its incoming neighbor if it has just one free edge. The reflected test for the following block uses its last tile's penultimate free hue, or its outgoing neighbor. Allow two links to follow one another when their common block agrees and there is no double activation on consecutive cells' common edges after both end cells have been completed. Delete links with no predecessor or successor until stable. Any actual cyclic list survives.

The checker obtains 327 central stars, 217 rings with consistent fixed neighbor lists, 11,175 possible blocks, and 138 surviving links in five rings. These are necessary data only, not asserted to be realizable. In all five cases the central words in $A,B,E,D,C$ order are
$$
                        32/34/5/01/21 .
$$
The exterior fans at $r,v$ are $45,50$. Let $W$ be the missing-hue tile across $rv$ from $E$, flanked by $L$ of hue 4 and $R$ of hue 0. Every surviving block containing $W$ has precisely the following cells, free words and pole fan:
$$
                  (L,W,R),\qquad (02,\ \varnothing,\ 24),\qquad 450 .
$$
The final checks in the program assert these properties in addition to the counts.

## 4. The last obstruction

The empty word of $W$ means its two flanking edges meet at a common pole $u$. The fan there is trivalent, so $L,R$ share an edge from $u$ to a common vertex $m$, the first free edge of $L$ and the last free edge of $R$. At $r$, $E$ is a point-neighbor of $L$, and hence sponsors its second free edge, of hue 2. At $v$, $E$ sponsors the first free edge of $R$. Both sponsored edges contain $m$. Consequently
$$
                         |m-r|=|m-v|=1 .
$$
The only possibilities are $p$ and $r+v$. The former is not exterior. But the closed unit disk about $r+v$ meets the rim exactly in the short arc from $r$ to $v$, whereas $L$ contains a rim point strictly before $r$ on the last rim edge of $B$. This contradicts the diameter of $L$, proving the theorem.
