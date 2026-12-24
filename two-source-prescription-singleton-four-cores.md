# Small-core source-color prescriptions and a four-high-core theorem for singleton low components

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

**Results.** Let H be any finite six-chromatic marked unit-distance graph embedded at distinct planar sites. Write Q_1,...,Q_t for its distinct induced six-vertex-critical cores. For a marked-independent set P of one or two high sites, let q be the number of cores disjoint from P. Under the explicit small-q conditions below, one can prescribe the same color to all of P and simultaneously forbid that color on an arbitrary additional small set Z, not merely exclude individual forced-equality markers. In particular every independent pair P with q≤4 is monochrom-possible and has no external forced-equality markers. A single source site with q≤6 also has no external forced-equality markers. For a pair P and q≤3 there are at most q possible geometrically compatible failed-type-B pivot sites w.

**New seven-critical consequence.** In a hypothetical finite seven-vertex-critical planar unit-distance graph with exactly two nonempty components of degree-six vertices, if either low component is a singleton, the high graph must contain at least FOUR distinct induced six-vertex-critical cores. The earlier threshold in this branch was three. This excludes the entire exactly-three-high-core singleton branch, including a singleton opposite a leafless cactus. For exactly four high cores, additional incidence and core-avoidance conditions below hold. This is not an exclusion for arbitrary high-core number or arbitrary low components, nor a solution to the planar six-colorability problem.

All arguments permit omitted geometric unit edges: a marked unit graph means that all its edges have unit length, but a physical unit pair need not be an edge. Geometric nonunit pairs are marked independent. The established dependencies are:
- The critical-core transversal equivalence and source closure definition in [palette-sunflower-compression-forced-closure.md](palette-sunflower-compression-forced-closure.md), and small sufficient independent-transversal sizes M_q=1,3,6,11,18,27 for q=1,...,6 from [general-t-palette-nucleus.md](general-t-palette-nucleus.md).
- The ring-deficit off-site lower bounds in [ring-deficits-three-four-core-packing.md](ring-deficits-three-four-core-packing.md): a six-critical core with a prescribed unit-circle center outside it has at least 28 points off that circle; if two distinct prescribed centers are outside it, it has at least 15 points outside both circles. Those proofs use Gallai's degree-five structure and the previously checked lower bound of 182 edges for a six-critical unit-distance graph (de Grey–Parts, [arXiv:2303.14714](https://arxiv.org/abs/2303.14714), p.3).
- For a finite seven-critical unit graph with exactly two low components, the high graph is six-chromatic; this was established before the earlier three-high-core singleton theorem ([three-high-cores-singleton.md](three-high-cores-singleton.md) and dependencies). The degree-six graph is a Gallai forest, all its blocks being bridges, triangles, or odd cycles, by the standard low-degree critical graph theorem and the geometric impossibility of K4. The bad degree-list whole-block palette characterization used in [three-high-cores-terminal-odd-one-leaf.md](three-high-cores-terminal-odd-one-leaf.md) is also used below: an uncolorable connected Gallai tree with degree-sized lists has lists that are disjoint unions of fixed block palettes of size one on bridges and two on odd cycles. In particular noncut vertices of the same odd block have identical two-element lists. This is the usual bad degree-list characterization of Erdős–Rubin–Taylor/Borodin, not a new assumption about the high graph.

## 1. Source-color prescription by deleting an independent transversal

Let P be marked independent, of size one or two. Let Z be any set of high sites disjoint from P (it may meet its neighborhood). Put q=|{j:Q_j∩P=empty}|. If q=0, P already meets every core; then H−P is at most five-colorable and assigning P a sixth hue directly ensures that hue misses Z, with no cardinality restriction.

For q>0, consider each of the q remaining cores Q. Its centers P are outside Q. The audited off-circle bound implies the following marked-neighborhood bound:
    
    |V(Q) − N_H(P)| ≥ E_|P|,     E_1=28, E_2=15.

Indeed all geometrically off-circle points avoid the marked open-neighborhood union, regardless of omitted unit edges. Thus the candidate sets A_Q=V(Q)−(N_H(P)∪Z) each have size at least E_|P|−|Z|. If

    E_|P|−|Z| ≥ M_q,

