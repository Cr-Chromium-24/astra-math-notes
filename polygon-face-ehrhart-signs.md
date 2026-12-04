# The eventual sign pattern of Ehrhart coefficients of polygon face-lattice order polytopes

**Abstract.** Let $E_n(t)$ be the ordinary Ehrhart polynomial of the order polytope of the full face lattice of an $n$-gon. For each fixed $d\ge1$, we determine the sign and leading asymptotic of $[t^d]E_n(t)$ as $n\to\infty$. The sign is eventually $(-1)^{n-\lfloor d/2\rfloor}$. In particular, all sufficiently large polygons yield a negative coefficient, and we obtain the eventual sign of every coefficient simultaneously: exactly $n-12$ are negative, half of the nonconstant coefficients up to an additive constant. This extends, and does not claim priority for, the previously known negative linear coefficient at $n=13$.

## 1. Statement and setting

The poset has the empty face, $n$ vertices, $n$ edges, and the whole polygon, with the inclusion order. Thus its order polytope has dimension $2n+2$. Write $F_n=(2n)!/\pi^{4n}$. For fixed $d\ge1$ let $r=\lfloor d/2\rfloor$. Then
$$
[t^d]E_n(t)=(-1)^{n-r} F_n
\begin{cases}
\displaystyle \frac{5(2\pi)^{d-1}}{d!}\big(1+O_d(1/n)\big), & d\text{ odd},\\[6pt]
\displaystyle \frac{4n(2\pi)^{d-2}}{d!}\big(1+O_d(1/n)\big),&d\text{ even}.
\end{cases} \tag{1}
$$
Formula (1) gives a fixed-column asymptotic. Section 5 gives a separate sign theorem uniform all the way up to the dimension. For either parity of $n$, arbitrarily many fixed positive degrees have negative predicted sign. Taking the maximum of their finitely many thresholds proves the stated divergence for the entire sequence, not just a subsequence. Degrees 1 and 2 already show that every sufficiently large $E_n$ has at least one strictly negative coefficient.

## 2. Counting labelings and a two-variable generating identity

