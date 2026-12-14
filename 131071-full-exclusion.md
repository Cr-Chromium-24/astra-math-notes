# Excluding 131071 by reciprocal seams and an angular phase change

**Theorem.** A proper six-label unit-distance coloring of the real plane, or of the plane of real-algebraic points, cannot omit all three unordered unit-equilateral palettes
$$
                         346,\qquad 356,\qquad 456.
$$
This is mask $131071$ with permitted triples in lexicographic order from bit zero. Equivalently, we rule out the condition that every unit triangle using 6 must use at least one of the two **hubs** 1 and 2. Call $3,4,5$ the **leaves**. The argument is by hand; in particular it does not use the angular enumeration for the more restrictive list $98303$.

## 1. Setup and two local tools

Use the [same-allowed-list dense opening](closed-list-palette-dense-open.md), with disjoint genuine opens of dense union, closed supports $F_i$ and $O_i=\operatorname{int} F_i$. Passing to these interiors preserves the genuine laws by small common translations. A genuine point cannot be unit from a point of its own closed hue. Thus distances from any closed hue point to a connected subset of the same hue cannot strictly straddle one, by genuine approximation. Each component of $F_i$ has diameter at most one. Write $C_i(p)$ for such a component through $p$.

The [connected robust graph](robust-contact-cycles-closed-cover.md) $G_p$ on $S_p=\{i:p\in F_i\}$ has edge $ij$ if every neighborhood contains a nondegenerate compact common continuum of $F_i,F_j$, not necessarily through $p$. Edge loci are closed; $Z_{ij}, Z_i$ denote the closed loci of a simple cycle using $ij$, respectively through $i$. By the [common-star test](common-star-no-genuine-support-continuum.md) and [contact rules, §§1,3](sixteen-palette-frontier.md), $16,26$ are impossible (the common link is star-contained at the other hub), no four labels share a nondegenerate continuum, and the only possible triple continua have labels $345,346,356,456$. Indeed for a common triple the link on the three remaining labels must be complete; a triple containing a hub fails this test.

Write $\Gamma_p=p+S^1$, $e_t=(\cos t,\sin t)$ in degrees, $J$ the positive quarter turn. Use simultaneous angular **charts**: the exact supports of $p+e_{t+60j}$, $j\bmod 6$, are locally constant in angle. Such parameters are dense open by closedness and finiteness. They can be used at finitely many centers at once. Call a support at one position a **slot**, and two consecutive slots a **row**. We use these facts:

* A singleton slot is genuine and its hue is absent at the center. Adjacent slots are disjoint by transverse unit nonstraddling. About two unit-separated centers, slots with the same absolute bearing are disjoint for the same reason, away from the two parallel bearings. A through-arc of hue $i$ forbids $i$ at any transverse unit neighbor of its interior point.
* For every robust edge $ij$ at the center there is a choice of one label per slot so each row of choices completes **both** $i,j$ to allowed triangles. Use [genuine wheels](common-star-no-genuine-support-continuum.md) on shrinking witnessing continua, translating a wheel separately into the two central hues. In particular $ij$ cannot itself be a slot. We call $ij$ a **root** in these tests.
* For slots $X,Y$ in a row define $D(X,Y)=\{h:\exists b\in Y\ \forall a\in X,\ hab\text{ is allowed}\}$. Only labels in $D(X,Y)$ are possible in two sufficiently narrow short opposite sectors about the tangent directions of $X$ at the center, by the [common-apex sector test, §1](98047-simultaneous-arc-centers.md). The same sectors obey the restriction at the antipodal slot. An empty intersection is impossible, as is a singleton whose hue has an open unit arc at the center: a small through-segment transverse to a witness would violate nonstraddling.
* Say that a center **marks** a hue when on each generic chart it occurs on one parity of the six slots. The parity may depend on the chart. Equivalently every row hits this hue, by adjacent disjointness. By the [one-hue unit gap](one-alternating-hue-unit-gap.md) two distinct centers at distance less than one cannot share a mark.

A **true contact** $ij$ at $p$ is a nondegenerate compact common continuum through $p$. Use rays of approach chosen on nested short subcontinua through $p$: one can cut down by boundary bumping, choose nonzero displacements tending to zero and pass to limiting unit directions. Any point of the contact is robust for that edge, again by boundary bumping. We will also use a grouped contact $F_i\cap(F_j\cup F_k)$. At every point of such a continuum, at least one of $ij,ik$ is robust: in any small neighborhood take a nondegenerate subcontinuum and use its finite closed cover, then boundary bumping in a relatively open part.

**Radial collar rule.** Suppose a true contact at $p$ forces a particular label in a chart slot, meaning every choice for its root there uses that label. More generally it may force membership in a set of labels, and for a grouped contact the restriction must work for all its possible roots. On any smaller subarc whose radius $u$ has nonzero projection on the chosen contact ray $d$, a full open radial half-collar has only the prescribed genuine labels. It is the outer side for $u\cdot d>0$, inner for $u\cdot d<0$. Thus two disjoint forced sets require opposite projection signs; in particular two distinct forced single labels give an exact two-label slot. If both sides force the same single label the slot is a singleton.

