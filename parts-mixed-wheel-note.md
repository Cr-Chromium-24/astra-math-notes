# A mixed-cycle obstruction on fourteen physical tiles

Companion note for the explicit rational two-layer Parts-type cover.
The [exact geometry and earlier thirteen-tile clause](parts-same-palette-ports-note.md)
and its accompanying standard-library verifier specify the lattice,
the shift and the four strict overlap charts. The labels assigned here
are not a coloring from Parts's original two-fold construction. This
AI-assisted note has not been peer reviewed.

## 1. A genuine seven-point wheel with eight mixed constraints

The center is $p=(0,1/25)$. Its six consecutive rim points are obtained
from $p$ by adding
$$
 (1,0),\ (1/2,\sqrt3/2),\ (-1/2,\sqrt3/2),\
 (-1,0),\ (-1/2,-\sqrt3/2),\ (1/2,-\sqrt3/2).
$$
The only unit edges are the six spokes and the six consecutive rim
edges: other rim separations are $\sqrt3$ or 2. All seven points are
strict, with the following actual parents in the original layer
coordinates. The last two columns specify labels via four symbols,
not assumed distinct for the forbidden equality pattern.

| Point | Even parent $(i,j)$ | Odd parent $(i,j)$ | Even label | Odd label |
|---|---|---|---|---|
| Center | $(0,0)$ | $(-3,1)$ | $a$ | $b$ |
| Rim 1 | $(1,0)$ | $(-1,0)$ | $a$ | $c$ |
| Rim 2 | $(0,1)$ | $(-2,2)$ | $c$ | $d$ |
| Rim 3 | $(-1,1)$ | $(-4,2)$ | $a$ | $d$ |
| Rim 4 | $(-1,0)$ | $(-4,1)$ | $c$ | $b$ |
| Rim 5 | $(0,-1)$ | $(-3,-1)$ | $c$ | $d$ |
| Rim 6 | $(1,-1)$ | $(-1,-1)$ | $d$ | $b$ |

These are fourteen distinct actual tiles. In fact that follows
automatically from their diameters being strictly below one and
all point separations being at least one. The verifier independently
checks the six strict edge inequalities of each actual parent
with exact signs in $\mathbb Q(\sqrt3)$, and all 21 pair distances.

If the center chooses $a$, rim sites 1, 2 and 3 must successively
choose $c,d,a$ to avoid neighboring conflicts, violating spoke 3.
If the center chooses $b$, rim sites 4, 5 and 6 must successively
choose $c,d,b$, violating spoke 6. Any merger of the four symbols
preserves the impossibility: retaining the selected parent at every
point would turn a proper selection after a merger into one before
it. Thus the table is a forbidden conjunction of ten tile-label
equalities, with unrestricted surrounding labels and no assumption
on the global palette size or symmetry. It remains a necessary local
clause after every lattice translation. At each of the seven sites
one may also independently exchange its even and odd prescribed
labels; this does not change the two-choice contradiction.

For distinct $a,b,c,d$, no list is a singleton and no unit edge
has equal unordered lists. Each of the two implication chains above
uses only edges whose lists share one color, and concatenating them
returns to the starting literal after passing through its complement.
Four wheel edges have disjoint lists and impose nothing. The
verifier checks explicitly that deleting any one of the eight
remaining constraints makes the seven listed sites satisfiable.
In particular this is not an obstruction on an isolated unit edge
or two-edge star.

## 2. Independence from the earlier local clauses, with only six labels

Outside the fourteen tiles in the table, use these labels:
even tile $(i,j)$ takes $e$ when $i+j$ is even and $a$ when it is odd;
odd tile $(i,j)$ takes $f$ when $i+j$ is even and $b$ when it is odd.
All six labels $a,b,c,d,e,f$ are distinct. On the fourteen table tiles
use the table, overriding this background. This gives a single
explicit labeling of the entire cover.

* There are no singleton charts anywhere. Outside the override, the
  parity layer palettes $\{e,a\}$ and $\{f,b\}$ are disjoint.
  Any overlapping pair involving an override is checked exactly
  among 44 physical opposite-layer adjacencies. Therefore all
  earlier singleton-pair and forced-star cuts hold everywhere.
* The background alternates along either lattice coordinate in each
  layer. It thus breaks every one of the thirteen-tile clause's
  proposed equalities if that translate avoids the override.
  The verifier checks all 59 translates touching it, including the
  layer-exchanged version, and all pass. Translating by the original
  layer shift sends $(i,j,0)$ to $(i,j,1)$, and $(i,j,1)$ to
  $(i+5,j-1,0)$, so this check covers both layer orders.

