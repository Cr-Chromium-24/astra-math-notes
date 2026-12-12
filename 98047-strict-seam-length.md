# No full sixty-degree 1j or 2j seam in 98047

Consider a purified dense-open sample for $98047$: the ten non-6 triples and $L_6=\{12,13,23,24,15\}$ are allowed. Put $F_i=\overline{O_i}$, $O_i=\operatorname{int} F_i$. No admission minima or leaf-witness conditions are needed for this result.

**Theorem.** Let $a\in\{1,2\}$ and $j\in\{1,2,3,4,5\}\setminus\{a\}$. Suppose $p\in F_a\cap F_j$ has a simple robust cycle through $a$, and the component of at least one of these two hues through $p$ is nontrivial. Suppose a nonempty open unit arc about $p$ has exact support $I=aj$. The full $F_a\cap F_j$ component containing this arc is a closed circular arc of angular length **strictly below** $60^\circ$. Each endpoint bears a robust cycle using the literal edge $I$, and the two endpoints have no common alternating hue.

The starting centers of [the simultaneous bridge result](98047-simultaneous-arc-centers.md) meet these conditions. This statement alone does not ensure that either endpoint admits a new active slot.

## 1. Available rules

The [common-star test](common-star-no-genuine-support-continuum.md) excludes robust edges $16,26$. On $U=O_6+S^1$ the robust edges $15,24,45$ are impossible: a shrinking witnessing continuum and true wheels preserving a genuine guard margin would give an adjacent hue common to both endpoints in $L_6$. Their neighbor sets there are disjoint. This argument only excludes robust edges, not arbitrary isolated contacts.

This suffices for [the core gap and exclusion of 36](98047-core-gap-no-36.md), even without the additional admissions used there. Indeed a rim point of a true guard omitting 3 has supports in $1245$. Seeing both sides $14,25$ forces a robust edge crossing them by [local connectedness](robust-contact-cycles-closed-cover.md), hence a robust 12 edge. This forces both adjacent rim slots into $F_3$, by the unique common link neighbor. Therefore on a hypothetical closed arc of length $120^\circ$ omitting 3 each point uses just one side. Closedness and connectedness make the side constant, impossible for two adjacent slots by genuine approximation. Passing to closed guards, every $F_6$ center has a unit witness of 3 and the same gap. Section 2 of the core-gap proof then excludes 36 unchanged. Consequently the robust graph is a subgraph of $K_5+\{46,56\}$, and the only possible triple continuum is $456$ by the common-star test.

The [large-component argument](98047-large-component-cycle-packing.md) uses only these edge and wheel restrictions here. Apply [center isolation](98047-double-arc-center-isolation.md) and [literal endpoints](98047-double-arc-literal-endpoints.md) to obtain a circular seam of length at most $60^\circ$ and the stated literal endpoint cycles. The last conclusion of the theorem follows from strict length by the [one-hue gap](one-alternating-hue-unit-gap.md).

## 2. States and two views of the triangle

By the symmetry simultaneously exchanging $1,2$ and $4,5$, take $a=1$. Assume equality in the length bound. Use $p=0,\ t=e(0),\ u=e(\kappa)$, with $\kappa=\pi/3$ and $e(\theta)=(\cos\theta,\sin\theta)$. Each center supports $I$ and has a simple cycle through 1; at $t,u$ it uses $I$.

Use the angular words of [the common-apex test, §1](98047-simultaneous-arc-centers.md). A word records the locally constant support lists $X_0,\ldots,X_5$ at successive angles $m\kappa+\delta$. The generic simultaneous charts are dense open. For each adjacent $X,Y$:

* The lists are singletons absent from the center's support $S$, edges of $K_5+\{46,56\}$, or $456$; they are disjoint by transverse contact. A list $15,24,45$ cannot face a list containing 6: approximate the 6 point genuinely and re-solve the transverse unit incidence on the robust first arc, contradicting §1.
* For each robust center edge $kl$ some $x\in X,y\in Y$ complete both $kxy,lxy$ legally, by true wheels on shrinking common continua. At a center with support $145$ or $1456$ a $456$ slot is impossible: the opposite tangent sectors would force a through-line in 1 despite the unit witness in 1 from another center.

