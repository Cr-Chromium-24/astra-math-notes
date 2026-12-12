# Eleven tiles per trivalent junction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Under the exact hypotheses of [the separated trivalent-density theorem](separated-trivalent-density.md), the stronger bound
$$
                 F_R \le 11 V_{3,R}+O(R)
$$
holds, with an absolute uniform error constant. In periodic geometry this gives **$F\le11V_3$** per period, even with arbitrary labels. This also applies to all the [ordinary-color tests](trivalent-density-ordinary.md) ensuring separation.

This proof uses the counting and terminology in §1 of the linked theorem, the elementary unit four-cycle prohibition in its §3, and the summation in §5. We replace the edge charges. For perspective, the extremal local estimates for triangles with four-valent corners, quadrangles with three or four such corners, and pentagons with four or five such corners all matter. We do not assert the constant is optimal for actual plane tilings.

## 1. Charges and a small counting table

Let $t_i$ be the valences at the $k$ corners of tile $T$, $z$ the number of threes, $r=\sum_i(t_i-3)$ the number of point neighbors and $a$ the number of active edges. Recall $2\le k\le5$, $3\le t_i\le6$, and an active edge is on the unit circle about its sponsoring corner, different from either endpoint. The sponsor has a point neighbor matching the edge neighbor in hue. Each sponsor can account for at most $t_i-3$ edges. The counting bounds are
$$
       k\ge a\ge r-3(5-k),\qquad
       a\ge r-2\ \text{if }k=4,\ z=0 .
$$
In particular for $k=5$ we have $a=r$.

An edge is called **long** if its endpoints are at distance one, **short** otherwise. Give it the following unsigned weight:
$$
 w(e)=
 \begin{cases}
 45&\text{if either valence is 3},\\
 270&\text{for a long edge with valences }4,4,\\
 210&\text{for a short edge with valences }4,4,\\
 165&\text{for valences }4,5,\\
 40&\text{otherwise}.
 \end{cases}
$$
Put $C$ equal to the sum over active edges minus the sum over other edges, using these weights. Set
$$
 D=30\left(\sum_i(1-2/t_i)-2\right)
   =10n_3+15n_4+18n_5+20n_6-60
$$
where $n_j$ counts corners of valence $j$. We claim
$$
                          C-62D+440z\ \ge\ 120 .                 \tag{1}
$$

For a digon $D\le-20$ and $C\ge-540$. For triangles with $z>0$, $D\le-10$, $C\ge-360$. For the four triangles with valences $444,445,455,555$, the respective bounds are $D=-15,-12,-9,-6$ and $C\ge-810,-600,-370,-120$, which suffice. Each six-valent triangle corner must sponsor its opposite edge, since there are only two unused neighbor hues. With exactly one six-valent corner, $D\le-4$ and $C\ge-80$ since only the two edges at it may be inactive. With exactly two, $D\le-2$ and $C\ge40$: the two edges opposite the six-valent corners are active and each weighs at least $40$, while the only possibly inactive edge joins the two six-valent corners and weighs $40$. With three, $D=0$, $C=120$.

For quadrangles with $z\ge2$, $D\le0$, $C\ge-405$ as at most one edge lacks a three. For pentagons with $z\ge3$, $D\le10$, $C\ge-450$ by the same argument. Both give (1).

Here are all remaining valence multisets allowed by the counting bounds. Three starred entries are justified in §2. For the others the lower bounds use just the following arithmetic rule, given to make the table reproducible by hand. Take each cyclic order of the displayed valences. Begin with every edge negative, counting a $44$ edge as $-270$. Make the minimum required number of edges positive, adding the smallest available increments first. These increments are $90$ for any edge at a three, $480$ for $44$ (from $-270$ to $210$), $330$ for $45$ and $80$ otherwise. Take the minimum over the cyclic orders. This permits all choices of long/short status, even inconsistent ones.

| Corners | Minimum $a$ | $D$ | Lower bound on $C$ |
|---|---:|---:|---:|
| 3444 | 0 | −5 | −630 |
| 3445 | 1 | −2 | −435 |
| 3446 | 2 | 0 | −230 |
| 3455 | 2 | 1 | −240 |
| 3456 | 3 | 3 | −35 |
| 3466 | 4 | 5 | 170 |
| 3555 | 3 | 4 | 80 |
| 3556 | 4 | 6 | 170 |
| 4444 | 2 | 0 | 120* |
| 4445 | 3 | 3 | 330* |
| 4446 | 4 | 5 | 500 |
| 4455 | 4 | 6 | 580 |
| 33444 | 3 | 5 | −405 |
| 33445 | 4 | 8 | −90 |
| 33446 | 5 | 10 | 215 |
| 33455 | 5 | 11 | 220 |
| 34444 | 4 | 10 | 300* |
| 34445 | 5 | 13 | 630 |
| 44444 | 5 | 15 | 1050 |

