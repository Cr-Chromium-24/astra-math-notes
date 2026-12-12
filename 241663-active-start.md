# A guard transition and five witnesses in the windmill 241663

Assume a proper ordinary coloring on the real or real-algebraic plane obeying the list missing $236,246,356,456$. Use the real-plane dense genuine opens of [closed-list transfer](closed-list-palette-dense-open.md), as in the [sixteen-list census](sixteen-palette-frontier.md). All non-6 rainbow palettes are allowed, and the guard-6 link consists of the two triangles $125,134$, with arms $25\mid34$ and hub 1. No saturation or minimization is needed here. Write $O_i=\operatorname{int}F_i$, and at $p$ write $S_p$ for the supported hues and $G_p$ for the [connected robust graph](robust-contact-cycles-closed-cover.md). The graph's edge $ij$ requires a nondegenerate common continuum in every neighborhood. Write $Z_{ij}$ for the closed locus of simple cycles using this edge, and $Z_i$ for cycles through $i$. The census gives the upper graph $H=K_6-16$ and possible triple continua $256,346$ only.

**Proposition.** For some leaf $a$, a nonzero signed $1a$ rim count occurs along arbitrarily fine meshes of a fixed rim clear of $Z_1$. In particular a common $1a$ continuum joins two distinct sites of $Z_{1a}$ at distance less than one. At every $Z_1$ site all five non-6 labels have unit witnesses.

## 1. A paired transition

A genuine guard disk $H_0$ exists by the finite non-five obstruction as in [ordinary linkage, §1](98047-ordinary-bridge-linkage.md). Project the guard link to $1\mid23\mid45$, and use the edge from the first to the second class. Its only possible literal crossings are $12,13$. For clarity **no** $Z_1$ site lies on the open shadow $U=H_0+S^1$. In fact $U$ misses $F_6$. At $y\in U$ a robust edge $1a$ forces the mate of $a$ at the other apex on every equilateral triangle over $y,h$ for $h\in H_0$ unit from $y$. This follows by genuine wheels on shrinking witnessing continua with the peripheral point near $h$ genuinely 6; the mate is the unique common guard-link neighbor. A robust pair of distinct leaves analogously forces 1. Any cycle through 1 would have two distinct hub neighbors and at least one leaf-leaf edge, forcing a whole arc of triple support including 1 as $h$ varies on the open guard arc, impossible.

The [projected guard paired-transition theorem](projected-guard-paired-transition.md) therefore applies in its rim-clearance form: any compact rim about a guard in $H_0$ has positive distance from $Z_1$, and a center with genuine endpoints for all the countably many prescribed refinements is obtained by Baire in $H_0$. In its §2 take a subsequence with nonzero count on a single $1a$ edge. We obtain two distinct points $p,q\in Z_{1a}$ on a common continuum of the pair. Their distance is **strictly less than one** by the [two-palette crescent theorem](241663-crescent.md). Relabel the arms and leaves to make $a=2$.

## 2. All five non-6 witnesses on a hub cycle

At every point $v\in Z_1$, the unit circle meets each $F_h,\ h\ne6$. Otherwise the entire unit shadow of a small ball around $v$ misses that closed hue $h$. For any robust edge $ij$ avoiding $h$, the common link restricted to the remaining three labels outside $ijh$ must contain all three pairs: otherwise it is star-contained and the [common-star proof](common-star-no-genuine-support-continuum.md) applies on a witnessing continuum within this ball, since all genuine wheel choices there avoid $h$.

For $h$ a leaf, take a hub edge $1b$ on the cycle with $b\ne h$. Its common link on the other leaves and 6 contains only the three non-6 pairs and the pair of 6 with the mate of $b$, so is not complete on the three residual vertices. For $h=1$ take a non-hub cycle edge. For two leaves its common choices avoiding 1 have no 6, since their only common guard neighbor is 1. For a leaf and 6 the only choice avoiding 1 is the opposite arm. In all cases completeness fails, proving the witness statement.

## 3. The common angular tests

Use dense open simultaneous angular charts at $60^\circ$ spacings, on which every slot is the exact constant list of supported labels (remove the boundaries of the closed support traces and their five shifts). The list is a singleton, a pair in $H$, or one of $256,346$. A singleton cannot lie in $S=S_v$ by genuine-to-closed unit exclusion.

For each adjacent row $X,Y$ impose the following necessary conditions, using $D(X,Y)=\{i:\exists j\in Y\ \forall k\in X,\ ijk\text{ legal}\}$.

* $X\cap Y=\varnothing$ by transverse nonstraddling, and each robust $ij$ has some $x\in X,y\in Y$ completing both $i,j$, by genuine wheels on shrinking witnesses.
* For each $x\in X$, $D(Y,\{x\})$ meets $S$ and also meets the complement of $X\cup Y$; exchange the slots as well. These are the basic [two-apex row tests](outside-apex-row.md).
* For opposite slots $X,B$, intersect $S$ with both $D(X,Y)$ for the two neighbors $Y$ of $X$, and both $D(B,A)$ for the two neighbors $A$ of $B$. This intersection contains all possible labels of the short bilateral tangent sectors by the [tangent argument](98047-simultaneous-arc-centers.md). It is nonempty. A singleton $h\ne6$ contradicts §2, since a through-segment transverse to its unit witness strictly straddles distance one.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
