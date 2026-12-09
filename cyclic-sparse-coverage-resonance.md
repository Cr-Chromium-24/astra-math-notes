# Common holes under rescaling of cyclic sparse stocks

AI-assisted research note, not peer reviewed. We use the [exact rational partial six-colour stock](sparse-hole-reciprocal-port.md), whose open holes are $\Lambda+D$, where $\Lambda=\langle(W,.75),(0,.5)\rangle$, $W=1.8434$, and $D=\{(x,y): |x|/.0057+|y|/.0138<1\}$. An equivariant bottom-inclusive, top-exclusive seam convention leaves exactly these holes: discard each top edge from its incident tile and use the identical bottom edge of the next row; then choose an eligible incident tile equivariantly. This note concerns **geometric covering**, not whether the independently scaled stocks all remain proper partial unit-distance colorings.

**Theorem.** Rotate three copies by $0,120^\circ,240^\circ$ and scale by positive factors $\lambda_j$ with rational ratios. Write $\lambda_j=d n_j$ with $d>0$ and positive integers of common gcd one $n_0,n_1,n_2$. Let $N=n_0+n_1+n_2$. For every choice of translations the phase orbit is dense in exactly the weighted-sum coset defined below. There are common open holes if and only if the weighted phase belongs to $\Lambda+ND$. In particular, for **unequal** scales with $\max_j\lambda_j/\min_j\lambda_j\le61/60$, all translations leave common open holes.

## Exact phase

Let $\rho=e^{2\pi i/3}$, $R_j z=\rho^j z$, translations $t_j$, and $z_j(x)=R_j^{-1}(x-t_j)/\lambda_j$. We take geometric phases modulo $\Lambda$, not the more restrictive hue-period lattice. At all $x$,
\[
 \sum_j n_j z_j(x)=s=-d^{-1}\sum_jR_j^{-1}t_j,
\]
because $\sum_jR_j^{-1}=0$. The three phases live on the compact torus $(\mathbb R^2/\Lambda)^3$. For a character with frequencies $\xi_j\in\Lambda^*\subset\mathbb Q^2$, its value on the orbit is a phase factor times the physical exponential of frequency $d^{-1}\sum_j R_j\xi_j/n_j$. Writing $R_1=-I/2+(\sqrt3/2)J,\ R_2=-I/2-(\sqrt3/2)J$ with $J$ a quarter-turn, rational and irrational parts vanish exactly when $\xi_0/n_0=\xi_1/n_1=\xi_2/n_2=\xi$. Since $\gcd(n_0,n_1,n_2)=1$, choose integers $b_j$ with $\sum b_j n_j=1$; then $\xi=\sum b_j\xi_j$ belongs to $\Lambda^*$. Thus the annihilator consists exactly of the frequencies $(n_0\xi,n_1\xi,n_2\xi)$ with $\xi\in\Lambda^*$.

These are also exactly the characters constant on the stated coset: the kernel of the onto weighted-sum homomorphism is the subgroup on which those characters vanish, and a character trivial on the kernel factors through the sum torus. Its mod-$\Lambda$ phase on the coset is the same as on the orbit. Averages over expanding physical squares kill each other character, since each has nonzero physical frequency. The square-averaging bound is independent of the translations (they only give a modulus-one phase). By trigonometric approximation this gives Haar equidistribution on the coset, hence density there.

A common open hole requires each $z_j$ to lie in $\Lambda+D$. Thus the weighted sum lies in $\Lambda+ND$, by convexity of the open diamond. Conversely if $s-\ell\in ND$ for $\ell\in\Lambda$, put $e=(s-\ell)/N\in D$. The tuple $(e,e,e)$ modulo $\Lambda$ lies on the coset and in its relatively open joint-hole set. Density realizes a common hole at an actual physical point. All membership inequalities are strict, so this is an open physical set.

## The strict covering radius is below 180

Given any $s\in\mathbb R^2$, choose the nearest horizontal column $iW$ and then, at that column, the nearest vertical lattice site $.75i+.5j$. The two residual magnitudes are at most $W/2$ and $.25$. Their diamond norm is at most
\[
 \frac{W}{2(.0057)}+\frac{.25}{.0138}
   =\frac{9217}{57}+\frac{1250}{69}
   =\frac{707223}{3933}
   <180.
\]
Even ties in both rounding steps preserve the strict bound. Thus $\Lambda+180D=\mathbb R^2$. If the scales are unequal and their ratio is at most $61/60$, then $n_{\max}\ge n_{\min}+1$ implies $n_{\min}\ge60$ and $N\ge181$. This forces common open holes for every translation. Hence independently rescaling the equally spaced stock through nearby rational ratios cannot preserve the additive-cover mechanism, irrespective of how hues are matched. The theorem gives no obstruction for differently angled balanced triples and does not classify six-color constructions.

## Finite resonance for independently chosen similarities

