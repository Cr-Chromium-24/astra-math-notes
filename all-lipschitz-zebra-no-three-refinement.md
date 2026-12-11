# No proper three-color refinement of any exact zebra bands

AI-assisted research note, independently checked; not peer reviewed.

Let $h=\sqrt3/2$, $\lambda(r)=\sqrt{1-r^2}$, and

$
 G(s)=\lambda(1/2-s)-h\qquad(0\le s\le1).
$

Suppose $f$ is a continuous 1-periodic function satisfying the intrinsic lens modulus

$
                    |f(x)-f(x-s)|\le G(s)
             \quad (x\in\mathbb R,\ 0\le s\le1).                   \tag{1}
$

Name the open bands between the ordered graphs $y=f(x-j/2)+jh$ alternately in two macro colors. **Neither union of alternating open bands has an ordinary proper three-coloring at unit distance.** In particular this uses no smoothness or differentiability hypothesis on the periodic profile, only the exact lens; it covers nondifferentiable, extremal-amplitude, and extremal-slope profiles. No pointwise boundary assignment, regularity of fine color classes, or fine period is required.

Condition (1) is the elementary modulus of the adjacent-circle lens in the [C¹ macro classification](c1-macro-zebra-classification.md). Indeed membership in the adjacent disk for $|r|\le1/2$, using lower and upper adjacent graphs together, gives the two inequalities of (1); conversely it gives that disk inclusion. We only need (1) in the proof. It implies $\operatorname{Lip}(f)\le L=1/\sqrt3$, $\operatorname{osc}(f)=\delta\le1-h$, and gap $h-\delta>0$. For $1/2<|r|<1$ the adjacent vertical separation is *strictly* greater than $\lambda(r)$: put $u=|r|-1/2$, use (1) and period 1 to bound it below by

$
 h-G(u)=2h-\lambda(1/2-u)>\lambda(1/2+u),
$

where the strict inequality is concavity of $\lambda$. The same argument applies to either adjacent graph. This is a refinement obstruction for all these exact shapes, not a claim that every two-macro triangle-avoiding covering is a zebra.

## 1. Strict cross-poses are connected modulo the horizontal period

Write $U_j=\{(x,y): f(x)+2jh<y<f(x-1/2)+(2j+1)h\}$ for the even bands. A downward cross-edge from $U_1$ to $U_0$, with source abscissa $x$, horizontal displacement $r=1/2-s$, $0<s<1$, and vertical displacement $-\lambda(r)$, is admissible for exactly the source heights

$
                 f(x)+2h<y<f(x-s)+h+\lambda(r).
$

The upper source and lower target restrictions are redundant here, since each has slack at least $2h-1-\delta>0$. Thus the open base of strict cross-poses on the cylinder is

$
                  P(x,s)=G(s)+f(x-s)-f(x)>0,\qquad 0<s<1.       \tag{2}
$

We prove its path connectedness by a detour that does not require normal lines of boundary curves.

Cut the horizontal cylinder at a global minimum $m$ of $f$. Fix any compact vertical slab $s\in[\epsilon,1-\epsilon]$, $0<\epsilon<1/2$, with $x\in[m,m+1]$, and let $Z$ be the zero set of $P$ there. It is compact and avoids both vertical sides because $G(s)>0$ on the slab. If $(x_1,s_1),(x_2,s_2)\in Z$ and $0<d=x_2-x_1<\epsilon$, the crossed instances of (1) give

$
           G(s_1)+G(s_2)\le G(s_1+d)+G(s_2-d).
$

Both arguments on the right are in $[0,1]$. Since $G$ is strictly concave, the inequality requires $s_2-s_1\ge d$: under the fixed sum, a strictly more spread pair has strictly smaller sum of $G$'s. Consequently at each level $s$ distinct zeros are $\epsilon$-separated in abscissa; and locally near any zero, all zero points are the graph of a nondecreasing 1-Lipschitz function of $s$ on a possibly disconnected subset of levels.

