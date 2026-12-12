# Reciprocal compatibility forces repeated two-label circles in profile 98297

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** The fourteen-face list $98297$ in lexicographic order,
$
        123,\ 126,\ 134,\ 135,\ 136,\ 145,\ 146,\ 156,\ 234,\ 235,\ 236,\ 245,\ 246,\ 345,
$
is impossible for a proper six-label coloring of the real or real-algebraic plane, or for a measurable weak representative. The proof uses the [missing-split side obstruction](missing-split-side-obstruction.md), a finite two-center screen, and the [two-circle $\sqrt3$ obstruction](two-full-axis-circles-sqrt3-veto.md). Individual circles need not have any particular regularity beyond the stated support tests.

## 1. One robust cycle and a switch hexad

Take a measurable weak representative with the same allowed list and dense genuine fine opens by [ordinary-to-weak transfer](universal-six-palette-transfer.md) and [profile-preserving dense opening](universal-profile-preserving-dense-open.md); its [certificate table](verify_universal_profile_preserving_dense_open.py) contains $98297$. Use closed genuine supports $F_i$, support list $S(p)$, and local robust graph $G(p)$ as in the side obstruction. Robust edges require nondegenerate compact common continua in every neighborhood, not necessarily containing $p$. We use local connectedness of the **graph** by the finite detour argument in [paired circle rigidity](paired-rainbow-cofaces-circle-separation.md), with no local connectedness assumption on the supports. The [closed-cover cycle theorem](robust-contact-cycles-closed-cover.md) supplies a robust simple cycle somewhere, since the components of $F_i$ have diameter at most one.

The missing splits are $124\mid356$ and $125\mid346$. Their binary NAE probes have conull genuine opens; the genuine **fine** union is only required to be dense. The upper graph for continuum contacts after the [common-star](common-star-no-genuine-support-continuum.md) and [one-sided bipartite pruning](guard-global-cone-six-contacts.md) tests is
$
                          H=\{12,13,14,24,25,36,46,56\}.
$
The [exact verifier](verify_98297_reciprocal_carriers.js) checks this directly from the list. Its only triangle is $124$, a missing side. By the side obstruction there is no triple-support continuum, since it would give a triangle in $H$ and the full triple on a missing side cannot carry a continuum.

A robust simple cycle cannot use $3$: it would use $36$ and at $6$ either $46$ or $56$, exhausting the upper edges on $346$ or $356$ respectively. A cycle without $3$ that uses $1$ must use $12$ and $14$, then either $24$ or $25$ at $2$. This exhausts the upper edges on $124$ or $125$. These cases contradict the side obstruction. Thus the cycle must be $2-4-6-5-2$, at some center $w$.

On a dense open union of angular charts of any unit circle the six slots separated by $\pi/3$ are locally fixed exact singletons or pairs in $H$. This follows by deleting the angular triple-support loci and boundaries of all the closed support sets on the circle, and intersecting the six shifted dense open sets. Consecutive lists are disjoint by transverse same-hue exclusion as in [the fourteen-palette argument](at-least-fourteen-triangle-palettes.md). Each slot about $w$ meets $\{1,3\}$: among $2456$ the only possible two-lists are robust cycle edges and singletons are supported at $w$, both forbidden by §1 of the side obstruction. Disjointness makes $1$ and $3$ alternate as the unique such marks on the slots. Their marked sets on the six-shift-invariant dense open angular set are nonempty and open; their closures cover the circle and meet. Choosing any bearing in both closures and rotating it in six steps gives a regular hexad $q_j=w+u_j$, with $u_j=(\cos(t+j\pi/3),\sin(t+j\pi/3))$, indexed modulo six. We have $1,3\in S(q_j)$ for every $j$.

## 2. The two-center screen

At each $q_j$ the state consists of $S=S(q_j)\supseteq\{1,3\}$ and the actual connected robust graph $G\subseteq H[S]$. Apply exactly the single-center tests 1–4 from [the fourteen-palette argument, §2](at-least-fourteen-triangle-palettes.md), with the two probes and upper graph of the present list:

