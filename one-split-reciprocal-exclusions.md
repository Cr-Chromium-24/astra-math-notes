# Three fourteen-palette exclusions from two directions at a time

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** None of the masks $81887,90047,98043$, in increasing lexicographic triple order from bit zero, can be an allowed family of unit-equilateral palettes for an ordinary proper six-label coloring of the real or real-algebraic plane, or for a measurable weak sample. All three have exactly one missing complementary split. Together with the earlier exclusions of the other five-double masks in the [fourteen-palette census](fourteen-palette-frontier.md), this rules out exactly fourteen faces with five doubled blocks. The six-double cases do not follow from this statement.

We use a [standalone finite verifier](verify_one_split_reciprocal_exclusions.js). The two geometric ingredients specific to this check are a bipartition of the possible circular lists at a cycle center, and three centers tested in the same two absolute directions. No sector lemma, Cartesian choice of endpoint hues or smoothness of the fine supports is used.

## 1. Fine supports, states and two-slot rows

Apply [ordinary-to-weak transfer](universal-six-palette-transfer.md) and [profile-preserving dense opening](universal-profile-preserving-dense-open.md), or only the second step for a weak input. Its [certificate table](verify_universal_profile_preserving_dense_open.py) has explicit rows for all three masks. Take the resulting measurable weak sample with genuine fine opens $O_i$ of dense union, $F_i=\overline{O_i}$, $S(p)=\{i:p\in F_i\}$. Define the robust graph $G(p)$ on $S(p)$ by requiring a nondegenerate compact continuum in $F_i\cap F_j$ in every neighborhood of $p$ for an edge $ij$. These witnesses need not contain $p$. The graph is connected by the local detour argument of [paired circle rigidity](paired-rainbow-cofaces-circle-separation.md), and the [closed-cover theorem](robust-contact-cycles-closed-cover.md) gives some center with a cyclic graph. Indeed genuine-to-closed same-hue unit noncontact bounds component diameters by one.

For each mask the indicated side and its complement are absent. The upper graph $H$ for continuum contacts follows by [common-star](common-star-no-genuine-support-continuum.md) and [bipartite link pruning](guard-global-cone-six-contacts.md). The verifier computes these graphs from the face bits; no matching propagation changes them.

| Mask | Probe side | Edges of $H$ |
|---:|:---|:---|
| 81887 | 135 | 12, 13, 15, 24, 34, 35, 46, 56 |
| 90047 | 136 | 12, 13, 24, 25, 34, 36, 45, 56 |
| 98043 | 125 | 12, 14, 15, 23, 25, 34, 46, 56 |

Each triangle in $H$ is a side of the missing split. By [the missing-side continuum veto](missing-split-side-obstruction.md), there is no triple-support continuum. Thus about **any** center a dense open set of directions has locally fixed exact angular lists, each a singleton or an edge of $H$. Delete the angular triple loci and the relative boundaries of the finitely many closed supports, then take any needed finite intersections of shifted dense open sets. Closedness of absent supports gives spatial upper-list margins.

Use a state $t=(S,G)$ with at least two supported literals and connected $G\subseteq H[S]$. Its candidate rows $Z_t$ are **ordered pairs** of lists at directions spaced by $\pi/3$, in either order. The following are necessary tests, as in [the fourteen-palette proof, §§1–2](at-least-fourteen-triangle-palettes.md).

1. Singletons avoid $S$. The two lists are disjoint: a unit incidence transverse to a short closed-support arc forbids the arc hue at its other end, by genuine approximation and re-solving for a unit distance on the arc.
2. If the probe is mixed at $S$, adjacent ternary signs $+,-,0$ (zero for a mixed list) differ. Equal nonzero signs contradict NAE by translation into the indicated root sign. Equal zeros contradict the [fixed-pivot binary rotation veto](binary-boundary-unit-pair-rotation-veto.md).
3. For each root hue some choice of one literal per slot gives a permitted face with that root. For each robust edge, one choice works with both its endpoints as roots. Use dense genuine translations in the first test, and a small witnessing continuum and the [genuine-wheel lemma](common-star-no-genuine-support-continuum.md) in the second. Choices for distinct edges are not identified.
4. Over all rows at this state both nonzero signs must occur. Indeed the measured missing split is binary NAE, so [binary regularization](arbitrary-measurable-binary-nae-genuine-opens.md) and the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md) give open subarcs missing each opposite closed sign. As in the fourteen-palette proof, fine closures lie in their respective binary closures, and a spatial upper list of one sign gives a genuine binary margin by density of the fine opens. Only binary opens are required to be conull.

