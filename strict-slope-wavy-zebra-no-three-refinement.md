# Strict-slope wavy zebra bands do not admit a three-label refinement

AI-assisted research note, independently checked; not peer reviewed.

Let $h=\sqrt3/2$ and let $f:\mathbb R\to\mathbb R$ be $1$-periodic and $C^1$, with

$
                           L=\sup_{\mathbb R}|f'|<1/\sqrt3.
$

Between the graphs $y=f(x-m/2)+mh$ and $y=f(x-(m+1)/2)+(m+1)h$, give each open horizontal wavy band the macro name dictated by the parity of $m$. No exact triangle law, boundary labeling, fine measurability, or fine periodicity is imposed in this theorem. **Neither macro's union of open bands is ordinarily three-colorable for unit distance.** Thus these wavy zebra partitions have no proper refinement by two disjoint triples, with arbitrary fine selectors.

This includes the flat profile but is not an appeal to containing sufficiently wide straight cores: $f$ can have large amplitude subject to the strict derivative bound and may lie beyond the earlier eroded-core sufficient amplitude test. Combined with [the $C^1$ macro zebra classification](c1-macro-zebra-classification.md), any $C^1$-macro-interface refinement avoiding both aggregate unit-equilateral palettes would have to attain $|f'|=1/\sqrt3$. The strict-slope argument here does not treat equality; a [companion proof](all-c1-zebra-no-three-refinement.md) covers equality for zebra graphs satisfying the exact lens condition. Neither proof infers regularity for arbitrary six-colorings.

## 1. A continuous tricolor phase on a trimmed periodic domain

Write the even macro union as $U=\bigcup_j U_j$, where

$
 U_j=\{(x,y): f(x)+2jh<y<f(x-1/2)+(2j+1)h\}.
$

The bands have uniformly positive width since $\operatorname{osc} f\le L/2<h$. The odd macro is their translate by $(1/2,h)$, so it suffices to address $U$.

If $U$ has an arbitrary proper three-coloring, copy it to the odd macro using three disjoint hues. This gives a partial proper six-coloring on the dense open union of both macros. It has an ordinary completion admitting each hue only on the closure of its macro: for any finite system choose a sufficiently small generic common translation into the union of interiors, keeping every hue originally excluded by its prescribed closed set excluded. Compactness works with these six closed unary lists. The [closed-list ordinary-to-measurable normalization](closed-list-palette-dense-open.md) gives a pointwise proper Lebesgue-measurable representative preserving the *same fixed closed admissions*. Consequently on $U$ itself there is a proper Lebesgue-measurable three-coloring $c$, because the closure of the odd macro is disjoint from $U$. This passage uses the unrestricted unit-triangle list, and does not move or approximate any of the macro boundaries.

For $\eta>0$ small, let $V_j\subset U_j$ be the band with vertical margins $\eta$ removed from both graphs, and put $V=\bigcup_j V_j$. The $V_j$ are simply connected and horizontally $1$-periodic. With the colors $c$ named in $\mathbb Z/3\mathbb Z$, use the increment $\delta(p,q)\in\{1,2\}$ on an oriented unit edge of $U$, the real representative of $c(q)-c(p)\pmod3$. Reversal gives $3-\delta$. A closed unit walk of length four always has increment sum 6 (even with repeated indexed vertices): it is a multiple of 3 in $[4,8]$. Therefore **translating a closed unit walk by one unit vector preserves its winding sum if the original and shifted walks and all corresponding rungs lie in $U$**. Sum the four-edge identities for the resulting prism.

Set $e=(1,0)$ and $\rho=\eta/[10(1+L)]$. For any finite closed unit walk of $V$, its winding is the same under every common shift $t\in B(0,\rho)$. Here it is not required that $t$ itself be a unit vector. Pick two nonparallel unit directions $a,b$ sufficiently close to $e$. The four common steps $a_\alpha,-a,b_\beta,-b$, with the first and third directions smoothly varied near $a,b$, have net shift 0 at $\alpha=\beta=0$ and full-rank endpoint derivative (the two rotation tangents are independent). Hence every sufficiently small vector is such a net shift with all partial shifts within $\rho$ of $0$ or $e$. Subdivide the segment from 0 to $t$ into such small shifts. At each step all vertices are within $2\rho$ of their original sites or their unit horizontal translates. Translation by $e$ preserves each wavy band, and the remaining displacement changes its signed vertical graph margin by at most $2\rho(1+L)<\eta$. Thus every intermediate walk and prism lies inside $U$, and successive windings agree.

For every exact oriented unit edge $(p,q)$ of $V$, set

$
               a(p,q)=\frac1{|B(0,\rho)|}\int_{B(0,\rho)}\delta(p+t,q+t)\,dt.
