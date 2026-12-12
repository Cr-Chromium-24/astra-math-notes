# A forced configuration at every pentavalent junction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Work under the hypotheses of the [separated tiling theorem](separated-trivalent-density.md): compact face-to-face Jordan cells with single-face intersections, tile diameter at most one, and distance at least one between distinct tiles of the same hue, with at most six hues. Equalities are permitted throughout. A spoke at a junction is an incident edge, called long if its endpoints are one apart, short otherwise.

**Proposition.** At a junction of valence five, exactly two spokes are short, nonconsecutive, and terminate in trivalent junctions. In cyclic order the outer tips are
$$
                            q,s,r,v,t
$$
where $q,r,v$ are the long tips. Place the junction at zero. Necessarily
$$
                  |r-v|=|s-t|=1,\qquad s=q+r,\qquad t=q+v .
$$
In particular the two short tips are the opposite corners from zero in two rhombi. The four sectors flanking the two short spokes have at least four edges each. All their outer edges except the one ending at the short tip are active arcs centered at zero. The two different tiles of the missing hue at the short tips are one apart.

## 1. The star boundary

Write $P$ for the closed star, the union of the five incident cells, all of distinct hues. Write $M$ for the one missing hue (adding a label if necessary). Any nonincident tile meeting the open unit disk $D$ about zero must have hue $M$, by separation. At a junction of $D$ other than zero, at most two incident cells from $P$ can occur: two of them must be consecutive around zero and share their spoke, since the intersection must include both points. Nonconsecutive tiles of the star meet only at zero. Thus such a junction must be the endpoint of a short spoke, trivalent, with its third tile of hue $M$.

The outer path of each incident tile is the complementary boundary path to its two spokes. The union of the five outer paths is a Jordan curve, the boundary of $P$, by the intersection hypothesis and the cyclic fan. Every intermediate vertex of any outer path is on the unit rim $\partial D$. Every outer edge with neighbor of hue other than $M$ lies on the rim, by the diameter and separation bounds: the neighbor's hue also occurs at zero. A tile has at most one outer edge with neighbor of hue $M$, since two different neighbors of the same hue across two edges would force every pair of points on those edges to be one apart, impossible. At a short tip both incident outer edges are backed by its third tile of hue $M$. Thus a sector flanked by two short spokes is triangular and those two tips see the same third tile. A maximal run of short spokes consequently has a common tile of hue $M$ at all its tips. The all-short case is impossible: one missing-hue tile would share every outer path with the star, so its Jordan boundary would contain the entire boundary of $P$, forcing it to be that same bounded Jordan disk.

## 2. The rim bound

Every subset of the unit rim belonging to one tile lies in a closed arc of at most $60^\circ$: fix one point of the set, unwrap within $60^\circ$ on each side, and apply the diameter bound again to the two extremes. For the closed rim contact set $Y=P\cap\partial D$, every complementary open arc belongs, with its endpoints, to a single tile of hue $M$. Indeed at each such point one may approach from the interior of $D$ outside $P$, and local finiteness gives a tile of that hue there. There is at most one by separation; local finiteness and connectedness make the tile constant along the arc. In particular no such gap has length greater than $60^\circ$.

The cyclic order of the contacts $Y$ agrees, up to global reversal, with their order on the outer boundary of $P$. For any four distinct contacts the alternative interlacing would give disjoint arcs inside the disk joining alternating rim points: follow two disjoint boundary subarcs of $P$, perturbing their interiors slightly inward by the Jordan disk parametrization. This is impossible by planar separation. Equivalently the circular order on every finite subset is fixed up to reversal, and one orientation works on all of $Y$ by fixing any three reference contacts. There are at least three by the gap bound. Choose consistent orders.

A rim gap's two endpoints therefore delimit a corresponding subpath of the star boundary with no interior contacts. That subpath is backed by the gap's same missing-hue tile: every edge piece off the rim is backed by a tile of hue $M$, and such tiles agreeing at a point coincide. This includes the gap endpoints by closedness.

