# Circular triple arcs in 98047: clean roofs or shrinking indispensable components

Use the final minimizing representative of [the pendant joint-pin lemma](pendant-masks-joint-pins.md) for the triangle list $98047$. Thus $O_i=\operatorname{int}F_i$ are the genuine opens of dense union, $F_i=\overline{O_i}$, and $F_{ij\cdots}$ denotes intersection. The mask allows every non-6 rainbow triple; with 6 the legal companion pairs are $12,13,23,24,15$. Write $S(y)$ for the unit circle at $y$ and $R$ for rotation through $\pi/3$. Denote by $Z_i$ the locus of local robust cycles through $i$ as in [the two distinct cycle points lemma](two-distinct-cycle-points.md).

Let a nontrivial unit-circle arc belong to $F_{456}$. After translating its center $q$ to zero, use the notation
$$
 u=u(t)=(\cos t,\sin t),\qquad
 r_\pm=R^{\pm1}u,\quad v_\pm=u+R^{\pm1}u,\quad b=2u .
$$
Thus $r_\pm$ are the two equilateral apices over $0,u$, and $v_\pm$ those over $u,b$.

**Dichotomy.** Every open subinterval contains a smaller open subinterval with one of the following descriptions.

1. Both true leaf neighbors at a common true guard root tending to $u$ must tend to $q=0$. On this subinterval $r_\pm\in F_{12}$, $v_\pm\in O_3$ are genuine, $b\notin F_6$, and $q\in F_{345}$.
2. The limiting joint pin is opposite in one fixed order, say 4 at $b$ and 5 at $q$ (see §5 for the other order). On the subinterval $r_\pm$ have neighborhoods using only $1,3$, and $v_\pm$ only $2,3$. Near a compact interior subarc **all** inner-side points have only $4,5$ supports and all outer-side points have only $5,6$. There are arbitrarily small connected components of $F_5$, not containing $q$, shrinking to $q$, each with at least two distinct points of $Z_5$. In particular $q$ is a nonisolated point of $Z_5$.

In statement 2 the shrinking-component conclusion is made for 4 outside and 5 inside in the representative with final minimum for 4. **In the reverse order a shrinking-component conclusion still holds**, in at least one of $F_4,F_5,F_6$ as detailed in §5. Thus in either opposite order $q$ is a limit of distinct robust cycle sites in one fixed hue. No claim about existence of triple arcs is made.

## 1. Basic geometry and the finite branch split

There are no exact unit contacts from $O_i$ to $F_i$. If a continuous arc in $F_i$ strictly straddles distance one from a point $w$, a whole neighborhood of $w$ misses $F_i$, by the same strict comparison and approximation by true points. A transverse unit incidence gives precisely such a straddle at an interior arc point. In particular at $u$ the only possible $F_h$ unit witnesses for any $h=4,5,6$ are $q,b$. Otherwise the displacement would not be normal to the triple arc.

A true unit $6,4$ base has both roofs genuinely 2; a true $6,5$ base has both genuinely 1. Indeed the base has open margin under small translations, and the legal roof list is a singleton. In limits with one endpoint still genuine the corresponding roof is in the singleton closed support, by approximation of the other endpoint. A $6,3$ base with one true endpoint and one closed endpoint gives both roofs in $F_1\cup F_2$ by the same argument.

Each $u$ admits a joint pin by simultaneous guard saturation. The four ordered patterns of two tips from $\{q,b\}$ are relatively closed conditions on $t$, by the closed joint-pin relation. The pattern $b,b$ cannot persist on any interval: its tips would trace a nontrivial arc in the totally disconnected coincident-tip set of the joint-pin lemma. The remaining three closed conditions therefore cover after passing to a smaller open interval, and on a further interval one fixed pattern holds everywhere. We also restrict, using the common-star theorem on $F_{i456}$ for $i=1,2,3$, so that a neighborhood of the triple arc has only $4,5,6$ supports.

