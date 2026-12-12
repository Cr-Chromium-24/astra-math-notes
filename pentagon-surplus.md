# A separated six-hue tiling needs strictly more pentagons than triangles

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Assume the hypotheses of the [separated trivalent-density theorem](separated-trivalent-density.md): a locally finite, face-to-face tiling of the plane by compact Jordan disks with finite simple boundary cycles, single-face intersections and junctions of valence at least three. Every tile has diameter at most one. Distinct tiles of the same hue are at distance at least one. The metric inequalities need not be strict. For a closed disk of radius $R\ge1$, let $F_{k,R}$ count $k$-sided tiles meeting it, $F_R$ all tiles meeting it, and $V_{j,R}$ the $j$-valent junctions inside it.

**Theorem.** With at most six hues,
$$
  2V_{3,R}\ \ge\ 3V_{5,R}-O(R), \qquad
  F_{5,R}-F_{3,R}\ \ge\ \tfrac12 V_{5,R}-O(R).
$$
In particular
$$
                 F_R\le128\,000\,000\,(F_{5,R}-F_{3,R})+O(R).
$$
All errors are uniform in the disk center. Thus a tiling by arbitrary curvilinear triangles and quadrangles in this separated class requires at least seven hues. So does any such tiling whose excess of pentagons over triangles has nonpositive lower area density. In periodic geometry the inequalities hold without errors per period, whether or not the labels are periodic.

The input results are [pentavalent rhombi](pentavalent-rhombi.md), [exclusion of six-valent junctions](sixvalent-disk.md), and, for the final displayed estimate only, [the mixed low-valence estimate](mixed-low-valence.md). The new ingredient is that the two short spokes of a five-valent junction cannot both share their tips with other five-valent junctions. The result is still a restriction on separated tilings, not arbitrary point colorings.

## 1. Sharing a short tip forces two full arcs

Recall that an edge with endpoints a unit apart is called long, otherwise short. A point-neighbor of a tile matching the hue of an edge-neighbor forces that entire edge onto the unit circle about the point of contact (an active edge). One edge has at most one such center and cannot be active for both incident tiles. Distinct edge-neighbors of a tile have distinct hues. These facts follow directly from the two metric conditions and the single-face assumption.

At a five-valent junction $p$ write the spoke tips in cyclic order as $q,s,r,v,t$, where $s,t$ are short tips. Use $A,B,E,D,C$ both for the corresponding sectors $(q,s),(s,r),(r,v),(v,t),(t,q)$ and their respective hues. The sixth hue is $M$. The two short tips are trivalent, with a third tile of hue $M$ at each. In the open unit disk about $p$, all junctions other than $p$ itself must be such short tips.

Put $p=0$, measure angles in degrees from $q$ towards the outer path of $A$, and write $e_\theta$ for the corresponding unit vector. By pentavalent rhombi,
$$
 q=e_0,\quad r=e_{120+b},\quad v=e_{180+b},\qquad
 s=q+r,\quad t=q+v,\qquad 0<b<60.
$$
The two other neighbors of $s$ in the edge graph are vertices $x,y$ on the unit rim about $p$, belonging respectively to $A,B$. Likewise the other two neighbors of $t$ are $w,z$ on that rim, in $D,C$. In rim order the vertices are
$$
                      q,\ x,\ y,\ r,\ v,\ w,\ z
$$
with possible further cuts in the four flanking rim portions and on the path from $r$ to $v$. Each flanking rim portion is nonempty and spans at most $60^\circ$. In particular $x,y$ are strictly inside the short arc $qr$, and $w,z$ strictly inside $vq$. Thus all three spokes at $s$ are short: for $x,y$ use that points of the open short arc from $q$ to $r$ lie strictly inside the unit disk about $s=q+r$. Similarly at $t$.

Say a short tip is **shared** if it is the short tip of another five-valent junction. Suppose first that $x$ is five-valent. The spoke from $x$ to $s$ is short, so the other spoke of $A$ from $x$ is long, as two short spokes at a five-valent junction cannot be consecutive. It must therefore go straight to $q$ in the edge graph, with no intervening subdivision in the rim portion of $A$, and $x=e_{60}$. The tile $A$ is a quadrangle. The missing hue at $x$ is $B$, the third hue at $s$ besides those of the two tiles on $xs$. Consequently $C$ occurs at $x$, and is a point-neighbor hue of $A$ there: its edge-neighbor of that hue is already across $pq$. Hence $pq$ is active for $A$, centered at $x$. The other long edge $qx$ is active for $A$ about $p$. Both are full $60^\circ$ arcs, by diameter.

