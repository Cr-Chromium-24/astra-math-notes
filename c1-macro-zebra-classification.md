# Smooth two-group unit-equilateral avoidance is zebra-like

AI-assisted research note, independently checked; not peer reviewed.

**Theorem.** Let $X,Y$ be disjoint nonempty open subsets of $\mathbb R^2$. Assume their complement $\Gamma$ is closed and is, at every point, a single embedded regular $C^1$ arc separating a neighborhood into one $X$-side and one $Y$-side. Suppose no unit equilateral triangle is contained in $X$ or in $Y$. Up to a rigid motion and exchanging the two groups, there is a $1$-periodic $C^1$ function $f$ with $|f'|\le1/\sqrt3$ such that

$
\Gamma=\bigcup_{m\in\mathbb Z}\{(t,f(t-m/2)+m\sqrt3/2):t\in\mathbb R\}.
$

The open regions between successive curves are alternating $X,Y$. These curves satisfy the exact adjacent-circle lens property of [Jelínek, Kynčl, Stolař and Valla, Definition 3.2](https://arxiv.org/abs/math/0701940), so this is a zebra-like partition in their sense. Labels of the boundary itself are irrelevant.

In particular, a hypothetical six-label coloring admitting profile 245630 and having a **global embedded $C^1$ macro interface with genuine two-sided opens** must induce such a zebra partition, with each macro region still requiring a genuine three-label proper refinement. This is not a way to infer $C^1$ regularity for arbitrary instances. The result extends the stated *polygonal* classification of Jelínek et al. (their Theorem 3.3); the exact affine pivot argument below replaces their finite polygonal supporting-line counts. The flat zebra proper-refinement obstruction and the small-oscillation conditional extension are separate; the present theorem does not rule out all wavy refinements.

We take $J$ to be counterclockwise rotation by $90^\circ$ and $n(x)$ the continuous unit normal at $x\in\Gamma$ oriented toward $X$.

## 1. Parallelism of the normals at any boundary unit pair

First take an exact unit equilateral triangle with all three vertices $x_i\in\Gamma$. A small rigid pose displacement $(v,\tau)$ moves its vertices to first order by $v+\tau Jx_i$. If the three quantities $n(x_i)\cdot(v+\tau Jx_i)$ are strictly positive, a small exact rigid motion places all three in $X$, impossible. By the elementary strict linear alternative (equivalently, separating zero from the convex hull of the three row vectors), there are $\lambda_i\ge0$, not all zero, such that

$
 \sum_i\lambda_i n(x_i)=0,\qquad
 \sum_i\lambda_i\, n(x_i)\cdot Jx_i=0.                       \tag{1}
$

The second identity is unchanged when the origin is shifted, by the first.

If $x,y\in\Gamma$ are at unit distance and $n(x),n(y)$ are not parallel, both unit equilateral apices belong to $\Gamma$. Otherwise a common small translation could place $x,y$ in the interior group already containing the corresponding apex: the two nonparallel normal inequalities for one sign have a common strict solution, and its negative gives the other sign. Let $P$ be the intersection of the two normal lines at $x,y$. Equation (1) has positive weight at the third site $z$, since nonparallelity prevents equilibrium using just $x,y$. Put the origin at $P$; the first two torque terms vanish, so $z$'s normal line contains $P$ as well (also true trivially if $z=P$).

### The concurrence point is a vertex of the exact triangular lattice

Let $\Lambda$ be the triangular lattice generated from the edge $xy$. Across any lattice edge **not lying on a grid line through $P$** whose endpoints have normals through $P$, the two endpoint normals are nonparallel, so the previous paragraph propagates to both elementary apices. An initial such edge is $xy$, since an edge through $P$ with neither endpoint $P$ would have parallel normals; if $P$ is an endpoint, the opposite edge of either newly obtained triangle serves as the seed instead. We only need propagation in the case $P$ is *not* a lattice vertex; then in particular neither endpoint equals it. There is at most one entire grid line through a nonvertex of a triangular lattice (two grid families meet only at lattice vertices). Propagation covers the whole lattice if there is none, or every face on one open half-plane of that line if there is one. In the latter claim include faces whose interiors lie in that half-plane, even if an edge is on its boundary. Indeed the adjacency graph of these triangular face interiors across nonblocked sides is connected, by a polygonal path inside the half-plane avoiding grid vertices. The same holds for the entire plane. Thus in either case all vertices in this propagated part are boundary points with their normal lines through $P$.

Choose horizontal lattice coordinates parallel to the possibly blocked line. In the propagated part choose a full horizontal row sufficiently far from $P$, with both bands of adjacent faces above and below it in the same propagated part. Write the row as $(n,0)$, $n\in\mathbb Z$, and write $P=(p,q)$; let $h=\sqrt3/2$, $c=|q|/(2h)>1/2$. The two equilateral faces with base $(n,0),(n+1,0)$ have apices $(n+1/2,\pm h)$. None of their side lines passes through $P$, by the choice of row and the at-most-one grid line property (if there is a blocked line, it is horizontal elsewhere).

Let $\beta_i$ be the barycentric coordinates of $P$ in either of these faces. The kernel of the two-by-three matrix of radial vectors $x_i-P$ is one-dimensional and spanned by $(\beta_i)$, whose entries are all nonzero. Write the normal $n(x_i)$ as a signed unit radial vector, with sign $\epsilon_i\in\{+1,-1\}$. By the force identity in (1), the product of the two endpoint normal signs on the common base equals $\operatorname{sgn}(\beta_n\beta_{n+1})$ in each face. Indeed the equilibrium coefficients in the radial-vector matrix are $\lambda_i\epsilon_i/|x_i-P|$, a nonzero multiple of $\beta$, so the weights are all positive and the stated pair signs agree. Directly,

$
  \beta_{n+1}=p-n\mp q/(2h),\qquad
  \beta_n=n+1-p\mp q/(2h)
$

in the upper and lower faces. Equality of the two pair signs therefore requires

$
  \big((p-n)^2-c^2\big)\big((p-n-1)^2-c^2\big)>0 .
$

(There are no zero factors by absence of the sloped side lines through $P$.) This says that membership $|p-n|<c$ is the same for consecutive integers along the full row. It is true at some integer because $c>1/2$, and false for large integers, contradiction. Hence $P$ must be an exact lattice vertex.

### A nonparallel seed now gives two complete boundary circles

We may choose the nonparallel seed with neither endpoint equal to $P$: if an endpoint is $P$, use the opposite edge of one obtained equilateral triangle, whose two radial directions from $P$ are independent. For a seed with both endpoints distinct from $P$, choose $C^1$ local parameters of the two embedded arcs. The unit-distance equation in their two parameters has nonzero derivative: simultaneous vanishing would mean both tangent directions perpendicular to the unit segment, contrary to nonparallel normals. The local unit pairs form a regular $C^1$ one-parameter family $(x(s),y(s))$. Near the seed all normals remain nonparallel and both radial positions nonzero. Put $u(s)=y(s)-x(s)$. Their normal intersection $P(s)$ is continuous and, by the preceding conclusion for **each** unit pair, has the form

$
                 P(s)=x(s)+m u(s)+n R_{\pi/3}u(s)
$

with two integers $m,n$ that are locally constant (take continuous coordinates in this moving basis). Hence it is $C^1$. Because $u'=\omega Ju$, the vectors $P-x$, $P-y$ each differentiate by the same instantaneous rotation $\omega J$. Dotting $P'-x'=\omega J(P-x)$ with $P-x$ gives zero, and $x'\cdot(P-x)=0$ by tangency. Similarly $P'\cdot(P-y)=0$. These two radial vectors are independent, so $P'=0$. The regular family therefore contains an open interval of rotations of the pair about a fixed physical $P$.

Consider the set of angles for which both rotated endpoints lie in $\Gamma$ and their normals pass through that same $P$. It is closed by closedness and continuous normals of the embedded boundary. It is open by the preceding local argument: at every angle the radial directions of the two rotated endpoints are still independent, and neither endpoint equals $P$. It is thus all angles. The two circles lie wholly in $\Gamma$, and at least one of their radii is $>1/2$ by the unit separation and noncollinearity. Around the compact circle, the single-arc and two-sided hypotheses give an actual open annulus on each side with fixed pure group, by a finite local cover and connectedness. This contradicts [the pure-radius obstruction for binary unit-triangle avoidance](triangle-nae-null-pure-radii.md). Its measurable hypothesis applies here since $\Gamma$ is a locally embedded $C^1$ curve, hence null, and a nonmonochromatic law on the open sides fails only on poses hitting $\Gamma$. This completes the proof that any boundary unit pair has parallel normal lines.

## 2. Exactly one hexad of proper crossings at each boundary point

Fix $x\in\Gamma$, choose its oriented unit tangent $e=-Jn(x)$, and measure angles on $S(x,1)$ from $e$. A boundary point on this circle is transversal except possibly at the two directions $\pm n(x)$, by parallelism of its normal with $n(x)$. In particular the circle has no boundary arc, and its nonboundary points are dense. Whenever angular slots $t,t+\pi/3$ are both off $\Gamma$, their two groups are opposite, since a same-group pair would form a unit equilateral triangle with a tiny common translation of $x$ into that group. There is a transverse boundary crossing: otherwise there are at most two isolated possible contacts and some arc of length $>\pi/3$ belongs wholly to one group, contrary to the opposite-group rule.

A proper crossing means that on short punctured angular intervals on its two sides the groups are respectively $X,Y$ or $Y,X$; it need not be transversal. Every proper crossing transfers to the slot $+\pi/3$, with the opposite crossing orientation. To see this, interiors near the next slot are forced by the opposite-group rule to be the opposite indicated group on each side, and such interior points are dense on each side. Its middle point must therefore lie on $\Gamma$. By shrinking the intervals to avoid a possible distinct tangency, any other boundary intersection therein would be transversal and switch the group in the side interval, contrary to this rule. Therefore the next slot is itself a proper crossing. Repeat for all six slots.

For a locally parametrized $x=x(s)$ and a transversal chosen crossing $y=y(t(s))$, the implicit unit-distance equation gives the local $C^1$ selection since the spoke has nonzero tangential projection at $y$. The two velocities lie in parallel directions by the normal theorem. The derivative of the unit distance then forces $y'=x'$, since the common tangential projection of the spoke is nonzero. Thus the spoke $y-x$ is physically constant along this local arc. Transfer around the circle gives the **entire fixed translated hexad** along the arc. For this hexad the set of roots with a tangential spoke has empty interior in the arc: if a fixed spoke direction is normal on an open subarc, the subarc and its forced translate are straight, and the contact at the translate is tangent to a line and hence does not cross. This contradicts proper crossing. The tangency sets of each slot are closed; their finite union is nowhere dense.

At a root where all six crossings of a hexad are transversal, choose its representative $\theta\in(-\pi/6,\pi/6)$ relative to $e$. The exact endpoints of this angle interval would make at least one spoke tangential, so are excluded. In the triangle with $x$ and the first two circle points, their tangential coordinates satisfy

$
                         0<\cos(\theta+\pi/3)<\cos\theta.
$

Equation (1) for three parallel normal lines with three distinct tangential coordinates says precisely that the middle vertex's inward normal has opposite sign to the other two: opposite-sign coefficients can balance along the tangent line only at the middle coordinate, and using only two vertices would require equality of their coordinates. Hence the normal at the first circle point agrees with $n(x)$, and the angular crossing there enters $X$ as angle increases. By opposite-group alternation, crossing signs alternate; converting back from angular signs using $\cos(\theta+j\pi/3)$ shows the only circle normals agreeing with $n(x)$ are the first spoke and its antipode.

Two distinct fully transversal hexads about the same root would give two crossings **both entering $X$** in the tangent-centered interval $(-\pi/6,\pi/6)$. Every boundary point there is transversal, and each crossing in that interval satisfies the same local tangential ordering even if a different slot of its hexad is tangent. Thus there cannot be an intervening crossing leaving $X$; consecutive crossings necessarily have opposite signs. (Between two interior angles there are finitely many intersections since transversality makes them isolated and their set is closed.) This forbids two such hexads. If two hexads existed at a nongeneric root, each would have a transversal slot (there are only two possible tangency directions), hence both would persist as distinct locally translated hexads. At a nearby root avoiding the union of the two closed nowhere-dense tangent sets, both would be transversal, contradiction.

It follows that at every root there is exactly one crossing hexad, that all other boundary contacts are among the possible tangencies, and that its six physical spoke vectors are constant on each connected component of $\Gamma$. The normal-sign pattern extends by continuity along the translated arcs; only one antipodal spoke pair agrees with the root normal.

## 3. Global curves and the adjacent lens

Let $C$ be a connected boundary component. For each of its fixed six spoke vectors $u$, the translate $C+u$ is a whole boundary component: it is connected and closed (components of the closed boundary are closed), and it is relatively open in the component containing it by the local embedded regular-arc property. The signs of $n(x+u)$ relative to $n(x)$ are constant along $C$. Choose the same-orientation spoke $u_0$ for which the oriented tangent points within $\pi/6$ of $u_0$ throughout $C$. This is possible: the preceding generic angular calculation gives the two **disjoint** closed tangent wedges about the same-orientation antipodal pair, and continuity and connectedness choose one. Work in orthogonal coordinates $u_0=e_1, Ju_0=e_2$.

The component is a graph over the entire horizontal line with slope bounded in absolute value by $1/\sqrt3$. Indeed its horizontal oriented tangent is bounded below by $\cos(\pi/6)$. Continue a local graph in both horizontal directions: any finite horizontal endpoint would have a finite graph limit by the slope bound, hence a point in the same closed component, where the graph extends by the local inverse function theorem. The resulting graph, over all of $\mathbb R$, is open and closed in $C$, hence all of $C$. For every $x\in C$, its own right-going graph branch has an intersection with $S(x,1)$ (it is unbounded). The spoke there lies in the slope cone of half-width $30^\circ$, so is transverse to the boundary normal (which is within $30^\circ$ of vertical). It must be the unique crossing hexad's rightward spoke $u_0$. Thus $C+u_0=C$, so the graph $f$ is 1-periodic.

The neighbor $C+u_1$, $u_1=(1/2,\sqrt3/2)$, has the same hexad: at a generic root $x$, $x$ is a transversal contact at $x+u_1$ (parallel normals, and the original spoke is transversal), so the unique crossing hexad there contains $-u_1$. It has the opposite normal sign from $C$. Inductively one obtains the full stack of translates $C_m=C+m u_1$ with alternating signs. They are strictly ordered since the Lipschitz bound gives $h+f(t-1/2)-f(t)>0$. All other components, if any, must have the same horizontal graph direction, because a bounded-amplitude periodic graph in a nonparallel direction would meet the graph $C$ by the intermediate value theorem. Any other graph then lies strictly between a successive pair $C_m,C_{m+1}$ (the stack goes to both vertical infinities). At some common abscissa $x_0$ their height gap is at most $h$, by averaging $h+f(t-1/2)-f(t)$ over a period. Center a unit circle at the point on $C_m$ of abscissa $x_0$. The hypothetical extra graph has a point strictly inside the disk at this abscissa, and is unbounded in both horizontal directions, so meets the circle at least twice. None of its contacts is a crossing from the known hexad (all those lie in $C_m,C_{m-1},C_{m+1}$). Only the two normal directions can be tangencies. The downward one lies strictly below $C_m$: its vertical displacement is at most $-h$ and its horizontal magnitude at most $1/2$, while the graph can drop by at most $1/(2\sqrt3)$. Thus at most one contact is possible on the extra upper graph, contradiction. This exhausts $\Gamma$; alternation of the two open groups follows.

For the lens property, fix $x\in C_m$, and write the horizontal displacement to a point of $C_{m+1}$ as $s$. Its vertical displacement is $g(s)=h+f(x_0+s-1/2-m/2)-f(x_0-m/2)$. At $s=\pm1/2$ the upper boundary points are the two known proper crossings, with vertical displacement $h$. Any noncrossing tangency above $C_m$ has $|s|\le1/2$, since its direction is normal to the root arc. There is no other crossing on the upper graph. Therefore $s^2+g(s)^2>1$ for $|s|>1/2$, using continuity from large $|s|$. At a generic root the upper graph enters the disk at the left intersection and leaves at the right one: the tangent directed to the right has strictly negative dot product with $u_2=(-1/2,h)$ and strictly positive dot product with $u_1=(1/2,h)$. Between them there is at most one noncrossing tangency, so $s^2+g(s)^2\le1$ there. Density of generic roots and continuity give the weak inequality also at a nongeneric root. The equivalent angle condition in the primary zebra definition follows because $|g(s)-h|\le |\,|s|-1/2\,|/\sqrt3$ by periodicity and Lipschitz bounds, so $g(s)<\sqrt3|s|$ exactly when $|s|>1/2$. Applying the same disk argument from $x+\sqrt3e_2\in C_{m+2}$ gives the stated adjacent lens as an intersection of both disks. This concludes the classification.

No part of the proof converts a measurable macro phase into an embedded $C^1$ partition, and no shape-independent three-label refinement obstruction for all the resulting wavy bands is inferred.
