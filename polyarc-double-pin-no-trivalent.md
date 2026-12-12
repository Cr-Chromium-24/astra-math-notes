# Double pinning rules out trivalent bounded polyarc maps, even with unit seams

*Research note, 12 December 2026. Developed with Astra and independently checked within the project; not peer reviewed.*

This is an addendum to [the upper-radius tangent-cap reduction](bounded-polyarc-pinned-unit-center.md). Use the same tagged arrangement and its §§1–5, with the same finite radius bound and no restriction on valences. The underlying polygonal theorem is [Sokolov–Voronov, Theorem 2](https://arxiv.org/html/2502.01958v1); their Theorem 1 assumes the forbidden-arc condition, which we do **not** assume here.

**Theorem.** Let a locally finite subdivision of the plane by straight segments and circular arcs of uniformly bounded radii have monochromatic connected open regions, with no same-hue unit pair in their union. If there are at most six hues, some nondegenerate unit interface arc has the following property in the **original** subdivision:

* Its inner region has hue $B$, its outer region has a different hue $A$.
* At its center $c$ there is an incident open region of hue $B$ near the inner region (all cross distances of closures $\le1$), and an incident open region of hue $A$ far from the outer region (all cross distances of closures $\ge1$).
* There are at least **four** boundary germs at $c$. In particular a trivalent map of this kind requires at least seven hues, even when unit arcs are allowed.

An incident region means that $c$ is in its closure. The $B$ region there can be the original inner region itself. The result concerns maps with the stated straight/circular primitives and uniform bound on circle radii, not all maps with arbitrary Jordan edges.

## 1. Delete also the unpinned unit arcs

Use one tag per original connected open region. Its closure has diameter at most 1, and every same-hue pair of closures is near or far, by continuity on connected open products. Work with the initial subdivision, keeping separate labels even for different components assigned the same hue. As in the upper-radius proof, keep all original unit-arc centers marked. That proof removes all radii above 1 in finitely many steps and preserves the original side tags on surviving circular arcs. It adds no previously absent marked center to any tag.

In this modified subdivision call a unit arc *eligible* if **no** current near partner of its inner tag contains its center. Count the inner tag itself among its near partners. Replace all eligible unit arcs by tangent chains in one additional step. We justify this extension of the upper-radius proof:

1. The current upper radius bound is 1, strictly less than $R+1=2$ for an eligible arc. Thus the finite outward knots and the one-sided support proof apply unchanged, as does the entire far-pair calculation.
2. The only use of $R>1$ in the near-pair safety proof was the sign at tangency. At $R=1$, with $x$ on an eligible unit arc, $n=y-x$, $|n|=1$, and $\nu_x=x-c$, a tangent perpendicular to $n$ has two possibilities. For $n=\nu_x$ all nearby distinct arc points $p$ have $|p-y|^2=1+2|p-x|^2>1$, impossible in a near pair. For $n=-\nu_x$ we have $y=c$, excluded by eligibility. Thus the same strict transverse endpoint argument settles every near pair, including a single tag's diameter.
3. The ordering argument in §4 of the upper-radius proof still applies. An unreplaced upward germ tangent to a replaced upward germ must bend more sharply: two equal radii with the same departing tangent and same side would be the same circular germ, already combined. Downward germs are reflected. Keep all previously required protections of marked centers.

The resulting cover still satisfies the one-sided bounds, and every surviving unit arc was ineligible at the start of this extra step. The [bending far-contact theorem, §5](convex-covers-bending-far-contact.md) supplies a unit subarc on the boundary of some tag, centered at $c$ in a same-hue far partner. That boundary tag must be the **outer** one: every point of its closure has to be at least 1 from $c$. Restrict the subarc to a relative-interior interval between trace vertices; the opposite inner tag is fixed there. The arc's ineligibility supplies a near partner of this inner tag containing $c$ just before the extra step. Both center memberships already held in the original tags, since marked centers were never newly added. The side tags and classifications are the original ones. This proves both distance assertions.

The two side hues must differ even if the initial subdivision allowed artificial interfaces. If the hue were the same, compare the original far-center region with the inner side region. The latter has points of distance less than 1 from $c$, so their distance relation is near. But the former region has interior points arbitrarily close to $c$ at distance strictly greater than 1 from any fixed point of the subarc, since it is far from the outer side and is open. The same subarc lies in the inner closure. This contradicts the near relation.

## 2. Two disjoint angular gaps at the center

Put $c=0$ and write a subarc as $\{v(\theta):|\theta|\le a\}$ with $v(\theta)=(\cos\theta,\sin\theta)$ and $0<a<\pi/2$. Both original side closures contain this subarc. Every open region of either side hue has distances to its own side closure all $\le1$ or all $\ge1$. Hence no point having distances to two subarc points strictly on opposite sides of 1 can belong to an open region of either hue.

On a circle of radius $0<t<2\sin a$ about zero, the two points $t(0,\pm1)$ have just such mixed distances, since their squared distances to $v(\pm a)$ are $1+t^2\pm2t\sin a$ in some order. Small angular neighborhoods of these points therefore contain no open points of either side hue. For every sufficiently small $t$ each such neighborhood contains open points of other hues: locally only finitely many straight or circular edges occur, and choosing $t$ below the radii of any local concentric circular edges leaves just finitely many trace intersections on the small circle.

Each of the two specified center regions has open points on every sufficiently small circle, by connectedness and the fact that zero is in its closure. For a point $t w$ of the near center region, $|w|=1$, we have $w\cdot v(0)\ge t/2>0$. For a point of the far center region all $w\cdot v(\theta)\le t/2$. In the closed right semicircle of directions, however, $\max_{|\theta|\le a}w\cdot v(\theta)\ge\sin a>t/2$. Thus the near point is strictly in the right semicircle and the far point strictly in the left.

Going around this small circle one therefore encounters a near point of hue $B$, an open gap point of neither $A$ nor $B$, a far point of hue $A$, and a second open gap point of neither hue, in cyclic order. There are at least four intervening boundary transitions. For a sufficiently small circle each incident straight or circular germ from the center intersects it just once; all unrelated edges are absent by local finiteness. Hence the center has degree at least four. This argument permits additional incident regions of any hue; it does not assume the two specified regions are the only occurrences of their hues at the center.

This is a partial answer in a bounded polyarc class to [§9 Question 2](https://arxiv.org/html/2502.01958v1). It leaves maps with higher-valence doubly pinned centers, unbounded arc radii and general noncircular Jordan edges unresolved.