For each axis $m=0,1,2$ require
$$
 D(X,Y)=\{i:\exists y\in Y\ \forall x\in X,\ ixy\text{ legal}\},
 \qquad T_m=S\cap\bigcap_{r=m,m+3}
     \bigl(D(X_r,X_{r-1})\cap D(X_r,X_{r+1})\bigr)\ne\varnothing .
$$
This is the genuine-hue restriction on short bilateral tangent sectors. A singleton $T_m$ gives a through-line, so that hue must be absent from the whole word and from both other centers' supports; it cannot be 3 at an $F_6$ center by §1. At $t,u$ also require $T_m\setminus I\ne\varnothing$ on every axis. Indeed near one endpoint any point in either hue of $I$ lies inside or on the closed unit disk of the other endpoint, by nonstraddling against their connected common seam. Every open bilateral sector meets the strict exterior in an open set, supplying a genuine hue outside $I$. Likewise an approaching list about $t$ near $u$ cannot be contained in $I$, since every point of the arc is approached from the strict exterior of the disk about $t$, where only other hues are possible. Interchange $t,u$ as well.

Take **positive** sufficiently small offsets $\delta$ and write $P,T,U'$ for the three words at $p,t,u$. At each index the three lists are pairwise disjoint, and the $15,24,45$-versus-6 veto applies pairwise. Indeed these three arcs are related by unit translations, transverse except at finitely many parallel bearings. We have $P_0=I$ by density of exact pieces on the inside. The lists
$$
             P_1,\ T_2,\ T_3,\ U'_4,\ U'_5
$$
must fit $u,u,p,p,t$ respectively: each supported label and each contained pair edge must occur there, by closedness. Also $T_2,U'_5$ must contain a label outside $I$.

For some fixed $h\in I$, $T_3$ omits $h$ and $U'_4$ omits the other hue. As in [the 81919 strict-length argument, §3](81919-strict-seam-length.md), the two perturbed points near $p$ project with opposite strict signs onto any fixed exact interior direction of the seam. The first sign is negative. The two opposite center cones thus give the omissions. Reflect in the angle bisector and exchange $t,u$; this describes the other side of offset zero, with the **same** $h$ by preservation of the negative projection test. All three graphs and supports at the physical sites are unchanged.

## 3. Through-arcs finish the check

For a fixed state triple collect all legal triples of words in each view separately. In the first view let $A$ be the four intersections over all such triples of the lists
$$
                         T_2,\ T_4,\ U'_3,\ U'_5
$$
respectively, intersected also with $S_p$. Define $B$ the same way in the reflected view. Reflection interchanges the endpoint names and sends a slot $m$ to $1-m\bmod 6$, so the second list of four intersections must be read **in reverse order**.

Any hue in the same entry of $A$ and reversed $B$ occupies an entire short through-arc about that endpoint, by simultaneous chart density and closedness. This arc passes through a unit neighbor of $p$, with the contact transverse: the chosen indices at $t$ are adjacent to slot 3 toward $p$, and those at $u$ are adjacent to slot 4 toward $p$. The hue therefore cannot belong to $S_p$, a contradiction.

The [standalone replay](verify-98047-strict-seam-length.js) merges at fixed support identical row families, then identical angular word families, by graph union. At the terminals impose the literal cycle and the outside-$I$ tangent restrictions and merge identical remaining word families again. Merging only relaxes fits and preserves all true cycles. The first two numerical columns count candidate centers and endpoint states. The next three count unordered endpoint pairs with repetitions, then those passing the two-endpoint view and both views, in fixed enumeration order. The final three count full triples for the first view, both views, and after the through-arc test.

| $I$ | $h$ | centers | ends | pairs | one | both | triples one | triples both | remain |
|---|---:|---:|---:|---:|---:|---:|---:|---:|---:|
|12|1|203|104|5460|232|22|333|0|0|
|12|2|203|104|5460|237|22|326|1|0|
|13|1|202|175|15400|453|22|217|0|0|
|13|3|202|175|15400|446|32|395|0|0|
|14|1|224|141|10011|321|19|194|0|0|
|14|4|224|141|10011|322|34|508|32|0|
|15|1|199|151|11476|566|84|339|0|0|
|15|5|199|151|11476|590|112|324|0|0|

Every possibility is excluded. The proof uses neither separation of distinct seams nor a recursive successor hypothesis.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
