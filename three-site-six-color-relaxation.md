# Three-site local color laws and rooted positivity for the unit-distance plane

*Research note · 8 December 2026. Developed with GPT-6.2 Astra and independently checked in a separate model run; not peer reviewed.*

**Abstract.** We construct an isometry-invariant family of six-color probability laws on all subsets of at most three points in the plane. The laws agree on intersections, give zero mass to improper unit pairs, and have a positive semidefinite first moment matrix on arbitrary finite sets of sites and labels. Nevertheless, a positive semidefinite constraint obtained by conditioning on the color of a root fails. The first assertion is a limitation on a specified relaxation of plane coloring; the second rules out extension of these particular local laws. Neither determines whether the plane admits a proper six-coloring.

## 1. The two tests

A *local law of order three* assigns to every $S\subset\mathbb R^2$ with $|S|\le3$ a probability distribution on functions $S\to[6]$. Restrictions to smaller sets must give their designated distributions; each distribution must be supported on assignments with different labels at unit distance. Write $Z_{x,i}$ for the formal indicator that site $x$ has label $i$, and $\widetilde{\mathbb E}$ for evaluation from local laws; it is defined termwise on sums of monomials involving at most three sites. No common process is assumed.

The **unconditional square test** requires $\widetilde{\mathbb E}(\sum_{x,i}u_{x,i}Z_{x,i})^2\ge0$ for arbitrary finite real weights. An affine constant may be incorporated because $\sum_i Z_{x,i}=1$. The **rooted square test** additionally requires
$$
\widetilde{\mathbb E}\!\left[ Z_{o,a}\left(\sum_{x,i}u_{x,i} Z_{x,i}\right)^2\right]\ge0
$$
for every root $o$ and label $a$. Each summand still involves at most three sites, but the *sum* may range over arbitrarily many. Positivity of each individual three-site distribution therefore need not imply this constraint. Every genuine coloring law passes both tests; randomization over label permutations gives label symmetry whenever needed.

**Proposition.** There exists a label- and Euclidean-isometry-invariant order-three local law for proper six-coloring of the unit-distance plane that passes all unconditional square tests but fails a rooted square test.

## 2. Constructing the local laws

Let $L=\sqrt3$, $s=1/\sqrt6$ and $p=s^2=1/6$. On the probability torus $\mathbb T^2=\mathbb R^2/\mathbb Z^2$ let $Q=(-s/2,s/2)^2$. Choose independent uniform $U\in\mathbb T^2$ and $R\in SO(2)$, and set
$$
X_x=\mathbf 1_Q(U+R^{-1}x/L),\qquad
g_{xy}=\mathbb E[X_xX_y],\qquad t_{xyz}=\mathbb E[X_xX_yX_z].
$$
The law is translation- and rotation-invariant. It is also reflection-invariant by the reflection symmetry of $Q$ and the square lattice. The mean is $p$. Every realization of $X$ is a genuine one-color independent set: its physical square side is $Ls=1/\sqrt2$; within an open square any pair has distance strictly less than $1$, and the distance between distinct squares is at least $\sqrt3-1/\sqrt2>1$.

For three distinct sites $x,y,z$, select a partition of them by giving the following probabilities to the five possible equality patterns:
$$
\begin{aligned}
\Pr(x=y=z)&=6t_{xyz},\\
\Pr(y=z\ne x)&=6(g_{yz}-t_{xyz})\quad\text{and cyclically},\\
\Pr(\text{all different})&=1-6(g_{xy}+g_{yz}+g_{zx}-2t_{xyz}).
\end{aligned}
$$
Here the equality signs refer to labels, not sites. Once selected, label the blocks of the partition by a uniform injection into $[6]$.

Only nonnegativity of the last line needs proof. Before averaging $R$, the event that at least two of $X_x,X_y,X_z$ are $1$ is contained in the product of two one-dimensional majority regions. In each coordinate these are the points of a unit circle lying in at least two of three translated arcs of length $s$. Each such majority region has length at most $s$. Indeed, if their union misses a point, cut there: any two points of the majority share at least one interval, so the majority has span at most $s$. If the union covers the circle, the multiplicity minus one majorizes the majority indicator, whence its measure is at most $3s-1\le s$. Thus the two-dimensional event has probability at most $s^2=p$, also after averaging rotations. Its probability equals $\sum g-2t$ by counting the three pair events. All the displayed probabilities are consequently nonnegative and sum to one.

The probability that the labels of $x,y$ agree is $6g_{xy}$, independently of the third site. Given equality or inequality, their labels are uniform on assignments of that type. This defines their pair distribution consistently. Single-site distributions are uniform, so all marginal restrictions agree. Repeated positions in formulas below are interpreted using these smaller-set laws. All assignments in the support are proper on their unit edges, since $g_{xy}=0$ at that separation.

## 3. Unconditional positivity

The six-by-six block at sites $x,y$ has diagonal entries $g_{xy}$ and off-diagonal entries $(p-g_{xy})/5$. In the constant direction of color space its eigenkernel is the constant $p$. On each color-contrast direction it is $(6/5)(g_{xy}-p^2)$, a positive semidefinite kernel because it is a positive multiple of the covariance of the genuine field $X$. This proves all unconditional square tests, without any bound on the number of sites in the test.

## 4. The rooted contrast

