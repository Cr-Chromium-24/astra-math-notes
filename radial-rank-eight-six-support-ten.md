# Rank eight, shortest support six: ten distinct signatures are insufficient

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed. Exact standalone companion: verify-rank-eight-six-support-ten.js. The complete exact finite replay was run after freezing by the author and both independent reviewers; all panel counts and moment closure checks passed. Both reviewers also confirmed the final closure using strict signature-preserving identity-only orbits (42→0 for each residual panel), without nontrivial signature automorphisms. No seven-critical witness or solution of whole-plane six-colorability is asserted.

## 1. Statement and inputs

For a finite simple graph on distinct sites in the Euclidean plane, every marked edge a genuine unit edge, fix any center. Let M be the binary cycle parity matrix by unordered radial edge types, self types admitted. Let h=rank M, N=number of distinct nonzero signatures (columns), s=M1, and d=min{|I|: XOR_{e∈I}c_e=s}. If h=8,d=6,N=10, then G is six-colorable. Combined with the previously verified h=8,d=6,N≤9 theorem, a hypothetical finite non-six-colorable graph with h=8,d=6 must have N≥11 at that center. This closes exactly the ten-signature case, not N≥11 or h=8 in general.

The preceding companion [rank-eight shortest-seven large variation](radial-rank-eight-seven-support.md) established the strengthened flagged selector and moment method (we repeat its relevant rules below). For actual geometry we use the independently checked [two-positive-concentric-circles theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/two-concentric-circles-three-coloring.md) and [loopless-middle two-rooted three-ring path theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/mixed-three-ring-path.md), plus radial parity/cut factorization. The older small-signature bound is [shortest-six one-circuit theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-shortest-six-single-circuit.md). All remaining proof operations are finite combinatorics and exact arithmetic, not numerical circle placement or SAT heuristics.

## 2. Complete signature reduction

Let e₁,…,e₆ be signatures of a shortest expression. They are independent (a dependent subset could be deleted), span U of dimension 6, and by shortestness every nonzero signature in U is one of these six: replacing two or more basis coordinates by their sum as a single column would shorten. Thus exactly four signatures lie outside U. Their projections in F₂⁸/U = F₂² are all nonzero and span the quotient, so their multiplicities among nonzero quotient classes, up to quotient relabeling, are

    (3,1,0), (2,2,0), or (2,1,1).

Fix lifts f,g of two independent quotient classes when needed. If two signatures lie in the same quotient class, their XOR lies in U with coordinate weight at most two; otherwise two outside signatures replace at least three selected inside terms. If three outside signatures lie in the three distinct nonzero quotient classes, their XOR lies in U with weight at most three, by the analogous three-for-four shortening.

**Case (3,1,0).** Take g to be the actual signature of the singleton outside class. Ignore that class after projecting away g; its types do not contribute to the projected moment equation and are never used in the selectors below. For the group of three outside signatures in quotient f, differences have weight≤2. After translating their U-offsets, with two varying coordinates they are {0,e₁,e₂}; with three varying coordinates they are {e₁,e₂,e₃}. To justify completeness, translate one of the three offsets to zero: the other two distinct nonzero supports have size at most two, symmetric difference at most two, so their union has size at most three. For size two these are any three vertices of a binary square, equivalent by translation; for size three they are either a singleton and a disjoint doubleton (impossible, distance three), a contained singleton and doubleton (union at most two), or two doubletons intersecting exactly once, translated by their shared coordinate to three singletons. Varying coordinates cannot number less than two for three distinct offsets. Constant coordinates removed by choosing f. Thus q=2 or 3, with coupled signature menu coded as [1,2,4,5,6] or [1,2,4,9,10,12], respectively. Every tested signature XOR in that menu plus unaffected inside signatures gives the true full syndrome with g-coordinate zero.

**Case (2,2,0).** Choose actual signatures f and g in the two quotient classes as lifts. The four outside signatures have form f,f+a,g,g+b, where 1≤wt(a),wt(b)≤2. Relabel the quotient groups to arrange A=wt(a)≥B=wt(b); let j=|supp(a)∩supp(b)|. Then q=|supp(a)∪supp(b)|=A+B−j≤4. Up to coordinate permutation, a is the first A positions and b the first j of these plus the next B−j fresh positions. The checker enumerates all A=1,2; 1≤B≤A; 0≤j≤B. There are seven panels.