The verifier forms the maximal graph for each row by taking the union of the induced upper edges on all root sets compatible with a fixed slot choice, over at most four choices. It enumerates all connected $G$ and computes coverage over rows whose maximal graph contains $G$. It need not decide whether any longer wheel can actually be realized.

## 2. From a cyclic state to a marked hexad

At a forced cycle center $w$ the state $p$ must be among those with $|E(G)|\ge|S|$. For each such state form the graph whose vertices are the lists occurring in $Z_p$, with edges the possible adjacent pairs. The verifier checks in every case a bipartition $A,B$ of these vertices; both
$
                       a=\bigcap_{L\in A}L,\qquad b=\bigcap_{L\in B}L
$
are nonempty and disjoint. Moreover $M=a\cup b$ satisfies $M\cup S(w)=\{1,\ldots,6\}$. This bipartition need not be the probe partition: its vertices are lists, not literals.

On the dense open angular set of six simultaneous shifted charts at $w$, membership in $A,B$ alternates under shift by $\pi/3$. The two resulting nonempty open sets of bearings have closures meeting because the closures cover the connected circle. Any common limit bearing and its six shifts give a regular hexad $q_j$, $j\bmod6$, on the unit circle about $w$, each site approached by both marks. Thus $M\subseteq S(q_j)$ at all six sites. If $a$ is a pair, every approaching $A$-chart has exactly this pair and supplies short common arcs arbitrarily near each $q_j$; hence $a$ is robust there. Likewise for $b$. This is the only state information imposed at the hexad before the reciprocal test. No chart or one-sided limit at the switch itself is assumed.

## 3. Two absolute directions at three centers

Write $q,r$ for any two adjacent hexad vertices, in either order. The two directions
$
                      R_\delta(r-q),\qquad R_\delta(w-q)
$
are separated by $\pi/3$ up to order. At **each** center $q,r,w$ take a row in these same two directions. A dense open set of small nonzero $\delta$ has simultaneous exact charts. Denote the rows by $(X_q,Y_q),(X_r,Y_r),(X_w,Y_w)$, respectively. They satisfy two tests:

* $X_q$ is a subset of $S(r)$, and if a pair it is robust at $r$. Similarly $Y_q$ is admitted at $w$. These statements hold for all sufficiently small offsets because the two sites tend to $r,w$, respectively. The absent fine supports have positive neighborhood gaps, and each nonrobust pair misses all nondegenerate common continua in a neighborhood. An exact pair subarc there would be such a continuum after shortening.
* The three lists in each column are pairwise disjoint. The three sites are the equilateral centers translated by the same unit vector. The three unit edges are transverse to the short support arcs for all sufficiently small nonzero offsets: tangency requires the variable radius parallel to a fixed edge, with only isolated exceptional offsets. The transverse support test applies individually to each edge.

Intersect $X_q$ over all candidate row triples passing both tests. **The intersection must be empty, and the candidate family nonempty.** Otherwise a common hue $i$ gives a whole short arc through $r$, centered at $q$, in $F_i$, by density on both sides of zero and closedness. If $i\in S(w)$, use the transverse unit witness $w$. Otherwise $i\in M$; use the other hexad neighbor of $r$, distinct from $q$. The regular hexagon ensures that this witness is also transverse to the arc. Both cases violate the transverse support test. This uses $M\cup S(w)$ from §2; it does not assume the common arc itself is genuine.

Call this the test $q\to r$. The very same pair of geometric centers must also pass $r\to q$, using the directions measured at $r$. The two tests need not choose the same angles or rows. Their **states** are fixed at the centers.

## 4. Exact replay

For each seed state $p$, let $P_p$ be all the single-center states containing the forced $M$ and the required robust pairs from §2. Count all $\sum_p |P_p|^2$ ordered state pairs for adjacent sites, including equal states. The verifier initializes each list intersection to all six labels, so an empty row-triple family fails. Its enumeration gives:

| Mask | States | Cyclic seeds | Ordered pairs over seeds | Passing $q\to r$ | Passing both |
|---:|---:|---:|---:|---:|---:|
| 81887 | 101 | 12 | 7,467 | 303 | 0 |
| 90047 | 101 | 12 | 7,467 | 321 | 0 |
| 98043 | 101 | 12 | 7,467 | 310 | 0 |

Since any actual adjacent pair must pass both, no seed can occur. This contradicts the robust-cycle theorem for each allowed list.
