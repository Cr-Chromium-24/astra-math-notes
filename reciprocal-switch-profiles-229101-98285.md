# Reciprocal switch contacts exclude the fourteen-face masks 229101 and 98285

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Neither allowed family admits an ordinary proper six-coloring of the real or real-algebraic plane, nor a measurable weak sample. With bits in increasing lexicographic order from $123$, the lists are
$
\begin{aligned}
229101 &: 123,\ 125,\ 126,\ 135,\ 136,\ 145,\ 156,\ 234,\ 235,\ 236,\ 245,\ 246,\ 345,\ 346,\\
 98285 &: 123,\ 125,\ 126,\ 135,\ 136,\ 145,\ 146,\ 156,\ 234,\ 235,\ 236,\ 245,\ 246,\ 345 .
\end{aligned}
$
In both, the balanced splits $124\mid356$ and $134\mid256$ are missing. We use the [missing-split side obstruction](missing-split-side-obstruction.md) to reduce to one four-cycle and then exclude its reciprocal contacts. This is a restriction on the allowed palettes, not a proof of a fifteen-face lower bound.

## 1. Preliminaries and explicit upper graphs

By [ordinary-to-weak transfer](universal-six-palette-transfer.md) and [same-profile dense opening](universal-profile-preserving-dense-open.md), take a measurable weak representative with dense genuine fine opens $O_i$ and the same allowed list. The [dense-opening replay](verify_universal_profile_preserving_dense_open.py) has explicit rows for both masks. Let $F_i=\overline{O_i}$, $S(p)=\{i:p\in F_i\}$, and $G(p)$ be the robust graph on $S(p)$: an edge means every neighborhood of $p$ contains a nondegenerate compact continuum in the two corresponding closed supports. The graph is connected by the local finite zero-dimensional detour argument of [paired circle rigidity](paired-rainbow-cofaces-circle-separation.md). The [robust-cycle theorem](robust-contact-cycles-closed-cover.md) gives some $p$ with a cycle, since genuine-to-closed equal-hue noncontact at unit distance bounds each closed component diameter by one.

Each missing split gives a binary NAE probe of the measured coloring. As in the side obstruction, its genuine binary opens are conull and the fine closures refine the corresponding closed signs. We need only density of the fine opens. At any center $p$, a side $P$ of either split has an open unit-circle subarc with fine supports contained in $P$, by the [no-closed-sign-circle theorem](binary-nae-no-closed-sign-circle.md). We will use the following conclusions of the side obstruction:
- For any upper graph $H$ of nondegenerate common continua, a side $P$ cannot be fully present in $S(p)$ with every edge of $H[P]$ robust at $p$.
- No side $P$ has a threefold support continuum. For any supported root hue $i\in S(p)$, no unit neighbor can have exact list $\{i\}$. More generally, at a robust pair $ij$ no unit neighbor can have its support contained in $\{i,j\}$. The singleton statement applies to **each** supported hue, even when $S(p)$ has many members.

Here are upper graphs for the two cases:
$
 H_0=\{12,13,14,25,35,46,56\}\quad(229101),\qquad
 H_1=H_0\cup\{36\}\quad(98285).
$
To check them use $L_i$ for the rooted link and $J_{ij}=L_i\cap L_j$. A [common star](common-star-no-genuine-support-continuum.md) or a [bipartite one-sided pruned link](guard-global-cone-six-contacts.md) excludes the indicated contact. The following table exhausts the excluded pairs. Entries are the edge sets of the stated certificates.

| Pair | 229101 | 98285 |
|:---|:---|:---|
| 15 | $J_{15}=23$ | $J_{15}=23$ |
| 16 | $J_{16}=23$ | $J_{16}=23$ |
| 23 | $L_2\setminus3=15,16,45,46$ | same |
| 24 | $L_4\setminus2=15,35,36$ | $L_4\setminus2=15,16,35$ |
| 26 | $L_6\setminus2=13,15,34$ | $L_6\setminus2=13,14,15$ |
| 34 | $L_4\setminus3=15,25,26$ | $L_4\setminus3=15,16,25,26$ |
| 36 | $L_6\setminus3=12,15,24$ | retained |
| 45 | $J_{45}=23$ | $L_4\setminus5=16,23,26$ |

For either upper graph the only possible triangle is $356$, a missing side, so by the preceding facts **no** three supports have a common nondegenerate continuum. About any center, on a dense open set of bearings the support list is fixed locally as a singleton or a pair in $H$. Indeed remove angular triple loci and the relative boundaries of the finitely many closed support sets. Intersecting finitely many shifts preserves open density. Each list is a spatial upper bound near its site. Consecutive lists at angular spacing $\pi/3$ are disjoint, since a shared hue would give a transverse unit contact to a circular arc of that closed hue: approximate the other site by genuine points of the hue and re-solve the unit equation on the arc, impossible.

