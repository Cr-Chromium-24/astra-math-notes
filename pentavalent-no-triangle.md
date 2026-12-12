# No triangular tile at a five-valent junction

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Persistent and independently checked within the project; not peer reviewed.*

**Theorem.** In the separated six-hue tiling class, every tile incident to a five-valent junction is a quadrangle or a pentagon.

Here the plane is tiled locally finitely by compact Jordan disks with finite simple boundary cycles, with intersections of distinct tiles empty, a single vertex, or one full common edge. Junctions have valence at least three. Tiles have diameter at most one, and distinct tiles of the same hue are at distance at least one. Neither inequality is strict. This is a necessary condition on such tilings, not a result on arbitrary colorings of points of the plane.

We use [pentavalent rhombi](pentavalent-rhombi.md), the [collar reduction](pentavalent-collars.md), [exclusion of six-way junctions](sixvalent-disk.md), and the exact local tests explained in [nontrivalent long tips](pentavalent-long-tips.md), with a different initial restriction. The [standalone verifier](verify_pentavalent_no_triangle.js) includes all tests and asserts the finite alternatives used below.

## 1. The reduction

Suppose a five-valent junction $p=0$ has an incident triangle. Write the five sectors as $A,B,E,D,C$ of hues $0,1,2,3,4$, the missing hue as 5 and the spoke tips in order as $q,s,r,v,t$, with $A$ between $q,s$. The only possible triangle is $E$, with vertices $p,r,v$: the other four sectors each have at least four edges. The three points $q,r,v$ lie on the unit circle about $p$, called the rim, with $r,v$ consecutive at angular gap $60^\circ$. The four flanking rim paths run from $q$ to $x$, $y$ to $r$, $v$ to $w$, and $z$ to $q$. The two intervening paths $x,s,y$ and $w,t,z$ are backed by missing-hue tiles $U,V$.

Apply the collar reduction. After the optional triangular attachments at $U,V$, every remaining exterior tile has connected contact. This accounting changes no original tile or incidence.

Use the screen in §§1–4 of the long-tip proof, **without** its bound on the number of nontrivalent long tips, requiring instead that $E$ have one outer edge. The fans at $r,v$ must have valence at least four, since both central spokes to $p$ and the chord $rv$ are long. Neither last rim step into $r$ nor first step out of $v$ can be long, by the obstruction to three consecutive long edges. All outside-endpoint estimates permit distance exactly one from $p$.

The counts are:

| Stage | Count |
|---|---:|
| Inputs with triangular $E$ | 3,345 |
| Ordered exterior rings | 1,585 |
| Angular and outward-ray tests passed | 102 |
| Rings with block coverage of every outward edge | 64 |
| Blocks in these rings | 9,886 |
| Surviving links | 4,793 |
| Rings with surviving links | 50 |

A word below describes consecutive exterior edge-neighbor hues. An exterior fan at a tip reads in increasing rim order, omitting the central sectors. A free word on an exterior tile runs from its outgoing outward edge back toward its incoming outward edge, as in the verifier.

All 50 rings have hue **5** opposite $p$ across $rv$. Hence this condition holds for every actual triangular sector of every five-way star. In 20 rings at least one of $r,v$ is itself five-valent. In all such cases a five-valent $r$ has hue 3 in its fan, and a five-valent $v$ has hue 1 in its fan. But at a five-valent $r$, $E$ is again a triangular sector, and the tile opposite $r$ across $pv$ is $D$ of hue 3, which must therefore be missing at $r$. At $v$ the same contradiction uses $B$ of hue 1. This leaves $r,v$ both four-valent.

The remaining cases are:

| Type | Rings | $B$ word | $D$ word | $r$ fan | $v$ fan |
|---|---:|---|---|---|---|
| I | 21 | 43 | 10 | 35 | 51 |
| II | 9 | 34 | 01 | 45 | 50 |

Write $\beta,\delta$ for the respective interior splits of the two rim paths $y,\beta,r$ and $v,\delta,w$, and $H,L,W,R,G$ for the exterior neighbors of their five consecutive edges from $y$ through $w$, including $rv$. In either case $W$ of hue 5 at $r$ sponsors the $B$-edge to $U$, and at $v$ sponsors the $D$-edge to $V$. Thus $|y-r|=|w-v|=1$. Rotate coordinates, writing $e_\theta$ for the unit vector at angle $\theta$ in degrees, so
$$
  y=e_{-60},\quad r=e_0,\quad v=e_{60},\quad w=e_{120}=v-r.
$$
The symbols $e_\theta$ here denote directions after rotation, unrelated to any earlier choice for $q$.

We use two elementary observations. A non-missing exterior tile is outside the open unit disk about $p$ by separation. For any point $u$ there, the rim points within one of $u$ lie in an arc of span at most $120^\circ$, and a contact at exactly unit distance must be extremal in that arc. In particular a unit contact cannot be strictly between two further contacts along a rim interval of span at most $180^\circ$. As usual, a point-neighbor hue matching an edge-neighbor hue forces the entire edge to be a unit arc about that point, while equal point hues at distinct corners force those corners a unit apart.

## 2. Type II

The only surviving blocks at $W$ have precisely the cells $L,W,R$ with fan $450$ at a common outside endpoint $u$. Their respective free words are
$$
                 (02,\varnothing,24),\quad
                 (02,\varnothing,4),\quad
                 (0,\varnothing,24).
