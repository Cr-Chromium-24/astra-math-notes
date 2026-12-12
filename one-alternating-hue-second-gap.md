# A second distance gap for a single alternating hue

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

Let $F=\overline O$, where $O$ is an open subset of the plane avoiding distance one. An alternating center $p$ means that on a dense open set of angular parameters, invariant under the $60^\circ$ shift, there is a locally constant bit interchanged by that shift, and a 1-bit forces the point of the unit circle about $p$ into $F$. No converse is needed.

**Theorem.** For any two distinct alternating centers for this same $F$, their distance $d$ satisfies
$
              d=1\qquad\text{or}\qquad d>\rho ,
 \qquad \rho^4+2\rho^3-4\rho-2=0,\qquad
              1.2966<\rho<1.2967 .
$
Here $\rho$ is the unique positive root. The [previous unit gap](one-alternating-hue-unit-gap.md) gives $d\ge1$; we exclude the interval $1<d\le\rho$. We do not assert that $\rho$ is optimal.

In particular, in **any set of diameter at most $\rho$** there are at most two such centers. Indeed three would be pairwise unit apart. At two unit centers the same absolute generic bearing has opposite bits by transversality of translated arcs (two present bits are impossible, and a $60^\circ$ shift excludes two absent bits). Three bits cannot be pairwise opposite.

## 1. Pure arcs and coordinates

As in the unit-gap proof, take the relative closures of the two open phase sets on each angular circle. They cover the circle; their exclusive parts are disjoint open pure sets containing the original phases. The $60^\circ$ shift exchanges them. The pure 1 set lies in $F$ in spatial coordinates; the entire closure of the 1 phase does too. A point of one circle lying at unit distance from the interior of a pure 1 arc on the other, with this unit edge transverse to that arc, cannot belong to $F$: approximate it genuinely and solve the unit equation on the arc by strict brackets. Hence its angle is pure 0.

Work in complex coordinates with first center 0, second center $d$ on the real axis. Measure angles at each center relative to the direction **toward the other center**, so the two parameterizations are $u_t=e^{it}$ and $d-u_t$. Use degrees in angle bounds and radians in differentiation. Put $\kappa=\pi/3$, $R=e^{i\kappa}$. For the rest of the proof assume $1<d\le\rho$. That $\rho$ has the stated properties follows by the unique sign change in the polynomial's coefficients and direct rational substitution at the indicated bounds.

For $0\le x\le T$ put
$
 \begin{split}
   D&=1+d^2-2d\cos x,\qquad
   T=\arccos\frac{d^2-3}{2d},\\
   f_d(x)&=\arg(u_x-d)-\arccos(\sqrt D/2),
 \end{split}
$
taking the argument in $[\pi/2,\pi]$. Thus $0<D\le4$; $d+u_{f_d(x)}$ is at unit distance from $u_x$.

## 2. A forbidden pair of bearings

Define
$
 H(d)=\frac{d^6-3d^4+6d^2-2}{2d^3},\qquad
 t_0=\tfrac13\arccos H(d),\qquad
 t_* =2\arctan(1/32).
$
These satisfy $0\le t_0<t_*<4^\circ$. Indeed
$
 2d^3(H(d)-1)=(d-1)^2(d^4+2d^3-4d-2)
$
and $H$ on $d\ge1$ has minimum $4(\sqrt2-1)/2^{3/4}$ at $d=2^{1/4}$, by differentiation. This is greater than $0.985$, whereas $\cos(3t_*)=4c^3-3c<0.983$ for $c=\cos t_*=1023/1025$. These are strict algebraic comparisons; for example the fourth power of the minimum is $544-384\sqrt2$.

**Neither $t_0$ nor $-t_0$ is pure 1 at either center.** By reflection and exchange of centers take the first center, $t=t_0$, $s=f_d(t)$. If $t$ is pure 1, then so is $t+120^\circ$. Consider the following two points on the second circle:
$
                Y=d+u_s,\qquad Z=d+R u_s .
$
They are separated by $60^\circ$ there. At least one belongs to $F$ since the closures of the two phases cover the circle and are interchanged by this shift. Yet
$
                  |Y-u_t|=1,\qquad |Z-R^2u_t|=1,
$
both transverse to their source arcs, which will give a contradiction.

For the second identity put $w=u_t-d$, $B=dR^2+Ru_t$. Then
$
        u_s=(w-iw\sqrt{(4-D)/D})/2,\qquad
        |Z-R^2u_t|=|B-u_s|.
$
Using the real Euclidean dot product,
$
 B\cdot w=D/2+\sqrt3 d\sin t,\qquad B\cdot iw=\sqrt3(1-d^2)/2 .
$
It follows that
$
  2(|B-u_s|^2-1)
       =1+d^2+4d\cos t-\sqrt3(d^2-1)\sqrt{(4-D)/D}.
$
The two subtracted terms are positive and equal: the difference of their squares, multiplied by $D$, is
$
                  4(d^6-3d^4+6d^2-2-2d^3\cos(3t))=0.
$

