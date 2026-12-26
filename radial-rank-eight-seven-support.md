# Rank-eight, shortest-seven radial systems: at most eleven nonzero signatures

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed. Companion: [verify-rank-eight-seven-support.js](verify-rank-eight-seven-support.js) (standalone exact JS, all assertions replayed). No full-plane six-coloring or finite seven-chromatic witness is asserted.

## 1. Main theorem

Let G be a finite graph on distinct planar sites with every marked edge of length one; missing unit edges are permitted. Choose any center and form the binary cycle–radial-type parity matrix M, with column c_e per distinct unordered pair of radii e (including self types). Write h=rank M, N=number of distinct nonzero column signatures, s=Σ_e c_e, and d=minimum number of distinct types summing to s. Suppose h=8,d=7. Then if G is not six-colorable,

    10 ≤ N ≤ 11.

Moreover relative to ANY shortest expression of s by seven columns e₁,…,e₇, let U be their span. The signatures outside U occupy a translate f+U; stripping f leaves a diameter-at-most-two binary set T. Let q be the number of its varying coordinates in the e_i basis (constant-coordinate translation does not affect q). The only remaining cases are:
- q=2 and T has three or four elements;
- q=3 and T is a translate of {0,e₁,e₂,e₃} on its three varying coordinates (renaming them).

In particular ALL q≥4, the q=3 tipless star, and the q=3 parity tetrahedron are excluded. This is a new restriction on this radial rank/support branch. It does not exclude h=8 with d=6, nor the two stated residual families.

Dependencies: previously proved radial bit factorization and cut/leaf peeling in the papers [radial-cycle-syndromes](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-cycle-syndromes.md), [rank-seven two-coordinate](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-seven-two-coordinate.md), [rank-seven](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-seven-six-coloring.md); [two concentric circles](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/two-concentric-circles-three-coloring.md); [loopless-middle three-ring path](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/mixed-three-ring-path.md), and the prior N≤9 exclusion [one-circuit](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-eight-nine-signature-exclusion.md). The new contribution is the exact higher-dimensional marked frame/closure exclusion at shortest support 7, not the earlier diameter-two classification or a new three-ring geometric theorem.

## 2. Linear classification and parity conditions

A shortest expression is independent: a dependency among its terms could be deleted to shorten it. Thus its seven columns, renamed e_i, span a hyperplane U. Every nonzero signature in U is one of them, since a signature of weight k≥2 would replace those k selected columns by one. Two distinct outside signatures f+v,f+w have Hamming distance ≤2, since otherwise replacing the coordinates of v+w by that pair shortens the expression. Choose the outside origin f to make constant coordinates zero. Every unaffected coordinate i supplies a class e_i with total number of types odd and total radial cross-degree even at each radius, by the coordinate row of M. Such a class either has a self type, which we fix, or is a loop-free odd-cardinality Eulerian type graph containing a simple odd cycle; fix a simple odd cycle of this class and choose any edge of that fixed cycle. All replacements by edges of this fixed cycle must survive the necessary selector tests. Every such choice is independent of the coupled coordinates.

For q≥3 translate one element of T to zero. Every remaining support has size one or two. Any doubleton must contain all occurring singleton indices. If there are at least three singletons, there are no doubletons and the set is in the radius-one binary ball. If there are exactly two singletons, the only possible doubleton is their pair, which cannot give q≥3; no other coordinates could vary. With one singleton, translation by that index turns all doubletons into singletons. With zero singletons, the doubletons are pairwise intersecting, hence a star or the three edges of a triangle. The star translates into the radius-one ball; the triangle gives precisely the parity tetrahedron {0,12,13,23}, q=3. The ball always has every one of the q varying singleton directions and may have its center or not. Thus the coupled signature menu is either e_i,f+e_i for i=1,…,q, optionally f, or the q=3 tetrahedron e₁,e₂,e₃,f,f+e₁+e₂,f+e₁+e₃,f+e₂+e₃. Permuting the q coordinate indices acts as actual linear automorphisms preserving the whole menu and its coupled syndrome.

Each type xy has a moment m(xy)=(b_x+b_y,1) over F₂, where b_x is a unit radius coordinate and x=y gives a self type. Radial cycle parity rows have even cross incidence at every radius, since a site cycle enters and leaves each radius equally modulo two. Therefore the actual types satisfy

    Σ_e c_e ⊗ m(e) = s ⊗ u,     u=(0,…,0,1).

Project to the q+1 coupled coordinates, or to the q varying coordinates only when dropping f below. Unaffected classes and zero columns vanish under these projections.

## 3. Safe selector tests

