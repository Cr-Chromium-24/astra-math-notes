# A common two-hue arc isolates its center in 81919

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra, including Persistent, and independently checked within the project; not peer reviewed.*

Use the purified dense-open sample of $81919$, with $O_i=\operatorname{int} F_i$, $F_i=\overline{O_i}$. The result needs the [large-component finiteness theorem, §§1–6](large-component-cycle-packing.md) for the selected core hue, but **no** saturation or closed-admission minima. In particular it applies in the dense-open sample obtained inside the original closed lists. Write $S(z)$ for the unit circle at $z$, $u(t)=(\cos t,\sin t)$, and $Z_a$ for the set of robust cycle sites through $a$.

**Theorem.** Suppose $a\in\{1,2,3\}$, $j\ne a$, and $p\in F_a\cap F_j$. Let a nonempty open arc $A\subset S(p)$ have exact support $aj$ at every point. Then:

1. The component $K$ of $F_a$ containing $A$ has at least two distinct points of $Z_a$. For every compact nondegenerate subarc $A_0$ interior to $A$, all sufficiently close $y\in O_j$ to $p$ satisfy
$$
                   A_0+(y-p)\subset O_a\cap K .
$$
2. There is a single $\sigma\in\{-1,1\}$ for the whole arc such that, for each such $A_0$, there are constants $c,r>0$ with
$$
\begin{aligned}
 \sigma u\cdot(y-p)&\ge c|y-p| &&(y\in F_j,\ |y-p|<r),\\
 \sigma u\cdot(z-p)&\le-c|z-p| &&(z\in F_a,\ |z-p|<r)
\end{aligned}
\quad\text{for all }p+u\in A_0 .
$$
In particular $p$ is an **isolated point of $F_a\cap F_j$**. This conclusion does not require the components at the center to be nontrivial.
3. For a possibly smaller $r>0$ the open half-collar
$$
             p+(1+s)u,\qquad p+u\in A_0,\quad 0<\sigma s<r
$$
misses $O_a+S^1$, i.e. its points cannot have a genuine $a$ unit neighbor. If the component of $F_a$ through $p$ is nontrivial, the opposite open half-collar is entirely genuine $j$.

The isolation in part 2 is stronger than absence of a robust edge: even a sequence of other isolated contacts cannot approach this center. The theorem does not yet say that the half-collar in part 3 is entirely genuine $a$ without further assumptions.

## 1. Large translated arcs cannot be in components without two cycle sites

Translate $p$ to zero. Fix a compact nondegenerate $A_0$ as above and a connected open neighborhood $W$ of it with only supports $a,j$. This is possible by closedness of the other supports. For all sufficiently small $y\in O_j$, the arc $A_0+y$ lies in $W$, misses $F_j$ by genuine-to-closed unit noncontact, and hence is entirely in $O_a$. Denote its $F_a$ component by $K_y$. Its diameter is at least the fixed positive diameter of $A_0$.

Suppose $K_y$ contains at most one point of $Z_a$. Fix $x\in A_0+y$. By the [two-distinct-cycle-points proof](two-distinct-cycle-points.md) there is some $b\ne a$ and a compact connected barrier $H\subset K_y\cap F_b$ enclosing $x$, meaning $x$ belongs to a bounded complementary component. We recall why the **same-component** clause holds: in that proof the positive mesh components have all Hausdorff limits contained in $K_y$; the separating monochromatic paths lie on their boundaries, with closing segments of length tending to zero at the unique possible cycle point of $K_y$. Thus the limiting barrier still lies in $K_y$.

Each genuine closure component has diameter at most one by connectedness and genuine-to-closed noncontact. Each bounded complementary component of $H$ lies in its convex hull, which has the same diameter as $H$, at most one. Consequently a connected unit circle missing $H$ cannot meet the bounded complementary component containing $x$: the whole circle of diameter two would then lie there.

If $b=j$, the circle $S(y)$ misses $F_j$ yet contains $x$, impossible. Otherwise $H$ misses all of $W$, since $b\notin\{a,j\}$. Thus $W$ lies in that same bounded complementary component. Choose $z\in O_a$ sufficiently close to zero, possible by the center support. Then $S(z)$ meets $W$ yet misses $K_y\subset F_a$, again impossible. This proves the two-cycle assertion for $K_y$.

These large components all lie in a fixed bounded disk. By large-component finiteness there are only finitely many of them: each contains a through-$a$ site, necessarily different from the exceptional triangle $456$, and different components have disjoint such sites. Any component arising along a sequence $y\to0$ contains $A_0$ by closedness, so must be the component $K$ containing $A$. All sufficiently close translations therefore lie in this one $K$, proving part 1.

## 2. Opposite signed center cones

For $h=a,j$, every limiting secant direction $d$ of $F_h$ at zero has $u\cdot d\ne0$ throughout $A$. Otherwise the scalar product would change sign across an interior point, and a sufficiently close nonzero point of $F_h$ in the approaching sequence would have distances to $A\subset F_h$ strictly straddling one. This is impossible: approximate the point genuinely, keeping the strict inequalities, and use connectedness of the arc. The sign for a given $d$ is constant throughout the arc. All limiting directions can be obtained from genuine points by approximating with errors little-oh of their distances to zero.

Take any limiting direction of each hue, and suppose their signs agree. Fix an interior $u\in A_0$. For some fixed sufficiently small $y\in O_j$ from the chosen approach, the sign of $|u+y|^2-1$ equals this common sign. We have $u+y\in K$ by part 1. For arbitrarily small $z\in O_a$ from the other approach, the sign of $|u+y-z|^2-1$ remains the common sign, whereas that of $|u-z|^2-1$ is opposite. This strictly straddles the connected $K$ from $z$, impossible. Thus every limiting direction of one hue has the opposite sign to every limiting direction of the other. Both limiting sets are nonempty by closure and openness. Compactness of the limiting direction sets and $A_0$ gives the uniform inequalities in part 2.

## 3. What the two signs imply for the collar

Suppose some points of the indicated half-collar with $s\to0$ have genuine $a$ unit partners $z$. Pass to a subsequence with $u\to u_0\in A_0$ and $z\to z_0\in F_a$. Necessarily $z_0=0$ or $2u_0$: any other unit incidence is transverse to the interior of $A$ at $u_0$ and gives a strict straddle. The first case is impossible by part 2, since
$$
       |(1+s)u-z|^2-1=2s+s^2-2(1+s)u\cdot z+|z|^2
$$
has the strict sign of $\sigma$ for small $s,z$ on the stated side.

For $z_0=2u_0$, if $\sigma=-1$ then $|z|\le 2+s<2$. Thus $S(z)$ meets the unit circle at zero near $u_0$, violating genuine-to-closed noncontact with $A$. If $\sigma=1$, the limiting $2u_0\in F_a$ has distance greater than one to any other point of $A$. But by parts 1–2, for sufficiently small $y\in O_j$ it has distance strictly less than one to $u_0+y\in K$. This strictly straddles $K$, also impossible.

Finally if the component of $F_a$ through zero is nontrivial, take a fixed sufficiently small nonzero $z$ of that component. For $u\in A_0$ the sign of $|u-z|^2-1$ is $\sigma$, uniformly. A point just on the opposite side has this same sign from $z$ but the opposite sign from zero. It cannot be in $F_a$ by nonstraddling of the center component. Thus only $j$ is supported, proving the last assertion.