* Singletons avoid $S$; consecutive lists are disjoint. In each probe mixed at $S$, consecutive ternary signs $+,-,0$ are unequal, with $0$ for a mixed list.
* Every root in $S$ has some peripheral word selecting one literal from each of the six lists, legal on the six consecutive triangles. For each robust edge, one word works for both its roots. This uses the [genuine-wheel lemma](common-star-no-genuine-support-continuum.md), not a simultaneous choice for different edges.
* Across **all** compatible rows for that same state, both nonzero signs of each probe must occur by the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md).

There is no sector test. Function **build** of the verifier enumerates all rows with choices of at most $2^6$ words per row and retains 21 states over all eligible support masks. Let $Z_t$ be the full set of compatible rows retained for a state $t$. We use the following two-center test on an ordered adjacent pair $q_j,q_{j+1}$ with states $t,u$.

Index the first center's row $X$ by directions $R_\delta u_{j+3+k}$, and the second's row $Y$ by $R_\delta u_{j+4+k}$, $0\le k<6$. In a dense open set of small nonzero offsets both rows exist. Consider all row pairs $X\in Z_t,Y\in Z_u$ satisfying:
1. $X_5$ is a subset of the support at $q_{j+1}$, and if a pair, an edge of its robust graph. Similarly $Y_1$ is admitted at $q_j$.
2. $X_k\cap Y_{k-1}=\varnothing$ for all $k\bmod6$.

These tests hold for all sufficiently small such offsets. The reciprocal slots approach the opposite centers, giving the support inclusions by closedness. A pair not robust at a limiting center cannot occur on a short exact subarc inside a neighborhood of that center forbidding its common continua. Item 2 uses the identical radius vectors of those slots: the sites differ by a fixed unit vector, transverse to their short arcs at all sufficiently small nonzero offsets. Even a parallel radius at zero causes no exception on this punctured interval.

Require that the intersection of the reciprocal $X_5$ lists across all the candidate pairs be empty, and likewise for $Y_1$. An empty family fails. Indeed a common literal $i$ would put a short arc through the opposite center in $F_i$, by density on both sides of the bearing and closedness. For $X_5$ this arc through $q_{j+1}$ is transverse to the unit contact with $w$ for $i\in\{2,4,5,6\}$, or with $q_{j+2}$ for $i\in\{1,3\}$. These witnesses are in $F_i$, impossible by the transverse support test. For $Y_1$ use $w$ or $q_{j-1}$. Nothing is imposed on the slot toward $w$, and no equality of the two actual states is assumed.

## 3. A bipartite compatibility graph

Of $21^2$ ordered pairs, 22 pass. Discarding isolated states, the compatibility graph is the disjoint union of $K_{1,7}$ and $K_{2,2}$. In each component one bipartition class forces a fixed two-label closed carrier on the *whole* unit circle of every center in that class. The verifier uses the full $Z_t$, not just the near-reciprocal rows, to check this claim.

| Component and class | Support | Robust edges | Union of possible slot lists | Carrier |
|:---|:---|:---|:---|:---|
| $K_{1,7}$, central vertex | 1236 | 12, 13, 36 | 14, 25, 4, 5 | 45 |
| $K_{2,2}$, first | 12346 | 12, 13, 14, 46 | 24, 25, 36 | 23 |
| $K_{2,2}$, first | 123456 | 12, 13, 14, 46, 56 | 24, 25, 36 | 23 |
| $K_{2,2}$, second | 12346 | 13, 14, 24, 36 | 12, 46, 56 | 26 |
| $K_{2,2}$, second | 123456 | 13, 14, 24, 25, 36 | 12, 46, 56 | 26 |

Every listed slot meets the indicated pair, so the carrier assertion follows from angular density and closedness. The six actual states form a closed walk in a single component, possibly with repetitions. Hence on one parity the three centers all carry complete circles in one fixed pair. That pair is a nonedge of $H$, so its two closed fine supports share no nondegenerate arc. Two such same-parity centers are at distance $\sqrt3$, contradicting the [two-full-circle obstruction](two-full-axis-circles-sqrt3-veto.md). This proves the stated exclusion.
