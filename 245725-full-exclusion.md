# Componentwise hexad parity excludes the fifteen-face profile 245725

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** Every ordinary proper six-label coloring of the real or real-algebraic plane realizes at least one of
$
                       124,\quad135,\quad246,\quad356,\quad456
$
on a unit equilateral triangle. A measurable weak sample cannot avoid all five either. The list of the other fifteen palettes is mask $245725$, counting lexicographic triples from bit zero.

The proof selects a local robust cycle **through hue 6** by the [every-hue theorem, §§1–3](every-hue-robust-cycle.md). It uses the [two-slot sector and translated-triangle argument for 241503](241503-full-exclusion.md) with different probes. The additional finite observation is that a parity certificate can be chosen **separately on each connected component** of the possible adjacency graph of the six switch sites. The [standalone verifier](verify_245725_full_exclusion.js) needs neither a preliminary state elimination nor the geometry of a contact circuit.

## 1. States and rows

Use [ordinary-to-weak transfer](universal-six-palette-transfer.md) and [same-list dense opening](universal-profile-preserving-dense-open.md) (the [table](verify_universal_profile_preserving_dense_open.py) contains $245725$); for weak input use only dense opening. Write $O_i$ for the disjoint genuine opens of dense union, $F_i=\overline{O_i}$, and $S(p)=\{i:p\in F_i\}$. Each genuine hue avoids unit distance from its own closed support. An arc in $F_i$ therefore forbids a transverse unit contact with another point of $F_i$ at an interior point of the arc: approximate the target by genuine points and solve on the arc by strict brackets.

The robust graph on $S(p)$ joins two hues when every neighborhood contains a nondegenerate compact connected subset of their common supports, not necessarily through $p$. It is connected by [the local detour argument](paired-rainbow-cofaces-circle-separation.md). As the opens are proper and the plane is not five-colorable, the every-hue theorem supplies a center $w$ with a simple cycle through 6 in its robust graph. Auxiliary recolorings in that theorem are not used to infer any palette restrictions.

The geometric inputs from [241503, §1](241503-full-exclusion.md) apply as follows.

* For each mate pair $16,25,34$, at least one rooted link after deleting the other mate is triangle-free on four vertices, hence bipartite. By [one-sided pruning](guard-global-cone-six-contacts.md), those pairs have no common nondegenerate support continuum. For every triple of roots the common residual link omits at least one edge on the three remaining vertices, so is contained in a star. The [common-star theorem](common-star-no-genuine-support-continuum.md) excludes triple continua. The verifier checks both premises. On dense open angular charts at any center, the six slots spaced by $\kappa=\pi/3$ thus have locally constant lists of closed supports, singletons or nonmate pairs. Missing hues have spatial upper-list margins.
* The absent balanced splits are $124\mid356$ and $135\mid246$. Each gives an NAE probe with [conull genuine binary opens](arbitrary-measurable-binary-nae-genuine-opens.md). A pure fine list has its sign on a binary neighborhood; a mixed list is on the binary boundary. The fine opens need only be dense.

For a state $t=(S_t,G_t)$ with at least two hues and a connected spanning nonmate graph, keep the ordered rows $R(t)$ of adjacent chart lists $x,y$, in either orientation, by these tests:

1. Lists are disjoint by transversality, and singletons avoid $S_t$. In each probe mixed on $S_t$, the signs of $x,y$ must differ, using zero for mixed. Equal pure signs contradict NAE by a small translation; two zeros violate the [boundary rotation veto](binary-boundary-unit-pair-rotation-veto.md).
2. Each root hue has an allowed face with some choice from the two slots. For each robust edge some **one choice** works for both its endpoints, by the [genuine-wheel argument](common-star-no-genuine-support-continuum.md). Different robust edges can use different choices.
3. Both pure signs of each probe must occur across the row family, by [no closed sign circle](binary-nae-no-closed-sign-circle.md).

There are 1,145 states, of which 611 are cyclic. Of these, **491** have a cycle through 6: some incident edge still has its ends connected after its deletion. These are the root states to be checked.

## 2. A fixed switch hexad

Put $A(R)=\bigcap_{(x,y)\in R}(x\cup y)$. For every root state $t$ to be checked, $A(R(t))$ is nonempty. Use its least hue $b$ and split first-slot lists into two phases by membership of $b$. They alternate at steps of $\kappa$, by disjointness. Set
$
 M=\left(\bigcap_{(x,y)\in R(t),\,b\in x}x\right)
   \cup\left(\bigcap_{(x,y)\in R(t),\,b\notin x}x\right).
$
At a common limit angle of the two open phase classes, form the six sites $q_j=w+d_j$, where $d_j$ are the corresponding unit directions spaced by $\kappa$. Each $q_j$ is approached by **both** phases and supports all of $M$, with at least two hues supported even if $M$ is a singleton. At each $q_j$, all hues in $J=S_t\cup M$ have unit witnesses in their closed supports, at $w$ or a neighboring site.

Use precisely the following restrictions from [241503, §§2–3](241503-full-exclusion.md).

