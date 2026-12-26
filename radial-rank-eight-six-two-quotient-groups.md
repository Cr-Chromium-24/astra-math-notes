# Rank eight, shortest support six: two occupied outside quotient classes are impossible

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed. Companion exact standalone checker: verify-rank-eight-six-two-quotient-groups.js. The full frozen checker completed and asserted every panel and recursion count, and both independent reviewers replayed it. One independently replayed all singleton and ten smaller-N full panels as supplementary checks; the other independently enumerated all diameter-two offset classes and used an alternative GF(2) elimination order. Scope is finite marked unit-distance graphs, not arbitrary planar six-colorings.

## 1. Theorem

Let G be a finite marked unit-distance graph on distinct planar sites. Choose any radial center. Write M for its binary cycle parity matrix in unordered radial types, h for its rank, s=M1, d for the shortest support of an expression for s by distinct nonzero signature columns, and N for their distinct count. Suppose h=8 and d=6. Choose any shortest expression, and let U be the span of its six signatures. If at most two nonzero quotient classes of F₂⁸/U are occupied by signatures, G is six-colorable.

In particular, using the prior rank-eight shortest-six exclusions through N=11, a non-six-colorable witness with h=8,d=6 needs N≥12 and all three nonzero quotient classes occupied, for every chosen shortest expression. Nothing here claims that the three-group branch or the rank-eight shortest-seven residual is eliminated.

The prior radial proofs used below are rank-eight shortest-six ten-signature and eleven-signature exclusions and rank-eight shortest-seven large-variation exclusion. Their geometric inputs are the two concentric circles three-color theorem and two rooted leaves with loopless middle three-ring path theorem (see the corresponding public notes two-concentric-circles-three-coloring.md and mixed-three-ring-path.md in Cr-Chromium-24/astra-math-notes). The earlier rank-seven six-support proof is also used for the singleton case. All new enumeration is reproduced by the standalone checker; no numerical angle tests, approximate geometry or unknown solver output are used.

## 2. Quotient structure and the paired-core classification

The six shortest columns are independent; label them e₁,…,e₆. The only nonzero columns inside U are these singletons, since otherwise a column of weight≥2 could shorten the expression. Outside signature images span F₂⁸/U, of dimension two, so if at most two nonzero images occur exactly two occur, and they are linearly independent. Choose their lifts f,g. Every outside signature then is f+t or g+t, t∈U. Offsets of each group have diameter at most two in the six-dimensional Hamming cube: any pair at distance ≥3 would shorten the six-term expression.

If a group is singleton, choose its sole signature as the lift g and project away g. All selector choices in the remaining span(U,f) that sum to s in this projection also sum to s before projection because they do not involve g, and all boundary-moment identities for the remaining classes are preserved. The rank-seven shortest-six case analysis therefore applies verbatim to the remaining group. This is a projection of the parity-selector proof, not a claim that the original graph has rank seven. In the following both outside groups have at least two signatures.

Independently translate each group of offsets by changing its lift. Let A and B be the counts of varying coordinate positions in the two groups and I,J their respective coordinate sets. The diameter-two classification is:

- A=1: {0,e₁}.
- A=2: {e₁,e₂}, {0,e₁,e₂}, or {0,e₁,e₂,e₁+e₂}.
- A=3: {e₁,e₂,e₃}, {0,e₁,e₂,e₃}, or {e₁,e₂,e₃,e₁+e₂+e₃}.
- A≥4: all A singletons, optionally zero as well.

Here each list uses its own A varying coordinates. To prove coverage, translate an offset to zero. All supports have size at most two, doubletons must contain each singleton, and all doubletons pairwise intersect. With one singleton the translation by it makes all other supports singletons; with at least two singleton supports every doubleton is their pair, so the only nonball case is the full square. With none, the doubletons form a star or the three edges of a triangle. Translate the star by its common vertex, or the triangle by one of its three standard basis vectors, producing respectively a radius-one ball or the stated odd-parity tetrahedron. Small two-point configurations translate to the listed A=1 or 2 forms, and constant coordinates outside the varying set can always be cleared by the lift. The resulting menus are invariant under all permutations of their varying coordinates.

