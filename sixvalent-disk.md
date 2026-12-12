# A separated six-hue tiling has no six-valent junction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

**Theorem.** Suppose the plane is tiled, locally finitely and face to face, by compact Jordan disks. Boundaries are finite cycles of edges and junctions; every junction has valence at least three. Two distinct tiles meet in the empty set, one vertex, or one entire common edge (including its endpoints). Every tile has diameter at most one. Distinct tiles of the same hue are at distance at least one. If there are at most six hues, then no junction has valence six.

The proof uses the [pentavalent star lemma](pentavalent-rhombi.md), only for the fact that a five-valent junction cannot have three consecutive unit-chord edges. The [finite verifier](verify_sixvalent_disk.js) uses no libraries, floating geometric tests or optimization. These are hypotheses on a tiling, not on an arbitrary coloring of points of the plane.

## 1. The central disk

Call a chord long if its endpoints are one apart. Recall the following elementary facts; for details see also the [mixed low-valence proof](mixed-low-valence.md).

* Edge-neighbors of a tile have distinct hues, different from the tile's. Indeed a repeated hue on two edges would make every cross-pair of points of those edges a unit pair by diameter and separation, impossible for nondegenerate arcs. There are at most five edges. No digon is possible: its two edge-neighbors would have to share an edge joining the two endpoints, and their fans would close up into a compact open union.
* A point-neighbor at a corner matching the hue of an edge-neighbor forces the entire edge onto the unit circle about that corner. Call the edge active for the first tile. No two distinct corners can activate the same edge. Activity for both incident tiles is impossible: the two circle centers would have to agree and would be a common point not on the shared edge. A repeated point-neighbor hue at different corners forces a unit pair between them. Here all such repetitions refer to genuinely different neighboring tiles, by the single-face hypothesis.
* Disjoint pairs of corners a unit apart must alternate in the boundary cycle. Their endpoints are exposed hull points; the cyclic orders on the hull and tile agree up to reversal by planar noncrossing. In a convex quadrangle the sum of the diagonals strictly exceeds that of either pair of opposite sides, so the two unit pairs must be diagonals. At a four-valent junction opposite edges cannot both have long chords: all four incident tiles would be contained in the union of the two unit disks about the other endpoints, missing arbitrarily close points in a direction with nonpositive scalar product against both center vectors.

Suppose there is a six-valent junction at $p=0$. The six incident tiles have six distinct hues and fill exactly the closed unit disk $D$ about $p$. No other tile can enter the open disk, by separation from its matching tile at $p$. Use angular units of $60^\circ$ and indices modulo six. A subset of the unit rim in one tile spans at most one angular unit: unwrap at one of its points and use diameter again on the two extremes. Thus the six tiles must each fill a whole unit slot, in cyclic order. Write $x_i$ for the point at angle $i$, after rotation, and $P_i$ for the tile covering $[i,i+1]$, of hue $i$. The pair $P_{i-1},P_i$ shares $p,x_i$ and hence the entire spoke with those endpoints. In particular this is also the cyclic order at $p$, up to reversal.

Each remaining boundary path of $P_i$ is its slot on the rim, subdivided into one to three edges. All these rim edges are active for $P_i$, centered at $p$: their exterior hues already occur at $p$ and cannot be either spoke-neighbor hue. The positive rim contacts in slot $i$ therefore form a word of distinct offsets in $\{2,3,4\}$ relative to $i$.

## 2. Removing disconnected contacts

We may work with a tiling in which every exterior tile that touches the rim meets it in a single connected interval, possibly a point. This is a reduction, not an assumption of convexity or a claim about arbitrary tile contacts with circles.

In fact, suppose an exterior tile $T$ has disconnected rim contact. Its contact set spans at most one angular unit. In any one closed slot its intersection is connected if nonempty: this is a single-face intersection with $P_i$. A contact at $x_i$ would join all the others to it through one of the two adjacent slots. Consequently the contacts comprise two closed subarcs, possibly singletons, strictly inside consecutive slots. The intervening open gap $I$ on the shorter arc between their near endpoints $a,b$ contains just one slot boundary.

