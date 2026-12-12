# A unit gap with one missing angular sector on one circle

Let $F=\overline O$ for an open set $O$ avoiding unit distance. Suppose that about $q$ there is an alternating bit for $F$, as in [the one-hue unit gap](one-alternating-hue-unit-gap.md). Precisely, the locally constant bit on a dense open angular set invariant under $60^\circ$ rotation flips at every such step, and every positive bit puts the corresponding unit-circle point in $F$. Suppose about $p$ there is a bit with these same properties, except that the implication to $F$ may fail **in one angular sector of width $60^\circ$**. It does not matter how many gaps there are within that sector.

**Theorem.** If $p\ne q$, then $|p-q|\ge1$. No implication is assumed at a zero bit. Only one circle is allowed the defect.

Use degrees throughout (derivative calculations use radians for both variables). As in the one-hue proof, take the closed angular closures of the two bit sets and use the exclusive parts as open pure bits. These contain the respective original open sets, are swapped by a $60^\circ$ shift, and each component has width at most $60^\circ$. Pure ones on the good part of either circle put the corresponding points in $F$, by closedness. Whenever a whole open arc is disjoint from $F$, its interior away from the closed exceptional sector is pure zero: such an open part misses the closure of the positive bits. In discussing whether open intervals meet the sector we can take its **interior**, since an intersection confined to just a boundary point is impossible for an open interval meeting a closed sector but not its interior.

## 1. Two angular maps and width inequalities

Suppose $p=0,\ q=(d,0)$, $0<d<1$. Write $e_t=(\cos t,\sin t)$, $D=1+d^2-2d\cos t$, $\phi(t)=\arg(e_t-q)$, with continuous lift $\phi(0)=0$. Write
$$
 U(t)=\phi(t)-\arccos(\sqrt D/2),\qquad
 V(t)=\phi(t)+\arccos(\sqrt D/2)=-U(-t).
$$
These are the two transverse unit contacts on the circle at $q$ of the point $e_t$ on the circle at $p$. Conversely, the unit contacts of $q-e_t$ on the circle at $p$ have bearings $180+U(t),180+V(t)$. Both maps are strictly increasing and
$$
 t-180<U(t)<t<V(t)<t+180,\qquad U^{-1}(y)=180-U(180-y).
$$
Indeed $e_t$ is strictly within distance one of $e_t-q$, giving the ordering. Reversing a contact and reflecting gives the inverse formula, also seen directly by substituting $y=U(t)$ in the reversed contact equation and using the ordering. For monotonicity, set $A=1-d^2,\ B=D(4-D)$. Then
$$
 U'(t)=\frac{1-d\cos t}{D}+\frac{d\sin t}{\sqrt B}
      =\frac12+\frac A{2D}+\frac{d\sin t}{\sqrt B}.
$$
The first term in the first form dominates the absolute value of the second since $4(1-d\cos t)^2-D^2>0$. We will also use
$$
                     U(t)>t-60\quad(30\le t\le180).
$$
Here $e_t-e_{t-60}=e_{t+60}$ is more than one from $q$; the candidate $t-60$ lies below $\phi(t)$ and less than a half-turn below it, since $0\le\phi(t)-t<90$ on this range.

For an open interval $J$, let $\Delta U(J)$ denote its image width. All occurrences of $c\pm J$ denote translated or reflected intervals with their endpoints put in increasing order. The following comparisons are for intervals $T$ of positive width at most 60 with midpoint $c$:
$$
\begin{array}{ll}
 \Delta U(T)>\Delta U(180-T), & -90<c<90, \tag{1}\\[1mm]
 \max\{\Delta U(T-120),\Delta V(T-120)\}>\Delta U(180-T),
                 &0\le c<150, \tag{2}\\[1mm]
 \Delta U(T+120)>\Delta U(180-T),
                 &-90<c\le0 . \tag{3}
\end{array}
$$
Here are detailed proofs.

