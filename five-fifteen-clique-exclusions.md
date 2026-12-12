# Five fifteen-palette exclusions allowing triple slots

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In any ordinary proper six-label coloring of the real or real-algebraic plane, at least one unit-equilateral palette in **each** row must occur. The labels can be permuted arbitrarily. Measurable weak samples cannot avoid a row either. Masks indicate allowed triples in increasing lexicographic order, starting at bit zero.

| Allowed mask | Five forbidden palettes | Chosen cycle hue $c$ | Absent split |
|---:|:---|:---:|:---|
| 90111 | 245, 256, 346, 356, 456 | 1 | none |
| 98175 | 145, 256, 346, 356, 456 | 2 | none |
| 229087 | 135, 146, 256, 356, 456 | 2 | none |
| 98287 | 134, 256, 346, 356, 456 | 2 | $134\mid256$ |
| 98301 | 124, 256, 346, 356, 456 | 1 | $124\mid356$ |

The [standalone verifier](verify_five_fifteen_clique_exclusions.js) checks the finite deductions. The distinguishing feature is that in four cases a common continuum of **three** fine supports has not been excluded. Triple circular lists are allowed; they require cliques in approaching local graphs. No conclusion about all fifteen-palette profiles follows.

## 1. State space with triple lists

Start with the relevant allowed list. Use [ordinary transfer](universal-six-palette-transfer.md) and [same-list dense opening](universal-profile-preserving-dense-open.md), or just the latter for a weak input. Denote genuine fine opens by $O_i$, their closures by $F_i$, and $S(p)=\{i:p\in F_i\}$. The opens have dense union. A genuine $i$-point cannot be unit from $F_i$. In particular an interior point of an arc contained in $F_i$ cannot be unit from another point of $F_i$ transversely at the arc: approximate the latter genuinely and solve the unit equation on the arc by strict bracketing. A singleton-support point likewise cannot be unit from its own closed support, by approximating the other point genuinely and translating the first within the singleton margin.

The robust graph $G(p)$ on $S(p)$ joins labels when every neighborhood contains a nondegenerate compact continuum of their common supports, not necessarily through $p$. It is connected by the [local detour argument](paired-rainbow-cofaces-circle-separation.md). By [every hue has a cycle](every-hue-robust-cycle.md) choose a point with a robust cycle through $c$. The last row will require [two such points in one component](two-distinct-cycle-points.md). These necessities concern the dense-open sample; the auxiliary recoloring proving them is not used to preserve a palette restriction.

Apply [common-star pruning](common-star-no-genuine-support-continuum.md) to all label sets. Four or more labels leave at most two outside labels, hence a star-contained common link. For pairs retain only a non-star common residual link and a triangle in each individual link with the other label deleted, using [bipartite pruning](guard-global-cone-six-contacts.md). Write $H$ for the resulting pair upper graph. For triples require a non-star common residual link and all three edges of $H$.

| Mask | Edges of $H$ | Possible triple list |
|---:|:---|:---:|
| 90111 | 12, 13, 24, 25, 34, 36, 45, 46, 56 | 456 |
| 98175 | 12, 14, 15, 23, 34, 36, 45, 46, 56 | 456 |
| 229087 | 13, 14, 15, 16, 23, 24, 35, 46, 56 | 156 |
| 98287 | 12, 13, 14, 25, 34, 35, 36, 45, 46, 56 | none |
| 98301 | 12, 13, 14, 24, 25, 35, 36, 46, 56 | 356 |

A state $t=(S_t,G_t)$ has at least two supported labels and a connected spanning subgraph of $H[S_t]$. At every center, the angular charts with locally constant lists of all closed supports form a dense open set, by removing relative boundaries of finitely many closed sets on the circle. Intersect also the six shifts by $\kappa=\pi/3$. The list on any slot is a singleton, an edge of $H$, or an admitted triple. It gives a spatial upper-list margin by closedness of absent supports. Say a list **fits** $t$ if it is contained in $S_t$ and all its pairs belong to $G_t$. Lists approaching a point must eventually fit its state: every pair in the approaching list gives a compact common subarc in any sufficiently small neighborhood. This applies to each pair in a triple; we do not assume a converse for cliques.

At each state use the two-slot tests of [245693, §1](245693-full-exclusion.md) with these enlarged lists. Form ordered rows $R_t$ for two directions separated by $\kappa$, in either orientation:

* The two lists $x,y$ are disjoint by transversality at the chord. Singletons must avoid $S_t$.
* Each root label admits some pair $a\in x,b\in y$ giving an allowed face. For each robust edge, some single pair must work for both of its endpoints. The individual-label requirement uses dense genuine translations with the upper margins. For one edge at a time use a nearby witness continuum and the [genuine wheel lemma](common-star-no-genuine-support-continuum.md), then translate to each root hue while retaining the genuine peripheral sites. Nothing requires the same witnesses for different edges.
* If there is an absent split, use pure signs for lists on its two sides and zero for mixed lists. For a mixed root support the two slot signs must differ, by translation into a matching root sign for equal nonzero signs and the [binary rotation veto](binary-boundary-unit-pair-rotation-veto.md) for two zero signs. This only uses sign purity or mixing, not slot size. By [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) and [no closed sign circle](binary-nae-no-closed-sign-circle.md) both nonzero signs must occur among first slots over the rows. As in [the fourteen-palette argument, §1](at-least-fourteen-triangle-palettes.md), it is the binary genuine opens that are conull.