**Case (2,1,1).** Choose actual signatures f from the repeated group and g from either singleton group. The four signatures are f,f+a,g,f+g+b. Then 1≤A=wt(a)≤2, B=wt(b)≤3, and wt(a+b)=A+B−2j≤3 by the two possible outside triples across all quotient classes. Hence q=A+B−j≤4: if A+B≤4 immediate; if A+B=5 the weight inequality forces j≥1. Again a may be put on the first A positions, b on the first j plus the next B−j new. Enumerate A=1,2, B=0,1,2,3, 0≤j≤min(A,B) with A+B−2j≤3. There are thirteen panels, including harmless repeated isomorphisms.

All other within-U coordinates are unaffected: their signature classes e_i have even incidence at every radial vertex and odd cardinality, so choose a self type permanently if available, otherwise select edges from the simple odd cross cycle guaranteed by the odd Eulerian cross graph. All simultaneous choices of those unaffected representatives preserve every coupled selector. This follows directly by taking those coordinate rows of M. For (3,1,0), the projected-out g class does not affect this argument.

## 3. Safe geometric selector and flag screens

Any set of types whose signatures sum to s gives a binary site color with same bit on selected edges and different bit on all others; integrate the nonselected-edge bits along a spanning forest. A proper three-coloring of the selected graph, combined with the bit, produces six colors of G. A radial cut has cycle syndrome zero. Thus one may instead toggle all actual cross types at a named positive radius. Test the conservative supergraph toggling all possible crosses among named radii. New unnamed radii are unrooted pendant rings, extendible because a site on a positive ring has at most two unit neighbors on a distinct concentric ring. Radius 0's only possible type {0,1} is itself a cut, zero signature; it can be kept nonselected by a center-site bit adjustment.

For a selected type graph (initial or after one such cut), a rootless component passes when its simple radius graph is three-colorable. In a rooted component, repeatedly peel unrooted leaves (cross degree at most one); each can later extend against its at most two already colored unit neighbors. A component left on at most two radii passes by the two-ring theorem. A component left on exactly three radii with exactly two rooted radii not adjacent to each other passes by the loopless-middle three-ring theorem. No assertion is made about other shapes. Failure of all these sufficient tests is called bad.

Enumerating all unlabeled type shapes up through size six gives

    1, 2, 5, 14, 38, 107, 318.

With the strengthened three-ring path test, exactly 8 of the 318 size-six shapes remain bad. For q flagged entries, an unmarked self type remains fixed, and each unmarked cross must be replaceable by every member of an actual odd-cycle class. Remove that cross; construct the replacement graph of all cross choices retaining current flagged-list membership. If it is bipartite, delete the flagged shape. Repeat simultaneously to stability. As in the earlier checked radial papers, three fresh radius labels suffice: if fresh/fresh edges allowed those three form a triangle; otherwise fresh vertices are independent twins. This is a conservative test necessary for every true obstruction, not a claim of geometry for a retained shape.

Use both all-flag lists R_q and cross-only flagged lists C_q. In later selector tests any flagged loop can become a fixed unmarked loop, reducing q in C_q but introducing no unmarked odd-cycle requirement. This is safe since the sieve never varies fixed loops.

Stable-round counts with q flags:
    q    R_q rounds       C_q rounds
    0    8,0              8,0
    1    37,0             25,0
    2    84,3,1           39,3,1
    3    110,14,10        33,8
    4    84,25,23         14,7

Every canonicalization is exact: form the colored adjacency graph of type labels (absent, ordinary, flagged, including loops), split into components, group its vertices by their loop color and counts of each edge color, enumerate all within-group permutations to minimize each complete lower triangular word, then sort the component words. The keys are complete invariants; pruning a word prefix lexicographically larger than the corresponding prefix of an attained minimum cannot omit a better word. All unmarked odd witnesses are allowed their entire replacement cycle at every iteration, so no genuinely obstructing frame is lost.

## 4. Exhaustive frame and tensor moments

For each normalized signature panel, seed the frame by each member of R_q; all 6−q unaffected selected types F are held fixed. In contrast to the fully symmetric ball/tetrahedron panel of shortest-seven, these configurations have distinguished supports a,b. **Enumerate all q! assignments of flagged inside entries to the ordered basis e₁,…,e_q** to avoid using unjustified permutation symmetry. For each remaining coupled signature append a distinct representative radial type, on any two existing or fresh labels, allowing fresh loops and two genuinely distinct new endpoints. Label unused radii consecutively when first seen. Every real choice of representatives and every required incidence to the fixed F can be represented by this enumeration.