Exchange the groups if needed to take A≥B≥1, let j=|I∩J| and q=A+B−j≤6. Up to simultaneous coordinate permutation one may take I the first A coordinates, J the first j of I plus the next B−j new coordinates. The 43 triples (A,B,j) with 1≤B≤A≤6, 0≤j≤B, q≤6 cover all possibilities. Write a and b for the all-ones vectors on I and J. Every shape contains the following *paired core* of columns:
    
    e_i (1≤i≤q),    f+e_i (i∈I),    g+e_i (i∈J).

The unaffected 6−q inside coordinates have moment u=(zero boundary,parity one); no other column has a component there. For each such class fix a self-type representative whenever one is available. Otherwise its cross-type graph is an odd Eulerian graph; choose representatives only from a fixed simple odd cycle in that class for the replacement argument. These fixed classes always supplement the coupled selectors.

The only possible omitted columns in a paired core are its tips f and g (mandatory for variation one and full squares), and one additional f+a or g+b if that group's variation is two or three. The latter covers the full square and parity tetrahedron. No further omitted class is possible.

## 3. Selector and flagged geometric screens

We restate the necessary geometric screens, as in the prior ten- and eleven-signature proofs. A radial type selector with signature XOR s yields a vertex bit differing on every nonselected edge, so a three-coloring of its selected graph supplies six product colors. Changing by the radial cut at one named positive radius preserves the syndrome. The conservative shape test toggles all possible cross-type edges between that radius and the other named positive radii, and any unnamed positive radii become unrooted pendants to that parent circle. Pendants extend with three colors because each point has at most two unit neighbors on the parent circle. Center-zero edges are one cut, have zero signature, and need not be selected.

For a direct or one-cut selection, a rootless component passes if the simple radius graph is three-colorable. In a rooted component, peel unrooted leaves; a residue of at most two radii passes by the two-circle theorem, and a residue of exactly three radii with precisely two nonadjacent roots passes by the loopless-middle path theorem. A loop denotes an actual selected positive-radius self type. Failure of these sufficient screens is only a necessary condition for a hypothetical obstruction.

Exactly 318 unlabeled six-type shapes exist and 8 are bad after this conservative screen. The flagged sieves are:
    
    q     R_q rounds          C_q rounds
    0     8,0                 8,0
    1     37,0                25,0
    2     84,3,1              39,3,1
    3     110,14,10           33,8
    4     84,25,23            14,7
    5     37,22               3
    6     8                   0

R_q flags any q types of the selector; C_q flags q cross types only. Iteratively delete a frame if for some unmarked cross type the permitted replacements in the current family form a bipartite graph: actual replacements contain a simple odd cycle, so some choice would contradict the assumed obstruction. Three fresh labels suffice to test bipartiteness because if fresh/fresh crosses are allowed they form a triangle, and otherwise fresh labels are independent twins. The fixed point is a necessary family for every actual choice of representatives, by induction. The canonizer uses the full triangular two-colored adjacency word minimized within invariant vertex groups (diagonal and counts of edges of each color), splitting into connected components and sorting their canonical words. Isolated vertices not incident to a type need not be named.

Choose every R_q seed. By the exact support symmetries above, partition its flagged entries in every way into categories I\\J, J\\I, I∩J; in each category use any fixed order. This replaces q! separate orders safely: every permutation within a category preserves the paired core, the omitted signature menus and the syndrome, so it amounts to renaming all signature coordinates. Recursively append all paired outer representatives allowing all old/old and old/fresh possibilities, fresh loops and fresh/fresh crosses with distinct endpoints. Distinct classes must have distinct type representatives. Every actual assignment can be transported into this enumeration by naming new radii when first used.

Enumerate all paired-core subsets of sizes q,q+1,q+2 whose XOR is the coupled inside syndrome (all q ones, quotient bits zero), using both quotient bits, not their projection. Each extends with the 6−q unaffected fixed representatives to give a true selector. Test a selector as soon as all its representatives have been named: for length q, move any flagged self types into the unmarked set and test C_j for the number j of flagged crosses; for lengths q+1,q+2 require failure of the basic sufficient geometric screen. Shorter subsets would contradict shortestness; no test of larger subsets is needed at this stage. The outer discovery order favors completing more tests early, and does not omit any assignment.

## 4. Relaxed projected tensor moments for the paired core

Write c_e for the signature at an actual radial type e=xy, and m(e)=(b_x+b_y,1), where b_x is its radial label basis vector. Every row of the cycle parity matrix has even radial boundary and s is the sum of its columns, hence exactly

    Σ_e c_e ⊗ m(e) = s ⊗ u.

