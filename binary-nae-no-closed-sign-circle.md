# A full circle cannot lie in one closed phase of a binary NAE coloring

*Research note, 12 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked with GPT‑6.3 Astra Ultra; not peer reviewed.*

Let a measurable binary partition of the plane avoid monochromatic unit equilateral triangles at almost every rigid pose (NAE, meaning “not all equal”). Let $U_+,U_-$ be its maximal genuine pure opens, supplied by [symmetry-free binary NAE regularization](arbitrary-measurable-binary-nae-genuine-opens.md), and put $F_\sigma=\overline{U_\sigma}$. Thus the opens are conull in union, $F_+\cup F_-=\mathbb R^2$, and three genuine points of one sign cannot form an exact unit triangle (their open margins would give positive pose measure).

**Theorem.** For either sign $\sigma$, no full circle of radius $R>1/2$ is contained in $F_\sigma$. The initial circle need not contain any genuine points. The proof uses the independently established [uniform binary pure-ball theorem](binary-nae-uniform-macro-balls.md): there is a universal $\rho>0$ such that every open unit disk contains a genuine pure radius-$\rho$ ball of **each** sign. Neither periodicity nor regularity of the closed phase boundary is assumed.

## 1. The exact concentric radius rule

Translate the center to the origin. Suppose $S(0,R)\subset F_\sigma$ with $R>1/2$, and put $T=\sqrt3/2$. Then
$
 S(0,f_+(R)),\ S(0,f_-(R))\ \subset F_{-\sigma},
 \qquad f_+(R)=\sqrt{R^2-\tfrac14}+T,\qquad
 f_-(R)=\big|\sqrt{R^2-\tfrac14}-T\big|.
$
Radius zero here denotes the center. Indeed a unit chord of the radius-$R$ circle has midpoint distance $\sqrt{R^2-1/4}$ from the origin. Its two equilateral apices are obtained by adding $\pm T$ in the radial direction. Rotating the chord about the origin sweeps both asserted circles.

For rigor at a fixed chord, write its endpoints $x,y$ and choose one nominal apex $z$. Approximate $x$ arbitrarily closely by $x'\in U_\sigma$. The tangent to $S(0,R)$ at $y$ is transverse to the unit equation from $x$, since the chord is neither trivial nor a diameter. Thus the exact equation $|x'-y'|=1$ has a solution $y'$ on the original short circle arc near $y$, with $y'\to y$ as $x'\to x$. This first correction uses only that the arc lies in $F_\sigma$; it does not assume $y'$ is genuine. Approximate $y'$ by $y''\in U_\sigma$ so closely that the common translation $y''-y'$ keeps $x'$ in $U_\sigma$. That translation preserves the exact unit length. Take the corresponding continuous equilateral apex of the resulting genuine base; it tends to $z$. Each such apex belongs to $F_{-\sigma}$: otherwise its neighborhood would miss the entire opposite closed support, permitting a further tiny common translation into a genuinely monochromatic triangle. This translation keeps the two base points genuinely $\sigma$. Closedness now puts $z$ in $F_{-\sigma}$. This proves the radius rule from a closed sign carrier, not from an assertion about its angular almost-everywhere sign.

## 2. Fine radial meshes contradict the uniform opposite ball

Iterating $f_+$ gives radii $R_n\to\infty$, alternating sign at each step. Indeed
$
 f_+(R)-R
 =T-\frac{1/4}{R+\sqrt{R^2-1/4}}\ge T-\tfrac12>0
 \qquad (R>1/2).
$
For a large radius $R\ge5$ also form the two-step same-sign return
$
 g(R)=f_-\!\left(f_+(R)\right)
     =\sqrt{f_+(R)^2-\tfrac14}-T .
$
The positive branch in the second expression is valid in this range. Its exact downward step is
$
 \begin{aligned}
 D(R):=R-g(R)
  &=
  \frac{1/4}{R+\sqrt{R^2-1/4}}
  +\frac{1/4}{f_+(R)+\sqrt{f_+(R)^2-1/4}},\\
 \frac1{8R}&\le D(R)\le\frac1{2R}.
 \end{aligned}
$
The lower bound uses the first summand and $R+\sqrt{R^2-1/4}\le 2R$; the upper bound uses $f_+(R)\ge R$ and each denominator at least $R$. Both radius operations in a return have input $>1/2$.

Fix a sufficiently large $R_n$ and iterate $g$ from $R_n$, stopping at the first radius below $R_n-4$. This occurs after finitely many steps, since before stopping the downward step is at least $1/(8R_n)$. All these full circles have the same sign $\sigma_n$, and the gaps down through the band $[R_n-4,R_n]$ are at most $1/[2(R_n-4)]$. Choose $n$ with this smaller than $\rho$. An open unit disk centered at distance $R_n-2$ from the origin is entirely in that band. By the uniform pure-ball theorem it contains a genuine radius-$\rho$ ball of sign $-\sigma_n$. The center of that ball is at distance strictly less than $\rho$ from one of the forced $\sigma_n$ circles, by moving radially along its ray. This contradicts disjointness of a genuine opposite open from $F_{\sigma_n}$.
