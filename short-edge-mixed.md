# A positive density of edges with a third common hue

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Use the [separated tiling hypotheses](separated-trivalent-density.md), with arbitrary mixtures of face sizes: a locally finite face-to-face plane tiling by compact Jordan disks with single-face intersections, tile diameters at most one and distinct same-hue tiles at distance at least one. No regularity of arcs or labeling periodicity is imposed.

For an edge $pq$, the stars at its endpoints have the two incident tile hues in common. Call the edge **saturated** if the stars share at least one further hue. Count by $L_R$ the saturated edges meeting a closed disk of radius $R$ and by $F_R$ the tiles meeting it.

**Theorem.** With at most six hues,
$$
                      F_R\le 7760 L_R+O(R)
$$
uniformly in the center and with an absolute implied constant. Each saturated edge has endpoint distance exactly one. In particular if every edge has chord shorter than one, at least seven hues are necessary. The same holds for zero lower area density of saturated edges. In periodic geometry one can in particular replace $L_R$ on the right by all edges with unit chords, giving $F\le7760 L$ per period with $L$ counting such edges and no periodicity requirement on the labels. The constant is not intended to be sharp.

Short edge chords are compatible with unit diagonals and with true unit arcs. This argument does not exclude all tilings having unit chords. It does not require every tile to be pentagonal, nor does it exclude nearby same-hue tiles without a separation hypothesis. The [ordinary sufficient conditions](trivalent-density-ordinary.md) provide several tests ensuring separation.

## 1. Good faces and vertex sectors

Assume at most six hues, completing the palette to six if needed. Recall §1 of the linked separated theorem. At any junction the incident tiles all have different hues, so the valence is at most six. A tile has at most five edges, with edge neighbors of distinct hues. If a point neighbor has the hue of an edge neighbor, that edge is active: all its points lie on the unit circle about the point of contact. No edge is active on both sides.

There are no digons here. If $T$ had two edges with the same pair of endpoints, its two different edge neighbors would meet at both endpoints and hence share a whole edge with these endpoints. Both neighbors are then digons as well. The three cyclic sectors are pairwise adjacent at each endpoint and fill its fan; all edges are internal. Their union would be both compact and open in the plane.

A third common hue at the ends of an edge must come from **different** tiles, since no third tile contains both endpoints by the single-face condition and the absence of digons. So their separation and the edge's incident tile diameter force the endpoints to be a unit apart.

Call a face good if none of its edges is saturated. Orient all boundaries consistently. Number its $k$ corners $x_i$ cyclically, labeling the face 5 and the neighbor across $x_ix_{i+1}$ by $i$, in local hue names. At $x_i$ store the cyclic list $H_i=(5,i,R_i,i-1)$, starting at the face and crossing its outgoing edge first. The intermediate list $R_i$ records point neighbors. Indices of corners and edges are modulo $k$.

If a match from $R_i$ to an edge neighbor had an endpoint adjacent to $x_i$, then across the connecting boundary edge the two endpoints would share this third hue. This is forbidden in a good face. Thus:

* A triangle has $R_i$ any ordered subset of the two unused hues 3 and 4.
* A quadrangle has $R_i$ empty or just the unused hue 4.
* A pentagon has $R_i$ empty or just $i+2$, matching the opposite edge.

Here “unused” refers only to the edge neighbors and face itself. Keep the lists for which every consecutive pair of fans has exactly two hues in common. This yields 58 local states, including the valence-five possibility on triangles. Valence six cannot occur on a good face. At a junction with all faces good, all these conditions apply simultaneously.

## 2. A directed edge charge

The [integer verifier and weight table](verify_short_edge_mixed.js) are the finite certificate. We specify the charge intrinsically so its cancellation on internal edges is explicit.

