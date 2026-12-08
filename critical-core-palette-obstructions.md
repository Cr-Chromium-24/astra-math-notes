# Independent hitting sets and critical cores in the unit-distance plane

**Abstract.** Any three finite nonbipartite unit-distance sets in the
plane have an independent set meeting all three. A different argument
shows that $t$ arbitrary sets have an independent hitting set if each
has at least $t^2-t+1$ points. We use these facts to study a rooted
colour-forcing condition: a marked set of neighbours that must see
every colour other than the root colour. For a five-colourable carrier,
the marks cannot force the palette if there are at most three induced
vertex-critical five-chromatic subgraphs. If the marks lie in an open
half-plane through the root, at least five such subgraphs are necessary.
The latter bound uses the published lower bound of 28 vertices for
five-chromatic planar unit-distance graphs.

*AI-assisted research note; not peer reviewed. No palette-full
five-colourable carrier or explicit non-five-colourable graph is
constructed here.*

## 1. The hitting formulation

An embedded unit-distance graph has distinct points of the Euclidean
plane as vertices and only unit-length edges. It need not contain every
possible unit edge, and its edges may cross. A point set's *full*
unit-distance graph includes all of its unit pairs. An **independent
hitting set** for a family of sets is independent in the relevant
graph and meets every set. A point belonging to several sets can
meet all of them at once; we do not require distinct representatives.

