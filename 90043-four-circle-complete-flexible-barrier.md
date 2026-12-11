# A complete four-circle flexible-root barrier for profile 90043

This exact test distinguishes a radial model from the full-plane support problem: the assignment obeys **all** true unit edges and all unit triangles on the four complete circles together with the origin, including both apex circles' own irrational unit steps. It is not a full-plane coloring or a counterexample to any support-continuum theorem.

Let
$$
c=\frac{\sqrt{11}-\sqrt3}{2},\qquad d=\frac{\sqrt{11}+\sqrt3}{2},\qquad
X=\{0\}\cup S^1\cup\sqrt3 S^1\cup c S^1\cup d S^1.
$$
Use the following allowed triangle family, canonical mask $90043$:
$$
123,124,126,134,135,145,146,156,234,235,236,246,345 .
$$
There is one ordinary coloring of $X\setminus\{0\}$ with only labels $1,2,3,4$ that extends at $0$ by either label $5$ or label $6$ without changing any other site. In particular no roof pair at radius $\sqrt3$ uses $5,6$. The two exact laws $J_{56}=\{14,23\}$ and $N(56)=\{1\}$ by themselves do not combine the latest mixed host and both apex circles into a support-pair contradiction.

## 1. Classification of all cross-circle edges and triangles

Use angles $\alpha,\beta$ defined by
$$
e^{2i\alpha}=\frac{5+i\sqrt{11}}6,\quad 0<\alpha<\frac\pi6,\qquad
\cos\beta=\frac c2,\quad 0<\beta<\frac\pi2 .
$$
The exact cross-circle unit edges have angular offsets $\pm\pi/6$ between radii $1,\sqrt3$; $\pm\beta$ between radii $1,c$; and $\pm\alpha$ between radius $\sqrt3$ and either $c$ or $d$. The first two follow from the cosine law; the last follows by taking the exact endpoints $(\sqrt{11}\pm i)/2$ at radius $\sqrt3$ and the real equilateral apices $c,d$, and then by uniqueness of the two angular offsets in the cosine law. The other two pairs of circles, $1,d$ and $c,d$, have radial gap greater than one. The origin sees precisely the radius-one circle. Each positive radius has its own unit angular step, denoted by $\pi/3,2\alpha,\gamma_c,\gamma_d$ respectively.

A unit triangle with two sites at common positive radius $r$ has its third site at one of the radii
$\left|\sqrt{r^2-1/4}\pm\sqrt3/2\right|$.
For $r=1$ these are $0,\sqrt3$, and for $r=\sqrt3$ they are $c,d$. For $r=c$ they lie in $(0.23,0.26)$ or $(1.47,1.50)$, and for $r=d$ they lie in $(1.59,1.63)$ or $(3.32,3.36)$; neither pair includes any radius in $X$. These are strict rational enclosures from $0.79<c<0.80$, $2.52<d<2.53$, and $0.86<\sqrt3/2<0.87$, by bounding $\sqrt{c^2-1/4}$ between $0.61,0.63$ and $\sqrt{d^2-1/4}$ between $2.46,2.49$.

A triangle at three different positive radii cannot involve $d$, since $d$ sees only radius $\sqrt3$ among the different positive radii. The remaining possibility is radii $c,1,\sqrt3$. Rotating the $c$-site to the positive axis, the other two candidates are $e^{\pm i\beta}$ and $(\sqrt{11}\pm i)/2$. Their dot product is at most $\sqrt{11}c/4+\sin\beta/2<3/2$ (use $\sqrt{11}<4,c<1,\sin\beta<1$). A unit edge between radii $1,\sqrt3$ requires dot product $3/2$, contradiction. Thus every triangle is one of the two diamond or roof types already identified.

## 2. Simultaneous angular approximation justified algebraically

The four angles $\alpha,\beta,\gamma_c,\gamma_d$ are rationally independent modulo $2\pi$, meaning that no nonzero integral linear combination is an integral multiple of $2\pi$. In fact the multiplicative assertion remains true with any root of unity on the other side. Write
$$
z=e^{2i\alpha},\quad b=e^{2i\beta},\quad u=e^{i\gamma_c},\quad v=e^{i\gamma_d}.
$$
The traces are $z+z^{-1}=5/3$, $b+b^{-1}=(3-\sqrt{33})/2$, and $u+u^{-1},v+v^{-1}=(9\mp\sqrt{33})/8$, respectively. The last formulas follow from $r^2=(7\mp\sqrt{33})/2$, $c^2d^2=4$, and the unit chord trace $2-1/r^2$.

