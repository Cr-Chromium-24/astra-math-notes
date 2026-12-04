# Near-extremal equilateral polygons with a power-of-two number of sides

**Research note · 4 December 2026 · Version 1.0**

## Abstract

For a convex polygon of diameter one with $n$ sides, the classical perimeter and minimum-width bounds are $U_n=2n\sin(\pi/(2n))$ and $V_n=\cos(\pi/(2n))$. For every $n=2^s$ with $s\geq5$, we construct a strictly convex, exactly equilateral polygon that approaches both bounds simultaneously. Its two deficits are $O(\pi^s2^{-s(s+1)/2}/n)$, hence smaller than every fixed inverse power of $n$. The construction signs a regular grid of directions using the Thue–Morse sequence, then rotates just two unit vectors to attain exact closure. An integer-arithmetic certificate supplies concrete perimeter lower bounds for $n=32$ and $64$.

## 1. Statement

For a planar convex polygon $P$ and unit vector $u$, write $w_P(u)$ for the length of the orthogonal projection of $P$ onto the line with direction $u$. Write $w(P)=\min_{|u|=1}w_P(u)$ and $\operatorname{diam}(P)=\max_{|u|=1}w_P(u)$.

**Theorem.** Let $n=2^s$, $s\geq5$, and set $E_s=\pi^s2^{-s(s+1)/2}$. There is an explicitly constructed strictly convex equilateral $n$-gon $P_n$ of diameter exactly one such that

$$
\begin{aligned}
0\leq U_n-\operatorname{per}(P_n)&\leq 3\pi^2 E_s/n,\\
0\leq V_n-w(P_n)&\leq 6\pi E_s/n .
\end{aligned}
$$

In particular, both deficits are bounded by $\exp[-(\log n)^2/(2\log 2)+O(\log n)]$ as $n$ tends to infinity through the powers of two. This is a superpolynomial rate in $n$, not an exponential rate in $n$. The theorem does not determine the exact optimum at a fixed $n$.

## 2. Construction and proof

**A nearly closed list of unit edges.** Identify the plane with $\mathbb C$. Set $\zeta=\exp(i\pi/n)$ and

$$
a_j=(-1)^{\operatorname{popcount}(j)}\zeta^j,\qquad 0\leq j<n,
$$

where $\operatorname{popcount}(j)$ counts the ones in the binary expansion of $j$. Expanding a product over the binary digits gives

$$
r:=\sum_{j=0}^{n-1}a_j=\prod_{k=0}^{s-1}(1-\zeta^{2^k}).
$$

Using $|1-\exp(it)|\leq |t|$ on each factor yields $|r|\leq E_s$.

**Exact closure without changing edge lengths.** The two edges $a_0=1$ and $a_{n/2}=-i$ are orthogonal. Set $W=1-i-r$ and replace these two edges, respectively, by

$$
b_\pm(W)=\frac W2\ \pm\ i\frac{W}{|W|}\sqrt{1-\frac{|W|^2}{4}}.
$$

For $0<|W|<2$, both vectors have length one and their sum is $W$. At $W_0=1-i$ they are $1$ and $-i$, respectively. Leave all other edges unchanged and denote the resulting list by $(b_j)_{j=0}^{n-1}$. Then $\sum_j b_j=0$ exactly.

Here is a quantitative perturbation bound. For $s\geq5$, $nE_s\leq32E_5<1/3$: the strict bound follows from $\pi<22/7$, and the ratio of successive terms of $2^sE_s$ is $2\pi/2^{s+1}<1$. Along the segment from $W_0$ to $W$, the modulus $\rho$ lies in $[1,8/5]$. The derivative of $W/|W|$ has operator norm $1/\rho$, and the derivative of $\sqrt{1-\rho^2/4}$ in $\rho$ has absolute value $\rho/(4\sqrt{1-\rho^2/4})$. Hence $\|Db_\pm\|<3$ on the segment and

$$
\sum_j|b_j-a_j|\leq 6|r|.
$$

