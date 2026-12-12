# Same-phase alternators are more than √3 apart

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Let $F=\overline O$ for an open set avoiding distance one. Suppose two **distinct** centers $q,r$ have the same alternating bit at generic absolute bearings: on a dense open angular set invariant under shift by $\kappa=\pi/3$, a locally constant bit $h$ obeys
$$
 h(t+\kappa)=1-h(t),\qquad
 h(t)=1\Longrightarrow q+e_t,\ r+e_t\in F,\quad e_t=(\cos t,\sin t).
$$
The zero bit need not mean absence. Then
$$
                                  |q-r|>\sqrt3 .
$$
In particular, if $q,r$ are two distinct unit neighbors of a center $p$, and one hue alternates at **all three** sites, their bearings from $p$ must be more than $120^\circ$ apart. Thus there are at most two such unit neighbors of $p$.

## 1. Every three-summand transfer preserves the bit

The [one-alternator gap](one-alternating-hue-unit-gap.md) handles distances less than one. At unit separation two centers alternating a common hue have opposite bits at generic absolute bearings: two ones give a transverse unit contact except at two parallel directions, and shifting both by $\pi$ excludes two zeros. This handles distance one here and proves the common phase of the two neighbors in the corollary. We use the elementary noncontact rule that two $F$-arcs cannot have a unit incidence transverse to either arc at an interior point: approximate the other point in $O$ and retain strict unit-distance brackets on the arc.

Suppose $q=0,\ r=(d,0)$, $1<d\le\sqrt3$. Identify vectors with complex numbers. For angles $t,s$ in the generic set satisfying
$$
                                |d-e_t-e_s|=1,
$$
we must have $h(t)=h(s)$. Otherwise a one at $t$ and zero at $s$ give a unit contact between interior $F$-arcs at $q+e_t$ and $r-e_s$. Interchange $t,s$ for the other ordering. Transversality can fail at both only if the unit vectors $e_t,e_s,d-e_t-e_s$ are collinear, which forces $d=1$ or 3.

Take the interiors of the closures of the two open bit sets as the pure sets. They are disjoint, contain their respective generic bit sets and swap under $\kappa$. A longest pure component among either bit exists by positive and finite total length, and has length $2z\le\kappa$. Rotate its angles by multiples of $\kappa$, and reflect the coordinates across the line of centers if needed, so its midpoint $m$ satisfies $0\le m\le\kappa/2$. We can still use any shift of this whole interval by a multiple of $\kappa$, with the corresponding bit.

Write
$$
 D(t)=1+d^2-2d\cos t,\quad
 T=\arccos\frac{d^2-3}{2d}\in[\pi/2,\pi),\quad
 f_\pm(t)=\arg(d-e_t)\ \pm\arccos(\sqrt{D(t)}/2),\qquad |t|\le T .
$$
The argument is the continuous principal one since $d>1$. Both real-valued branches are continuous, in $(-\pi,\pi)$, and satisfy the transfer equation. Neither is constant on any interval, since a constant second summand would leave a fixed vector at distance one to an entire unit arc, forcing $d=1$. Thus generic source and target angles occur simultaneously densely on each nondegenerate source interval. It follows that the entire image of any closed subinterval of a pure component's closure in $[-T,T]$ lies in the closure of **the same bit set**, by continuity. Its length cannot exceed $2z$, since its interior is pure. The same holds for the union of both images when they meet at $T$. We will contradict this, with one borderline case handled separately.

## 2. A central interval

Put
$$
 \tau=\arccos\frac{d^2+3}{4d}\in(0,\kappa/2],\qquad
 \alpha=\arccos\frac{d-1}{2}\in(\kappa,\pi/2).
$$
First suppose $m\le\tau$. Put $l=m-z,\ u=m+z$; these are strictly inside $(-T,T)$. We claim
$$
                              f_+(l)-f_+(u)>2z
$$
unless $d=\sqrt3,\ z=\kappa/2,\ m=0$.

For $d<\sqrt3$, at $m=0$ the difference is $2\arctan(\sin z/(d-\cos z))>2z$, since $d<2\cos z$. To see why equality cannot intervene on increasing $m$, put $c=\cos z$. We have
$$
 |d-e_l-e_u|^2-1=d^2+4c^2-4dc\cos m-1
                       \le (1-c)(d^2-1-4c)<0.