**(1).** $U'(t)>U'(180-t)$ when $|t|<90$. Write $D_\mp=1+d^2\mp2d\cos t,\ B_\mp=D_\mp(4-D_\mp)$. The difference of the derivatives is
$$
 \frac{2dA\cos t}{D_-D_+}\left(1+
 \frac{4d\sin t\,D_-D_+}{\sqrt{B_-B_+}(\sqrt{B_-}+\sqrt{B_+})}\right).
$$
The fraction inside the parentheses has absolute value less than one, since $B_\pm>D_-D_+=A^2+4d^2\sin^2t$. Integrate, cancelling any overhang by reflection across $90$ or $-90$, to get (1).

**Auxiliary derivative facts.** We claim
$$
 U'\text{ decreases strictly on }[30,180],\qquad
 U'(t)>U'(60-t)\ (0\le t<30),\qquad
 U'(t)>U'(t+60)\ (0\le t\le150).                       \tag{4}
$$
With $z=\cos t,\ s=\sin t$,
$$
 U''(t)=dA\left[-s/D^2+
       ((3+d^2)z-2d(1+z^2))/B^{3/2}\right].
$$
Write $K=(3+d^2)z-2d(1+z^2)=(2+D)z-2d$. For $z\le0$ on $[30,180]$ the sign is immediate. For $1/2\le z\le\sqrt3/2$, $D\le1,\ K<3z$, hence $K\sqrt D/(4-D)^{3/2}<z/\sqrt3\le s$. For $0<z\le1/2$, $D\le2$ gives the bound $<3z/2<s$. The sign is also negative whenever $0<t<90,\ z\le d$, since $K\le zD,\ D\le2(1-z)$, giving the bound $\le z(1-z)^{3/2}<s$.

For the second comparison of (4) this last observation suffices if $d\ge\cos t$. Otherwise compare the displayed formula for $U'$ at $t,60-t$, with corresponding $D_1<D_2<1$. We have $D_1\le A$, and $\sin(60-t)-\sin t=\sqrt3(\cos t-\cos(60-t))$. The difference is at least
$$
 d(\cos t-\cos(60-t))\left(\frac A{D_1D_2}
                   -\frac{\sqrt3}{\sqrt{D_2(4-D_2)}}\right)>0.
$$
The third comparison follows from the first two up to 120. For $120\le t\le150$, use $U'(t+60)\le U'(300-t)\le U'(t)$; at least one comparison is strict, by reflection of the sine and by monotonicity respectively.

**A centered width comparison.** For $0<u\le30$,
$$
          \Delta U((-u,u))>\Delta U((60-u,60+u)).         \tag{5}
$$
For a direct proof put $r=|e_u-q|<1,\ \theta=\phi(u)$, so the left side is $2\theta$. Identify plane vectors with complex numbers. Equality would give the same angle
$$
                 w=U(60\pm u)-60\mp\theta
$$
in both choices of sign. Its unit vector would have to be at unit distance from both $r+d e_{60\mp\theta}$, by rotating the contact equations. The two intersections are
$$
      r-r e_{60},\qquad r+(r+2d\cos\theta)e_{60},
$$
using $r^2+d^2+2rd\cos\theta=1$. The first has modulus $r<1$. The second has argument in $(0,60)$ since $r+2d\cos\theta=(1-d^2)/r>0$. But the plus-sign expression for $w$ is in $(-180,0)$: use $u<U(60+u)<60+u,\ u<\theta<u+90$. Hence equality is impossible. The sign follows by continuity in $d$ and letting $d\uparrow1$, when $U(t)\to t$ for $0<t<180$ and $\theta\to90+u/2$.

