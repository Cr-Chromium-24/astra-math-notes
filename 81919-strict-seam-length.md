# No full sixty-degree 1j seam at a 1-cycle center in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Work in a purified dense-open $81919$ sample, without any minima. Suppose $I=\{1,j\}$, $j\in\{2,3,4,5\}$, and $p\in F_1\cap F_j$ has a simple robust cycle through 1. Suppose at least one of these two hues has a nontrivial component through $p$. Let a nonempty open unit arc centered at $p$ have exact support $I$. By [the literal endpoint theorem](double-arc-literal-endpoints.md), its full $F_1\cap F_j$ component $L$ is a closed circular arc, of angular length at most $60^\circ$, whose two endpoints each have a simple robust cycle using edge $1j$.

**Theorem.** The angular length of $L$ is **strictly less** than $60^\circ$. Its endpoints are thus strictly less than one apart and cannot share even a single alternating hue, by the [one-hue gap](one-alternating-hue-unit-gap.md).

The proof uses a finite [standalone replay](verify-81919-strict-seam-length.js). It neither assumes nor excludes further double arcs at either endpoint. The key is to use the **same three centers** for both sides of an angular perturbation of their equilateral triangle.

## 1. Two endpoint restrictions at equality

Suppose equality holds. With $e(\theta)=(\cos\theta,\sin\theta)$ and $\kappa=\pi/3$, put
$$
             p=0,\qquad t=e(0),\qquad u=e(\kappa).
$$
Thus the two endpoints $t,u$ are themselves unit apart. By symmetry among the two core labels $2,3$ and among $4,5$, take $I=12$ or $14$.

For every $i\in I$, $F_i$ near $t$ is contained in the **closed** unit disk about $u$. Otherwise a point of $F_i$ close to $t$ has distance below one to $t$ and above one to $u$, strictly straddling the connected $L\subset F_i$. The reverse statement holds near $u$. Consequently:

* On an open subarc of $S(t,1)$ near $u$, a locally constant list cannot be contained in $I$. Indeed points arbitrarily close to each such arc point, strictly exterior to the disk about $t$, have only hues outside $I$, so closedness gives a hue outside $I$ on the arc as well. Use the same restriction with $t,u$ reversed.
* Given any open bilateral tangent sectors at $t$, one can find true points arbitrarily close to $t$ within the sectors and strictly outside the disk about $u$, by taking a direction into its exterior half-plane. Their hues lie in $S_t\setminus I$, where $S_t$ denotes the support at $t$. Again use the same restriction at $u$.

## 2. The finite local states

For each of $p,t,u$ use its supported set $S\supseteq I$ and its connected robust graph $g$ contained in $H=K_5+\{46,56\}$. At $t,u$ require a cycle using edge $I$; at $p$ require any cycle through 1. On a dense open angular chart the six lists at directions spaced by $\kappa$ are locally constant. As in [the terminal proof, §§1–2](81919-double-arc-terminals.md), the following rules apply to each ordered pair $X,Y$ of adjacent lists.

1. Each list is a singleton, a pair of $H$, or $456$. A singleton misses $S$. The lists are disjoint. Neither $14$ nor $15$ can be adjacent to a list containing 6, by the guard rule in that proof.
2. For each edge $ab$ of $g$ there are $x\in X,y\in Y$ such that both $axy,bxy$ are legal rainbow triples. All non-6 rainbow triples are legal; the link of 6 is $12,13,23,14,15$. The choices may depend on the edge.
3. At a center of support $145$ or $1456$, exclude a $456$ list. Its arc excludes genuine $456$ on a pair of open opposite tangent sectors, so a short through-line at this center in those sectors belongs to $F_1$. Each of our centers has a unit witness in $F_1$ at another center. Choosing the line transverse to that witness's circle gives a strict straddle.
4. At $t,u$ impose both
$$
 (S\setminus I)\cap D(X,Y)\ne\varnothing,\qquad
 (S\setminus I)\cap D(Y,X)\ne\varnothing,\qquad
 D(X,Y)=\{i:\exists y\in Y\ \forall x\in X,\ ixy\text{ legal}\}.
$$

