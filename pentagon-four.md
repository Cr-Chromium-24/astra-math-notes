# A compulsory pentagon with a four-valent corner

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra and independently checked within the project; not peer reviewed.*

Use the hypotheses and notation of the [separated trivalent-density theorem](separated-trivalent-density.md): a locally finite face-to-face plane tiling by compact Jordan disks of diameter at most one, with distinct tiles of any one hue at distance at least one. In particular the intersections are single faces, not multiple contacts. Boundary angles need not exist. A pentagon here is a cell with five junctions, not necessarily a straight polygon.

**Theorem.** If there are at most six hues, let $P_R$ count the tiles meeting a closed radius-$R$ disk that are pentagons with at least one four-valent junction. With $F_R$ counting all tiles meeting it,
$$
             4F_R\le 379P_R+O(R).
$$
The constant is absolute and uniform in the disk center. Thus such pentagons have positive lower number density per unit area, since $F_R\ge\pi R^2$. In periodic geometry, $4F\le379P$ per period even for aperiodic labels.

In particular, at least seven hues are needed if all faces have at most four corners, **regardless of vertex valences**, or if there are no four-valent junctions. The [ordinary-color sufficient tests](trivalent-density-ordinary.md) for separation also apply. The conclusion does not exclude six hues for all separated tilings or for the unrestricted plane.

## 1. Two local tests

We use §1 of the separated theorem: all edge neighbors of a tile have different hues, so its number $k$ of corners is at most five. A hue appearing on such a neighbor can occur among point neighbors of the tile at most once; in that case the corresponding edge is active, lying on the unit circle centered at the matching corner. No edge is active on both sides. A remaining hue occurs among point neighbors at most three times, at pairwise unit distances.

Consider tile $T$ with at least three corners and an edge $uv$ with other tile $U$. At each endpoint, follow the cyclic order from $T$ to $U$ the long way, through all other tiles at the junction. The last tile before $U$ on each of these two lists is an edge neighbor of $U$. Those two last tiles are distinct: otherwise a third tile would meet $T$ at both $u,v$, forcing a second common edge with those endpoints, impossible for this boundary cycle. Hence their hues differ. For example this forbids a repeat on the two point neighbors at consecutive four-valent corners.

Let $c(uv)$ be the size of the intersection of the two endpoint hue sets with the hues of $T,U$ deleted. This number is the same from either side. If it is positive, two distinct same-hue tiles contain $u,v$ respectively, by the same intersection argument, so $|u-v|=1$.

No trivalent junction $u$ can have two incident edges $uv,uw$ with both endpoint distances one. Every tile at $u$ would contain $v$ or $w$, so their union would be contained in the union of the two closed unit disks about $v,w$. But from $u$ a nonzero direction with nonpositive dot product against both $v-u,w-u$ immediately leaves both disks. This contradicts coverage of a neighborhood of $u$ by its incident tiles, from local finiteness. In particular at a trivalent corner of $T$ the two incident edges cannot both have positive $c$.

## 2. A signed local charge

Write $s\le t$ for the sorted endpoint valences of an edge. Use the following weights indexed by the three digits $s,t,c$, with **all unlisted weights zero**.

| Index | 330 | 340 | 350 | 440 | 441 | 451 | 452 | 462 | 552 | 553 | 664 |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|---:|
| Weight | 46 | 99 | 122 | 45 | 55 | 108 | 144 | 57 | 77 | 87 | 2 |

Let $C(T)$ sum the weights positively on edges active for $T$, negatively otherwise. Put $D(T)=30(\sum_i(1-2/t_i)-2)$, with $t_i$ the valence at corner $i$. Let $I(T)$ indicate a pentagon with a four-valent corner. Our local claim is
$$
                  C(T)-40D(T)\ge 4-379I(T).
$$
A digon has $D\le-20$ and $C\ge-288$. For the remaining cases the companion [integer verifier](verify_pentagon_four.js) is an exhaustive finite proof. Details of the enumeration follow.

Number the corners from zero cyclically and give the neighbor on edge $i,i+1$ hue $i$, by permuting labels. The five hues other than the tile's own are numbered zero through four, allowing absent hues. At corner $i$, list the other neighbors in order from the preceding edge neighbor to the following one, going around the sector outside $T$. The row of intermediate point-neighbor hues is any ordered subset of the three hues other than $i-1,i$, with the global multiplicity bounds in §1. Its length plus three is $t_i$. This recursion includes every actual local arrangement; no realizability converse is needed.

For edge $i$, delete its label from the two full lists. Reject equal last entries next to the deleted label by §1, and use the size of the common label set for $c$. Check the trivalent test. Also join corners forced to be at unit distance: from a sponsor to both endpoints of its active edge and between corners carrying point neighbors of the same unused hue. Reject two vertices with two common neighbors in this graph. Indeed those neighbors would be at distance $\sqrt{4-d^2}>1$ from each other, where $d\le1$ is the first pair's distance.

Running the verifier in Node.js gives, without quotienting by symmetry:

| $k$ | Kept rows of lists | Of these special | Minimum ordinary score $C-40D$ | Minimum special score |
|---|---:|---:|---:|---:|
| 3 | 1712 | 0 | 6 | — |
| 4 | 1127 | 0 | 4 | — |
| 5 | 477 | 416 | 4 | −375 |

## 3. Summation

For all selected tiles meeting the disk, the connected-complex calculation in §5 of the linked separated theorem gives $\sum D\ge-60-30E_b$, where $E_b=O(R)$ counts boundary edges. Since an interior edge contributes at most zero between its two sides and each weight is at most 144, $\sum C\le144E_b$. Thus $4F_R-379P_R\le 2400+1344E_b$. Boundary packing as in the same section gives the stated uniform and periodic consequences.

Finally, at any four-valent corner of one of these pentagons the only point neighbor must match an edge hue, since all five other hues are already on edge neighbors. Thus there is a whole active unit arc on that pentagon centered at that four-valent corner.
