# A thirteen-tile obstruction on a rational double cover of the plane

**Main result.** In the explicit two-layer hexagonal cover below, a
proper unit-distance selector cannot satisfy all eight indexed tile
equalities in the thirteen-tile pattern of Section 4. Labels outside the
pattern are unrestricted, and no spatial symmetry or regularity is
assumed of the selector. The proof uses connected unit-relation ports
and two exact three-point stars. It also gives an explicit six-label
assignment on which the complete activated-port problem is satisfiable
but the full strict selector problem is not.

The geometry is a rational variant inspired by Jaan Parts's two-fold
eleven-color construction, [*On upper bounds for the multi-fold
chromatic numbers of the plane*](https://arxiv.org/abs/2206.12630),
Figure 2 and Table 1. Parts gives two labels per point with disjoint
labels at unit distance. Here each physical tile has one freely
assigned label and a point must select **one** of its two incident
tile labels. Neither our rational coordinates nor the six-label
assignment tested in Section 2 are claimed as Parts's original
coloring. This AI-assisted note has not been peer reviewed and does
not settle the unrestricted Hadwiger–Nelson problem.

## Exact geometry and conventions

All vectors in this paragraph are in units of $10^{-6}$. Set
$$
 A=(780412,0),\quad B=(231291,786705),\quad s=(5A-B)/2
$$
and use the closed hexagon $H$ with the following vertices in order:
$$
 (-390206,-312632),\ (158915,-474073),\ (390206,-312632),\
 (390206,312632),\ (-158915,474073),\ (-390206,312632).
$$
Actual tile $(i,j,\ell)$ is $H+iA+jB+\ell s$ with $\ell=0,1$.
The following elementary geometric checks are included in the
standalone verifier. The hexagon is centrally symmetric and lies
strictly inside the radius-$1/2$ disk about zero. An interior overlap
between distinct translates in a layer would require a nonzero
$iA+jB$ in the interior of $2H$, hence of norm below one. This implies
$|i|,|j|\le1$ by the coordinate bounds, and direct determinants rule
out those eight displacements. The area of $H$ equals $|\det(A,B)|$.
Projecting to the lattice torus then gives a closed cover: the
disjoint polygon interiors have full torus area and the complement
of the closed union cannot be a nonempty open set of measure zero.
Layer 1 is its translate by $s$.

A point is **strict** if it lies in both parent interiors. The charts
$C_f=\operatorname{int}H\cap(\operatorname{int}H+f_1A+f_2B+s)$
are indexed relative to an even parent translated to zero.
Their only possible nonempty prototypes are $f=(-3,0),(-2,0),
(-3,1),(-2,1)$: the odd center must be within distance one of the
even center, forcing $f_2=0,1$ by the vertical coordinate of $s$ and
$f_1=-3,-2$ by horizontal separation. Exact polygon clipping
verifies all four intersections. Strict chart polygons used below
can equivalently be tested by strict membership in their two
original parent hexagons. All later decimal coordinates are in
ordinary units, not scaled integer units, unless indicated.
## 1. An exact discrete reduction on the activated region

Let $C,D$ be two strict open convex charts. The unit relation from one to
the other can be written as
$$
 {\cal R}_{C,D}
 =\{(x,u): u\in S^1\cap(D-C),\quad x\in C\cap(D-u)\}.
$$
The direction set is open in the unit circle. For our rational polygons
it is a finite union of open angular intervals with algebraic ends; the
whole circle, if it occurs, is treated as a single component. For one
connected component $J$ of the direction set, the part of the relation
above $J$ is connected. The fibers $C\cap(D-u)$ are nonempty open convex
sets, and the relation is open in $J\times\mathbb R^2$. If it were
separated into two open pieces, each connected fiber would lie in one
piece; their direction projections, which are open because of the product
topology, would disconnect $J$. Projections to $x$ and to $x+u$ are
therefore connected open subsets of their respective charts. Call them
the two **ports** for $J$. These are distinct from the **entire** two-chart
shadows when the direction set has more than one component.

Now suppose $C$ and $D$ offer the same unordered pair of **distinct**
colors $\{a,b\}$. In any valid selection on these charts, the output is
constant on each port. For at every port point $x$ one can find a unit
neighbor $y$ in the other chart. Since that chart is open, a nearby
different neighbor $z$ can be chosen on the circle with $y-x$ and $z-x$
nonparallel. The four-edge unit walk $x,y,x,z,x$ remains available at
slightly perturbed coordinates in the same successive charts. Vary two
angles whose direction vectors are nonparallel; the endpoint displacement
has rank two in these variations. Starting at $x$, every endpoint
sufficiently near $x$ is reached along such an even walk. On this
two-color unit graph all even walks preserve the output. Hence the
output is locally constant on a port and so is constant on its connected
set. This also applies if the selection is considered only on the activated
region, since every point used in a neighboring pair edge is then
activated.

Give each port an output variable with its two possible colors. The
two ports of each relation component must receive opposite colors, and
two overlapping ports in the same chart must receive equal colors.
Conversely, every assignment obeying these conditions induces a proper
selector for all edges with identical unordered pairs of two distinct
labels; give the port's output to each point in it and choose
arbitrarily elsewhere. The overlap constraints make the output
well-defined. Any such edge has an angle in one direction component,
so its endpoints lie in opposite ports. The **activated** region is the
union of the ports for this repeated-palette subsystem.

One can also impose every mixed-list edge with both endpoints activated.
For each two ports test whether there exists a unit edge between their
points. If so, forbid assigning them any one common color simultaneously.
This is an exact binary clause for each common color. No possible
activated edge is omitted and, conversely, each clause tests an actual
edge. Components of the circle direction set, intersections of port
projections, and mixed connections are semialgebraic decisions; strict
membership in the given rational polygons and direction-arc predicates
with algebraic endpoints suffice. Each chart has only finitely many
unit-related charts: its even parent centers differ by at most two in
Euclidean norm, which bounds the integer translation indices. Thus this
is an exact countable local graph of finite translation-types, not a
grid sampling step. For singleton charts, if desired, the whole chart
can instead be included with its fixed output.

In general this reduction says nothing about edges involving a
nonactivated point. The following example proves this limitation
even when all mixed edges **among** activated points are enforced.

## 2. One explicit six-label pattern and its complete active geometry

Use original layer coordinates: tile $(i,j,\ell)$ has center
$iA+jB+\ell s$, where $s=(5A-B)/2$ and $\ell\in\{0,1\}$.
Give $(i,j,0)$ the even color $E_{i\bmod3}$ and $(i,j,1)$ the odd
color $O_{j\bmod3}$, all six colors distinct. An overlap prototype
$f=(f_1,f_2)$ with even parent $(0,0)$ has odd parent $f$.
Its four possible types are $(-3,0),(-2,0),(-3,1),(-2,1)$.

Put $C$ for the prototype $(-2,0)$, and put
$D=C_{(-3,1)}-B=-C-B$. In the cluster indexed $(i,j)$ use the charts
$C+iA+jB$ and $D+iA+jB$. Both offer exactly
$\{E_{i\bmod3},O_{j\bmod3}\}$. These are the only chart pairs of
identical palette that have unit edges. To prove this, the two even
centers of any unit-related charts differ by $i'A+j'B$ of norm less
than two, as each endpoint is strictly within $1/2$ of its even
center. The vertical coordinate gives $|j'|\le2$. The horizontal
coordinate excludes $|i'|\ge3$ if $|j'|\le1$; if $|j'|=2$ the squared
norm with horizontal separation at least $3A_x-2B_x$ still exceeds
four. Thus $|i'|\le2$. Equal even label forces $i'=0$. If the two
prototypes have the same second entry, equal odd label then forces
$j'=0$, impossible since both endpoints would lie in the same
diameter-$<1$ even tile. Order the pair starting at the prototype with
second entry 0. Then $j'$ equals $-1$ or $2$. The latter gives vertical
gap greater than 1. Among the four ordered combinations with $j'=-1$,
the explicit convex polygon difference test gives only $(C,D)$:
the three failed combinations have maximum squared distance strictly
less than one. All tests are in the verifier.

The polygon $\overline D-\overline C$ has the following vertices, in
units $10^{-6}$, in order:
$$
 (-1011703,-786705),\ (-462582,-948146),\ (0,-625264),\
 (0,0),\ (-549121,161441),\ (-1011703,-161441).
$$
Their squared norms are outside, outside, inside, inside, inside,
outside the unit disk. On the first edge the squared norm is still
decreasing at its second endpoint, so stays outside; on the closing
edge the constant horizontal coordinate is already outside. The two
edges with a sign change each cross exactly once. Consequently the
circle's intersection with the open difference polygon is a single
angular component. Denote the ports by $C^*,D^*$. Reflection
$x\mapsto-x-B$ exchanges them. In particular there is one variable
$b_{i,j}$ per cluster for any proper activated assignment: in
$C^*+iA+jB$ choose even when $b_{i,j}=1$, and in
$D^*+iA+jB$ choose even when $b_{i,j}=0$.

### The exact activated assignments are the two checkerboards

A strict edge from $C^*$ to $C^*+A$ is supplied by
$(.02,0),(1.02,0)$. A strict edge from $C^*$ to $C^*+B$ is supplied by
$(.14,-.12),(.42,.84)$. The latter displacement is $(7,24)/25$.
The same corresponding $D^*$ edges exist by reflection. At a shift
by $A$ the clusters share just the odd label, and at a shift by $B$
they share just the even label. The two same-type edges at either
shift together force the bits to differ: one excludes both zero
and the other excludes both one. Translating these exact edges at
every cluster shows that the only possible bits are checkerboards,
$b_{i,j}=1$ when $i+j$ is even, or its complement.

Here is also sufficiency, **including mixed-list edges on the whole
activated region**. For same-type pairs, sharing an even label
forces a displacement on the $B$ axis, and sharing an odd label
forces one on the $A$ axis, by the index cutoffs above. Only single
or double increments are possible, excluding zero for distinct
charts. Double $A$ is too far by the full chart's horizontal width,
and double $B$ is too far by its vertical width. Thus the
checkerboard gives opposite bits at every possible same-type edge
with a shared label.

For a cross-type pair $C^*+iA+jB,\ D^*+i'A+j'B$, the shift of even
anchors is $(i'-i)A+(j'-j-1)B$. With a common even label $i'=i$;
with a common odd label $j'-j=0$ or $3$. If $j'-j=3$, the vertical
gap is greater than one because $C$ is in the lower half of the
prototype table and the opposite upper prototype is shifted by
$2B$. Hence the relevant cross-pairs have shifts $0,\pm A,\pm2A,
\pm B,+2B$. At an even shift the bits agree and opposite types
choose from different palette families, so all such edges are
proper. At $+A$ or $+B$ there is no actual unit edge even between
the full charts: maximum squared distance is $999997959440$ in
units $10^{-12}$, strictly below 1.

It remains to exclude active cross-edges at $-A$ and $-B$. Center
the reflection by putting $L=C+B/2$ and $L^*=C^*+B/2$. Its partner
is $-L^*$. For $x=(u,v)\in L^*$ there exists $z\in L$ with
$|x+z|>1$, by strict unit-shadow straddling. Exact clipping of $L$
gives:
* If $x\in L$ and $u\le.11$, the maximum possible squared
  $|x+z|^2$ on the clipped polygon times $\overline L$ is below one.
* If $x\in L$ and $u+v\le.25$, then $|x|<.35$, and all $z\in L$
  have $|z|<.65$. Thus this region is also inactive.
* Throughout $L$, $v\ge-.081$.

For $x,y\in L^*$ the horizontal component of $x+y+A$ exceeds
$.22+A_x>1$. In direction $(3/5,4/5)$ the projection of $x+y+B$
exceeds $2(.6\cdot.25-.2\cdot.081)+(.6,.8)\cdot B>1$.
This excludes both odd negative cross-shifts, completing the
checkerboard sufficiency proof. With the underlying labels these
assignments are periodic under $6A,6B$; the necessity argument
allowed arbitrary nonperiodic assignments.

## 3. One inactive center prevents extension

Use the phase with $b_{i,j}=1$ for $i+j$ even. Set
$$
 p=(-1.5995,.6015),\qquad q=p+(4/5,3/5),\qquad r=p-(4/5,3/5).
$$
The point $p$ lies strictly in the thinner prototype $(-3,0)$
at even parent $(-2,1)$. This chart is not activated and offers
$\{E_1,O_1\}$. The point $q$ lies in the lower port $C^*$ of
cluster $(-2,2)$, hence must choose even $E_1$. The point $r$ lies
in the upper port $D^*$ of cluster $(-3,1)$, hence must choose
odd $O_1$. Both are exactly unit from $p$. Thus $p$ cannot choose
either label. The other phase is identical after translating all
three points by $A$: the checkerboard phase reverses, and the
list labels are renamed by $E_i\mapsto E_{i+1}$ (odd labels unchanged).
This is an exact obstruction for this fixed physical palette
assignment, regardless of periodicity of the selector or its
choices at nonactivated points. It no longer needs the earlier
general exclusion of $A$-equivariant tile labels. It does not
exclude arbitrary other tile labels.

## 4. The universal thirteen-tile local clause

The obstruction does **not** require the six-color palette of Section 2.
Assume only that the four clusters
$$
 a=(-3,1),\quad b=(-2,1),\quad c=(-2,2),\quad d=(-1,2)
$$
have equal labels on their two even parents and equal labels on their
two odd parents, independently for each cluster. A given cluster's
even and odd labels can also coincide; in that case its own unit
relation already rules out a proper selector, so we may assume
they differ in each of the four clusters.

Here are exactly the physical tiles involved. The symbols $e_k,o_k$
denote **tiles**, not output colors; index pairs use original layer
coordinates.

| Even tile | Coordinates | Odd tile | Coordinates |
|---|---|---|---|
| $e_1$ | $(-3,0)$ | $o_1$ | $(-6,1)$ |
| $e_2$ | $(-3,1)$ | $o_2$ | $(-5,1)$ |
| $e_3$ | $(-2,0)$ | $o_3$ | $(-4,1)$ |
| $e_4$ | $(-2,1)$ | $o_4$ | $(-5,2)$ |
| $e_5$ | $(-2,2)$ | $o_5$ | $(-4,2)$ |
| $e_6$ | $(-1,1)$ | $o_6$ | $(-3,2)$ |
| $e_7$ | $(-1,2)$ | | |

Write $L(t)$ for the label of physical tile $t$. The eight equalities
whose conjunction is forbidden are:
$$
\begin{array}{c|ll}
 a&L(e_2)=L(e_1)&L(o_2)=L(o_1)\\
 b&L(e_4)=L(e_3)&L(o_3)=L(o_2)\\
 c&L(e_5)=L(e_4)&L(o_5)=L(o_4)\\
 d&L(e_7)=L(e_6)&L(o_6)=L(o_5).
\end{array}
$$
Each cluster has the same connected relation $C^*,D^*$ of Section 2
and consequently its own bit denoting whether the lower port uses
its even label. This follows from the local two-chart argument
even if some outside chart labels produce additional ports. Adjacent
clusters along the path $a,b,c,d$ are separated by $A,B,A$.
For $a,b$ their odd labels agree because the lower chart of $a$ and
the upper chart of $b$ share the actual odd tile $o_2$; for $c,d$
the corresponding shared odd tile is $o_5$. For $b,c$ the lower
chart of $b$ and the upper chart of $c$ share the even tile $e_4$.
At each step the two translated unit edges of Section 2, one between
the lower ports and one between the upper ports, then force opposite
bits: if the shared label is odd, the lower-edge forbids both
cluster bits being zero and the upper-edge forbids both being one;
the shared even label does the reverse. This argument does
not require the other labels, or the palettes of nonconsecutive
clusters, to be distinct.

It follows that $a,c$ have the same bit and that $b,d$ have the
opposite bit. If the bit of $a,c$ is one, the original inactive-center
star applies. The verifier checks that $p=(-1.5995,.6015)$ has exactly
parents $e_4,o_2$; its two unit neighbors $q,r$ are in the lower port
of $c$ and the upper port of $a$. They choose labels $L(e_5)=L(e_4)$
and $L(o_1)=L(o_2)$, respectively, leaving no choice at $p$.
If the bit of $b,d$ is one, use the translated star
$(p+A,q+A,r+A)$ instead. The center $p+A=(-.819088,.6015)$
has exactly parents $e_6,o_3$
and its neighbors are in the lower port of $d$ and the upper port
of $b$. They choose $L(e_7)=L(e_6)$ and $L(o_2)=L(o_3)$, respectively.
Thus both phases fail without needing a global color renaming or
any label assumptions on any other tile.

This also forces a density bound in every proper strict selector:
call $(i,j)$ a *broken* cluster if at least one of its two equalities
(between even parents or between odd parents) fails. In any square of
$N$ consecutive integer indices along both axes, there are
$(N-2)(N-1)$ translates fully contained in the square of the normalized
four-cluster pattern $\{(0,0),(1,0),(1,1),(2,1)\}$, for $N\ge3$.
Each has a broken cluster, and each broken cluster can be counted
at most four times. Hence the square contains at least
$(N-2)(N-1)/4$ broken clusters, uniformly in its translation. Their
lower Banach density is at least $1/4$.

For example, there is no proper selector if the even tile labels
depend only on $i$ and the odd tile labels only on $j$, even if each
of these functions is arbitrary, nonperiodic, and uses unboundedly
many labels: every cluster would have both equalities. Translating
the geometry by $s$ exchanges its layers (since $2s=5A-B$ is a lattice
vector), giving the corresponding statement with the roles reversed.

## Replay

From this directory run:

~~~sh
python3 -B verify_parts_same_palette_ports.py
~~~

The [standalone, standard-library replay](verify_parts_same_palette_ports.py)
builds the exact chart
geometry from the rational constants above and tests interior membership
directly in the original two parent hexagons. Its
explicit rational auxiliary table for six active points uses units
$1/(2\cdot10^6)$. For each point, the table specifies one near and one
far vertex of its repeated-palette partner, in cluster-relative
coordinates. Move each vertex by the given rational fraction
$1/10000$ toward that polygon's vertex centroid; both points are then
strict and their distances still straddle one, as the verifier checks
exactly. These are sufficient unit-shadow witnesses by convexity and
the intermediate value theorem; no numerical sampling is used by
the replay. It also checks the squared distances, the circle-boundary
crossing count, the clipped convex maxima, and the parent geometry
of both inactive centers. The concluding tile-ID check verifies
the thirteen-tile census and the three physically shared parents.
No solver or private prerequisite is required.