Indeed put $p=0$ and restrict to a compact interior subarc with uniform strict sign. Choose a sufficiently small subcontinuum with a displacement $y$ along the approach so that $|u-y|-1$ has the opposite sign, uniformly. For $x=ru$ just on the indicated side, the distances from $x$ to $0,y$ strictly bracket one, so $x$ is unit from a point of the subcontinuum. By shrinking in advance, at that point the upper lists on the displaced wheel are contained in the original lists, by closedness. The robust wheel rule, also valid for upper lists by taking generic limits, gives the restriction at $x$. Genuine density proves incompatibility on overlapping open sides, and when both sides are prescribed no other genuine hue can approach the middle arc.

We use the [one-component literal-pair theorem](one-component-literal-pair.md) for an exact open $ij$ slot with both hues supported at the center and at least one of the two center components nontrivial. Its full common component is a closed **seam** on this circle of positive width at most $60^\circ$. If both center components are nontrivial, all limiting secants at the center of $F_i,F_j$ have strict opposite projection signs on every interior radius. For a single hue, all rays of one nontrivial component have the same strict sign on any open unit arc of that hue: a perpendicular ray would strictly straddle on the arc, and opposite signs would straddle on the component. Thus any two opposite strict ray projections in one component at a fixed radius exclude that hue there, even at a chart boundary.

## 2. Signed terminals and the leaf contacts

Here is the adaptation of the [two-hub bridge, §§1–3](98303-bridge.md); the extra permission $256$ is retained throughout. For each hub $i$ the points of $Z_i$ on $F_i$ components of diameter at least $\delta>0$ are locally finite, summed over all such components. To use the [large-component proof, §§2–6](large-component-cycle-packing.md), choose a nonincident edge of a cycle through $i$. A row omitting $i$ must contain a fixed other hue: for a leaf pair or a leaf and 6, the common completion requires the other hub; for the other hub and a leaf it requires both remaining leaves. This is exactly the fixed-hue hypothesis there. Consequently, for a seam involving a hub the [literal endpoint charge](large-component-literal-endpoint-charge.md) applies: no triple continuum contains a hub, so exact pieces are dense on the seam. At each end the pair is on a cycle and has a nonzero signed coefficient, with a further true contact at that hub. Simultaneous local transfer to the other hub is available whenever needed.

There is a genuine 6, since otherwise translating any finite configuration into genuine opens and using compactness would give an ordinary real-plane coloring with at most ten palettes, contrary even to the [thirteen-palette bound](at-least-thirteen-triangle-palettes.md). A point of $Z_{12}$ has no genuine 6 on its unit circle. Otherwise a cycle through $12$ has a second edge at each hub reaching a leaf. Against the genuine 6, the three robust roots force respectively a leaf, 2 and 1 at the same equilateral apex by shrinking wheels. Varying the genuine 6 on a small arc gives a triple continuum with both hubs by the finite closed cover, impossible.

Use [projected guard winding, §§1–2](projected-guard-paired-transition.md) with $1\mid2\mid345$ at a genuine 6 disk. Its link is properly projected and the only crossing of the first two symbols is $12$. A fixed rim clear of $Z_{12}$ has nonzero signed $12$ count on shrinking meshes. The [large-component charge transfer](large-component-charge-transfer.md), with the precise rim-clearance variant of [the bridge, §2](98303-bridge.md), gives two sites $p,w$ on opposite sides of the rim in a common $12$ continuum. At each there is a nonzero $12$ coefficient and a further nonzero coefficient at each hub to a leaf, with true contacts through the site and each indicated edge on a cycle. Only the separate hub balances and matching $12$ totals are used. We make the additional local cuts below before the site selection.

We have $0<|p-w|<1$: the weak upper bound is the component diameter bound, and equality violates the [unit crescent obstruction](unit-crescent-obstruction.md) since $345$ is the only palette disjoint from $12$. Thus at least one terminal, say $p$, marks fewer than two leaves. Call it **thin**.

Every slot at $p$ has a leaf: singleton hubs are impossible, $12$ is a root, $16,26$ are barred, and a singleton 6 would be genuine. No slot can contain all three leaves by adjacent disjointness. Each leaf must occur as the sole leaf of some slot, since otherwise the other two would alternate. No leaf $k$ can be robustly adjacent to both hubs: then its only possible sole-leaf slot would be $6k$, requiring both adjacent slots to contain both hubs by the two roots. Normalize the signed contacts as $12,13,24$. In particular $14,23$ are not robust at $p$. Every row meets a hub: a cycle through $13$ has an edge from 3 to a nonhub, and any such edge forces a hub in every row.

We also have nondegenerate compact continua through $p$ in
$$
         F_3\cap(F_4\cup F_5\cup F_6),\qquad
         F_4\cap(F_3\cup F_5\cup F_6).
