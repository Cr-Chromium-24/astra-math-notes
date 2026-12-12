# Two complete circles of one two-literal axis cannot have centers at distance $\sqrt3$

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $F_d,F_e$ be the closed supports of two genuine pure fine opens of a proper weak unit-distance coloring. Assume that their common support contains no nontrivial circular arc. Then there do not exist centers $p,q$ with $|p-q|=\sqrt3$ and **both** $S(p,1),S(q,1)\subset F_d\cup F_e$.

This is independent of the palette beyond fine unit propriety and the no-common-arc premise. It requires genuine-to-closed noncontact and not any unit restriction between arbitrary closure points. In both paired cofaces a mate pair has no common support continuum, hence satisfies the premise.

## 1. Relative phases and exact branch maps

A site on a carrying circle is called mate-supported if it belongs to both supports; otherwise it has one relative fine literal. Write relative phase $+1,-1,0$ for these possibilities. Relative pure phases are open in the circle coordinate, because the other closed support is absent. If two carrying arc sites are unit apart and both circle tangents have nonzero dot products with the joining vector, their statuses agree (both mate-supported or both relative pure), with opposite literals in the relative-pure case. Indeed if the source has relative literal $d$, a neighborhood of it along the carrying arc belongs to $F_d$; a target in $F_d$ could be approximated by a genuinely open $d$ site, whose unit equation still solves along that source arc by transversality. This contradicts true-to-support unit noncontact. Apply in either direction. On one carrying circle, its angular shift by $\kappa=\pi/3$ consequently preserves mate status and negates relative phase.

Normalize $p=0,q=(\sqrt3,0)$. Put $u_t=(\cos t,\sin t)$, and take reference angles $t_0=\pi/6$ on the first circle, $s_0=7\pi/6$ on the second. Let $\alpha(\delta)$ be the first circle's relative phase at angle $t_0+\delta$, $\beta(\eta)$ the second's phase at $s_0+\eta$. Write
$
    F(\delta,\eta)=|q+u_{s_0+\eta}-u_{t_0+\delta}|^2-1.
$
At zero the displacement is $v=(0,-1)$; both partials $F_\delta,F_\eta$ equal $\sqrt3$. The analytic branch $\eta=f_1(\delta)$ thus has first derivative $-1$. To compute its second term, at $\eta=-\delta$ the displacement is $q-2\cos\delta\,u_{t_0}$. Since $v\cdot u_{t_0}=-1/2$, this gives $F(\delta,-\delta)=-\delta^2+O(\delta^4)$. Consequently
$
                  f_1(\delta)=-\delta+\delta^2/\sqrt3+O(\delta^3),
              \qquad \beta(f_1(\delta))=-\alpha(\delta).
$
Both incidences are transverse on a small full parameter neighborhood. Reflection about the horizontal center line gives the branch $f_2(\delta)=-f_1(-\delta)$, from source angle $-t_0+\delta$ to target angle $-s_0+f_2(\delta)$. The new nominal source differs by $-\kappa$ and the new target by $-\kappa$ modulo $2\pi$, so both relative sign calibrations change and again $\beta(f_2(\delta))=-\alpha(\delta)$. Therefore
$
       H=f_2^{-1}f_1,\qquad H(\delta)=\delta-2\delta^2/\sqrt3+O(\delta^3)
$
preserves $\alpha$, and has strictly negative displacement for small nonzero $\delta$. In particular the inverse branch preserves phase as well.

For a different branch keep source $t_0+\delta$ and target second-circle reference $s_1=\pi/2=s_0-2\kappa$. The baseline sites are $x=u_{t_0}$, $2x=q+u_{s_1}$, with displacement $x$. In the corresponding squared-distance equation $F_\delta=0$, $F_\eta=-\sqrt3$, and $F_{\delta\delta}=2|Ju_{t_0}|^2+2x\cdot u_{t_0}=4$ at zero. Thus the target parameter is
$
                         g(\delta)=2\delta^2/\sqrt3+O(\delta^3).
$
The target incidence stays transverse, and at the source the partial derivative along the branch is $4\delta+O(\delta^2)$, hence transverse for all sufficiently small nonzero $\delta$. The target reference shift by two $\kappa$ does not change relative calibration. Therefore $\beta(g(\delta))=-\alpha(\delta)$, and
$
             K=f_1^{-1}g,\qquad K(\delta)=-2\delta^2/\sqrt3+O(\delta^3)
$
preserves $\alpha$ on the sufficiently small negative interval. It maps this interval into itself with positive derivative and contracts toward zero.

## 2. The negative-side angular phase near $t_0$ must be purely constant