Both $r_\pm$ and $v_\pm$ have neighborhoods missing $4,5,6$, since the connecting unit vector to $u$ is transverse to the triple arc. Moreover $v_\pm-r_\pm=u$ is transverse to **each** corresponding roof curve at that parameter. Thus any hue on one entire roof curve is absent from a neighborhood of the corresponding other curve at each interior point.

## 2. Coincident pins

For the pattern $q,q$, the singleton rules put $r_\pm$ in $F_{12}$. The preceding transverse tests now put $v_\pm$ genuinely in $O_3$. An outer tip in **any** joint pin at that parameter is impossible: it would force $v_\pm$ into $F_1$ or $F_2$. Also $b\in F_6$ is impossible since the base $b,v_\pm$, with true 3 at $v_\pm$, would put $u$ in $F_1\cup F_2$.

For the claimed additional support 3 at $q$, take genuine $x\in O_6$ tending to $u$ and choose $r\in S(0)\cap S(x)$ near $r_+$. Such an intersection follows by transversality and still belongs to the $F_{12}$ arc. Both equilateral apices over $x,r$ lie in $F_3$: to justify this even at a nongenuine apex, fix $r$ and vary $x$ over its short true arc, and also vary $r$ over the $F_{12}$ arc. At either reflected apex $z$, any true label must belong to
$$
                   N(16)\cap N(26)=\{3\}
$$
by separate approximation of $r$ by true 1 and true 2 while keeping the genuine $x,z$ margins. For the inner apex tending to zero, the two-angle image
$$
                  z=r+R^\sigma d,\qquad x=r+d,\quad |r|=|d|=1
$$
is open locally: the two tangent vectors are parallel only if $z=0$ or $z=2r$. The latter is far from zero and the former would force $|x|=1$, impossible for a true guard root on the chosen triple arc. For the outer apex the same transversality follows from its limiting length $\sqrt3$. The dense genuine union therefore makes these images truly 3. In particular $q\in F_3$; membership in $F_{45}$ was already supplied by the pin.

## 3. Opposite pins with 4 outside

Suppose throughout an interval the tips of the joint pin are $b\in F_4$ and $q\in F_5$. The roof laws give $r_\pm\in F_1,\ v_\pm\in F_2$; by the transverse tests the two roof neighborhoods use only $1,3$ and $2,3$ respectively. In particular neither an inner 4 nor an outer 5 can occur in any joint pin on this interval.

The inner side just under a compact subarc misses $F_6$. Otherwise there are true 6 points $x$ inside the unit circle tending to an interior arc point, chosen with both true leaf witnesses. Their true 4 witnesses $z$ must tend to $b$ by the pin classification. But $|z|\le |x|+1<2$; the circle $S(z)$ therefore meets the triple arc near $u$ (its two intersections with $S(0)$ tend to $u$). This contradicts $z\in O_4$. Similarly, the outer side misses $F_4$: for $x=\rho u$, $1<\rho$ sufficiently close to 1, the $F_4$ arc $2u(t)$ has a point at distance $2-\rho<1$ and a point at distance greater than one, uniformly on a compact interior subarc. Thus it straddles from $x$. This proves the two support lists.

In this order, the final minimum of the admission for 4 gives a further fact: arbitrarily close to each interior point of the triple arc, on the **inner** side there are genuine 4 points having genuine 5 neighbors tending to $q$. Indeed genuine 4 points approach from inside only. Choose such points with a genuine 5 or 6 neighbor, using the final minimum. Any limiting neighbor is $q$ or $b$ by normality. The latter is impossible since the root lies inside and the true neighbor in either hue would have a circle meeting the triple arc, as before. A genuine 6 neighbor near $q$ is impossible since its roofs would have to be 2 near $r_\pm$. This proves the further fact. On the **outer** side the parallel assertion holds with genuine 6 points and true 5 neighbors tending to $q$, by simultaneous guard saturation and uniqueness of the joint pin.

## 4. Shrinking critical components

Fix an interior parameter $u_0$. Near $q=0$ there are constants $c,\delta>0$ such that
$$
  |u_0\cdot z|\ge c|z|\qquad
       (z\in F_5,\quad 0<|z|\le\delta).