By stationarity put $o=0$. Fix distinct colors $a,b,c$ and use the contrasts $D_x=Z_{x,b}-Z_{x,c}$. From the pattern probabilities we have
$$
\begin{aligned}
60\,\widetilde{\mathbb E}[Z_{o,a}D_x D_y]
&=30g_{xy}-36t_{oxy}+6g_{ox}+6g_{oy}-1 \\
&=\mathbb E[(30-36X_o)(X_x-p)(X_y-p)].
\end{aligned}
$$
For the first line, the probability of any specified label pattern $(a,b,b)$ is $(g_{xy}-t_{oxy})/5$; that of $(a,b,c)$ is the all-different probability divided by $6\cdot5\cdot4$. Take twice their difference. At coincident sites the same identity follows directly from the pair laws. The second line follows by expansion and $\mathbb E X_x=p$.

Consequently a negative rooted test results as soon as the closed real linear span of the functions $X_x-p$ contains $F$ with
$$
\mathbb E[\mathbf 1_{\{X_o=1\}}F^2]>\tfrac56\mathbb E[F^2].
$$
Indeed the quadratic form extends continuously in $L^2(U,R)$ because $|30-36X_o|\le30$; a strict negative sign persists for a finite combination.

## 5. A rotation-independent certificate

For $n\in\mathbb Z^2$ define $w(n)$ by its squared length:
$$
\begin{array}{c|rrrrr}
|n|^2&1&2&4&5&8\\\hline
w(n)&5&4&3&2&1 .
\end{array}
$$
At all other frequencies take $w(n)=0$. Put $F(U)=\sum_n w(n)e^{2\pi i n\cdot U}$, which is real and centered. This function lies in the indicated span *even with the independent random orientation present*. Indeed restriction of the Fourier transform of a radial translation kernel at $Rn/L$ depends only on $|n|$. Each displayed lattice shell consists of a single signed-permutation orbit, so $\widehat{\mathbf 1_Q}(n)$ is constant there. It is nonzero: in each coordinate the interval coefficient is $s$ at zero and $\sin(\pi ns)/(\pi n)$ otherwise, with irrational $s$. Interpolate the ratio $w(n)/\widehat{\mathbf1_Q}(n)$ by real smooth radial bumps supported near the five radii $|n|/L$, chosen small enough to miss all other lattice radii. The inverse Fourier transform $\phi$ is real, even, Schwartz, and has integral zero. Computing Fourier coefficients in $U$ for each $R$ gives
$$
\int_{\mathbb R^2}\phi(x)(X_x-p)\,dx=F(U)
$$
in $L^2$. The integral belongs to the closed span: truncate its integrable tails, then take finite Riemann sums. The map $x\mapsto X_x-p$ is continuous in $L^2(U,R)$, since the area of the symmetric difference of $Q$ and a translate tends to zero uniformly over directions. This also explains why averaging orientations has not removed the defect.

By Parseval $\int_{\mathbb T^2}F^2=236$. The root is occupied precisely on $Q$. It suffices to integrate $F^2$ over the smaller concentric square of side $d=2/5<s$. Set
$$
A=\sin(2\pi/5)/\pi,\qquad B=\sin(\pi/5)/(2\pi).
$$
The integrals of $e^{2\pi i jt}$ over $[-d/2,d/2]$ for $|j|=0,1,2,3,4$ are $(d,A,B,-2B/3,-A/4)$. Writing them $I_{|j|}$, the square integral equals
$$
\begin{aligned}
\sum_{n,m}w(n)w(m)I_{|n_1-m_1|}I_{|n_2-m_2|}
&=\tfrac{2337}4 A^2+\tfrac{1588}3 AB+\tfrac{1354}5 A\\
&\quad+\tfrac{1096}9 B^2+\tfrac{1688}{15}B+\tfrac{944}{25}.
\end{aligned}
$$
The coefficients are positive. The exact pentagon identities $\sin^2(2\pi/5)=(5+\sqrt5)/8$, $\sin^2(\pi/5)=(5-\sqrt5)/8$, together with $11/5<\sqrt5<9/4$ and $\pi<22/7$, give $A>3/10$ and $B>9/100$. Substitution yields a strict lower bound $1969889/10000>590/3=(5/6)\cdot236$. The desired strict negative rooted finite test follows. This finishes the proof.

## 6. What this separates

The witness prevents a contradiction from local marginal consistency up to three sites plus *unconditioned* first-order positive semidefiniteness, even if those constraints are imposed on the entire plane with full symmetry. A rooted square is also determined by three-site statistics but enforces compatibility across many triples sharing a root. It detects this witness. We have neither shown that every feasible local law fails some rooted test nor produced a genuine six-coloring.

Harmonic optimization for one-color independent sets is developed in [de Oliveira Filho and Vallentin](https://doi.org/10.4171/JEMS/236) and [DeCorte, de Oliveira Filho and Vallentin](https://doi.org/10.1007/s10107-020-01562-6). Semidefinite hierarchies for finite-graph coloring and their symmetry reductions are studied by [Gvozdenović and Laurent](https://doi.org/10.1137/070683520). The local and rooted tests here are defined explicitly; an identification with a particular published hierarchy level or a priority claim is not needed. For the distinct unrestricted chromatic-number result excluding five colors, see [OpenAI's preprint](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026).

The companion script, [verify-three-site-moment-certificate.py](verify-three-site-moment-certificate.py), independently expands the shell integral using standard-library rational arithmetic.
