# Guard changes force the exclusion of mask 98299

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** Every ordinary proper six-label coloring of the real or real-algebraic plane realizes at least one of
$
                         125,\quad256,\quad346,\quad356,\quad456
$
on a unit equilateral triangle. A weak measurable sample cannot avoid all five either. With increasing triples in lexicographic order from bit zero, the mask of the other fifteen faces is $98299$.

The decisive reduction selects two points where a local robust cycle uses hue 5 **and** a robust edge 25 is present. A general cycle through 5 need not have that edge. A [standalone verifier](verify_98299_grouped_guard_exclusion.js) performs the finite steps.

## 1. Forcing two changes

Apply [ordinary transfer](universal-six-palette-transfer.md) and [dense opening](universal-profile-preserving-dense-open.md), or only the latter to weak input. Use the dense genuine fine opens $O_i$, their closures $F_i$, the support $S(p)=\{i:p\in F_i\}$, and the local robust graph $G_p$ as in [the five clique-list exclusions, §1](five-fifteen-clique-exclusions.md). Its edges require nondegenerate compact common-support continua in every neighborhood, not necessarily through the point.

The [common-star](common-star-no-genuine-support-continuum.md) and [bipartite-link](guard-global-cone-six-contacts.md) rules give no common triple continuum and the following pair upper graph:
$
                       H=\{12,13,14,15,23,24,25,34,36,46,56\}.
$
Thus the only possible robust neighbors of 5 are $1,2,6$. Apply [two distinct changes of guard class](two-grouped-guard-changes.md) at hue 5 with classes
$
             \{1,6\}\text{ guarded by }6,\qquad
             \{2\}\text{ guarded by }2 .
$
Indeed the common rooted residual link $J_{15}=\{23,24,34\}$ omits 6 altogether, and the two other required omissions are automatic. A genuine 5-site seeing all other genuine hues at unit distance exists by the finite non-five graph argument of [the every-hue theorem](every-hue-robust-cycle.md).

Consequently some component of $F_5$ contains two distinct points $p,p'$, each with a simple robust cycle through 5 using one neighbor 2 and a second neighbor from $\{1,6\}$. In particular both points have a cycle through 5 and the edge 25. Their distance is at most one.

## 2. Row families and upper graphs

Use the [two-slot state screen](five-fifteen-clique-exclusions.md#1-state-space-with-triple-lists). Lists are singletons or edges of $H$. A state $t=(S_t,G_t)$ has at least two labels and a connected spanning subgraph of $H[S_t]$. Each ordered row $(x,y)\in R_t$ records lists on two chart slots separated by $\kappa=\pi/3$, in either orientation. The lists are disjoint, and singletons avoid $S_t$. Each root hue must admit a pair of peripheral choices giving an allowed face, and each robust edge admits some one pair working for both endpoints. The only omitted split is $125\mid346$; when $S_t$ is mixed the two lists must have different ternary signs (pure sides or mixed). Both pure signs must occur across the row family. These are precisely the cited genuine-wheel, binary rotation and no-closed-sign-circle tests.

This yields 1,231 states, 707 cyclic. Compress states with identical $S_t$ and **identical ordered row families** by taking the union of their graphs. The union is connected and gives exactly the same rows: each common row passes each edge test in the union, and adding edges cannot admit new rows. More importantly, the actual graph is a subgraph of this **envelope**, so a list fitting the actual graph still fits the envelope. A list fits if it lies in the support and, when double, belongs to the graph. Approaching chart slots eventually fit, by closedness and the neighborhood exclusions for nonrobust pairs.

There are 592 envelopes, 269 cyclic. A cycle through 5 is possible in 141 of the envelopes, tested by two distinct neighbors of 5 being connected after deleting 5. Retain the 84 also containing 25. This is a relaxation, not a demand that every edge of an envelope occur at the same point.

## 3. Two screens for adjacent switch vertices

Use [the phase and sector argument for 241503, §§2–3](241503-full-exclusion.md), now with only the one split. Write
$
                   A(R)=\bigcap_{(x,y)\in R}(x\cup y).
$
At each of the 84 seeds $t$, $A(R_t)\ne\varnothing$; its least element $b$ alternates in list membership on dense open angular charts. Mark a first slot $x$ by membership of $b$, and let $M$ be the union of the two intersections of $x$ over each mark separately. At a common limit of the two open mark classes, take the regular unit hexad $q_j=w+d_j$, $d_j=R_{j\kappa}d_0$, about the seed center $w$. Both marks approach every vertex, so each supports $M$ and at least two labels. Each hue in $J=S_t\cup M$ has a unit witness at $w$ or an adjacent vertex for every hexad vertex.

For any candidate state $u$ of a hexad vertex, filter $R_u$ in both orders. In $S_u\setminus x$ remove hues matching the sign of $y$ if $x$ is mixed and $y$ is pure. The remaining set must be nonempty and cannot be a singleton in $J$. This is exactly the bilateral tangent sector test: the slot hues are forbidden by exact unit contacts on the arc, the extra sign exclusion follows by a translated triangle, and a lone hue in $J$ would give a segment through the center transverse to its unit witness for a generic interior bearing. Recheck both pure signs. Write $R'_u$ for the filtered rows and $C_u=A(R'_u)$. Require $M\subseteq S_u$, both marks among first slots fitting $u$ from $R_t$, and some first slot fitting $t$ from $R'_u$.