For precision, take a particular zero $p=(x_0,s_0)$. Over any interval containing $s_0$, a continuous graph through $p$ in $Z$, when it exists, is nondecreasing and 1-Lipschitz by the preceding local inequality and concatenation along the interval. Two such graphs coincide on their overlap: the level set of coincidence is closed and locally open in the overlap because zeroes with the same level and abscissa difference $<\epsilon$ must coincide. The union of all these graphs and its closure thus define a unique maximal graph $x=X(s)$ on a closed interval $[a,b]$ of levels. It may be a point. If, for example, $b<1-\epsilon$, arbitrarily close levels $s_*>b$ have **no** zero in $|x-X(b)|<\epsilon/4$; otherwise all levels in $(b,b+\tau)$ have one such zero for some $\tau>0$, and their unique graph would be 1-Lipschitz, join continuously to $X(b)$, and extend the maximal graph. To verify continuity at $b$, compare each such zero with $(X(b),b)$; the local inequality bounds its abscissa difference by $s-b$. Below an interior $a$ the same argument works.

Any zero on a fixed test level $s_0$ whose maximal graph has an interior endpoint can be crossed by a positive-set detour. Choose $0<\eta<\epsilon/4$, small enough that both offset paths $X(s)\pm\eta$ are within the vertical sides of the cut slab. Follow them from $s_0$ to the interior endpoint; neither meets $Z$, by separation at each equal level. At $b<1-\epsilon$, continue them vertically a distance $<\eta/2$ to a clean level $s_*$ just described. These vertical pieces avoid $Z$, by comparison with the endpoint zero: an abscissa difference $\eta$ at a level difference $<\eta/2$ is impossible. Join them horizontally at $s_*$ and reverse the other path to $s_0$. If instead $a>\epsilon$, use the lower endpoint. All detours are in the strict open cylinder (if an offset path touches a slab boundary it still lies in $0<s<1$).

At most one maximal graph can span both horizontal edges of the slab. Indeed it must cross $s=1/2$, whose zero set in the cylinder has at most one point: equality at that level requires $\delta=1-h$, and every maximum/minimum pair is antipodal because $G(s)<1-h$ unless $s=1/2$. Thus the maximum and minimum phases are individually unique whenever this equality occurs. Two spanning graphs meeting that middle point coincide. On any strict point's test level, choose the direction toward a vertical side that doesn't cross this sole spanning graph (if there is one). The finitely many other zeros on the horizontal route can each be bypassed by the preceding detours, with their start and end intervals made disjoint on the test level. This connects each strict point to the identified vertical sides. Given arbitrary strict points in the open cylinder, choose the slab with both levels interior. The connected vertical side is all strict, so (2) is path connected. By using continuous midpoint heights it follows that the ordered cross-pose space with $|r|<1/2$ is path connected modulo simultaneous horizontal integer translation.

## 2. Two opposed arches with good-phase loss tending to zero

For small $s>0$ write $t_\pm=1\pm s$. Use endpoints $p_0(x)=(x,f(x)+2h)$, $p_0(x+t_\pm)$ on the bottom graph of $U_1$. Write $b=f(x+t_\pm)-f(x)$, $d^2=t_\pm^2+b^2$, $H_d=\sqrt{1-d^2/4}$. Their two common unit apices have horizontal projections $t_\pm/2\pm H_db/d$ for the two steps from the endpoints (the apices exchange these projections). The formulas are continuous in $x$; for small $s$, the apices converge uniformly to the adjacent boundary spokes $p_0(x)+(1/2,\pm h)$. Always $|b|\le Ls$.

