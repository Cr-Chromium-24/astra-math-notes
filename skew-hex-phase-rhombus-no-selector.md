# A whole two-parameter phase rhombus excludes every skew hex stock selector

This strengthens the independent exact fixed-phase theorem. It uses no sampling, no periodicity of the selector, and no ternary prescription. We fix the abscissa gap between A and B and the stock hue rows. The theorem excludes the open two-dimensional phase rhombus below, not all phases or other labelings.

## 1. The cover and literal scope

In coordinates $(a,b)$ representing physical $(a+b e^{i\pi/3})/2$, put $Q(a,b)=a^2+ab+b^2$; unit distance is $Q=4$. The stocks are open copies of $\max(|a|,|b|,|a+b|)<1$ at
$$
A_{ij}=(2i,2j),\qquad B_{ij}=(1+2i,2j),\qquad
C_{ij}=(c+2i,1+d+2j).
$$
In parity order $(0,0),(0,1),(1,0),(1,1)$ the three hue rows are $0123,2345,1045$. We prove impossibility for every
$$
0<c<1,\qquad 0<e=c+d<1.
$$
An ordinary selector assigns an offered hue at each point of the strict open chart domain and separates all unit pairs within it. A weak measurable selector need only satisfy the offered hues a.e. and avoid a.e. monochromatic unit pairs in the translation-angle measure. The domain omits the tile boundaries of all three stocks; an ordinary or weak construction including the seams would restrict to one here. A and B together already cover the complement of their seams: for an ordinate row $|b-2j|<1$, their combined integer abscissae intersect the allowed open interval of length $2-|b-2j|>1$. Every placement used below is in an open constant-list neighborhood. In particular it avoids all relevant actual tile boundaries, without assuming any common rational mesh for this phase family.

## 2. The two complementary ribbon traps

Write $w=1-\max(c,e)>0$, and
$$
T_0=\{(-r,-1-t): r,t>0,\ r+t<w\},\qquad T_1=T_0+(0,2).
$$
The only offers on $T_0$ are $1_A,0_C$. For A at $(0,-2)$, the three coordinates relative to the center all lie strictly in $(-1,1)$. The possible B center at $(-1,-2)$ fails the sum test since $2-r-t>1$, and the center at $(1,-2)$ fails the abscissa test. For C at $(c,-1+d)$, the abscissa and sum relative to its center are $-c-r$ and $-e-r-t$, both in $(-1,0)$. Its ordinate $-t-d$ is in $(-1,1)$: if $d\ge0$ then $t+d<1-c$, and if $d<0$, $\lvert t+d\rvert\le\max(t,|d|)<1$. Thus the raw lists on $T_0,T_1$ are both $\{0,1\}$, with native roles swapped by the exact vertical translation $(0,2)$.

Every point of $T_0$ has an actual unit neighbor in $T_1$. Indeed from $(-r,-1-t)$ the corner $(0,1)$ of $\overline T_1$ is strictly far, and $(0,1-w)$ is strictly near because its two positive displacement coordinates sum to $2-w+r+t<2$. Similarly, from $(-r,1-t)\in T_1$ the corner $(0,-1)$ is near (displacement signs opposite, magnitudes below two) and $(0,-1-w)$ is far: $D=2+w-t>2+r$, so $Q(-r,D)=(D-r)^2+rD>4$. Move the comparison witnesses inside the opposite triangle and interpolate.

The bipartite unit graph on these two open triangles is connected. At a given point there is an open arc of unit neighbors in the other triangle. Choose two nonparallel displacements $u,v$ into that triangle and consider the returning four-step walk $u,-u,v,-v$. Vary the directions of the second and fourth steps independently, holding the first and third fixed. Strict memberships are preserved nearby, and the endpoint derivative has rank two, given by the two independent circle tangents. The inverse function theorem gives a neighborhood of the start in its finite-walk component. Each triangle is therefore partitioned into relatively open graph components; connectedness of the triangle and existence of one joining edge make the graph across the two triangles connected. So one forced 0 site inside $T_1$ forces the whole $T_0$ to hue 1.

