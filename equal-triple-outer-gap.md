# Equal supported triples cannot recur across the outer part of a unit disk

Use the dense-open proper six-hue setting, with $S(p)$ the set of closed supporting hues and $Z$ the robust cycle locus. Write $\Gamma_p$ for the unit circle at $p$.

**Theorem.** Suppose
$$
 |S(p)|=3,\qquad S(q)=S(p),\qquad
 (\Gamma_p\cup\Gamma_q)\cap Z=\varnothing,\qquad 0<|p-q|\le1 .
$$
Then
$$
                         |p-q|<\sqrt3-1 .
$$
The literal circulations about the two circles are **equal**, in the same orientation of the complementary triple. No local finiteness of $Z$ is assumed.

If $Z$ is locally finite it suffices that the two circles miss the **charged** sites.

Use degrees in angle formulas. The target circle below is a triangle perimeter of **length three**, with each edge of length one; increments on it are measured in those length units.

## 1. Two three-color traces

Write $T$ for the common complementary triple. Use [the three-hue annulus law, §1](unrestricted-three-hue-annulus.md) at each center. We recall exactly the properties required.

* At each center there is a finite family of nonempty compact sets $C$ labeled by $T$, each in the closed support of its hue, of diameter at most one. Any two of the same hue, **including across the two families**, have all mutual distances at most one or all at least one.
* After a sufficiently small generic perturbation of each center, use the shortest closed arcs containing the angular traces of these sets on their respective new unit circles. The arcs cover each circle, have lengths strictly less than $60^\circ$, and the unions by color on each circle are disjoint from their respective $60^\circ$ translates. Enlarging the color unions a little and using normalized distances to their complements gives a continuous map to the triangle perimeter, of degree equal to the original literal circulation coefficient. Each of these degrees is $3\bmod 6$.

For clarity, in the annulus construction take a common sufficiently small band width at the two centers, a common large-member threshold and the same small cluster parameter. One may work in a single disk containing both closed radius-four windows, using large component members meeting the union of the radius-two windows. The compactness proof in [unrestricted unit gaps, §1](unrestricted-unit-cycle-gaps.md) applies verbatim: large members have a common positive diameter bound from below, and limits of a cluster belong to a single true component. Thus its comparison conclusion applies also across the two families. Use the large-member sets of clusters incident with each annular circulation; the spanning contacts, midpoint winding and triangle homotopy of the annulus law apply on each perturbed circle separately. In the locally finite variant instead take the finite actual component families of [the three-hue degree law](three-hue-lifted-degree.md); the fixed sums and their literal projections need only clearance from charged sites. The perturbed rims in that case can be chosen to miss all sites of $Z$.

We can additionally require that no two **actual trace points** of one hue on the two new circles are unit apart. Indeed for two of the compact sets of one hue, their unit pairs form a finite union of Lipschitz images of subsets of a line, by [the extremal-pair argument, §1](three-hue-lifted-degree.md): there the estimates parameterize the pair itself, including its midpoint and unit difference vector. Allowing an independent circle of possible centers at each of the two points gives an exceptional set of pairs of centers of four-dimensional measure zero. The finitely many cross comparisons may therefore all be made strict along with the within-circle comparisons. Perturbations satisfying any further **open** restriction arbitrarily close to the original centers are available.

Write $D$ for the new separation, taking $0<D<1$. Use one oriented coordinate system and write the two circle points as
$$
                 P_t=e_t,\qquad Q_t=(D,0)-e_t,\qquad
                 e_t=(\cos t,\sin t).
$$
Both parameters run counterclockwise. Call $t$ good when
$$
                        |(D,0)-e_t|\le\sqrt3 .
$$

## 2. Virtual trace arcs still respect contacts at good bearings

For any good $t,s$ with $|P_t-Q_s|=1$, the closed arc unions at $t,s$ on the respective circles have **no common label**.

To prove this, consider arcs $I,J$ of sets of the same hue, on the first and second circle. Their endpoint comparisons are strict with one common sign. In the near case all of $I\times J$ has distances less than one: for either fixed endpoint on one side the open unit disk about it cuts an arc shorter than a semicircle on the other circle, containing both endpoints there and hence the arc between. Apply the argument first on one side and then on the other.