Here is the topology of the pocket. The open chord $ab$ is inside the open disk and disjoint from $T$. It divides the exterior of $T$ on the sphere into two Jordan regions. The one not containing infinity, $F$, is bounded by the chord and a subarc $\gamma$ of the boundary of $T$; it lies in $\operatorname{conv}T$ by convexity. The center $p$ is not in that hull, since it is an exposed point of the unit disk about $a$ containing $T$ and is not in $T$. Hence of the two parts of the open disk cut off by the chord, the larger one containing $p$ lies outside $F$, and the small cap lies inside $F$. The open arc $\gamma$ cannot meet the rim away from $I$: at such a contact points of the larger part would approach a boundary point between $F$ and the interior of $T$, impossible since they lie in neither. Nor does it meet $I$, by its definition as a gap. Thus $\gamma$ and $\overline I$ bound a Jordan pocket with interior $U$ outside $D$, inside $F$.

Replace $T$ by $T'=T\cup\overline U$, deleting the cells inside $U$. This is a Jordan disk: replace $\gamma$ by $\overline I$ on the boundary. The enlarged disk is in $\operatorname{conv}T$, hence still has diameter at most one. The boundary of the pocket consists of tiling edges, so every other tile interior is either wholly inside it or disjoint from it. All non-rim contacts with surviving exterior tiles are unchanged: the open arc $\gamma$ bordered only the pocket on its other side, and the open gap meets only the central disk and pocket. On the rim, the two affected central tiles each meet $T'$ in one extended arc, possibly extending from a singleton. Suppress any former subdivision points now having only two incident tiles. The slot boundary inside $I$ is now trivalent, the central spokes are unchanged, and intersections are still single faces.

To check separation, suppose a point of $U$ and an interior point $y$ of a different tile of the hue of $T$ were at distance less than one. These interior choices suffice by approximation, and the joining segment can be taken transverse to the rim. The segment cannot meet $T$, so must leave the pocket via $I$. If $y$ is inside $D$, the portion of the rim within distance strictly less than one of $y$ is empty at $p$ and otherwise is an open arc of length at least two angular units. To meet $I$ it must then contain $a$ or $b$, impossible. If $y$ is outside $D$, the segment must also exit $D$ outside $I$, since otherwise it returns to the pocket and cannot leave it. The two crossing points belong to the same open arc of the rim within distance less than one of $y$; that arc again contains $a$ or $b$, impossible.

Only finitely many tiles touch the rim. Each operation removes one disconnected contact and does not introduce any. Thus the reduction terminates with the central six-valent junction intact.

## 3. The exact rim screen

All subsequent finite checks are necessary conditions only. The companion verifier is short enough to reproduce the enumeration directly in Node.js.

At $x_i$, write $f_i$ for the ordered exterior fan in increasing rim order, from the last neighbor on slot $i-1$ to the first on slot $i$, using offsets from $i$. It consists of distinct labels from $\{1,2,3,4\}$. At an internal cut in slot $i$, every exterior hue is in $\{i+2,i+3,i+4\}$, by separation from the central rim slots. A hue at an internal point or at a tip cannot repeat on a nonincident part of that same slot unless the two contacts are its two ends: otherwise the distance between the contacts is less than one, so they would have to be one tile, contrary to single-face intersection. Thus a three-piece word has no extra point contacts at its splits; a two-piece word may have the unused third hue at its split. This gives 21 word choices, including those split flags.

The tip fan has length one precisely for an exterior cell bridging $x_i$, then neither adjacent word has length one by diameter. A fan of length four gives another six-valent center, so all its incident edges are long by §1 and both adjacent words have length one. Conversely when both words have length one, two distinct full-slot exterior cells cannot on their own fill the outward radial neighborhood of $x_i$: each is in the unit disk about the opposite end of its slot, missing the outward ray. Valence five is excluded by the three consecutive long edges through $x_{i-1},p,x_{i+1}$. Thus only valence six is possible there.

