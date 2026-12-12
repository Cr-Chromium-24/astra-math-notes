# The far-arc obstruction in a unit crescent

Suppose a unit-distance coloring has pairwise disjoint genuine open sets $O_i$ of dense union in the real plane. Put $F_i=\overline{O_i}$. All genuine unit pairs must be proper, and all genuine unit-equilateral triangles must have unordered palettes in a fixed family $\mathcal M$ of three-element sets.

**Theorem.** Suppose $p,q$ are unit apart and, for each $i\in J$, a connected subset of $F_i$ contains both $p,q$. Then **at least two** members of $\mathcal M$ are disjoint from $J$.

In particular, for six labels no unit pair can lie in the same components of three different genuine closures. If only one palette is allowed away from a particular pair of labels, the same conclusion already holds for those two closures.

## 1. One allowed palette forces local constancy

A genuine point of hue $i$ cannot be unit from any point of $F_i$, by a common translation into the genuine opens. Hence distances from a point of $F_i$ to a connected subset of $F_i$ cannot strictly straddle one: strict inequalities persist at a genuine approximation. In particular every connected subset of $F_i$ has diameter at most one.

Normalize $p=0,\ q=(1,0)$. The open crescent
$$
                W=\{x:|x|<1<|x-q|\}
$$
misses each $F_i$ with $i\in J$, by the strict comparison with $p,q$. Assume for contradiction at most one palette remains. Any unit-equilateral triangle inside $W$ can be translated arbitrarily slightly inside $W$ to make all vertices genuine, so if there is such a triangle there must be one remaining palette $T$.

Let $V\subset W$ consist of the points that are vertices of a unit-equilateral triangle wholly inside $W$. It is open by translation. Each point of $V$ has **only one supported hue**. Indeed its supported labels lie in $T$, by approximating the vertex genuinely in any supported hue, then making the other vertices genuine by a still smaller translation. If at least two hues were supported there, [local robust connectedness](robust-contact-cycles-closed-cover.md) would give a robust pair: a nondegenerate compact continuum of their common support in every neighborhood. By [genuine wheels on shrinking continua, §1](common-star-no-genuine-support-continuum.md), take such a center near the point with two genuine peripheral vertices close to the other vertices of the chosen triangle, retaining all three positions in $W$. Approximating the center in either of its two hues by translation preserves the two genuine peripheral labels. They cannot be completed by two different labels to the same three-element palette $T$. This proves the assertion. The unique supported hue is locally constant on $V$, by closedness of all other supports.

## 2. A connected collar spanning more than sixty degrees

Write $u(t)=(\cos t,\sin t)$, $\kappa=\pi/3$. For $2\kappa<t<4\kappa$, set
$$
 s=(t-2\kappa)/2,\qquad y=u(t),\qquad
 x=y-u(t-s),\qquad z=y-u(t+\kappa-s).
$$
The three points are unit equilateral. Both $x,z$ are strictly inside the unit disk about $p$, since $0<s<\kappa$ and their norms are $2\sin(s/2)$ and $2\sin((\kappa-s)/2)$. They are strictly outside the disk about $q$: indeed
$$
\begin{aligned}
 |x-q|^2-1&=4\sin(t/2)\bigl[\sin(t/2)-\sin(t/2-s)\bigr],\\
 |z-q|^2-1&=4\sin(t/2)\bigl[\sin(t/2)-\sin(t/2+\kappa-s)\bigr].
\end{aligned}
$$
Here $t/2-s=\kappa$ and $t/2+\kappa-s=2\kappa$, while $\kappa<t/2<2\kappa$, so both expressions are positive. Also $|y-q|=2\sin(t/2)>1$.

Choose a closed subinterval of $(2\kappa,4\kappa)$ of length strictly greater than $\kappa$. The strict margins just obtained are uniform on this interval. For every sufficiently small fixed $\varepsilon>0$, translate each corresponding triangle by $-\varepsilon u(t)$. Then all three vertices lie in $W$; in particular the entire connected arc
$$
                           (1-\varepsilon)u(t)
$$
on the chosen interval lies in $V$. By §1 this arc has a single supported hue. For sufficiently small $\varepsilon$ its endpoints are farther than one apart, contradicting the diameter bound. This proves the theorem.

Only the dense-open representative is used. No boundary regularity, unit-circle saturation or minimization of admissions is needed.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