For a paired-core frame project to the q varying inside bits only, forgetting both quotient bits. All unaffected coordinates and omitted tips vanish. A possible omitted square or tetrahedron column projects to a or b, and may have an arbitrary total type moment with even boundary. Relax these extra moments completely, whether or not those columns exist. On n named radius coordinates with one additional fresh coordinate (collapse all fresh radii only for the tensor calculation), even boundaries are spanned by b₀+b_r for 1≤r≤n, together with independent parity vector u for the entire allowed moment. Add all their tensors with a if A is two or three, and with b if B is two or three. This is an overapproximation and cannot falsely reject an actual configuration.

Subtract the mandatory representatives' projected tensors. Additional types in each paired-core class must pass every tested selector in which that class is used, upon replacing its representative. Enumerate all these candidates with old labels and at most two genuine fresh labels before the collapse. The right-hand residual must be in the binary linear span of their projected tensors and the relaxed omitted moments. Exact BigInt elimination is used. Relaxing disjoint ownership and consistency among different extra choices can only admit spurious solutions.

The 43 panel replay produced 8,492 fully shaped frames, of which 3,602 satisfy the relaxed projected tensor condition. The eight shape-surviving supports are as follows, all other supports having no complete frame:

    A B j  q   shape frames  moment-feasible
    1 1 0  2          594            594
    2 1 0  3         3268           1096
    2 2 1  3         1336             88
    2 2 0  4         1880            976
    3 1 0  4          954            682
    3 2 1  4          328            156
    3 2 0  5          126              8
    3 3 1  5            6              2

In particular, every case where one of the two groups varies in four or more coordinates is already eliminated by geometric selector screens alone, before the moment test. The saved survivor cap (10,000 per panel) is explicitly asserted nonbinding: the retained array size equals the exact feasible count in each panel.

## 5. Full extension and coupled tensor elimination

Prior rank-eight shortest-six results eliminate N≤11, so we now need only full two-group menus having at least six outside columns. For each surviving paired-core support, complete the omitted columns with the possible variants in Section 2. When A=B, exchanging f,g and the categories I\\J,J\\I is an equivalence, so only one variant order is required. These rules give exactly 33 full panels. The A=B=1 support has no possible completion with ≥6 outside columns.

Start each full panel from its paired-core survivors in Section 4. Deduplicate these seeds by exact radius-label isomorphism, treating every coupled entry as its individual signature color and the fixed unaffected types as an undifferentiated set. A full colored adjacency word minimized under label permutations is a complete invariant for this identification. Every actual frame has a seed because all preceding conditions were necessary.

Retain every subset of full coupled signatures of length at least q whose XOR is the coupled syndrome. Every such subset, plus the fixed unaffected types, is a legitimate selector. Recursively append the remaining representatives (tips and possible square/tetrahedron extras) exactly as before, testing the new full selectors when complete. All size q selectors must pass the flagged necessary screen, while larger selectors must fail the basic geometric screen. Verify all core-only selectors again if any new larger core subset is being tested.

Now use the ENTIRE coupled tensor identity, in q+2 dimensions, including the two quotient bits. There are no unknown omitted outside columns. Subtract all mandatory coupled representative tensors, and enumerate every admissible additional type in each coupled class by the same replacement tests as before. Collapse fresh label coordinates for the tensor calculation only after testing. The residual must belong to the binary span of these additional tensors. The exact checker reports **7,620 complete frames and zero moment-feasible frames across all 33 full panels**.

   (A,B,j)      full panels  complete frames  feasible
    (2,1,0)           1              0            0
    (2,2,1)           4             22            0
    (2,2,0)           4           3647            0
    (3,1,0)           2           2986            0
    (3,2,1)           8            960            0
    (3,2,0)           8              4            0
    (3,3,1)           6              1            0

Among the 33 panels 23 have zero frames even before the full tensor check. Every exact core and full panel recursion count is asserted in the companion checker; the full standalone frozen run ended in PASS. No replacement-orbit closure or untested geometrical assumption is needed.

The theorem follows: in the purported obstruction the actual choice of six inside and all outside representatives would produce a frame retained by every necessary test, but there is no such frame. Therefore h=8,d=6, if non-six-colorable, must have all three outside quotient classes occupied and N≥12. The residual three-group case is not resolved by this statement; its omitted group generally has nonzero projected moments, which the two-group relaxation does not cover.