**(2) and (3).** For (2) put $J=T-120$. If its midpoint is nonpositive, put $K=-J$, so the midpoint of $K$ is in $[0,120]$. Compare $\Delta V(J)=\Delta U(K)$ with $\Delta U(60+K)$ by (4) on the positive part, using (5) first on a symmetric piece if $K$ extends below zero. If the midpoint of $J$ is in $(0,30)$, compare $\Delta U(J)$ with $\Delta U(60-J)$. Again remove a symmetric piece by (5) if necessary. On the remaining interval in $[0,60]$ the midpoint is at most 30, so integrate the second comparison in (4), cancelling any overhang across 30. This gives strictness unless the remaining midpoint is exactly 30, in which case a symmetric piece already gave strictness. For (3) compare $U'(120+t)$ with $U'(180-t)$ on $-120<t<30$. For $t\le0$, (4) compares the first with $U'(180+t)$, which dominates the second by reflection. For $t>0$ use decrease on $[30,180]$. This proves all the width claims.

## 2. The sector must meet certain images

Take the longest pure positive arc **at $q$ only**, of width $L>0$. Such a maximum exists by finite total angular length, and $L\le60$. Its width dominates pure zero widths at $q$ as well, by the bit flip. Rotate the arc by a multiple of 120 without changing the bit, and reflect coordinates if necessary, to write its points as $q-e_t,\ t\in I=(a,b)$, with midpoint $m\in[0,60]$. Then $-30\le a<b\le90$. Denote the exceptional sector **minus 180** by $H$; all sector meetings below are modulo 360, with open intervals.

For each $j\in\{0,120,-120\}$, write $T=U(I+j)$. All bearings $180+T$ at $p$ miss $F$: the corresponding contacts on the open $F$-arc at $q$ are transverse, so distances to it strictly straddle one, impossible for a closed hue point by genuine approximation. The same holds for $V$ in place of $U$. In particular outside $H$, each such $T$ gives pure zeros at the actual bearings $180+T$.

For the $U$-image, if $H$ misses $T$, then $T$ has width at most 60. Whenever $H$ also misses $T+k$ for an odd multiple $k$ of 60, the whole arc $180+T+k$ is pure positive in $F$ at $p$. Both its contact images at $q$ must then be pure zeros of width at most $L=\Delta U(180-T)$, by the inverse formula. Thus (1)–(3) give these two rules, with $c$ the midpoint of $T$:
* If $-90<c<90$, **$H$ meets $T$**. Otherwise (1) requires $H$ to meet $T+180$, and (2) or (3) requires it to meet $T+60$ or $T-60$, respectively. Those two open intervals are shifted by 120 and have width at most 60, so a single open sector of width 60 cannot meet both.
* If $0\le c<150$, **$H$ meets $T$ or $T+60$** by (2).

For $T=V(I+j)$ reflect the preceding assertions: the first is unchanged, and the second says that for $-150<c\le0$, $H$ meets $T$ or $T-60$. In addition, the positive-center second rule holds unchanged for $V$ when $90\le c<150$. Indeed if $H$ misses $T$ then $T\subset(60,180)$, and the inverse width $L=\Delta V(180-T)$ is no larger than $\Delta U(180-T)$, by the sign of the sine in the derivative formula. So (2) still forces a meeting with $T+60$.

## 3. The near and far images

Write $x=U(a), X=U(b), y=V(a), Y=V(b)$. The midpoint of $(x,X)$ is strictly between $-90,90$: $X<90$, and $U(a)+U(b)\ge U(-b)+U(b)>-180$. Thus $H$ meets it. Choose a lift $H=(s,s+60)$ meeting it. Then
$$
                         x-60<s\le x+60.                     \tag{6}
$$
Indeed $s>x-60$ by the meeting; any initial piece left before $s$ has to be pure zero of width at most 60. This last argument uses that the image width is less than 300, so only one lifted sector can meet it. In fact $U(-90)>-180$ by the inverse formula, hence both near image widths are less than 270.

