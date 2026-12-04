# The unique log-concavity failure in the KL unicyclic family

*Research note · 4 December 2026*

**Abstract.** Levit and Kadrawi showed that the independence polynomial of their KL unicyclic graphs fails log-concavity at the penultimate index, and verified that this is the only failure for admissible $k\le400$. We prove uniqueness for every admissible parameter and give a two-parameter extension in which the difference in bundle sizes determines whether there is one failure or none. The argument separates an ultra-log-concave main term from an exponentially small coefficient perturbation.

## 1. The graphs and the result

For positive integers $p,q$, construct $U(p,q)$ as follows. Join a central vertex $v_0$ to three vertices $v_1,v_2,v_3$. At $v_1,v_2,v_3$, attach respectively $3,p,q$ disjoint paths of length two, each starting at the corresponding vertex and introducing two new vertices. Choose one path $v_2u w$ attached to $v_2$ and add the edge $v_1u$. The graph has exactly one cycle. Our notation $U(k,k+r)$ denotes the graph written $U_{k,r}$ in [1].

Write $I(G;x)=\sum_{j=0}^{d}s_jx^j$, where $s_j$ counts the independent vertex sets of size $j$. An index $1\le j<d$ is a *failure of log-concavity* if $s_j^2<s_{j-1}s_{j+1}$.

**Theorem.** For $r=0,1$ and $k\ge3$, or $r=2$ and $k\ge4$, the coefficients of $I(U(k,k+r);x)$ satisfy $s_j^2>s_{j-1}s_{j+1}$ at every inner index except $j=d-1$, where $s_{d-1}^2<s_{d-2}s_d$. This resolves the question in Remark 4.12 of [1].

More generally, set $m=p-1$, $\ell=q$, and $n=m+\ell$. If $n\ge799$ and $\min(m,\ell)\ge 2n/5$, then:

- If $|m-\ell|\le3$, the penultimate index is the only failure and every other inner inequality is strict.
- If $|m-\ell|\ge4$, the entire coefficient sequence is strictly log-concave.

## 2. Separating the main term

Put $a=1+2x$, $b=1+x$, and $F_t=a^t+xb^t$. Here $F_t$ counts independent sets in a vertex with $t$ attached paths of length two, splitting according to whether the vertex is selected. Let $S=I(U(p,q);x)$. Splitting according to whether $v_0$ is selected, and then whether $u$ is selected, gives

$$
S=x a^{n+4}+F_\ell\bigl(xa^{m+3}+bF_3F_m\bigr).
$$

Indeed, if $v_0$ is selected, the three adjacent vertices are excluded, leaving $n+4$ disjoint edges. If neither $v_0$ nor $u$ is selected, $w$ is free and the three remaining components give $F_3 F_m F_\ell$. If $v_0$ is excluded but $u$ is selected, then $v_1,v_2,w$ are excluded, leaving $m+3$ disjoint edges and the component at $v_3$.

Since $xa^3+bF_3=F_4$, the identity is equivalent to Proposition 4.3 of [1]. Expanding it gives $S=Q+R$, with

$$
\begin{aligned}
Q&=P a^n,\qquad P=F_4+xa^4=1+10x+36x^2+62x^3+52x^4+17x^5,\\
R&=xF_4 a^m b^\ell + xbF_3 a^\ell b^m + x^2 bF_3 b^n.
\end{aligned}
$$

Write $T_j=[x^j]T$ for any polynomial $T$, taking coefficients off its support to be zero. Put $D=n+5$. Then $\deg Q=D$, $\deg S=D+2$, and

$$
Q_D=17\cdot2^n,\qquad
\frac{Q_{D-1}}{Q_D}=\frac n2+\frac{52}{17},\qquad
S_{D+2}=1,\qquad S_{D+1}=2^m+2^\ell+n+12.
$$

The last two identities use $bF_3=1+8x+22x^2+26x^3+12x^4+x^5$.

## 3. Quantitative log-concavity through degree $D$

Assume $n\ge799$ and $\min(m,\ell)\ge2n/5$. A coefficient sequence of degree $d$ is ultra-log-concave of order $d$ if the sequence $(s_j/\binom dj)$ is log-concave with no internal zeros. For $P$, the normalized coefficients are

$$
1,\quad 2,\quad 18/5,\quad 31/5,\quad 52/5,\quad 17,
$$

which are log-concave by direct comparison. The normalized coefficients of $a^n$ are $2^j$. Liggett’s finite-order convolution theorem [2] now gives ultra-log-concavity of order $D$ for $Q$. Consequently,

$$
\frac{Q_j^2}{Q_{j-1}Q_{j+1}}\ge\frac{j+1}{j}
\quad(1\le j<D).
$$

The successive ratios of the normalized coefficients are nonincreasing, and the last is $D/(n/2+52/17)>3/2$. Thus, with $z_j=2j/(3(D-j+1))$, we have $Q_{j-1}/Q_j\le z_j$ for $1\le j\le D$.

