# A separated six-hue tiling needs five- or six-valent junctions

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

**Theorem.** Use the [separated tiling hypotheses](separated-trivalent-density.md): a locally finite, face-to-face plane tiling by compact Jordan disks with finite cyclic boundaries of junctions and edges, valences at least three, and single-face intersections. Tile diameters are at most one. Distinct tiles of the same hue are at distance at least one. With at most six hues, write $F_R$ for the tiles meeting a closed radius-$R$ disk and $H_R$ for the junctions of valence at least five in that disk. Then, uniformly in its center,
$$
                 F_R\le 64\,000\,000\,H_R+O(R).
$$
In particular **at least seven hues are necessary if all valences are three or four**, even with arbitrary mixtures of tile sizes and edges having endpoints a unit apart. No smoothness of the boundary or positive-angle assumption is imposed. The constant is deliberately coarse. The theorem does not by itself exclude separated tilings with higher valences, let alone unrestricted point colorings.

The finite proof uses an [exact integer certificate](verify_mixed_low_valence.js) with two types of charge. The first cancels on opposite ends of an edge, the second is nonnegative in total around each entire tile. Checking the latter on closed walks is important: matching endpoint counts alone does not enforce a tile's perimeter length.

## 1. Local states

Complete the palette to six if necessary. By §1 of the linked separated theorem, a tile has at most five edges, with distinct edge-neighbor hues; a match between a point neighbor and an edge neighbor makes that entire edge a unit-circle arc centered at the point of contact. Call the edge active for the tile in this case. It cannot be active for both incident tiles. There are no digons: two neighbors of a digon meet at both endpoints and hence have a common edge joining them; all three tiles would be digons filling both endpoint fans and all their edges, forming a nonempty compact open union.

We first work away from high-valence junctions (valence 5 or 6); the locality radius is specified in §5. Orient all tile boundaries consistently. Give a $k$-sided tile $T$ local hue 5 and its edge neighbors the labels $i=0,\ldots,k-1$ in boundary order, starting with the outgoing edge $x_0x_1$. Other hues get the remaining labels arbitrarily. Indices are modulo $k$. Let $t_i\in\{3,4\}$ be the valence of $x_i$. Its cyclic fan beginning on $T$ and crossing the outgoing edge first is
$$
                 H_i=(5,i,R_i,i-1),
$$
where $R_i$ is empty at valence three and a singleton at valence four. Record $t_0\cdots t_{k-1}$, a tilde, and the singleton labels in order.

Use the following necessary tests, with no assumption that every unit distance is recorded.

* A singleton $c$ at $i$ is in $0,\ldots,4$, distinct from $i,i-1$. If $c<k$, it sponsors edge $c$, making it active for $T$. Mark the two pairs from $x_i$ to $x_c,x_{c+1}$ as unit. No edge has two sponsors, since a nondegenerate arc cannot have two different circle centers. If $c\ge k$, mark the pairs of corners with the same singleton as unit by diameter and separation.
* Across edge $i$, the two neighbors of the opposite tile immediately beyond its common edge with $T$, at its two ends, must have different hues. At $x_i$ the hue is the singleton there if present and otherwise $i-1$; at $x_{i+1}$ it is the singleton there if present and otherwise $i+1$. Indeed these are distinct edge neighbors of the opposite tile. This gives the tests on adjacent rows in the verifier.
* Disjoint marked pairs must alternate in cyclic order. Each marked endpoint is an exposed hull point by the unit disk about its partner. Four such points form a convex quadrangle in boundary order, up to reversal: disjoint boundary arcs cannot join alternating points in the closed convex hull of $T$. This disk crossing fact allows other boundary contacts, by disjoint polygonal approximation with interiors pushed into the hull. The sum of the diagonals strictly exceeds that of either pair of opposite sides by the triangle inequalities at their intersection. Since all distances are at most one, the two unit pairs must be the diagonals.
* At valence three the two incident edges of $T$ cannot both have unit chords. Otherwise all three incident tiles lie in the union of the closed unit disks centered at the other two endpoints. Some direction from the junction has nonpositive dot product with both vectors to the centers, leaving both disks at once. The incident tiles must cover a neighborhood by local finiteness. Exactly the same argument forbids two **opposite** unit-chord edges in a full four-valent fan.

These tests give 170 ordered states for $k=3,4,5$, before applying the full-fan tests.

## 2. Fan matching and bounded pruning

