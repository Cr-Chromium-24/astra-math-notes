# A double arc ends at two literal cycle sites in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use [the double-arc isolation theorem](double-arc-center-isolation.md) for a purified dense-open $81919$ sample. Suppose $a\in\{1,2,3\}$, $j\ne a$, $p\in F_a\cap F_j$, and an open unit arc $A$ centered at $p$ has exact support $aj$. Assume the component of at least one of $F_a,F_j$ through $p$ is nontrivial, as it is at the [selected 81919 terminals](81919-double-arc-terminals.md). Let $K_a,K_j$ be the respective global components of $F_a,F_j$ containing $A$, and $L$ the global component of $F_a\cap F_j$ containing it.

**Theorem.** The component $L$ is a nondegenerate closed arc of $S(p,1)$ of angular length at most $60^\circ$. Each of its two endpoints is a site of a simple robust cycle using the **literal edge $aj$**. Thus the isolated contact $p$ of these two hues forces a pair of new cycle sites joined by an exact circular $aj$ seam at radius one. This requires neither a second genuine collar nor any minimum on the admissions.

## 1. The entire common component is circular

Translate $p$ to zero, write $u(t)=(\cos t,\sin t)$, and take the sign $\sigma$ of the isolation theorem. For $u\in A$ fixed and true $a$-points $z$ tending to zero, $|u-z|^2-1$ has strict sign $\sigma$ by the opposite center cones. The entire connected $K_a$ has that same strict distance sign from $z$, since $S(z,1)$ misses $F_a$. Taking limits gives
$$
 \sigma(|v|-1)\ge0\quad(v\in K_a),\qquad
 \sigma(|w|-1)\le0\quad(w\in K_j),
$$
the second inequality by the analogous true $j$ approach. Thus $K_a\cap K_j$ lies on $S(0,1)$. In particular $L$, a compact connected subset of that circle, is a closed arc. Its angular length is at most $60^\circ$ since all connected components of a single hue have diameter at most one.

Every open subarc of $L$ contains an open piece of exact support $aj$. Indeed no $F_a\cap F_j\cap F_k$ with a third hue $k$ contains a nondegenerate continuum by the [common-star test](common-star-no-genuine-support-continuum.md): the sole possible triple $456$ omits the core hue $a$. Thus the finitely many extra closed hue sets meet $L$ in closed sets with empty relative interior. On any exact open subarc the signs from the isolation theorem necessarily agree with the displayed inequalities: the signs at any two such test points agree for sufficiently near genuine $a$ roots by connectedness of $K_a$.

## 2. A transverse segment before one endpoint

Take either endpoint $q$ of $L$. The edge $aj$ is robust there by the arc itself. Suppose it lies on no simple cycle in $G_q$; then **every closed walk of $G_q$ has zero net $j\to a$ flux**. Take a small ball about $q$ in which all local supports and robust edges belong to $G_q$, possible by closedness and finiteness. Work in a small polar chart $(t,s)\mapsto (1+s)u(t)$ in this ball where $L$ ends at $q$.

For the remainder, if only the $j$ component through the center is nontrivial, exchange the names $a,j$. This is legitimate **after** the isolation theorem has supplied the two opposite center cones using the core hue: the last paragraph of its §3 then gives the pure half-collar by using whichever center component is nontrivial, and we do not need large-component finiteness for the exchanged labels. Reverse $\sigma$ as well when exchanging.

Choose an interior parameter $t_0$ close to the endpoint on an exact open piece, and set $u=u(t_0)$. Take a closed transverse radial segment $\gamma$ there, with $u$ in its interior, entirely in a neighborhood supported only by $a,j$. On the half with $\sigma s<0$, all sites are genuinely $j$ by part 3 of the isolation theorem, after shortening. Choose its other endpoint on the side $\sigma s>0$ to be genuinely $a$. Such endpoints exist arbitrarily close to $u$: for sufficiently small $y\in O_j$ near zero the ray meets $S(y,1)$ at radius
$$
                  1+s=u\cdot y+\sqrt{1-|y|^2+(u\cdot y)^2}.
$$
This gives $\sigma s>0$ by the uniform cone inequality, and only hue $a$ is possible there. Orient $\gamma$ from its genuine $j$ endpoint to its genuine $a$ endpoint. The first endpoint belongs to $K_j$, by the closed radial segment from there to $u$.

Use $\gamma$ as one side of a closed polar rectangle extending in angle a little **past** $q$. Its three remaining sides $\beta$ miss $L$: two are at radii different from one and the third is beyond the end. By choosing $t_0$ and the segment close enough, the whole rectangle is in the ball. The key uniqueness is
$$
                    \gamma\cap K_j\cap F_a=\{u\}.
$$
Indeed on the strict $j$ side there is no $F_a$, and the displayed sign bound for $K_j$ excludes the strict other side. No restrictions on additional disconnected $j$-islands on that other side are needed.

## 3. A nonzero group must reach the far boundary

Triangulate this rectangle with mesh tending to zero, choosing actual graph paths on the mesh edges by [the robust chart construction](every-hue-robust-cycle.md), with corner sites at the ends of $\gamma$ fixed genuinely. Concretely each closed triangle lies in a shrinking ball chart, with only the chart center's supports possible and with each nonrobust pair there meeting in a totally disconnected compact set in the closed chart. Choose near-vertex hue witnesses and join those of each edge in the intersection of the incident charts, avoiding the finitely many nonrobust pair sets, by the planar detour argument. Use a simple graph path in the resulting overlap graph, reversed on the reverse traversal. Thus its steps belong to each incident chart graph, hence to $G_q$. Along $\gamma$ all these paths use only $a,j$: one can restrict the thin edge neighborhoods to the open two-hue chart there. Each edge on $\gamma$ consequently has at most one transition, called a crossing.

Retain triangles with an $aj$ step anywhere on their boundary walk and group by connected components of their closed union, allowing vertex contacts. The oriented net $j\to a$ flux over the boundary of each such group is zero: each retained triangle has zero net flux by our assumption on $G_q$, and internal steps cancel, since any other triangle sharing such a step is retained in that same group. Choose the common orientation so $\gamma$ is traversed as prescribed.

Along $\gamma$ the crossings have signs $+,-,+,\ldots,-,+$. Link the group of the first crossing to the initial endpoint by the initial $j$ run, and link the groups of crossings 2 and 3, of 4 and 5, and so on, by their intervening $j$ runs. More precisely include the full closed crossing edges in their retained triangles, and join their respective $j$ vertices by the intervening segment of $\gamma$, which may have zero length. Take all groups reachable by these links from the initial endpoint. Their **combined flux on $\gamma$ is one**, since only the first crossing is unpaired. Consequently there is a retained group in this collection having a crossing on $\gamma$ and an $aj$ step on $\beta$: some group must contribute nonzero flux on $\gamma$, and every group has total zero.

Pass to a subsequence of meshes. The whole reachable union including the linking segments has a compact connected Hausdorff limit contained in $F_j$ and containing the initial endpoint. Indeed every retained triangle is uniformly close to its chart center in $F_a\cap F_j$, and every linking segment is uniformly close to $F_j$ by the vertex witnesses and shrinking mesh. Thus that limit lies in $K_j$. The selected single retained group has a compact connected subsequential limit $M\subset F_a\cap F_j$ contained in the preceding limit, meeting both $\gamma$ and $\beta$. By the uniqueness on $\gamma$ it contains $u$. Thus $M\subset L$ by definition of this component, contradicting $\beta\cap L=\varnothing$.

This proves the required simple cycle using $aj$ at either endpoint.
