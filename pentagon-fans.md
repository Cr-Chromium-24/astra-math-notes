# Seven hues are necessary for separated pentagonal tilings

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

**Theorem.** Let the plane be tiled face-to-face by compact Jordan disks as in the [separated trivalent-density theorem](separated-trivalent-density.md), with local finiteness and single-face intersections. Assume that each tile has **five junctions**, each tile has diameter at most one, and distinct tiles of the same hue are at distance at least one. Then at least seven hues are needed. The edges can be arbitrary Jordan arcs. We allow equality in both metric hypotheses, including edges whose endpoints are a unit apart. No angle or periodicity assumption is used.

This is a multi-tile obstruction. It does not exclude all mixtures of face sizes, repeated contacts between pairs of faces, or near pairs of distinct same-hue tiles. The [ordinary-color tests](trivalent-density-ordinary.md) give sufficient hypotheses for the two metric bounds in ordinary open-face colorings. For comparison, strict metric bounds occur in [Thomassen's nice-coloring setting](https://doi.org/10.1080/00029890.1999.12005130); see also [the discussion of nice tilings](https://doi.org/10.1007/s00454-025-00736-3). Here unit-circle arcs are crucial, unlike the finite-intersection condition of [Sokolov and Voronov, Theorem 1](https://doi.org/10.1016/j.disc.2026.115321).

The finite part is certified by [a standalone exact JavaScript verifier](verify_pentagon_fans.js). We describe the full enumeration, including which way the two views of an edge are matched.

## 1. A tile state

Suppose at most six hues suffice. Use §1 of the linked separated theorem. A pentagon $T$ has five edge neighbors of different hues, so all six hues are used. Every point neighbor of $T$ matches an edge neighbor in hue, making the corresponding full edge an active unit arc centered at that point of contact. Each edge gets at most one such match. No edge is active for both incident tiles.

Number the corners $x_0,\ldots,x_4$ cyclically, with one orientation fixed across the plane. Give $T$ the local label 5, and its neighbor across $x_i x_{i+1}$ the local label $i$ (indices modulo five). The notation for an edge specifies endpoints, not a straight segment. Write $R_i$ for the ordered list of point-neighbor labels at $x_i$, so that
$$
             H_i=(5,i,R_i,i-1)
$$
is the cyclic fan of all incident tile labels, read starting at $T$ and crossing its outgoing edge first. This convention gives the same cyclic direction at every junction. The fan has $3+|R_i|$ labels.

A state consists of the five rows $R_i$. They use only labels 0 through 4, never repeating a label anywhere among the rows, and $R_i$ omits $i,i-1$. If $h\in R_i$, the edge with label $h$ is active and $x_i$ is at unit distance from $x_h,x_{h+1}$. Mark these two pairs as forced, with no exclusion of additional unit distances.

**Order test.** Two disjoint forced pairs must alternate on the boundary of $T$. Indeed, the four endpoints are all extreme points of the convex hull of $T$: at each endpoint the disk of radius one about its partner supplies a strict supporting line. They form a convex quadrangle; the two unit pairs must be diagonals because the sum of diagonals strictly exceeds that of either pair of opposite sides, by the triangle inequalities at their intersection. Also the boundary order of the four extreme points agrees, up to reversal, with their hull order. Otherwise the Jordan boundary would contain disjoint arcs joining two alternating pairs in the closed convex hull, impossible by the disk crossing lemma. For clarity, that lemma applies even if the arcs touch the hull elsewhere: approximate them by disjoint polygonal paths with the same endpoints and all other points in the interior, using the positive distance between the compact arcs and convexity, then erase loops and use Jordan separation.

Enumeration of all ordered rows passing this test gives **472** states. No symmetry quotient is taken. Cyclic relabeling to make $x_d$ the first corner rotates the rows by $d$, subtracts $d$ from the labels modulo five, and fixes label 5. Denote this label operation by $\rho_d$ and the resulting state by $S^{[d]}$.

## 2. Encoded adjacent pairs

Consider successive sectors occupied by tiles with states $S,U$ around a junction $p$. In each tile independently put $p=x_0$. The common edge is edge 0 of $S$ and edge 4 of $U$. Its other endpoint $q$ is corner 1 of $S$ and corner 4 of $U$. Write $m$ for the bijection from the local labels of $U$ to those of $S$ induced by actual hues. A pair key is $(S,U,m)$.

At a junction of valence $t$ we use temporary colors $0,\ldots,t-1$ for the sectors in cyclic order, and $t,\ldots,5$ for the missing colors in arbitrary order. A node consists of a state with first fan of length $t$, together with a map $\pi$ from its labels to those temporary colors taking its first fan, in order, to $0,\ldots,t-1$. Include all permutations on the missing colors. Let $\sigma$ advance the first $t$ colors cyclically and fix the rest.

To place a node $(S,\pi)$ followed by $(U,\tau)$, assign the second node the colors $\sigma\tau$, putting its own hue at position 1. Their fans at $p$ now agree. For the fans at $q$ require
$$
       \pi H_1(S) = \operatorname{shiftLeft}_1\bigl(\sigma\tau H_4(U)\bigr).
$$
Indeed $H_1(S)$ starts on $S$ and ends on $U$, while $H_4(U)$ starts on $U$ and continues onto $S$. Also reject simultaneous activity on edges 0 of $S$ and 4 of $U$. Each remaining transition is a directed arc carrying the pair key with $m=\pi^{-1}\sigma\tau$. Multiple arcs can have the same key. There are **23623** keys initially.

From the other endpoint the order of the two sectors along the shared edge reverses. Reindexing the two tiles at $q$ gives precisely
$$
        (U^{[4]}, S^{[1]},\ \rho_4\,m^{-1}\rho_4).
$$
The rightmost $\rho_4$ undoes $\rho_1$ on the old $S$ labels, and the leftmost applies the new $U$ numbering. The verifier checks presence of the reverse and involution on every key.

## 3. Fan pruning

All keys start alive. Repeat the following simultaneous deletion until stable:

1. Use only arcs whose key and reverse key are both alive. In each valence-$t$ block retain a key provisionally if some arc carrying it is on a closed directed walk of length exactly $t$. This is checked by reachability in exactly $t-1$ steps from its target to its source. No distinct-node constraint is needed.
2. Mark as seen each state at the source of such an arc. A state is possible only if **all five** of its cyclic reindexings are seen. Keep only provisionally retained keys both of whose states are possible.

No key realized by an actual tiling is lost. At any vertex use the same temporary hue names throughout. For sector $j$ compose its actual label map with $\sigma^{-j}$ to make a node; successive nodes then pass the stated test, including the return to sector zero, since $\sigma^t$ is the identity. These walks and the corresponding walks at the other endpoints witness step 1. The five actual corners witness step 2, giving the induction.

Running the verifier in Node.js gives the following remaining key counts after the initial 23623:
$$
  2964,\ 1057,\ 504,\ 246,\ 145,\ 121,\ 83,\ 78,\ 63,\ 32,\ 32.
$$
The surviving first states split as follows. The script checks the degree profiles, forced long edge, and neighbor condition against the final keys.

| Type | Four-valent corners | Number of states | Necessary condition |
|---|---|---:|---|
| 0 | none | 1 | |
| 1 | one | 5 | |
| A | two adjacent | 5 | Their joining edge has endpoints a unit apart. |
| B | two nonadjacent | 5 | At least three edges must have type 1 neighbors. |

All other corners are trivalent. For the final test on B, inspect keys starting on each cyclic reindexing: an outgoing edge is counted if every possible second state has just one four-valent corner.

## 4. A saturation obstruction and the plane count

At a four-valent junction $p$, two opposite incident edges cannot both have endpoints at distance one. Otherwise the two closed unit disks centered at their other endpoints would contain all four incident tiles between them: each tile contains one of those endpoints and has diameter at most one. But a direction from $p$ making nonpositive dot product with both endpoint vectors leaves both disks immediately. Local finiteness ensures the tiles at $p$ must cover a whole neighborhood.

Thus not all four incident tiles can be A. Indeed each would have exactly one edge from $p$ to a four-valent neighbor; such an edge is shared by two sectors and forced long by type A. Covering the four sectors once in this way requires two opposite long edges.

Take the tiles meeting a closed radius-$R$ disk, with counts $N_0,N_1,N_A,N_B$. Write $E_b$ for the boundary edge count, $O(R)$ uniformly as in §5 of the separated theorem. The same connected-complex bound there gives $\sum D\ge-60-30E_b$, with $D=-10,-5,0,0$ respectively. Hence $10N_0+5N_1=O(R)$. By the type B condition $3N_B\le5N_1+E_b$. At any four-valent junction there are at most three A incidences per non-A incidence. Summing at junctions inside the disk and accounting for the width-one boundary annulus gives
$$
            2N_A \ \le\ 3(N_1+2N_B)+O(R).
$$
The annulus costs $O(R)$ by the same packing used for $E_b$. All four counts are therefore $O(R)$, contradicting the area requirement $F_R\ge\pi R^2$.