Work in a common number field containing these elements. Over $\mathbb Q_2$, $\sqrt{33}$ has both signs (33 is an odd square unit). At either sign, $9+\sqrt{33}$ and $9-\sqrt{33}$ have valuations 1 and 3 in some order: their product is 48, their sum 18, and both are even. Thus their quotients by 8 have valuations $-2,0$, swapped by interchanging the two signs. In an algebraic closure of $\mathbb Q_2$, a nonzero number $x$ with negative valuation of $x+x^{-1}$ has nonzero valuation, while an integral trace forces $v_2(x)=0$, since if $v_2(x)\ne0$ the two terms have unequal valuations. Hence one embedding sees $u$ nonunit and $v$ unit, the other sees $v$ nonunit and $u$ unit. Algebraic extension embeddings exist in the usual algebraic closure of the completion. In both embeddings $z$ is a unit by its trace. Also $b$ is a unit at every finite prime: its trace solves $t^2-3t-6=0$, so both $b$ and $b^{-1}$ are integral. It is not a root of unity, since the conjugate trace $(3+\sqrt{33})/2>2$ forces a conjugate of nonunit complex modulus. A putative relation between the four angular exponentials can be squared to yield a relation between $z,b,u^2,v^2$ up to a root of unity. The two 2-adic embeddings eliminate the two apex exponents; a place over 3 where $5/3$ has negative valuation eliminates the $z$ exponent, and non-torsion of $b$ eliminates the last. This proves the claim.

By Kronecker's approximation theorem, there is a positive integer $n\equiv1\pmod{12}$ such that the effective angles $n\alpha,n\beta,n\gamma_c,n\gamma_d$, taken modulo $2\pi/3$, satisfy respectively
$$
15^\circ<n\alpha<30^\circ,\qquad
-15^\circ<n\beta<15^\circ,\qquad
30^\circ<n\gamma_c<90^\circ,\quad
30^\circ<n\gamma_d<90^\circ .
$$
The displayed ranges are open torus intervals, with the $\beta$ range wrapping at zero; the congruence progression is allowed because adding $12$ times the angle vector still generates a dense orbit, by the same independence.

## 3. Exact angular coloring

For each original angle $\theta$, use the effective angle $n\theta\bmod120^\circ$. In the four successive open sectors of width $30^\circ$, use the following labels:
$$
\begin{array}{c|cccc}
\text{radii }1,\sqrt3 &1&2&4&3\\
\text{radii }c,d &4&3&1&2.
\end{array}
$$
The omitted angular sector endpoints in the original angle variable are finite; no assertion at those endpoints is needed yet.

Each row has four distinct colors. An effective displacement strictly between $30^\circ$ and $90^\circ$ (modulo $120^\circ$) cannot connect two points in the same open sector, proving propriety of the two apex-circle steps and the roof step $2n\alpha$. The radius-one unit step shifts sectors by two exactly, since $n\equiv1\pmod{12}$; its unit pairs are therefore always $14$ or $23$. These give palettes $145,146,235,236$ when the root takes $5$ or $6$, all allowed.

Between radius 1 and the roof, the displacement $\pm30^\circ$ changes sector by one, proving propriety. The triangle from each pair of base spokes to its roof is then proper, and its palette is a three-subset of $\{1,2,3,4\}$; all four such palettes are in this mask. Between the roof and either apex circle, $n\alpha$ has magnitude below $30^\circ$, so a roof neighbor of an apex in sector $j$ can be in sectors $j-1,j,j+1$ but not the opposite sector $j+2$. The apex label in sector $j$ is exactly the first row's opposite-sector label, so every such edge is proper. All roof–apex faces again have three distinct labels in $\{1,2,3,4\}$. Finally, $n\beta$ has magnitude below $15^\circ$; it likewise cannot take a sector to the opposite sector, proving all edges from $c$ to radius 1. All cross-circle edges and all triangles have now been checked.

Any finite system of sites, edges and triangles on $X$ can be simultaneously rotated by an arbitrarily small common angle avoiding the finitely many exceptional rays for its nonzero sites. Pull back the resulting literal assignment, leaving the origin's simultaneous domain $\{5,6\}$ unchanged. Compactness of finite label choices extends to $X$ itself with the same root flexibility and all noncentral labels in $1,2,3,4$. This is an exact witness for the four-circle domain, not a measurable assertion about the plane.

## 4. Optional explicit winding and direct boundary values

In this specific construction the integer $n=4693$ works, so no nonconstructive choice is needed. The optional integer-only interval replayer [verify_90043_four_circle_winding.js](verify_90043_four_circle_winding.js) verifies it using scale $10^{20}$ and outward-rounded complex multiplication. For the four powered numbers $A=e^{3in\alpha}, B=e^{3in\beta}, C=e^{3in\gamma_c}, D=e^{3in\gamma_d}$, it checks exactly $\Re A>0,\ \Im A>\Re A,\ \Re B>|\Im B|,\ \Re C<0,\ \Re D<0$, which are exactly the required effective angle interval tests after multiplication by three. Finally set each previously omitted angle to its positive-angular one-sided sector label. Every finite prescribed motif then agrees in all labels with a sufficiently small common positive rotation of that motif off all exceptional rays, so this directly completes the original open-sector coloring and preserves every nonexceptional label.

---

AI-assisted working note, independently checked within the project and not peer reviewed. The unrestricted six-versus-seven question remains open; see the [Hadwiger–Nelson background](https://github.com/openai/math/blob/main/lean/docs/158.md).
