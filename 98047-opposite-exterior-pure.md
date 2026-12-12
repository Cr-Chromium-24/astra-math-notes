# The exterior collar is pure in the opposite-pin case of 98047

Use the [circular triple analysis](98047-circular-arc-shrinking-components.md) for the doubly minimized $98047$ sample. The allowed pairs beside 6 are $12,13,23,24,15$. Call a point a cycle site through $i$ if a simple cycle in its local robust graph uses $i$.

**Theorem.** On any open parameter interval already restricted as in §§1 and 3 of that analysis to a neighborhood with only the three supports in $456$, fixed opposite joint-pin order and the stated two roof-neighborhood restrictions, take first the opposite order with outer tip 4 and inner tip 5. Then the exterior of the triple arc is genuinely **6** in a sufficiently thin collar over every smaller compact subinterval. The same holds for the reverse order, interchanging $1,2$ and $4,5$. The final single-leaf minimum is not needed here. In particular any shrinking components from this branch must be obtained from the **interior** mechanism, not an exterior accumulation of the inner-tip leaf.

## 1. A local impossibility for a small 5-component

Let $D$ be an open region and $I$ a fixed open direction interval. Suppose for every $z\in D,\ t\in I$ that, writing $u=u(t)$ for the unit direction, $R$ for rotation by $60^\circ$,
$$
                z+u\ \text{has supports only in }56,
 \qquad          z+Ru\ \text{has supports only in }13 .
$$
We need both inclusions as **upper** lists; a single supported hue is allowed. No robust edge $15,45,56$ can occur in $D$. Indeed, a small common continuum inside $D$ would allow a true wheel at some angle in $I$, by [the common-star proof, §1](common-star-no-genuine-support-continuum.md). Its first slot would be genuinely 6 because the continuum supports 5. A true 6 cannot be unit from $F_6$ or from a point of $F_{15}\cup F_{45}$, by [the overlap exclusions](98047-alternate-leaf-witness-core-overlap-veto.md). Also no edge $13$ can occur there: its second true slot would need to avoid both 1 and 3.

Every cycle site $z$ through 5 in $D$ thus has robust neighbors 2 and 3, with a route between them avoiding 5. Use the dense open angular charts on $S(z)$, with simultaneous constant upper lists at all six shifts of $60^\circ$. Adjacent lists are disjoint by transverse contact. For each robust edge at $z$ they admit a choice of two labels completing a legal triangle with either endpoint of the edge, by true wheels on shrinking common continua and translation. If label 1 occurs on every such adjacent pair, then $z$ is a [single-hue alternating center](one-alternating-hue-unit-gap.md) for 1. Otherwise take a row missing 1. For edge $25$ the pair of completing colors must be $34$, since any pair involving 6 in a triangle with 5 needs 1. Similarly for $35$ the completing pair must be $24$. Hence one list contains $23$, opposite a list containing 4. The first list is **exactly** $23$: any larger list would give a nontrivial triple continuum other than $456$, forbidden by the common-star theorem. In particular $23$ is not robust at $z$, since neither available color in that slot works for both endpoints of that edge.

In this nonalternating case $z$ also supports 4. Indeed otherwise the route from 2 to 3 avoiding 5 is impossible: besides the absent edges $13,23$, also $36$ is absent by [the core-gap lemma](98047-core-gap-no-36.md). At every such $z$,
$$
                         z+u(t)\in F_{56}\quad(t\in I).
$$
It cannot be genuinely 5 against $z\in F_5$; it cannot be genuinely 6 against $z\in F_{45}$. With $O_i=\operatorname{int}F_i$, a sole support would be genuine.

Fix $0<\epsilon<\pi/4$ and a subinterval $[t_0-\epsilon,t_0+\epsilon]\subset I$. Assume $\operatorname{diam}D<2\sin\epsilon$.

**Claim.** No connected component $C$ of $F_5$ lying entirely in $D$, meeting $O_5$, can be devoid of 1-alternating cycle sites through 5.