Here is the constraint comparing opposite words. For hue $j$, all exterior rim contacts $F_j$, including point-only ones, lie in $[j-4,j-1]$ by separation from the full central arc. Lift
$$
 G_j=[j,j+1]\cup(F_j+3)\subset[j-1,j+2],
 \qquad \lambda_j=j-\min G_j,\qquad \rho_j=\max G_j-(j+1).
$$
Every limiting direction from $p$ in $P_j$ has nonnegative scalar product with every vector of angle in $G_j$. For the own arc this follows by diameter; for an exterior contact $y$, the inequality $|z-y|\ge1$ at $z\in P_j$ gives the assertion for the antipodal direction after division by $|z|$ and passage to the limit. Thus allowable directions lie in
$$
       [j-\tfrac12+\rho_j,\ j+\tfrac32-\lambda_j].
$$
The full own arc removes any ambiguity about lifts even when the extreme directions in $G_j$ are antipodal. The left and right ends are separately nondecreasing as $j$ increases. The intervals must cover the circle by local coverage, so
$$
                          \lambda_j+\rho_{j+1}\le1 .
$$
In particular the start coordinate of offset 4 on slot $i$ must be at least the end coordinate of offset 2 on slot $i+3$, whenever both occur, using fractional coordinates in each slot. A point-only split contributes its one coordinate. Offset 4 in $f_i$ forces the start bound zero, forbidding offset 2 on slot $i+3$ and offset 1 in $f_{i+4}$. Offset 1 in $f_i$ symmetrically forbids offset 4 on slot $i+2$.

The verifier forms admissible ordered pairs of opposite words and joins them in three steps, ending at the initial pair in reversed order. These are exactly the six word positions and their six intervening fans before further tests. Only the lexicographically first dihedral copy is needed; in reflection, tip offsets change by $h\mapsto5-h$ and word offsets by $h\mapsto6-h$, both with reversed order. The displayed codes below write each fan, a colon, then the word on the following slot.

After §2 the exterior cells form one cyclic list, including point-only cells. At a rim junction with $k$ exterior sectors there are $k-1$ outward edges; the cell after each such edge begins there and continues until the next such edge, possibly over a bridging tip. Two consecutive cells share the corresponding outward edge, whose other end lies outside $D$: the cells have no other common rim point. An exterior cell with $c$ rim edges has a consecutive neighbor list consisting of its predecessor, the $c$ central sectors, and its successor. Reject repeated hues there or the cell's own hue. There are at least six such cells by diameter and the circumference.

Every cell's rim interval has width at most one; intervals of distinct cells of the same hue have gap at least one in each cyclic direction. Together with the opposite comparisons and internal strict order this is a finite comparison system. Subtract whole slot coordinates. For example, across one slot boundary a width bound requires the ending fraction to be at most the starting fraction; a gap bound requires the reverse. For differences of more or fewer whole slots the comparisons are immediate, since fractions are in $[0,1)$. The verifier takes transitive closure with entries 0 for no comparison, 1 for weak inequality, and 2 for strict inequality. A path is strict if any step is strict. Reject a strict cycle.

## 4. The exterior check

For each exterior cell, complete its consecutive edge-neighbor list from §3 by a possibly empty word $q$ of free-edge hues, using unused labels without repetition, to make 3 to 5 edges. The order begins at the preceding outward edge, then the rim path, then the following outward edge; thus $q$ runs from the latter's outside endpoint back toward the former's. A zero-length $q$ makes the outside endpoints coincide.