In the far case, for fixed bearing $t$ the open arc of $s$'s with $|P_t-Q_s|<1$ has length
$$
                    2\arccos\big(|(D,0)-e_t|/2\big).
$$
At a good $t$ this length is at least $60^\circ$; an arc shorter than $60^\circ$ with both endpoints strictly farther cannot meet even its closure. The same holds with the roles reversed. Thus if both endpoints of $I$ are good, each is strictly far from every point of $J$; fixing a good $s\in J$ gives the claim for all of $I$. Likewise if both endpoints of $J$ are good.

In the remaining case both arcs have a nongood endpoint. This is possible only for $D>\sqrt3-1$, and any nongood bearing is strictly between $120^\circ$ and $240^\circ$ modulo a turn. Thus neither arc contains zero. At a nongood bearing $t$ the open arc of nearer points on the other circle contains bearing zero: the inequality
$$
  |P_t-Q_0|^2=1+(1-D)^2+2(1-D)\cos t<1
$$
follows from $\cos t<-1/2$. Hence for **either** endpoint of $I$, the whole arc $J$ is strictly far: use the width test if good, or note that otherwise $J$, with endpoints strictly far, cannot contain the nearer arc since it misses zero. Now fix a good $s\in J$ and apply the width test on $I$. This proves the claim.

By compactness take the small enlargements in §1 so the same disjointness still holds for these cross contacts, as well as for each circle's own $60^\circ$ shift. In particular the two maps use disjoint barycentric supports at such a pair. Let $F,G$ be their real lifts, with
$$
 F(t+360)=F(t)+3d_P,\qquad G(t+360)=G(t)+3d_Q .
$$
At disjoint supports the difference of perimeter parameters belongs to one of the intervals
$$
                         [3m+1,3m+2],\qquad m\in\mathbb Z .
$$
At either endpoint of such an interval **both points are vertices**: a point interior to an edge can be paired only with its opposite vertex and then the difference is strictly interior. By continuity and the degree, the within-circle inequalities are
$$
 \begin{split}
 |F(t+60)-F(t)-d_P/2|&\le1/2,\\
 |G(t+60)-G(t)-d_Q/2|&\le1/2 .
 \end{split}                                                    \tag{1}
$$
Indeed the difference remains in one interval, the mean is half the degree, and both degrees are $3\bmod6$.

## 3. A contact map of order three and equality of degrees

For a given $t$, the two other unit vectors completing
$$
                          e_t+e_a+e_b=(D,0)
$$
are uniquely determined as an unordered pair. None coincide: an equality of two would force $D\ge1$. In circular order let $A(t)$ be the next bearing, lifted so that
$t<A(t)<t+180$. To justify this convention, no two summands can be opposite since $D<1$; all cyclic gaps are below $180^\circ$ by continuity from $D=0$. The construction gives
$$
 A^3(t)=t+360,\qquad A(t+360)=A(t)+360 .
$$
It is an increasing homeomorphism by continuity and the first identity. In particular $P_t,Q_{A(t)}$ and $Q_t,P_{A(t)}$ are unit pairs.

On any connected interval where $t,A(t)$ are both good, each of
$$
                 G(A(t))-F(t),\qquad F(A(t))-G(t)                  \tag{2}
$$
stays in one fixed interval $[3m+1,3m+2]$, by §2.

Choose $b\in(30,60)$ with
$2\cos b=(\sqrt3D+\sqrt{4-D^2})/2$. The right side increases from 1 to $\sqrt3$ for $0<D<1$. Put $t_0=-30-b,\ s_0=-30+b$. Then
$$
              A(t_0)=s_0,\qquad A(t_0+60)=s_0+60.
$$
Indeed the vector sums at these two pairs of arguments are $2\cos b$ times $e_{-30}$ and $e_{30}$, respectively, each unit from $(D,0)$ by the quadratic equation defining $b$, and each forward angular step is less than $180^\circ$. Throughout the interval from $t_0$ to $t_0+60$ both bearings in (2) are between $-90^\circ$ and $90^\circ$, hence good. Comparing the first difference in (2) at the two ends and applying (1) gives
$$
                        |d_P-d_Q|/2\le2 .
