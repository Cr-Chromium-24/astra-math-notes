# Excluding five-valent junctions by paired boundary walks

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

**Theorem.** Consider a locally finite face-to-face tiling of the plane by compact Jordan disks, each with a finite simple boundary cycle. Distinct tiles intersect in the empty set, a single vertex, or one whole common edge. Every junction has valence at least three. Suppose the tiles have diameter at most one and distinct tiles of the same hue have distance at least one. If at most six hues are used then there is no five-valent junction.

**Consequence.** Such a separated tiling requires at least seven hues. Indeed, [the six-valent disk theorem](sixvalent-disk.md) also excludes six-valent junctions, and larger valences are impossible by separation. With just valences three and four, [mixed low valence](mixed-low-valence.md) gives the contradiction. Equivalently its disk bound would give only $O(R)$ tiles meeting a disk of radius $R$, though a tile is contained in a disk of radius one. The two metric inequalities here allow equality. No reduction from an arbitrary point coloring of the plane to these hypotheses is asserted.

The [independent checker](verify_pentavalent_stitches_independent.js) is standalone ES2022. Besides the six-valent exclusion, the geometric inputs to the theorem are [pentavalent rhombi](pentavalent-rhombi.md) and [the direct pentavalent collar lemma](pentavalent-collars.md). In particular this proof does **not** require a previous exclusion of triangular sectors at five-way junctions, a lower bound on nontrivalent long tips, a restriction on sharing short tips, or the exterior free-word block computation. It includes all those cases in its input. No linear programming is used to exclude five-way junctions. The mixed low-valence result is used only for the consequence.