The half-turn $J(a,b)=(3,2)-(a,b)$ exchanges A and B, transfers $(c,d)$ to $(1-c,-d)$ and $(c,e)$ to $(1-c,1-e)$, and relabels all stocks by $(05)(14)(23)$. This follows from $A_{ij}\mapsto B_{1-i,1-j}$, $B_{ij}\mapsto A_{1-i,1-j}$, $C_{ij}\mapsto C_{1-i,-j}$ with the transformed phase. Applying the preceding argument and the pin below to the transformed admissible phase, then transporting its theorem back, forces all points of
$$
R=\operatorname{int}\operatorname{conv}\{(-1,-1),(-1+m,-1),(-1,-1+m)\},\qquad m=\min(c,e)>0,
$$
to hue 4. Indeed $R=J(T_0^{\rm transformed})+(-4,-4)$, and the transformed ribbon's width is $m$.

## 3. Two A-only source regions and the phase pin

Set $s=a+b$. The following open convex polygons belong solely to A at $(0,0)$:
$$
\begin{aligned}
U_R&=\{c-1<a<0,\quad 0<s<e,\quad d<b<1\},\\
U_L&=\{-1<a<c-1,\quad e<s<1,\quad d<b<1\}\qquad(d<0\text{ only}).
\end{aligned}
$$
In both, $b=s-a>0$, and all A inequalities hold; B at $(1,0)$ fails the abscissa test and B at $(-1,0)$ fails the sum test. Because $d<b<1<2+d$ (with the strict $b<1=2+d$ limit unnecessary since $d>-1$), the only C ordinate row is centered at $1+d$. In $U_R$, its abscissa candidate is $c$, but the lower sum threshold $s>e$ fails. In $U_L$, its abscissa candidate is $c-2$, but the upper sum threshold $s<e$ fails. Thus translates of each entire polygon by an A center are geometric A-only unary sets with that center's hue.

We give a near/far comparison for a point of $T_1$ to one of $U_R+(0,2), U_L+(0,2)$, both of hue 1.

* If $d\ge0$, the closure of $U_R$ contains the lower point $L=(-d,d)$ and the upper point $F=(e-1,1)$. The lower meets $s=0$, the upper meets $s=e$; $c-1<-d\le0$ and $c-1\le e-1<0$. Both are approachable from this same open polygon (the defining half-planes have a common strict point). At $p_*=(0,e)\in\overline T_1$, the displacement to $L+(0,2)$ is $(-d,2-c)$, which is near by opposite signs and magnitudes below two. The displacement to $F+(0,2)$ is $(-w,2+w)$, and $Q=4+2w+w^2>4$. These strict inequalities persist for $p$ slightly inside $T_1$.
* If $d<0$, the closure of $U_R$ contains $(0,0)$ and the hinge $M=(c-1,1+d)$. The closure of $U_L$ contains $M$ and $N=(c-1,1)$, since their sums are $e$ and $c>e$. With $p_*=(0,c)\in\overline T_1$, $(0,2)$ is near, and $N+(0,2)$ is far with displacement $(-w,2+w)$. If the hinge $M+(0,2)$ is far, use $U_R$; if it is near, use $U_L$. If it is exactly at unit distance, move $p_*$ to $p_\eta=(-\eta,c+2\eta)\in T_1$ for small positive $\eta$. With $k=3+d-c>0$, the moved hinge displacement is $(-w+\eta,k-2\eta)$; the derivative of its $Q$ at zero is $-3k<0$, so the hinge becomes strictly near and $U_L$ works. The far inequality persists.

In each case approximate the chosen near/far comparison points inside the *same* geometric A1-only polygon and interpolate inside it. The resulting actual hue-1 neighbor pins the $T_1$ site to hue 0. This completes the proofs of both forced ribbons.

## 4. Strong gate meets the opposite forced ribbon

