# Two separated cycle points exclude the fifteen-face profile 131065

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** Every ordinary proper six-label coloring of the real or real-algebraic plane realizes at least one of
$
                          124,\quad125,\quad346,\quad356,\quad456
$
on unit equilateral triangles. There is likewise no measurable weak sample avoiding all five. With lexicographic triples starting at bit zero, the complementary allowed list is mask $131065$, with fifteen faces and seven complete complementary pairs. In particular this removes the possibility of adding only $123$ to the list $131064$.

The two new geometric inputs are [two distinct robust cycle points in a single indispensable component](two-distinct-cycle-points.md) and the [unit separation gap for full two-literal circles](two-full-circles-unit-gap.md). The finite part is a [standalone exact replay](verify_131065_full_exclusion.js) of the two-direction screen used for [245693](245693-full-exclusion.md), now with two probes. We do not assume any particular relative positions of the two cycle points.

## 1. Forcing two centers

Use [same-profile ordinary transfer](universal-six-palette-transfer.md), then [same-profile dense opening](universal-profile-preserving-dense-open.md); the [certificate table](verify_universal_profile_preserving_dense_open.py) includes the explicit row $131065$. For weak input use just the latter step. In the resulting dense-open sample write $O_i$ for the genuine fine opens and $F_i=\overline{O_i}$. At $p$ use the support $S(p)=\{i:p\in F_i\}$ and the robust graph $G(p)$, with edges where every neighborhood contains a nondegenerate common compact continuum, not necessarily through $p$.

By [the two-distinct-points theorem](two-distinct-cycle-points.md) applied to hue $3$, some connected component of $F_3$ contains distinct $p,p'$ with a local robust cycle **through 3** at each. Here we use the exclusion of five colors as in [the every-hue theorem](every-hue-robust-cycle.md); a dense-open proper coloring suffices by translating finite graphs. Each component has diameter at most one. Thus $0<|p-p'|\le1$.

## 2. The state test at any cycle through 3

We spell out the specialization to facilitate replay.

* No triple of supports has a common nondegenerate continuum, by the [common-star veto](common-star-no-genuine-support-continuum.md). For pairs the same test and [bipartite-link pruning](guard-global-cone-six-contacts.md) give the upper graph
$
              H=\{12,13,14,15,23,24,25,36,46,56\}.
$
  In particular $F_4\cap F_5$ contains no nontrivial circular arc. Dense open charts on a fixed unit circle have locally constant support lists, each a singleton or an edge of $H$. Absent labels have spatial upper-list margins.
* A state $t=(S_t,G_t)$ consists of at least two supports and a connected spanning subgraph $G_t\subseteq H[S_t]$, using [local graph connectedness](paired-rainbow-cofaces-circle-separation.md). Form all ordered chart rows $R_t$ for two slots separated by $\kappa=\pi/3$ up to orientation. Lists $x,y$ are disjoint by transverse arc noncontact and singletons avoid $S_t$. Each root hue admits some choice of rim literals giving an allowed face, and each robust edge admits a single choice working for both its root hues, by the [genuine-wheel argument](common-star-no-genuine-support-continuum.md).
* The absent splits are $124\mid356$ and $125\mid346$. Apply the binary tests of [245693, §1](245693-full-exclusion.md) separately for both. In each probe an ordered row must have different ternary signs when its root support is mixed, by NAE and [boundary rotation](binary-boundary-unit-pair-rotation-veto.md). Both pure signs must occur across the retained rows, by [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) and [no closed sign circle](binary-nae-no-closed-sign-circle.md). The fine opens need only be dense; it is the binary opens that are conull.

For the seed $t$ at $w\in\{p,p'\}$, vertex $3$ must have two distinct neighbors connected in $G_t-3$. For every such seed the verifier checks that
$
                    M_t=\bigcap_{(x,y)\in R_t}(x\cup y)
$
gives exactly two nonempty complementary parts $x\cap M_t$ as the ordered row varies. They alternate around the circle on simultaneous dense open shifted charts. Taking a common limit of their two open angular sets gives a regular unit hexad about $w$ at which each vertex is approached by both parts.

For a list to **fit** a state it must lie in its support and, if double, be an edge of its robust graph. Approaching lists eventually fit by closedness and the neighborhood gap for a nonrobust pair. A candidate state $u$ for any hexad vertex must contain $M_t$, admit both parts on fitting first slots from $R_t$, and have a row in $R_u$ with first slot fitting $t$.

For clarity, the directed test on adjacent vertices $q,r$ in states $u,v$ is exactly [245693, §2](245693-full-exclusion.md). At each of $q,w,r$ use the same two absolute directions, a small common rotation of $w-q,r-q$. Keep rows $(x,y)\in R_u$ fitting $t,v$ respectively for which rows in $R_t,R_v$ allow pairwise disjoint lists in each column. The columns are translated unit triangles transverse at generic offsets. The retained family must be nonempty and satisfy
$
                  (S_t\cup M_t)\cap\bigcap y=\varnothing.
$
A contrary common hue gives a short support arc through $r$ by offset density on both sides. Its same-hue transverse unit witness is $w$ or the hexad neighbor of $r$ other than $q$. Test also the reverse direction, without requiring the two directions of this test to share chart choices.

## 3. Exact outcome and separation

The verifier finds 278 states, 75 cyclic, 37 with a cycle through $3$, and 96,492 ordered candidate pairs summed over those 37 seeds. Only the following seeds admit any pair passing both directions:

| Support $S_t$ | Robust edges $G_t$ | $M_t$ | Ordered matches |
|:---|:---|:---|---:|
| 123 | 12, 13, 23 | 45 | 1,804 |
| 1236 | 12, 13, 23, 36 | 45 | 766 |

At **either** seed, every chart list contains $4$ or $5$, because the two complementary parts of $45$ are nonempty. Hence its entire unit circle is contained in $F_4\cup F_5$ by closedness. Yet its own support misses both labels.

Apply this to the two forced centers $p,p'$. Their distance cannot equal one because neither belongs to the other's carrying supports. It cannot lie strictly between zero and one by the [unit separation gap](two-full-circles-unit-gap.md), since $F_4\cap F_5$ contains no arc. These exhaust the possible distances, proving the theorem.

The verifier separately confirms canonical orbit size 180 and noncontainment under every relabeling in the 21 downsets named in [the fourteen-face census](fourteen-palette-frontier.md) and the four subsequent fifteen-face masks $122875,229103,243709,245693$. This argument removes one orbit and does not give a sixteen-face lower bound.
