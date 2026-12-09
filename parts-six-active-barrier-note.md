# A six-label barrier to activated-port reductions

AI-assisted research note by the Astra Math Notes project, 9 December 2026. Independently cross-checked; not peer reviewed. This concerns the
[fixed rational Parts-type double cover](parts-same-palette-ports-note.md),
not arbitrary point colorings. All points considered below are strict in
their two parent interiors. Labels outside a displayed finite motif are
unrestricted.

**Result.** There is a full-plane assignment of six labels to physical
tiles passing every singleton-based clause, the thirteen- and
eleven-tile clauses, and **all** unit constraints among the activated
repeated-palette ports, including their mixed-list edges. Nevertheless,
it is impossible to select a proper color on the whole strict domain:
two short exact directed paths already contradict on eleven rational
points, giving a new sixteen-tile necessary clause. This is a genuine
six-label obstruction to that abstraction, not a candidate full
selector.

## 1. The whole-plane palette passes the stated abstractions

Use original tile indices $(i,j,\ell)$, where $\ell=0,1$ identifies the
layer. Give every tile in **both** layers the label
$$
 L(i,j,\ell)=i+4j\pmod 6.
$$
All six colors occur. The assignment is geometric-periodic under
$6A,3B$. Translating by any original lattice vector merely renames
all six labels at once; no translation assumption is imposed on the
selector itself.

On chart prototypes $(-3,0),(-2,0),(-3,1),(-2,1)$, the odd label
minus the even label is respectively $3,4,1,2$ modulo six.
Thus there is no singleton strict chart anywhere, and the full
singleton-pair and forced-star catalogues impose nothing on this
assignment. Along every same-layer lattice bond of shift $A,B,A-B$
the label changes, so the earlier thirteen- and eleven-tile broken
cluster clauses hold in both layer orders. In particular this
assignment has maximal variation on all six directional layer bond
types. A nontrivial upper bound on the variation of a true selector
cannot follow solely from these abstractions.

Recall that repeated-palette ports activate only in charts sharing
the same unordered two-label list with a unit-related chart.
The exact finite chart relation in this geometry can be tested on
the closure difference of two rational convex polygons. There is
a strict unit edge iff the minimum and maximum squared norms
straddle one. All possible even-anchor translations $(i,j)$ have
$|i|,|j|\le2$: the center displacement must have length strictly
less than two; the vertical coordinate excludes $|j|\ge3$, and
$|i|\ge3$ is impossible either from the horizontal coordinate
when $|j|\le1$ or from the squared norm when $|j|=2$.
Examining all relevant prototype pairs gives exactly 136
ordered chart relation types.

Normalize the first even anchor to zero. Let $r_f$ denote the
relative label difference for prototype $f$ as above, and
$u=i+4j$ mod six for the translated second even anchor. Its
list is $(u,u+r_g)$, versus $(0,r_f)$ for the first chart.
The repeated unordered lists occur only on these relations and
their reverses:
$$
 ((-3,0),(-3,0),(-1,1)),\qquad
 ((-2,0),(-2,1),(0,-2)),\qquad
 ((-2,0),(-2,1),(0,1)).
$$
Consequently no chart of prototype $(-3,1)$ is activated.
The only relation with equal even labels is
$((-3,1),(-2,0),(-2,2))$ and its reverse. Therefore choosing the
even label on **every point of the three other full chart types**
is proper on their entire induced unit graph, a stronger assertion
than needed on the activated portions. This satisfies both
the pure repeated-palette graph and all mixed edges between
activated points, irrespective of the topology of individual ports.

An optional check of the specific earlier seven-point mixed wheel
also passes: the audited placement $(0,1/25)$ has a proper selector
in each of its two layer orders and after inversion, as verified
exactly from its known parent indices. Original lattice translates
simply rename the labels. This observation is only about that
wheel motif, not the complete set of all rotated and translated
strict wheels.

## 2. A finite full-selector contradiction

