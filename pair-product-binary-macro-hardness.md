# Binary macro hardness from pair-product triangle laws

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked within the project; not peer reviewed.

Let $m:\mathbb R^2\to[0,1]$ be measurable, and assume that for almost every unit-equilateral pose with vertices $x_0,x_1,x_2$,
$
  \prod_{j=0}^2m(x_j)=\prod_{j=0}^2(1-m(x_j))=0 .               \tag{1}
$
**Then $m$ is $0$ or $1$ almost everywhere.** No period, open macro region, boundary regularity, or fine color selector is assumed.

In particular, in the conditional pair-product transfer of a six-coloring omitting a split's two complementary three-label palettes, its aggregate membership bits are already deterministic in the continuous factor. This is stronger than merely finding a palette-safe support selector. It alone does not preserve a fixed *absolute direction* period of an arbitrary nonmeasurable ordinary aggregate.

## 1. Fixed-angle hard opposites at soft centers

Let $S=\{0<m<1\}$. Applying (1) at any tested triangle rooted in $S$ forces the two peripheral sites to be hard opposite (one value 0 and the other 1). Let $e_\theta=(\cos\theta,\sin\theta)$, $\kappa=\pi/3$. For **every fixed** $\theta$ this opposing hard assignment holds at $x+e_\theta,x+e_{\theta+\kappa}$ for a.e. $x\in S$. Indeed on a bounded spatial window the integral with fixed root marker $1_S(x)$ of
$
 m(x+e_\theta)m(x+e_{\theta+\kappa})+
          (1-m(x+e_\theta))(1-m(x+e_{\theta+\kappa}))
$
is nonnegative and continuous in $\theta$ by local $L^1$-continuity of translations. It is zero for a.e. $\theta$, so zero at each angle, and its only pointwise zeros are the two hard-opposite possibilities. Backtracking across the same chord is legitimate, since the statement is symmetric in those two values.

## 2. Four returns at a density-one soft root

Suppose $S$ has positive area and choose a density-one point $z$ of $S$. Fix any angle $\theta$, and let $q_j=z+e_{\theta+j\kappa}$ for $j=0,1,2$. Use the baseline four-edge path $q_0,q_1,q_2,q_1,q_0$, every edge being an adjacent angular chord anchored at $z$. For $y,y'$ independently uniform in $B(q_0,r)$, we can replace this path by one starting at $y$, ending at $y'$, by varying the angles of the first two forward chords and retaining the last two reverse chords. Their two unit direction tangents are independent. At zero angular deviations the displacement is zero; local inversion solves uniquely for the two angular deviations as functions of $d=y'-y$, with size $O(r)$. Constants are uniform in $\theta$ by rotation. Each move is still an exact adjacent angular chord with its own anchor
$
                            y+F_j(d)\qquad(1\le j\le4),
$
all within $C r$ of $z$ for an absolute $C$. The anchor of a reverse chord is computed using the same two spoke parameters in opposite order.

The probability that one of these anchors is not in $S$ is $o(1)$, uniformly in $\theta$. Indeed the transformation $(y,y')\mapsto(y,d)$ has unit determinant; for each fixed $d$ its anchor is a translation of $y$; and the range of $d$ has area $\le4\pi r^2$. Hence each bad probability is at most
$
                  \frac{4\pi r^2}{(\pi r^2)^2}\,|B(z,Cr)\setminus S|
                         =o(1).
$
For a.e. such pair with all four anchors good, §1 holds at all four chords: condition on $d$, which fixes all four angles, and apply the fixed-angle null law to each anchor as a translation of $y$. Fubini then applies in $y,d$. Hard bits flip four times, so $y,y'$ have one same hard bit with probability $1-o(1)$.

Consequently each ball $B(z+e_\theta,r)$ has one dominant hard bit of relative area $1-o(1)$, with error uniform around the circle. To see this write $\alpha_0,\alpha_1$ for its respective hard-bit fractions; the probability of equal hard bits in two independent samples is $\alpha_0^2+\alpha_1^2\le\max(\alpha_0,\alpha_1)$. For sufficiently small $r$ overlapping balls whose centers are at distance $\le r/2$ have the same dominant bit, since the intersection contains a ball of radius $r/2$ and two minority losses of area $o(r^2)$ cannot cover it. Walk around the circle by finitely many such steps; all dominant bits agree. But on the adjacent pair of balls at angles $\theta,\theta+\kappa$, translating the same roots in $S\cap B(z,r)$ gives opposite hard bits by §1. These roots occupy proportion $1-o(1)$, contradicting the common dominant bits. Thus $S$ is null.

## 3. Conditional pair-product application and the exact scope

For three binary random variables with marginals $p_i$, the probability of all-equal is the expectation of
$
                1-\sum_i X_i+\sum_{i<j}X_iX_j .
$
The cubic term cancels. With independent pairs this is exactly
$
                        \prod_i p_i+\prod_i(1-p_i).
$
Thus a conditional finite law forbidding both monochromatic aggregate triangles implies (1) for its aggregate marginals. The conditional laws already available in the [palette transfer](universal-six-palette-transfer.md) or [weighted pair compactness](uniform-complementary-triangle-windows.md) supply the real measurable marginal fields and the almost-every-pose condition: in the algebraic-to-real version use the same local $L^2$-continuous translations for the marginals, products in local $L^1$, and pose Fubini. Applying §§1–2 per sample then makes the field hard a.e. in position. In the continuous-factor representation this also makes the origin aggregate marginal hard a.e. (stationarity, or local norm continuity in the relative position with bounded base cutoffs). The actual Bernoulli aggregate indicator agrees a.e. with that conditional marginal.

Thus every positive-support fine-label selector has the same aggregate macro label. Any additional conditional finite tests involving only those two macro bits are automatically preserved when their hypotheses are themselves retained by the factor. This does **not** assert any law on a specified angular null marker which the transfer did not retain. In particular an exact absolute e-period is not obtained from this statement alone.
