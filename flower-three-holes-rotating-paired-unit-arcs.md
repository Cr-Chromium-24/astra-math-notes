# A limiting witness contains two arcs paired by unit distance

This is a consequence of the [three-hole larger-disk construction](flower-three-prescribed-holes.md). It concerns **Hausdorff limits** of witnesses, not a single finite graph. It also sharpens the single-arc conclusion obtained from [five prescribed holes](flower-rotating-witness-limit-arc.md).

Let $R_0$ be the Gibbs–Parts disk radius, $r=1/(2\cos18^\circ)$, $C$ the centred circle of radius $r$, and $A$ rotation through $72^\circ$. Suppose $W_n\subseteq D_{R_0+\Delta_n}$ are compact sets whose ordinary unit-distance graphs are not six-colourable, where $\Delta_n\downarrow0$, and suppose $W_n$ converges to $W$ in Hausdorff distance. The $W_n$ may be finite.

**Claim.** Every five-point orbit $\{x,Ax,\dots,A^4x\}$ on $C$ contains a pair of points of $W$ separated by *exactly* one unit. In fact there is a closed arc $J\subset C$ of positive length such that both $J$ and $A^2J$ lie in $W$. Each $y\in J$ is joined to its mate $A^2y$ by a unit edge in $W$. The arcs can be chosen disjoint.

Put $H=W\cap C$ and $B=H\cap A^{-2}H$, so $B$ is the set of possible starting points of these oriented unit pairs. In normalized arc measure,
$$
\sigma(H)\ge\frac25,\qquad \sigma(B)\ge\frac15 .
$$
These are bounds for entire sets, **not** a lower bound on the length of any one arc.

**Proof.** The three-hole construction removes open balls with arbitrarily small common radius $\varepsilon$ at three *consecutive* vertices of a regular pentagon on $C$, while colouring the rest of $D_{R_0+\delta(\varepsilon)}$ with six colours for some $\delta(\varepsilon)>0$. The same $\delta(\varepsilon)$ works after every rotation. Fix any orbit and any consecutive triple. If all three lie outside $W$, their minimum distance from this closed set is positive. Fix $\varepsilon$ smaller than one third of that distance. For all sufficiently large $n$, both $\Delta_n\le\delta(\varepsilon)$ and $d_{\rm H}(W_n,W)<\varepsilon$ hold. Then $W_n$ avoids the three balls and inherits that rotation's six-colouring, a contradiction. Thus **every consecutive triple on every orbit hits $H$**.

A cyclic five-point set hitting every consecutive triple has at least two occupied vertices. If it has exactly two, they cannot be adjacent, since their complement would be a missed triple. With at least three occupied vertices some pair is also nonadjacent, since the ordinary five-cycle has no triangle. In either case, for some $u=A^jx$, both $u$ and $A^2u$ lie in $H$. Their distance is $2r\sin72^\circ=1$.

Every orbit therefore meets $H$ at least twice and $B$ at least once. Integrating the two orbit counts over $x\in C$ gives the bounds on $\sigma$. The five rotations of the closed set $B$ cover $C$; a finite union of closed sets of empty interior cannot do this. Thus $B$ contains a nonempty relatively open arc. Take a smaller nondegenerate closed arc $J$ inside it, short enough to be disjoint from $A^2J$.

For comparison, at a fixed small aperture in the **finite** configurations this argument need only produce witnesses within $\varepsilon$ of the two ideal endpoints, their separation within $2\varepsilon$ of one. It does not certify that those particular two finite points are joined by a unit edge, and it gives no uniform rate for $\delta(\varepsilon)$.