$$
Otherwise the directions of a countersequence tend, after a subsequence, to a perpendicular to $u_0$. At the two points of the triple arc a fixed small angle to either side of $u_0$, the squared distance differences from 1 are $|z|^2-2u(t)\cdot z$ with strictly opposite signs, impossible by nonstraddling. Shrink $\delta<c/4$. Call the two cones positive and negative according to the sign of $u_0\cdot z$.

Take true 5 points $a_j\to u_0$ and pass to a subsequence on one radial side. Put $\epsilon_j=|a_j|^2-1\ne0$. By §3 one can choose genuine 5 points $y_j\to0$ with a true companion $x_j\to u_0$ of hue 6 on the outer side or 4 on the inner side, matching the side of $a_j$, with $|y_j|=o(|\epsilon_j|)$ and $|x_j-y_j|=1$. Then
$$
                 |x_j|^2-1=2x_j\cdot y_j-|y_j|^2,
$$
so $y_j\ne0$ is in the cone of sign $\operatorname{sgn}\epsilon_j$ for large $j$.

Let $C_j$ be the connected component of $F_5$ containing $y_j$. It cannot contain 0 and satisfies
$$
                         C_j\subset B(0,3|\epsilon_j|/c)
$$
for large $j$. Here are details to avoid assuming path connectedness. On all of $C_j$, the expression
$$
       |a_j-z|^2-1=\epsilon_j-2a_j\cdot z+|z|^2
$$
is nonzero, since $a_j$ is genuine 5. This expression has sign $\operatorname{sgn}\epsilon_j$ at $y_j$, and the **opposite** sign at all points of $F_5$ in the matching cone on the sphere of radius $3|\epsilon_j|/c$. To exclude escape via zero note that **the connected component argument requires a second barrier**: choose another genuine $a'_j\to u_0$ on the same radial side so close that $0<||a'_j|^2-1|=o(|y_j|)$. Then $|a'_j-z|^2-1$ has opposite signs at 0 and $y_j$, so $0\notin C_j$. Now the part of $C_j$ strictly inside the displayed ball and in the matching cone is relatively open and closed in $C_j$: it can meet neither zero, nor the angular gap, nor the bounding sphere on its own side. It contains $y_j$ and is therefore all of $C_j$.

Every genuine 5 ball contains a site with genuine unit neighbors in all three core hues $1,2,3$. For 2 and 3 this follows from minimizing the joint leaf admission. For 1, a genuine 5 ball missing genuine 1 visibility also misses genuine 6 visibility by the $56$ roof rule. The two open unit shadows then miss the corresponding closures. Recoloring a small genuine 5 subball to 1 preserves the guard admission and all allowed triangles (no affected 6, all other rainbow triples legal), removing that subball from the joint leaf admission. This contradicts its minimum. These three open dense conditions intersect in every genuine 5 ball. Thus we can move $y_j$ slightly inside a ball in its genuine phase within the same $C_j$ to a site $w_j$ with all three witnesses; the companion $x_j$ is translated equally, staying genuine and close to $u_0$. Keep writing $x_j$ for that translated companion.

If $C_j$ had at most one point of $Z_5$, the contour argument of the two distinct cycle points lemma at $w_j$ would give a compact connected barrier in **$C_j\cap F_h$** for a single other hue $h$, enclosing $w_j$. The localization to $C_j$ follows directly in that proof: the contour loops belong to the mesh component about $w_j$, all Hausdorff subsequential limits of which lie in $C_j$; the added closing segments in the one-switch case have vanishing diameter at the unique switch in $C_j$. In particular the barrier lies in the shrinking ball above.

A barrier in hue $1,2,3$ is impossible by the two-ray argument, since $w_j$ has genuine witnesses in all three hues. A barrier in hue 4 or 6 is impossible as well: the unit circle $S(x_j)$ goes through $w_j$ and reaches outside the shrinking ball, so it must hit the barrier. But $S(x_j)$ misses both $F_4,F_6$ near $q$. It misses the companion's own hue by genuineness, and the other hue because an edge of type $46$ with one genuine endpoint would require closed 2 roofs near $r_\pm$, where only $1,3$ occur. This excludes all barriers. Each $C_j$ therefore has at least two distinct $Z_5$ sites. The components shrink to $q$ without containing it, yielding infinitely many distinct such sites, and $Z_5$ is closed.