Reindexing at corner $d$ rotates the corner list and subtracts $d$ modulo $k$ on labels below $k$, fixing higher labels. Write $\rho^k_d$ for the label change and $S^{[d]}$ for the state change. A pair key $(S,U,m)$ describes consecutive sectors at $p$, each rooted at $p$, with $m$ mapping $U$'s local labels to $S$'s by actual hues. Let the sizes of the two tiles be $k,l$. Their common edge is edge 0 of $S$ and edge $l-1$ of $U$.

At valence $t=3,4$, a node consists of a state whose $H_0$ has length $t$ and a permutation $\pi$ sending $H_0$ in order to $0,\ldots,t-1$. Include all ways of naming missing colors. Let $\sigma$ advance those first $t$ colors cyclically and fix the rest. For successive nodes $(S,\pi),(U,\tau)$, use $\pi,\sigma\tau$ as temporary names. Require
$$
         \pi H_1(S) = \operatorname{shiftLeft}_1(\sigma\tau H_{l-1}(U)).
$$
At the other endpoint the first list begins at $S$ and ends at $U$; the second starts at $U$, then $S$. Reject simultaneous activity on the shared edge. Give this directed transition key $m=\pi^{-1}\sigma\tau$ together with the two states. The reverse pair, viewed at the other endpoint, has key
$$
   \bigl(U^{[l-1]}, S^{[1]},\rho^l_{l-1}m^{-1}\rho^k_{k-1}\bigr).
$$
The rightmost factor undoes the change to $S^{[1]}$; the leftmost reindexes $U$. The verifier checks involution.

An actual fan yields a closed walk of length $t$: normalize its hues to the temporary names and compose sector $j$'s map with $\sigma^{-j}$ to get the corresponding node. The common shift between successive sectors leaves the pair keys unchanged and $\sigma^t=1$.

Initially all 4590 raw keys are alive. Four times, keep exactly those occurring on closed walks of length $t$ all of whose keys and reverse keys were alive in the preceding round. The counts are 4183, 3800, 3774, 3774. Enumerating from a least node covers every walk up to rotation, including walks with repeated nodes. No geometric filter in §3 is needed for this pruning.

For the final table, encode a pair by traversing both tiles starting along the common edge from $p$, thus reversing the second boundary. For each, write its hue, the edge-neighbor hues, then the corner rows, delimiting them as in the verifier. Use common labels and canonically rename hues by first appearance. This forgets arbitrary unused hue names and leaves 3167 codes. Write $\bar b$ for the reverse of a code $b$, and $I(b)$ for the first tile's state word minimized over cyclic reindexing and renaming of unused labels. The verifier checks both are well-defined.

## 3. Wide sectors, including degenerate-angle issues

At the final walk around a vertex $p$, reject two opposite marked unit chords at valence four. Count a sector of a tile $T$ as **wide** in either case below; write $q,r$ for its two neighboring corners.

1. Both boundary edges at $p$ are active for $T$. Their two centers $c,d$ in $T$ are distinct because each corner has at most one singleton. They are a unit from $p$, and $|c-d|\le1$.
2. Both edges are active for their respective **other** tiles, and $T$ has a corner $y$ marked a unit from each of $p,q,r$. The two actual centers are then $c=p+q-y$, $d=p+r-y$. Indeed the two possible unit centers for the first edge's endpoints are $y$ and $p+q-y$; the former is impossible since the sponsoring corner belongs to the other tile, which intersects $T$ only along the shared edge, and $y$ is a different corner of $T$. Likewise for the second. Thus $c\ne d$, both a unit from $p$, and $|c-d|=|q-r|\le1$.

In case 1 the sector lies inside both closed unit disks about $c,d$ by diameter. In case 2 it lies outside both open disks by separation: each sponsor lies on a tile matching the hue of $T$ and distinct from it. The angle $\theta$ between the center vectors at $p$ satisfies $0<\theta\le60^\circ$. Both bounding edge germs are actual circular arcs with transverse tangent lines. Of the two possible sectors between their tangent rays, the one compatible with the two disk inequalities is the wedge of angle $180^\circ-\theta$: each boundary ray must be in the other disk's permitted tangent half-plane, and the complementary sector would enter a forbidden half-plane. Equivalently intersect with small circles about $p$ and take the limit of the angular lengths on the $T$ side. The Jordan boundary near $p$ consists just of those two arcs, so there is no additional branch of $T$ to consider. Thus every counted sector has limiting angle at least $120^\circ$. The uncounted sectors need not have tangents or positive angles. The counted angles sum to at most $360^\circ$ by disjointness of interiors.