For example, in $3445$, the two edges not at the three are $44,45$ or $45,45$. In the first case the initial negative sum is $-525$, in the second $-420$. The smallest single increment is $90$, yielding the stated $-435$. Substitution of the table into (1) gives the claim.

## 2. Three corrections by diameter geometry

Among the corners, join any pair at unit distance, whether or not consecutive along the boundary. This graph has **no four-cycle**: the opposite vertices of such a cycle would be the two common unit neighbors of points a distance $d\le1$ apart, hence at distance $\sqrt{4-d^2}>1$.

**4444.** With three or more active edges we have $C\ge3(210)-270$. With exactly two active edges, the four-cycle argument of §3 of the linked theorem proves both active edges long and both inactive edges short. Thus $C=2(270-210)=120$.

**4445.** Unless there are exactly three active edges and the inactive one is a long $44$ edge, the lower bound $330$ is immediate: the weights on the $45$ edges are both $165$, and on the $44$ edges they lie in $[210,270]$. We show the exceptional pattern is impossible.

The three sponsors are distinct. Only the five-valent corner could sponsor two edges, and that would use both edges not touching it, including the inactive one. Each sponsor therefore has at least two neighbors in the unit-distance graph. The fourth, nonsponsoring corner also has a neighbor there since every corner is an endpoint of some active edge. A four-cycle-free graph on four vertices with at least these degrees must be a triangle with a single leaf. Indeed at least four edges are needed, any five give a four-cycle, and a four-edge graph must contain a cycle. The three sponsors form the triangle.

The nonsponsor is four-valent because the five-valent corner has two point neighbors but at most one can carry the single unused hue. The two point neighbors not matched with active edges must occur exactly at the nonsponsor and the five-valent sponsor; their common hue forces those corners to be at unit distance. Thus the leaf is attached to the five-valent sponsor. The other two sponsors each have only the other two triangle corners as unit neighbors. Each must sponsor the edge between them. Hence both boundary edges touching the five-valent corner go to triangle mates. The two other boundary edges join the leaf to those mates and are short. This rules out the exceptional inactive edge.

**34444.** Four edges are active, each four-valent corner sponsoring once. If the inactive edge touches the three, then $C\ge3(210)$. Otherwise, if it is short or if any active $44$ edge is long, $C\ge 2(45)+210=300$ by subtracting the inactive weight. It remains to exclude a long inactive $44$ edge with every active $44$ edge short.

Label the cyclic corners $0,1,2,3,4$, the inactive edge being $01$. The trivalent corner is $2$ or $3$, up to reversal. Use $ij$ for a corner pair, not necessarily a boundary edge.

* If $2$ is trivalent, $34$ can only be sponsored by $1$: $2$ cannot sponsor anything, and $0$ would require $40$ long. But $40$ now has no sponsor, since $1$ was used, $2$ is unavailable, and $3$ would require $34$ long.
* If $3$ is trivalent, $02$ must be a unit pair. Indeed $12$ is sponsored by $0$ or $4$; if by $4$, then $23$ must be sponsored by $0$ as $1$ would require $12$ long. Symmetry gives $14$ a unit pair too. Finally $24$ is a unit pair if $4$ sponsors $12$ or $2$ sponsors $40$. In the remaining case $0$ sponsors $12$ and $1$ sponsors $40$, so $4$ must sponsor $23$, again giving $24$ a unit pair. Now $0,2,4,1$ is a forbidden unit four-cycle.

## 3. Summation

Use the same finite connected complex of tiles meeting the disk as in §5 of the linked theorem. Since each edge is active for at most one side, the sum of $C$ is bounded above by $270E_b$ with $E_b=O(R)$ boundary edges. There $\sum D\ge -60-30E_b$, and $\sum z\le3V_{3,R+1}$. Summing (1) gives
$$
             120F_R\le 1320V_{3,R+1}+O(R).
$$
The same boundary packing replaces $R+1$ by $R$ in the trivalent count. This proves the improvement.
