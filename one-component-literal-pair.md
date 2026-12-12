# Paired literal cycle sites from one active pair arc, without a local finiteness assumption

Assume finitely many disjoint genuine opens $O_h=\operatorname{int}F_h$ of dense union, with $F_h=\overline{O_h}$, each avoiding unit distance on its genuine points. Use the [connected robust graph](robust-contact-cycles-closed-cover.md) and write $Z_{ab}$ for the closed locus where a simple robust cycle uses the edge $ab$. The [literal endpoint theorem](98047-double-arc-literal-endpoints.md)) gives the relevant polar contour argument; we state explicitly what changes when no cycle locus is assumed locally finite and triple arcs need not be excluded.

**Theorem.** Suppose $p\in F_a\cap F_b$, with a nontrivial component $C_a$ of $F_a$ at $p$, and $A$ a nonempty open arc on the unit circle about $p$ with exact support $ab$ throughout. Then:

* The component $L$ of $F_a\cap F_b$ containing $A$ is a closed arc on this same circle, of positive angular length at most $60^\circ$.
* On each of the two sides of $A$ within $L$ there is a point of $Z_{ab}$, possibly a boundary point of $A$. In particular $L$ contains **two distinct** sites of such cycles. If the exact $ab$ pieces are dense in $L$, its two actual endpoints are in $Z_{ab}$.
* For any interior radius $u$ of $A$, the projections onto $u$ of all limiting secants of $C_a$ at $p$ have a common strict sign, opposite that of every limiting secant of $F_b$ there. If the component $C_b$ there is also nontrivial, the same statement holds with **all** $F_a$ secants. The one-component version alone does not assert this last extension.

## 1. Confinement from the one component

Set $p=0$. Distances from any closed hue point to any connected subset of its own hue cannot strictly straddle one, by genuine approximation. No limiting secant of either closed hue at 0 can be perpendicular to an interior radius of $A$: the projection onto the unit radii would change strict sign, and a sufficiently close nonzero point along the approach would strictly straddle against $A$. These signs are uniform away from zero on compact interior subarcs, by compactness of the limiting direction sets.

Pick a limiting direction $d$ from $C_a$ at zero, available by connectedness. Let $\sigma$ be the sign of $u\cdot d$ for $u\in A$, constant on the connected arc. Take a fixed small nonzero $z\in C_a$ along the approach so that $|u-z|-1$ has sign $-\sigma$. For every sufficiently small $y\in O_b$, $u+y$ lies in a neighborhood allowing only $a,b$, and is unit from the genuine $b$ point $y$. Thus $u+y\in O_a$, and $|u+y-z|-1$ still has sign $-\sigma$. **Nonstraddling on $C_a$** against $u+y$ therefore gives
$$
                          \sigma(|u+y|-1)\le0 .
$$
All $F_b$ secants can be obtained from genuine ones, by approximation with error little-oh of distance to zero. Thus their projections have weak sign $-\sigma$, which is strict by the first paragraph. This also makes $\sigma$ independent of the original choice of $C_a$ secant. If $C_b$ is nontrivial repeat with labels exchanged.

Let $K_a,K_b$ be the respective full closed components **containing $A$**. Choose genuine $a$ points approaching zero with direction $d$. The distances from one of these points to $u\in A$ have excess sign $-\sigma$; that same strict sign holds throughout $K_a$ for that point by connectedness and genuine-to-closed unit exclusion. Similarly use the $b$ approach for $K_b$. Passing to the limit gives
$$
       \sigma(|v|-1)\le0\quad(v\in K_a),\qquad
       \sigma(|v|-1)\ge0\quad(v\in K_b).
$$
Consequently $L\subset K_a\cap K_b\subset S(0,1)$. It is a compact nondegenerate connected subset of a circle and has diameter at most one as a one-hue continuum. This proves the first assertion.

## 2. A transverse cut and the entire tail

At any chosen $u\in A$, the radial segment from $u$ for small positive distances on the side of sign $\sigma$ is genuine $b$. Indeed those points are strictly opposite in distance excess to zero and the fixed $z$ of §1, so $a$ is impossible by nonstraddling. On the other side there are genuine $a$ points along the ray arbitrarily close to $u$: for $y\in O_b$ tending to zero the ray meets $S(y,1)$ at radius
$$
                  u\cdot y+\sqrt{1-|y|^2+(u\cdot y)^2}.
$$
The excess has sign $-\sigma$ by the uniform strict cone bound, and only $a$ is possible. Thus one can take arbitrarily short transverse segments $\gamma$ about $u$, with the first endpoint genuine $b$ and in $K_b$, the other genuine $a$, allowing only these labels throughout. Moreover
$$
                       \gamma\cap K_b\cap F_a=\{u\}
$$
by the pure side and the radial bound on $K_b$.

Consider the whole closed subarc from $u$ to one endpoint of $L$. If it missed $Z_{ab}$, it would have a neighborhood missing this closed set. In that neighborhood take a **single thin polar rectangle** starting at such a $\gamma$, extending in angle a little beyond the endpoint. Its three other sides $\beta$ miss $L$. Unlike a short rectangle at an endpoint, the allowed graphs need not be subgraphs of one fixed graph. Every sufficiently small chart centered there does, however, have zero net $ab$ coefficient on each closed walk, by absence of $Z_{ab}$.

This is precisely enough for [the zero-flux group argument, §3](98047-double-arc-literal-endpoints.md)). To recall it, use fine triangulations with shrinking robust charts and a common edge word for each edge, reversed on reversal. Restrict to simple two-label transitions on $\gamma$. Group triangles using a literal $ab$ step by connected components of their closed union. All internal steps cancel, so each group has zero net boundary $ab$ flux. The crossings along $\gamma$ alternate $+,-,\ldots,+$. Link the first crossing to the initial endpoint by its $b$ run and crossings 2 and 3, 4 and 5, and so on by their $b$ runs. The groups reachable from the initial endpoint then have combined flux one on $\gamma$, so at least one has both a crossing there and a crossing on $\beta$. The reachable union with its links converges subsequentially to a continuum in $K_b$ by the initial endpoint and the shrinking charts. The selected group itself limits to a continuum in $F_a\cap F_b$ meeting $\gamma,\beta$ and lying in that same $K_b$. It contains $u$ by the cut identity, hence lies in $L$, impossible.

This gives a cycle site in each tail, distinct since $A$ has only two supported labels. If exact pieces are dense in $L$, the same argument applies at each exact interior point: use §1 on that piece with the same nontrivial center component. Approaching each endpoint and using closedness gives $Z_{ab}$ at the endpoint itself. The conclusion in the absence of density needs no restriction at all on intermediate triple or higher supports.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
