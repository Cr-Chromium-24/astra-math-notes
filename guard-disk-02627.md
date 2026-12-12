# A guard disk of radius 0.2627 is impossible in either pendant profile

*Research note, 12 December 2026. Developed with GPT‑6.3 Astra Ultra and independently checked within the project; not peer reviewed.*

**Theorem.** In any proper ordinary six-coloring of the real plane or the algebraic plane whose unit-equilateral palettes are allowed by **98047** or **81919**, an open disk monochromatic in the distinguished hue 6 has radius at most
$
 a=\frac{1}{2\sin(5\pi/24)},\qquad s_*=\frac{\sqrt3\,a-1}{2},
 \qquad
 \boxed{\displaystyle R_*=\sqrt{1+a^2-2a\sqrt{1-s_*^2}}<0.2627}.
$
Here $a,s_*$ are auxiliary constants; $R_*\simeq0.2626966169$ is the radius bound. On the algebraic plane the condition concerns all algebraic points of the indicated real disk.

More generally it suffices that the link $L_6$ of allowed pairs beside 6 has **no edge internal to $345$**, and that 1 and 2 have **at most one common neighbor** in this link. The links in the two cases above are
$
  \begin{array}{c|l}
  98047&12,\ 13,\ 23,\ 24,\ 15\\
  81919&12,\ 13,\ 23,\ 14,\ 15 .
  \end{array}
$
Their shared neighbor is 3. No global or local minimum of an admission is needed. In particular the result addresses the prescribed disk of the **original** coloring, not merely the openings of a replacement chosen for convenience.

## 1. Dense opens and the annular projected charts

Suppose a disk of radius $R_0>R_*$ is entirely 6. Use the [closed-list ordinary transfer and dense-opening theorem](closed-list-palette-dense-open.md), forbidding the other five labels in this particular open disk by taking its closed complement for each of their admissions. We obtain a sample with dense union of disjoint genuine opens $O_i$, still containing the whole disk in $O_6$, and obeying the strict laws on all-genuine edges and triangles. Let $F_i=\overline{O_i}$. No genuine site is unit from its own closed support, by small translation. In particular, distances from any point of $F_i$ to a connected set in $F_i$ cannot strictly straddle one: the brackets would persist at a genuine approximation and give a forbidden unit contact by connectedness.

Let $W$ be the open unit shadow of the disk, i.e. the set of points unit from some point of the disk. It misses $F_6$. Project the other five hues onto three by retaining 1 and 2 and merging $345$ into one symbol $C$. Denote the three projected closed supports in $W$ by $P_1,P_2,P_C$, so $P_C=(F_3\cup F_4\cup F_5)\cap W$. For any two genuine points on a unit edge with a common equilateral apex in the disk their projected colors are distinct by the guard-link hypothesis. **No general unit-avoidance of $P_C$ is asserted.**

At $y\in W$ consider the graph $T_y$ on the supported projected colors, joining a pair if its common support contains a nontrivial compact continuum in every neighborhood of $y$. This is the robust graph of the projected closed cover. We recall the elementary chart construction from the [planar closed-cover argument](robust-contact-cycles-closed-cover.md). Choose a small open ball about $y$ in $W$ meeting only the supported labels and whose closed intersection with each nonrobust pair is totally disconnected. Paths in this ball between genuine sites can be chosen to avoid all these finitely many compact totally disconnected sets by planar detour. The labels encountered have connected overlap graph since their closed preimages cover the connected parameter interval. Hence $T_y$ is connected, using the presence of genuine sites of each supported hue arbitrarily close to $y$. In a common neighborhood of a physical mesh edge in several such charts, the same construction gives one graph path between genuine endpoint labels valid in **all** the charts, avoiding the finite list of their exceptional compact sets. Reverse the path on reversal.

Let $y,z$ be adjacent unit slots with an equilateral apex $h$ in the open disk. Write $z=y+R^\sigma u$ where $h=y+u,\ |u|=1,\ R$ denotes rotation through $\pi/3$, and $\sigma=\pm1$. We need these facts.

* Every edge of $T_y$ forces its missing projected vertex at $z$. For a robust edge take arbitrarily small witnessing continua and directions near $u$, retaining the guard margin. The reflected positions obtained by adding a short unit arc to a nontrivial continuum have interior, hence contain a genuine point. As usual, for a sufficiently short nonzero secant of the continuum one can pick a direction strictly inside the angular interval with absolute projection of the secant bounded below by a fixed positive multiple of its length. The midpoint plus that direction strictly brackets distance one at the two endpoints. Connectedness gives a neighborhood of hits, keeping directions in the interval by small diameter. See also [the common-star proof, §1](common-star-no-genuine-support-continuum.md). At a true reflected point the two source colors can be approximated separately while preserving the true partner and guard margins by translation. The reflected point must therefore have the missing color; pass to limits. In the special case of edge **12**, the reflected site belongs to the **literal** $F_j$ of the unique common link neighbor $j$, not just $P_C$. If the common neighbor set is empty, such an edge is impossible.
* If $T_y$ is a singleton, its vertex is absent from $T_z$. Otherwise translate $z$ into the corresponding genuine projected color with $y$ still in the singleton neighborhood and the guard in the disk. Make the $y$-slot genuine too by a further small translation, impossible.
* A projected triple intersection in $W$ has no nontrivial compact continuum. A small subcontinuum with a fixed interval of true guard directions would, by the same interior argument, have a genuine reflected partner. This partner could not have **any** projected color. For the small subcontinuum one may use boundary bumping as in the common-star proof. Thus $T_y$ cannot be a triangle: varying the guard along an open arc would put its reflected arc in the triple intersection. Consequently every $T_y$ is a vertex, an edge, or a two-edge path.

