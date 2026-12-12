# A core-gap obstruction removes the remaining robust guard–core edge in 98047

Use the prepared dense-open representative of 98047 with $U=O_6+S^1$, $F_i=\overline{O_i}$ and $F_{ij}=F_i\cap F_j$. Recall from [joint leaf minimization](98047-doubly-minimal-no-common-leaf-shadow.md) and [the alternating leaf recolorings](98047-alternate-leaf-witness-core-overlap-veto.md) that
$$
                        U\cap(F_6\cup F_{15}\cup F_{24}\cup F_{45})=\varnothing .
$$
The guard link is $12,13,23,24,15$.

**Theorem.** For **every** $p\in F_6$, every closed arc of angular length $2\pi/3$ on its unit circle meets $F_3$. Moreover each connected component $C$ of $F_3$ contains at most **six** points of $F_6$. In particular there is no nontrivial compact continuum in $F_{36}$, and the robust edge 36 occurs nowhere.

The [common-star theorem](common-star-no-genuine-support-continuum.md) alone does not give the last conclusion: the residual link for 36 is the three-edge path $4-2-1-5$. Together with the older star exclusions of 16 and 26, the only possible robust neighbors of 6 are now **4 and 5**.

## 1. The gap on a guard rim

On the unit rim of an actual $h\in O_6$, call two slots neighbors if they differ in angle by $\kappa=\pi/3$. A rim point outside $F_3$ uses only supports in $1245$. If it has even one neighbor outside $F_3$, it must use only one of the two sides
$$
                            A=\{1,4\},\qquad B=\{2,5\}.
$$
Indeed the only possible cross-side overlap in $U$ is 12. The local robust graph at a point is connected on its supported labels by the [closed-cover detour lemma](robust-contact-cycles-closed-cover.md). Thus mixed sides would require an actual robust 12 edge. This edge forces both neighboring slots into $F_3$: on arbitrarily small nondegenerate common continua of 1 and 2 use true wheels with the guard direction as close as desired to that of $h$, by [genuine-wheel density](common-star-no-genuine-support-continuum.md). The guard stays genuine, and the adjacent genuine label must belong to $N(16)\cap N(26)=\{3\}$. Pass to the limit. This proves the assertion.

Suppose some closed arc of length $2\kappa$ on the rim misses $F_3$. Every point of it has at least one of its two neighbors also on the arc. Thus every point uses one side only. Closedness of the support unions and connectedness make that side constant on the arc. But two slots on it differing by $\kappa$ must use opposite sides: translate the triangle slightly into the dense genuine opens while preserving the guard and both side restrictions, and use that the link induced on $1245$ has only cross-edges. This contradicts constancy. A missing closed arc at a point of $F_6$ would persist for true 6 centers nearby by compactness, proving the full assertion.

## 2. An explicit uniform bound per component

Every connected component $C\subset F_3$ has diameter at most one by the usual nonstraddling argument: if distances to a point of $F_3$ strictly straddle one on a connected subset of $F_3$, these strict comparisons persist for a genuine approximation and yield a forbidden unit contact.

For distinct $x,p,y\in C\cap F_6$, order $x,y$ so $d_x=|p-x|\ge d_y=|y-p|$. Let $v_x=(p-x)/d_x,\ v_y=(y-p)/d_y$. If the angle at $p$ in the triple is greater than $120^\circ$, the separation of $v_x,v_y$ is less than $60^\circ$. Also $d_y<1$; otherwise both distances would be one and $|x-y|>1$, impossible. The strict tests
$$
 |p+u-x|>1,\qquad |p+u-y|<1
$$
on a unit vector $u$ are open angular arcs about $v_x,v_y$ of respective half-widths
$$
     \alpha=90^\circ+\arcsin(d_x/2),\qquad
     \beta=90^\circ-\arcsin(d_y/2).
$$
Thus $\alpha+\beta\ge180^\circ$ and $\beta>60^\circ$. Their intersection contains an open interval wider than $120^\circ$: on the common unwrapping along the shorter direction separation $s$, use $\min(2\alpha,2\beta,\alpha+\beta-s)>120^\circ$. The resulting straddle on $C$ excludes $F_3$ throughout this interval, contradicting §1. In particular every angle in any such triple is at most $120^\circ$, with no collinear triples. The same computation excludes an angle of exactly $120^\circ$ if its two incident lengths are unequal.

Here is the finite planar consequence. In any finite subset of $C\cap F_6$ with at least three points the hull vertices form a polygon with every interior angle at most $120^\circ$, hence at most six vertices. If some chosen point $p$ is strictly interior, it lies strictly inside a triangle of other points by triangulating the hull; collinearity has been excluded. The three successive rays from $p$ to those vertices have gaps below $180^\circ$, summing to $360^\circ$, and thus all gaps equal $120^\circ$. No fourth distinct ray is possible: one strictly inside a gap makes an angle greater than $120^\circ$ with the remaining ray. No two chosen points lie on a common ray from $p$. So with an interior point there are at most four points in all. This proves the bound **six**. If attained, equality in the hull angle sum gives all angles $120^\circ$, and the incident-length condition makes the hexagon regular.

A nondegenerate continuum would have infinitely many points in one component, proving the robust-edge exclusion. The bound applies to all contacts $F_6\cap C$, not just robust vertices or cycle locations.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
