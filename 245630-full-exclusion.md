# A contact circuit excludes the fifteen-face profile 245630

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** Every ordinary proper six-label coloring of the real or real-algebraic plane realizes at least one of the following palettes on a unit equilateral triangle:
$
                         123,\quad145,\quad246,\quad356,\quad456 .
$
The same exclusion holds for weak measurable input. In increasing lexicographic order of triples, starting at bit zero, the mask of the other fifteen palettes is $245630$.

The proof first bounds **all** cyclic local states by two rounds of a switch test. A strengthened tangent-sector rule uses every literal of one peripheral slot. A [contact circuit](indispensable-component-incidence-cycle.md) then forces incompatible endpoints on one component. The [standalone verifier](verify_245630_full_exclusion.js) does not use symmetry reduction or drop triple slots.

## 1. States, envelopes and switch marks

Use [ordinary transfer](universal-six-palette-transfer.md) and [same-list dense opening](universal-profile-preserving-dense-open.md), or only dense opening for weak input. Write $O_i$ for the genuine fine opens of dense union, $F_i=\overline{O_i}$, and $S(p)$ for the set of labels supported at $p$. The local robust graph at $p$ joins two labels when every neighborhood contains a nondegenerate compact continuum of their common supports.

Apply the [clique-list state screen, §1](five-fifteen-clique-exclusions.md). The common-star and rooted bipartite rules leave pair upper graph
$
                  H=\{12,13,14,15,23,24,26,35,36,45,46,56\}
$
and possible triple list $456$. There is just one absent split $123\mid456$. Call labels in $123$ positive and the others negative.

For each support $S_t$ of size at least two and connected spanning graph $G_t\subset H[S_t]$, a row $(x,y)\in R_t$ represents two locally constant closed-support lists on angular charts at directions separated by $\pi/3$, in either order. Lists are singletons, edges of $H$ or $456$. The lists in a row are disjoint, and singletons avoid $S_t$. Each root hue needs an allowed completion in $x\times y$, and each robust edge needs a single choice working for both endpoints. For mixed $S_t$, the ternary signs of $x,y$ (positive, negative, mixed) differ. Both pure signs must occur over the row family.

Compress states with the same support and the **same ordered row family** by taking the union of their graphs, as in [98299, §2](98299-grouped-guard-exclusion.md). Such an envelope retains the common row family. A list fits an envelope if contained in its support with every pair present in its graph. All sufficiently close approaching chart lists fit, by closedness of missing supports and the robust-edge definition. There are 2,032 states, 1,330 cyclic, compressed to 397 envelopes, 184 with cyclic union graph. The actual graph is a subgraph of its envelope.

For every cyclic envelope $t$ put
$
                     A(R)=\bigcap_{(x,y)\in R}(x\cup y).
$
If $A(R_t)\ne\varnothing$, mark a first slot by membership of its least such hue. There is exactly one exception, with support $123456$, graph $14,15,24,26,35,36$ and rows, up to reversal,
$
              12:56,\quad13:46,\quad23:45,\quad12:456,\quad13:456,\quad23:456 .
$
Here mark by positive side. Either mark switches between adjacent lists. Let $M$ be the union of the two intersections of first slots, taken separately for the two marks. For the exceptional envelope $M=\varnothing$.

Choose a common limit of the two nonempty open angular mark classes. Its six shifts give a regular unit hexad about the seed center $w$, each vertex approached by both marks. Each vertex has at least two supported hues and supports $M$. Every hue in $J=S_t\cup M$ has a unit witness at $w$ or a neighboring vertex for each hexad vertex.

## 2. A tangent-sector strengthening

At any hexad vertex $p$ with candidate envelope $u$, filter a row $(x,y)\in R_u$ by forming
$
 D_u(x,y)=\{i\in S_u:\ \text{for every }a\in x
     \text{ there exists }b\in y\text{ with }iab\text{ allowed}\}.
$
Require $D_u(x,y)$ to be nonempty and not a singleton from $J$, and apply the same test to $D_u(y,x)$. Keep the resulting family $R'_u$ only if it still shows both pure signs. Put $C_u=A(R'_u)$.

To prove the rule, use a short interior interval of the $x$-slot directions $d$ such that the corresponding $y$-slot retains its spatial upper-list margin. For all sufficiently small nonzero $z$ in a thin bilateral sector about the tangent line perpendicular to the middle direction, the equation $z\cdot d=|z|^2/2$ has opposite strict brackets at the interval ends. Thus $p+z$ has an exact unit neighbor $p+d$ on this arc. The corresponding equilateral apex is close to the $y$-slot. Suppose $p+z\in O_i$. For **any** $a\in x$, translate the triangle slightly so that $p+d$ moves into $O_a$, retaining the genuine root and the apex margin. This is possible by $p+d\in F_a$. A further generic small translation makes the apex genuine too, hence in some $O_b$ with $b\in y$, proving the requirement. The choice of $b$ can depend on $a$.

Spatial upper margins at $p$ and density of the fine opens now give nonemptiness. A singleton $i$ puts a short line segment through $p$ in $F_i$ by closure. If $i\in J$, choose the middle direction generically so that the segment is transverse to the unit witness. This is impossible by approximating that witness genuinely and solving the unit equation on the segment by strict bracketing. This strengthens the [bilateral sector test of 241503, §2](241503-full-exclusion.md) without assuming independence of all three triangle colors.