* For $t_+>1$, $H_d/d<h$, so both projections are strictly $>1/2$. The upper apex is strictly **below** the top graph of $U_1$ by the strict exterior lens inequality just proved: the corresponding graph point is above the endpoint and lies at greater than unit distance. The apex is strictly above the bottom graph by uniform proximity and the positive band gap. At this fixed $s$ the margins are uniform by periodicity. The argument works identically one band down after vertical translation.
* For $t_-<1$, $|b|\le G(s)$. If this is strict, both projections are strictly between $1/2-2s$ and $1/2$ for small $s$. For the upper bound, when $b=G(s)$, the lower apex $p_0(x)+(1/2,-h)$ is precisely unit from the other endpoint, so the maximum projection is $1/2$; $H_d|b|/d$ is strictly increasing in small $|b|$ by differentiation of $b^2/(t_-^2+b^2)-b^2/4$. For negative $b$ interchange the columns in the projection calculation. The lower bound follows from $H_d/d<1$ for $s$ sufficiently small, $|b|\le Ls$, and $1/2+L<2$.

In the second case the lower apex lies at or below the top graph of $U_0$ by the interior lens and above the bottom graph by uniform convergence. Crucially, smoothness is not needed to make the possible upper equality scarce. If the apex lies on the top graph and its horizontal displacement from the first endpoint is $r\in(1/2-2s,1/2)$, the corresponding zero in (2) has lag $\sigma=1/2-r$. At any differentiability point $x$ of $f$, vary the **source** abscissa while keeping the target's profile argument $z=x-\sigma$ fixed. Inequality $f(u)-f(z)\le G(u-z)$ has equality at $u=x$, forcing

$
 f'(x)=G'(\sigma)=r/\sqrt{1-r^2}
     \ \in\ \big((1/2-2s)/\sqrt{1-(1/2-2s)^2},\,L\big).        \tag{3}
$

The set of phases satisfying (3) has measure tending to zero as $s\downarrow0$: the intervals shrink to the **excluded** endpoint $L$. Nondifferentiability points of the Lipschitz $f$ are null. This does not falsely rule out double-apex equalities at a cusp.

There are also arbitrarily small $s>0$ for which $|f(x-s)-f(x)|=G(s)$ occurs on a null set of $x$. For each fixed $s$, varying $s$ at any equality where $f'(x-s)$ exists forces $f'(x-s)=G'(s)$ or $-G'(s)$. The derivative on a period has only countably many levels of positive measure, and $G'$ is strictly monotone. Outside countably many $s$ these exceptional $x$ are null. Choose such $s\downarrow0$. It follows that the set of phases on which the true lower apex is strictly in $U_0$ and has both projections $<1/2$ has measure $1-o(1)$. Choose a compact subset $K$ of these good phases with measure approaching 1. For each fixed choice of $s,K$, move both endpoints up by a common small $\varepsilon>0$; preserve the strict apex margins, and then trim both sides of each band by a still smaller vertical margin. The odd macro is a translate of the even one, so no separate arch analysis is needed for it.

## 3. Phase contradiction with arbitrary fine selectors

