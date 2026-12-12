# At least fourteen distinct unit-equilateral palettes in any proper plane six-coloring

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** For the real plane or the plane of real-algebraic coordinates, every ordinary proper six-label coloring uses at least **fourteen distinct unordered three-label sets** on unit equilateral triangles. This does not settle whether such a coloring exists.

By the [thirteen-palette theorem](at-least-thirteen-triangle-palettes.md) and the [post-245724 census](seven-complementary-blocks.md), it suffices to exclude the four masks $81883,81885,90031,90043$. The two absent complementary blocks in each supply only **two** binary probes; they do not separate all six labels. The argument below never infers conull fine openings from these two probes.

## 1. Dense fine opens and conull binary opens

The mask $81885$ can already be excluded by swapping labels 4 and 5: the resulting mask $81899$ is a sublist of the [excluded profile $245739$](five-pair-245739-supporting-disks.md). For each of the other three allowed masks, take a measurable weak representative with the same allowed list and **dense** genuine fine opens by [same-profile transfer and dense opening](universal-profile-preserving-dense-open.md). The replay below includes $81885$ for completeness of the local combinatorial screen. Write $O_i$ for these open regions pure almost everywhere, $F_i=\overline{O_i}$, $S(p)=\{i:p\in F_i\}$. They give a closed cover. A genuine $i$-site cannot be unit from $F_i$, since otherwise approximate the second endpoint by a genuine one and translate the first with it to get an open violation. Thus every component of $F_i$ has diameter at most one by the connected distance-image argument. The [robust-contact-cycle theorem](robust-contact-cycles-closed-cover.md) gives a point $w$ with cyclic robust graph. As usual $ij$ is robust at $p$ if every neighborhood contains a nondegenerate compact continuum in $F_i\cap F_j$. The graph on $S(p)$ is connected by the same finite zero-dimensional detour argument as in [paired circle rigidity](paired-rainbow-cofaces-circle-separation.md).

Each completely absent block gives a binary sign according to the two sides of the missing balanced cut. Every permitted face is NAE in this sign. Applying this to the **measurable weak representative itself** gives a measurable binary NAE partition. Thus [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) supplies conull genuine binary opens $U_+,U_-$, and the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) applies to their closures, separately for each probe. In particular no unit circle is contained in either closed binary sign. These applications do not replace the measurable coloring by a partially colored dense open set.

For each probe, $O_i$ lies in the genuine binary open of its sign, and $F_i$ in the corresponding closed binary sign. Conversely if a spatial neighborhood misses the $F_i$ of every opposite-sign hue, it misses the entire opposite binary open: a nonempty intersection would have to meet some $O_i$ by density. By conull binary regularization this neighborhood belongs to the maximal genuine binary open of the specified sign. Thus a locally fixed single-sign upper list on the fine supports gives a genuine binary margin. At a site where both signs occur among the fine supports, both binary closures occur.

There is no need to treat a site with $S(p)=\{i\}$ as genuinely $i$ almost everywhere in a neighborhood. The open singleton region $V_i=\mathbb R^2\setminus\bigcup_{j\ne i}F_j$ contains $O_i$ densely and is contained in $F_i$. It has a spatial upper-list margin excluding all other supports. A point of $V_i$ cannot be unit from another point of $F_i$: approximate the latter by a point in $O_i$, translating the former within $V_i\subset F_i$. Whenever an exact all-genuine finite configuration is needed from open margins, a generic tiny common translation puts every site into the dense union of actual $O_i$.

## 2. Exact local screen

The global continuum graph is bounded above by the same common-star, bipartite-pruning and iterated matching tests as in the thirteen-palette theorem. The [standalone verifier](verify_at_least_fourteen_triangle_palettes.js) computes the following upper graphs $H$. A string $ij$ denotes an unordered pair, and the indicated triples specify the positive sides of the two absent cuts.

| Mask | Cuts | Edges of $H$ |
|---:|:---|:---|
| 81883 | 125, 135 | 12, 13, 15, 24, 34, 46, 56 |
| 81885 | 124, 135 | 12, 13, 24, 35, 46, 56 |
| 90031 | 134, 136 | 12, 13, 25, 34, 36, 45, 56 |
| 90043 | 125, 136 | 12, 13, 24, 25, 34, 36, 56 |

All are triangle-free, hence no triple of fine supports shares a nondegenerate continuum. Consequently on each circle there is a dense open set of angles on which the six slots at successive $\pi/3$ shifts have fixed exact lists, each a singleton or an edge of $H$. Indeed remove the finitely many closed triple-support angular sets and the boundaries of the six closed sets $F_i$ restricted to the circle on the circle, then intersect the six shifted dense opens. A two-list on a nonempty angular interval supplies a compact common subarc, hence its edge belongs to $H$. Every site of every chart has spatial upper-list margins by closedness.

Use the following tests at a support $S$ with candidate connected robust graph $G\subseteq H[S]$. These are the first screen of [the paired exclusion](245724-full-exclusion.md), with just two probes and the upper graph above:

1. Singletons avoid $S$ by the $V_i$ observation. Adjacent slots have disjoint literal sets: if a circular arc in $F_i$ has a unit contact transverse to its tangent, the other site cannot be in $F_i$. Otherwise approximate that site by genuine $i$ and re-solve the unit equation on the arc by the strict near/far brackets. Same-circle consecutive slots are transverse.
2. For each probe mixed at $S$, adjacent slots have unequal ternary signs ($+,-$, or $0$ for both signs). Equal nonzero signs allow a tiny common translation into the corresponding root sign, forbidden by NAE. Adjacent zeros give two rotating binary boundary arcs about a binary boundary center, forbidden by the [fixed-pivot veto](binary-boundary-unit-pair-rotation-veto.md). Both statements use the actual binary margins and closures from §1.
3. For every root $i\in S$ some selection of one fine literal per slot is legal with $i$ on every consecutive triangle. For every edge $ij\in G$, some one selection is legal with both roots. Use a genuine $i$-root arbitrarily near the center and generic tiny translations for the first test. For the second, a sufficiently small witnessing common continuum near the center admits a [fully genuine rim in the angular window](common-star-no-genuine-support-continuum.md). Translate this rim separately into either root hue retaining all peripheral genuine opens. This result needs only dense genuine opens. Different edges may use different selections.
4. Over all compatible rows for that same $S,G$, both nonzero signs of each probe must occur. Indeed on the circle the opposite closed binary sign is not the whole circle; an open subarc missing it has a dense chart, and all its fine supports have the required sign.

The verifier forms each row's maximal edge graph from its at most $2^6$ selections, then checks coverage by bitwise union over all rows containing the given $G$. The first pass enumerates every support with connected $H[S]$ and at least $|S|$ available edges and every connected cyclic subgraph. The following are **all** cyclic states passing the tests, with their compatible indexed rows and the union of slot lists occurring in those rows. Each displayed support has just one such graph, the induced four-cycle.

| Mask | $S(w)$ | Rows | Possible slot lists |
|---:|:---|---:|:---|
| 81883 | 1234 | 2 | 15, 46 |
| 81885 | none | 0 | none |
| 90031 | 3456 | 128 | 1, 2, 13, 25 |
| 90043 | 1234 | 2 | 25, 36 |

Thus 81885 is impossible. In the other three cases each slot contains exactly one of the two outside labels $d,e\notin S(w)$, alternating around the six slots.

## 3. A switch hexad and the reciprocal obstruction

On the dense chart set around $w$, mark a direction by $d$ or $e$ according to which outside label occurs. Both marks occur on open intervals, and shifting by $\pi/3$ exchanges them. Their closures cover the circle, so by connectedness they meet. Choose a direction in both closures, and let $q_0,\ldots,q_5$ be its six unit-circle sites at successive $\pi/3$ rotations about $w$. Each is approached by both marks; no assumption about which side or about a chart at the limit is needed. By closedness, each $S(q_j)$ contains the union of the literals mandatory with each mark: $1456$ for 81883, $12$ for 90031, and $2356$ for 90043.

Run exactly tests 1–4, **without** the cycle requirement, on every support containing that mandatory set. No further sector or simultaneous-wheel test is used. The only survivors, each with one connected graph, are:

| Mask | $S(q_j)$ | Rows | Possible slot lists |
|---:|:---|---:|:---|
| 81883 | 1456 | 130 | 2, 3, 12, 13, 24, 34 |
| 90031 | 12 | 2,434 | 3, 4, 5, 6, 13, 25, 34, 36, 45, 56 |
| 90031 | 123 | 38 | 4, 5, 25, 34, 36, 56 |
| 90031 | 125 | 38 | 3, 4, 13, 36, 45, 56 |
| 90043 | 2356 | 130 | 1, 4, 12, 13, 24, 34 |

The circle about $q_j$ goes through $q_{j+1}$. In a whole angular neighborhood of that bearing, every chart slot must be a subset of $S(q_{j+1})$, by spatial upper-list margins. For 81883 every possible slot meets $23$ while the target support is $1456$; for 90043 every slot meets $14$ while the target support is $2356$. Both are impossible.

For 90031 no row in any of the three states has a slot contained in $12$, so no target can have exact support $12$. Nor can two consecutive centers have the same remaining support: the $123$ row has no slot contained in $123$, and the $125$ row none contained in $125$. They must alternate. Choose a $123$ center with a $125$ neighbor. On a whole neighborhood of the bearing toward that neighbor the only possible slots are $5$ and $25$. By angular density and closedness this puts a short arc **through** the neighbor in $F_5$. That arc has a transverse unit contact with $w$, because the two centers and $w$ form an equilateral triangle. But $5\in S(w)=3456$, contradicting the transverse support test.

This excludes the last four thirteen-face families. The finite rows are only necessary conditions; no converse, regularity of fine boundaries, or preservation of every individual palette under ordinary transfer is asserted.
