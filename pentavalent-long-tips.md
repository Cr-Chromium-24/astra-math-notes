# At least two long tips of every five-way star are nontrivalent

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

Assume the separated tiling hypotheses: a locally finite face-to-face tiling by compact Jordan disks, finite cyclic boundaries of edges and junctions, single-face intersections, valence at least three, tile diameter at most one, and distance at least one between distinct tiles of the same hue. Suppose at most six hues are used.

**Theorem.** At a five-valent junction, the three unit-chord spokes have at least two endpoints of valence four or five. Equivalently, at least two of the five neighboring junctions are nontrivalent, since the two short tips are trivalent.

This is a necessary condition within the separated class. It uses [pentavalent rhombi](pentavalent-rhombi.md), the [missing-hue collar reduction](pentavalent-collars.md), and the [six-valent disk theorem](sixvalent-disk.md), including its elementary edge and fan facts. The [companion verifier](verify_pentavalent_long_tips.js) is exact, self-contained JavaScript; no optimizer or geometric floating point routine is needed.

## 1. Set-up and incidence words

Use the notation of the collar reduction. About a five-valent center $p=0$, the sectors $A,B,E,D,C$ have hues $0,1,2,3,4$ and missing hue $M=5$. The spoke tips are $q,s,r,v,t$, with $q,r,v$ on the unit rim and $s=q+r,t=q+v$ inside. We use angular units of $60^\circ$ and also write each rim point for its angle. Thus
$$
 q=0,\quad 2<r<3,\quad v=r+1,\qquad
 q<x<y<r<v<w<z<6 ,
$$
where $U,V$ of hue 5 border the paths $x,s,y$ and $w,t,z$, respectively. The five rim portions are indexed by
$$
 (L_i,R_i)=(0,x),(y,r),(r,v),(v,w),(z,6).
$$
Each has width at most one, as do the gaps $xy,wz$. A portion here means the angular interval between the named ends. On $E$ a missing-backed edge need not itself follow the circle.

Suppose at most one of $q,r,v$ is nontrivalent. The collar reduction changes no tile or incidence, so we can use the connected collar throughout. The local word screen is as follows.

* The five rim edge words, in order, are nonempty words of distinct labels from $\{2,3\},\{3,4\},\{0,4,5\},\{0,1\},\{1,2\}$, respectively, after omitting the two flanking paths at $U,V$. These are just the non-neighbor hues available to the five sectors. At an internal split no extra point hue is possible except for the unused one of the three labels on a two-edge $E$ word. This follows from the collar reduction: an internal split is strictly less than one from both ends, so it cannot sponsor a spoke or a different edge of the same portion. In particular the two spoke-neighbor labels are never extra hues there.
* At each of $q,r,v$ the exterior fan starts with the preceding word's last label and ends with the following word's first. Equal ends mean a one-sector exterior fan. Otherwise at most one further label intervenes, since valence six is excluded. Its labels are distinct from one another and from the two central sectors there. A label already occurring on an adjacent portion may appear in the fan only on its incident edge: every other piece or internal point has a contact strictly less than one from the tip and single-face intersection forbids such a repetition. A one-edge $E$ word makes both $r,v$ nontrivalent since they would each have two incident long chords. This includes the possibility that its edge is missing-backed.
* At $x,y,w,z$, the exterior fan lies between the terminal rim neighbor and the missing tile. Possible intermediates are an unused rim label of the flanking sector and the label sponsoring the spoke to its long tip, in either order and with either optional. The latter labels in order at $x,y,w,z$ are $4,2,2,0$. The other spoke cannot be sponsored since its short tip is strictly closer than one. The combinations activating a spoke on both sides are rejected. Explicitly, the possible sponsors of $pq$ are $x,z$; of $ps$, $q,r$ via point labels $1,0$; of $pr$, $y,v$ via $2,1$; of $pv$, $r,w$ via $3,2$; and of $pt$, $v,q$ via $4,3$.

A flanking portion must have full width one if its short-side endpoint sponsors the spoke to the long tip, or if its two endpoint fans share an exterior hue not belonging to one common edge. Indeed in the latter case the matching neighbors are distinct by single-face contact. Full width is also forced if the long tip is five-valent and the portion has an intermediate split or its other end is nontrivalent: at a five-way center every nonadjacent corner of each incident face lies on the unit rim, and a short tip must be trivalent. A full width with no split gives a long edge. Reject a second long edge at any trivalent tip or three consecutive long edges at $q,r,v$, by the basic fan obstructions.