Reject empty row families even when there is no split. Put $M_t=\bigcap_{(x,y)\in R_t}(x\cup y)$. Every member of $M_t$ alternates in chart-list membership under $\kappa$, by disjointness.

## 2. A switch and both through-arc tests

For each seed $t$ with a cycle through $c$, the verifier checks that the first-slot marks $x\cap M_t$ have exactly two complementary values in $M_t$, possibly with one empty. They switch at every shift by $\kappa$. Their two nonempty open angular classes have a common limiting bearing by connectedness and density. Rotating that bearing by multiples of $\kappa$ gives six unit neighbors of the seed center $w$ approached from **both** classes. Each hexad vertex supports $M_t$, and has at least two supports since the two distinct marks occur arbitrarily close. For its candidate state $u$ require both marks on first slots fitting $u$ in $R_t$, and a row in $R_u$ whose first slot fits $t$, by approaching the bearing back to $w$.

For consecutive hexad vertices $q,r$ in states $u,v$, keep the following rows $(x,y)\in R_u$:

1. $x$ fits $t$, and $y$ fits $v$.
2. Some rows in $R_t,R_v$, together with $(x,y)$, have pairwise disjoint lists in each of the two columns.

These tests hold at simultaneous dense open small offsets: rotate the absolute directions $w-q,r-q$ by the same offset at each center $q,w,r$. Each column then translates the triangle of centers. The unit contacts are transverse at generic offsets, giving column disjointness as in [245693, §2](245693-full-exclusion.md).

Require a nonempty retained family and **both**
$
        S_v\cap\bigcap x=\varnothing,\qquad
        (S_t\cup M_t)\cap\bigcap y=\varnothing .
$
A common hue in the first intersection would give a closed-support arc through $w$ on the circle about $q$, by closedness and offset density on both sides. Its transverse same-hue unit witness is $r$. In the second intersection the arc is through $r$, with transverse witness $w$ or the hexad neighbor of $r$ other than $q$. Require the reverse test as well.

## 3. Counts and parity

| Mask | States | Cyclic | Through $c$ | Ordered pairs tested | Seeds with matches | Ordered matches | Seeds left after parity |
|---:|---:|---:|---:|---:|---:|---:|---:|
| 90111 | 323 | 137 | 17 | 118,585 | 6 | 480 | 0 |
| 98175 | 283 | 98 | 17 | 63,223 | 2 | 12 | 0 |
| 229087 | 276 | 91 | 17 | 54,710 | 0 | 0 | 0 |
| 98287 | 497 | 238 | 40 | 282,240 | 0 | 0 | 0 |
| 98301 | 293 | 100 | 53 | 219,042 | 15 | 362 | 2 |

For each seed make a symmetric adjacency graph of passing pairs of candidate states, retaining loops. A sufficient veto is a hue $i$ such that every edge has at least one endpoint $u$ with $i\in M_u$, and membership in this flag is constant on the neighbors of every vertex. Along the actual hexad the flag is then constant on each parity, present on at least one. Three centers forming an equilateral triangle of side $\sqrt3$ alternate this same hue on their full dense angular charts. This contradicts the [three-circle theorem](three-circles-one-alternating-hue.md).

## 4. The last two states of 98301

The only remaining possibilities for any robust cycle through 1 in this mask have support $123456$ and graphs
$
     \{13,14,24,25,35,56\},\qquad
     \{13,14,24,25,36,56\}.
$
Their respective flags $M_t$ are $126$ and $12$. In either state **every slot containing 1 is exactly the pair 12**. But 12 fits neither state.

Here is a general unit contact rule. If $i\in M_t$ and a point $q\in F_i$ is unit from a center $p$ in state $t$, then some first slot containing $i$ in $R_t$ must fit the state at $q$ (for a singleton state the same fit definition suffices). Otherwise all sufficiently close chart slots near the bearing of $q$ lack $i$. By alternation, shifting by $\kappa$ gives a short arc in $F_i$ through $p+R_\kappa(q-p)$, by density and closedness. This arc has transverse same-hue unit witness $q$, impossible.

Choose two distinct robust cycle points through 1 on a single indispensable component of $F_1$, by the [two-point theorem](two-distinct-cycle-points.md). Their distance is at most one by the connected distance-image argument. Distance strictly less than one contradicts the [unit gap for one alternating hue](one-alternating-hue-unit-gap.md), since both centers alternate 1. At distance one the unit contact rule would require 12 to fit at the second point, again impossible. This finishes the last exclusion.
