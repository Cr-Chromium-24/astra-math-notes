# Arbitrary rows in the disjoint three-plus-three double-cover family

## Result

Use the exact rational double cover with base hexagon $H$, horizontal center step $A$, second center step $B$, and relative layer shift $s=(5A-B)/2$ from [the A,2B-equivariance note](parts-odd-even-equivariant.md). In the two layers, label each physical tile by a member of one of two disjoint three-element palettes, one palette per layer. Suppose translation by $A$ acts on each palette by a 3-cycle, but allow the tile labels in different rows to be chosen independently in both layers. Then **no choice of the row sequences allows a proper unit-distance selector**. At a point in the strict intersection of its two parent tiles, the selector may choose either offered tile label; it need not have any period, symmetry or measurability.

This is not a result for unrestricted $A$-equivariant assignments with shared palettes or other horizontal permutations. It does not give a conclusion about six colors for the plane.

## Staggered coordinates

Put $d=(B-A)/2$. The tile centered at $iA+jB+\ell s$ also has center $kA+nd$, where

$$
n=2j-\ell,\qquad k=i+j+2\ell.
$$

The physical layer is $n\bmod2$, and translation by $d$ shifts the staggered row index by one. Each palette can be independently identified with $\mathbb Z/3$ so that horizontal translation adds $1$. Write $a_n\in\mathbb Z/3$ for the label of the tile centered at $nd$, in that row’s own palette. The tile $kA+nd+H$ offers the pair $(n\bmod2,k+a_n\bmod3)$, with the first coordinate identifying the palette. The original horizontal equivariance thus allows an entirely arbitrary bi-infinite word $(a_n)_{n\in\mathbb Z}$.

Let $e_n=a_{n+2}-a_n\bmod3$. A window of $N$ successive staggered rows is determined, up to independent palette rotations, by its $N-2$ successive increments. The first two residues may therefore be set to zero when checking a finite window. Translation by $td$ carries every strict parent and every unit edge to another strict parent and unit edge, and may swap the layer palettes. Such a swap only renames outputs. Thus any forbidden increment word really is forbidden everywhere in a bi-infinite row sequence.

## Twenty finite constraints

The file [parts-arbitrary-disjoint-rows.cert](parts-arbitrary-disjoint-rows.cert) gives nineteen forbidden words of three increments and one of five increments. Each record is completely local: it contains two implication paths in the exact unit-distance graph on oblique coordinates

$$
(x,y)\mapsto \bigl((x+y/2)/7,\sqrt3\,y/14\bigr).
$$

Each literal $(x,y,\ell)$ means that the point chose its layer-$\ell$ parent. If the two points are at unit distance and have equal labels for the two specified parent choices, then choosing the first parent forbids choosing the second, forcing the opposite choice there. All parent incidences in these records are strict. The paths force a literal and its negation from each other, so a selector cannot exist on that finite set. Verification uses exact rational signs in $\mathbb Q(\sqrt3)$; neither the discovery chart nor its solver is trusted.

The eight three-increment words not listed are

$$
010,\ 012,\ 112,\ 122,\ 210,\ 211,\ 212,\ 221.
$$

View a three-letter word as a directed edge between its two-letter prefix and suffix. The edges $010,210$ have no continuation after state $10$, and $012$ has no predecessor before state $01$. None belongs to a bi-infinite walk. The remaining graph is the four-cycle given by $112,122,221,211$, plus the edge $212$. The latter can only be preceded by $221$ and followed by $122$, so it would force the five-increment word $22122$. That word is the twentieth recorded obstruction. Its witness has just thirteen points and is inclusion-minimal under point deletion for this prescribed word; no minimum over all possible gadgets is asserted.

We are left with only the four-cycle. Therefore for all $n$,

$$
e_{n+2}=-e_n\pmod3,\qquad a_{n+4}=a_n\pmod3.
$$

The tile labels are fixed by translation by $4d=2B-2A$. As translation by $A$ already acts by a common permutation, translation by $2B$ now acts by its square. This meets the exact [A,2B-equivariance obstruction](parts-odd-even-equivariant.md), which did not impose any periodicity on the selector. It gives the contradiction.

## Replay and a general recurrence for other palettes

Keep the certificate next to [verify_parts_arbitrary_disjoint_rows.py](verify_parts_arbitrary_disjoint_rows.py), and run:

```sh
python3 -B verify_parts_arbitrary_disjoint_rows.py
```

The checker validates strict parent memberships, all unit implications, the finite recurrence, and a valid finite selector after deletion of each of the final gadget's thirteen points. The final application of the previously proved theorem can also be replayed using [its separate checker and certificate](parts-odd-even-equivariant.md).

For any horizontal color permutation $\sigma$ on at most six outputs, the staggered coordinate model still applies; the row color is $\sigma^k(a_n)$, no longer necessarily in a disjoint palette. A general necessary rule is

$$
\left|\operatorname{Orb}_\sigma(a_n)\cup\operatorname{Orb}_\sigma(a_{n+1})\right|\ge3,
\qquad
\left|\bigcup_{j=0}^{3}\operatorname{Orb}_\sigma(a_{n+j})\right|\ge4.
$$

Indeed the row heights are $h n$, $h=.3933525$, and the maximum relative tile height is $t=.474073$; the strip $(nh+t-h,nh+kh-t)$ in the vertical coordinate uses only the $k$ indicated rows as possible parents. Its width $(k+1)h-2t$ is $.2319115$ for $k=2$, and $1.0186165$ for $k=4$. It suffices to put finite three- and four-chromatic unit graphs in those respective strips. No edge of $H$ is horizontal, so a generic horizontal translate of either finite graph keeps all vertices strictly off seams.

For the two-row strip, take 64 successive unit forward steps $(63/64,\pm\sqrt{127}/64)$ alternating signs, then 63 unit steps horizontally back. This gives a 127-cycle of height $\sqrt{127}/64<.2319115$. For the four-row strip, the triangular ladder on bottom points $(j,0)$, $0\le j\le3$, and top points $(j+1/2,\sqrt3/2)$, $0\le j\le2$, forces equality of its two extreme bottom labels in any proper three-coloring (propagate over its five successive triangles). Use copies tilted through $\theta$ and $-\theta$ in succession and then two backwards horizontal copies, reflected through a vertical line so their top vertices remain above the bottom row. The net forced equality is across horizontal distance $6(1-\cos\theta)=1/256$, choosing $\cos\theta=1535/1536$. The gadget lies in a strip of height at most $\sqrt3/2+3\sin\theta<1.0186165$. Concatenating 256 copies would force equal colors at a true unit pair. In particular $\sigma=\mathrm{id}$ is excluded outright; for one transposition, rows must alternate between its moving two-element orbit and fixed labels, with successive fixed labels different. The other shared/mixed orbit cases are not settled here.

---

AI-assisted research note, 8 December 2026. The proof has been independently cross-checked but not peer reviewed.