Each of $a^m b^\ell$, $a^\ell b^m$, and $b^n$ is a product of $n$ factors $1+w_i x$ whose weights have arithmetic mean at most $8/5$. By Maclaurin’s inequality, their $i$th coefficients are each at most $\binom ni(8/5)^i=(4/5)^i(a^n)_i$. Both $F_4$ and $bF_3$ are coefficientwise bounded above by $P$. The three prefactors in $R$ have degree at most seven, so

$$
R_j\le (4/5)^{\max(0,j-7)}(2Q_{j-1}+Q_{j-2}) .
$$

For $0\le j\le D$, let $\epsilon_j=R_j/Q_j$. The $z_j$ are nondecreasing, so

$$
\epsilon_j\le (4/5)^{\max(0,j-7)}(2z_j+z_j^2).
$$

We claim $(j+1)\epsilon_j<1/3$. If $j\le D/2$, then $z_j\le2/3$ and $z_j\le 2j/(3\cdot400)$. The maximum of $j(j+1)(4/5)^{\max(0,j-7)}$ over nonnegative integers is $288/5$, reached at $j=8,9$: from $j=7$ onwards its successive ratio is $4(j+2)/(5j)$. Hence $(j+1)\epsilon_j\le16(288/5)/(9\cdot400)<1/3$. If $j>D/2$, then $j\ge400$. Since $z_j\le j$, we have $(j+1)\epsilon_j\le(j+1)^3(4/5)^{j-7}<1/3$. The latter bound decreases for integers $j\ge20$, and already at $j=200$ it is at most $201^3\,2^{-48}<1/3$, by $(4/5)^4<1/2$.

For $1\le j<D$ the two neighboring perturbation factors satisfy

$$
(1+\epsilon_{j-1})(1+\epsilon_{j+1})
\le (1+1/(3j))^2 < 1+1/j .
$$

Comparison with the curvature bound on $Q$, and $S_j\ge Q_j$, shows that $S_j^2>S_{j-1}S_{j+1}$.

To handle $j=D$, put $c=\min(m,\ell)$ and $M=\max(m,\ell)$. The hypotheses imply $2^c>5(n+12)>D$: for $t=\lfloor n/5\rfloor\ge159$, we have $2^c\ge4^t>25t+80\ge5(n+12)$. Thus $S_{D+1}\le4\cdot2^M$. Also $S_{D-1}\le2D Q_D$, since $Q_{D-1}/Q_D<D$ and $\epsilon_{D-1}<1$. It follows that

$$
\frac{S_{D-1}S_{D+1}}{Q_D^2}
\le\frac{8D}{17\,2^c}<1 ,
$$

which proves strict log-concavity at $j=D$ as well.

## 4. The penultimate index

Here the comparison is between $S_{D+1}^2$ and $S_D$, since $S_{D+2}=1$. For $\delta=|m-\ell|$,

$$
\frac{(2^m+2^\ell)^2}{2^n}=2+2^\delta+2^{-\delta}.
$$

If $\delta\le3$, this expression is at most $81/8$. Since $n+12\le(2^m+2^\ell)/5$, it follows that $S_{D+1}^2\le(6/5)^2(81/8)2^n<17\cdot2^n\le S_D$. If $\delta\ge4$, the expression is at least $18+1/16$. But $S_D/Q_D=1+\epsilon_D\le1+1/(3(D+1))$, so $S_D<18\cdot2^n<S_{D+1}^2$. This proves the two-parameter classification.

For Levit and Kadrawi’s original families with $k\ge400$, the hypotheses hold and $\delta=r+1\in\{1,2,3\}$. For the remaining $k<400$, Corollary 4.11 in [1] proves that the penultimate failure is unique. Strictness of all other inequalities can be verified with the accompanying exact-integer script. This completes the proof.

## Reproduction

Run [the verifier](verify_kl.py) with Python 3.8 or newer, without additional dependencies:

~~~sh
python3 verify_kl.py
~~~

It checks all 1,190 admissible pairs $(k,r)$ with $k<400$ and all 485,915 inner inequalities. The default output is:

~~~text
Verified 1190 graphs and 485915 inner inequalities (k <= 399).
~~~

The finite verification is needed here only for *strictness* below the explicit threshold; the uniqueness statement in that range was already verified in [1].

## References and provenance

1. V. E. Levit and O. Kadrawi, *Closing Trees into Unicyclic Counterexamples: Independence Polynomials that Stay Unimodal but Lose Log-Concavity*, [arXiv:2603.17114v1](https://arxiv.org/html/2603.17114v1#S4), 2026. See Definition 4.1, Proposition 4.3, Theorem 4.6, Corollary 4.11 and Remark 4.12.
2. T. M. Liggett, *Ultra Logconcave Sequences and Negative Dependence*, *Journal of Combinatorial Theory, Series A* **79** (1997), 315–325. [DOI: 10.1006/jcta.1997.2790](https://doi.org/10.1006/jcta.1997.2790).

The argument and draft were generated with OpenAI’s GPT‑6.2 Astra Ultra in Dot. A separate Dot agent checked the original families through $k=600$ using a different exact recurrence and reviewed the analytic argument. This note has not been peer reviewed. We did not find an earlier solution in a targeted literature search; no claim of exhaustive priority is made.