A selection with signature XOR s provides a site parity bit whose difference is 1 on every nonselected edge and 0 on selected edges, obtained by integration along a spanning forest (cycles have even nonselected parity). Three colors of selected edges, paired with this bit, give six colors of G. If we XOR the selection with the marked cut of all sites on any one positive radius, the cycle syndrome stays s. The type graph of this new selection can be conservatively tested by toggling all hypothetical cross edges to that radius among the named radii. Real missing types can only remove edges from this supergraph. All additional unnamed positive radii after this cut are unrooted leaves, because no original selected type involved them. They safely extend one ring at a time. Radius 0 can be omitted throughout: its only possible type {0,1} is a cut and has zero signature, never selected; after a positive-radius cut one may restore its separation by the zero-site cut. Alternatively the parity bit of the center is irrelevant in the selected subgraph and can be adjusted to separate every incident edge, since their common positive-radius type is zero.

For either the direct selector or the conservative radius-cut toggle:
- a rootless component is three-colored by its simple radius graph, if that graph is three-colorable;
- in a rooted component iteratively delete unrooted vertices with cross-degree ≤1; each deleted ring can be restored in reverse order, since any site on a positive radius has at most two neighbors on a distinct concentric ring;
- any component left with at most two radii has three colors by the established two-concentric-circle theorem;
- any component left with exactly three radii, precisely two rooted, and no cross type between the two roots is the previously proved loopless-middle three-ring path and has three colors.

The checker calls a selector **bad** just when neither the direct nor any single named-radius cut yields a success by these sufficient rules. All actual selectors of a non-six-colorable G must be bad. Intermediate bad patterns need not be geometric or truly non-three-colorable.

## 4. The strengthened flagged stable sieve

We first enumerate all unlabeled seven-type sets via adding a loop or cross each step on existing labels or fresh labels and canonicalizing. Counts for sizes 0 through 7:

    1, 2, 5, 14, 38, 107, 318, 972.

The strengthened test of §3 leaves 101 seven-type bad sets (using the previously established loopless-middle path theorem in addition to the two-ring test).

In a flagged set q entries are distinguished as coupled/exceptions, and all unmarked entries are independent unaffected choices. A fixed unmarked self type is never varied. For each unmarked cross, remove it, fix everything else, and put every replacement cross giving a currently allowed flagged shape into a graph of allowed choices. If that graph is bipartite, the cross cannot come from a true unaffected odd-cycle class, so remove the entire shape. Iterate this filter to stability. It is sufficient to include every label still present and three new interchangeable labels. If an edge between fresh labels exists, three of them form a triangle; if not, all fresh labels are independent twins, so bipartiteness of the finite replacement graph implies bipartiteness even on the entire infinite radius universe (give all fresh twins the same color). Thus deletion is sound.

We compute two versions: R_q flags ANY q entries (used for initial frame seeds), while C_q flags exactly q crosses. The latter is a stronger screening device when a marked exception happens to be a self type: move that flagged self type to the unmarked/fixed side, leaving fewer flagged crosses. No unmarked odd-cycle condition is introduced by fixing a self type. All true selections remain in each appropriately applied stable list by the identical odd-cycle argument.

All-flag counts for q=3,...,7:
    3: 2391,789,429,383,317,296,294
    4: 2391,998,696,668,641,630,629
    5: 1494,823,722,715,712,710
    6: 544,406
    7: 101

Cross-flag counts for q=0,...,7:
    0: 101,24,11,7,0
    1: 366,87,33,25,7,1,0
    2: 699,190,73,66,63,61
    3: 734,248,132,128
    4: 465,215,171,170
    5: 166,113
    6: 29
    7: 0

Canonicalization is exact. Form the colored adjacency graph of radius labels, with absent, ordinary, and flagged edge values 0,1,2 including diagonal loops. Split into connected components. In each group vertices by their diagonal value and counts of the two edge colors (invariants). Enumerate every permutation within these groups, which are ordered lexicographically by their invariant, and minimize the full lower triangular adjacency word. Sort the component words. This is a complete canonical key; prefix pruning compares only prefixes to an attained full best word and cannot lose a smaller key. Memo caches affect performance only.

## 5. Signature frames and moment exclusion

Take every seed from R_q with q flags corresponding to the inside representatives and its seven-minus-q fixed unaffected types F. Marked entries are ordered arbitrarily once: by the coordinate permutation symmetry in §2, every genuine frame can be represented in that order. Choose one distinct radial type representing every coupled signature, preserving the seeds and completing the outside choices. Successive appended types may use an old label or a new one, a fresh loop, or two distinct fresh labels. The next available labels suffice by relabeling unseen radii in discovery order. The loop/cross possibilities are exhausted by expand(n) in the companion.