$$
As both degrees are $3\bmod6$, they are equal. Denote their common value by $d$, taking the orientation of the perimeter so $d>0$.

## 4. The outer range would force a constant arc longer than a sector

Suppose the original distance lay in $[\sqrt3-1,1]$. We could choose the perturbation so
$$
                         \sqrt3-1<D<1 .
$$
Let $\beta\in(120,180)$ satisfy $|(D,0)-e_\beta|=\sqrt3$, so the good interval is $[-\beta,\beta]$ modulo a turn. Let $x=A(\beta)-360$. We have $-60<x\le-30$, and the contact order at the endpoints is
$$
 \begin{array}{c|cc}
 t & A(t)& A^2(t)\\\hline
 \beta &360+x&360+x+60\\
 -\beta &-60-x&-x .
 \end{array}                                                       \tag{3}
$$
Indeed the other two summands at $\beta$ have gap $60^\circ$ and their mean bearing is the argument of $(D,0)-e_\beta$, lying strictly between $-30^\circ$ and zero: its horizontal coordinate is positive and $\sin\beta/\sqrt3<1/2$. The second row follows by reflection.

The two intervals
$$
                 I=[-\beta,x+60],\qquad J=[-x,\beta]
$$
both have $t,A(t)$ good throughout by (3) and monotonicity. Put $Y=F+G$ and $Z(t)=Y(A(t))-Y(t)$ for this proof only. By (2), on each of $I,J$, $Z(t)$ stays within one of a fixed multiple of three (possibly different on the two intervals). At $t=x\in I$ the step is exactly $60^\circ$, so (1) puts $Z(x)$ within one of $d$. Since $3\mid d$, the center on $I$ must be $d$.

Set $\gamma=\arccos(D/2)$, so $60<\gamma<90$ and $e_\gamma+e_{-\gamma}=(D,0)$. The six arguments $\pm\gamma,\ \pm\gamma\pm60$ are all good. For the outermost one this follows from
$$
 |(D,0)-e_{\gamma+60}|=|e_{-\gamma}+e_{\gamma-60}|
                      =2\cos(\gamma-30)<\sqrt3 .
$$
Moreover $A(\gamma-60)=\gamma+60,\ A(-\gamma-60)=-\gamma+60$. The first input is in $I$ since it is less than $30$, its image is good, and $A(x+60)=\beta$; the second input also lies in $I$. At each input $Z(t)\ge 2d-2$ by the two successive shifts in (1), but $Z(t)\le d+1$. Hence $d=3$, equality holds, and every one of the four individual lift increments there equals one. All six designated arguments have pure vertex values for both maps.

The point $P_\gamma$ is unit from both $Q_{-\gamma-60}$ and $Q_{-\gamma+60}$. Their two distinct vertex values, one step to either side of the value at $Q_{-\gamma}$, force
$F(\gamma)\equiv G(-\gamma)\bmod3$. Likewise $G(\gamma)\equiv F(-\gamma)\bmod3$. Consequently
$$
               Z(-\gamma)=Y(\gamma-60)-Y(-\gamma)
                          \equiv -2\bmod3 .
$$
Since $-\gamma\in I$, this gives $Z(-\gamma)=4$. Also $Z(\gamma-60)=4$. The three successive $A$-steps starting at $-\gamma$ go via $\gamma-60,\gamma+60$ and have total $6d=18$. Hence $Z(\gamma+60)=10$, and the fixed center on $J$ is 9.

Finally for $-\beta<t<x$, the successive inputs $t,A(t),A^2(t)$ are in $I,I,J$ respectively, by (3). Their $Z$-values sum to 18 and are bounded above by $4,4,10$, respectively. All bounds are attained throughout this interval. Thus both differences (2) at $t$ are at their upper endpoints. In particular $F(t)$ is a vertex throughout and must be constant by continuity. This is impossible: the interval length $\beta+x$ exceeds $60^\circ$, whereas a $60^\circ$ shift has disjoint supports. This proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
