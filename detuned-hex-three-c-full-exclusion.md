# A three-hue third stock cannot repair horizontally detuned hex layers

*Research note, 11 December 2026. Developed with GPT‑6.2 Astra Ultra and independently checked within the project; not peer reviewed.*

Use fine coordinates $(a,b)$, with physical position $(a+b e^{i\pi/3})/2$. Write $Q(a,b)=a^2+ab+b^2$, so a unit displacement has $Q=4$. Every layer uses translates of the closed hexagon $\max(|a|,|b|,|a+b|)\le1$; its open native tile is given by strict inequalities. The A and B center lattices are
$
 (2i,2j),\qquad (1+\epsilon+2i,2j),\qquad 0<\epsilon<1,
$
respectively, and C can be any translate of $2\mathbb Z^2$. Each of A and B has its own four distinct labels on its four index parities $(i\bmod2,j\bmod2)$. The stocks can share labels in any way. Each actual C tile has one label; these labels may be nonperiodic, with at most three distinct C labels globally. All labels come from a single palette of at most six.

**Theorem.** No ordinary pointwise or weak measurable selector from these three stocks is proper, for any $\epsilon$ in the indicated interval or any C translate. This excludes arbitrary pointwise choices from the available tile labels, including after granting all closed-tile seam offers. Furthermore, for each geometrically covering configuration in this family, the same exclusion holds in an open neighborhood of its two relative translations, allowing **both** primary and third translations to move in both coordinates. The claims here require neither the sharp forced-hole chromatic thresholds nor periodicity of the selector or of the C labels.

The parity assumption on A and B is automatic if each is itself an intrinsically proper four-label stock on its open tiles. Indeed, all its nearest and $\sqrt3$-separated centers have strict unit edges between the two tiles, by the inradius $\sqrt3/4$ and a strict near/far straddle. Thus each nearest lattice parallelogram is a $K_4$. Across adjacent such blocks the vertex at $(i+2,j)$ is joined to all three other vertices of the original block $(i,j),(i+1,j),(i,j+1),(i+1,j+1)$, so it repeats $(i,j)$; the vertical analogue gives parity. Merely having a final proper selector is not an assumption of properness for each primary stock.

## 1. A strict cross-edge forces seven stock labels

Say a point is P-only, for $\mathrm P=A,B,C$, when it belongs to an open tile of P and is outside the closed tiles of the other two stocks. It suffices to construct **one unit edge** from a C-only point $p$ to a P-only point $q$ with $\mathrm P=A$ or $B$. These statuses are unchanged by any common $2\mathbb Z^2$ shift, with the relevant actual tile shifted accordingly.

The exact unit edges among translates of $p$ by $2\mathbb Z^2$ contain the nearest triangular lattice. Any legal coloring of this lattice with at most three labels uses exactly three. Moreover along a horizontal row it cycles through these labels in order. For a finite version, use two consecutive rows and columns $0,\ldots,4$. Each nearest unit equilateral triangle needs all three labels, and successive opposite triangles on a shared edge propagate the third label. Concretely the triangles
$
 (i,0),(i+1,0),(i,1),\qquad (i+1,0),(i,1),(i+1,1)
$
in tile coordinates give the cyclic sequence in row 0 through column 4. In fact the first and second triangles force $c(i+1,1)=c(i,0)$, and the next first triangle therefore forces $c(i+2,0)=c(i,1)$. The points $p,p+(4,0),p+(8,0)$ of the row are consequently in three differently labeled C tiles.

Translate the edge $pq$ by $(0,0),(4,0),(8,0)$. Its three P endpoints are all in tiles of the same P parity, whereas its three C endpoints use all C labels. The P hue on those endpoints cannot be any of the C labels. Now apply the same argument after each shift in $\{(0,0),(2,0),(0,2),(2,2)\}$; all four P hues are disjoint from all three C hues, impossible in six.

All points have strict memberships, and this argument uses just finitely many sites. Those same physical points and exact unit edges continue to have the indicated actual tile memberships after small perturbations of the two layer translations; hence the conclusion is open in both relative translations. For a weak selector, a sufficiently small common rigid motion of the finite witnesses keeps the strict memberships, and a.e. such motion meets all the individual a.e. unit and selector constraints (reanchor the finitely many unit-edge poses). There is never a need to prescribe a choice at a native seam.

## 2. The geometrically possible C placements

Here is the coverage calculation used by the separate forced-hole graph result. The open complement of the closed A/B tiles consists of all $2\mathbb Z^2$ translates of
$
 H_-=\{(x,1-y):0<y<x<\epsilon\},\qquad
 H_+=\{(1+u,1+v):u,v>0,\ u+v<\epsilon\}.
