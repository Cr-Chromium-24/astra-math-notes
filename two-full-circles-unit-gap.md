# Full two-literal unit circles have a unit center-separation gap

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $F_a,F_b$ be closures of genuine open sets avoiding distance one, and assume their intersection contains no nontrivial circular arc. If the unit circles about two distinct centers are both contained in $F_a\cup F_b$, then the distance between the centers is **at least one**.

This strengthens the short-distance part of the circle obstruction without any regularity assumption on the support boundaries. At distance one the argument below does not give a contradiction.

## Proof

A point on either circle is relatively pure if it lies in exactly one of the two supports, and mixed otherwise. The pure parts of each color are relatively open and have dense union. At a transverse unit contact between two such circle sites, an open pure source arc of color $a$ precludes a target in $F_a$: approximate the latter by genuine points, and solve the unit equation on the source arc by strict near/far bracketing. No genuine site can be unit from its own closed support, by approximation and translation. The same holds for $b$. Thus a pure source forces the opposite pure target. In particular shifting a bearing on one circle by $\kappa=\pi/3$ reverses pure color, since the unit chord is transverse.

Among all connected open pure arcs of either color on either circle, take a longest one. A maximum exists since the component lengths sum to at most $4\pi$ and some are positive. Its length is at most $\kappa$, since otherwise the arc would contain a pair of bearings separated by $\kappa$. Normalize the center of the chosen circle to zero and the other to $q=(d,0)$. Assume $0<d<1$. Shift the arc by a multiple of $\kappa$ so its midpoint lies in $[-\kappa/2,\kappa/2]$. It remains a pure arc of the same length. Its interval $I=(\alpha,\beta)$ now lies in $[-\kappa,\kappa]$.

Write $u_t=(\cos t,\sin t)$, $D(t)=|u_t-q|^2=1+d^2-2d\cos t$, and let $\theta(t)=\arg(u_t-q)$ be the continuous lift with $\theta(0)=0$. The two unit neighbors of $u_t$ on the second circle have bearings
$
                 s_\pm(t)=\theta(t)\pm\arccos(\sqrt{D(t)}/2).
$
Since $0<1-d\le\sqrt D\le 1+d<2$, both branches exist and are transverse at the second circle. A tangency at the first would put $0$ or $2u_t$ on the second circle, impossible since $d<1$ and $|2u_t-q|\ge2-d>1$. In particular both maps are strictly increasing: their derivatives cannot vanish by the transverse unit equation, and at zero both equal $1/(1-d)$. Their lifts increase by $2\pi$ over one full period since $q$ lies inside the first circle. The two images of $I$ are therefore pure arcs of the opposite color with lengths $s_\pm(\beta)-s_\pm(\alpha)$.

If $\alpha\le0\le\beta$, then
$
          \theta(\beta)-\theta(\alpha)>\beta-\alpha.
$
Indeed $\theta(t)-t=\arg(1-d e^{-it})$ has the strict sign of $t$ for $0<|t|\le\kappa$, and vanishes at zero. The left side is the mean of the two image lengths. At least one image is strictly longer than the chosen arc.

Otherwise, by reflecting the picture if necessary, $0<t\le\kappa$ on $I$. With $c=\cos t$,
$
 s_-'(t)-1
   =d\left(\frac{c-d}{D}+\frac{\sin t}{\sqrt{D(4-D)}}\right)>0.
$
For $c\ge d$ this is immediate. For $c<d$ square the positive quantities to compare: the needed difference is
$
 D\sin^2t-(d-c)^2(4-D)=D^2-4(d-c)^2>0,
 \qquad D-2(d-c)=(1-d)(1-d+2c)>0.
$
Here $c\ge1/2$. Again one image is strictly longer. Both conclusions contradict maximality, proving the separation gap.