Let $H$ be a finite $q$-colourable embedded unit-distance graph, with
root $o$ and a marked subset $T\subseteq N_H(o)$. Say $T$ is
**palette-full** if every proper $q$-colouring of $H$ uses all
$q-1$ colours other than the root's colour on $T$. For the whole
neighbourhood, this is the absence of a proper colouring with a
bichromatic origin in
[Frankl, Hubai and Pálvölgyi](https://doi.org/10.1007/s00454-023-00526-9),
§5. The [finite CM palette amplifier](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/cm-palette-amplifier.md)
uses the marked version together with an open-half-plane condition.
Here we study what it takes to supply its palette premise, independently
of any number field.

A **$q$-core** is a vertex set $K$ such that $H[K]$ is not
$(q-1)$-colourable but every proper induced subgraph of $H[K]$ is.
These are distinct vertex subsets, not isomorphism types, and edge
minimality is not required. Since $H$ is $q$-colourable, each $q$-core
is vertex-critical and has chromatic number exactly $q$.

**Proposition 1.** The marks $T$ fail to be palette-full if and only if
there is an independent set $I\subseteq V(H)\setminus(T\cup\{o\})$
meeting every $q$-core. Equivalently, $I$ must hit all the allowed sets
$A_K=K\setminus(T\cup\{o\})$.

**Proof.** If a nonroot colour is absent on $T$, its colour class is
an eligible independent $I$. Every core must meet $I$, since the
other $q-1$ colours cannot colour that core. Conversely, deleting
such an $I$ leaves no $q$-core. By finiteness, $H-I$ is
$(q-1)$-colourable, so assign the remaining colour to $I$. That
colour is different from the root's and absent on $T$. The argument
allows an empty family of cores and an empty $I$. $\square$

## 2. Three nonbipartite sets

**Theorem 2.** If the full unit-distance graph of each of three finite
plane point sets $A,B,C$ is nonbipartite, there is a unit-independent
hitting set for $A,B,C$.

We use two elementary properties. First, distinct points have at most
two common unit neighbours, by intersecting their unit circles.
Second, a point's unit-distance link is bipartite: in its unit circle
each edge changes the angle by $\pm\pi/3$, so each component is a
subgraph of a regular hexagon. In particular an induced path on the
circle has at most five vertices. If a point is shared by two of the
input sets, it can hit both and be joined by a non-neighbour in the
third set, which cannot be contained in its bipartite link. If it is
shared by all three, it suffices alone.

We may therefore assume the sets are disjoint. In each choose a
shortest odd cycle and replace the set by its vertices. The cycle is
induced, since a chord would give a shorter odd cycle. The following
observation will be useful: an external point has at least two
non-neighbours on an induced odd cycle of length at least five.
It cannot see the entire cycle by bipartiteness of its link. If it
misses just one vertex, the remaining vertices form an induced
path on its unit circle, forcing the cycle to be a pentagon.
The four path vertices are consecutive on a hexagon; its endpoints
are antipodal. The only point unit from both endpoints is the centre
itself, contradicting its being external to the cycle.

Suppose there is no independent hitting set. For each $c\in C$
write $A_c,B_c$ for the non-neighbours of $c$ in the first two cycles.
These sets are nonempty by link bipartiteness, and every pair in
$A_c\times B_c$ must be a unit edge, or it would form an independent
triple with $c$. The same conclusion holds after permuting the cycles.

*One triangle and a longer cycle.* If $A$ is a unit triangle and
$|B|\ge5$, then $|B_c|\ge2$. A pair from $A$ has only one common
unit neighbour outside $A$: the other equilateral completion of
its side. Hence $|A_c|=1$ for every $c$. Each $c$ is one of the
three exterior equilateral completions of the triangle, which have
mutual distance two. This is impossible for the odd cycle $C$.

*Two triangles.* Two disjoint unit triangles have at most three
cross edges. If every vertex of the second triangle sees at most
one of the first, this is immediate. Otherwise write the first
triangle as $\{0,e,f\}$, with $e,f$ unit vectors at angle $\pi/3$,
and name the vertex of the second seeing $0,e$ as $b=e-f$.
A further vertex of the second triangle must be unit from $b$.
Consequently the only eligible additional neighbour of $0$ is
$-f$ (the other circle intersection is $e$), and the only eligible
one of $e$ is $2e-f$ (the other intersection is $0$).
There is none for $f$, since its two circle intersections with
$b$ are $0,e$. The points $-f$ and $2e-f$ are distance two apart,
so at most one belongs to the second triangle. This proves the
cross-edge bound. It follows that $|A_c||B_c|\le3$, so each $c$ is
an exterior completion of a side of $A$ or of $B$. The union of
the two completion triples is bipartite, a contradiction.

*Three longer cycles.* By the external-point observation,
$|A_c|,|B_c|\ge2$. Their cross completeness and the common-neighbour
bound force both sizes to equal two. Any two distinct vertices of
$C$ then have at least $|A|-4$ common unit neighbours in $A$.
Thus $|A|\le6$, and symmetry shows that all three cycles are
pentagons, with exactly two non-neighbours across each pair at
every vertex. Choose $b\in B$ and its two non-neighbours $a,a'$
in $A$. Their two sets of $B$-non-neighbours both contain $b$,
so their union has size at most three; $a,a'$ share at least
two unit neighbours in $B$. They also share at least one in
$C$, since there they miss at most four vertices between them.
This gives three distinct common unit neighbours, the final
contradiction. $\square$

The theorem applies as well when the sets are nonbipartite using
only some of the unit edges: pass to the full graph to obtain a
hitting set with no unit pair at all.

**Example (eight sets suffice to fail).** The theorem does not
extend to an arbitrary number of nonbipartite sets. A concrete
upper bound of eight comes from the Moser spindle. In complex
coordinates put
$$
 \xi=(5+i\sqrt{11})/6,\quad P=\sqrt3,\quad Q=\xi P,\quad
 a_\pm=\sqrt3/2\pm i/2,\quad b_\pm=\xi a_\pm .
$$
The two unit diamonds on $\{0,P,a_+,a_-\}$ and
$\{0,Q,b_+,b_-\}$ have their tips joined by the unit edge $PQ$,
and no other cross edges. For example a cross edge from $P$
to $b_\pm$ would require $b_\pm$ to be one of the two
intersections $a_\pm$ of the unit circles about $0,P$; this is
excluded by the arguments of these points. Pairs $a_i,b_j$ on
the unit circle have angular differences $\arg\xi$ or
$\arg\xi\pm\pi/3$, none of which are unit-link angles. The
argument for $Q$ and $a_\pm$ is symmetric.

There are four induced triangles, two in each diamond, and four
induced pentagons $\{0,P,Q,a_i,b_j\}$, $i,j\in\{+,-\}$.
An induced odd cycle not using $PQ$ lies in a diamond; one using
$PQ$ goes through $0$ and one intermediate vertex of each
diamond, since using both would give a chord. Hitting all eight
with an independent set would leave a bipartite graph, giving a
three-colouring. But in a three-colouring each diamond forces
its tips to agree, contradicting $PQ$. These eight are
inclusion-minimal as a family: independent pairs that miss just
one of the four triangles
$\{0,a_+,a_-\},\{P,a_+,a_-\},\{0,b_+,b_-\},\{Q,b_+,b_-\}$
are respectively $\{P,b_+\},\{0,Q\},\{Q,a_+\},\{0,P\}$.
The pair $\{a_{-i},b_{-j}\}$ misses just the pentagon indexed
by $i,j$. This does not settle sharpness of Theorem 2 at four
sets.

## 3. A quadratic threshold from codegree two

**Theorem 3.** In any graph in which distinct vertices have at most
two common neighbours, $t$ subsets each of size at least
$m_t=t^2-t+1$ have an independent hitting set. In particular this
holds for arbitrary finite plane point sets with unit adjacency;
no nonbipartiteness is required.

**Proof.** Trim each set to size $m_t$. The claim for $t=1$ is immediate.
For $t=2$ a shared point works, or there is a nonedge between the
two disjoint three-element sets by the common-neighbour condition.
For $t\ge3$, take a pivot set $A_1$, and put $D=2t-1$. Relative to
another set $B$, call a pivot bad if it has at least $D$ neighbours
in $B$. If there were $t-1$ bad pivots, retain exactly $D$ such
neighbours for each. These $D$-subsets of $B$ have pairwise
intersections of size at most two. The first two terms of
inclusion-exclusion bound their union below by
$$
 (t-1)D-2\binom{t-1}{2}=t^2-1>m_t,
$$
a contradiction. At most $(t-1)(t-2)<m_t$ pivots are bad for at
least one of the other sets. Choose a pivot that is not bad, and
discard its neighbours from the remaining sets. Each retains at
least $m_t-(2t-2)=m_{t-1}$ vertices. An independent hitting set
given by induction can be joined to the chosen pivot. If the
pivot itself belongs to another set, it is not discarded from
that set, since there is no self-edge. $\square$

For context, [Haxell and Szabó](https://doi.org/10.1017/S0963548305007157),
[Graf and Haxell](https://arxiv.org/abs/1811.02687), and
[Haxell and Wdowinski](https://arxiv.org/abs/2305.10595) study
independent transversals in settings governed by degree or domination
conditions. In particular, the “odd” in Haxell–Szabó concerns the
number of parts, not whether each part contains an odd cycle.
Theorem 2 uses Euclidean unit geometry and needs no global degree bound.
Theorem 3 uses only the common-neighbour bound; its threshold is
sufficient, not claimed optimal.

## 4. Consequences for marked palettes

**Without the half-plane condition.** If $q\ge5$, the far part
$F_K=K\setminus N_H[o]$ of each $q$-core is nonbipartite.
Otherwise the bipartite far part and the bipartite unit link in
the core can use disjoint pairs of colours; if the root is in the
core, it can take either far colour because it has no edges to
the far part. This four-colours the core, which is impossible.
For a family of one to three cores, apply Theorem 2 to their
far parts, repeating a part if necessary. As $F_K\subseteq A_K$,
this gives the independent set in Proposition 1. Hence a
palette-full carrier has at least four cores.

**With an open half-plane of marks.** Suppose the marked directions
lie in an open half-plane through $o$. Let $K$ have order $n$,
let $\rho=1$ if $o\in K$ and $0$ otherwise, and put
$b=|K\cap T|$, $a=|A_K|$, so $a+b=n-\rho$.
The full unit graph on the marked portion of the core is a union
of paths on at most three vertices each. Each hexagon orbit has
at most three points in the open semicircle; a path on $r\le3$
vertices has at most $2r/3$ edges. Thus
$e(H[K\cap T])\le 2b/3$. Every core vertex has degree at least
$q-1$, by extending a $(q-1)$-colouring after deleting a vertex
of smaller degree. Each marked vertex has at most $\rho$ root
edges, and each allowed vertex has at most two neighbours in
the marked set: it is not $o$, so its unit circle and the
root's are distinct. Counting edges from marks into $A_K$ gives
$$
 2a\ \ge\ e(K\cap T,A_K)\
 \ge\ (q-1-\rho)b-2e(H[K\cap T])\
 \ge\ (q-7/3-\rho)b.
$$
For $q\ge5$ this yields
$$
 |A_K|\ \ge\
 \left\lceil
 \frac{3q-7-3\rho}{3q-1-3\rho}(n-\rho)
 \right\rceil .
$$
In particular, for $q=5$ it gives $\lceil5(n-1)/11\rceil$
if the root belongs to the core, and $\lceil4n/7\rceil$
if it does not. We use the lower bound $n\ge28$ for five-chromatic
planar unit-distance graphs reported by
[de Grey and Parts, *On lower bounds of the order of $k$-chromatic
unit distance graphs*, arXiv:2303.14714, §2](https://arxiv.org/pdf/2303.14714).
Therefore every allowed set has at least 13 vertices, regardless
of whether it contains vertices adjacent to the root but outside
the marks. Since $m_4=13$, Proposition 1 and Theorem 3 give:

> **At least five distinct induced vertex-critical five-chromatic
> cores are necessary in a five-colourable carrier with a palette-full
> marked subset in an open half-plane through its root.**

The same computation gives conditional thresholds for larger
carriers. The table lists a sufficient core order in each root
case to guarantee $|A_K|\ge m_t$; if these conditions hold for
all cores and there are at most $t$ of them, the marks cannot be
palette-full.

| $t$ | $m_t$ | Order if root belongs to core | Order if root is outside core |
|---:|---:|---:|---:|
| 4 | 13 | 28 | 22 |
| 5 | 21 | 46 | 36 |
| 6 | 31 | 68 | 53 |
| 10 | 91 | 200 | 158 |
| 14 | 183 | 402 | 319 |
| 19 | 343 | 754 | 599 |

These are conditions on the **induced minimal cores** of the
assembled graph. A list of inserted copies of known critical graphs
need not enumerate its cores: additional cross edges can create
hybrid vertex sets. Hitting only the inserted copies is not a
counter-colouring unless the remaining graph is independently
shown to be four-colourable. Conversely, for a positive
palette certificate, it suffices to exhibit a family of verified
non-four-colourable induced subgraphs whose allowed sets have no
independent hit. This is a concrete target for a coupled-core
construction. The bounds do not show that five cores suffice,
and they do not provide the input needed by the CM amplifier.