Two adjacent slots cannot both have two-edge paths. In fact the two edges at $y$ would force an arc through $z$ in two projected supports by the first rule. Likewise the two edges at $z$ would force a two-support arc through $y$. Write this latter arc as $y'=z+R^\tau d$ for directions $d$ in an interval with $z+d$ still in the guard disk. Vary that guard slightly on the unit circle about $y'$. The inner reflected positions are
$
                            z+(1-e^{i\delta})R^\tau d .
$
All genuine sites of this two-angle image have the single projected color not in the support pair at $y'$, by translating each supported label separately. The image is locally open for small nonzero $\delta$, and contains the two short opposite open cones about the tangent directions to the first arc at $z$: the polar displacement has modulus $2|\sin(\delta/2)|$ and argument $\arg(R^\tau d)+\delta/2-\operatorname{sgn}(\delta)\pi/2$. No other projected support can enter this open image. But the first two-support arc enters one of these cones. This is a contradiction.

In particular **adjacent chart trees have no common edge**. For two single edges this follows from the missing-vertex rule; if one has two edges the only possible neighboring edge joins its two leaves.

## 2. Two radii and one integer degree

Use the two radii and slot separations
$
     b=\frac1{2\sin(\pi/7)},\quad \lambda_b=\frac{2\pi}7;
     \qquad
     a=\frac1{2\sin(5\pi/24)},\quad \lambda_a=\frac{5\pi}{12}.
$
On each circle, slots shifted by the indicated angle are unit apart; their nearer common equilateral apex has radius
$
                  \left|\sqrt{\rho^2-\tfrac14}-\frac{\sqrt3}2\right|
                       \qquad(\rho=a,b)
$
about the circle center. Both values are less than $0.23<R_*$. The whole annulus of radii $[a,b]$ belongs to $W$, even after a sufficiently small shift of origin. For instance $0.8213<a<0.8214,\ 1.14<b<1.17$; the latter follows from $0.43<\sin(\pi/7)<0.438$ by the elementary sine bounds. Choose such a shifted origin so there is still a concentric disk of radius $r>R_*$ inside the genuine 6 disk and genuine angular slots are dense on both circles. For each basis angular interval the existence of a genuine site on it is an open dense condition on the shifted origin by translation and density of the genuine union. Countable intersection gives the choice.

Triangulate this closed annulus with boundary intervals of equal angular length $2\pi/N$, $N$ a sufficiently large multiple of 7 and 24. A common tiny rotation can put **all** boundary vertices in the genuine union by finite intersection of open dense angular sets. For the interior triangles take ordinary small charts as above. For each boundary use synchronized charts: group intervals by the rotation of length $\lambda_\rho$; each orbit has length 7 or 24. Choose charts at a single corresponding orbit of slots so each interval lies inside its chart. This is possible by taking the finite common angular neighborhoods of an orbit of slots, then a Lebesgue number on the angular circle and sufficiently fine intervals. Use a sequence for which all chart radii and mesh diameters tend to zero. The physical mesh can be drawn in polar coordinates; choose genuine representatives of interior vertices sufficiently close in all incident charts. Give each edge a graph path common to all its incident charts, including the synchronized chart on the boundary, as in §1.

Realize the three-color graph as the circle of one turn with labels $1,2,C$ at $0,1/3,2/3$ and edges the intervening short arcs. Each triangle boundary walk lies in a chart tree, so has zero winding. Summing the windings, internal paths cancel; hence the two boundary maps, **both read with increasing angle**, have the same integer degree $D$.

On each boundary traverse its chart paths without pausing. At a constant path in a nonsingleton chart take a tiny excursion of length less than $1/6$ in an incident edge and back. This does not change the degree. Within each slot orbit of intervals, stagger all interior vertex visits among the nonsingleton traversals, which is possible by independently choosing strictly increasing intermediate times. Consequently the resulting continuous maps $f_\rho$ satisfy
$
                     f_\rho(t+\lambda_\rho)\ne f_\rho(t).
$
Indeed adjacent trees have disjoint edge interiors, and when one nonsingleton traversal is at a vertex the other is not. Singleton vertices are excluded from the neighboring chart. At the subdivision vertices the actual projected labels are proper by the true guard margin.

For a real lift $g_b$ there is one integer $m$ such that the difference $g_b(t+\lambda_b)-g_b(t)$ always lies in $(m,m+1)$. On a sampled 7-orbit its seven fractional parts are $1/3$ or $2/3$; summing gives an integer between $7/3$ and $14/3$, so
$
                           D\equiv3\ \text{or}\ 4\pmod7.