Here is a justification of the **single** $y$ in rule 4. On narrow punctured bilateral tangent sectors at the center $v$ for the first slot arc $X$, sufficiently close sites have a unit neighbor on that arc, by strict angular bracketing. Choose a genuine point of hue $i$ there exterior to the opposite disk, as in §1. With the contact written $z=v+e(\theta)$, the genuine point is $z+w$ with $|w|=1$ near $-e(\theta)$. One equilateral apex $z+R_{\pm\kappa}w$ lies near the adjacent $Y$ slot inside its upper-list neighborhood. Vary $\theta$ and the angle of $w$ slightly, retaining the genuine $i$ neighborhood and the arc contact. The apex varies over an open set since $e(\theta)$ and $R_{\pm\kappa}w$ are transverse, so we can make it genuine, of one fixed hue $y\in Y$. Translate the entire triangle slightly to realize each $x\in X$ separately at the contact, keeping these two genuine margins. This gives the assertion. Reverse the two slots for the other direction. This sector argument, without the exterior requirement, also gives the exclusions in rule 3 by unit noncontact.

Use all surviving ordered rows $X,Y$ at each state. Merge states with the same support and row set, retaining the union graph: rule 2 is conjunctive over edges, all cycle requirements survive, and making the graph larger only relaxes the following fit test. A list **fits** a state if it is contained in its support and every pair in the list is an edge of its graph. By closedness of supports and robust-edge loci a list on an open chart sufficiently close to another center fits that center, since each pair occurs on an entire subarc.

## 3. Three synchronized words, viewed in both orientations

For small $\delta>0$ take simultaneous charts at $p,t,u$. Write $P_m,T_m,U_m$, respectively, for the lists at their translates by $e(m\kappa+\delta)$, $m$ modulo 6. All six adjacency rows in each word must be legal. For fixed $m$ the three lists are **pairwise disjoint**: their sites move along translated arcs at unit distance in pairs. At generic offsets each such unit incidence is transverse, so a common hue would strictly straddle using one arc and the other site's hue. Finitely many parallel directions can be avoided.

The first slot $P_0=I$ since it lies just inside $L$. Indeed every subarc of $L$ contains an exact piece by the literal endpoint theorem, so a constant chart there must have this list. The fitting requirements are
$$
 \begin{array}{c|cccccc}
 \text{slot}&P_0&P_1&T_2&T_3&U_4&U_5\\
 \text{fits}&t&u&u&p&p&t .
 \end{array}
$$
In addition $T_2$ and $U_5$ each contain some hue outside $I$ by §1.

There is one $h\in I$ for which $T_3$ omits $h$ and $U_4$ omits the other hue in $I$. To see this, the two sites near $p$ are $t-R_\delta t$ and $u-R_\delta u$. Their projections onto an interior direction of any exact open piece of $L$ have strictly opposite signs for small positive $\delta$, negative for the first, positive for the second. Apply the [opposite center cones](double-arc-center-isolation.md). The omitted hue on the negative side is determined by the center sign.

Repeat the chart test with $t,u$ exchanged and the picture **reflected** in the angle bisector, so the first of the exchanged endpoints is again at angle zero. This uses the other sign of the actual angular offset. The same $h$ must work, since the negative projection is again at the first endpoint's perturbed site and scalar products are preserved by reflection. The local graphs and supports at all three physical sites are unchanged. The two triples of words may otherwise be chosen independently.

## 4. Replay

The two profiles of local states have the following counts:

| $I$ | possible $p$ states with an $I$ slot | endpoint states |
|---|---:|---:|
| 12 | 306 | 415 |
| 14 | 277 | 455 |

Enumerate unordered endpoint-state pairs, including repetition. The preliminary filters require disjoint choices of $T_0,U_0$ outside $I$, then potential $T_2,U_5$ satisfying their mutual fitting and outside-$I$ requirements. The two endpoint words alone are checked first, then the same check in reflection. Finally require a single center state allowing all three words in both orientations.

| $I$ | $h$ | pairs | disjoint | fits | first view | both views | same center with full words |
|---|---:|---:|---:|---:|---:|---:|---:|
| 12 | 1 | 86,320 | 31,530 | 28,939 | 3,759 | 309 | 0 |
| 12 | 2 | 86,320 | 31,530 | 28,939 | 3,567 | 307 | 0 |
| 14 | 1 | 103,740 | 31,770 | 29,281 | 2,622 | 108 | 0 |
| 14 | 4 | 103,740 | 31,770 | 29,281 | 2,018 | 152 | 0 |
This contradicts equality.