$
Indeed a primary row's horizontal sections at vertical local coordinate $w$, $|w|<1$, have common width $2-|w|$, below 2 and above 1 away from the seam. The center gaps alternate $1+\epsilon,1-\epsilon$; only the first can give open holes. At $b=2j+1$ the upper and lower adjacent closed A sections already cover the seam by adjoining intervals. Computing the longer-gap endpoints on its two sides gives the displayed triangles.

Any C stock covering the open holes must put each whole open triangle in one open actual C tile: distinct C closed tiles are inside radius-half disks with centers at least one apart, and their external tangencies are not interior to their locally finite union. If the $H_-$ center is $(\alpha,\beta)$ and the $H_+$ center is $(\alpha+2m,\beta+2n)$, the exact possibilities are
$
\begin{array}{c|l}
(m,n)&(\alpha,\beta)\text{ restrictions}\\\hline
(0,0)&\alpha,\ \alpha+\beta-1\in[\epsilon,1]\\
(1,0)&\alpha\in[\epsilon-1,0],\quad \alpha+\beta\in[\epsilon,1]\\
(0,1)&\beta=0,\quad\alpha\in[\epsilon,1].
\end{array}
$
For verification, coordinate and coordinate-sum comparisons give center ranges
$
\begin{array}{c|ccc}
 &a_{\rm center}&b_{\rm center}&a_{\rm center}+b_{\rm center}\\\hline
H_-&[\epsilon-1,1]&[0,2-\epsilon]&[\epsilon,2]\\
H_+&[\epsilon,2]&[\epsilon,2]&[1+\epsilon,3].
\end{array}
$
The first two columns allow only $m,n\in\{0,1\}$, and the sum column rules out $m=n=1$. The remaining intersections give the three rows above. Conversely these closed center inequalities put both open triangles strictly in their indicated C hexes, so the three stocks geometrically give a complete closed cover. If the inequalities fail, there is an uncovered open neighborhood, ruling out even a weak selector. Throughout the feasible ranges, points of either open hole are C-only.

## 3. Vertical-split placements $(m,n)=(0,1)$

A, C and B have successive center abscissae $0,\alpha,1+\epsilon,2$ on each physical row with $b$ coordinate even. For small $u>0$, on $b=1-u$ the C-only interval is $u<a<\epsilon$. For small $v>0$, on $b=-1+v$ the A-only and B-only intervals respectively are
$
 \epsilon<a<\alpha-v,\qquad 1+\alpha<a<2-v .
$
These follow from the common sections relative to tile centers: at local $b=1-u$ the open relative abscissa interval is $(-1,u)$, and at local $b=-1+v$ it is $(-v,1)$. The inequalities exclude the closed other tiles.

If $\alpha>\epsilon$, take $p$ in the first interval, and $q$ in the A-only interval shifted by $(2,0)$. With $h=u+v>0$, their difference is $(2+\delta,-2+h)$, and $\delta$ can approach $0$ from above for fixed $u,v$. The limiting $Q=4-2h+h^2$ is strictly below 4 for small $h$. On the other hand the abscissae can give a fixed positive $\delta$ in the same intervals for every sufficiently small $u,v$; its limiting $Q$ as $h\to0$ is $4+2\delta+\delta^2>4$. Choose a single sufficiently small $u,v$ and then use both strict signs in the open product of the two abscissa intervals. The intermediate value theorem gives the required strict unit edge.

If $\alpha<1$, instead use the B-only interval shifted by $(-2,0)$. Then the difference is $(\delta,-2+h)$, and $\delta$ can approach $-h$ from below for fixed $u,v$, with $Q(-h,-2+h)=4-2h+h^2<4$. A fixed negative $\delta$ is again feasible for very small $u,v$ and has limiting $Q=4-2\delta+\delta^2>4$. This gives another straddle. At least one case applies even at $\alpha=\epsilon$ or $\alpha=1$.

## 4. Same-tile placements $(m,n)=(0,0)$

Put $\gamma=\alpha+\beta-1$, so $\alpha,\gamma\in[\epsilon,1]$ and $\epsilon\le\beta\le2-\epsilon$. The central inversion $(a,b)\mapsto(1+\epsilon-a,2-b)$ exchanges A and B, exchanges the two holes, and sends the C center to $(1+\epsilon-\alpha,2-\beta)$. It preserves the same-tile regime, with $\gamma\mapsto1+\epsilon-\gamma$.