For every subset of coupled signature classes whose XOR is the q-coordinate all-ones syndrome and whose length is at least q, augment its representatives with F. Test every completed subset immediately. When its length is q, the resulting six-type selector must lie in C_j for the number j of flagged crosses, holding its flagged loops fixed. At greater length, use the basic direct/one-cut screen. Every such tested selector is a genuine parity selector in the FULL original signature space: all untouched inside coordinates are supplied by F, and in (3,1,0) the ignored g class has coordinate zero on each selected signature. No claim is needed about shorter subsets; indeed their existence would itself contradict shortestness. Four tested subsets occur in each panel.

For every actual type xy define the radius/final-bit moment m(xy)=(b_x+b_y,1), with the first part zero for a self type. The true moment identity is

    Σ_e c_e ⊗ m(e) = s ⊗ u,      u=(0,...,0,1),

because all radial cycle rows have even incidence, and the final parity is the full syndrome. Project onto the coupled coordinates (q+2 for cases (2,2,0) and (2,1,1), q+1 for (3,1,0)); unaffected and the omitted singleton g class in (3,1,0) project to zero. For a completed frame subtract its mandatory representative moment tensors. Enumerate other possible types of each coupled class by replacing that representative and requiring every selector test still holds; all real additional types are thus allowed. Generate all old/old, old/fresh, fresh loop, and distinct fresh/fresh types not already used. For the moment only, collapse all fresh labels to one coordinate. Any actual additional candidate maps to one of these projected tensors since new labels are tested separately before collapse. The resulting residual right side must belong to the span of all allowed additional tensors. This necessary test relaxes the disjoint-class and global combinatorial feasibility of options. The companion computes the exact span by BigInt XOR elimination. Failure gives a proof, not a heuristic rejection.

The standalone replay verifies all recursion counts; for readability the following table summarizes the full-frame and moment-feasible counts. Here a,b denote bitmask integers in the q inside coordinates, as described in §2. The (3,1,0) panels are specified by q only.

    group   q   a   b     full frames    moment-feasible
    310     2   -   -            0              0
    310     3   -   -            0              0
    220     2   1   2         3920              0
    220     1   1   1            0              0
    220     3   3   4        13492              0
    220     2   3   1            0              0
    220     4   3  12         7520              0
    220     3   3   5         1336              0
    220     2   3   3            0              0
    211     1   1   0            0              0
    211     2   1   2         3996            168
    211     1   1   1            0              0
    211     3   1   6         7352              0
    211     2   1   3         3996            168
    211     3   1   7         7372              0
    211     2   3   0            0              0
    211     3   3   4         1240              0
    211     2   3   1            0              0
    211     3   3   5         6834              0
    211     2   3   3            0              0
    211     4   3  13         3560              0
    211     3   3   7         1240              0

These include repeated seed/order representatives; deduplicating is unnecessary before the first span test.

## 5. Closing the last two panels by necessary orbit closure

The only two survivors are equivalent by choosing the other representative of the repeated quotient group as f, changing b to b+a. We nevertheless explicitly verify both to avoid relying on a normalization shortcut. Their configurations are [1,2,4,5,8,14] and [1,2,4,5,8,15] in F₂⁴, with coupled syndrome 3 and two inside selected coordinates.

If G were an actual obstruction, every choice of representative from each of its coupled classes, still fixing unaffected F, would satisfy the first span test and be among the moment-feasible frames. Therefore a possible additional type is admissible only if substituting it for its class representative yields one of those surviving frames, modulo the canonical labeling. This reuses the same true-graph moment condition to sharpen its own necessary candidate list.

For orbit matching, the unaffected fixed types are unlabelled as a set, and each coupled entry has its own unique signature color. Enumerate linear automorphisms of F₂⁴ preserving the full configuration, syndrome, and the inside set {1,2}; there are two such induced permutations in each of the two panels (identity and interchange of the two singleton outside classes). Canonicalize the weighted adjacency word on radii exactly as in §3 and minimize over these permitted permutations. Since all orders of inside flags were included in §4, canonical comparison loses no true frame even if the actual labels differ. In each panel the 168 moment-feasible frames yield exactly 24 canonical keys. With the strengthened replacement option filter, rerun the necessary moment span test. All 24 keys fail immediately in each panel; no collision or forced-occupancy refinement is used or needed. The exact checker prints both closures 24→0.

Consequently no possible signature panel for h=8,d=6,N=10 survives. This establishes the stated six-color theorem for that finite-witness branch. The proof searches finite conservative type-chart supersets and relies on no assumption that intermediate charts possess Euclidean realizations. It is not a proof of unrestricted six-colorability or of a full rank-eight bound.