A **block** starts at a cell with nonempty $q$, passes through consecutive cells with empty $q$, and ends at the next nonempty $q$. These listed cells share a single outside endpoint $u$ in the displayed fan order. At least two nonempty words are necessary: if all were empty, one exterior point would have to be within one of the whole rim, and a sole nonempty word would have coincident end vertices on a simple boundary. A block has at most six cells. Enumerate all distinct-hue completions of its fan at $u$ to length 3 through 6. The first and last free-edge labels on the two ends specify the two immediately adjacent sectors on the remaining side, allowing a single extra sector or none when appropriate.

The rim interval from the first cell's start to the last cell's end is within one of $u$ by diameter. Since $|u|>1$, that closed part of the unit rim has angular length strictly less than two. Reject a block when the fractional comparisons force at least two. Any rim point marked a unit from $u$ must be extremal in the interval, by the strict inequality in the interior of the circle intersection.

For a fixed tile, knowing its whole edge list and a corner fan determines the point hues at the corner: remove the tile and its two immediate neighbors. Use every rim corner and the known exterior endpoints. The verifier implements §1: mark pairs from repeated point hues, and both endpoint pairs whenever a point hue matches an edge. Forbid two sponsors of one edge, a sponsor of a rim edge (already active for the central disk), nonalternating disjoint unit pairs, and a unit marked on an outward edge opposite the long central spoke at a four-valent tip. On a single rim interval only its extremes could be a unit apart. For each shared outward edge reject activity on both sides. Unknown corners are simply omitted.

Link consecutive blocks by matching their common cell and its entire word, now checking that cell with both endpoint fans. If it has a single free edge with opposite tile $K$, the two edge-neighbors of $K$ immediately beyond that edge must have different hues. One further one-sided test suffices. If the first of these hues occurs as a point-neighbor of $K$ at the second end, it activates the corresponding edge for $K$. In the case that $K$ was the sole extra sector of the preceding block, that edge lies on the first cell of that block, so reject when already active for that cell.

For each pair of successive links, recheck their shared block with both end cells complete. Iteratively discard links having no surviving predecessor or successor. The true cyclic list would survive: every step above keeps the realized fan and its true adjacent choices. It is not necessary to assert that every surviving link is realizable.

Here are the exact verifier counts:

| Screen | Count |
|---|---:|
| Ordered opposite pairs | 146 |
| Steps between opposite pairs | 4,213 |
| Oriented sextets before dihedral reduction | 6,078 |
| Dihedral representatives | 553 |
| Rim candidates after cell and cut checks | 39 |
| Initial exterior blocks, summed over candidates | 3,370 |
| Surviving links | 108 |

The only remaining rim is six copies of **13:32**. Write $y_i$ for its internal cut on slot $i$. The two exterior cells on $[x_i,y_i]$ and $[y_i,x_{i+1}]$ are respectively $A_i,B_i$, of hues $i+3,i+2$. At $x_i$ the exterior pair is $B_{i-1},A_i$. Write $u_i$ for the outside endpoint over $y_i$, and $z_i$ for the one over $x_i$.

The verifier's complete list of surviving block types follows. Subtract $i$ from all hues. The columns give the first cell, the successive free words separated by slashes (an empty field is an empty word), and the whole cyclic fan at the outside endpoint beginning at that cell.

| First | Free words | Fan |
|---|---|---|
| $A_i$ | 4 / 51 | 32154 |
| $A_i$ | 54 / empty / 05 | 3245 |
| $A_i$ | 54 / 5 | 325 |
| $A_i$ | 54 / 51 | 32145 |
| $A_i$ | 54 / 51 | 3215 |
| $B_i$ | 5 / 05 | 245 |
| $B_i$ | 5 / 5 | 245 |
| $B_i$ | 51 / 05 | 245 |
| $B_i$ | 51 / 5 | 245 |

## 5. The nine block types cannot close

We use the elementary circle fact that if an exterior point is a unit from two distinct points $a,b$ of the unit rim, it is $a+b$: the other common point of the two unit circles is $p$. For $a+b\ne0$, the part of the rim within one of $a+b$ is precisely the short closed arc between $a,b$. All outside endpoints and intermediate vertices on free paths are outside $D$, since each exterior cell's complete rim contact was already accounted for.