The angle between two unit vectors is at most $\pi/2$ times their distance. Each of the two changed directions therefore moves by at most $(3\pi/2)|r|<\pi/(2n)$. The original directions modulo $\pi$ are exactly the $n$ equally spaced directions of the grid, so the changed directions are still distinct modulo $\pi$.

**Convexity.** Sort the $b_j$ by their full arguments and concatenate them to obtain a closed chain $Q_n$. Consider any directed edge of the chain and start the cyclic ordering at that edge. The signed heights contributed by the remaining edges are first positive and then negative, because their arguments increase through one turn and no two edges are parallel. Their total is zero by closure. Consequently every vertex other than the endpoints of the chosen edge lies strictly to its left. This holds for every edge, so the chain is the boundary of a strictly convex $n$-gon, with all sides of length one.

**All projections at once.** A convex polygonal boundary has total projected variation twice its projection length. Hence

$$
w_{Q_n}(u)=\frac12\sum_j|\langle u,b_j\rangle|.
$$

In the unrepaired list the signs disappear inside the absolute values. The resulting quantity is the support function of the zonogon

$$
Z=\sum_{j=0}^{n-1}[-\zeta^j/2,\zeta^j/2].
$$

Its edges, in cyclic order, are the $2n$ vectors $\pm\zeta^j$, each of length one. Indeed, at a supporting normal perpendicular to one generating segment, the exposed face is a translate of that segment; at other normals it is a point. Thus $Z$ is a regular $2n$-gon centered at the origin. With $R=(2\sin(\pi/(2n)))^{-1}$, its circumradius is $R$ and its inradius is $RV_n$. The perturbation bound gives, uniformly in $u$,

$$
|w_{Q_n}(u)-h_Z(u)|\leq \tfrac12\sum_j|b_j-a_j|\leq 3E_s=:\epsilon.
$$

For $D=\operatorname{diam}(Q_n)$ and $m=w(Q_n)$, this implies $|D-R|\leq\epsilon$ and $|m-RV_n|\leq\epsilon$. Set $P_n=Q_n/D$. It has diameter exactly one, and its perimeter is $n/D$. The classical perimeter bound, recalled below, gives $D\geq R$. We now have

$$
\begin{aligned}
U_n-\operatorname{per}(P_n)&=\frac{n(D-R)}{RD}\leq\frac{n\epsilon}{R^2},\\
V_n-w(P_n)&=\frac{V_n(D-R)-(m-RV_n)}D\leq\frac{2\epsilon}{R}.
\end{aligned}
$$

Since $R\geq n/\pi$, the claimed constants follow. The two lower inequalities are the classical upper bounds. $\square$

**A reminder of the classical bounds.** For a convex $n$-gon $P$ with diameter $D$, the support function of $P-P$ is $w_P(u)$. Its domain, parametrized by direction modulo $\pi$, is divided by normals to the edges of $P$ into $k\leq n$ intervals of lengths $\Delta_j$ summing to $\pi$. On each interval, $w_P(u)=\langle v_j,u\rangle$ for a fixed vertex $v_j$ of $P-P$, with $|v_j|\leq D$. Integrating on the interval gives at most $2D\sin(\Delta_j/2)$. The identity for total projected variation gives $\int_0^\pi w_P(u_\theta)\,d\theta=\operatorname{per}(P)$. Jensen's inequality, padding the interval list with zeros up to $n$, gives $\operatorname{per}(P)\leq D U_n$. On a largest interval, the average of the two endpoint values is at most $D\cos(\Delta_j/2)$ by adding the two unit normals. Since $\Delta_j\geq\pi/n$, this gives $w(P)\leq D V_n$.

## 3. Certified examples at $n=32$ and $n=64$