$

Then $a(p,q)\in[1,2]$, $a(q,p)=3-a(p,q)$, and the sum of $a$ around any finite closed unit walk in $V$ is a multiple of 3 by the just-proved equality of all translated winding sums. The map $a$ is continuous on the exact edge space: express $\delta$ by the finite products of the two endpoint label indicators, and use local $L^1$ continuity of translations as either endpoint varies. The integrations occur on a fixed bounded disk after reanchoring; arbitrary measurable extension off $U$ does not affect this calculation at admissible edges.

On each connected component of the unit graph of $V$, sum the $a$'s along finite unit paths from a basepoint, modulo 3. The result is a well-defined phase $\Phi$ valued in $\mathbb R/(3\mathbb Z)$: two paths differ by a closed walk, and reversals have the correct signs modulo 3. It is continuous in the spatial topology. Indeed for any $p\in V$, $p+e$ is in its same trimmed band; choose nonparallel nearby unit directions to that band with strict margins. Local four-step returns as above generate an open neighborhood of $p$ inside its graph component, with the directions varying continuously with the target by the inverse function theorem. The phase along their edges is continuous, proving continuity at $p$. This also proves all graph components are relatively open in each band, so each connected $V_j$ lies in one graph component. As $V_j$ is simply connected, $\Phi|_{V_j}$ has a continuous **real lift** $\phi_j$. All subsequent applications use a pair of trimmed bands joined by an actual edge (proved below), so they share the same phase; their individual lift origins may be arbitrary.

On any connected family of ordered exact edges with endpoints in fixed bands, the real lift difference lies in a **single one** of the disjoint closed intervals $[1,2]+3k$, $k\in\mathbb Z$. This follows by continuity of the two endpoint lifts. No global additive character, periodicity of the lifts, or uniform limit as $\eta\to0$ is claimed.

## 2. Two exact types of arches through an entire wavy row

Use the upper band $U_1$ and its lower neighbor $U_0$ in this even macro. Their separating odd band is not colored in this argument. We will select a rational $s>0$ sufficiently small, set $t_+=1+s$, $t_-=1-s$, and use a continuous curved row lying a small positive vertical distance $\varepsilon$ above the bottom of $U_1$:

$
                        p(x)=(x,f(x)+2h+\varepsilon).
$

Given $t=1+\Delta$ with $\Delta$ small, put $q=p(x+t)$. These endpoints have exactly two common unit neighbors

$
 z_\pm=\frac{p+q}{2}\ \pm\sqrt{1-\frac{|q-p|^2}{4}}\,J\frac{q-p}{|q-p|},
$

where $J$ is rotation counterclockwise by $90^\circ$. All expansions below are uniform in $x$, by periodicity and continuity of $f'$. With $m=f'(x)$,

$
\begin{split}
 (z_\pm)_x&=x+\frac12+\left(\frac12\mp hm\right)\Delta+o(|\Delta|),\\
 (z_\pm)_y&=f(x)+2h+\varepsilon\pm h+
                \left(\frac m2\mp\frac1{4h}\right)\Delta+o(|\Delta|).
\end{split}
$

For instance $f(x+t)-f(x)=m\Delta+o(|\Delta|)$, $q-p=(1+\Delta,m\Delta+o(|\Delta|))$, and the square-root factor is $h-\Delta/(4h)+o(|\Delta|)$. The respective upper boundaries of the candidate bands for $z_+,z_-$ are $f((z_+)_x-1/2)+3h$ and $f((z_-)_x-1/2)+h$. The signed excesses above them are therefore

$
             \varepsilon \ \pm\left(hm^2-\frac1{4h}\right)\Delta
                         +o(|\Delta|).
$

Since $c_*=1/(4h)-hL^2>0$, choose $\varepsilon=c_*s/4$ and take positive rational $s<1/3$ small enough that all errors are $<c_*s/4$. Then $z_+(x,t_+)$ is strictly below the upper boundary of $U_1$, and $z_-(x,t_-)$ strictly below the upper boundary of $U_0$, with uniform positive margins. Both remain strictly above their respective lower graphs by the uniform band width. The endpoints $p(x),q$ lie in $U_1$. These assertions are uniform in $x$.

Also $hL<1/2$. The horizontal displacements of the **two rightward upper-arch steps** from $p(x)$ via $z_+(x,t_+)$ to $p(x+t_+)$ are

$
                 \frac12+\left(\frac12\mp hm\right)s+o(s)>\frac12 .
$

In the lower arch for $t_-$, direct both edges from their $U_1$ endpoints downward to $z_-(x,t_-)$. The signed horizontal displacements $r$ are one positive and one negative, with magnitudes