For each subset of coupled signatures of cardinality q or q+1 with XOR equal to the coupled syndrome, join its representatives to F. For length q, require its seven-type selector to belong to C_j with j equal to the number of its marked CROSS entries; newly selected marked loops are fixed unmarked entries. For length q+1, use the direct/single-cut screen of §3 on the eight-type selector. Test every newly determined subset immediately as each representative is appended. The latter screen need not be complete; it just removes actual six-color successes. No claim is made about other subset lengths.

For q=3 use the full signature configurations, coded with e_i=1,2,4 and f=8:
- tipless star: 1,2,4,9,10,12;
- tetrahedron: 1,2,4,8,11,13,14.
Each has coupled syndrome 7.
For q≥4 use the 2q paired representatives e_i,f+e_i, deliberately ignoring the optional signature f. All tested selectors are genuine regardless of whether f is present. Project the boundary/syndrome moment identity to the q inside coordinates; the optional f contributes zero, so it is legitimate to omit its types. The syndrome is (1<<q)-1.

At a full frame, list all possible additional types of each selected representative's class: they differ from every fixed and mandatory representative, and, upon replacing their own representative, pass every selector test. To be conservative, generate all old/old, old/fresh, fresh loop, and two-new-distinct endpoints, even if physically impossible. Collapse all new radius labels to one coordinate only when taking moments. This includes every actual additional type's projected moment, by relabeling up to two endpoints individually before the collapse. The XOR of the mandatory representative tensors subtracted from the projected syndrome tensor must lie in the F₂ linear span of the admitted additional tensors. The code computes this condition exactly with BigInt leading-bit elimination. It relaxes collisions and simultaneous realizability of optional types; failure proves impossibility.

The complete counts (initial seeds; counts after successive append steps; final frames passing the moment condition) are:

    q3 tipless: 294,5363,6130,3385; 14 moment-feasible
    q3 tetra:   294,5363,6130,3385,1040; 0
    q4:         629,12656,18829,12441,2484; 0
    q5:         710,15273,29455,24271,4161,349; 0
    q6:         406,9157,21394,20257,4461,127,0; 0
    q7:         101,2330,6464,6394,1841,52,0,0; 0

These counts include harmless repeated frames across different seeds. No approximate distances, solver UNKNOWN statuses, or external data are used.

## 6. The last 14 tipless q=3 frames

For the q3 tipless star we can further require a replacement frame itself to be among the moment-feasible list, not just pass the weaker selector tests. If G were an actual obstruction, every arbitrary choice of representatives from its true signature classes satisfies the same moment equation and necessarily survived the first stage. Hence this restriction holds simultaneously for all true replacement choices. To match frames up to isomorphism, mark each representative by its unique signature rather than treating the flags as interchangeable; unaffected fixed types remain unlabelled as a set. Iterate over all linear automorphisms of the four-dimensional coupled signature space preserving the signature set, the first q inside classes as a set, and the syndrome. There are six such automorphisms (coordinate permutations). Canonicalize each weighted adjacency word exactly as in §4, now with distinct positive symbols for the individual signature types, then minimize over the permitted signature automorphisms. This handles any reordered initial inside representative after a replacement, by the coordinate-permutation symmetry.

Reduce the optional candidates to those whose substituted frame has such a canonical key in the moment-feasible family, and rerun the same tensor span condition. Every actual optional type survives this restriction, so the test remains a necessary condition. After collapsing the 14 frames to eight distinct canonical keys, the new moment test removes all eight. This completes the q3 tipless exclusion. It is this exact span elimination, not geometric inference from an intermediate abstract frame, that is certified.

## 7. Consequence and remaining branch

If q≤2 then at most four outside signatures occur because T is contained in a binary two-face after translation. If q=3 and a non-six-colorable residual remains, only the tipped three-singleton ball can occur, again exactly four outside signatures. All q≥4 have been excluded above. Thus N≤7+4=11. The previously established N≤9 theorem for h=8,d=7 supplies N≥10. The q=0,1 cases are automatically in its excluded range. The surviving q2 panels have either three or four outside signatures, and q3 has exactly four with the ball center present. No assertion is made that any of these residual patterns is realizable, actually non-six-colorable, or that no other method excludes them. The new method uses the previously audited geometric coloring theorems solely as sufficient tests on genuine selections.

The companion script independently generates every table above and checks the expected counts, using only exact binary operations and finite permutations. It was run successfully in full by the author and independently by both reviewers. One reviewer additionally reimplemented the last q=3 orbit test using direct colored adjacency isomorphism and augmented GF(2) equation elimination rather than the original canonical key and BigInt span. This is a structural finite-witness restriction, not a solution to the unrestricted Hadwiger–Nelson question.