The identical argument in each flanking tile gives the full table below, with each row conditional on the first column being five-valent.

| Junction | Its angle | Missing hue there | Edge active for the indicated sector about this junction |
|---|---:|---|---|
| $x$ | $60$ | $B$ | $pq$ for $A$ |
| $y$ | $60+b$ | $A$ | $pr$ for $B$ |
| $w$ | $240+b$ | $C$ | $pv$ for $D$ |
| $z$ | $300$ | $D$ | $pq$ for $C$ |

In particular $x,y$ cannot both be five-valent: they would be less than one apart, impossible by the short-tip property. The same holds for $w,z$. Thus a shared short tip belongs to exactly two five-valent junctions.

## 2. At most one short tip is shared

Suppose both $s,t$ are shared. This picks one five-valent vertex from $x,y$ and one from $w,z$.

**$x,z$.** This would make $pq$ active on both sides.

**$x,w$, or by reflection $y,z$.** The full $pq$ arc of $A$, centered at $x=e_{60}$, has outgoing tangent at $p$ of angle $-30^\circ$. Its scalar product with $w=e_{240+b}$ is $\sin b>0$. Thus the arc enters the open unit disk about $w$ immediately after $p$. But $w$ has all hues except $C$, including $A$; its tile of hue $A$ is different from $A$ at $p$, since $|w-q|>1$. This contradicts separation.

**$y,w$.** Here $yr,rp$ are long and so are $pv,vw$. In particular $r,v$ are at least four-valent: two long edges at a trivalent junction would put its neighborhood in the union of two unit disks whose boundary circles pass through the junction, which is impossible. If $E$ were triangular, $yr,rp,rv$ would be three consecutive long spokes at $r$. This is impossible at valence four by the opposite-spoke obstruction, at five by pentavalent rhombi, and valence six is excluded.

Thus $E$ needs at least two outer edges. Consider the neighboring tile across $yr$ from $B$. Its hue is either $D$ or $C$, because $B$ is a quadrangle with its other edge-neighbor hues $A,M,E$. That tile is a point-neighbor of $E$ at $r$, as the valence there is at least four. Hue $D$ would make $pv$ active for $E$, whereas it is already active for $D$ by the $w$-row. Therefore its hue is $C$. Since $C$ is also a point-neighbor hue of $E$ at $p$, it cannot be an edge-neighbor hue of $E$: two different corners would activate that edge. Symmetrically the neighboring tile across $vw$ from $D$ has hue $A$, ruling out $A$ as an edge-neighbor hue of $E$.

Now $B,D$ are the spoke-neighbor hues of $E$, and $A,C$ are forbidden. Only $M$ remains for its outer edges, which must have distinct neighbor hues. This contradiction completes the cases.

## 3. Counting

Count the two short tips at each five-valent junction in the disk. Each junction has at least one unshared tip, and any shared tip is counted at most twice. Thus there are at least $3V_{5,R}/2$ distinct trivalent tips in the disk enlarged by one. The fixed-width boundary bound in the separated trivalent-density theorem gives the first inequality.

All valences and face sizes are now in $\{3,4,5\}$. The planar Euler relation gives
$$
         V_{3,R}-V_{5,R}+F_{3,R}-F_{5,R}=O(R).
$$
For detail, form the finite connected complex of the tiles meeting the disk and their faces. All boundary edges, their endpoints and any extra vertices lie in the width-one boundary annulus, with counts $O(R)$. The complex contains the disk and has at most one bounded hole per boundary edge, so its Euler characteristic is $O(R)$. Doubling the edge count gives both the sum of face sizes and the sum of valences in the disk up to errors $O(R)$; substitution proves the relation. The second inequality follows. Finally the mixed low-valence estimate gives $F_R\le64\,000\,000\,V_{5,R}+O(R)$, proving the claimed positive excess.