**Case $\beta<1$.** Write $k=1-\beta=\alpha-\gamma\in(0,1)$. In $1<b<\beta+1$ the following is an open B-only chart:
$
 \max(1,2+\gamma-b)<a<\min(3-b,1+\alpha).
$
Indeed the A section leaves the gap $(1,3-b)$, and the nearest C row (at $\beta$) leaves the gap $(2+\gamma-b,1+\alpha)$. The adjacent rows do not meet any such strict height. B strictly covers the intersection since its own current section is $(2+\epsilon-b,2+\epsilon)$. The interval is nonempty at each of these $b$'s: $1<3-b$ and $1<1+\alpha$; also $2+\gamma-b<3-b$ since $\gamma<1$, and $2+\gamma-b<1+\alpha$ since $b>\beta$. The chart is convex, as all its bounds are affine inequalities.

Use a C-only point $p$ approaching $(0,1)$ from $H_-$, and take $q=q_0+(-2,2)$ where $q_0$ varies in this B-only chart. As $b\to1^+$, $q_0$'s abscissa can be held strictly between $1+\gamma$ and $1+\alpha$. The limiting displacement from $(0,1)$ is $(a-2,2)$, with $a-2\in(-2,0)$, and therefore $Q<4$. As $b\to(\beta+1)^-$, $q_0$ can tend to $(1+k,\beta+1)$ (the upper edge of its limiting interval; $k\le\alpha$). The limiting displacement is $(-\beta,2+\beta)$, with $Q=4+2\beta+\beta^2>4$. First choose interior chart points of each strict sign, then a common strict $p$ near $(0,1)$, and interpolate inside the convex chart. This makes a strict unit edge. The case $\beta>1$ follows by the central inversion above.

**Case $\beta=1$.** Invert if necessary to ensure $\alpha>\epsilon$, possible even at $\alpha=\epsilon$ because it maps to 1. Here $\gamma=\alpha$. For $0<b<1$ a connected open A-only chart is
$
 \max(2+\epsilon-b,1+\alpha)< a<\min(2+\epsilon,2+\alpha-b).
$
These are the intersection of the respective B and C horizontal gaps; all these points lie in the current open A tile centered at $(2,0)$, since $a>1$ and $a<2+\alpha-b\le3-b$. Every interval is nonempty by $0<b<1$ and $\epsilon<\alpha\le1$. Its limiting points at $b=0$ and $b=1$ are respectively $q_0=(2+\epsilon,0)$ and $q_1=(1+\alpha,1)$.

If $\epsilon<\zeta=(\sqrt{13}-3)/2$, use the chart shifted by $(0,2)$ and a C-only point $p$ tending to $(1,1)$ from $H_+$. The two limiting displacement values have $Q=3+3\epsilon+\epsilon^2<4$ and $Q=4+2\alpha+\alpha^2>4$. At equality $\epsilon=\zeta$, the near sign is still strict at small positive $b$ using $a=2+\epsilon-b+b^2$, which is inside the chart. Indeed $Q-4=-\epsilon b+(4+2\epsilon)b^2-b^3+b^4<0$ for small $b>0$.

If $\epsilon>\zeta$, use the unshifted chart and a C-only point $p$ tending to $(0,1)$ from $H_-$. The first limiting value is now $Q=3+3\epsilon+\epsilon^2>4$, and the second is $Q=(1+\alpha)^2<4$ when $\alpha<1$. At $\alpha=1$, take $b=1-h,a=2+h^2$ for small $h>0$; this lies in the strict chart and $Q-4=-2h+5h^2-h^3+h^4<0$. In every case choose both signs with open chart points and perturb $p$ into its strict hole. Connectedness then supplies the unit edge.

## 5. Horizontal-split placements $(m,n)=(1,0)$

The affine isometry $(a,b)\mapsto(1+\epsilon-a-b,b)$ preserves $Q$ of displacements, exchanges A and B, and preserves the period lattice. It maps $H_-$ to itself by $x\mapsto\epsilon-x+y$, $y\mapsto y$; it maps $H_+$ to $H_+-(2,0)$ by $u\mapsto\epsilon-u-v$, $v\mapsto v$. Consequently the case in which the second hole was in the C tile shifted by $(2,0)$ becomes the same-tile case. The exact cross-edge and contradiction follow from §4.

This conclusion is only for the specified hex stock geometry and total six labels with a C stock of at most three labels. It does not rule out four or more C stock labels, a different C center lattice, or general large two-dimensional detunings.

The [earlier forced-hole-graph result](detuned-hex-forced-hole-graph.md) evaluates the C-internal obstruction; the argument here also uses C-to-primary unit edges to cover the remaining parameter ranges.