A case 1 sector of a $44444\text{~}23401$ tile in the rooted notation has strictly more than $120^\circ$: its centers are $x_3,x_2$, whose distance cannot be one because $x_1,x_4$ are already marked and these pairs would not alternate. Reject four wide sectors and three wide sectors with at least one such strict sector. This leaves 11,818 code walks up to cyclic rotation. No sufficiency of these tests is assumed.

## 4. Integer charge certificate

Write $w=(b_0,\ldots,b_{t-1})$ for the pair codes of a fan in order. Sector $j$ uses $a=\overline{b_{j-1}}$, $b=b_j$. These are the pair codes starting on that same tile at the preceding corner and at the current corner: reversal moves to the other end of its incoming edge. In particular $I(a)=I(b)$. As we follow any whole tile, the ordered transitions $(a,b)$ form a closed walk of length $k$.

The verifier stores signed base-36 integers with absolute value at most $B=1\,100\,000\,000$. Its first entry is $C=14\,117\,626$. Number the canonical codes in the deterministic order of creation in the script. For $b<\bar b$ take $e(b)$ from its table slot, set $e(\bar b)=-e(b)$, and use zero on self-reversals. For just the four first-face orbits in the table below take $f(a,b)$ in order of first occurrence of each transition in the fan rows for that orbit. Other orbits have $f=0$.

For each of those four orbits form a directed graph of all its occurring transitions. Check every closed walk of the first tile's length, starting at a least code (ties permitted), with no restriction on repeated codes. The following are the exact counts and minima of the sum of $f$.

| Orbit | Transitions | Walks | Minimum |
|---|---:|---:|---:|
| 33334~1 | 1248 | 4530 | 13 |
| 33344~01 | 1156 | 8828 | 14 |
| 33434~41 | 990 | 6438 | 14 |
| 34344~301 | 721 | 8154 | 13 |

Consequently $f$ has nonnegative sum around each whole tile whose corners qualify. Set $M=10^7$ and
$$
        d(p)=\sum_{T\ni p}\left(60-\frac{120}{t(p)}-\frac{120}{k(T)}\right).
$$
For every fan row the verifier checks
$$
             C+\sum_j \left[e(b_j)+f(\overline{b_{j-1}},b_j)\right]
                  \le -M d(p).
$$
The least slack is 8. All sums checked are exact integers well below $2^{53}$; no numerical solver is needed for verification.

## 5. Locality and summation

Call a junction good when its distance to every junction of valence at least five is greater than 10. Initial raw keys at a junction more than one away from high valences are present, since both incident tiles have diameter at most one. Each pruning round costs at most one more unit: the actual walk there witnesses survival if all its codes and the codes rooted at the opposite endpoints survived the preceding round. Thus after four rounds all needed keys and reverses exist at good vertices, and all tests in §§1–3 apply. In particular the wide-sector argument uses only low-valence corners of the incident tiles. The inequality in §4 holds at every good junction, and the perimeter check applies when all corners of a tile are good.

Let $V_R$ count all junctions in the disk, $J_R$ the ones there that are not good. The packing and connected-complex estimate of §5 of the linked separated theorem gives
$$
                    \sum_{p\text{ in disk}} d(p)\ge -O(R).
$$
Indeed on summing over all corners of each tile meeting the disk one gets twice its charge $D(T)=30\sum_i(1-2/t_i)-60$, whose sum is bounded below by $-60-30 E_b$ with $E_b=O(R)$. Changing from those corners to junctions inside costs $O(R)$ by the same fixed-width annulus bound. Also $d(p)\le96$ at all junctions, by $t\le6,\ k\le5$.

Sum the certificate over good junctions in the disk. Edge charges cancel except at most $6J_R+O(R)$ incidences adjoining a bad junction or the disk exterior. Perimeter sums are nonnegative except for incomplete tiles. Each bad junction accounts for at most six such tiles, each with at most four counted corners; the disk boundary again costs $O(R)$. Hence
$$
   C V_R\le (C+96M+30B)J_R+O(R),\qquad
   V_R\le 2407 J_R+O(R).
$$
A radius-ten disk meets at most $6(2\cdot10+1)^2$ tiles: choose a representative in the disk from each, then pack disjoint open disks of radius $1/2$ within each hue. Each tile has at most five corners, so $J_R\le 13230 H_R+O(R)$, allowing for the radius-ten boundary annulus. Finally $F_R\le 2 V_R+O(R)$ by the incidence counts $k\ge3,\ t\le6$. Combining gives the claimed constant, since $2\cdot2407\cdot13230=63\,689\,220$. As $F_R\ge\pi R^2$ by area, high-valence junctions have positive lower number density uniformly in the disk center.