the sufficient independent-transversal theorem gives an independent set J meeting these q candidate sets. One may trim J to their union, so it avoids P, N_H(P) and Z. Therefore I=P∪J is an independent transversal of ALL six-critical cores and avoids Z. The graph H−I is at most five-colorable: otherwise it contains an induced six-critical vertex set, contrary to I meeting every such set. Color H−I with five hues and I with a sixth. This is a proper six-coloring, P is monochromatic and its hue is entirely absent from Z. Since χ(H)=6, a coloring so obtained really uses six hues.

The explicit sufficient sizes for nonempty q are:

    q                              1     2     3     4     5     6
    M_q                            1     3     6    11    18    27
    max |Z|, one source           27    25    22    17    10     1
    max |Z|, two sources          14    12     9     4      —     —

Here a dash only means this sufficient bound does not apply. In particular any one alleged external forced-equality marker x can be forbidden as Z={x} for a single source with q≤6 or a source pair with q≤4. The closure as defined in the compression manuscript is then exactly P. These conclusions do not require the alleged marker to be a geometric nonneighbor of P (it is automatically forbidden if marked adjacent). They improve the q≤1 and conditional q=2 Kempe-fan restriction in [forced-closure-kempe-fan.md](forced-closure-kempe-fan.md): in these small-q regimes no marker exists at all. Further, no palette support of form N_H(P)∪Z can occur within the table's bounds if Z∩P is empty, since the coloring just constructed omits P's hue from that support.

## 2. At most q failed pivots for a fixed source pair with q≤3

Take a geometrically independent pair P={a,b}. Let W consist of distinct high sites w outside P, geometrically nonunit from both sources, such that

    F_w=N_H(P)∪M(w),    M(w)=N_H(w)∪{w},

is a palette support (all six hues must occur there in every proper six-coloring). This is precisely the failed type-B support for the three-site physical set P∪{w} with distinguished pivot w. It includes every ordinary type-A three-pin certificate with the same two sources, because its palette support is a subset of this enlarged one. It also includes every independent extension w that cannot be monochromatic together with P: if N_H(P∪{w}) omitted a hue, all three could be recolored to that hue.

For q=0, P by itself is an independent transversal outside every F_w, so W is empty. For 1≤q≤3, if every core Q avoiding P had |V(Q)−F_w|≥M_q then the independent-transversal theorem, followed by adjoining P, would produce an independent transversal outside F_w. This is impossible by the palette equivalence (the hue on a transversal can be absent from its disjoint support). Here P is outside F_w and has no marked adjacency to H−F_w, as required to adjoin it. Thus assign to each w a core Q avoiding P with |V(Q)−F_w|≤M_q−1.

For a fixed assigned Q put A=V(Q)−N_H(P) and e=|A|≥15. For each w assigned to it,
    
    |A∩M(w)| ≥ e−(M_q−1).

If two different pivots w,z were assigned to the same Q, their closed marked neighborhoods would share at least e−2(M_q−1)≥15−10=5 physical sites. But two distinct sites have at most two common open marked unit neighbors, and at most themselves as two extra common members of their closed neighborhoods. Hence |M(w)∩M(z)|≤4, a contradiction. There is at most one distinct pivot per assigned core, proving |W|≤q. This is a bound on failed sites for a FIXED source pair, not a global count of all palette triples. As a direct application any geometrically compatible w except at most q choices extends P to a monochromatic independent triple.

## 3. Application to a hypothetical seven-critical graph with a singleton low component

Let G be a finite seven-vertex-critical marked unit-distance graph with exactly two nonempty components of degree-six vertices, D and C. Suppose D={d} is a singleton. Its six distinct marked high neighbors form B, a six-site subset of the unit circle about d. Write H for the induced high graph. By the previously established two-low-component theorem H is six-chromatic. We prove H has at least four distinct induced six-critical cores.

Given any proper six-coloring of H, each low vertex v in C or D has its available color list obtained by omitting the hues on its marked high neighbors. Its list size is at least its degree within its low component, since the total marked degree in G is six. A low vertex with a repeated high-neighbor hue has strictly larger list size than its low degree. If one list has this strict surplus in a connected low component, the whole component is colorable by greedy ordering of a spanning tree toward that vertex: every earlier vertex has an uncolored parent, hence at most degree−1 colored neighbors, and the final vertex has its surplus. Thus it suffices to produce a high coloring giving a repeat in each component (or otherwise show both list assignments colorable). Low components have no edges between them and their list colorings combine with H.

