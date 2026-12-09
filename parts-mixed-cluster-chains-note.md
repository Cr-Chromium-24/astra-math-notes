# Two eleven-tile mixed-port obstructions and a stripe exclusion

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed.

The setting is the explicit rational two-layer Parts-type hexagon cover of [Jaan Parts](https://arxiv.org/abs/2010.12668), in the rational realization used in the prior clause. This is a restriction on tile labels in one fixed geometry, not
a proof about unrestricted six-coloring.

**Results.** Two local patterns, on eleven actual tiles each, forbid
specified conjunctions of seven equalities. No spatial regularity or
periodicity of labels is needed. In combination with the
[earlier thirteen-tile clause](parts-same-palette-ports-note.md),
these give a full stripe exclusion: a proper strict selector does not
exist if each layer's tile labels are invariant along any one of its
three basic neighbor directions $A,B,A-B$. The two layers can choose
different directions, all labels across stripes can be arbitrary,
and the number of available names is unrestricted. No minimality of
the eleven-tile patterns is asserted.

## 1. Setup and local port fact

Use the rational hexagon $H$, lattice basis
$A=(.780412,0),B=(.231291,.786705)$, and layer shift
$s=(5A-B)/2$ from the earlier cover geometry. For clarity, in units
of $10^{-6}$ the hexagon vertices in order are
$$
 (-390206,-312632),\ (158915,-474073),\ (390206,-312632),\
 (390206,312632),\ (-158915,474073),\ (-390206,312632).
$$
Tile $(i,j,\ell)$ has center $iA+jB+\ell s$, $\ell=0,1$.
A strict point is inside one tile in each layer. When the even
parent center is zero, the four strict overlap polygons
$C_f=\operatorname{int}H\cap(\operatorname{int}H+f_1A+f_2B+s)$
are indexed by $f=(-3,0),(-2,0),(-3,1),(-2,1)$, in that order;
write their indices as $0,1,2,3$.

For two such open convex charts, the possible unit directions are
the open subset $S^1\cap (C_g-C_f)$, with translations included
as appropriate. Over a connected interval of directions the
realizations form a connected open set: each fixed-direction
fiber in the first endpoint is a nonempty open convex polygon,
and projection of an open set to the direction is open, so
a separation would disconnect the interval. The resulting
two endpoint projections are connected and open. Call them
the two *ports* of that relation component.

If both charts have exactly the same two distinct offered labels,
any proper selector is constant on each port, with opposite
choices across the relation. To see local constancy at a port
point $x$, pick actual unit neighbors $y,z$ in the other open
chart with nonparallel displacements. The walk $x,y,x,z,x$
has even length. Vary two nonparallel step angles by small
amounts, keeping all intermediate chart memberships; the
derivative of the endpoint displacement in those angles has
rank two. Thus an even walk joins $x$ to every sufficiently
nearby point in its own chart. Every edge in this walk has only
the two fixed labels, so valid outputs alternate, forcing
the local choice to be constant. Connectedness gives constancy
on the port. If two ports of one chart overlap, their choices
are equal. If both offered labels happen to coincide, the
existence of any unit relation already contradicts a selector.

## 2. The two mixed cluster chains

Choose $D$ to be $B$ or $A$. For a cluster at even anchor
$t=iA+jB$, its four charts are
$$
 C_0+t,\quad C_1+t-D,\quad C_2+t-D,\quad C_3+t-2D .
$$
The even parents are the three tiles at $t,t-D,t-2D$.
There are exactly two odd parents:
* For $D=B$: the two odd indices are $(i-3,j)$ and $(i-2,j-1)$.
* For $D=A$: the two odd indices are $(i-3,j)$ and $(i-4,j+1)$.

Call a cluster good if its three even labels agree and its two odd
labels agree. No inequality between those two labels is assumed.
The following actual unit relations are used within a good cluster.
For $D=B$ they join chart types $0$--$1$, $0$--$3$, and $2$--$3$;
for $D=A$ they join $0$--$2$, $0$--$3$, and $1$--$3$.
Each has a single angular interval, and for type 0 and type 3 the
two corresponding ports overlap. Thus all their choices are encoded
in one bit, its value 0 meaning that type 0 chooses even. The chosen
layer in types $0,1,2,3$ is the bit plus, modulo two,
$(0,1,0,1)$ for $D=B$ and $(0,0,1,1)$ for $D=A$.

Now consider three consecutive clusters anchored at $t,t+D,t+2D$.
If all three are good, all five of their distinct even parent tiles
have the same label, since the three even triples overlap.
The odd parents consist of six distinct tiles in the three indicated
pairs. Thus **seven** independent equalities on **eleven** tiles
assert that all three clusters are good: four equalities equate
the even run of five tiles and three equate the odd pairs.

The four exact mixed-port witnesses below force the bits of
two such clusters separated by either $D$ or $2D$ to differ:
in each case one unit edge forbids both bits being 0 and the
other forbids both being 1. Only equality of the even labels
is needed across clusters. The endpoints of each witness lie in
the specified active ports, so both select their common even
label under the banned bit choice. Two successive flips along
$D$ make the first and third bits equal, whereas their $2D$
relation forces them unequal. Thus the seven equalities cannot
all hold. The argument permits arbitrary labels on all other
tiles and arbitrary coincidences between the odd labels,
or between an even label and an odd label.

### Coordinates and exact checks

Coordinates of the witness endpoints are in units
$1/(2\cdot10^6)$ relative to the first cluster anchor.
The second cluster is at $jD$, $j=1,2$, and the chart
type is taken with its normal offset inside its own cluster.

| $D$ | $j$ | banned equal bit | types | first point | second point |
|---|---:|---:|---|---|---|
| B | 1 | 0 | 0,0 | $(-280000,-760000)$ | $(-280000,1240000)$ |
| B | 1 | 1 | 1,1 | $(-662582,-2333410)$ | $(537418,-733410)$ |
| B | 2 | 0 | 0,2 | $(-280000,-280000)$ | $(-280000,1720000)$ |
| B | 2 | 1 | 1,3 | $(257418,-1813410)$ | $(257418,186590)$ |
| A | 1 | 0 | 0,0 | $(-760000,-600000)$ | $(1240000,-600000)$ |
| A | 1 | 1 | 2,2 | $(-2320824,360000)$ | $(-320824,360000)$ |
| A | 2 | 0 | 0,1 | $(-440000,-720000)$ | $(1560000,-720000)$ |
| A | 2 | 1 | 2,3 | $(-1760824,520000)$ | $(239176,520000)$ |

The type-0 and type-3 port overlap witnesses, in the same units
but relative to their *own* even anchor, are
$(-780000,-620000),(240000,420000)$ for $B$, and
$(-760000,-600000),(360000,160000)$ for $A$, respectively.
The verifier checks membership via strict polygon determinants.
For a point in one chart, its membership in a partner shadow is
checked by strict minimum and maximum squared distances straddling
one (closest point on the closure, farthest at a vertex). Strict
inequalities allow both witnesses to move into the open polygon,
where a segment produces the unit point by the intermediate
value theorem. For each of the six listed internal chart-pair
relations, the convex difference polygon has exactly two unit
circle boundary intersections, checked by splitting each edge at
its nearest projected point. There is a nonempty strict unit
direction set, by the same straddling test on the difference
polygon. And the whole unit circle cannot lie in its closure:
the difference polygon has diameter strictly below two, since
both charts have diameters below one. Consequently the strict
direction set has one connected component.

As a quantitative consequence, along each lattice line in
direction $A$, there is a broken $A$-cluster in any three
consecutive $A$-clusters; similarly along $B$. Here a cluster
is broken if either its three even labels do not all agree or
its two odd labels differ. The uniform lower fraction along
a long finite line is at least $\lfloor N/3\rfloor/N$.

## 3. Arbitrary nonperiodic stripes in the nine direction pairs

Invariance along a direction $d$ means that translating any tile
of the indicated layer by $d$ leaves its label unchanged, without
requiring a common finite period in any transverse direction.
Put $C=B-A$. If the even layer is invariant along $B$ and the
odd layer along $C$, the $B$-cluster clause is violated in every
location: consecutive even triples agree, and each odd pair
differs by $C$ or $-C$. The $A$-cluster clause similarly rules out
even $A$ and odd $C$. The earlier thirteen-tile clause rules out
even $B$ and odd $A$. The translation by $s$ exchanges the layers
because $2s=5A-B$ lies in the lattice, giving the three reversed
pairs. Together these expel all six unequal-direction choices.

For a parallel direction $d$, use any complementary lattice basis
vector $e$, with $e=B$ for $d=A$ and $e=A$ for $d=B,C$.
The coordinate $\xi(z)=\det(d,z)/\det(d,e)$ is a transverse
coordinate in units of a lattice row. Tile $H$ and tile $H+d$
share an actual full side with midpoint $d/2$. The values of
$\xi$ on that side run from $-\rho$ to $+\rho$, where the exact
values checked from the listed vertices are
$$
 \rho_A=243981764384/613954022460,\quad
 \rho_B=234668043318/613954022460,\quad
 \rho_C=135304214758/613954022460 .
$$
For each $|\xi|<\rho$, the intersection with the line of
that transverse coordinate is a nonempty interval in $H$,
meeting the corresponding interval of $H+d$ on the side.
Translations along $d$ cover the whole line. Thus a stripe of
constant tile label in one layer covers an actual open geometric
strip of this width, intersecting only tiles of that same stripe
at strict points.

The odd stripe centers are displaced by $\xi(s)$ up to an
integer. The distance to the nearest integer is $1/2$ for $A,B$,
where $\rho>1/4$, and zero for $C$ because $s=2A-C/2$.
Hence one even stripe and one odd stripe have an overlapping
open Euclidean strip, with the same two offered labels at
all its strict points. This is impossible for any positive
strip width. To see it, take $n$ odd and large. Travel $n$
horizontal unit steps along a line parallel to the strip;
return in $n+1$ steps with horizontal displacement
$-n/(n+1)$ and alternating vertical displacements
$\pm\sqrt{1-(n/(n+1))^2}$. All steps are unit and the
last endpoint closes the walk. The intermediate return
horizontal coordinates are not integers, so no nonterminal
site recurs on the forward run; the return itself has
strictly monotone horizontal coordinates. This is an odd
cycle of height tending to zero. In this geometry the actual
overlap width exceeds $0.16$ in each of the three cases
(the verifier checks the corresponding transverse area divided
by $|d|<1$). Thus $n=79$ already works, with height
$\sqrt{159}/80<0.16$. Place the cycle in the overlapping
strip and take a small common translation so all of its
finitely many vertices avoid both polygonal seam sets,
preserving every unit step. Two offered labels, or fewer,
cannot color an odd cycle. This rules out all three parallel
choices and completes the stripe exclusion.

## 4. Directional change density for completely arbitrary labels

The local clauses give a uniform inequality without any stripe
hypothesis. For a translated square $Q_N$ of $N\times N$ lattice
indices, write $\rho^\ell_d(Q_N)$ for the fraction of anchors
$a\in Q_N$ whose tiles at $a$ and $a+d$ in layer $\ell$ have
different labels; the second anchor may lie outside $Q_N$.
Write $D=A-B$ here, and abbreviate
$$
 X=\rho^0_A+\rho^0_B+\rho^1_A+\rho^1_B,\qquad
 Z=\rho^0_D+\rho^1_D.
$$

The thirteen-tile violation requires equality on four distinct
even $B$-bonds and four distinct odd $A$-bonds. Thus at every
translate their eight change indicators sum to at least one.
Average over translates in $Q_N$. Replacing a sum over any
fixed translate of $Q_N$ by a sum over $Q_N$ costs at most
$O(N)$ terms, uniformly in the location of $Q_N$, because
the indicator is bounded by 1. This gives
$4\rho^0_B+4\rho^1_A\ge1-O(1/N)$. Exchanging layers gives the same
bound with $0,1$ swapped, so $X\ge1/2-O(1/N)$.

In each eleven-tile clause the run of five even tiles has exactly
four consecutive equality bonds along its axis; the three other
equalities are on odd $D$-bonds (reverse their orientations by
translating their basepoints for the $A$ variant). Four instances,
using $A,B$ and both layer orders, give
$$
 4X+6Z \ge 4-O(1/N).
$$
Therefore
$$
 6(X+Z)=(4X+6Z)+2X\ge5-O(1/N).
$$
In particular the lower limiting average across the six
layer/direction bond densities is at least $5/36$, uniformly
over large translated boxes. This is a necessary variation bound
for arbitrary labels with an exact strict selector. It does not
by itself preclude such a selector when enough labels change.

## Replay

Run `python3 -B verify_parts_mixed_cluster_chains.py`.
This is a standalone standard-library replay with the exact
rational geometry embedded, requiring no solver or other file.