For $\delta<0$ put $y=-\log(-\delta)$. On a common sufficiently large threshold, the coordinate form $G$ of $K$ has
$
      G(y)=2y-\log(2/\sqrt3)+O(e^{-y}),\qquad G'(y)\ge3/2,\quad G(y)>y+1 .
$
The coordinate form $U$ of $H$ has $U(y)=y+O(e^{-y})$, with strictly negative displacement (as $H(\delta)<\delta<0$). Its inverse has strictly positive displacement. Both preserve phase. Fix any $y$ with $[y-1,y+1]$ entirely above threshold. For large $n$, both $U(G^n(y))$ and $U^{-1}(G^n(y))$ lie in $G^n([y-1,y+1])$, because its two margins at $G^n(y)$ are at least $(3/2)^n$, whereas the changes by $U,U^{-1}$ tend to zero. Hence $G^{-n}U^{\pm1}G^n(y)$ are defined using intermediate arguments above threshold. They approach $y$, as the inverse derivative bound is $(2/3)^n$, and move it strictly in the respective opposite directions. They preserve its phase, including zero.

A boundary endpoint strictly inside this threshold interval of any nonempty relatively open pure phase component is mate-supported: the phase cannot be the same or the opposite pure phase there by openness. Moving that zero endpoint by arbitrarily small nonzero phase-preserving motions **in either direction** would put it inside the neighboring pure component, a contradiction. Thus on a sufficiently short interval $-r<\delta<0$ there is no internal endpoint of a pure phase component. At least one such component is nonempty because the common support contains no circular arc, so a single relative pure phase fills the interval.

## 3. The local fold carries that constant phase across a full sector

For $-\pi/6<t<\pi/6$, let $x=u_t$, $d=|x-q|$, and let $\vartheta$ be the continuous lift of $\arg(x-q)$ near $\pi$. The two unit neighbors of $x$ on the second carrying circle have bearings
$
         s_\pm(t)=\vartheta(t)\pm\arccos(d/2),
                 \qquad d^2=4-2\sqrt3\cos t.
$
Here $0<d<1$. Neither contact has a target tangency, since that would require $d=0$ or $2$, or a source tangency: at the source this would require a second-circle site $0$ or $2x$, and $0$ is not on that circle, while $|2x-q|=1$ requires $\cos t=\sqrt3/2$, an excluded endpoint. Both $s_\pm$ are smooth with nonzero derivatives. Their endpoint values, in order from $t=-\pi/6$ to $t=\pi/6$, are $150^\circ$ to $90^\circ$ for $s_-$, and $270^\circ$ to $210^\circ$ for $s_+$. Thus each is strictly decreasing with precisely that interval as image.

The exact return
$
                     \mathcal K(t)=s_+^{-1}\bigl(s_-(t)+2\kappa\bigr)
$
is an increasing self-diffeomorphism of this sector, preserving relative phase by the two transverse edge transfers and the even angular shift on the target circle. Near the right endpoint this is exactly $t_0+K(t-t_0)$ from §1. Everywhere in the sector it moves strictly to the right: $d<1$ gives $s_+(t)-s_-(t)=2\arccos(d/2)>2\kappa$, and $s_+^{-1}$ is decreasing. Its iterates converge to the right endpoint (an interior limit would be a fixed point). By preservation of phase and §2, the entire sector is relative pure. Rotations by $\kappa$ show that every bearing on the first circle except the six lattice bearings $t_0+j\kappa$ is relative pure.

## 4. An exact odd triangle at a nonlattice bearing

Take $x=(\sqrt3/6,-\sqrt{33}/6)$ on the first circle. It satisfies $|x-q|=\sqrt3$ and is not at one of the six lattice bearings. Its two common unit neighbors $y,z$ with $q$ are on the second circle and have mutual distance one, so $x,y,z$ is an exact unit-equilateral triangle. Every tested arc incidence is transverse. At $y,z$ against each other this is the same-circle unit chord; against $x$, failure would require $x=q$ or $|x-q|=2$. At $x$ against $y,z$, failure would require $0$ or $2x$ on the second circle, whereas $|q|=\sqrt3$ and $|2x-q|=\sqrt5$. An odd unit triangle of such two-list transverse contacts cannot contain a relative-pure point, since the whole triangle would then be relative-pure with pairwise opposite labels. Thus $x$ is mate-supported, contradicting §3.

In particular the [single-rainbow first-ring propagation theorem](coface-inherited-short-carrier-reduction.md) cannot start: at an exact two-full-axis point its first hexad has alternating complete outside carriers, and any two nonconsecutive same-carrier centers in that hexad are at distance $\sqrt3$. Therefore the single-rainbow coface has **no point whose exact support is two full mate axes**. This consequence uses that first-ring theorem, not a full propagation from five-support centers, and is not yet a whole-profile exclusion.