For context, [Thomassen's nice-coloring theorem](https://doi.org/10.2307/2589618) handles strictly smaller diameters and strictly greater separation. [Sokolov and Voronov](https://doi.org/10.1016/j.disc.2026.115321) handle other map classes, including polygonal maps, under a different set of hypotheses. Here neither metric inequality is strict, and Jordan edges may be curved, but the single-contact and same-hue separation conditions remain essential hypotheses of the proof.

## 1. Local geometry

We recall several facts to specify the finite checks. Label the palette by six symbols, allowing unused symbols.

* The edge-neighbors of any tile $T$ have distinct hues. Otherwise every pair of points across two distinct edges of $T$ would be exactly one apart, by separation of the two neighbors and diameter of $T$. Two fixed points have only finitely many common unit points. Hence a tile has at most five edges and at least three: in the digon case the two other tiles would have to share an edge between its two vertices, closing a finite union with no outside boundary.
* If a point-neighbor hue of $T$ at vertex $z$ is also the neighbor hue on an edge $e$, then every point of $e$ is a unit from $z$. The two neighbors are distinct by the single-face condition. Call $e$ **active** for $T$, sponsored by $z$; mark both pairs joining $z$ to its endpoints as unit pairs. An edge cannot have two distinct sponsors or be active for both tiles. In the latter case its two circle centers would have to be the same vertex, belonging to both tiles but outside the common edge. An unmatched point hue occurring at two different corners also marks those corners a unit apart.
* Two disjoint marked pairs in a tile must alternate in boundary order. Each of the endpoints is an exposed hull point by the unit disk centered at its partner. Their order on the hull and on the tile boundary agrees up to reversal, by planar noncrossing: disjoint paths on the Jordan boundary may have their interiors perturbed into the tile. In a convex quadrangle the sum of the diagonals is strictly greater than the sum of either pair of opposite sides by the triangle inequalities at the crossing.
* A spoke is called **long** if its endpoints are a unit apart, short otherwise. A trivalent junction cannot have two long spokes; a four-valent one cannot have two opposite long spokes. Otherwise all its incident tiles lie in the union of the two closed unit disks around the far tips. A ray from the junction with both scalar products against the tip vectors nonpositive leaves both disks immediately. At a five-valent junction three consecutive spokes cannot be long by pentavalent rhombi. These statements and the six-valent exclusion rule out three consecutive long spokes at **any** junction.
* In the open unit disk about a five-valent junction $p$, the only other junctions are its two short tips; each of them is trivalent. In particular, every nonadjacent corner of an incident tile is a unit from $p$. Such a corner cannot be a spoke tip via some other tile: the resulting two common vertices would force one common edge in the incident tile. A neighboring junction of valence at least four must also be at distance one from $p$.

## 2. Enumerating the entire central fan

Take a five-valent junction $p=0$. The sectors in positive order are denoted $A,B,E,D,C$ and assigned hues $0,1,2,3,4$, respectively. Hue $5$ is missing. In units of $60^\circ$, pentavalent rhombi gives the spoke tips $q,s,r,v,t$ in cyclic order, where $A$ is between $q,s$. Write a rim point also for its angle when there is no ambiguity. We have
$$
 q=0,\quad 2<r<3,\quad v=r+1,\qquad
 s=\mathbf q+\mathbf r,\quad t=\mathbf q+\mathbf v
$$
where boldface denotes unit vectors. The missing-hue tiles $U,V$ touch the star along paths $x,s,y$ and $w,t,z$, respectively. The rim vertices occur in the order
$$
                 q<x<y<r<v<w<z<6.
$$
There may be further cuts inside the five portions
$$
 [L_i,R_i]=[0,x],\ [y,r],\ [r,v],\ [v,w],\ [z,6].
$$
Each of these intervals and the two gaps $xy,wz$ has width at most one. Along the interval of $E$ an edge backed by the missing hue need not follow the circle. Every intermediate cut is nevertheless a rim vertex.

**Words and fans.** The five outer edge-hue words along those portions, omitting the fixed paths through $s,t$, are nonempty injective words on
$$
                    23,\quad34,\quad045,\quad01,\quad12
$$
respectively, by §1. This gives $4\cdot4\cdot15\cdot4\cdot4=3840$ choices. At each rim vertex the outside fan starts and ends with the preceding and following exterior labels. Equal ends mean a single exterior sector. Otherwise try every ordered subset of the other labels avoiding the central sectors present and respecting the cap of five. A one-edge $E$ makes both $r,v$ nontrivalent since each has two long spokes.

At a split strictly inside a flanking portion or on a three-edge $E$ path, the central tile is pentagonal. The split is strictly closer than one to every other corner of that tile except $p$. For a short tip this follows from the disk about $s=\mathbf q+\mathbf r$, which cuts out precisely the closed short arc $qr$ on the rim, and similarly at $t$. Thus the split cannot sponsor any edge, and all available hues are already edge-neighbor hues: it is trivalent. An interior split of a two-edge $E$ path can additionally see just its one unused hue. Check all sponsors, repeated point hues and incompatible activity on the central fan, including the original incidences at $p,s,t$. In a single sector only its two rim extremes can be a unit apart among its rim points. A marked pair of extremes forces that portion to have width one.

**Contacts.** By the direct collar lemma the only possible disconnected contacts with the star are wraps of triangular $U,V$. The tile $U$ is triangular exactly when the two immediate exterior neighbors of $U$ at $x,y$ have equal hue, since two different edges have differently colored neighbors. In this case adjoin that triangle to the central disk for purposes of tracing the outer boundary, replacing $x,s,y$ by the single edge $xy$; retain the original incidences for tile states. Neither $x$ nor $y$ can then be five-valent, as $U$ would be a triangle flanking the short spoke to $s$, contrary to pentavalent rhombi. Do likewise at $V$. This does not merge or alter any tile.

Every remaining exterior tile meeting the star now has one contact path or point. Start a new such tile at each change of label in the exterior fans while traversing the boundary. Its consecutive known neighbors are the preceding exterior tile, the successive sectors on its contact path, then the following exterior tile. Include both actual edges through a short tip for an unattached $U,V$, or one contact to the triangle where attached. Reject repeated neighbor hues or the tile's own hue. A contact projects to a forward rim interval of width at most one: its rim vertices belong to one closed arc of that width by diameter, and the successive steps follow the shorter intervals between actual contact vertices.

**Angular inequalities.** The implementation tests the following necessary restrictions.

1. Use the displayed order and widths, including each forced unit width. The two rim steps meeting at $q,r,v$ sum to strictly less than two, since the spoke to $p$ is long and three consecutive long spokes are forbidden. At a trivalent long tip both its rim steps are strictly shorter than one. At a five-valent tip any step to a nontrivalent neighbor has width one; likewise a flanking portion to a nonadjacent vertex at a split path is full by §1. If $x$ or $y$ is five-valent, then $xy$ has width one: at that five-way center $s$ is a short tip whose other two neighbors must be on its unit rim. The same applies to $wz$.
2. Distinct exterior intervals of a common hue have gaps at least one in both cyclic directions. Each exterior contact vertex of non-missing hue $i$ has angular separation at least one from both ends of the central portion of that hue. Exterior occurrences of hue 5 away from $x,y$ must be at least one from both, and similarly away from $w,z$. These comparisons use actual rim points of different tiles.
3. For each spoke, take any limiting direction from $p$ along that spoke and add $90^\circ$, calling the result $\lambda$ in the same angular units. For either incident sector $i$, diameter against its two rim ends gives
$$
                        R_i\le\lambda\le L_i+3 .
$$
For a rim occurrence $K$ of the same hue in an exterior tile, separation gives
$$
                          K-3\le\lambda\le K .
$$
Indeed if $a\to p$ along the spoke, $|a-\mathbf K|\ge1$ implies $a\cdot\mathbf K\le |a|^2/2$. Divide by $|a|$ and pass to the limit. Use the lift $R_i+1\le K\le L_i+5$ supplied by the endpoint distances; no other lift of this interval for $\lambda$ can meet the first one. For successive sectors use the consecutive lifts, adding six to the $A$-side at $q$. The two intervals for the same spoke must intersect in these lifts: each lies between its right end and its left end plus three, and two consecutive portions together with their intervening gap span at most three. Compare each lower bound to each upper bound.
4. Reject a rim vertex if every exterior tile there contains a rim point a unit from it. Such a tile misses the outward radial ray immediately, as do all central tiles. Include the original triangular $U,V$ where present.

The constraints are differences of angles with integer upper bounds, strict or weak. Multiply by 32 and subtract one for a strict bound. There are at most 14 angle variables including the unwrapped end at six. Hence a feasible real system has no negative cycle after scaling: a simple cycle of weight zero cannot contain a strict bound and a positive one has at least 32 units of slack before the strict corrections. Likewise a simple path cannot force a weak integer cutoff after scaling unless the original system already did. This justifies using shortest-path closure both for contradictions and for certifying a forced unit interval in the radial test. The initial finite upper bound 1000 is looser than any scaled full-turn difference.

The counts are 268,275 assignments after the central incidence checks, 47,434 rings with consistent fixed neighbors, and **1,637 angular stars**. No choices of outside endpoints or of free perimeter words were required.

## 3. Tile states

Orient all tile boundaries consistently. A sector record of a $k$-gon rooted at corner zero consists of its hue, ordered edge-neighbor hues $h_j$, and ordered words $P_j$ of additional point hues at the corners. Edge $j$ goes from corner $j$ to $j+1$, indices modulo $k$. The fan at $j$, starting with this tile and going across the outgoing edge first, reads
$$
                    (T,h_j,P_j,h_{j-1}).
$$
Apply the active-edge, unit-mark, nonalternation and trivalent constraints of §1. At each five-valent corner also mark every nonadjacent corner at unit distance. Additionally, across edge $j$, the other tile has different edge-neighbor hues immediately beyond that edge at its two ends. Compare the first letter of $P_j$ (or $h_{j-1}$ if empty) with the last of $P_{j+1}$ (or $h_{j+1}$ if empty). Equality is forbidden.

A tile with no five-valent corner is generated by taking $T=5,\ h_j=j$, and trying all empty or one-letter words at each corner. This gives 170 ordered states after checking. For a tile with a five-valent corner, take the appropriate sector from §2. Keep both orientations, reversing edge order and reversing the order of point hues at each reflected corner. Normalize to $T=5,\ h_j=j$, giving other observed hues the remaining labels by first appearance. This also covers triangles with two available residual names. Every rotation to a five-valent corner must occur in the list of projections rooted at such a corner. Repeatedly remove stars failing this test. The high-star counts go $1637\to1348\to1332$. Take **all** corner rotations of the remaining sectors, not just the five-valent roots. With the low states there are 616 tile states.

## 4. Seams and fan rows

An oriented seam at a vertex carries the entire records of the sector $S$ on one side and its next sector $T$. It crosses the outgoing edge of $S$, which is the incoming edge of $T$. Name this ordered pair by replacing hues in order of first occurrence across both complete records. All edge and point orders, word lengths and coincidences between the two records are retained; a hue absent from both has no identity to record. Reversal at the other endpoint is well-defined: start with $T$ rotated to its last corner, then $S$ rotated to corner one, and rename. Write $\bar b$ for this involution on seam codes. The checker verifies the involution.

At a vertex of valence three or four, normalize the fan's cyclic hue order to $0,1,\ldots,t-1$. Try every sector state with that root valence, in every bijective assignment of residual labels, and advance the root labels cyclically for successive sectors. At the other end of a common edge the two ordered full fans must coincide after moving the second fan's first label to the end. Reject double activation of the edge. Mark the edge long when either adjacent tile marks it; reject two long edges at valence three or opposite long edges at valence four. Enumerate closed walks of length $t$ in these sector transitions. Repeated normalized nodes are allowed. Starting at a least node suffices by cyclic rotation of the fan. The last step must return to the same normalized first sector; the cyclic hue shift has order $t$.

At valence five use the actual complete central fans of §3, including their reflections. These also supply the correct cyclic point-label orders. A row consists of the ordered cyclic list of all the fan's outgoing seam codes. A row can only occur if every code has its reversal in some row. Repeatedly discard unsupported codes in both orientations, then retain one copy of each cyclic row. This gives 7,681 supported seam codes and
$$
               (3642,\ 16164,\ 1039)
$$
rows of valences $3,4,5$, respectively. Renaming each seam separately can forget global hue identifications, but only relaxes the test: the row of every real vertex occurs, and each actual edge still joins reversed codes.

## 5. Why the two boundary walks must survive

A position $x$ in a row denotes an occurrence of a sector with outgoing seam $b(x)$. Write $x^+$ and $x^-$ for the next and previous positions in that row. Let $k(x)$ be the size of its sector tile, read from the first sector of $b(x)$. Rows and positions represent types, and actual vertices may have the same type.

**Coarse graph.** At every position $x$ insert the directed arc
$$
                     \overline{b(x^-)}\longrightarrow b(x).
$$
The two codes are the preceding and following edges of its tile in the tile's boundary order. Thus this arc belongs to a closed walk of length exactly $k(x)$ in the graph. Remove a row if any of its positions fails, and rebuild to stability. This leaves $(1132,4139,89)$ rows.

**Paired endpoint test.** A candidate stitch matches $x,y$ with $b(y)=\overline{b(x)}$. For the tile at $x$, crossing the edge leads to $y^+$ in the opposite fan. In the coarse graph, the consecutive steps on this tile use
$$
         \overline{b(x^-)}\longrightarrow b(x)\longrightarrow b(y^+).
$$
There must be a return walk from $b(y^+)$ to $\overline{b(x^-)}$ of length exactly $k(x)-2$, and likewise with $x,y$ exchanged for the tile on the other side. Require both. Delete rows with an occurrence lacking a stitch and rebuild this test to stability. This leaves $(878,2845,34)$ rows.

**Occurrence graph.** For each candidate stitch surviving the paired endpoint test, insert both arcs
$$
                         x\longrightarrow y^+,\qquad y\longrightarrow x^+ .
$$
The very same edge is on two tile boundaries. Hence both arcs of this particular stitch must have supporting closed walks, of lengths $k(x)$ and $k(y)$ respectively, in this graph. To test the first, the required return length $k(x)-1$ is $2,3$ or $4$. Intersect the distance-$i$ forward set from $y^+$ with the distance-$j$ backward set from $x$, where the exact step counts $(i,j)$ are $(1,1),(2,1),(2,2)$ respectively. Test the other arc in the same way. These are exact walk lengths, not shortest-path distances. No distinctness of positions or rows on these walks is assumed.

Keep a stitch only if both tests pass, remove rows with unsupported positions, and generate candidates afresh on the remaining rows. The four passes give:

| Pass | Candidate stitches | Stitches passing both walks | Remaining rows of valence 3, 4, 5 |
|---:|---:|---:|---:|
| 1 | 31,020 | 23,703 | 800, 2,429, 28 |
| 2 | 26,056 | 20,734 | 699, 2,277, 8 |
| 3 | 24,082 | 19,558 | 678, 2,161, 8 |
| 4 | 23,105 | 18,919 | 644, 2,108, **0** |

Every deletion is necessary: assuming the currently listed rows contain all actual vertex types, actual tile perimeters and actual opposite endpoints witness every required return walk for those rows and stitches. This induction proves that the absence of five-valent rows after four passes excludes every five-valent junction under the stated assumptions.
