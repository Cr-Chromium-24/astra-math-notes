# Opposite joint pins have no interval on a circular triple in 98047

Use the minimizing representative of [the circular triple analysis](98047-circular-arc-shrinking-components.md), including the final minimum of the admission of leaf 4. On a unit arc $u(t)\subset F_{456}$ centered at $q=0$, an opposite joint pin means that genuine 6 roots approaching $u(t)$ have simultaneous genuine unit partners of the two different leaf hues tending to $q$ and $2u(t)$, in one of the two orders.

**Theorem.** The closed set of parameters with an opposite joint pin contains **no nonempty open subinterval**. Thus on a circular triple arc, at every interior parameter a coincident joint pin with both leaves tending to $q$ is necessary. In particular $q\in F_{345}$, and writing $R$ for rotation by $60^\circ$, both $R^{\pm1}u(t)\in F_{12}$ and $u(t)+R^{\pm1}u(t)\in O_3$ as in the coincident case of the circular triple analysis. We do not exclude isolated opposite pins merely by the empty-interior argument; the individual roof restrictions are addressed at the end.

## 1. The interior and the two possible core neighbors

Suppose an interval of opposite pins exists. Restrict to a smaller open interval with fixed leaf order and a neighborhood using only $456$ around the arc, by closed pin sets and the common-star exclusion of larger support continua. Rotate or translate the picture as above. Interchange $4,5$ and $1,2$ simultaneously if necessary so that **4 is the outer tip**, 5 the inner. With these names the final single-leaf minimum may be for **either** leaf.

By [the circular triple analysis, §§1 and 3](98047-circular-arc-shrinking-components.md) the neighborhoods of $R^{\pm1}u(t)$ use only $13$, with $1$ supported there, those at $u(t)+R^{\pm1}u(t)$ use only $23$, the inner side of the triple arc uses only $45$, and the exterior uses only $56$. The [exterior theorem](98047-opposite-exterior-pure.md) makes this exterior genuinely 6 in local collars. Hence **both** genuine 4 and genuine 5 approach every interior triple point from the inner side.

Fix an interval on which either $Ru(t)\in F_{13}$ for every parameter or $Ru(t)\notin F_3$ throughout; shrink if necessary by closedness. Fix an interior $t_0$, write $u_0=u(t_0)$, and take a sufficiently small open interval $I$ about it. As in §4 of the circular triple analysis there are $c>0,\delta>0$ such that
$$
         |z\cdot u_0|\ge c|z|\qquad
          (z\in F_4\cup F_5\cup F_6,\quad 0<|z|<\delta).
$$
Indeed otherwise an approaching direction would be perpendicular to $u_0$, giving a strict bracket against the triple arc. On the open region
$$
      D=\{0<|z|<\delta,\quad z\cdot u_0<-c|z|/2\}
$$
we therefore have after shrinking $I,\delta$
$$
             z+u(t)\text{ uses only }45,\qquad
             z+Ru(t)\text{ uses only }13,\qquad t\in I.
$$
For the first assertion use $|z+u(t)|^2-1=2z\cdot u(t)+|z|^2<0$, uniformly in direction. If $Ru(t)$ misses 3 on the chosen interval the second slot is genuinely 1, taking a compactly contained smaller interval first.

Consequently $45,13,56$ are not robust anywhere in $D$. A small common continuum with a true wheel on these two slots excludes the first two pairs by their respective slots. For $56$ the first true slot would need to be 4, requiring a hue-2 roof for the root hue 6, impossible. In the genuine-1 second-slot case no robust edge incident to 1 can occur in $D$. In the other case, **after decreasing $\delta$, no point in $D$ supports both 1 and 3**. Indeed if both are supported at $q=0$, apply [double-arc center isolation](98047-double-arc-center-isolation.md) to the exact $13$ arc $Ru(t)$; if not, use closedness. Here the core-hue version of isolation suffices.

## 2. All three noncore hues miss a punctured negative cone

First $F_6$ misses $D$ after decreasing $\delta$. Otherwise take genuine 6 points $y_j\to0$ in this cone. Their $F_6$ components shrink to 0 without containing 0, remaining in $D$, by the following two-barrier comparison. For $h=6$ take test points $a,a'$ of genuine hue 4 tending to $u_0$ from inside, with
$$
      0<1-|a'|^2\ll |y_j|\ll 1-|a|^2\to0
$$
where each smaller quantity divided by the larger tends to zero. These choices are possible by passing to a subsequence. The circle about either test point misses $F_6$ near zero: otherwise the $46$ base with one genuine endpoint requires a closed 2 roof near $Ru_0$, which is excluded. For $h=4,5$ the **same** comparison works with test points of their own genuine hue, by genuine-to-closed unit noncontact.

Explicitly, for $y_j\in O_h\cap D$ let $s=1-|a|^2$, and use the two expressions
$$
                   |a-z|^2-1=-s-2a\cdot z+|z|^2