$$
For clarity, near $p$ there is no robust $23$. At 3 keep the projected incidences $31$ and the sum of $34,35,36$. The local cycle locus for a nonzero projected coefficient is just $Z_{13}$. On any cycle through $13$ a return path from 1 to 3 must use a hub-to-leaf edge $hj$ with $j=4$ or 5, since $16,26,23$ are barred. Its common completion omitting 3 requires the other hub. The same large-component proof therefore gives local finiteness for this locus on large 3 components.

In the local transfer of [§3 here](large-component-charge-transfer.md), use $Z_{13}$ for the 3 cut, with the two projected coefficients just specified. Only triangles centered on $Z_{13}$ can have a nonzero projected coefficient. The $31$ total agrees with the hub total by the same clopen comparison for literal groups, so the opposite grouped total is nonzero. Group closed triangles carrying a step from 3 to any of $4,5,6$, regardless of the second label. A group with nonzero subtotal must reach the larger site disk boundary by cancellation; its limiting continuum contains $p$ by the small-disk isolation of large components, giving the first assertion. Use the symmetric cut at 4. All such cuts may be made in advance at the finitely many candidate hub sites there with the respective missing edges, for all leaf permutations. No literal choice within a grouped contact is inferred.

Neither $C_3(p)$ nor $C_4(p)$ is contained in a unit circle. For 3, on such a circle the true $13$ and grouped 3 contacts would be arcs meeting at $p$. Positive overlap gives a triple continuum with a hub, impossible. Thus they give a through-arc, incompatible with the open unit 3 witness at $p$ by transverse nonstraddling. Likewise for 4.

## 3. The two gap frames

Put $p=0$. Call a slot **low** if it omits 5, **high** otherwise. Write $a,b,c$ for chosen limiting rays of the $13,24,12$ contacts at $p$, and work off their finitely many perpendiculars. Divide the projective axes into $R$, where $a,b$ project with the same sign, and the two opposed types $A$ ($c$ agrees with $a$) and $B$ ($c$ agrees with $b$). A strict $A$ axis lacks 2 on either lift by the $b,c$ rays in $C_2(p)$; a strict $B$ lacks 1. A $14$ slot requires $A$ by the literal-pair rule, and a $23$ requires $B$.

The only low options are $14,23,36,46,34,346$. A $36$ requires $25$ on each side: the $13$ root needs 6 there, hence 2 at each neighbor, which cannot have 3 and cannot be $24$. Likewise $46$ needs $15$ on each side. Every low lies off $R$. For $34$ use the literal pair, for $36$ the roots $13,24$ forcing 6 and 3 respectively, and symmetrically for $46$. For $346$, the $13$ and $24$ choices are respectively among $4,6$ and $3,6$. Choice 6 requires 2 at the neighbor for the first root, 1 for the second, so the two choice sets against a fixed neighbor are disjoint. Apply the radial collar rule.