The wheel nevertheless fails. This is independence from these
complete earlier **tile-label clauses** at alphabet size six.
It is **not** independence from the activated-port test at six
colors: a strict triangle with center $(0,2/5)$ and its consecutive
east and northeast wheel points, translated by $10A$, has all
three lists $\{e,f\}$. It is remote from the override, and is
verified exactly in the replay. Thus the repeated-palette
subproblem on this particular six-label completion already fails.

## 3. A larger-alphabet completion passing even the activated-port test

There is a separate result with fifteen labels, not a substitute
for a six-label independence proof. Keep the same fourteen wheel
labels from the four-symbol alphabet. Outside them label **both**
layers by eleven distinct fresh labels according to
$(i+5j)\bmod 11$. These background labels are individually unit-free
on their closed tiles, including comparisons across layers.
The lower bound on endpoint distance follows by exact convex
difference calculation. Within either layer no same-label
nonzero center difference has norm less than two. Between layers
the only same-label possible differences with norm below two are
the odd-center shifts at $(i,j)=(-5,1)$ and $(0,0)$ relative to
the even center, and both full closed tile products have distance
strictly greater than one. The verifier includes the finite
index cutoffs and both exact minima. The background also breaks
every proposed thirteen-tile equality away from the override;
all touching translates again pass.

No identical-list unit edge can use a chart with a background
label: if two lists agreed, they would share that background
label, and the corresponding unit pair would violate the just
checked background property (or lie in one tile of diameter
below one). Thus only the twelve charts with two marked parents
can activate repeated-palette ports. Exactly two chart-pair
relations among those twelve have both a unit edge and equal
unordered lists. The four charts participating in those
relations can in fact be colored constantly on the **entire**
charts without violating any unit edge among them, including
mixed-list edges. The verifier checks the complete exact
finite relation and the four chart choices. There are no
singleton charts. The wheel still rules out a full selector.
This demonstrates a genuine gap in the activated-port reduction
for a larger alphabet even after all mixed edges on its activated
domain have been included. It does not show that this stronger
independence holds at alphabet size six.

## 4. Mixed cyclic ports are geometric, not tie-break rules

A direct example is the actual strict triangle consisting of
the wheel center and rim sites 1 and 2. With cyclic lists
$\{a,b\},\{b,c\},\{c,a\}$ for distinct $a,b,c$, it has exactly two
possible selections, $(a,b,c)$ and $(b,c,a)$. The three output
literals defining each choice lie on one directed implication
loop; the two loops are complementary. This already locks outputs
pointwise across a genuinely mixed triangle with no repeated list.

There is an exact port extension of this observation. For a fixed
unit triangle chirality, put its points at $x,x+u,x+R_{\pi/3}u$
with $u\in S^1$. Strict membership in a chosen triple of the
rational polygonal charts is a finite strict linear system in
$(x,u)$ over $\mathbb Q(\sqrt3)$. Projecting out $x$ gives an open
convex polyhedron in the direction plane, so the feasible unit
directions have finitely many angular components. Over each one:
1. every fiber in $x$ is a nonempty open convex region;
2. the full realization component is connected, because any
   separation would partition the connected angular interval by
   open direction projections of its fibers;
3. the three projections to physical points are connected open
   subsets of their respective charts.

Each point of a projected port therefore lies on a finite
directed loop of the indicated chart literals. Choose two
nonparallel unit steps of that loop; changing their angles
independently and translating its starting point shows that its
literals' SCC contains a neighborhood of each such point.
Intermediate chart memberships remain strict, and a nearby
start returns by prescribing the opposite nearby displacement.
Hence the SCC is open along the port, and the connected port
cannot use more than one such component. In any proper selector
each port has a constant choice; the three choices are linked
by the common orientation bit. All this used only actual unit
edges between open charts, not boundary values or a presumed
continuous selector.

Thus even when no repeated-palette edge is present locally,
a mixed geometric cycle can create discrete propagation. The
same construction works for fixed rigid cyclic motifs with
algebraic coordinates. For a fixed flexible strict directed
loop, use connected components of the full real-algebraic
configuration set, not of an arbitrarily projected parameter
space (its fibers need not be connected). The literal projections
within such a component are connected; the local SCC argument
applies wherever the loop has nonparallel steps, or after its
concatenation with a tiny rotated copy preserving every strict chart.
These constructions give new exactly certifiable local constraints, but no uniform geometric cutoff on the size of
cyclic obstructions or proof against arbitrary six-label
assignments on the entire cover.

## Replay

Keep [the verifier](verify_parts_mixed_wheel.py) beside the
previous standalone geometry helper
`verify_parts_same_palette_ports.py`. From that directory run
`python3 -B verify_parts_mixed_wheel.py`. It uses only the
standard library, exact rational predicates and binary-choice
enumeration on the seven listed points, with no solver.

