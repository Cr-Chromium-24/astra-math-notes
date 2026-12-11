# Unit-triangle avoidance forces the zebra lens in an ordered continuous periodic graph stack

AI-assisted research note, independently checked; not peer reviewed.

Let $h=\sqrt3/2$ and let $f:\mathbb R\to\mathbb R$ be continuous with period 1. Suppose the curves

$
                  C_j:\ y=f(x-j/2)+jh,\qquad j\in\mathbb Z,
$

are strictly height ordered. Give the open bands between successive curves alternating macro colors $X,Y$, without assumptions about labels on curves. If neither open macro contains a whole unit equilateral triangle, then

$
 |f(x)-f(x-d)|\le \sqrt{1-(1/2-d)^2}-h
                    \quad(x\in\mathbb R,\ 0\le d\le1).          \tag{1}
$

In particular the graph is Lipschitz with constant $1/\sqrt3$ and has the exact adjacent-circle lens, despite there being no differentiability or initial Lipschitz assumption. Combined with [the exact-lens refinement obstruction](all-lipschitz-zebra-no-three-refinement.md), even a rough continuous stack of this prescribed translate type cannot support a proper three-plus-three ordinary refinement avoiding unit equilateral triangles wholly within either macro group. The assumption of a global stack of these translates is essential to the present proof; we do not infer it for arbitrary rough macro interfaces.

## 1. Small-turn parity on a common period

Fix a root $p=(x,f(x))$ on $C_0$, let $\kappa=\pi/3$, and consider the six exact rim sites at angles $t+j\kappa$, $j=0,\ldots,5$. At $t=0$ their respective graphs are $C_0,C_1,C_1,C_0,C_{-1},C_{-1}$, by period 1. The graph gaps have a positive uniform lower bound by strict order, continuity and period. Consequently for all sufficiently small $|t|$, uniformly in $x$, each site is close enough to the same designated graph that, when it is not on that graph, the sign of its residual height determines the open band immediately above or below it. If $k_j\in\{0,\pm1\}$ is the designated graph index, put

$
 H_j(x,t)=f(x)+\sin(t+j\kappa)-k_jh
             -f(x+\cos(t+j\kappa)-k_j/2).
$


Whenever two adjacent rim sites are in true open bands they have opposite macro colors. Otherwise one could translate the entire equilateral triangle slightly vertically, choosing the sign to put $p$ into that same macro and using openness to keep the rim labels fixed. Thus at a pose where all $H_j\ne0$ the six macro colors alternate.

Each closed zero set of $H_j$ has empty interior in the open $(x,t)$ chart. If a zero rectangle existed, shrink its angle interval to one on which both $\sin(t+j\kappa)\ne0$ and the horizontal offset $d(t)=\cos(t+j\kappa)-k_j/2$ is strictly monotone. Then for all $(x,d)$ in a rectangle we would have $f(x+d)-f(x)=Q(d)$, where $Q$ is a signed unit height minus a constant and has nonzero second derivative. This is impossible: fixing an interior $x$ and taking a small nonzero increment $u$, subtraction of the instances at $(x,d+u)$ and $(x+u,d)$ gives

$
                  Q(d+u)-Q(d)=f(x+u)-f(x)
$

throughout a subinterval of $d$, contradicting strict curvature.

Put $d_0(t)=1-\cos t$. Periodicity gives

$
 H_0(x,t)=\sin t+f(x)-f(x-d_0(t)),\qquad
 H_3(x,t)=-H_0(x+d_0(t),t).
$

At a pose with all six residual heights nonzero, slots 0 and 3 have opposite macro colors and lie on sides of the same graph $C_0$, so their residual signs are opposite. Thus $H_0(x,t)$ and $H_0(x+d_0(t),t)$ have the same sign. For each integer $n$, the map $(x,t)\mapsto(x+nd_0(t),t)$ is a homeomorphism of the small-angle chart. By Baire's theorem the poses at which all six residuals are nonzero at every one of these shifted roots are dense. At any such pose their strictly nonzero $H_0$'s have one constant sign along the orbit. The telescoping identity

$
       \sum_{n=1}^{N} H_0(x+nd_0(t),t)
           =N\sin t+f(x+Nd_0(t))-f(x)
$

shows that sign is the sign of $\sin t$ at $t\ne0$, by boundedness of $f$. In particular $H_0>0$ generically for small $t>0$, and $H_0<0$ generically for small $t<0$. No differentiability of $f$ or assertion about a prescribed exceptional $t$ is used in this transport.

For small $t>0$, slot 1 has horizontal component $r=1/2-d<1/2$, $d>0$, and is measured from $C_1$. Its residual sign must agree with slot 0 since their macros are opposite and the bands above $C_1,C_0$ have opposite colors. Hence $H_1\ge0$ everywhere for small $t>0$ by continuity from the dense good poses. Evaluating at $r$ gives $f(x-d)-f(x)\le G(d)$, where $G(d)=\sqrt{1-(1/2-d)^2}-h$. For small $t<0$, use slot 5 adjacent to slot 0, measured from $C_{-1}$. Its horizontal component is again $r=1/2-d$, its vertical component is $-\sqrt{1-r^2}$, and its profile argument is $x+1-d$. The same residual-sign comparison now gives $H_5\le0$, i.e. $f(x)-f(x-d)\le G(d)$. In both cases the $d$'s attain an entire interval of sufficiently small positive values. Thus (1) holds for all sufficiently small $d>0$. Since $G(d)\le d/\sqrt3$, splitting arbitrary increments into small ones proves the global Lipschitz bound. Periodicity then gives $\operatorname{osc}f\le 1/(2\sqrt3)$.

## 2. The full adjacent lens

Take any upper circle point $q=p+(\cos\theta,\sin\theta)$ with $60^\circ\le\theta\le120^\circ$. At the endpoint angles its displacement already belongs to $C_1$ by period. For $60^\circ<\theta\le90^\circ$ take the neighboring shell site $a$ at angle $\theta-60^\circ$, and for $90^\circ<\theta<120^\circ$ take its neighbor at $\theta+60^\circ$. This shallow upper site belongs strictly to the open band between $C_0$ and $C_1$. Indeed its small positive height $\sin\alpha$, where $0<\alpha\le30^\circ$ measures its angle from the nearer horizontal direction, exceeds the possible rise $(1-\cos\alpha)/\sqrt3$ of $C_0$ by Lipschitz and periodicity. And the separation from $p$ to $C_1$ at its abscissa is at least $h-1/(2\sqrt3)=1/\sqrt3>1/2\ge\sin\alpha$.

The steep site $q$ is strictly above $C_0$ and below $C_2$ by the oscillation bound, since its height from $p$ lies in $[h,1]$. It cannot be strictly below $C_1$, because then both $q,a$ are in the same true macro, contradicting the boundary-root equilateral test. Writing $r=\cos\theta$ yields

$
              f(x+r-1/2)-f(x)\le\sqrt{1-r^2}-h
                         \qquad(-1/2\le r\le1/2).
$

Apply this same inequality to the vertically reflected stack, whose profile is $-f$ since $f(x+j/2)=f(x-j/2)$ for integer $j$. This supplies the other sign and hence (1) on $[0,1]$.

The global NAE condition used here is only for open sites. An almost-everywhere pose prohibition also suffices on these same open bands: any exact all-open violating triangle would persist in an open pose patch. Neither statement prescribes colors on the boundary curves or extends the classification to general continuous graphs not known to form the specified translates.