Indeed if it were, every cycle site through 5 in $C$ would have the displayed arcs. There are at most two. Otherwise, for three distinct sites choose $t$ inside the fixed subinterval so that
$$
                       |z+u(t)-z'|\ne1
$$
for all ordered distinct sites among the three. This avoids finitely many angles. For each $z$ the signs of these differences from one are constant over the other sites by nonstraddling against the connected $C$. For $d=z'-z\ne0$, nonstraddling of $z'$ against the $F_5$-arc at $z$ forbids $d\cdot u(t)$ from strictly straddling $|d|^2/2$; reversing the sites forbids straddling $-|d|^2/2$. The range on the subinterval must lie to one side of the whole middle strip, since it cannot fit in that strip: $\max|d\cdot u(t)|\ge |d|\sin\epsilon>|d|^2/2$. Thus at a generic $t$ the signs are opposite. Three sites would require three binary signs pairwise opposite, impossible.

Every genuine 5 ball contains a point $w$ with genuine unit neighbors of hues 2 and 3 by [joint leaf minimization](98047-alternate-leaf-witness-core-overlap-veto.md). Use such a $w$ in $C$. Apply the [component incidence proof](indispensable-component-incidence-cycle.md), with this minor weakening: it requires genuine witnesses only for the **robust neighbors of 5 on $C$**. To check this, the surrounding contours of the positive mesh component through $w$ and their triangle centers are uniformly close to $C$ in the limit. Each contour mark $h$ is joined to 5 by a robust chart edge. By compactness and $C\subset D$, all such marks are eventually 2 or 3. Thus the winding argument for fixed-mark paths requires only these two witnesses. The no-change case is excluded by exactly the same single-branch argument, so no prior lower bound on the number of cycle sites is needed. Finiteness just proved allows assignment of changes to sites and gives a nonzero winding cycle in the incidence graph.

This needs two distinct sites and therefore exactly two, say $p,r$. Both must belong to one connected component of $C\cap F_2$ and to one of $C\cap F_3$: each left vertex has just the two marks 2 and 3, so both intervening right vertices on a simple cycle connect $p$ to $r$. Yet $p$ has an exact $23$ unit arc. Take an interior point $x$ of this arc with $|x-r|\ne1$. Move $x$ slightly radially from $p$ to the side where its distance to $p$ is strictly opposite to its distance to $r$, relative to one. In a neighborhood of $x$ only 2 and 3 are possible. Each is forbidden at this moved point by the strict bracket on its respective connected subset joining $p,r$. This contradiction proves the claim.

## 2. Application to the exterior of the unit arc

Translate the inner tip $q$ to zero, with triple arc $u(t)$. By [the circular triple analysis, §3](98047-circular-arc-shrinking-components.md), near any interior parameter $t_0$ the exterior of the arc uses only $56$, and the corresponding $Ru(t)$ neighborhoods use only $13$. As there, every $F_5$ point $z$ sufficiently close to $q$, other than $q$, satisfies $|z\cdot u(t_0)|\ge c|z|$ for some $c>0$. Take $D$ the punctured small disk limited by $z\cdot u(t_0)>c|z|/2$. With $I$ sufficiently short about $t_0$, $z+u(t)$ lies on the exterior for every $z\in D$, and the remaining upper-list and smallness hypotheses of §1 hold after decreasing the disk radius.

If genuine 5 points approached this arc point from the exterior, [the shrinking-component proof, §4](98047-circular-arc-shrinking-components.md) would give components $C_j$ of $F_5$ meeting $O_5$, shrinking to zero without containing it and wholly inside $D$. Only the exterior companion construction is used here: true 6 roots approaching the point from the exterior with genuine 5 partners tending to zero are supplied by guard saturation and the fixed opposite order. Thus the same reasoning works also upon interchanging the leaves and the corresponding core hues. The claim forces a 1-alternating center in each such component. This is impossible by the single-hue unit gap, as infinitely many distinct components lie in one small disk.

There is therefore no such exterior accumulation at any interior parameter. The exterior is genuinely 6 in a collar over each smaller compact subinterval by compactness and the two-label upper list. This is not an exclusion of the opposite order or a claim that a triple arc exists.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