$
                 \frac12-\left(\frac12\pm hm\right)s+o(s)<\frac12 .
$

For fixed sufficiently small $s$, they belong to two compact strictly subcritical near-$\pm1/2$ ranges, uniformly bounded away from the two endpoints. We can take a common $\eta>0$ small enough that the endpoints and apices of all these arches lie in $V_1,V_0$. More margin requirements on $\eta$ are imposed next, all strict compatible with further shrinking.

## 3. The two real-lift constraints contradict

**Upper type.** Any within-$V_1$ unit edge with positive horizontal displacement $r>1/2$ lies in the same connected edge-family as horizontal edges: hold its initial endpoint fixed and rotate the other towards its horizontal unit translate, increasing $r$ to 1, with vertical shift $+\sqrt{1-r^2}$ or $-\sqrt{1-r^2}$ of the same sign as before. On this range the moving endpoint's vertical derivative has magnitude at least $1/\sqrt3>L$. The moving height minus each graph's height is therefore monotone as $r$ varies (both decreasing for the upper circle branch, both increasing for the lower). Since at both endpoints of the rotation it lies above the lower trimmed graph and below the upper, the entire edge deformation stays in $V_1$. Horizontal edges themselves form a connected family because they are parametrized by $V_1$. It follows that all such rightward increments of $\phi_1$ belong to the same $[1,2]+3k$. Thus for $\psi(x)=\phi_1(p(x))$, the upper arches give, for all $x$,

$
                        \psi(x+t_+)-\psi(x)\in[2,4]+6k .             \tag{2}
$


**Lower type.** Parametrize ordered downward unit edges from $V_1$ into $V_0$ by the source $(x,y)$, signed horizontal displacement $r\in(-1/2,1/2)$, and downward displacement $\lambda(r)=\sqrt{1-r^2}$. The target is $(x+r,y-\lambda)$. At given $x,r$ the simultaneously admissible values of $y$ are exactly the open interval

$
              f(x)+2h+\eta<y<f(x+r-1/2)+h+\lambda(r)-\eta.          \tag{3}
$

In fact the source's upper constraint and target's lower constraint are redundant here: each relevant comparison has slack at least $2h-\lambda(r)-\operatorname{osc} f\ge 2h-1-L/2>0$. Thus (3) is nonempty iff $\lambda(r)-h+f(x+r-1/2)-f(x)>2\eta$.

Let $d=1/2-|r|$ for the compact $r$ ranges of the lower arch edges. Periodicity and the slope bound give $|f(x+r-1/2)-f(x)|\le Ld$ simultaneously for every real $x$, for either sign of $r$. Since

$
                  \frac{\sqrt{1-(1/2-d)^2}-h}{d}\longrightarrow
                           1/\sqrt3>L
                       \qquad(d\downarrow0),
$

the width in (3) is uniformly positive for these compact ranges and all $x$, by first choosing $s$ small as above and then shrinking $\eta$. Furthermore at a fixed global minimizer $x_*$ of $f$, $\lambda(r)-h+f(x_*+r-1/2)-f(x_*)\ge\lambda(r)-h>0$ for every $|r|<1/2$, and it is uniformly positive as $r$ varies between all our compact edge values. Shrink $\eta$ to keep that entire connecting corridor in (3).

Consequently all the ordered lower-arch test edges lie in **one connected pose-family**: move $y$ to the midpoint of (3), hold $r$ fixed and vary $x$ to $x_*$ at its interval midpoint, then vary signed $r$ between the two ranges at $x_*$ using the same continuous midpoint. These are paths of legitimate exact unit edges entirely inside the same trimmed upper/lower bands. In particular the two bands are in one unit graph component. The two respective increments $\phi_0(z_-)-\phi_1(p(x))$ and $\phi_0(z_-)-\phi_1(p(x+t_-))$ both lie in one $[1,2]+3\ell$. Subtracting eliminates the unknown lift branch and gives

$
                        |\psi(x+t_-)-\psi(x)|\le 1
                               \quad\text{for every }x.             \tag{4}
$


Choose positive integers $m,n$ with $m t_+=n t_-$, possible by rational $s$. Because $s<1/3$, $n/m=t_+/t_-<2$. If $k\ge0$, (2) gives net increase at least $2m$ over $m$ successive $t_+$ steps; if $k\le-1$, net decrease at least $2m$. But (4) bounds the same total absolute change by $n<2m$ on the $n$ successive $t_-$ steps from the same starting $x$. This is the contradiction, completing the proof.

The strict derivative margin is real: it is both the leading height gain $1/(4h)-h(f')^2$ at a limiting arch and the full horizontal corridor margin for the two directions of steep cross edges. At a point where $|f'|=1/\sqrt3$ neither argument can simply be used with a weak inequality.
