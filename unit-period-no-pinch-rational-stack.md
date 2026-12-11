# No pinches or accumulating sheets in a unit-period NAE macro partition

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Let $X,Y\subset\mathbb R^2$ be disjoint nonempty open sets with dense union, both invariant by the same unit translation $e=(1,0)$. Suppose no unit equilateral triangle is contained wholly in either macro. Replace them by their regular-open enlargements; this preserves the hypotheses as in [the unit-period diamond lemma](unit-period-macro-diamond-cones.md). In particular their common boundary $\Gamma$ is the complement of their union, and each point of $\Gamma$ belongs to both closures. Put $h=\sqrt3/2$, $u=(1/2,h)$, $H=2h$, $L=1/\sqrt3$. Translation by $u$ swaps the two macros and $(0,H)$ is a period.

**Theorem.** The components of $X\cup Y$ are global unpinched open graph bands, bounded by a locally finite ordered stack of pairwise disjoint global $L$-Lipschitz graphs. This stack exhausts $\Gamma$, and its consecutive bands alternate macros. Each band stabilizes under a nonzero integer period vector $m e+(0,nH)$ with $m\ne0$, and the common drift of the boundary leaves, in the sense of the [transition lamination theorem](unit-period-macro-transition-lamination.md), is a rational multiple of $H$. This argument neither identifies the drift as zero nor counts the translated sheets. It uses genuine macro opens, not a stipulation about values at boundary sites.

## 1. Boundary small diamonds

Use the [transition lamination theorem](unit-period-macro-transition-lamination.md): $\Gamma$ is the union of a closed, pairwise globally ordered family of global $L$-Lipschitz graphs. If $p,q\in\Gamma$, $|q-p|=1$, and the radial direction $r=q-p$ satisfies $|r_x|>L|r_y|$, then both equilateral apices on $pq$ belong to $\Gamma$.

To prove this, use a leaf through $p$, parametrized as $p(s)=(s,f(s))$. The function $s\mapsto |q-p(s)|^2-1$ strictly straddles zero at two nearby parameters on either side of $p$'s abscissa: its linear contribution from the horizontal change, $-2r_x\Delta s$, strictly dominates $ -2r_y\Delta f$ and the quadratic remainder for small $\Delta s$. The same strict straddle persists for any new target $q'$ sufficiently near $q$. If one apex at $p+R_{\pm\pi/3}(q-p)$ were in a true macro, then, choosing sufficiently small brackets, for each such $q'$ there would be a center $p(s)\in\Gamma$ unit from $q'$ with that rotated apex still in the same genuine open. The $p(s)$-rooted NAE test (translate the entire triangle slightly to put $p(s)$ in the macro of the apex) forbids $q'$ in that macro. This forces a whole open neighborhood of $q$ into its opposite regular open, contradiction. This proof also works for a single differentiable leaf and any radial direction having nonzero dot product with its tangent at $p$, by the same strict straddle.

In particular let $a=(\varepsilon s,T)$, where $0<s<1/2$, $\varepsilon\in\{+1,-1\}$, $T=\sqrt{2s-s^2}$. Then $-\varepsilon e+a$ is unit and has $|r_x|=1-s>L T$. If $p,p+a\in\Gamma$, so is $q=p+a-\varepsilon e$ by the period. Subtracting the fixed anti-period $R_{\pm\pi/3}(-\varepsilon e)$ from the resulting unit apices gives both $p+R_{\pm\pi/3}a\in\Gamma$. No choice of colors on $\Gamma$ is used.

## 2. A gap and the two small-gap ascents

Fix $p_0=(x_0,y_0)\in X\cup Y$. In the ordered closed leaf family let $f$ be the maximum leaf below $p_0$, and $g$ the minimum leaf above $p_0$. They exist: there are leaves in both directions by vertical periodicity; for the upper envelope of the leaves below $p_0$, choose an increasing sequence approaching the supremum at each of countably many dense abscissae (total order permits choosing successive finite maxima). Bounded heights at $x_0$, Lipschitz compactness and closedness give a global maximizing leaf. Genuine openness at $p_0$ ensures the maximizer is still strictly below; the lower envelope is analogous. There is no point of $\Gamma$ strictly between $f,g$ at any abscissa: the leaf through such a point would be strictly in between at that abscissa, globally ordered, and hence in neither of the two extremized classes at $x_0$, impossible. The component $U$ through $p_0$ is exactly the band $f(x)<y<g(x)$ over the component interval $I$ of $\{f<g\}$ containing $x_0$. Indeed a path avoiding $\Gamma$ cannot cross either complete graph or continue through a slice where the two graphs coincide. The indicated open band over $I$ is connected, so lies in one macro.

Write $d(x)=g(x)-f(x)>0$ on $I$. At $x\in I$ with $d(x)<L$, for either sign $\varepsilon$ solve
$
          g(x+\varepsilon s)-f(x)=T(s)=\sqrt{2s-s^2},
                    \qquad 0<s<1/2.                            \tag{1}
$
The difference of the two sides is positive at $s=0$ and negative at $1/2$, since $d(x)+L/2<h$. At any such root $T(s)\le d(x)+Ls$. The strictly increasing function $T(s)-Ls$ on $[0,1/2]$, vanishing only at 0, implies that $s=O(d(x)^2)$ uniformly as $d(x)\to0$. Conversely $d(x)\le T(s)+Ls$ bounds $s$ away from zero whenever $d(x)$ is bounded below.

