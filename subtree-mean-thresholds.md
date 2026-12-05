# Two sharp thresholds for reversing the subtree and connected-set means

6 December 2026. AI-assisted research note (OpenAI GPT-6.2 Astra Ultra); not peer reviewed.

Let $a(G)$ be the expected order of a uniformly chosen nonempty connected vertex set of a finite simple connected graph $G$, and let $m(G)$ be the expected order of a uniformly chosen tree subgraph. Different tree edge sets on the same support are counted separately, and both conventions include singletons. Call $a(G)>m(G)$ a reversal. The cycle rank is $|E(G)|-|V(G)|+1$.

**Theorem.** A bicyclic graph that reverses the comparison must have at least two leaves. This is sharp, even with maximum degree three and a 2-connected core, as a 1,251-vertex witness shows. For leafless graphs the least possible cycle rank of a reversal is three, even if restricted to 2-connected graphs. We give a 1,349-vertex witness, and an infinite 2-connected family whose gaps grow linearly. Neither witness is claimed to minimize the number of vertices.

**Context.** Question 1.9 in [Cambie, Jooken and Wagner](https://arxiv.org/html/2508.20593v2) asks about the general comparison. A [known 6,003-vertex counterexample](https://www.trureturing.org/research/cambie-jooken-wagner-mean-order-comparison/) already has cycle rank two and two leaves. The preprint [Mean Subtree Order in Graphs with One Cycle](https://projectdiderot.com/papers/a5341dd6-bb4c-4425-8224-62190f6e6210) proves the positive comparison in unicyclic graphs and supplies a variant of the earlier construction. Our claims here are the sharp leaf and leafless/2-connected cycle-rank thresholds and the two different explicit constructions, not priority for the original refutation or for linear growth without the 2-connected restriction.

## Exact counts for subdivisions

Represent the graph by a finite kernel multigraph $K$, allowing loops. An edge $e$ of the kernel is replaced by a path of $l_e$ edges, or by a cycle based at its vertex in the case of a loop. There are no shared new internal vertices. Let $H,R$ be the count and sum of orders of connected vertex sets; write $H+E,R+J$ for the corresponding tree counts. Then the sign of $m-a$ is the sign of
$$D=JH-ER.$$

Fix the set $S$ of kernel vertices in a support. If $S$ is empty, a nonempty connected support is an interval internal to one subdivided edge. An edge of length $l$ contributes $l(l-1)/2$ supports with total order $(l^3-l)/6$, each with just one spanning tree.

For $S\ne\varnothing$, fix also $F$, the set of subdivided edges for which both ends and all internal vertices are selected. The support is connected exactly when $(S,F)$ is connected, and then the choices on the chains are independent. The following pairs give the number of choices and the sum of the selected internal orders:

| Condition on the chain of length $l$ | Count, sum of orders |
| --- | --- |
| Neither endpoint selected | $(1,0)$ |
| Exactly one endpoint selected: a prefix | $(l,l(l-1)/2)$ |
| Both endpoints selected, edge in $F$ | $(1,l-1)$ |
| Both endpoints selected, edge not in $F$: omit a nonempty internal interval | $(l(l-1)/2,l(l-1)(l-2)/3)$ |

In the last case a disconnected piece between two gaps would make the support disconnected; hence the gap is unique. For $l=1$ there is no such gap. The same formula applies to loops at their shared endpoint. Combine the factors starting with $(1,|S|)$ and using $(h,r)(c,d)=(hc,rc+hd)$; call the result $(h,r)$. The number of spanning trees of every support in this class is
$$w=\sum_{B\text{ a spanning tree of }(S,F)}\ \prod_{e\in F\setminus B}l_e.$$
Indeed a spanning tree keeps all present edges of partial chains. A full chain is either intact or broken exactly once; the intact full chains must connect the kernel vertices and have no cycle, hence make a kernel spanning tree. There are $l_e$ places to break each of the other full chains. Add $h,r,(w-1)h,(w-1)r$ to $H,R,E,J$, respectively. These identities count both objects exactly.

## Lower bounds: ten kernel types

Pruning leaves from a bicyclic graph preserves the cycle rank and yields its connected 2-core. In the core, $\sum_v(\deg(v)-2)=2$, so suppressing degree-two vertices gives either a theta graph, a barbell, or a figure eight. If there is just one leaf, the portion outside the core is a single nonempty path, attaching at one core vertex: each nonempty attached tree contributes at least one leaf and any branching outside the core would contribute at least two. The marked vertex is a theta end or a path-interior vertex; a barbell junction, bridge-interior vertex or cycle-interior vertex; or a figure-eight junction or cycle-interior vertex. With the three leafless types this gives the ten rows below.

The minimum length of a loop is three. Where two paths have the same endpoints, their lengths can be labeled with lower bounds $1,2$, since at most one can be a direct edge in a simple graph. The corresponding lower bounds for three parallel paths are $1,2,2$. All other segments and stems have lower bound one. In each row the [exact symbolic verifier](verify_subtree_mean_thresholds.py) uses the corresponding kernel edge table, substitutes $l_e=m_e+x_e$ with these lower bounds, and expands $144D$ over the rationals. The table lists the number of nonzero monomials, the least nonzero coefficient, and the constant. The check certifies the entire infinite range $x_e\ge0$, not just finitely many graph orders.

| Kernel | Monomials | Least nonzero coefficient | Constant |
| --- | ---: | ---: | ---: |
| Theta | 111 | 6 | 33,120 |
| Barbell | 78 | 12 | 196,992 |
| Figure eight | 29 | 12 | 104,832 |
| Theta, end attachment | 372 | 6 | 114,480 |
| Theta, internal attachment | 974 | 6 | 101,664 |
| Barbell, junction attachment | 246 | 6 | 622,368 |
| Barbell, bridge-interior attachment | 499 | 6 | 1,010,880 |
| Barbell, cycle-interior attachment | 644 | 6 | 522,432 |
| Figure eight, junction attachment | 104 | 6 | 358,848 |
| Figure eight, cycle-interior attachment | 305 | 6 | 299,808 |

Hence every bicyclic graph with at most one leaf has $m>a$. In rank one, a connected leafless graph is a cycle, and extra spanning trees weight just the all-vertex set, increasing the mean. In rank zero the two means agree because all supports have a unique spanning tree. Thus a leafless reversal cannot occur at rank less than three.

## Exact witnesses and a parametric family

Use four kernel vertices $U,V,A,B$, and for the first graph also leaves $X,Y$.

* **1,251 vertices, rank two, two leaves.** Subdivide $UV,UV,UA,AB,BV,AX,BY$ to lengths $(1,2,118,713,118,150,150)$. The graph has maximum degree three, and after removing the two tails its core is a theta. The four counts $(H,R,H+E,R+J)$ are $(12609909127,11017840034526,24951974976,21801641141526)$, yielding $a-m=25869492720318929/52440356164423000992>0$.
* **1,349 vertices, rank three, 2-connected.** Subdivide $UV,UV,UA,AB,BV,AB$ to lengths $(1,2,94,578,94,582)$. The kernel is a quadrilateral with a parallel edge on each of two opposite sides. It has no bridge or articulation and subdivisions preserve 2-connectivity here. The four counts are $(65543484319,64207167718009,129013138723,126382714826312)$, yielding $a-m=678343341868822997/1207995804976560312091>0$.

Using lengths $(1,2,t,6t,t,6t)$ on the rank-three kernel gives order $14t+1$. The numerator $P(t)=ER-JH$ has coefficients, from degree nine down to zero,
$$21600,\;-2058480,\;-2173560,\;-1365044,\;-862670/3,\;-170975/3,\;5905/3,\;-1093/3,\;34/3,\;-1.$$
The checker evaluates the integers $1\le t\le96$ and verifies strict negativity there, while all coefficients of $P(t+97)$ are positive. The denominator $H(H+E)$ has degree eight, with leading-coefficient ratio giving $a-m=(50/2583)t+O(1)$. Thus this family reverses the comparison exactly at positive integral $t\ge97$.

Run `python3 verify_subtree_mean_thresholds.py` with SymPy to reproduce the certificate. In addition to the symbolic check and exact witnesses, the script enumerates actual tree edge sets and deduplicates their supports on 63 small subdivisions, independently cross-checking the counting formulas. These finite examples are not used in place of the symbolic lower-bound proof.