In the table, a grid index $(h,k)$ denotes the physical point
$(1/2000,3/2000)+(h,k)/5$. The exact strict parent intersections
are specified by the even anchor and its prototype.

| Site | $(h,k)$ | Even anchor | Prototype | Offered even, odd labels |
|---:|---|---|---|---|
| 0 | $(0,0)$ | $(0,0)$ | $(-3,1)$ | $0,1$ |
| 1 | $(-4,3)$ | $(-1,1)$ | $(-3,0)$ | $3,0$ |
| 2 | $(-8,6)$ | $(-3,2)$ | $(-2,0)$ | $5,3$ |
| 3 | $(-5,2)$ | $(-1,0)$ | $(-3,1)$ | $5,0$ |
| 4 | $(-1,-1)$ | $(0,0)$ | $(-3,0)$ | $0,3$ |
| 5 | $(-4,-3)$ | $(-1,-1)$ | $(-2,1)$ | $1,3$ |
| 6 | $(1,-3)$ | $(1,-1)$ | $(-3,1)$ | $3,4$ |
| 7 | $(1,2)$ | $(0,1)$ | $(-2,0)$ | $4,2$ |
| 8 | $(-2,-2)$ | $(0,-1)$ | $(-3,1)$ | $2,3$ |
| 9 | $(2,-5)$ | $(1,-1)$ | $(-3,0)$ | $3,0$ |
| 10 | $(3,-4)$ | $(1,-1)$ | $(-2,0)$ | $3,1$ |

Write $i_e,i_o$ for selecting the even or odd parent at site $i$.
The following are exact unit-edge implications:
$$
\begin{aligned}
 0_e&\to1_e\to2_e\to3_o\to4_o\to1_o\to0_o,\\
 0_o&\to5_o\to6_o\to7_o\to8_o\to9_o\to4_o\to10_o\to0_e.
\end{aligned}
$$
Every consecutive displacement has squared grid norm 25,
and at each arrow the chosen source label equals the label of
the **other** target parent, forcing the indicated target slot.
The short paths contradict either choice at site 0, which lies
in the unactivated chart type $(-3,1)$. The two paths even
place its two literals in one strongly connected component
of the full continuous implication graph. Thus failure comes
from actual mixed propagation involving unactivated points.

There are sixteen distinct physical parents in the table.
The ten tile-label equalities sufficient for the paths can
be stated as six equality groups of respective sizes
$3,4,2,3,2,2$:
$$
\begin{array}{ll}
 \{(-4,1,1),(-2,-1,1),(0,0,0)\},&
 \{(-5,2,1),(-3,0,1),(-1,1,0),(1,-1,0)\},\\
 \{(-3,2,0),(-1,0,0)\},&
 \{(-3,1,1),(-1,-1,0),(-1,-1,1)\},\\
 \{(-2,0,1),(0,1,0)\},&
 \{(-2,1,1),(0,-1,0)\}.
\end{array}
$$
The index triples here include the layer as the third entry.
The conjunction of these equalities is therefore forbidden for
arbitrary surrounding labels, and no two groups are required
to have different colors. If a target's labels happen to agree,
a monochromatic unit edge is already unavoidable at that arrow;
the logical implication remains valid. No minimality of the
point or tile count is claimed.

This example establishes an obstruction to a particular
reduction, not to every possible finite local abstraction.
It identifies the additional kind of information needed:
legal choices on the induced activated graph must also respect
unit implication paths wandering through charts not activated
by any repeated unordered palette.

## Replay

Run `python3 -B verify_parts_six_active_barrier.py` from this
directory. The standard-library checker uses
`verify_parts_same_palette_ports.py` for the earlier exact geometry
and the parent table in [the wheel verifier](verify_parts_mixed_wheel.py) only for
the optional final wheel check. It exhausts the bounded 136
geometric relation types, verifies all strict tile incidences
and directed edges, and checks the exact equality partition.
No solver or floating-point membership test is used.