$$
Thus $f_+(l)>u$: the angle $u\in(0,\pi/3]$ lies strictly between the two solutions for the second summand. If equality in the claim held, set
$$
                   H=(l+f_+(l))/2=(u+f_+(u))/2.
$$
Then $0\le m<H<\pi$ and $0<H-m=(f_+(l)-u)/2<\pi/2$. Each of $X=\cos(l-H),\cos(u-H)$ solves
$$
                      4X^2-4d\cos H\,X+d^2-1=0,
$$
by factoring $e_t+e_{f_+(t)}=2\cos(t-H)e_H$. The roots are distinct since $z>0$ and $0<H-m<\pi/2$. Their sum would give
$$
                         2c\cos(H-m)=d\cos H,
$$
impossible because $2c\ge\sqrt3\ge d$ and $\cos(H-m)>0$ is at least $\cos H$, strictly larger if $m>0$. This proves the strict result for $d<\sqrt3$.

At $d=\sqrt3$ take limits from below, using $m'=\min(m,\tau(d'))$ for $d'\uparrow\sqrt3$, to obtain the weak inequality. The same root argument excludes equality except when $m=0,z=\kappa/2$. In that exceptional case the pure arc contains 0 and $\alpha-\kappa$, because $0<\alpha-\kappa<\kappa/2$, and hence its opposite bit is pure at $\alpha$. But $f_+(0)=\alpha$, contradicting the transfer into the closure of the same bit set.

## 3. An outer interval

For the remaining case $m>\tau$ choose a shifted interval of midpoint $M$ (allow reflecting coordinates again). With $d_0=(\sqrt{13}-1)/2$, so $d_0^2+d_0=3$, choose
$$
 M=2\kappa-m\quad(d\le d_0),\qquad
 M=\kappa+m\quad(d>d_0).
$$
In both cases $M>\alpha$. In the first $M\ge\pi/2$. In the second, $\tau(d)$ increases and $\alpha(d)$ decreases on this range, and
$\cos(\kappa+\tau(d_0))=(d_0-1)/4<(d_0-1)/2=\cos\alpha(d_0)$.
The first interval is obtained by shifting by $-2\kappa$ then reflecting. Equivalently use the reflected image branches, as the equation is reflection invariant.

Write $l=M-z,\ u=M+z$. In both cases $0<l<T$ and in fact $D(l)<4\cos^2 z$. For $d\le d_0$,
$$
 D(l)\le1+d_0^2-2d_0\cos(2\kappa-z)
       =4-d_0(1-\cos z)-\sqrt3\,d_0\sin z
       <4-4\sin^2 z
$$
since $4\sin z\le2<\sqrt3\,d_0$. For $d>d_0$, use $l\le\pi/2-z$ and
$$
 D(l)\le 1+d^2-2d\sin z < 4-4\sin^2 z
$$
since $d^2\le3$ and $d>2\sin z$. If $u\ge T$, the two branches on $[l,T]$ meet at $T$ in the output and their union spans at least $2\arccos(\sqrt{D(l)}/2)>2z$, impossible.

It remains that $u<T$. We claim $f_-(u)-f_-(l)>2z$. This holds for sufficiently small positive half-length at the same midpoint $M$, since
$$
 f_-'(M)-1=-\frac{d(d-\cos M)}{D(M)}
       +\frac{d\sin M}{\sqrt{D(M)(4-D(M))}}>0 .
$$
Indeed, after squaring the positive terms the comparison reduces to
$D(M)-2(d-\cos M)=(d-1)(d-1-2\cos M)>0$.
Equality at any intervening positive half-length would imply
$f_-(l)-l=f_-(u)-u=g$, where $l,u$ now denote the corresponding endpoints. The vectors $(1+e_g)e_l,(1+e_g)e_u$ both have distance one from $d$, and $1+e_g\ne0$ since $d\ne1$. Their real parts are equal, forcing $l+u+g=0\pmod {2\pi}$, so $e_{f_-(l)}=e_{-u}$. Yet with $z$ denoting this positive half-length,
$$
                  |d-e_l-e_{-u}|^2=d^2+4\cos^2 M-4d\cos M\cos z>1 .
$$
For $\cos M\le0$ this is immediate; otherwise $2\cos M<d-1$ gives the strict inequality already with $\cos z$ replaced by 1. This contradiction proves the claim by continuity and finishes the gap proof.

The argument uses only the one open hue, its unit avoidance and the common angular phase. It does not require admissible palette profiles or minimality.