## 2. Projected contacts and angular comparisons

The two neighbors of $U$ immediately across its outward edges at $x,y$ have the same hue if and only if $U$ is triangular. In fact two different edge-neighbors cannot have the same hue, so this happens only if they are one tile on one edge joining the two ends. The same applies to $V$. Adjoin those triangles to the inner star, so the remaining exterior contact paths are connected. A triangular $U$ rules out valence five at $x,y$: the tile $U$ would flank a short spoke there and would need at least four edges. Similarly for $V$.

List the rim vertices in order, including all splits. Record all their incident hues. To list the outer cells, delete an adjoined triangular sector from the exterior fan at each of its two ends. Every change in the resulting exterior list gives one outward edge. As in the six-valent proof, each outer tile starts at one outward edge and continues to the next. At $xy$, use the single contact to the adjoined triangle if present; otherwise the outer tile is $U$ with the two actual edges through $s$. Do the same at $wz$. Along the other portions the inner neighbors are simply the corresponding central sectors. This determines a consecutive edge-neighbor list, including the preceding and following exterior tiles, for each outer tile. Reject repeated or own labels. Use the term *projected interval* for the forward angular interval between the tile's first and last contacts. The consecutive rim contacts are at most one unit of angle apart, so the entire projected interval is at most one unit by diameter, even if the actual path visits a short tip. Indeed all its rim contacts lie in a common arc of width one, and each successive step follows the shorter arc.

The following further tests use difference constraints.

1. Use the displayed order, widths and forced equalities above. At a five-valent $x$ or $y$ impose $y-x=1$: the short spoke to $s$ makes both of $s$'s other neighbors rim points about that center. Likewise at $w,z$. At $q,r,v$, the sum of the two adjacent projected steps is strictly less than two by the three-long-spoke obstruction, and each step is strictly less than one at valence three. At a five-valent tip a nontrivalent neighboring endpoint forces that step to be one.
2. Each projected interval has width at most one. Intervals of distinct exterior tiles of the same hue have gap at least one in cyclic order. Each non-missing exterior endpoint must be at unit distance or more from both ends of its central portion. For exterior hue 5 compare to $x,y$ and $w,z$, exempting only an endpoint of the same pair. These comparisons use actual points of the tiles.
3. For a shared spoke let $\lambda$ be a limiting direction toward the spoke from $p$, plus $90^\circ$, expressed in the same units of $60^\circ$. For each incident sector of hue $i$, diameter gives
$$
                       R_i\le\lambda\le L_i+3 .
$$
Every exterior endpoint $K$ of hue $i$, lifted after $R_i$, additionally gives $K-3\le\lambda\le K$, by separation. Indeed for a spoke point $a$ approaching the center and unit vector $K$, $|a-K|\ge1$ gives $a\cdot K\le |a|^2/2$. The chosen sector lift is unambiguous because $R_i+1\le K\le L_i+5$ by the two endpoint separations. The two sectors' $\lambda$ intervals must intersect; at $q$ subtract six from the $C$-side lift. No other shift is possible, as each sector interval has width less than three and successive sector endpoints in these lifts are less than three apart. Compare every lower bound to every upper bound. Only the earliest and latest lifted exterior endpoints are needed.
4. Reject if at a rim vertex every exterior tile there contains an opposite contact one unit of angle away. Such tiles and the central tiles all miss the short outward radial ray, contrary to neighborhood coverage. An adjoined triangle also counts here as an original exterior tile.

Each constraint before scaling is a difference of two angles bounded above by an integer, weakly or strictly. Include both unwrapped ends $0,6$; there are fewer than 16 variables. Multiply by 16 and subtract one for a strict inequality. This does not exclude a real solution: a simple directed cycle of total original weight zero cannot contain a strict step in a feasible system, and a cycle of positive weight has at least one full unit of slack before scaling. No simple cycle has 16 edges. For the same reason a simple path bound after scaling cannot reach a lower integer threshold that the real system did not force. Thus comparisons at the integer cutoffs used below are sound. The verifier computes all-pairs upper bounds by shortest-path closure and rejects negative cycles. The initial loose bound 500 exceeds the full scaled circle.

## 3. Checking the outside endpoints

The [six-valent verifier](verify_sixvalent_disk.js) uses the same block convention. We give the details of the modified tests here.