## 3. Two rounds of the hexad test

Use the directed and coupled tests of [98299, §3](98299-grouped-guard-exclusion.md), with $R'_u,C_u$ just defined. Here are the precise rules, including the case of a side mark.

* Candidates $u$ have $M\subseteq S_u$, both marks on first slots of seed rows fitting $u$, and at least one first slot of $R'_u$ fitting $t$. For consecutive candidates $u,v$, both marks must occur on the first slot among seed rows fitting $u,v$ respectively.
* In the directed test take rows $(x,y)\in R'_u$ fitting $t,v$. Require some rows of $R_t,R'_v$ such that in each aligned column every choice from any two lists extends to an allowed face with a choice from the third. The retained family must be nonempty with $S_v\cap\bigcap x=J\cap\bigcap y=\varnothing$. Repeat in reverse.
* For the coupled test use the same slightly rotated six absolute directions at $w$ and vertices 0 and 1, denoting the lists by $W_m,X_m,Y_m$. Take $(W_4,W_3)\in R_t$, $(X_3,X_2)\in R'_u$, $(Y_4,Y_5)\in R'_v$ with $X_3,Y_4$ fitting $t$, $X_2$ fitting $v$, $Y_5$ fitting $u$. Require further rows $(X_3,X_4)\in R'_u$, $(Y_4,Y_3)\in R'_v$ giving pair extension in both translated triangles $(W_4,X_4,Y_4)$, $(W_3,X_3,Y_3)$. Over the passing choices require both marks for $W_4$ and
$
   S_v\cap\bigcap X_3=S_u\cap\bigcap Y_4=
   J\cap\bigcap X_2=J\cap\bigcap Y_5=\varnothing .
$

The same proof applies to the side mark and triple lists. Both marks approach every vertex on simultaneous dense charts. Pair extension uses transversality at generic offsets for a chosen base pair, genuine approximation and the third upper margin. Each forbidden intersection would force a short arc of one closed hue through the limiting point, with a transverse unit witness.

Remove any seed with no adjacency. Also remove a seed if some hue's membership in $C_u$ covers every adjacency and is constant over the neighbors of each vertex in the adjacency graph. This places the same alternating hue on three circles of one parity, contradicting the [three-circle theorem](three-circles-one-alternating-hue.md).

**These deletions rule out the envelope itself**, even if the actual graph giving that envelope were acyclic. The switch, fit and parity tests only use the common rows, the support, and upper bounds on the actual edges. Thus the second round can use the 213 acyclic envelopes and only the surviving cyclic envelopes as its candidate pool.

| Round | Seeds | Candidate pool | Ordered pairs tested | Seeds with matches | Ordered matches | Seeds left |
|---:|---:|---:|---:|---:|---:|---:|
| 1 | 184 | 397 | 2,685,063 | 78 | 3,114 | 18 |
| 2 | 18 | 231 | 165,135 | 18 | 1,158 | 12 |

## 4. The contact circuit cannot close

The twelve survivors are precisely the images of the following rows under permutations of $123$ with the negatives permuted to preserve mate pairs $16,25,34$.

| Type | Support | Envelope edges | Alternating hues $A(R_t)$ | Copies |
|:---|:---|:---|:---|---:|
| A | 124 | 12, 14, 24 | 3 | 3 |
| B | 1256 | 12, 15, 26, 56 | 34 | 3 |
| D | 12456 | 12, 15, 26, 45, 56 | 34 | 6 |

Each has a positive alternator. By the [unit gap](one-alternating-hue-unit-gap.md), every set of diameter at most one has at most two distinct centers per alternator. Thus actual cyclic centers are locally finite, at most six in such a set.

Take a genuine 4-site seeing all other genuine hues at unit distance as in the [every-hue argument](every-hue-robust-cycle.md). Its $F_4$ component has diameter at most one. Apply the [indispensable component incidence theorem](indispensable-component-incidence-cycle.md). Consecutive locations on its circuit are distinct, and both have a local cycle using the contact edge with the intervening label. At every location the two incident labels are different and their edges with 4 belong to one local cycle. Every actual cyclic edge is also cyclic in the envelope.

**No negative-negative edge can join two consecutive locations.** By symmetry take the edge $56$. The only envelopes having this edge on a cycle are the displayed B, D and the D variant interchanging $1,2$ and $5,6$. They all alternate 3. Thus two such locations must be unit apart. For a unit pair, each direction needs at least one first slot fitting the other endpoint. Testing the table's rows, either one direction has none, or the endpoints are the two different D variants. In that last case the only fitting first slot from the displayed D to its variant is $46$; the reverse gives $45$.

Indeed a forced $46$ gives a short arc through the target in $F_6$ by chart density on both sides and closedness. The target supports 1, and the link of 1 after deleting 6 has edges $24,25,34,35$, a bipartite graph. By the [guard cone theorem](guard-global-cone-six-contacts.md), a compact subarc in $F_6$ with that point in its interior would have to lie in a cone of aperture at most $120^\circ$ there, impossible for opposite limiting tangents.

All circuit labels next to 4 must therefore be positive. A local cycle through 4 with two positive neighbors occurs only in the single A envelope $124$. Any two consecutive locations now both alternate 3, so again must be unit apart. But no first slot of this envelope fits the same envelope: the only singleton options are outside $124$, and none of $12,14,24$ occurs as a slot. This contradiction completes the exclusion.
