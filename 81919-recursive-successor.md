# A recursive 1-cycle successor or a square exit in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Throughout use a purified dense-open sample of $81919$, without any minimality assumption. Call $(p,j,L)$ a **node** if $j\in\{2,3,4,5\}$, $p\in F_1\cap F_j$ carries a simple robust cycle through 1, $F_1$ has a nontrivial component through $p$, and $L$ is the full common $F_1\cap F_j$ component of a nonempty open unit arc about $p$ of exact support $1j$. The [selected terminals](81919-double-arc-terminals.md) supply initial nodes. Every $L$ is a closed circular arc of positive angular length **strictly below** $60^\circ$, with two literal $1j$-cycle endpoints, by [strict seam length](81919-strict-seam-length.md).

**Theorem.** Every node has at least one of these two outcomes at an endpoint $t$ of $L$:

1. **Another node** $(t,k,L')$ with $k\ne j$, where a simple robust cycle at $t$ uses edge $1j$.
2. **Square exit:** up to exchanging 4 and 5, $j=4$, $S_t=1456$, the robust graph at $t$ is precisely the square $14,15,46,56$, and a nonempty open arc on $S(t,1)$ has exact support $45$. Both leaf components through $t$ are nontrivial. The full common component of this new arc is a closed unit-circle arc with two literal $45$-cycle endpoints.

In particular a core pair $12$ or $13$ **always** has a successor node. From any initial node there is either a finite chain to a square exit or an infinite succession of nodes. The latter assertion allows repetitions. This strengthens [two-generation descent](81919-two-generation-descent.md) by retaining hue 1 and all initial hypotheses except at a specified exit.

## 1. Reduction to endpoint alternators

Assume there is neither outcome. By symmetry take $I=1j=12$ or $14$. At each endpoint $v$ of $L$, the $F_1$ component is nontrivial because it contains $L$. Thus any exact $1k$ angular slot on its unit circle with $k\in S_v$ gives outcome 1; $k=j$ itself is impossible by the common-peripheral test for the robust $1j$ edge. Also such a $1k$ slot requires at least four supported labels at $v$ since the absent edge $1k$ leaves two additional neighbors needed for the cycle through 1.

When $I=14$ and $S_v=1456$, an exact angular slot $45$ yields outcome 2 by [the square argument, §4](81919-two-generation-descent.md). Thus it too can be excluded. For $S_v=145$ or $1456$, an angular slot $456$ is impossible by the through-line exclusion in [strict seam length, §2](81919-strict-seam-length.md), using the unit witness $p\in F_1$.

We show each of the two endpoints must have at least **two alternating hues among the three non-6 labels outside $I$**. Their alternator sets must then intersect. This is impossible by strict seam length and the [one-hue unit gap](one-alternating-hue-unit-gap.md).

## 2. Angular words and the finite check

Use the [standalone replay](verify-81919-recursive-successor.js). As in the strict length proof, take all connected robust graphs on supports $S\supseteq I$ in $K_5+\{46,56\}$ with a simple cycle using the literal edge $I$. Use rules 1–3 of its §2, the additional exclusions of §1 above, and the same merging of identical row sets for a fixed support. **Do not** apply its rule 4, which needs a unit-separated opposite endpoint.

Intersect $X\cup Y$ over all surviving ordered rows and restrict to non-6 hues outside $I$. If this intersection contains two hues we are done at the given state: each such hue belongs to exactly one list of every adjacent pair by disjointness, hence is an alternator on dense open charts.

In the other states enumerate six-slot cyclic words $w$ respecting the rows. For $i=0,1,2$ require
$$
 T_i=S\cap\bigcap_{m=i,i+3}\left[D(w_m,w_{m-1})\cap D(w_m,w_{m+1})\right]
$$
to be nonempty, and reject a singleton if its sole label occurs anywhere in the word. As in [strict seam length, §2](81919-strict-seam-length.md), use $D(X,Y)=\{c:\exists y\in Y\ \forall x\in X,\ cxy\text{ legal}\}$; the proof by perturbing the apex first works in both opposite open tangent sectors. At each of these sectors only labels of $T_i$ can occur genuinely. For a singleton this gives a short through-line of the one closed hue. Such a line can be chosen transverse to any fixed unit witness of that hue, giving the stated rejection.

Here are the replay counts:

| $I$ | raw feasible graphs with rows | merged | direct two marks | word check needed | split below |
|---|---:|---:|---:|---:|---:|
| 12 | 583 | 62 | 58 | 4 | 4 |
| 14 | 643 | 69 | 53 | 16 | 16 |

## 3. The two word families cannot coexist

In each state still needing a split the support is $1a45$ or $1a456$, where $\{a,b\}=\{2,3\}$. Call a list special if it contains 6 or equals $45$. Split words into family A (some special list) and family C (none). The replay verifies that **within either family** the intersection of adjacent unions already gives two of the three required marks. It also checks the following properties for every word.

Every C-word has the label $a$ somewhere. Every A-word alternates the exact list $1b$ with special lists. Suppose both families occur on actual charts at the same center $v$. Choose an actual A-word.

* If it has a list containing both $4,5$, take the opposite $1b$ slot. On the corresponding bilateral tangent sectors only $a$ can be genuine: the $45$ labels exclude themselves and the opposite slot excludes 1 and $b$; 6 is excluded by $D(1b,Y)$ for its neighboring special list $Y\subseteq456$, as no one label there completes both $61$ and $6b$. This singleton is also checked directly in the replay. The resulting through-line of $F_a$ precludes the C-word's unit witness in $F_a$.
* Otherwise every special list of this A-word is the same pair $d6$ for one leaf $d$. Write $c$ for the other leaf. The replay verifies that $ac$ is not robust at $v$, and that **every** C-word has the list $ac$ at all three positions of one parity. The A-word yields six small radial sectors at $60^\circ$ intervals in which only $a,c$ can occur genuinely: each pair of opposite slots excludes $1,b,d,6$. Each sector is monochromatic in the closed supports. Indeed the other closed hues are excluded by density, and throughout a small neighborhood $ac$ is not robust by closedness. Connectedness of each local robust graph then allows only one supported label, constant on each connected sector.

In the latter case take six short radial segments from $v$, one in each sector, keeping their angles spaced by $60^\circ$. Fix three common $ac$ unit witnesses from a C-word at bearings $120^\circ$ apart. Rotate the six segments together slightly if necessary to make every projection onto a witness bearing nonzero. Any two rays of the same hue must have the same signs against all three bearings, or the witness of that hue would strictly straddle their connected union through $v$. But the three perpendicular lines cut directions into six sectors of width $60^\circ$ with distinct sign patterns. The six rays have six distinct patterns, impossible with two hues.

Thus only one family occurs at a given center. This proves the two alternating marks at each endpoint and completes the proof.

## 4. Scope

The alternatives apply in the unminimized sample inside original ordinary admissions. The positive labels, arcs, robust cycle witnesses and distances along any chosen chain persist under enlargement. Exact lists, the full-component designation, excluded edges and forced choices of successor in the enlarged sample need not persist. No distinctness of all nodes in a succession, escape to infinity, or exclusion of the profile follows solely from this theorem.
