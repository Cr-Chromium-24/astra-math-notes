# Full quadratic rotation stock: exact mod-12 criterion

Research note, 11 December 2026. Developed with GPT-6.2 Astra Ultra and independently checked; not peer reviewed.

This is a number-theoretic extension of the [one-field mixed-contact theorem](quadratic-rotation-stocks-one-field.md). It uses Hasse–Minkowski and strong approximation for a simply connected spin group; it is not needed for the general stock-union coloring theorem.

**Theorem.** For $K=\mathbb Q(\sqrt{-D})\ne\mathbb Q(\sqrt{-3})$, with $D$ positive squarefree, let the common-pivot stock union range over **all** norm-one $\eta\in K$. Its ordinary chromatic number is exactly four if $D\equiv11\pmod {12}$, and exactly three otherwise.

By the prior theorem the four case is exactly a represented triangular norm $N\equiv0\pmod3$ with $4N-1=Dm^2$. Necessity of $D\equiv11\pmod {12}$ is immediate: $m$ is odd and prime to three, so $m^2\equiv1\pmod{12}$. For sufficiency it suffices to solve
$$
Q(x,y,m)=x^2+3y^2-Dm^2=1,\qquad
x,y,m\in\mathbb Z,\quad x\equiv y\pmod2,\quad m\ {\rm odd},\quad 3\mid x.
$$
Then $N=(Dm^2+1)/4=(x^2+3y^2)/4$ is the required norm, since it equals the lattice norm of $(x-y)/2+y\lambda$. Positive $N$ is automatic; $m\ne0$, and $3\mid N$.

## 1. Rational spinor class and local integral targets

Let $e=(1,0,0)$. For any $Q$-unit vector $v=(x,y,m)$ over a field of characteristic zero with $x\ne-1$, let $T_v=r_{e+v}r_e$, with $r_u$ the orthogonal reflection in the vector $u$. Thus $T_v\in \mathrm{SO}(Q)$, $T_ve=v$, and its spinor norm is the squareclass of $2(1+x)$, since $Q(e+v)=2(1+x)$ and $Q(e)=1$. We will use the single transport class $2$.

**At 3:** use $x=y=0$, $m=\sqrt{-1/D}\in\mathbb Z_3^\times$, since $D\equiv-1\pmod3$. This has the needed divisibility of $x$ and $1+x=1$.

**At 2:** $D$ is $3$ or $7\bmod8$. In the latter case use the same $x=y=0,m=\sqrt{-1/D}\in\mathbb Z_2^\times$. In the former case use $x=3,y=1,m=\sqrt{11/D}\in\mathbb Z_2^\times$. Both square roots exist by the odd-unit square test mod 8. These choices fulfill the desired parity and make $1+x$ an exact nonzero square.

**At a prime $p\mid D$, $p\ge5$:** choose $k,u\ne0$ mod $p$ with $k^2+3u^2=2$ mod $p$. A nondegenerate binary form over $\mathbb F_p$ represents a nonzero value in $p-1$ or $p+1$ ways, according as it is split or anisotropic; at most four solutions lie on the coordinate axes. This guarantees the choice for $p\ge7$; $p=5$ has $k=2,u=1$. Lift $k$ to a unit in $\mathbb Z_p$ and take
$$
x=k^2-1,\qquad m=0,\qquad y=k\sqrt{(2-k^2)/3}\in\mathbb Z_p .
$$
The square root exists by Hensel at the nonzero root $u\bmod p$. The equation $Q=1$ holds, and $1+x=k^2$ gives the same required transport class.

**At other finite primes $p\ge5$:** if the integral target is taken to be $e$, a spinor correction is available. Its binary orthogonal complement is the nondegenerate unimodular form $\langle 3,-D\rangle$ at $p$. Both units $1$ and $2$ are represented over $\mathbb F_p$, and their nonzero solutions lift to $\mathbb Z_p$ by Hensel. Product of reflections in two such lifted vectors fixes $e$, lies in $\mathrm{SO}(Q)$, and has spinor class $2$.

## 2. Rational base point of class 2 and strong approximation

Consider the four-variable projective rational quadric
$$
X_0^2+3T^2-DU^2-2W^2=0.
$$
It is isotropic over $\mathbb R$, and over $\mathbb Q_p$ for $p\ge5$ by using $U=0$: the nondegenerate ternary form $\langle1,3,-2\rangle$ has a smooth nontrivial zero modulo $p$, which lifts. At 2 and 3, the local points $v=(x,y,m)$ from §1 have $1+x=k^2\ne0$. Put $t=y/(1+x),u=m/(1+x),w=1/k$. Then
$$
1+3t^2-Du^2=\frac{2}{1+x}=2w^2,
$$
so they furnish the remaining local isotropic points. Hasse–Minkowski yields a rational isotropic point on the projective quadric. Since the nondegenerate quadric now has a rational point, its standard projection parametrization gives Zariski-dense rational points; choose one with $X_0W\ne0$. Normalize $X_0=1$, write the other coordinates $t,u,w$, set $q=3t^2-Du^2=2w^2-1$, and take
$$
v_0=\left(\frac{1-q}{1+q},\frac{2t}{1+q},\frac{2u}{1+q}\right).
$$
This is a rational $Q$-unit vector and $T_{v_0}$ has spinor class $4/(1+q)=2/w^2$, exactly class $2$.

Let the finite set of special primes consist of 2, 3, divisors of $D$, and the denominators of $v_0$. At primes of the first three types the $\mathrm{SO}(Q)(\mathbb Q_p)$ element $T_{v_p}T_{v_0}^{-1}$ sends $v_0$ to the prescribed integral target and has trivial spinor norm, hence lifts to $\operatorname{Spin}(Q)(\mathbb Q_p)$. At any remaining denominator prime, use the stabilizer correction from §1 after $T_{v_0}^{-1}$ to obtain a transport to $e$ with trivial spinor norm. At each special prime choose an open neighborhood of the resulting spin element whose action on $v_0$ still ensures integrality, and at 2,3 keeps the specified congruences. At every other prime take the compact open subgroup preserving the standard integral lattice, possible since $v_0$ is integral there. These conditions give a nonempty open finite-adelic set; one can take the usual integral stabilizers at all good primes.

The group $\operatorname{Spin}(Q)$ is simply connected and absolutely almost simple of type $A_1$. Its real group is noncompact since $Q$ has real signature $(2,1)$. Strong approximation away from the real place gives a rational spin element in the finite-adelic open set. Its image of $v_0$ is integral at every finite place and therefore in $\mathbb Z^3$. This is the required solution of $Q=1$ with both congruence conditions. The resulting two triangular stocks and a finite side-adjacent face chain in each stock give the finite non-three witness from the preceding theorem. No bound on the least such norm $N$ is claimed.

Standard inputs: [Voight, *Quaternion Algebras*, Theorem 14.3.3](https://link.springer.com/chapter/10.1007/978-3-030-56694-4_14) for Hasse–Minkowski; [Kneser](https://www.degruyterbrill.com/document/doi/10.1515/crll.1965.218.190/html) and [Rapinchuk, Theorem 2.3](https://library.slmath.org/books/Book61/files/70rapi.pdf#page=13) for strong approximation.