The same closure repair applies to other signed grids. For these examples we use the following sign strings, taken from §2 of [Guo–Luo, arXiv:2608.08001v2](https://arxiv.org/html/2608.08001v2). Their problem does not require equal edge lengths. Only their sign strings are used here; these bounds do not rely on their optimality theorems.

| $n$ | Sign string in increasing grid order | Indices repaired (zero-based) |
| --- | --- | --- |
| 32 | <code>+++-+-+-++--+--+--++-+-+-+++--++</code> | 29, 30 |
| 64 | <code>-++++++-----+--+-+++--+---+--+++---++-+++-++---+-++-+++++------+</code> | 31, 32 |

For a string $(c_j)$, take $a_j=c_j\zeta^j$ and $r=\sum_j a_j$. For the indicated indices $p,q$, use the two vectors $b_\pm(a_p+a_q-r)$, assigning the branch to recover $a_p,a_q$ in that order when $r=0$. Sort, concatenate and normalize by diameter as in §2.

The supplied [certificate](verify.py) uses only Python's standard library, with outward-rounded dyadic interval arithmetic on integers. It checks the direction-order perturbation bound, all support determinants, and all vertex-pair distances. The unit edge lengths and closure hold exactly by the two-vector formula; interval overlap is not used to infer an equality.

| $n$ | Certified perimeter interval | Certified upper bound for the earlier $Z_n$ construction |
| --- | --- | --- |
| 32 | $[3.14033012537925347,\ 3.14033012537925348]$ | $3.1403202340$ |
| 64 | $[3.14127725091775246,\ 3.14127725091775247]$ | $3.1412752156$ |

Thus these examples improve on the respective $Z_{32}$ and $Z_{64}$ values from [Bingane–Audet, §§4–5](https://optimization-online.org/wp-content/uploads/2021/05/8408-1.pdf). The upper bounds in the last column are certified in [Ayala Hoffmann–Ayala Coppola, Proposition 6.7(6)](https://arxiv.org/html/2611.23066v1#S6.SS9). Their results on strict local maximality of the earlier configurations are compatible with these comparisons. No local or global optimality is claimed for the new examples.

To reproduce the bounds, run:

~~~sh
python3 verify.py
~~~

## 4. Relation to prior work

- **Equal sides.** C. Bingane and C. Audet, [*Tight bounds on the maximal perimeter of convex equilateral small polygons*](https://doi.org/10.1007/s00013-022-01745-x) (2022), obtained a family with perimeter deficit $\pi^4/n^4+O(n^{-5})$ and gave the two earlier finite examples above. Their [*The equilateral small octagon of maximal width*](https://doi.org/10.1090/mcom/3733) (2022) gave an equilateral family with minimum-width deficit $O(n^{-4})$. J. Ayala Hoffmann and T. Ayala Coppola, [*First Order Geometry of Equilateral Small Polygons*](https://arxiv.org/abs/2611.23066) (2026), study first-order conditions and certify strict local maxima for specified configurations.
- **Without the equal-side constraint.** Y. Lian, J. Wang, F. Xue and Y. Zhang, [*New bounds on the maximal perimeter and maximal width of a convex small polygon*](https://doi.org/10.1007/s10998-026-00744-7) (2026), obtained superpolynomial deficit bounds in the unrestricted class. Their related [public preprint, §2.2 and Theorem 1.1](https://arxiv.org/html/2108.13284v1) uses angles $\pi/n+\delta_n$ and $\pi/n-\delta_n$ for the successive diameter chords, giving two different side lengths when $\delta_n>0$. B. Mulansky and A. Potschka, [*A zonogon approach for computing small convex polygons of maximum perimeter*](https://doi.org/10.1007/s10107-025-02244-x) (2026), use zonogons and small signed sums of roots of unity for the unrestricted perimeter problem.
- **Scope of this note.** Neither small signed sums nor the zonogon representation are new here. The contribution is the exact unit-edge closure repair and the resulting uniform projection estimate, which give a single explicitly equilateral family with both superpolynomial bounds. We have not located this equilateral conclusion in the works above.

The classical bounds are due to K. Reinhardt, *Extremale Polygone gegebenen Durchmessers*, Jahresbericht der Deutschen Mathematiker-Vereinigung **31** (1922), 251–270, and A. Bezdek and F. Fodor, *On convex polygons of maximal width*, Archiv der Mathematik **74** (2000), 75–80, respectively.

## Provenance and status

The construction and initial proof were developed with OpenAI's GPT-6.2 Astra Ultra in ChatGPT Dot. The proof received an independent AI cross-check; the finite interval certificate was executed. This is an AI-assisted, non-peer-reviewed research note.