Use the continuous phase modulo 3 on positively trimmed periodic bands, and its real lift $\phi_j$ on each band $V_j$, as in [the strict-slope phase construction, §1](strict-slope-wavy-zebra-no-three-refinement.md#1-a-continuous-tricolor-phase-on-a-trimmed-periodic-domain). That construction only uses positivity of the gaps, a finite Lipschitz bound, horizontal period 1 and simple connectedness of each trimmed band. Its ordinary-to-measurable conversion retains the closed admissions of the exact macro shapes. Its defining averaged increment on a directed unit edge is $a\in[1,2]$; sums around closed unit walks are multiples of 3, and sums around four-edge walks are exactly 6. Joined bands share one phase. We show which parts of the subsequent [smooth arch argument](all-c1-zebra-no-three-refinement.md) persist.

The rightward within-band unit edges all have horizontal projection $>1/2$; otherwise the graph separation between the abscissae of the endpoints bounds their vertical separation strictly below $\lambda(r)$ by (1). These rightward edges can all be connected to horizontal edges: hold the first site fixed and rotate toward horizontal. Both endpoint margins remain strict, since for $1/2\le r<1$ the magnitude of the unit height derivative is at least $L$ and graph height changes are at most $L$ times the difference of abscissae. Horizontal edges themselves form one connected pose set, with source any point in $V_j$. Thus the real phase increment lies in a single $[1,2]+3k_j$ for each band. Each band contains a full straight horizontal core of width at least $h-\delta-2\eta>\sqrt7/4$ for small trim $\eta$. In that core, compare two successive two-step rightward arches of horizontal length $3/2$ (unit-step altitude $\sqrt7/4$) with three horizontal steps. Their real increments must agree, so $[4,8]+12k_j$ and $[3,6]+9k_j$ overlap and $k_j\in\{0,-1\}$.

Let $\psi_j(x)$ be the lift on the lower offset row of $V_j$, with common small bottom offset $\varepsilon$. Its fluctuations at horizontal separation at most 2 are bounded by a constant $C$ independent of small offsets and trims: join a row site by one unit edge to a fixed core height close to the core's lower boundary (vertical gap $<h$); fixed four-step near-horizontal returns at that straight core height span any bounded horizontal interval in a bounded number of edges. All within-band edges have lift increment of magnitude at most 2 by the branch calculation. Thus for integer $N$, $0<t<2$,

$
       \int_0^N(\psi_j(x+t)-\psi_j(x))\,dx
          =t(\psi_j(N)-\psi_j(0))+O(C).
$

The upper arches force magnitude of this band's growth at least $2N/t_+-O(1)$ in its branch sign. Fix one reference cross edge at a minimum phase and $s=1/2$ in (2), with an intermediate allowed height. Translate it horizontally by successive integers. The resulting four-edge identities telescope: the difference of real lift growths of its two endpoint orbits equals $3N(k_0-k_1)+O(1)$, with the bounded term the difference of the first and last cross-edge $a$'s. The growths along these orbits and along the respective offset rows differ by $O(1)$: connect the two initial sites in each band by a fixed finite unit path, and translate that path by each integer. If the branch signs were opposite, the difference would instead have magnitude at least $4N/t_+-O(1)$, larger for large $N$ since $t_+<4/3$. Thus $k_0=k_1$. The integer of the downward cross-edge branch is accordingly invariant under horizontal deck shifts, by the same single four-edge identity.

For the compact family of strict lower-arch cross edges tested on $K$, use §1 to connect their poses to a reference before trimming. Finitely many compact paths modulo deck shifts and small neighborhoods suffice by compactness. After decreasing the trim these paths remain strict. Their lifts to real pose space can end at different deck translates, harmless by the preceding branch invariance. Therefore the two downward edges of every good lower arch have the same real increment interval of width 1, and the endpoints' difference of lift is bounded by 1. Reverse lifts if needed to make the upper sign positive. Then $\psi_1(x+t_+)-\psi_1(x)\ge2$ everywhere, and $|\psi_1(x+t_-)-\psi_1(x)|\le1$ on $K+\mathbb Z$, with the uniform bound $C$ elsewhere. Write $\ell=|[0,1]\setminus K|$. Integrating gives

$
       t_+(\psi_1(N)-\psi_1(0))\ge2N-O(C),\qquad
       t_-(\psi_1(N)-\psi_1(0))\le(1+C\ell)N+O(C).
$

Choose $s$ sufficiently small and then $K$ sufficiently full that $1+C\ell<2t_-/t_+$; this is possible because $\ell=o(1)$ and $C$ was chosen independently of these margins and phase losses. Letting $N\to\infty$ yields the contradiction.

This removes differentiability from the **refinement obstruction**, not from the earlier global classification of macro boundaries. For arbitrary rough interfaces the missing step is still to obtain zebra structure or a different full-plane constraint.