The lower small apex from §1 of the boundary pair $(x,f(x)),(x+\varepsilon s,g(x+\varepsilon s))$ has coordinates
$
           x'=x+\varepsilon\delta,\quad
           y'=f(x)+T/2-hs,\qquad \delta=hT+s/2>0.                \tag{2}
$
Here $hT>s/2$. Its distance in abscissa from the upper base site is $hT-s/2$, and Lipschitz continuity of $g$ bounds $g(x')$ below by $f(x)+T/2+Ls/2>y'$. Since the apex is a boundary point, if $x'\in I$ it must be at or below $f(x')$. Thus
$
              f(x')\ge f(x)+T/2-hs>f(x)                        \tag{3}
$
for both signs whenever the shifted abscissa remains in $I$; the last sign follows from $s<1/2$.

## 3. No finite endpoint

Suppose $I$ had a finite right endpoint $B$, and let $P=f(B)=g(B)$. For $x<B$ sufficiently close to $B$, $d(x)\le2L(B-x)$, so each root in (1) has $s=O((B-x)^2)<B-x$. Use the forward sign $\varepsilon=+1$. The Lipschitz bounds from $B$ give
$
 T=g(x+s)-f(x)\le L(B-x-s)+L(B-x),
          \qquad \delta\le B-x .
$
If $\delta=B-x$, both Lipschitz bounds saturate and in particular $f(x)=P-L(B-x)<P$. Otherwise (3) gives a strict forward ascent still within $I$. Iterating proves $f(x)<P$ for all sufficiently late $x<B$: either an endpoint equality is reached with the strict bound just shown, or there is an infinite increasing sequence of abscissae converging to $B$, since convergence at any interior point of $I$ would keep the step sizes bounded below. Strict increase followed by continuity gives the strict bound also in the second case.

For every sufficiently late $x$, the backward shift of (2) remains in $I$, with displacement tending to zero as $x\to B$. It gives $f(x-\delta)>f(x)$. This is incompatible with $f<P$ on the late interval and $f(x)\to P$: fix an interior late starting point $b_0$; the first crossing of a level $v<P$ tending to $P$ in $[b_0,B]$ takes place arbitrarily near $B$, since compact subintervals have maximum $<P$. Its backward ascent is still to the right of $b_0$ for sufficiently high $v$, contradicting first crossing. Reflection excludes a finite left endpoint. Thus each actual macro component is a global open band between disjoint $f,g$.

## 4. Infinite area, stabilizers, and exhaustion

There are uniform constants $d_0,c,D>0$ such that if $0<d(x)\le d_0$, then both steps in (2) have length at most $D$ and ascent at least $c\delta$. Indeed choose $d_0<L$ sufficiently small to bound all roots $s\le s_0<1/2$ and minimize $(T/2-hs)/(hT+s/2)$ on this compact interval with its positive limit $L$ at zero. No band's width can stay $\le d_0$ on an entire right half-line: within such a half-line follow forward steps from $A$ to first reach or exceed $B$, obtaining $f(B)-f(A)\ge c(B-A)-LD$. The path must reach $B$ in finitely many steps because $d>0$ on compact intervals. Follow backward steps from $B$ to first reach or fall below $A$, with $A$ at least $D$ past the half-line start, to obtain $f(A)-f(B)\ge c(B-A)-LD$. This fails for large separation. Thus for arbitrarily large $x$, the band has width $>d_0$; its width is $2L$-Lipschitz, so one can choose infinitely many disjoint abscissa intervals of a fixed positive length with width at least $d_0/2$. The band has infinite planar area.

Deck translates of any genuine component by the period lattice $\langle e,(0,H)\rangle$ are equal or disjoint. If it had trivial stabilizer, its projection to the area-$H$ torus would be injective, contradicting infinite planar area (partition by fundamental rectangles and translate each piece down). A nontrivial stabilizer $m e+(0,nH)$ has $m\ne0$, since vertical translation alone cannot stabilize a finite-height band, and gives $f(x+m)=f(x)+nH$ on a bounding graph. Its drift and hence the common drift is $nH/m$.

Each component contains a fixed-size rectangle of horizontal width $<1$ and vertical height $<H$ by the width-$d_0$ point and the individual Lipschitz bounds. This rectangle injects into the torus. Distinct component orbits have disjoint projected images, so there are only finitely many orbits. For one orbit with stabilizer $m e+(0,nH)$, it has finitely many bands modulo vertical $H$ (reduce the $e$-coefficient modulo $m$); hence all bands in the plane are locally finite by their finite height range over bounded horizontal windows. Their boundary graphs are therefore locally finite. If at some abscissa the bands left a vertical interval of positive length in $\Gamma$, one could choose a smaller interval away from all their finitely many nearby boundary heights, and Lipschitz continuity would produce an open patch in $\Gamma$, contradicting density. Thus the boundary graphs exactly exhaust $\Gamma$, with consecutive bands sharing one boundary each. Two neighboring bands cannot have the same macro: a neighborhood of their common boundary would then be in the closure of their macro, and regular openness fills that boundary. This finishes the alternating locally finite, unpinched stack classification.