Consider the positive angular interval between successive long tips, using the boundary order (a whole turn for just one long tip).

* With no intervening short tip, it has length at most $60^\circ$. All contacts along the path belong to the one intervening sector, and every rim gap with endpoints in that set lies in its same $60^\circ$ containing arc, being the shorter arc between the gap endpoints.
* With one or more short tips, its length is at most $180^\circ$. Indeed the outer path from the first long tip runs on the rim up to a vertex, possibly the long tip itself, then continues on edges backed by the run's one missing-hue tile, and finally runs on the rim to the last long tip. The first and last parts each give at most $60^\circ$ by their individual sector diameters. All middle contacts and their intervening rim gaps belong to that one missing-hue tile, giving at most $60^\circ$ more. In this decomposition the two joins are rim vertices; if a long tip is itself a join, the corresponding first or last part simply has length zero.

A gap of $180^\circ$ with **one** short intervening tip is impossible. That tip belongs to the two unit disks about the antipodal long tips, whose only common point is zero.

Let $l$ be the number of long spokes and $j$ the number of runs of short ones. Consequently $360\le60l+120j$. This excludes $l=1,5$, $l=2$ adjacent, and $l=3$ with adjacent short spokes. For two nonadjacent longs or four longs equality is required, and a $180^\circ$ gap with one short intervening tip occurs. Only $l=3,j=2$ remains.

## 3. Equality of the short-tip separation

Write the cyclic list as $q,s,r,v,t$ with $s,t$ short. The two gaps containing a short tip have length strictly below $180^\circ$, hence strictly above $120^\circ$ since the remaining gap is at most $60^\circ$. Rotate and if necessary reflect so
$$
 q=(1,0),\qquad r=(-\cos a,-\sin a),\qquad
 v=(-\cos c,\sin c),\qquad a,c>0,\quad a+c\le60^\circ .
$$
Both flanking rim portions of either short gap are positive by §2, giving the claimed minimum edge counts and activity. Moreover each missing-hue tile of a short gap contains the rim point at $60^\circ$ from $q$ within this gap: the initial sector spans at most $60^\circ$ and the final sector starts strictly later than $60^\circ$. These two rim points have distance $\sqrt3$. Thus the two missing-hue tiles are different, and $|s-t|\ge1$.

On the other hand, writing $\overline B(x,1)$ for a closed unit disk, we have
$$
 s\in L_a=\overline B(q,1)\cap\overline B(r,1),\qquad
 t\in L_c'=\overline B(q,1)\cap\overline B(v,1).
$$
The maximum distance between these two lenses occurs at a pair of corners. Here are details, including strictness. Every $y\in L_c'$ has nonnegative second coordinate: the disk at $q$ forces its first coordinate nonnegative, and the disk at $v$ then forces the second coordinate nonnegative; it also forces the first to be at most $1-\cos c<1$. The two arcs of $L_a$ join $0$ to $q+r$. On the arc centered at $q$, the direction angle about $q$ runs from $180^\circ$ to $180^\circ+a$, whereas the direction to $y$ is in $(90^\circ,180^\circ]$. The angular difference is less than $180^\circ$, so the distance to $y$ is largest at a corner, strictly greater than at any interior arc point. On the other arc, centered at $r$, directions run from zero to $a$; $y-r$ is in the first quadrant. The same strict conclusion follows by maximizing angular separation. A noncorner interior point of the lens cannot maximize distance either. Reflection gives the corresponding assertion for $L_c'$.

The greatest corner distance is
$$
 \max\{|q+r|,\ |q+v|,\ |r-v|\}=
 \max\{2\sin(a/2),\,2\sin(c/2),\,2\sin((a+c)/2)\}\le1 .
$$
Equality requires $a+c=60^\circ$ and the respective nonzero corners, since $a,c>0$. This proves all the assertions. The configuration is a necessary condition, not by itself a proof of its impossibility.