For transversality a target on the second circle is not 0 since $d>1$; tangency to the first unit circle would require the target to be twice its source. If $Y=2u_t$, then $d^2+3-4d\cos t=0$. In fact this expression is negative. The quartic factor in $H(d)-1$ is increasing from $-3$ on $d\ge1$, so
$
 4d(1-\cos t)\le4d(1-H(d))\le6(d-1)^2/d^2<(d-1)(3-d).
$
The last strict inequality follows for $1<d<1.3$ since $6(d-1)/d^2\le 1.8/1.69<1.7$. For $Z$, we have $0<s<120^\circ$ as $0<D<1$ for $0\le t<4^\circ$, $d<1.3$. Thus
$
                 |Z|^2=1+d^2+2d\cos(s+\kappa)
                      \le1+d^2+d<4.
$
This proves both transverse contacts and the forbidden-bearing claim.

## 3. Expansion from the two rotated slots

We show that for each $d$ in the assumed interval one can take a number $A>30^\circ$ such that on
$
               120^\circ-A<x<120^\circ+t_0
$
the contact map is defined with $D<4$, satisfies $f_d(x)>x$, $f_d'(x)>1$, and
$
                       f_d(120^\circ+t_0)<120^\circ+A .         \tag{1}
$
Continuity at $T$ is understood if the upper endpoint equals $T$. For $0<x<T$ the map increases strictly with $d$ at fixed $x$, since its derivative in $d$ is
$
               \frac{\sin x}{D}
                      +\frac{d-\cos x}{\sqrt{D(4-D)}}>0.
$
At $d=1$ the same expression for the map gives $f_1(x)=x$. Also
$
 f_d'(x)-1
    =d\left(\frac{\cos x-d}{D}
              +\frac{\sin x}{\sqrt{D(4-D)}}\right)>0
                   \quad\text{if }\cos x<(d-1)/2 .
$
Indeed squaring the two positive quantities in the comparison reduces it to
$D^2-4(d-\cos x)^2>0$, and $D-2(d-\cos x)=(d-1)(d-1-2\cos x)$.

* For $1<d\le5/4$, choose $A$ just above $30^\circ$ so $\cos(120^\circ-A)<(d-1)/2$. The upper endpoint is below $120^\circ+t_*$. At $d=5/4,\ x=120^\circ+t_*$, writing $s_*=\sin t_*=64/1025$, we have
$
 D=1+d^2+d(c+\sqrt3 s_*)<3.95,\qquad
 |d+u_{150^\circ}-u_x|^2=
 \left(d+\frac{c-\sqrt3+\sqrt3s_*}{2}\right)^2+
 \left(\frac{1-\sqrt3 c+s_*}{2}\right)^2<0.99 .
$
Both follow even with $1.73205<\sqrt3<1.73206$. Thus $150^\circ$ lies strictly inside the arc of angles for which the target is nearer than one, whose lower endpoint is $f_d(x)$. Monotonicity in $x$ on the indicated range and in $d$ gives the desired upper bound.
* For $5/4\le d\le\rho$, take $A=36^\circ$. We have $\cos84^\circ<1/8$. Here $120^\circ<T<130^\circ$, and
$
             H(d)-\cos(3T)=\frac{(3d^2-5)^2}{2d^3}\ge0.
$
Therefore $t_0\le T-120^\circ$. At $T$ the contact map has value
$
                    f_d(T)=\arccos\left(-\frac{d^2+3}{4d}\right)
                         <156^\circ,
$
since $(d^2+3)/(4d)\le73/80<\cos24^\circ$. The elementary trigonometric bounds here follow for instance from $\sin x<x$ and $\cos x\ge 1-x^2/2$ in radians for $6^\circ$ and $24^\circ$, respectively, with the positive fourth-order correction at $24^\circ$ if needed (use $1-x^2/2+x^4/24-x^6/720$). This proves (1).

## 4. Maximality in a truncated window

Intersect the open pure 1 sets at both centers, using their respective local angles, with $(-A,A)$. These intersections cannot both be empty. The window has length greater than $60^\circ$; it contains two generic directions separated by $60^\circ$, whose bits differ. Choose a longest interval component among the two intersections, of positive length. A maximum exists by finite total length. Reflect the entire picture if needed so its midpoint is nonpositive; this does not change the hypotheses or the maximum. Write this interval as $I$.

If $I$ lies to the left of 0 its right endpoint is at most 0. If it straddles 0 then the forbidden-bearing result ensures its right endpoint is at most $t_0$. Thus
$
                        I\subset(-A,t_0).
$
Shift the source interval by $120^\circ$, retaining its pure 1 bit. By §3 the contacts from $x=120^\circ+t,\ t\in I$, are transverse to the source: $D<4$ gives a nonzero output-angle derivative of the implicit unit equation and $f_d'(x)>1$ then gives a nonzero source-angle derivative. Hence the physical target at absolute bearing $f_d(x)$ relative to the same axis is pure 0. In the other center's inward-facing coordinates this is angle $f_d(x)-180^\circ$. Adding $60^\circ$ makes
$
                            f_d(120^\circ+t)-120^\circ
$
pure 1 at that center. The displayed image stays in $(-A,A)$ since $f_d(x)>x$ and (1) holds. But its length is strictly larger than that of $I$ by the derivative bound. This contradicts maximality and proves the theorem.