Let $A_j=R_j/\lambda_j$ be the conformal matrix acting on Fourier frequencies, where $R_j$ is the actual rotation and $\lambda_j>0$ the stock's scaling factor. Put $B=24528$. **Any full-plane cover** by these three geometric stocks requires at least one nonzero resonant triple
\[
 \sum_j A_j\xi_j=0,\qquad
 \xi_j=\left(\frac{m_j-\frac32 n_j}{W},\,2n_j\right)\in\Lambda^*,
 \quad m_j,n_j\in\mathbb Z,\quad |m_j|,|n_j|\le B .
\]
In particular, the full-coverage similarity data lie in a finite union of proper linear subspaces when the conformal coefficients of the three $A_j$ are treated as complex variables. Close enough to the regular rotations (explicitly $\|A_j-R_j^0\|\le10^{-20}$ suffices for $R_j^0 z=e^{2\pi i j/3}z$), coverage is impossible unless $A_0+A_1+A_2=0$. This last balance condition is **necessary**, not claimed sufficient; changing angles as well as scales can preserve it.

### Exact finite lower test

Coordinates $(a,b)\pmod{\mathbb Z^2}$ on the geometric torus mean $(x,y)=(Wa,.75a+.5b)\pmod\Lambda$. The box $\|a\|_{\mathbb R/\mathbb Z},\|b\|_{\mathbb R/\mathbb Z}<1/500$ lies inside $D\pmod\Lambda$: its diamond norm is at most $9217/14250+25/138<1$.

Set $K=512$, put $G(a)=K^{-1}\sum_{r=0}^{K-1}e^{2\pi i r a}$, and let $U(a)=|G(a)|^{96}$. This is a real trigonometric polynomial of degree $48(K-1)=24528$, with $0\le U\le1$. If $\|a\|_{\mathbb R/\mathbb Z}\ge1/500$, the geometric-series formula and $\sin(\pi|a|)\ge2|a|$ for $|a|\le1/2$ give $|G(a)|\le250/512<1/2$. If $|a|\le1/(32K)$, the identity $|G(a)|=|\sin(K\pi a)/(K\sin(\pi a))|$ and $\sin t\ge t-t^3/6$ show $|G(a)|\ge1-(\pi/32)^2/6>1-1/512$. Thus $U(a)>1/2$ there, by Bernoulli, so its mean exceeds $1/(64K)=2^{-15}$.

On the six scalar torus coordinates define
\[
 P=\prod_{j=0}^2 U(a_j)U(b_j)-2^{-93}.
\]
If any scalar coordinate is outside the small box, the product is $<2^{-96}$, hence $P<0$. In particular $P>0$ implies the actual three local phases are in open holes. On the whole product torus its Haar mean is $>2^{-90}-2^{-93}>0$. No floating point computations or numerical approximations to a compact bump are needed.

In the absence of any stated resonance, the mean of $P$ along the physical phase orbit over expanding squares tends to its constant Fourier coefficient, since there are finitely many nonconstant modes and each has nonzero physical frequency. This convergence is uniform in the three initial phases: they only multiply each mode by a unit-modulus factor. The limiting mean is positive, so at some actual point $P>0$ and the simultaneous holes contain a physical open set, excluding coverage. For any nonzero frequency triple, the given complex linear constraint is nontrivial because varying one coefficient with nonzero $\xi_j$ spans the complex plane. This proves the finite union assertion.

### Isolated balance near the cyclic rotations

At the regular rotations $A_j=R_j^0$, separation of the rational and irrational parts shows that the only resonances in the finite frequency box are diagonal $\xi_0=\xi_1=\xi_2$. No nonresonant frequency in that finite box can become resonant for sufficiently small perturbations. For the explicit bound, put $D_0=9217$, so $D_0\xi_j$ has integer coordinates and $\|\xi_j\|<3B$. Each coordinate of $2D_0\sum_j R_j^0\xi_j$ has form $u+\sqrt3 v$ for integers with $|u|\le12D_0B$ and $|v|\le6D_0B$. Its nonzero coordinates have absolute value $>1/(24D_0B)$: the conjugate has absolute value $<24D_0B$ and the nonzero integer norm $u^2-3v^2$ has magnitude at least one. Hence any nonzero unperturbed physical frequency has length $>1/(48D_0^2B)$. A perturbation of each matrix by $\delta$ changes any physical frequency by $<9B\delta$, so $\delta\le10^{-20}$ cannot erase any nonzero frequency, since $432D_0^2B^2<10^{20}$.

For a nonzero diagonal triple a resonance is $(A_0+A_1+A_2)\xi=0$. A sum of conformal rotation-scaling matrices is multiplication by a complex number, so annihilating a nonzero vector forces that number to vanish. Thus unbalanced nearby deformations lose even geometric coverage. If the rotations are held at $0,120^\circ,240^\circ$, zero sum forces equal scales. The argument does not assert that a balanced family covers, that any rescaled stock stays proper, or that any exact cover permits selection of six hues.
 
The [short exact replay](verify_plane6_curvature_resonance.py) checks the rational constants in both coverage results. See [Parts, §2.3](https://arxiv.org/abs/2010.12668) for background on sparse partial six-colourings; the rational stock treated here is specified in the linked construction, not any numerical stock in that reference.