$$
and its counterpart for $a'$. At $y_j$ their signs are respectively negative and positive. On $F_h$ in the negative cone at radius $3s/c$ the first sign is positive, and at zero the second sign is negative. In the component of $y_j$ the subset in the punctured negative cone within that radius and with the two specified signs is relatively open and closed: the two signs cannot pass through zero in that small ball, the sphere and the origin are excluded as stated, and the angular boundary is missed by the cone estimate. Thus the entire component lies there, proving the shrinking claim.

For $h=6$ this contradicts the existence of a robust cycle through 6 in each such component by [the indispensable-site theorem](two-distinct-cycle-points.md) and guard saturation. Indeed its only possible robust neighbor is 4: $56$ is absent in $D$, and $16,26,36$ are globally absent. This proves the asserted exclusion of $F_6$.

Now let $h$ be either leaf, $k$ the other one. If $F_h$ accumulates at zero in $D$, the same comparison gives infinitely many distinct shrinking components $C\subset D$ meeting $O_h$. At any cycle through $h$ in $D$, its two distinct neighbors are among $123$ since $45$ and the guard are absent. They must be $12$ or $23$: either 1 has no incident robust edge, or $1,3$ are not both supported. In either case these are the only two robust neighbors of $h$ at the cycle site.

By the [alternator gap](one-alternating-hue-unit-gap.md), after shrinking $D$ further, there are **no** 1- or 3-alternating centers in $D$: each such type has at most one point in a disk of diameter less than one, and zero itself is not in $D$. At a cycle site $p$ with neighbor pair $ij$ choose a generic adjacent pair of angular slots missing the third core label. This is possible because adjacent lists are disjoint, so otherwise that label would alternate. As usual use true wheels on shrinking common continua for the robust edges $hi,hj$. Each edge must admit common completing colors selected one from each list. The only possibilities up to order are:
$$
\begin{array}{c|c|c|c}
 h & ij & hi & hj\\\hline
5&12&24&14\ \text{or}\ 16\\
5&23&34&24\\
4&12&25\ \text{or}\ 26&15\\
4&23&35&25\ \text{or}\ 26
\end{array}
$$
For example, on $4,12$, a common completion of $14$ missing 3 may be $25$ or $26$, whereas $24$ needs $15$. In every row $i,j$ must occur in the **same slot**. For the alternatives with 6 this uses the impossibility of a slot with $16,26$ or $36$ (no such robust edge). That slot is exactly $ij$ by the triple-continuum restriction. In particular $ij$ cannot be robust at $p$. The path from $i$ to $j$ avoiding $h$ must use $k$: no third core vertex can mediate since 13 is not robust, and 6 is absent. Hence $p\in F_{45}$.

It follows that $p+u(t)\in F_{45}$ for every $t\in I$, since both sole supports are excluded by their corresponding center hues. We are now exactly in the two-site situation of [the exterior proof, §1](98047-opposite-exterior-pure.md), with $F_h$ in place of $F_5$: these fixed-interval arcs give at most two cycle sites per $C$ by the same opposite signs for each pair, once the diameter of $D$ is small enough. Use the incidence argument there with a point in $C$ seeing all three true core hues, available by joint leaf minimization as justified in §4 of the circular triple analysis. All neighboring contour marks belong to $123$. The incidence circuit requires exactly two distinct sites, and both intervening marks must be the same pair $ij$ at both sites, since each left vertex has just two marks. Thus both sites are connected in $C\cap F_i$ and also in $C\cap F_j$, impossible by the exact $ij$ unit arc and the strict radial bracket at the end of §1 of the exterior proof.

This proves that neither leaf accumulates in $D$; after reducing $\delta$ the whole region uses only $123$.

## 3. The necessary interior companion

Use the actual final minimized leaf $h$, whichever it is in the present naming. Take genuine $h$ points $x_j$ tending to $u_0$ from the inside, with a genuine unit partner $y_j$ in the other leaf or 6, by the [final single-leaf minimum, §4](pendant-masks-joint-pins.md). Any limiting partner is 0 or $2u_0$ by nonstraddling against the triple arc. The latter is impossible since $|y_j|\le1+|x_j|<2$ and then the unit circle about $y_j$ would meet the triple arc near $u_0$. Thus $y_j\to0$, and they are nonzero since $|x_j|<1$. From
$$
                  2x_j\cdot y_j=|x_j|^2-1+|y_j|^2<|y_j|^2
$$
and the cone estimate, they lie in $D$ for large $j$, contradicting §2. This excludes intervals of opposite pins in either order without changing the final minimum.

Finally, the coincident outer-tip condition cannot contain an interval by [the totally disconnected tip lemma](pendant-masks-joint-pins.md). Closedness of the four ordered pin conditions therefore forces the coincident inner-tip condition on the entire arc. The roof law gives $R^{\pm1}u(t)\in F_{12}$. Exclusion of the noncore hues in the neighborhoods of the roof curves by transversality against the triple arc, followed by the transverse test between the two roof curves, gives $u(t)+R^{\pm1}u(t)\in O_3$ for each interior parameter, exactly as in [the coincident case, §2](98047-circular-arc-shrinking-components.md). Thus **even an individual joint pin with an outer tip is impossible** there, since the outer tip would require one of 1 or 2 at these last roofs. The same coincident case supplies $q\in F_{345}$. This does not rule out the coincident configuration itself.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