The December 2026 counterexample [certificate](https://the-omega-institute.github.io/trureturing-mdbook/Problems/crown-order-polytope-ehrhart-nonnegativity.html) already uses the min-matrix trace and two inclusive prefix sums. We recall that reduction for clarity and then derive a generating identity to analyze all large $n$.

For integral $t\ge0$, count order-preserving labelings by $0,\ldots,t$. If the bottom and top labels differ by $m-1$, the remaining labels have $m$ choices and there are $t+2-m$ choices of the endpoints. Given the two adjacent vertex labels, the edge between them can have any greater or equal label. Reverse the indices to obtain the transition matrix $M_m=(\min(i,j))_{1\le i,j\le m}$. Cycling around the vertices gives
$$ E_n(t)=\sum_{m=1}^{t+1}(t+2-m)\operatorname{tr}(M_m^n). \tag{2} $$

The eigenvalues of $M_m$ are $[4\sin^2((2j-1)\pi/(4m+2))]^{-1}$, $1\le j\le m$. Indeed $M_m=UU^\top$ for the lower triangular all-ones matrix $U$; its inverse is the discrete second difference with main diagonal $2,\ldots,2,1$ and sub/superdiagonal $-1$. Eigenvectors $\sin(i\theta)$ satisfy $v_0=0$ and $v_{m+1}=v_m$, giving $\theta=(2j-1)\pi/(2m+1)$. Consequently, for $z=4\sin^2 u$,
$$\det(I-zM_m)=\frac{\cos((2m+1)u)}{\cos u}.$$
The right hand side is a polynomial of degree $m$ in $\sin^2 u$, has precisely the required $m$ roots, and has value 1 at zero. Euler's cosine product gives
$$-\log\cos u=\sum_{k\ge1}a_k u^{2k},\qquad a_k=\frac{1}{k}(4/\pi^2)^k\sum_{\ell\ge1,\ \ell\ {\rm odd}}\ell^{-2k}.$$
With $u(z)=\arcsin(\sqrt z/2)$ and
$$ T_k(t)=\sum_{m=1}^{t+1}(t+2-m)((2m+1)^{2k}-1), $$
understood by polynomial continuation, the trace-log identity and (2) give
$$ E_n(t)= n\sum_{k=1}^n a_k T_k(t)[z^n]u(z)^{2k}. \tag{3} $$
For $n=1,2$ one may take (2) as definition for purposes of traces; the theorem concerns $n\ge3$. Each coefficient comparison involves finitely many terms, and equality for nonnegative integral $t$ proves the polynomial identity.

## 3. Double sums at half integers

Write $N=2k$, $a=3/2$, $h=t+5/2$, $b=5/2$. With Bernoulli polynomials in the convention $B_1(x)=x-1/2$, Faulhaber's formula yields
$$
T_k(t)=2^N\left[
h\frac{B_{N+1}(h)-B_{N+1}(a)}{N+1}
-\frac{B_{N+2}(h)-B_{N+2}(a)}{N+2}
\right]-\frac{(t+1)(t+2)}2. \tag{4}
$$
Indeed the half-integers summed in (4) range from $a$ to $h-1$, and $h-(m+1/2)=t+2-m$.

For fixed $d\ge1$ and $N\ge d$, the only terms of $2^{-N}[t^d]T_k(t)$ other than the explicit quadratic and, for $d=1$, $-B_{N+1}(a)/(N+1)$, are
$$
\frac{b}{N+1}\binom{N+1}{d}B_{N+1-d}(b)
-\frac{N+1-d}{d(N+1)}\binom{N+1}{d-1}B_{N+2-d}(b). \tag{5}
$$
The half-integer values distinguish the parities. For even $s=2q\to\infty$,
$$ B_s(b)=(-1)^q \frac{2s!}{(2\pi)^s}(1+O(2^{-s}))+O(s(3/2)^{s-1}). $$
For odd $s\ge3$ we have $B_s(b)=O(s(3/2)^{s-1})$, and the same bounds apply at $a$. These follow from $B_s(1/2)=(2^{1-s}-1)B_s(0)$, the exact even Bernoulli zeta values, and $B_s(x+1)-B_s(x)=s x^{s-1}$. For fixed $d$, exponential-times-polynomial errors from shifting the argument are negligible relative to the factorial terms. Set $D_{k,d}=[t^d]T_k(t)$. If $d$ is odd, only the first term of (5) has an even Bernoulli index; if $d$ is even only the second does. Simplifying the factorial factors yields
$$
D_{k,d}=(-1)^{k-r}\frac{N!}{\pi^N}
\begin{cases}
\displaystyle \frac{5(2\pi)^{d-1}}{d!}(1+O_d(1/k)),&d\text{ odd},\\[5pt]
\displaystyle \frac{2(N+1-d)(2\pi)^{d-2}}{d!}(1+O_d(1/k)),&d\text{ even}.
\end{cases} \tag{6}
$$
Thus for all $k\ge1$, after enlarging a constant to cover initial exceptions, $|D_{k,d}|\le C_d(2k)!\pi^{-2k}(k+1)^\epsilon$, where $\epsilon=0$ for odd $d$, 1 for even $d$. For sufficiently large $k$ the reverse bound holds up to a positive constant.

## 4. Dominance under arcsine substitution

Put $H(z)=(\arcsin(\sqrt z/2)/(\sqrt z/2))^2$. Coefficientwise $0\le H(z)\le(1-z/4)^{-1}$: the series of $\arcsin x/x$ is that of $(1-x^2)^{-1/2}$ with its $x^{2j}$ coefficient divided by $2j+1$. It follows that
$$
[z^n]u(z)^{2n}=4^{-n},\qquad
0\le[z^n]u(z)^{2k}\le 4^{-n}\binom{n-1}{k-1}\quad(1\le k\le n).
$$
For fixed $d$, divide the sum of absolute values of the $k<n$ terms in (3) by the absolute $k=n$ term. The bounds after (6), the uniform bound on the odd zeta sum in $a_k$, and $\binom{n-1}{k-1}n/k=\binom nk$ bound this ratio by
$$
C_d'\sum_{k=1}^{n-1}\binom nk A^{n-k}\frac{(2k)!}{(2n)!},\qquad A=\pi^4/4 .
$$
For $j=n-k\ge1$, the summand is
$$\frac{(A/2)^j}{j!(2n-1)(2n-3)\cdots(2k+1)}.$$
The sum is therefore $O_d(1/n)$ (bound all factors except $2n-1$ below by 1). Finally $n4^{-n}a_n=\pi^{-2n}(1+O(3^{-2n}))$. Apply (6) with $k=n$ to obtain (1).

## 5. Uniform signs and the exact eventual count

For $d\ge3$, put $l=2k+1-d$. Simplifying (5), **without fixing $d$**, gives the exact identity
$D_{k,d}=\frac{4^k(2k)!}{d!}G_l,\qquad
G_l=b\,\frac{B_l(b)}{l!}-l\,\frac{B_{l+1}(b)}{(l+1)!},\quad l\ge0.$
Here $G_{-1}=1$ by the leading term in (4) and $G_l=0$ for $l<-1$ by degree. Formula (5), now also valid for $d=N+1$, follows from (4) in this boundary case directly. With $F(x)=xe^{bx}/(e^x-1)$ the Laurent series for $G_l$ is
$$
\Gamma(x)=\sum_{l=-1}^\infty G_l x^l=bF(x)-F'(x)+F(x)/x
=\frac{xe^{(7/2)x}}{(e^x-1)^2}.
$$

We record explicit signs of this single universal sequence:
$$
G_l<0\quad\Longleftrightarrow\quad l\ge26\text{ and }l\bmod4\in\{2,3\},\qquad l\ge-1, \tag{7}
$$
with no zero entries. For $l\ge40$, compare each $B_s(b)/s!$ to $B_s(1/2)/s!$. The error, multiplied by $(2\pi)^s$, is bounded by $R_s=(4/3)10^s/(s-1)!$ for $s\ge1$, since $3\pi<10$. For $l\ge40$, $R_l<10^{-5}$ and $R_{l+1}/R_l=10/l$. Thus the error in $(2\pi)^lG_l$ from shifting both arguments is at most $(b+10/(2\pi))R_l$. At $1/2$ only the even-index term survives. Its absolute normalized size is at least $b$ for $l$ even, $l/(2\pi)$ for $l$ odd, since $2(1-2^{1-s})\zeta(s)>1$ for even $s\ge2$. Its sign is $(-1)^{\lfloor l/2\rfloor}$. This proves (7) there. For the 41 remaining entries, write $y_r=G_{r-1}$. Comparing coefficients in $x\Gamma(x)((e^x-1)/x)^2=e^{7x/2}$ gives the following short exact rational certificate:
$$
y_r=\frac{(7/2)^r}{r!}-\sum_{i=1}^r\frac{2^{i+2}-2}{(i+2)!}y_{r-i}\quad (0\le r\le40).
$$
There are no zeros and the negative $l$ in $[-1,39]$ are $26,27,30,31,34,35,38,39$ (evaluated independently by the companion script).

The same estimates give absolute constants bounding $|G_l|$ above and below by positive multiples of $(2\pi)^{-l}(l+2)^{l\bmod2}$ for all $l\ge-1$: use the factorial estimates for $l\ge40$ and the finite nonzero certificate for the rest. Thus for $j\ge1$, uniformly in $l\ge-1$,
$|G_{l-2j}|\le C(2\pi)^{2j}|G_l|.$
This also holds when $l-2j<-1$, by the zero convention. For $3\le d\le2n+2$ set $l=2n+1-d$ in (3). Dividing by its nonzero diagonal term, the factor from $D_{k,d}/D_{n,d}$ is bounded in magnitude by
$C\,4^{k-n}\frac{(2k)!}{(2n)!}(2\pi)^{2(n-k)}.$
After including $a_k/a_n$ and the arcsine coefficient, this is precisely the bound of §4 with $A=\pi^4/4$, now with an **absolute** constant instead of $C_d'$. The diagonal term determines all signs simultaneously for large enough $n$, so each sign is that of $G_{2n+1-d}$. Degrees 1 and 2 obey the same assertion by (1). The constant term is always 1. In particular the negative entries are exactly the columns $d\ge1$ with $2n+1-d\ge26$ and $2n+1-d$ congruent to 2 or 3 modulo 4. Among integers from 0 through $2n$ there are $n$ in these two residue classes, of which 12 are below 26. **The exact number of negative Ehrhart coefficients is therefore $n-12$ for every sufficiently large $n$.** This proof does not identify the smallest $n$ from which the formula always holds.

## Scope and references

- The starting question is Teemu Lundström and Leonardo Saud Maia Leite, [*Order polytopes of crown posets*](https://arxiv.org/abs/2504.05123), §6: Question 6.4 in the published version, Question 6.5 in arXiv v5. We distinguish the full polygon face lattice from the crown obtained by omitting its bottom and top.
- A [public December 2026 certificate](https://the-omega-institute.github.io/trureturing-mdbook/Problems/crown-order-polytope-ehrhart-nonnegativity.html) had already given the negative coefficient $[t]E_{13}(t)=-298495711/35302608$. We use it as an independently checkable benchmark, not as a new result. The contribution of this note is the infinite-family fixed-degree asymptotic and the complete eventual sign pattern.
- Related but distinct: [*Stanley's non-Ehrhart-positive order polytopes*](https://arxiv.org/abs/1806.08403) determines signs for another family; [*Skew shapes, Ehrhart positivity, and beyond*](https://londmathsoc.onlinelibrary.wiley.com/doi/10.1112/plms.70204) (Theorem 7.7) treats positivity of circular fences without these two extra extreme elements. Results about the roots of the $h^*$-polynomial of the crown also do not concern ordinary monomial coefficients of the face-lattice order polytope.

Run `python3 verify_polygon_ehrhart.py 7 13 18 25 32 40 --direct` for two exact trace implementations, or `python3 verify_polygon_ehrhart.py --full-range 70` to compare all signs for $3\le n\le70$. The companion `verify_polygon_ehrhart.py` recomputes exact low-degree coefficients from integer label counts and Newton interpolation. With `--direct` it cross-checks Newton trace identities against integer matrix-vector propagation on every alphabet used. For $n=18,25,32,40$ the computed signs in degrees 1 through 8 already match (1); $n=7,13$ illustrate that asymptotic thresholds are needed.

Research note, 5 December 2026 (Beijing time). The mathematical research and drafting were performed with OpenAI AI assistance. This is not a peer-reviewed result.