Complete each outer tile's consecutive neighbor list to between three and five distinct edges by an ordered free word of unused hues. The edge order starts at the preceding outward edge, then follows the real inner contact path to the following outward edge, then the free word. With no free edges the two outward edges meet at their outside end. A block runs from one nonempty free word through zero or more empty ones to the next nonempty word. These cells form consecutive sectors of a fan at a common outside endpoint $u$. Enumerate the completions of that fan to three, four or five distinct hues. The two end tiles specify the adjacent colors via their first and last free edges; this also permits the end tiles to be adjacent directly, or to have just one further sector between them.

All such outside endpoints have $|u|\ge1$, not necessarily strictly greater. Indeed they are not in the enlarged star, and the only junctions strictly inside the unit disk are $p,s,t$. To see that the other end of an outward edge cannot be in the enlarged star, its two exterior tiles have single consecutive contact paths on that boundary, meeting only at the starting point. There are at least six exterior tiles since projected intervals of width at most one cover the circle. At least two free words are nonempty: otherwise all outward edges share an outer end, requiring a point outside the open disk within one of the entire rim, or a sole nonempty free path closes at the same vertex of a simple boundary.

By diameter the rim points in a block are within one of $u$. They must therefore lie on a rim arc of width at most **two**, with equality permitted. The consecutive projected steps have width at most one each, so the entire forward interval of that block lies on the arc. Reject when the angle bounds force more. A rim point marked at unit distance from $u$ must be extremal in that interval. Neither conclusion uses a strict lower bound on $|u|$.

For each tile, subtract the tile hue and its two immediate neighbors from each known fan to obtain its point-neighbor hues. Mark the first and last contact pair unit if the angular bounds force width one. Mark the pairs from repeated point hues and from both endpoints of any edge activated by a point hue. Reject a repeated sponsor on an edge, disjoint marked pairs failing to alternate, and any marked pair internal to the contact path except its two extremes with possible width one. The latter rule also holds for a regular missing tile whose inner path visits $s$ or $t$: its short tip is strictly less than one from both ends of the path. An outward edge at a four-valent $q,r,v$ cannot be long, being opposite the long central spoke. No shared outward edge may be active for both sides.

Every ordinary non-missing rim edge is already active for its central sector about $p$. For the two missing edges of a regular $U$, the edge into $A$ is active for $A$ when 5 appears at $q$, and the edge into $B$ is active for $B$ when 5 appears at $r$. Use the analogous checks at $v,q$ for $V$. The code makes no corresponding assumption on the edge to an adjoined triangle or the missing-backed edge of $E$.

## 4. Joining blocks

Link consecutive blocks $X,Y$ at their common end tile $G$, requiring the identical completed word there and rechecking $G$ with both endpoint fans known. If $G$ has one free edge, let $K$ be the tile across it and $l,r'$ the hues of $K$'s two neighbors just beyond $G$ at the $X,Y$ ends respectively. They must differ. Two additional checks use these same endpoint orders.

* If $X$ has no extra sectors in its fan, $K$ is its first listed tile. The hue $r'$ must then be the second free label of that tile or, in the one-free-edge case, its preceding exterior neighbor's hue. Likewise if $Y$ has no extras, $l$ is the penultimate free label of its last listed tile, or the following exterior neighbor's hue for a single free edge. These are necessary because the very same edge $GK$ appears at both ends.
* When $X$ has exactly one extra sector, it is $K$, and its neighbor of hue $l$ is the first listed tile. If $l$ occurs as a point-neighbor hue for $K$ at the other end, the corresponding edge is active for $K$, so reject if it was already active for the first listed tile. Apply the reverse test too.

Unknown corners are left unconstrained. Delete blocks without a possible predecessor or successor. On pairs of successive links recheck the common block with both end tiles complete; then prune links without surviving predecessors or successors to stability. A real ring would survive throughout, because all these walks and their actual transitions are cyclic.

The exact run counts are:

| Stage | Count |
|---|---:|
| Flagged inputs with at most one nontrivalent long tip | 12,438 |
| Ordered exterior rings before angular tests | 5,450 |
| After angular and outward-ray checks | 443 |
| Rings having at least one block over every outward edge | 129 |
| Blocks in these rings | 29,399 |
| Surviving links | **0** |

For an extra check, the 443 rows have counts $20,57,14,57,14,165,116$ in exterior fan-length classes $111,112,113,121,131,211,311$ at $q,r,v$, respectively. No reflection reduction is needed. This proves the theorem.