For every robust edge $ij$ at the center and any such two consecutive slots $X,Y$, some edge of $J_{ij}$ runs from $X$ to $Y$. Indeed take a small witnessing continuum and an angular window with the two spatial margins retained. The [genuine-wheel lemma](common-star-no-genuine-support-continuum.md) supplies simultaneous genuine rim sites there. Tiny common translations into either supported root hue preserve the same two rim hues, giving the asserted common-link edge.

## 2. The forced cycle and its switch hexad

Any simple robust cycle passing through $4$ uses $14,46$ and at $1$ one of $12,13$. That gives all edges of $H[124]$ or $H[134]$, with all the corresponding vertices, impossible by the side obstruction. A cycle avoiding $4$ but passing through $6$ is possible only in $H_1$ and must use $36,56$. If it uses $35$, it is the forbidden full triangle $356$; otherwise it uses $25$ at $5$, giving all edges $25,56$ on $256$, again impossible. Thus the forced cycle must be
$
                       1-2-5-3-1 .
$
Let $w$ be its center. The argument allows extra supports or edges at $w$.

Every dense-chart slot on $S(w,1)$ meets $46$: within $1235$ a singleton is impossible, and each allowable two-list there is a robust cycle edge. Consecutive slots are disjoint, so one contains $4$ and the other $6$, but neither contains both. By $H_0,H_1$ the corresponding options are $\{4\}$ or $\{1,4\}$, and $\{6\},\{5,6\}$ or $\{3,6\}$. For both masks,
$
                  J_{13}=\{25,26,45\},\qquad J_{25}=\{13,16,34\}.
$
Since $2$ is absent from those slots, the first link forces $45$, and thus the $6$-slot is $56$. The second link then forces $16$, hence the $4$-slot is $14$. The two exact lists **alternate $14,56$**.

Take a dense open set of exact angular charts invariant under the six shifts. The two marks $14,56$ each occur on open intervals and are interchanged by $\pi/3$; their closures cover the connected circle and therefore meet. Choose a bearing in both closures and its shifts, giving a regular hexad $q_0,\ldots,q_5$ on $S(w,1)$. Each $q_j$ has both $14$ and $56$ as **robust** edges: every neighborhood contains short compact common arcs of each type, by the definition of the two closures. In particular $1456\subseteq S(q_j)$. No slot list is asserted at the limiting bearing.

## 3. No additional hue at a switch

Fix a hexad site $q$. Neither $12$ nor $25$ can be robust there: together with $14$ or $56$, respectively, it would exhaust the side $124$ or $256$. Thus $2$ is absent by connectivity. Likewise $13$ is barred by $134$. For $H_0$, the only other way to attach $3$ is $35$, but $35,56$ would exhaust $H_0[356]$. This removes $3$ as well.

For $H_1$ suppose $3$ is present. Exactly one of $35,36$ must be robust: at least one for connectivity and not both by the $356$ side. Write that edge as $3v$ and let $u$ be the other of $5,6$. On an open arc of $S(q,1)$ only labels in $356$ are supported. All three are supported at the center. The robust edges $3v,56$ forbid those two-lists, so every dense-chart list on this arc must be $X=3u$.

For a consecutive list $Y$, disjoint from $X$, the common link of $3v$ forces $1\in Y$: for $X=35$ use $J_{36}=\{12,15,24\}$; for $X=36$ use $J_{35}=\{12,16,24\}$. Also $J_{14}=\{23,25,26,35\}$ requires $2$ or $5$ in $Y$. The pair $15$ is unavailable in $H_1$, so $Y=12$. But both $X$ and $Y$ are mixed in the $134\mid256$ probe, as is $q$. Two open arcs of that binary boundary rotating by $\pi/3$ about a binary boundary center violate the [fixed-pivot rotation veto](binary-boundary-unit-pair-rotation-veto.md). This excludes $3$ also for $H_1$.

## 4. The reciprocal contradiction

Consequently every $q_j$ has exact support $1456$. The induced upper graph is just the path $1-4-6-5$, so all its edges are robust there by connectivity. Around $q_j$, consider a small angular neighborhood of the bearing toward $q_{j+1}$. These two sites are unit apart, and by closedness of the other fine supports every list there lies in $1456$. A dense angular chart in that neighborhood must have a singleton or an edge of the path. Each is forbidden by the supported singleton or robust pair test at $q_j$, the final contradiction.