Take $\epsilon>0$ sufficiently small, and define
$$
s_\epsilon=(-1+4\epsilon,1-\epsilon),\qquad
q_\epsilon=(1+u,-1+\epsilon),\qquad
u=4\epsilon-2+
\frac{2-2\epsilon+\sqrt{16-3(-2+2\epsilon)^2}}2.
$$
Then $Q(q_\epsilon-s_\epsilon)=4$ by the quadratic formula. The displayed positive root for the displacement abscissa is larger than 2 for all sufficiently small positive $\epsilon$ (already $Q(2,-2+2\epsilon)=4-4\epsilon+4\epsilon^2<4$). In particular $u>0$, and $u\to0$.

The raw list on $q_\epsilon$ is $\{2_B,0_C\}$. B at $(1,0)$ passes for small $\epsilon$ since the ordinate and sum rise above $-1$, and A at $(2,0)$ fails the sum test. C at $(c,-1+d)$ passes since the limiting relative abscissa, ordinate and sum are $1-c,-d,1-e$, all in $(-1,1)$. Similarly $s_\epsilon$ has exactly the raw list $\{0_A,4_C\}$: its abscissa and ordinate are inside the A0 hex and its sum $3\epsilon>0$ makes B at $(-1,0)$ fail. For C at $(c-2,1+d)$, its limiting relative coordinates and sum are again $1-c,-d,1-e$, all strictly inside.

The point $q_\epsilon$ is forced to 0 by an A2-only unit neighbor, found inside one of the translates $U_R+(2,0),U_L+(2,0)$. Use limit $q_*=(1,-1)$:
* If $d\ge0$, $L+(2,0)$ is near since its displacement from $q_*$ is $(1-d,1+d)$, with $Q=3+d^2<4$. $F+(2,0)$ is far since its displacement is $(e,2)$, with $Q>4$. Keep $\epsilon$ small and interpolate within $U_R+(2,0)$.
* If $d<0$, $(2,0)$ is near with $Q=3$, and $N+(2,0)=(1+c,1)$ is far with displacement $(c,2)$. Distinguish whether $M+(2,0)$ is strictly far or near from $q_*$ and use the right or left polygon, respectively. If exactly at unit distance, its displacement $(c,2+d)$ is positive in both coordinates and strictly decreases in each coordinate when moving $q_*$ to $q_\epsilon$. Thus $Q$ decreases strictly, and the left polygon works. The signs at the other endpoints persist by continuity.

As always, the inequalities at polygon closures extend to nearby interior points. Hence $q_\epsilon=0$ and the exact edge forces $s_\epsilon=4$. But $s_\epsilon$ has a unit neighbor in the forced hue-4 ribbon $R$. From the corner $(-1,-1)$, its displacement is $(4\epsilon,2-\epsilon)$ with $Q=4+4\epsilon+13\epsilon^2>4$. From $(-1,-1+m)$ the limiting squared $Q$-distance is $(2-m)^2<4$, hence strictly near for small $\epsilon$. Move both witnesses inside $R$, then interpolate to obtain the conflicting unit edge.

## 5. Precise ordinary and weak implications

The graph-connectedness phase pin is a finite-walk assertion for each selected ribbon target individually. The contradiction therefore uses a finite list framework: actual unit witnesses within the geometric A-only polygons, the exact gate edge, one actual unit endpoint in $R$, and a finite bipartite walk from that endpoint's transported preimage back to its unary phase pin. All selected points have open constant-list neighborhoods. The weak case follows by translating this finite framework by a common vector in a small disk. By local $L^1$ continuity of the fixed-shift overlap for each measurable hue, weak unit avoidance at a.e. angle implies that each fixed unit direction also has zero monochromatic area. The finitely many exact edge directions in the translated framework then all behave properly outside a union of null sets, and the list condition likewise holds outside a finite union of null sets. That is impossible for this finite framework. No assumption on behavior of hues on seams or on periods of the selector was used.

The inequalities in parameter space are strict. No claim is made for $c,e$ on the boundary of the rhombus, nor for different relative shifts of A and B.

For a concrete specialization with rational distance checks, see the [fixed phase $c=1/2$, $d=0$](skew-three-stock-no-selector.md).

---

AI-assisted working note, independently checked within the project and not peer reviewed. This excludes the specified stock family and not unrestricted six-colorings in the [Hadwiger–Nelson problem](https://github.com/openai/math/blob/main/lean/docs/158.md).