Now $120<y-x<180$ since $|a|\le60$ and $D(a)<1$. Consequently $H$ cannot meet $(y,Y)$, as its meeting would give the analogous (6) for $y$ modulo 360, incompatible with (6). In particular $Y-y\le60$. It cannot meet $(y,Y)+60$ either: this would require $s\in(y,Y+60)\subset(x+120,x+300)$ modulo 360. Since $V(a)+V(b)\ge V(-b)+V(b)>0$, the sector rules for $V$ imply
$$
            (y+Y)/2\ge150,\quad y>120,\quad a>0,\quad
                 x>-60,\quad -120<s<120.                   \tag{7}
$$
Here $Y\le V(90)<180$ and $V(0)<90$.

Put $A_0=a,\ B_0=120-b$, so $0<A_0\le B_0,\ 60\le A_0+B_0<120$. Consider $T_-=V(I-120)=(-U(120-a),-U(120-b))$. Both arguments of $U$ are between 30 and 120; using $t-60<U(t)<t$ there and $a+b\le120$, its midpoint is in $(-120,0)$. The reflected sector rule forces $H$ to meet $T_-$ or $T_--60$. Both intervals are in $(-180,30)$, so (7) leaves no wraparound. Thus
$$
                s<-U(B_0),\qquad x+U(B_0)<60.                \tag{8}
$$

For the far image $T_+=U(I+120)=(w,W)$, we have
$$
 w=U(120+A_0),\quad W=U(240-B_0),\quad
 w+U(B_0)> A_0+B_0\ge60,\quad W<180.
$$
The last bound follows from $U^{-1}(180)=180-U(0)>240$. By (7)–(8), neither $T_+$ nor $T_++60$ meets $H$, with no wraparound, since $s+60<w$ and $s>-120$. Hence $(w+W)/2\ge150$, so $w>120,\ W>150$.

The other far image $V(I+120)$, modulo 360, is $(-W',-w')$ with $w'=U(120+B_0)\ge w,\ W'=U(240-A_0)\ge W,\ W'<180$. It too misses $H$, since $s>-120,\ s+60<w<180$. Both far images therefore give pure zeros at $p$ after adding 180. They must not overlap under a relative shift by an odd number of steps. In particular $(w,W)$ misses $(300-W',300-w')$. Since $W+W'>300$, it follows that
$$
                         w+w'\ge300.                        \tag{9}
$$

## 4. The incompatible orders

Let $v=w-120$, so $0<v<A_0\le60$, and put $\delta(t)=t-U(t)$. We claim
$$
                    U(120+x)-120>U(v).                    \tag{10}
$$
First $\delta(v)>\delta(A_0)$: $U'(t)>1$ for $0<t\le90$ by the [one-hue expansion calculation](one-alternating-hue-unit-gap.md). Next put $c=\delta(120+A_0)=A_0-v\in(0,60)$; then
$$
                         \delta(120+x)<c .
$$
Indeed for $t_1=120+x<t_2=120+A_0$ the vectors $e_{t_i}-e_{t_i-c}$ have the same length $2\sin(c/2)$, with angles $\lambda_i=t_i+90-c/2$. We have $180<\lambda_2<270$ (allow $270$ as an upper bound) and $\lambda_1+\lambda_2=420+x+v>360$ by (7). Therefore $\cos\lambda_1<\cos\lambda_2$, so the first vector is farther from $q$ than the second, which is at distance one. Since $60<t_1<180$, the angle $t_1-c$ lies below $\phi(t_1)$ by less than a half-turn. Thus $U(t_1)>t_1-c$, proving the inequality. We obtain
$$
             U(120+x)-120>x-c=v-\delta(A_0)>v-\delta(v)=U(v).
$$

Finally (8) gives $B_0<U^{-1}(60-x)=180-U(120+x)$. By (10),
$$
 w'=U(120+B_0)< U(180-U(v))=180-v .
$$
This contradicts (9) since $w=120+v$, proving the theorem.

The argument is specific to **one** defective circle and uses no numerical bound or enumeration. Two defective circles, even if their missing sectors are small, are not a consequence of this proof.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