Suppose initially t≤3. If C is another singleton, or contains a leaf v in its low graph, that vertex has respectively six or five high neighbors. Since the low center v is distinct from d, at most two of these high neighbors are in B, by geometric circle intersection. At least three remain outside B. Any three distinct sites on the unit circle about v contain a geometric nonunit pair: the marked or geometric angular unit graph is a subgraph of disjoint hexagons, with no triangles. Choose such a pair P outside B. With q≤t≤3, use §1 with Z=B: six forbidden sites fit the sufficient allowance of at least nine. This gives a high coloring with P sharing the sixth hue and every site of B avoiding that hue. Then v has a high repeat and d has six high neighbors using at most five hues, hence also a repeat. Both components extend, contrary to χ(G)=7.

It remains to handle leafless nonsingleton C. Such a finite Gallai cactus has a sole or terminal odd-cycle block W. Indeed a sole bridge would have leaves, and if there are multiple blocks then any leaf block of the block-cut tree is terminal; a terminal bridge would give a low leaf. A terminal odd block has exactly one cut vertex of C, a sole odd block none. Let U be ALL of its noncut vertices. Each u∈U has low degree two (only its two incident odd-block edges) and consequently exactly four marked high neighbors T_u.

We first establish the following uniformity statement for the broader hypothesis t≤4:

    T_u∩B = T_v∩B, for all u,v∈U.                         (*)

If not, there are u,v∈U and b∈B with b∈T_u−T_v. The sets B and T_v lie on distinct low-centered unit circles, so |B∩T_v|≤2. At least four B sites avoid T_v, including b. The geometric unit graph within B has maximum degree two, so among the at least three other surviving sites we can choose b' nonunit from b. Take P={b,b'}⊂B−T_v, which is geometrically independent. The forbidden set Z=T_v is disjoint from P and has size four. Since q≤t≤4, §1 supplies a proper high six-coloring with P sharing the sixth hue and T_v avoiding it. The singleton d now has repeated high-neighbor hue. At u the sixth hue is unavailable, since b is one of its marked high neighbors; at v that hue is available, since all its high neighbors are in T_v. If C were not list-colorable under this assignment, its lists, all of size at least their low degrees, would necessarily be degree-sized and satisfy the bad-list whole-block palette characterization. In particular the two noncut vertices u,v in the very same odd block W can only have identical two-element lists, a contradiction to differing availability of the sixth hue. Thus C extends, and so does D by its high repeat, contradicting seven-criticality. This proves (*) whenever t≤4.

The common intersection in (*) has size at most one. If U contains at least three distinct vertices, two different high sites in its common intersection would share those three distinct low unit neighbors, exceeding geometric codegree two. If U contains exactly two vertices, W is a terminal triangle (a sole odd cycle has at least three noncut vertices, and longer terminal cycles have at least four). Its two noncut vertices are adjacent and their third triangle vertex is already one geometric common unit neighbor, consuming one of their at most two possible apices. Thus at most one high site can be a marked common neighbor. This handles all cases without requiring geometric inducedness.

Each u∈U therefore has at least three high neighbors outside B among its four T_u sites. Choose a geometric nonunit pair P there. Now under t≤3 apply §1 again with Z=B, exactly as in the leaf case: its six forbidden sites fit the allowance of nine for q≤3. Both components get a repeat, hence extend. This final contradiction proves that t≥4 for every two-low-component seven-critical graph with a singleton low component.

## 4. Exact-four-core consequences and limits

If t=4, uniformity (*) still holds in any terminal or sole odd block of a leafless opposing cactus, and its common B-intersection still has size at most one. In a singleton or leafful opposite C, the preceding choice of at least three high pins outside B is also available at any singleton/leaf center. In all of these situations, every geometrically independent pair P of high pins at such a center outside B must avoid EVERY induced high six-critical core. For if P met even one, q≤3, so §1 with Z=B and the same two-repeat argument would extend G. This is a concrete restriction on where four-core geometry can touch low terminal pin rings. It does not yet exclude the exact-four-core branch, since with q=4 our current sufficient allowance for a pair is four forbidden sites, less than the six-site B.

The entire singleton exclusion for t≤3 and the source-prescription theorem above are analytic reductions. They do not imply that H contains four vertex-disjoint six-critical cores; only distinct induced six-critical vertex sets are counted. The full planar unit-distance six-colorability question remains open.