For an oriented edge $p\to q$ whose two incident tiles are good, traverse **each** incident tile boundary starting at $p$ along that edge toward $q$. Record its word of corner degrees $d$, and its word $h$ of actual neighbor hues along the edges in the same order. For one ordering $A,B$ of the two tiles, form the string consisting of the degree words $d_A,d_B$ separated by a hyphen, an underscore, and the following digits: for each entry of $h_B$ after the first, write its zero-based index in $h_A$, or 9 if absent. Take the lexicographically smaller of the strings from the two tile orders. Call this code $x$ and compute $y$ likewise from $q\to p$. Reversal changes a degree word to the second digit, the first digit, then the remaining digits reversed; a hue word retains its first entry and reverses the tail.

If $x<y$, use the table entry for $x|y$; if $y<x$, use minus the entry for $y|x$; if equal, use zero. Unlisted entries are zero. Also set the charge to zero on any edge with a bad incident face. This charge $w(p,q)$ is antisymmetric and bounded in absolute value by 97.

For a junction of valence $t$, write
$$
  B(p)=\sum_{T\ni p}\left(120-\frac{240}{t}-\frac{240}{k(T)}\right).
$$
Our local claim at a junction incident only to good tiles is
$$
                   \sum_{pq} w(p,q)-B(p)\ge2,                 \tag{1}
$$
summing over the outgoing edges.

## 3. Verification of the local claim

Normalize the $t$ hues at $p$ to $0,\ldots,t-1$ in fan order. For a sector state anchored at corner 0, take every relabeling of its six labels sending $H_0$ to that list in order. A state with such a relabeling is a node. Let the advance permutation add one cyclically on the first $t$ hues and fix the remaining ones.

Two successive sectors are placed via the first node's labeling and the second node's labeling followed by advance. The common edge is the first tile's edge 0 and the second tile's last edge. The first tile's fan $H_1$ at its other endpoint must equal the second tile's last fan shifted left once, in these common hue names: the first list begins on the first tile and ends on the second, while the second starts on the second and continues onto the first. Reject simultaneous activity: in a good pentagon, edge 0 is active exactly for a four-valent corner 3, using the orientation starting with that edge, and good smaller tiles have no active edges. Each retained transition contributes the edge charge of §2 less the first sector's summand in $B(p)$.

Any real fan gives a closed walk of length $t$ in this graph, by composing the labeling of sector $j$ with inverse advance $j$ times to define its node. Consecutive nodes use the same common relabeling of the true two sectors, which cannot change the charge. Advance to the $t$-th power is the identity. We need no converse. Exhausting all starting nodes and all closed walks of length $t$, the verifier gives:

| Valence | Nodes | Transitions | Closed walks | Minimum total |
|---|---:|---:|---:|---:|
| 3 | 192 | 3984 | 7884 | 2 |
| 4 | 48 | 528 | 15696 | 2 |
| 5 | 2 | 4 | 32 | 40 |

All local arithmetic is integral. The table entries, found by a finite linear inequality search, need no solver to verify. This proves (1).

## 4. Summation and uniformity

Let $V_R$ count all junctions in the disk and $J_R$ those there incident to a bad face. At a bad junction there are at most six terms of each kind, and a sector in $B(p)$ is at most 32. So the left side of (1) is always at least $-6(97+32)=-774$.

The width-one boundary estimate of §5 of the linked separated theorem bounds the number of tiles, edges and junctions meeting a fixed-width boundary annulus by $O(R)$. Thus the outgoing charges at junctions inside the disk sum to at most $O(R)$ by cancellation. Also $\sum_{p}B(p)\ge-O(R)$ there: counting instead all corners of tiles meeting the disk changes the sum by $O(R)$, and the sum on each tile is $4D(T)$ in that theorem, where $\sum D(T)\ge-60-30E_b$ and $E_b=O(R)$.

Consequently $2V_R\le776J_R+O(R)$. Each bad junction lies on one of the two faces of a saturated edge within distance one. Thus $J_R\le10L_R+O(R)$, again allowing for the annulus. Counting at least three corners per tile and at most six tiles per junction gives $F_R\le2V_R+O(R)$, proving the theorem. Since $F_R\ge\pi R^2$ this gives a positive lower number density of saturated edges per unit area. The periodic assertion follows by fundamental-region counts for tiles and geometric unit-chord edges.