$
In particular $n=|D|\ge3$, and $n$ is either 3, 4, or at least 10. There is no assumption that degrees stabilize along the sequence of meshes.

## 3. Three separated literal seams on the smaller circle

On the inner circle use a lift $g$, negated if necessary so its degree is $n>0$. The mean of $g(t+\lambda_a)-g(t)$ is $5n/24$ by subtracting the linear drift. The difference is continuous and never integral, so it is always strictly below
$
                    L=1+\left\lfloor\frac{5n}{24}\right\rfloor .
$
We have $3L\le n$ for $n=3,4$ and for $n\ge10$. For any real level $c$, the **first** time on the entire real line that $g$ equals $c$ exists since $g$ has positive drift. Denote it by $T(c)$. Then
$
           T(c+L)>T(c)+\lambda_a,\qquad T(c+n)=T(c)+2\pi .
$
For the strict inequality, at time $T(c+L)-\lambda_a$ the lift is already strictly above $c$, so by continuity $c$ was crossed earlier.

Take $c=1/6$, or $-1/6$ if the lift was negated. The three levels $c,c+L,c+2L$ thus have first crossings separated cyclically by more than $\lambda_a=75^\circ$. Each is the midpoint of the projected edge **12**, so the corresponding small boundary chart has a robust 12 edge. The tiny excursions cannot reach a midpoint. Since the two projected preimages are both singletons, these are literal 12 edges. Passing to a subsequence yields three actual robust 12 points on the radius-$a$ circle with cyclic gaps at least $75^\circ$, by closedness of the robust edge locus locally in $W$.

Some pair has smaller angular separation in $[120^\circ,180^\circ]$. If all gaps are at most $180^\circ$, take the largest; otherwise the two smaller gaps together are at least $150^\circ$. Rotate coordinates so this pair is $y_\pm=ae^{\pm i\phi}$, $\pi/3\le\phi\le\pi/2$.

## 4. The two reflected arcs force a strict straddle

Choose $\beta>0$ with $\sin\beta$ slightly larger than $s_*$, so close that
$
                     1+a^2-2a\cos\beta<r^2.
$
For every $\tau\in[-\beta,\beta]$, use the guard sites $e^{\mp i\phi}(a-e^{\pm i\tau})$ at the two seams. Their squared radii are $1+a^2-2a\cos\tau$, so both are genuine 6. The literal reflection rule of §1 puts the arcs
$
        z_-(\tau)=e^{-i\phi}\bigl(a-e^{i(\pi/3+\tau)}\bigr),
                 \qquad z_+(\tau)=\overline{z_-(\tau)}
$
in the same **literal** support $F_j$ of the unique common link neighbor. If there is no such neighbor the contradiction occurred already at §3.

Put $X_\tau=a-\cos(\pi/3+\tau)$, $Y_\tau=\sin(\pi/3+\tau)$. At either endpoint $\tau=\pm\beta$, both $X_\tau,Y_\tau$ are positive, with $X_\tau<0.53,\ Y_\tau>0.73$. The distance is
$
                     |z_--z_+|=2(X_\tau\sin\phi+Y_\tau\cos\phi).
$
It decreases in $\phi\in[\pi/3,\pi/2]$, since $X_\tau\cos\phi-Y_\tau\sin\phi<0$. At $-\beta$ it is therefore at most
$
                       \sqrt3\,a-2\sin\beta<1 ;
$
at $+\beta$ it is at least
$
                 2a-\cos\beta+\sqrt3\sin\beta>1 .
$
To justify the last strict bound even at the limiting choice use $a>0.8213,\ s_*>0.211,\ \cos\beta<0.978,\ \sqrt3>1.732$.

These opposite strict comparisons are impossible for the two connected arcs in $F_j$. Indeed each point on the first arc must be at distances all at most one or all at least one from the second by nonstraddling. These alternatives cannot both hold at the same point in this argument unless it is the center of the second arc's unit circle. Choose any point $z$ on the first arc. Its distances to the second arc cannot straddle one, and if some distance is strict the sign is locally constant along the first arc. The only exceptional candidate is $y_+$, the center of the second arc. It is not on the first arc, because
$
                    |y_--y_+|=2a\sin\phi\ge\sqrt3\,a>1 ,
$
whereas the first arc lies on the unit circle about $y_-$. Thus the strict sign is constant on the whole first arc. The two opposite comparisons contradict this, proving the theorem.

For a check of the numerical cutoff, $a^2=1/(2(1-(\sqrt6-\sqrt2)/4))$. Squaring rational endpoints gives $0.8213398<a<0.8213399$, $0.2113011<s_*<0.2113013$, and $\sqrt{1-s_*^2}>0.9774209$. Hence
$
  R_*^2=(1-a)^2+2a(1-\sqrt{1-s_*^2})
       <(1-0.8213398)^2+2(0.8213399)(1-0.9774209)<0.2627^2 .
$

This is an inradius obstruction on the specified guard color under the stated link hypothesis, not a bound for arbitrary six-colorings or an exclusion of either full profile.