No $A_i$ has empty free word: the only empty word in the table is a middle $B_i$. Every $A_i$ satisfies
$$
                              |u_i-x_i|=1 .
$$
Indeed with word 54 its first free edge is active about $x_i$, where $P_{i-1}$ is a point-neighbor of hue $i+5$. With word 4 its outside fan is 32154; hue $i+1$ there is a point-neighbor matching the edge to $B_{i-1}$ from $x_i$ to $z_i$. This proves the assertion in both cases.

First exclude the empty $B_i$. In its block, $u_i=z_{i+1}$ and the fan is 3245. The tile $A_{i+1}$ of relative hue 4 has a point-neighbor of relative hue 3 there, matching its edge to $B_{i+1}$ from $y_{i+1}$ to $u_{i+1}$. Hence
$$
            |u_i-y_{i+1}|=|u_i-u_{i+1}|=1,\qquad u_i=x_i+y_{i+1}.
$$
The unit circles about $u_i,x_{i+1}$ have common points $x_i$ and $u_{i+1}$, the latter exterior. Thus
$$
              u_{i+1}=u_i+x_{i+1}-x_i=x_{i+1}+y_{i+1}.
$$
But $B_{i+1}$ contains both $u_{i+1}$ and $x_{i+2}$, and the latter lies beyond the short rim arc from $x_{i+1}$ to $y_{i+1}$. This violates diameter.

Next exclude every $B_i$ with word 51. Let $v_i$ be the corner between its two free edges. The edge $v_i u_i$ of relative neighbor hue 1 is active about $x_{i+1}$ by the point-neighbor $P_{i+1}$. In all three possible fans at $u_i$ (32154, 32145, 3215), relative hue 5 is a point-neighbor of $B_i$, activating its other free edge about $u_i$. Consequently
$$
   |u_i-x_{i+1}|=|v_i-x_{i+1}|=|v_i-u_i|=1 .
$$
We get $u_i=x_i+x_{i+1}$; the unit circles about $x_{i+1}$ and $u_i$ meet at $x_i$ and $v_i=2x_{i+1}$. This is impossible since $B_i$ also contains $y_i\ne x_{i+1}$ on the unit rim.

Only word 54 for each $A_i$ and word 5 for each $B_i$ remain. Write $w_i$ for the intermediate vertex of the free path of $A_i$. As above,
$$
                               |w_i-x_i|=1 .
$$
Let $D_i$ be the tile across the sole free edge of $B_i$, of hue $i+5$. The two trivalent exterior fans 325 and 245 show that $D_i$ shares $u_iw_i$ with $A_i$ and $z_{i+1}w_{i+1}$ with $A_{i+1}$. At $w_i$ it meets $D_{i-1}$, of hue $i+4$, the hue of $A_{i+1}$. These really are distinct tiles: $D_{i-1}$ has edge-neighbor $A_i$, whereas $A_{i+1}$ has edge-neighbor $B_{i+1}$ of the same hue as $A_i$ but different from it by their disjoint rim intervals. So $D_{i-1}$ cannot be an edge-neighbor of $D_i$ as well. It is a point-neighbor there, forcing the edge to $A_{i+1}$ active for $D_i$ about $w_i$. In particular
$$
                              |w_i-w_{i+1}|=1 .
$$
The quadrangle $x_i,w_i,w_{i+1},x_{i+1}$ has all sides one. Its opposite vertices are distinct, since the outer vertices are outside $D$, so it is a rhombus. Therefore $w_i-x_i=d$ is a constant unit vector. Among the six $x_i$, one has angular distance at most $30^\circ$ from $-d$. For that index $|w_i|=|x_i+d|<1$, a contradiction.

This excludes every six-valent junction under the stated tiling assumptions. Combined with the mixed low-valence density estimate, any separated tiling with at most six hues would need positive lower density of **five-valent** junctions. Neither argument excludes five-valent junctions here.