$$
Thus $L,R$ share an edge from $u$ to a vertex $m$. At least one of them has a second free edge, of hue 2, incident to $m$; it is sponsored by $E$ at $r$ or at $v$. Hence $m$ is a unit from $r$ or $v$. But $m$ is outside the open disk and lies within one of all of $\beta,r,v,\delta$ by membership in $L,R$. Both $r$ and $v$ are interior to this list. This is impossible.

## 3. Type I: one free edge of $W$

Here $H,L,W,R,G$ have hues $4,3,5,1,0$, in order. Write $z_\beta,z_r,z_v,z_\delta$ for the other ends of the outward edges at $\beta,r,v,\delta$. Each is incident to a non-missing exterior tile. At $r$ the point hue 1 for $W$ sponsors its edge with $R$; at $v$ point hue 3 similarly sponsors its edge with $L$. In particular
$$
                         |z_v-r|=|z_r-v|=1.
$$

In all surviving links through $W$, the free words of $L,R$ are respectively $0$ or $02$, and $4$ or $24$. The finite possibilities at $W$ are:

| $W$ free word | fan at $z_r$ | fan at $z_v$ |
|---|---|---|
| 0 | 350 | 5140 |
| 4 | 3540 | 514 |
| 40 | 350 | 514 |

For the first row the fan at $z_\delta$ also contains 2; for the second row the fan at $z_\beta$ contains 2. These tests concern successive links and are asserted in the checker, not inferred just from the displayed table.

Consider the first row. At $z_v$ the point hue 0 for $R$ sponsors its edge with $G$, giving $|z_v-z_\delta|=1$. The hue 2 at $z_\delta$, together with the point hue 2 for $R$ at $v$, gives $|v-z_\delta|=1$, either by sponsorship of the first free edge or by repeated points. Thus $r,z_\delta$ are two distinct common unit points of $v,z_v$, so
$$
                    z_\delta=v+z_v-r=w+z_v .
$$
They are distinct since $r$ cannot belong to $R$, whose contact with $E$ is the single vertex $v$. Also $|z_v|>1$: equality and $|z_v-r|=1$ would give $v$ itself or $y$, the latter too far from $v$. We conclude $|z_\delta-w|>1$, contradicting membership in $G$. Reflection exchanging $r,v$, $0,4$ and $1,3$ eliminates the second row.

## 4. Type I: two free edges of $W$

Now the free word is $40$. Write $Y,X$ for the tiles of hues $4,0$ across these two edges. They touch $W$ respectively along $z_v h$ and $h z_r$ at an intermediate vertex $h$. In particular $Y$ shares an edge with $R$ at the trivalent $z_v$, and $X$ shares one with $L$ at the trivalent $z_r$. At $h$ the only possible point hue for $W$ is 2: hues 1 and 3 already have sponsors at $r,v$. Thus $h$ is trivalent or it is four-valent with $h=r+v$, since a point of hue 2 sponsors $rv$ and the other common unit point $p$ is interior to the star.

**Claim.** There is a point $m_R\in R\cap Y$ at distance one from $v$. If $R$ has free word $24$, take the common endpoint of these two free edges. The edge of hue 2 is sponsored by $E$ at $v$, and the edge of hue 4 is shared with $Y$.

If $R$ has free word $4$, the verifier leaves exactly the alternatives $104,1024$ for the fan at $z_\delta$. In the latter case $m_R=z_\delta$ works by the repeated point hue 2. In the former, $Y$ shares an edge with $G$ at $z_\delta$. If $h$ were trivalent then $Y$ would also have $X$ as an edge-neighbor of hue 0. These tiles are distinct: $X$ contains $z_r$ and $G$ contains $w$, whereas $|z_r-w|>1$ since $z_r$ is within one of $r$ and exactly one from $v$, strictly between $r,w$ on the rim. Thus $h$ must be four-valent and equal $r+v$. Its point hue 0 for $Y$ sponsors the edge with $G$, giving $|h-z_\delta|=1$. Since $G$ contains $w,z_\delta$ and $|h-w|=2$, this forces $z_\delta=v$, impossible because $R$ meets $D$ only along $v\delta$ and $G$ meets $D$ only along $\delta w$. This proves the claim.

The reflected argument gives $m_L\in L\cap X$ at distance one from $r$; in the single-letter case the corresponding left fans are $430,4302$.

Finally, write $\delta=e_{60+d}$ with $0<d<60$ and $m_R=v+e_\theta$. Since $\delta\in R$ and $R$ has diameter at most one, the inequality $|v+e_\theta-\delta|\le1$ gives
$$
        \cos(\theta-150-d/2)\ge\sin(d/2),\qquad
        60+d\le\theta\le240\pmod {360}.
$$
The point $m_R$ lies outside the open disk, so $-60\le\theta\le180\pmod{360}$. The endpoint $180$ would give $m_R=w$, excluded since $R$ meets $D$ only on $v\delta$. Therefore $60<\theta<180$, whence
$$
       (v-r)\cdot(m_R-v)>\tfrac12,\qquad
       (r-v)\cdot(m_L-r)>\tfrac12
$$
by reflection. Adding and using $|v-r|=1$ gives $(v-r)\cdot(m_R-m_L)>2$. Yet both $m_R,m_L$ are within one of $h$, by membership in $Y,X$, respectively. This is the final contradiction.