## 5. The reverse order without exchanging the last minimum

For the opposite pattern with 5 outside and 4 inside, the geometric portion of §3 is unchanged after exchanging $4\leftrightarrow5,\ 1\leftrightarrow2$: the inner and outer support lists become $45$ and $46$, respectively, and the inner and outer roof lists become $23$ and $13$. The shrinking $F_4$ conclusion of §4 holds if genuine 4 points approach the arc from the **outer** side at some interior parameter. Indeed choose that parameter and side for the $a_j$ sequence after exchange. Only outer guard saturation is then needed to supply the matching companions. The simultaneous core-visibility fact for 4 is symmetric because it uses the joint leaf minimum, not the last minimum of 4 alone.

It remains to treat the case with no outer approach by 4 anywhere on the subinterval. In that case the outer side is genuinely 6 in a collar of each smaller compact subarc by compactness, and both 4 and 5 approach each interior arc point from the inside. Fix such a point $u_0$. Keep the **original** final minimum of 4. Take true 4 points $x_j\to u_0$ with true 5 or 6 neighbors. These neighbors must tend to $q$: their only other possible limit is $b$, ruled out by $|x_j|<1$ and the true neighbor's circle then hitting the triple arc. The cone estimate of §4 holds for **each** of $F_4,F_5,F_6$, using the same triple arc, with one common smaller $c,\delta$. The neighbors just obtained are in the negative cone because their companions $x_j$ approach from inside.

* If there are genuine 6 points tending to $q$ in the negative cone, take $a_j\to u_0$ genuine **5** on the inner side. Use true 6 points $y_j$ in the negative cone with $|y_j|=o(|\epsilon_j|)$, choosing them with all five genuine neighbor hues. The latter open dense property can be imposed while keeping $u_0\cdot y_j<0$ and the size bound; the cone inequality then applies automatically. Their $F_6$ components shrink to $q$ without containing it. In fact the same two signed tests as in §4 apply locally: for every genuine 5 test point $a$ sufficiently near $u_0$, the arc of $S(a)$ near $q$ misses $F_6$, since a $56$ base would require hue 1 near the inner roofs, which have only $2,3$. To make the localization explicit, in the $F_6$ component of $y_j$ take the subset in the negative cone with $0<|z|<3|\epsilon_j|/c$ and with both test expressions for $a_j,a'_j$ having their respective signs at $y_j$, where $a'_j$ is chosen as in §4. This subset is relatively open and closed: the first test excludes the outer sphere, the second excludes zero, the angular gap cannot be crossed, and neither test can vanish inside the small ball. Thus it is the whole component. Each of these shrinking components has at least two points of $Z_6$ by the two distinct cycle points lemma, using the genuine neighbors of every other hue.
* Otherwise $F_6$ is absent in a punctured negative cone sufficiently close to $q$, since an $F_6$ point with negative dot product admits genuine approximations with negative dot product. Hence the true neighbors of the 4 points $x_j$ above are eventually 5. Use $a_j\to u_0$ genuine 5 from inside again and choose a subsequence of the true 4-to-5 pairs with the 5 endpoint $y_j$ satisfying $|y_j|=o(|\epsilon_j|)$. The $F_5$ components shrink exactly as in §4 and lie wholly in the punctured negative cone. A one-hue enclosing barrier in that component cannot use 6 since $F_6$ is absent there, nor 4 because of the genuine companion at $x_j$. The three core hues are ruled out just as in §4, using a sufficiently small simultaneous translation in the genuine 4 and 5 margins to obtain all three core witnesses. Thus each shrinking component has at least two points of $Z_5$.

This proves the shrinking-component alternative in **both** orders in the one chosen sample. The two fixed orders need not produce shrinking components in the same hue. The argument does not exclude the tiny components or establish a triple arc in an unrestricted sample.

## 6. A further split in the coincident case