A **gap** is a row missing 5. Such a row must be $14\mid23$: omitting 1 as well would require $35$ by the $24$ root, and omitting 2 would require $45$ by $13$. The hubs must occur separately and the listed low options give the claim. The only gap words, up to rotation, reversal and the simultaneous exchange $(1\ 2)(3\ 4)$, are
$$
        (H,14,23,H',14,23),\qquad (14,23,5,14,5,23),       \tag{1}
$$
where $H,H'$ are 5 or $56$. In the first word they are singletons if their axis is off $R$.

Indeed write a gap chart as $(14,23,V,T,W,U)$. Both $U,V$ low would put $14,23$ on opposite lifts, impossible. If both are high, $T,W$ are low and must be $14,23$ in this order; disjointness gives the first word. Otherwise take $U=23$ and $V$ high by symmetry. Then $W$ is high too since the alternative $14$ is opposite a $23$. Both $V,W$ lack 1 by their antipodes and lack 2 and 3 by adjacency. The middle $T$ must carry a hub as every row meets one, and it lacks 2 opposite $14$, so it is $14$. Thus $V,W$ can only be 5 or $56$. Between $14,23$ the roots $13,24$ respectively force 5 in such a slot; on an axis off $R$ they fill both collars. This proves (1).

We record an endpoint comparison. If $r$ ends a $14$ seam and lacks 2, its further true 1 contact is $1k$ with $k=3$ or 5. Every row at $r$ meets a hub since the cycle through $14$ must exit 4 via a nonhub. A row omitting 2 requires $4,k$ together opposite the remaining leaf, by the $14,1k$ roots. In fact the joint slot is exactly $4k$ by the collar rule: the two roots force $k,4$ there. Consequently in a simultaneous same-bearing comparison with a $14\mid23$ row at $p$, the slot at $r$ matching $14$ **must carry 2**. Otherwise both slots at $r$ miss 2; the first lacks 4 and 1, the second must contain $4,k$ and thus has no hub, impossible. The swapped version applies to a $23$ endpoint lacking 1.

## 4. A repeated frame cannot occupy the central interval

For this section rotate so $c=e_0$. Suppose that, for $-30<t<30$, axes $t+60$ and $t+120$ are strictly $A$ and $B$ respectively. Write $q_j=e_{t+60j}$, indices modulo six. We claim there is no generic instance in this interval of
$$
                         H,14,23,H',14,23 .                     \tag{2}
$$
Take a maximal open subinterval with (2) on generic charts, and suppose its right endpoint $t$ is interior. Incoming pairs belong by closedness to full common seams. At $q_1,q_4$ the support lacks 2; at $q_2,q_5$ it lacks 1.

The incoming $14$ cannot end at $q_1$. Otherwise compare absolute bearings $t+240+\epsilon,t+300+\epsilon$ with $\epsilon<0$ small on simultaneous charts. By the endpoint comparison, the first slot about $q_1$ must carry 2. But those points approach $p$ along $e_{t+150}$, which projects positively on a fixed nearby incoming $23$ radius $e_{t+120-\eta}$, $\eta>0$ small. All $F_2$ secants there project with the negative sign of $c$ by the literal-pair rule at $p$. Similarly $q_2$ cannot end its $23$: the reciprocal bearing $t+300+\epsilon$ gives an approach along $e_{t+210}$, negative on the nearby $14$ radius $e_{t+60-\eta}$, contrary to the required positive sign of the $F_1$ secants. Thus slots 1 and 2 remain $14,23$ on a right neighborhood.

By (1), besides (2) the possible right-hand words are
$$
              (5,14,23,14,5,23),\qquad (23,14,23,5,14,5).
$$
The first requires the middle axis $t+\epsilon$ to be $A$, the second $B$, so shrink to at most one alternative. In the first case position 5 has a through-arc of 3, excluding 3 at $q_4$. The incoming $14$ must end at $q_4$ or (2) would continue. Its further 1 contact is therefore $15$. In the incoming absolute-bearing comparison with $p$, the $q_4$ slots at indices 1 and 4 carry 2 by the endpoint comparison. Hence the row over 5 and 0 omits 2. It requires $45$ together; since index 0 misses 5, index 5 is $45$ and index 0 must carry 1 by the hub rule. Taking limits gives 1 at $q_4+e_t=q_5$, impossible on $B$.

In the second case position 4 has a through-arc of 4, so $q_5$ ends $23$ with further contact $25$. The incoming comparison at $q_5$ requires 1 at indices 2 and 5. The row over 3 and 4 then omits 1; index 3 lacks 5, so 4 is $35$ and 3 carries 2. Now $q_5+e_{t+180}=q_4$ would support 2 on $A$. This excludes both alternatives. Reflection across $c$ with $(1\ 2)(3\ 4)$ gives the left endpoint result.

Thus (2) would hold generically on the entire interval. At $t+60$ and $t-60$ there are hub arcs with positive $c$ projection. Every $y$ on the true $12$ contact through $p$ consequently satisfies
$$
              |y-e_{t+60}|\le1,\qquad |y-e_{t-60}|\le1
$$
by nonstraddling against a short $c$ displacement. Taking the two extreme limits forces $y$ into both disks centered at $e_{90}$ and $e_{-90}$, whose intersection is just $p$. This proves the claim.

**Antipodality.** If $R$ has positive width, both lifts of each generic axis in $R$ carry 5 by §3. Their four neighbors give (2) up to reversal. Choose the lift with positive $c$ projection. It lies in $(-30,30)$: the sign pairs for $a,b$ are opposite on both shifted normals $e_{t\pm60}$ but agree on their sum $e_t$, so $a$ must change sign between the shifted normals, and likewise $b$. One shifted axis is $A$, the other $B$, hence $c$ has the same sign on both, necessarily positive. Reflect if needed to have $A$ at $t+60$. For precision, on the positive-$c$ half-circle the lifted $R$ is an interval contained in $[-30,30]$; the two zeros of $a,b$ are its endpoints and the two outside intervals are $A$ above and $B$ below, up to $90$ and down to $-90$. Thus the hypothesis on shifted axes in this section holds on all $(-30,30)$, contradiction. It follows that $a=-b$.

The ray $c$ cannot be collinear with them. For instance $c=a$ would bar all 2-bearing slots by the opposite $b,c$ projections, excluding both sole-3 options $23,36$; the other case is symmetric. Orient so $a=e_{90+h}$, $b=e_{h-90}$, $-90<h<90$. Thus $A=(h,90)$ and $B=(-90,h)$ on the positive-$c$ half-circle. In some neighborhood of the tangent axis $h$ at least one lift omits 5 on every generic chart. Indeed if $|h|\le30$ the central interval argument applies; at or beyond its ends on the outer side both shifted axes have the same strict type near the tangent (for $h>30$, both $B$, and symmetrically for $h<-30$), excluding (2) there as well.

## 5. Finite chords force reciprocal arcs

At least one shifted neighbor of the tangent axis is strictly $A$ or $B$. Fix small neighborhoods of the corresponding shifted apex at each lift missing 2 or 1 respectively. Choose short nondegenerate compact subcontinua through $p$ of the true $13,24$ contacts. For $u$ near either tangent lift and nonzero $y,z$ in the respective subcontinua, suppose
$$
                     |u-y|-1,\quad |u-z|-1
$$
have the same strict sign. Then $u\in F_5$. Indeed for a point $x$ sufficiently near $u$ on the radial side with opposite distance excess to $p$, both pairs $1,3$ and $2,4$ are excluded by nonstraddling. If $x$ were genuine 6, its unit rim would cut both continua by connectedness. The $13$ cut forces 2 on the shifted apex, the $24$ cut forces 1, one of which is impossible in the chosen neighborhood. Here the subcontinua are shortened in advance for the displaced apexes to stay in the neighborhoods. Genuine density now gives $F_5$ up to $u$.

All directions on sufficiently short nested contacts approach $a,b$ respectively: every limiting ray of one nested sequence is opposite every limiting ray of the other by §4. For arbitrary nonzero $y,z$ on such short contacts let $s_y,s_z$ be the angles of their perpendiculars near $h$, and $\delta_y=\arcsin(|y|/2)$, $\delta_z=\arcsin(|z|/2)$. Near $h$ both $|e_t-y|,|-e_t-y|$ exceed one precisely in the strip $|t-s_y|<\delta_y$, and likewise for $z$. If $|s_y-s_z|<\delta_y+\delta_z$, the common strip gives both lifts in $F_5$ on an interval. If $|s_y-s_z|>\delta_y+\delta_z$, between the strips one lift gives distances to both $y,z$ below one, the other above one since the contact directions are nearly opposite. Again both lifts are in $F_5$ on an interval. Both contradict §4.

Hence $|s_y-s_z|=\delta_y+\delta_z$ for every such pair. Taking $z\to0$ gives $|s_y-h|=\delta_y$ and similarly for $z$. The offsets must have opposite strict signs fixed by varying the other point. As the displacement directions are opposite up to a small error, this places both contacts on the same unit circle about $q=e_h$ or $q=-e_h$. By connectedness $13,24$ give opposite arcs on $\Gamma_q$ meeting at $p$, generically exact since no triple continuum has a hub. On $\Gamma_p$ the opposite point $-q$ has a through-arc of 5 by the strict positive test above with fixed $y,z$. Thus the $q$ lift omits 5 generically near $q$.

There cannot be occurrences of 3 on $\Gamma_p$ approaching $q$ from both sides: against a fixed displacement on the $13$ arc through $p$, one side gives a strict distance below one, the other above. Nonstraddling would put $C_3(p)$ on $\Gamma_q$ in the limit, contrary to §2. Likewise for 4. Thus on sufficiently small arcs the two sides at $q$ have different sole leaves 3 and 4.

## 6. The reciprocal pole carries the reversed charges

Rotate the angular origin now to $q=e_0$, keeping orientation, and write $\sigma=\operatorname{sign}(c\cdot q)$. The $13$ arm at $p$ points in direction $\sigma Jq$, the $24$ arm in $-\sigma Jq$. Immediately to the right of angle 0 we have $A$, to the left $B$. An exceptional $36$ slot requires both shifted axes $B$, and $46$ both $A$. Since at least one shifted axis remains strict, at least one side is ordinary. Thus the 4 side is on the right, containing $14$ or $46$, the 3 side on the left, containing $23$ or $36$. At $q$ the roots $13,24$ are barred by the slots on $\Gamma_q$ through $p$.

Write $q_j=e_{60j}$, $r=q_1$, $s=q_5$. If either $r$ or $s$ has a 5 through-arc on $\Gamma_p$, the unit neighbor $q$ lacks 5. Take the ordinary side, say $14$. This seam ends at $q$ and its further true 1 contact must be $12$ since $13,16$ are barred. By simultaneous transfer at 2 the other nonzero coefficient must give a true $23$, since $24,26$ are barred.

This $23$ contact occupies the left arc, so there is no exceptional $36$ there. Indeed near $q$ the hue 2 is confined to the closed radial side of $\Gamma_p$ toward $p$ if $\sigma=+$, away if $\sigma=-$, by comparison with a short $12$ displacement at $p$ along $c$. The opposite restriction holds on $C_3(q)$: for small nonzero $u$ of sign $\sigma$ the point $y=(1-\cos u,\sin u)$ on the $13$ arm at $p$ has squared distance excess to $e_v$ on the 3 arc at $q$, $v<0$, equal to
$$
          2(1-\cos u)(1-\cos v)-2\sin u\sin v,
$$
of sign $\sigma$. Apply nonstraddling against $C_3(q)$ and take $u\to0$. A short true $23$ contact therefore lies on $\Gamma_p$ and must be on the left as the right is $14$. Starting with $23$ is symmetric.

It remains to handle the absence of both 5 through-arcs. Near $q$, position 0 is low and 3 high. By (1), apart from charts alternating 5 the only gap words on the right and left respectively are
$$
            14,5,23,5,14,23
       \qquad\text{and}\qquad
            23,14,23,5,14,5 .                                  \tag{3}
$$
Both must occur arbitrarily close or one apex has a 5 through-arc. Thus the shifted axes 1 and 5 are strictly $A,B$ respectively: neither can change type there because both gap words require those same types. Hence both sides at $q$ are ordinary. Also position 2 has a through-arc of 3, and 4 of 4. For on alternating charts position 2 is low and $B$; the only option lacking 3 is $46$, requiring both 1 and 3 **positions** to carry $15$. That is impossible on the right by adjacency of position 1 to $14$ and on the left by position 3 being $B$. The other assertion is symmetric. This excludes 3 at $r$ and 4 at $s$.

If $\sigma=+$, neither $15$ nor $25$ can be a true contact at $q$. Indeed the right 5 arc at $r$ and the left 5 arc at $s$ from (3) and alternation are strictly farther than unit from $q$. Hence $C_5(q)$, if present, lies outside both open unit disks centered at $r,s$. Its limiting rays satisfy $v_x\ge\sqrt3|v_y|$, pointing strictly away from $p$. Both hub components near $q$ point weakly toward $p$ by short $12$ displacements at $p$. Thus the $14$ endpoint again forces a nonzero $12$ and then $23$ by transfer.

Suppose $\sigma=-$. The left $14$ pieces approaching $r$ in (3) have full seam right endpoints approaching $r$, since there is a right arc of 5 there. At these endpoints 2 is absent by strict $A$ and 3 by the shifted through-arc at position 2. Therefore $15$ is robust by endpoint charge. In the limit $14,15$ are robust at $r$ and $14$ is on a cycle there.
Compare on $\Gamma_r$ a simultaneous left-gap chart at absolute bearings $300+\epsilon,\epsilon$, for arbitrarily small negative $\epsilon$. The first slot misses 5 by position 5 of (3), the second misses 2 and 3 by position 0. The first approaches $q$ from strictly inside $\Gamma_p$, so lacks both 1 and 2 by comparison with a short $12$ displacement at $p$ on the away side. Thus this row omits 2. The $14,15$ roots require $35$ and $34$ respectively, putting 3 on the first slot and $45$ on the second. Neither slot has a hub, impossible since the $14$ cycle at $r$ must exit 4 via a nonhub as 2 is absent.

Consequently $q$ has true $12,14,23$ on cycles, with the last two on opposite arcs of $\Gamma_p$ at $q$. We do **not** identify its $12$ component with the one at $p$.

## 7. The two centers both mark 5

The gap list (1) applies at $q$ with $3,4$ exchanged. Indeed it has the three needed contacts, lies in $Z_{12}$, and every row meets a hub by a cycle through $14$ and the absence of the root $24$. Both centers have open unit arcs of all four labels $1,2,3,4$.

At $p$ any $36$ slot forces the entire word to repeat $36,25$ three times. Its neighbors are $25$, and 5 alternates on the chart since (1) contains no $36$. Now $D(25,36)=\{1,4\}$ by direct substitution. Thus the antipode of either $25$ cannot contain 1 or 4: the opposite tangent sectors would have an empty or singleton list, impossible by §1. It lacks 5 by alternation and 2 by adjacency to the other $25$. Hence it must itself be $36$, proving the assertion. Likewise $46$ forces a repeated $46,15$ word. At $q$, $36$ forces a repeated $36,15$ word, and $46$ a repeated $46,25$ word.

Compare common absolute bearings at $p,q$. If $p$ has a gap, four slots there are $14$ or $23$ by (1). At most three slots at $q$ contain 5, so at some bearing we have two low slots. A $14$ at $p$ can only match $36$ at $q$ by disjointness; a $23$ can only match $46$. Both neighboring slots at $q$ then contain 5. Thus the matched slot at $p$ cannot have a high neighbor, so in (1) it has the same low slot at its antipode. This contradicts there the required $15$ or $25$ respectively at $q$. The same argument applies in reverse.

Therefore both centers mark 5. Neither supports 5: the reciprocal ordinary arcs on the other's circle have two shifted through-arcs of 5, transverse to the corresponding unit neighbors.

## 8. The low words and their positions

From here work just at $p$. Denote the short grouped contacts of §2 by $L_3,L_4$, with chosen rays $d_3,d_4$. As 5 is absent, their possible roots are $34,36$ and $43,46$ respectively. In particular where a row has just one hub in just one slot, both force that hub there.

There are three low slots spaced by $120^\circ$. Either all lows are ordinary ($14$ or $23$), or we have a repeated exceptional word of §7, or, up to symmetry, the word is
$$
                       34,15,23,5,14,25.                         \tag{4}
$$
Indeed a $34$ or $346$ needs both high neighbors to carry hubs by §2. At a neighboring $15$, the $13$ root forces 5 and $L_3$ forces 1, so $a,d_3$ project oppositely, excluding 3 on the opposite lift by nonstraddling. The latter also lacks 2 by the axis test since $15$ needs $A$. Thus the opposite low can only be $14$ (a $46$ would give a repeated exceptional word). Likewise $25$ requires an opposite $23$. The two neighbors cannot both be $15$, since the $14$ opposite one would be adjacent to the other; likewise for $25$. With one of each, $346$ is impossible: $13$ forces 4 against $15$, and $24$ forces 3 against $25$, giving an exact pair by the collar rule. The high between $14,23$ is singleton 5 as in §3.

Restore the angular origin at the tangent normal $n$ with $c\cdot n>0$ and $a=Jn$, so $q=\pm n$. Now
$$
        n=e_0,\quad A=(0,\alpha),\quad B=(\alpha,180),\quad
        c=e_{\alpha-90},\qquad 0<\alpha<180 .
$$
For $0<x<60$ write $X,Y,Z$ for the three projective axes represented by $e_x,e_{x+60},e_{x+120}$. A **mixed** chart has both strict types. The low indices of its six slots have one parity, called the phase. Every ordinary low in a mixed chart has a nonhub high neighbor, since in the all-ordinary word it has a neighbor between different ordinary types, and in (4) it neighbors the singleton 5. Thus $d_3,d_4$ both project with sign opposite $c$ on each ordinary axis: at $14$ the grouped contacts force 1 opposite $13$ forcing 4, and at $23$ they force 2 opposite $24$ forcing 3. On $34$ the two rays project with signs of $a,b$ by their components.

In a mixed chart **$X$ has low $14$, $Z$ low $23$**, and only $Y$ can have low $34$. For two $A$ axes and one $B$, a $34$ cannot be third because (4) requires one remaining low of each ordinary type. If it were first the signs of $d_3$ on the three stated representatives would be $+,-,+$, impossible since $e_{x+60}=e_x+e_{x+120}$. For one $A$ and two $B$ use reflection and $(1\ 2)(3\ 4)$, or the signs $-,+,-$ of $d_4$ if $34$ were third.

## 9. Endpoint tests and constancy in a mixed interval

Here are three tests. In each there is a symmetric version exchanging $(1\ 2)(3\ 4)$.

**I.** Suppose $r$ ends an ordinary $14$ at a strict $A$ axis, the shifted apexes $r_-,r_+$ on $\Gamma_p$ lack respectively 1 and 2 in some order, and $r$ lacks 3. Then there is a contradiction. First $r$ also lacks 6. Otherwise choose genuine 6 points approaching it off $\Gamma_p$. On the radial side of sign $a\cdot r$ (positive meaning outer), their unit circles cut a short true $13$ contact through $p$, using $p$ and a fixed short displacement as brackets. This forces 2 at both limiting apexes by shrinking that contact in advance. On the other side use the $24$ contact to force 1, equally impossible. Thus $S_r\subseteq145$ since strict $A$ excludes 2. Nor can $r$ mark 2, since the shifted apex lacking 2 would force a reciprocal 2 through-arc on $\Gamma_r$ at $p$, contrary to its open unit 2 witness. Hence some row omits 2. The true $14,15$ contacts at this charged endpoint require an exact $45$ slot by §3, so $45$ is not robust at $r$, leaving no exit from 4 on the $14$ cycle.

In particular where the two other axes are strictly $A,B$, this test excludes a $14$ endpoint approached in mixed charts if $d_3$ is not perpendicular to its radius: $a,d_3$ have opposite strict signs also at the limit, so 3 is absent.

**II.** Suppose a phase change occurs with word (4) on both sides, $X$ strict $A$, $Z$ strict $B$, and the two lifts of $Y$ lacking 2 at the change. Consider an $X$ endpoint $r$, where $14$ gives way to $15$ or vice versa. As in I, 2 and 6 are absent and a 2 mark impossible. Nor can $34$ be robust at $r$: near it the opposite strict $a,b$ projections confine 3 and 4 to opposite radial sides by nonstraddling against the short contacts at $p$. Thus a robust $34$ would force $34$ arcs on $\Gamma_p$ arbitrarily near $r$, impossible on its $14,15$ sides.

If the further true 1 contact were $15$, a row omitting 2 would give an exact $45$ slot, again leaving no exit from 4 since $34$ is not robust. The further contact is therefore $13$. Any row omitting 2 now has an exact $34$ slot against a slot containing 5. Compare at the same absolute bearings with $p$ near the reciprocal bearing from $r$ to $p$. The reciprocal slot about $r$ cannot contain 5 since $p$ lacks 5, nor be $34$ arbitrarily near $p$ since the $34$ in (4) excludes that robust edge at $p$. Consequently if this slot misses 2, **both** neighbors must carry 2. But one neighbor is disjoint from the corresponding $p$ slot on $Z$, which is either $23$ or $25$. Thus the reciprocal slot carries 2 generically on both sides, giving the forbidden 2 through-arc at $p$.

**III.** Suppose $r$ ends $23$ and lacks 1 and 4. By the endpoint rule its true $23,25$ contacts require a $35$ slot in each row omitting 1. Hence in a same-bearing comparison if each of the two $p$ slots hits $\{3,5\}$, the row at $r$ must meet 1 by disjointness. If this occurs on both sides near the reciprocal bearing and one fixed adjacent bearing, and the latter ends at a shifted apex lacking 1, we obtain a forbidden reciprocal through-arc of 1 at $p$.

We now show the phase is constant in each connected strict mixed interval. Take two $A$ axes and one $B$, the other case being symmetric. Away from the isolated perpendiculars of $d_3$ at $X$, the first $14$ cannot end by I. So the phase is fixed on each such interval: a maximal interval carrying that $14$ lift extends past any interior end, by the full seam and chart density. At a purported phase change at a perpendicular on $X$, if all-ordinary charts approach from either side, their second $14$ pieces must have full seam ends arbitrarily close to the change, as the opposite lift is low on the other side. But $d_3$ is not perpendicular at $Y$ there, so I again excludes these ends. Hence the word is (4) generically on both sides near the change, impossible by II since $Y$ is strictly $A$.

## 10. The phase must change, but has nowhere to do so

The phase near $x=60$ must be opposite to the phase near $x=0$, since the reciprocal low arc at $q=\pm n$ continues across that bearing and the indexing shifts by one. This already excludes $\alpha=60,120$ by §9.

### Two mixed intervals

For $60<\alpha<120$ the phase must switch at $x_0=\alpha-60$. By §8, $X,Z$ always have ordinary lows $14,23$. The middle $Y$ may have $14$ before and $23$ after, or $34$ on either side. These alternatives are constant on sufficiently small one-sided intervals: the ordinary $Y$ is a majority axis there, and test I prevents its seam endpoints away from the finitely many relevant perpendiculars.

* If $Y$ is ordinary on both sides, the sign change there forces $d_3,d_4$ both perpendicular to $Y$, hence nonperpendicular at $X,Z$. At each $X$ lift a $14$ ends; it lacks 2 and 3 by the signs. The shifted $Z$ lacks 1. If the shifted $Y$ lacked 2, test I would apply. Thus both $Y$ lifts support 2. Similarly the $Z$ endpoints require 1 on both $Y$ lifts. This is impossible: the opposite signs of $a,b$ at each $Y$ lift with both hubs force the whole true $12$ contact at $p$ into its unit circle by nonstraddling. The two circles meet only at $p$.
* If there is $34$ on exactly one side, choose the $X,Z$ lifts carrying low slots on the all-ordinary side. They are $120^\circ$ apart and have through-arcs of 1 and 2 respectively: on the other side they have $15,25$ by (4) and the reversed phase. The intervening $Y$ lift therefore lacks both 1 and 2 by transversality. If $34$ is on the right, $d_3$ changes from negative to positive on $Y$, so is not perpendicular to $X$. The chosen $X$ endpoint is excluded by I. If $34$ is on the left, use $d_4$ at $Z$ instead.
* If $34$ occurs on both sides, both $X$ lifts have through-arcs of 1, both $Z$ lifts of 2. Thus both $Y$ lifts lack 1 and 2. Apply II.

### A homogeneous interval

By reflection and $(1\ 2)(3\ 4)$ it remains to take $0<\alpha<60$. The phase is fixed on $0<x<\alpha$, with $X$ low $14$, $Z$ low $23$. For $\alpha<x<60$ all axes are $B$, so by §8 the charts are either all-ordinary with $23$ lows or repeated $36,25$. In particular every slot meets $\{3,5\}$.

An all-ordinary word with its phase persists throughout this homogeneous interval. Such a word occurs near 60 by the reciprocal $23$ arc at $q$. At any purported interior end of its maximal interval, choose a low axis not perpendicular to $d_4$. On the incoming pieces the $23$ neighbors are high without a hub, since 1 is absent by strict $B$ and 2 by adjacency. Thus $L_4$ forces 2, opposite to 3 forced by $24$. The endpoint lacks 4 by the opposite projections of $d_4,b$, and lacks 1 by strict $B$. Both shifted apexes lack 1 and every $p$ slot meets $\{3,5\}$, so III forbids this endpoint. A single continuing $23$ fixes the entire low word and phase, proving persistence.

Thus the phase must switch at $x=\alpha$. At $X$ the incoming $14$ has a neighbor between $14,23$ with singleton 5, and the outgoing $23$ has nonhub neighbors. Hence $d_4$ changes projection sign on the representative $e_x$ from negative to positive, so is perpendicular to $X$ at the transition and not to $Z$.

Index the lifts with the incoming $X$ low at index 0. Then incoming index 2 on $Z$ is $23$, index 3 on $X$ carries 5, and after the switch index 5 on $Z$ is $23$. Let $r$ denote the point at index 5 at the transition. Its $23$ seam ends there, and $r$ lacks 1 by strict $B$ and 4 by the $d_4$ projection from the homogeneous side. Compare the absolute-bearing row over 2 and 3 at $r$. Position 2 is reciprocal toward $p$, and 3 ends at the $Y$ apex, since $e_{300}+e_{180}=e_{240}$ before the common rotation. This apex lacks 1 by strict $B$. The incoming $p$ slots 2 and 3 carry 3 and 5 respectively, and on the homogeneous side both hit $\{3,5\}$ as well. Test III gives the final contradiction.

We have excluded the thin terminal required in §2. Thus the three specified omissions are impossible. $\square$

## Scope

The three omitted palettes have 60 distinct relabelings. This rules out one more class of exact-seventeen profiles, in addition to [261119](261119-full-exclusion.md) and [262141](262141-full-exclusion.md). Four of the seven classes are not excluded by these results; the [lower bound](seventeen-palette-lower-bound.md) remains seventeen.

*Research note, 15 December 2026. Developed with GPT-6.3 Astra and independently checked within the project; not peer reviewed.*