Test states $u,v$ of $q_0,q_1$. Both marks must occur on first slots of seed rows fitting $u,v$ in order. For three lists in a column impose the **pair-extension** test: every choice of hues from any two extends to an allowed face with some choice from the third. At simultaneous dense open small offsets, lists in the same absolute direction at the three centers sit on a translated triangle. Its edges are transverse at generic offsets. As in the [translated triangle proof](241503-full-exclusion.md#3-consecutive-centers), genuinely approximate a prescribed first hue, solve the unit equation on the second hue's support arc, then translate to make the second genuine while retaining the first. The apex retains its upper margin and can be made genuine by a generic small translation. This gives pair extension without requiring arbitrary joint choices of all three labels.

* **Directed test.** As in [the clique-list proof, §2](five-fifteen-clique-exclusions.md), take $(x,y)\in R'_u$ fitting $t,v$. Require two further rows in $R_t,R'_v$ giving pair extension in **both** columns, strengthening mere disjointness. These are rotations by a common small offset of the two directions $w-q_0,q_1-q_0$ used at all three centers. Over all retained rows require nonemptiness and $S_v\cap\bigcap x=J\cap\bigcap y=\varnothing$. A common hue gives a through-arc at $w$ or $q_1$, transverse to a same-hue unit witness. Repeat in reverse.
* **Coupled test.** At the three centers $w,q_0,q_1$, write $W_m,X_m,Y_m$ for the lists in direction $d_m$ rotated by a common small offset. Use the rows $(W_4,W_3),(X_3,X_2),(Y_4,Y_5)$ from $R_t,R'_u,R'_v$ respectively. Require $X_3,Y_4$ to fit $t$, $X_2$ to fit $v$, $Y_5$ to fit $u$. Require rows $(X_3,X_4),(Y_4,Y_3)$ at the respective centers making $(W_4,X_4,Y_4)$ and $(W_3,X_3,Y_3)$ pass pair extension. Across passing choices $W_4$ must exhibit both marks, and $S_v\cap\bigcap X_3,\ S_u\cap\bigcap Y_4,\ J\cap\bigcap X_2,\ J\cap\bigcap Y_5$ must all be empty, by exactly the through-arc tests of 241503.

These criteria are symmetric under exchanging the two vertices and reversing the $W$ row; the marks reverse. Among 4,200,292 ordered candidate pairs summed over the 84 seeds, 45 seeds have any matches, totaling 4,820 ordered matches.

For each fixed seed use the simple [parity certificate](five-fifteen-clique-exclusions.md#3-counts-and-parity): some hue has its $C$-membership covering every matched edge and constant on the neighbors of each matched vertex. If so it alternates on all three circles of one parity, contradicting the [three-circle obstruction](three-circles-one-alternating-hue.md). This eliminates 41 of the 45 seeds.

## 4. Four states, no pair of distinct centers

The remaining envelopes are:

| Support | Upper graph | $A(R_t)$ |
|:---|:---|:---|
| 2356 | 23, 25, 36, 56 | 14 |
| 12356 | 12, 23, 25, 36, 56 | 14 |
| 2456 | 24, 25, 46, 56 | 13 |
| 12456 | 12, 24, 25, 46, 56 | 13 |

At both $p,p'$ hue 1 alternates. By the [single-hue unit gap](one-alternating-hue-unit-gap.md), they are exactly unit apart.

For any two of the four envelopes, possibly identical, consider all first slots at the first fitting the second, and vice versa. The verifier checks that in at least one direction there are **no** such slots or they **all contain 3 or all contain 4**. In the former case even one approaching chart is impossible. In the latter case density on both sides and closedness give a short arc in $F_3$ or $F_4$ **through** the opposite point, which also lies in $F_5$.

This violates the [guard cone theorem](guard-global-cone-six-contacts.md). Indeed the rooted link of 5 after deleting 3 is $\{14,16,24\}$, and after deleting 4 it is $\{13,16,23\}$, both bipartite. A compact subarc in the corresponding guard support with the $F_5$ point in its interior would have to lie in a cone of aperture at most $120^\circ$ with vertex there. Its opposite limiting tangents forbid this. Hence the two required changes cannot coexist, completing the exclusion.