* For any candidate state $u$ at $q_j$, filter rows of $R(u)$ in both orders. From $S_u\setminus x$ remove all hues matching the sign of $y$ in any probe mixed at $x$ and pure at $y$. The result must be nonempty and cannot be a singleton in $J$. Indeed these are the only possible genuine hues in a thin bilateral sector about the tangent direction of the $x$-slot, by the unit-neighbor and binary apex tests. A singleton would give a line segment through $q_j$, transverse to its unit witness for a generic interior bearing. Recheck pure-sign coverage on the filtered family $R_t(u)$. Put $C_u=A(R_t(u))$.
* A list fits a state if it is contained in its support and, when double, is an edge of its robust graph. All sufficiently close approaching lists must fit, by upper margins and the neighborhood gaps for nonrobust pairs. Require $M\subseteq S_u$, both phases among fitting first slots of $R(t)$, and a row of $R_t(u)$ with first slot fitting $t$.
* For consecutive centers $q_0,q_1$ in states $u,v$, require both phases among first slots of rows of $R(t)$ fitting $u,v$ respectively. Use lists $W_j,X_j,Y_j$ in the same slightly rotated absolute directions $d_j$ about $w,q_0,q_1$. Keep
$
 (W_4,W_3)\in R(t),\quad (X_3,X_2)\in R_t(u),\quad (Y_4,Y_5)\in R_t(v),
$
where $X_3,Y_4$ fit $t$ and $X_2,Y_5$ fit $v,u$ respectively. Require rows $(X_3,X_4)\in R_t(u)$, $(Y_4,Y_3)\in R_t(v)$ for which each of the translated triangles
$
                 (W_4,X_4,Y_4),\qquad (W_3,X_3,Y_3)
$
permits every Cartesian choice from any two lists to extend to an allowed face with some hue of the third. This is the transverse base and upper-list apex test of the cited proof, not a three-way independence assumption.
* Among passing choices require both phases of $W_4$ and
$
 S_v\cap\bigcap X_3=S_u\cap\bigcap Y_4=
 J\cap\bigcap X_2=J\cap\bigcap Y_5=\varnothing .
$
A common hue in such an intersection would give a through-arc by density on both sides, with a transverse unit witness. These are $q_1,q_0$ for the first two tests and $w$ or the other hexad neighbor for the last two.

Let $H_t$ be this symmetric adjacency graph, retaining only incident states. Symmetry follows by swapping the two centers and reversing the $W$ row. A loop counts once and distinct adjacent vertices count in both orders.

## 3. Certificates on components

Fix one realized switch angle. Its **six actual states**, in geometric order, give a closed walk of length six in $H_t$. In particular they all lie in a single connected component $D$. There is no need to choose a common certificate across different possible switch angles or to follow a connected path in angular parameter space. The sets $C_u$ were computed from the full-circle sector test, not restricted to angular charts near a neighbor.

For each consecutive triple of actual states $p,u,v$ one has
$
                          (S_p\mathbin{\triangle}S_v)\cap C_u=\varnothing .
$
Indeed if a hue of $C_u$ is absent at one neighboring center then, near its bearing, that hue is absent from chart lists about the middle center. By alternation it occurs on an arc through $w$, prohibiting it at the other neighbor by transversality. This works in either order.

For **each** component $D$ the verifier finds a hue $i$ such that:

1. On every two-edge walk $p,u,v$ in $D$ passing the symmetric-difference test, $i\in C_p$ if and only if $i\in C_v$.
2. Either each edge has an endpoint with $i$ in its $C$ set, or some fixed $j$ satisfies $C_u\cap\{i,j\}\ne\varnothing$ at every vertex $u$ of $D$.

Thus on the actual closed walk membership of $i$ is constant on each parity. If neither parity carries it, the second alternative puts $j$ at all six sites. In either case three centers forming an equilateral triangle of side $\sqrt3$ alternate a common hue on their full dense angular charts. This contradicts the [three-circle theorem](three-circles-one-alternating-hue.md).

## 4. Reproduction counts

Of the 491 root states, 435 have no possible adjacency. For the others:

| $M$ | Root states | Ordered matches | Components |
|:---|---:|---:|---:|
| 2 | 4 | 104 | 6 |
| 3 | 4 | 104 | 6 |
| 23 | 32 | 2,350 | 32 |
| 25 | 8 | 1,760 | 9 |
| 34 | 8 | 1,760 | 9 |
| Total | 56 | 6,078 | 62 |

Only two roots lack a single certificate of the stated form across all their components. Here $i$ denotes edge coverage and $i\mid j$ the second alternative, both with parity stability of $i$.

| Root support | Robust edges | $M$ | Ordered matches | Separate certificates |
|:---|:---|:---|---:|:---|
| 12456 | 12, 15, 24, 26, 56 | 34 | 246 | $5$ and $1\mid2$ |
| 13456 | 13, 14, 35, 36, 46 | 25 | 246 | $4$ and $1\mid3$ |

This exhausts the required cycle-through-6 states. The verifier separately checks that the canonical mask has 360 labeled copies and is outside the 27 explicitly listed comparison downsets under every relabeling. No universal sixteen-palette bound follows from this one exclusion.