In §2, if true 6 and a true leaf $h\in\{4,5\}$ both accumulate at one interior point $u_0$ from the **same** radial side, there are shrinking $F_h$ components each containing two distinct $Z_h$ sites, again not containing $q$. To see this use $a_j$ genuine $h$ from that side, and use true 6 points approaching from that side with both genuine leaf witnesses. Their $h$-witnesses $y_j$ tend to $q$ by §2 and can be taken as small as needed relative to $|\epsilon_j|$. The geometric squeeze of §4 applies to $F_h$. Each $y_j$ can be moved slightly inside the genuine $h$ phase so as to have all three core witnesses, retaining its genuine 6 companion by the same translation. A localized one-hue barrier in this $F_h$ component can use neither 6 nor a core by the two-ray argument. The opposite leaf $k$ is also impossible: the circle of the true 6 companion would cross the enclosing barrier, putting an $F_h\cap F_k$ point in the actual guard shadow, expressly forbidden in the chosen 98047 representative. This uses that the barrier is **in the component** of $F_h$, not just somewhere outside it.

If no such shared-side accumulation occurs, then on a smaller subarc there is a full radial collar of genuine 6 on one side, with genuine 4 and 5 approaching from the other. Indeed choose any interior point and a radial side from which 6 approaches. Neither leaf can accumulate there from that side, giving a local genuine 6 collar by the closed cover. At each interior point of that subarc both leaves must then approach from the other side, precluding opposite-side guard accumulation too.

This exceptional collar has a specific consequence at $q$. Write $\alpha=+1$ for a genuine 6 exterior collar and $\alpha=-1$ for an interior one. For $t$ in any smaller compact parameter interval and all sufficiently small $s>0$, there are true 3 points on both rays
$$
                     \alpha s\,R_{\pi/6}u(t),\qquad
                     \alpha s\,R_{-\pi/6}u(t).
$$
Indeed for a collar point $x=\rho u(t)$ put $\theta=\arccos(\rho/2)$. Its two unit partners on the $F_{12}$ arcs are $R_{\pm\theta}u(t)$. The two corresponding **inner** reflected apices of §2 are exactly
$$
                    2\cos(\theta+\pi/6)\,R_{\mp\pi/6}u(t),
$$
by summing unit vectors at angles $\pm\theta$ and $\mp(\theta+\pi/3)$ relative to $u(t)$. The signed factor passes simply through zero at $\rho=1$ with sign $\operatorname{sgn}(\rho-1)$, proving the assertion.

In fact all three supports $F_4,F_5,F_6$ are absent from a short punctured sector at $q$, with $0<|z-q|<\delta$, spanning these two rays for an interior parameter $t_0$, including a small angular enlargement on each side. To prove this take two of the true 3 rays with directions slightly farther apart than those at $t_0$ but less than $\pi$ apart, using adjacent $t$'s. Together with $q\in F_3$ they form a connected subset $T\subset F_3$. Suppose $z_j\in F_4\cup F_5\cup F_6$ tend to 0 with limiting unit direction $d$ strictly between these two directions $e_1,e_2$. Each $z_j$ has a closed 3 witness $w_j\in F_3$, $|w_j-z_j|=1$, by guard or joint-leaf saturation. Pass to $w_j\to w$ with $|w|=1$. Distances from $w$ to $T$ do not straddle one, so $w\cdot e_1,w\cdot e_2$ have a common weak sign, at least one strict. As $d$ is a strictly positive linear combination of these directions, $w\cdot d$ has the same strict sign. Then
$$
                 |w_j|^2-1=2w_j\cdot z_j-|z_j|^2
$$
has that sign for large $j$, whereas the comparison with some sufficiently short fixed point on a ray with strict projection has the opposite sign. This contradicts nonstraddling on $T$. Compactness of any strictly smaller direction interval gives the claimed enlarged short punctured sector.

Thus every circular triple arc forces, locally, either a center with shrinking critical components in some fixed hue, or a one-sided 6 collar with a core-only punctured sector ($0<|z-q|<\delta$) of aperture strictly greater than $60^\circ$ at the center. The latter statement does not identify every point of this sector as hue 3.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
