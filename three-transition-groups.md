# Three separated groups of transitions for every complementary pair

Use a dense-open proper six-hue sample with locally finite robust cycle locus $Z$, a point $p$ with exactly three supported hues $S$, and no charged point on its unit circle. Let $T$ be the complementary triple. As in [component-lifted circulation](component-lifted-circulation.md), let $A$ be the sum of lifted charges inside that circle. It uses only labels in $T$, and has literal projection $d\,\partial T$ where $d\equiv3\bmod6$ by [the three-hue degree law](three-hue-lifted-degree.md).

For each lifted edge with nonzero coefficient in $A$, select an **inside terminal**: any charged site strictly inside carrying that edge in its lifted charge. Such a site exists by summation, and by the pairing lemma there one may choose one joined to an opposite-sign exterior site in the two specified components.

**Theorem.** For each pair $i,j\in T$, the inside terminals of the $ij$ edges of $A$ **cannot be covered by two sets of diameter strictly less than one**. In particular at least three groups are needed, for any choice of terminals. This does not assume that the selected occurrences on the circular walk have distinct terminals.

## 1. A monotone word using actual lifted edges

Use the generic small perturbation of the center at radius one as in [the degree proof, §§1–3](three-hue-lifted-degree.md), preserving the lifted sum. The shortest closed trace arcs $I_C$ for the component vertices $C$ have lengths strictly less than $60^\circ$; their unions $L_i$ by label cover the circle, are each disjoint from their shift by $60^\circ$, and admit no triple intersection. Indeed a triple would leave the shifted angle uncovered. Each edge has a direction common to the actual component traces at the two ends, by the lifted pairing theorem at the perturbed circle. Select one such direction for every edge.

Use the product of the angular circle and the triangle perimeter on $T$. At the level of each triangle vertex $i$, draw the horizontal arcs $I_C$ of this label. For each lifted edge draw the **vertical** triangle side at its selected direction, joining its two label levels. This gives a finite embedded graph after subdivision, merging coincident segments. At any angle only one type of vertical side can occur since there is no triple intersection.

This graph carries a closed integral walk sum of total **angular** winding one. Indeed use the midpoint walks of the lifted proof, going through the selected direction on each edge and switching levels on its vertical side. Every horizontal part lies on the corresponding trace arc, and the vertical parts have no angular increment. Decomposing the resulting graph circulation into simple cycles, choose one whose angular winding is odd.

At a generic angle off the finite subdivision and vertical directions, this simple cycle crosses the corresponding vertical fiber at most twice: only two horizontal levels are available, and a simple cycle cannot use an interior point twice. Its signed crossing number is the odd winding, so it crosses **exactly once**. Reverse the cycle if necessary. Thus its angular winding is one, all horizontal arcs run forward, and its vertical sides are literal changes of label. In particular we have a circular step word with only finitely many changes, each at the selected direction of an actual lifted edge of the corresponding type. At a change include **both** endpoint labels. The indices of successive changes need not be distinct as original lifted vertices.

Parameterize the triangle perimeter by length three, with edges of length one, oriented so $d>0$. This monotone angular word, with its vertical steps included, has literal winding $d$. Indeed a map from a partition of unity on small enlargements of $L_i$, of degree $d$ by the cited degree proof, is homotopic along this cycle to the literal levels: at every angle all used labels lie on a common face of the triangle, so interpolate there.

Write $H(t)$ for a lift in triangle length units, constant between changes and jumping by $+1$ or $-1$ at each step. For generic $t$,
$$
                 |H(t+60)-H(t)-d/2|\le1/2 .                    \tag{1}
$$
To see this, shift the step word by $60^\circ$. The two lists at corresponding positions have disjoint labels. They cannot both change at once since two pairs in a three-label set must intersect. The difference of the lifts thus stays in one interval $[3m+1,3m+2]$: between steps this follows from distinct labels, and while one word is traversing an edge the other is at the third vertex. The mean difference is $d/2$ by $H(t+360)=H(t)+3d$; it is the middle of that interval since $d\equiv3\bmod6$. This proves (1).

## 2. No two short arcs capture a pair

Fix a triangle side $ij$, oriented forward. Suppose all changes on this side, in either direction, lie in two arcs each of length strictly less than $60^\circ$. Their total signed count is $d\ge3$. We can divide the change positions between two contiguous intervals each of length strictly below 60, one per arc: when the arcs overlap, cut their union at an overlap point to assign the two tails. Include a change at a cut in only one interval; the finite list permits a small adjustment. If one arc contains the other, use just the larger arc.

One interval has net count at least two on this side. Take a subinterval $(a,b)$, of length less than $60^\circ$, beginning just before the first of two **successive net forward crossings** and ending just after the second. More explicitly take the first hitting times of levels one and two in the running signed count on $ij$ from the start of that interval. From immediately before the first to immediately after the second the literal lift increases by four: both crossings are forward, and from one copy of the side to the next in the lifted perimeter is length three. Endpoints may be chosen generic for all shifts used. Use the original short arc containing this subinterval, slightly enlarged if needed, still shorter than 60.

By (1) the lift increments on **both** $(a,b)+60$ and $(a,b)-60$ are at least three. Each of these intervals must therefore contain a change on $ij$, since every three successive unit levels include the side. Neither can meet the original short arc. They also cannot both meet the other short arc: the circular distance between the two shifted intervals is at least $120-(b-a)>60$. This is a contradiction.

If the inside terminals for $ij$ could be covered by two sets of diameter strictly less than one, the components of label $i$ for each such group would have all mutual distances at most one, by [the same-hue component sign lemma](short-lifted-cycle-barrier.md). The selected contact directions for that group on the perturbed circle therefore lie in a single arc of length strictly below 60, by strict avoidance at the perturbed traces and the short-arc argument of the degree proof. This gives the two forbidden arcs and proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
