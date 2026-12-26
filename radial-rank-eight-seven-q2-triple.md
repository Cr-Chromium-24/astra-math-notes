# Rank-eight shortest-seven: the two-coordinate outside triple is impossible

*AI-assisted working manuscript; independently checked by multiple reviewers, not externally peer reviewed.*

Frozen 26 December 2026. Exact standalone checker verify-rank-eight-seven-q2-triple.js completed PASS with all counts asserted. The new ingredient, derived in parallel AI-assisted research, is to use the odd replacement cycles of unaffected cross-type classes in the same full-frame closure as the coupled tensor-moment replacements.

## Statement

For a finite marked planar unit-distance graph with radial cycle parity rank h=8 and shortest support d=7, take a shortest seven-column basis and its hyperplane U. If the outside signature offset set is a three-point Hamming-diameter-two menu varying on two coordinates (a normalized triple {0,e₁,e₂}), then the graph is six-colorable. Hence this q2 triple branch with N=10 is excluded. The earlier large-variation theorem had restricted the remaining h8,d7 cases to q2 triple/full square and q3 tipped ball. Parallel Global independently excludes the q3 tipped ball by the new joint replacement closure. This manuscript by itself treats only the q2 triple; the q2 full square with N=11 remains conditional and is treated in the five-root residual companion.

## 1. Complete unrestricted representative and moment enumeration

Exactly as in the prior seven-support proof, the coupled signature list is [1,2,4,5,6], inside basis {1,2}, coupled XOR syndrome 3, coupled rank 3. There are five unaffected independent inside classes with moment zero radial boundary and odd parity, and three outside signatures f,f+e₁,f+e₂. A choice of one actual type in each unaffected class is free to be a fixed self type if one exists, or any cross type of that class if there are no self types. In the latter case its cross-type multigraph has even degrees and odd number of edges, hence contains a simple odd cycle. No cross-preference is imposed on coupled reps; every genuine class representative choice is allowed and obeys every necessary selector condition.

The previous exact 7-type geometric tests and flag sieves are regenerated: 972 unlabeled shapes with 101 geometrically bad. Direct/one-radius-cut tests use only the established rootless graph, leaf peeling, two-circle and loopless-middle path sufficient geometry. For each R₂ seed, the two inside flags can be ordered arbitrarily because swapping them preserves the normalized triple menu and syndrome. Append all coupled outside representatives with every old/old, old/fresh, fresh loop and distinct fresh/fresh possibility. Keep all subsets of coupled classes of length at least two whose XOR equals syndrome 3, augmented with the fixed unaffected classes. There are exactly four selector subsets. For exact coupled size two move flagged loops to fixed and apply C_j; longer subsets must fail basic sufficient geometry.

Compute the full coupled moment tensor identity in rank three:
    
    Σ_e c_e⊗(b_x+b_y,1) = s⊗(0,...,0,1).

Subtract compulsory chosen representatives and allow extra candidate types only if distinct from all assigned reps and satisfying all tested selectors that contain that class upon replacement. Collapse fresh labels only in moment tensors after distinct-label geometry checks. Relaxed independent binary span membership is necessary. Exact recursion states [61,970,9314,7208] produce 7,208 complete frames, 1,078 moment-compatible. Deduplicate by exact radius-label isomorphism treating each coupled class separately and all fixed unaffected types as an unordered set, also over the two signature automorphisms fixing the inside basis set and syndrome. This gives 834 canonical keys.

## 2. Joint necessary representative closure

Suppose a true obstruction exists. All its actual representative choices lie among those canonically compatible frames, by the previous necessary tests. Iteratively tighten the survivor map, maintaining the invariant that every genuine representative choice lies in the map up to the exact relabelings. Two simultaneous pruning rules:

**Coupled substitution moment rule.** Any actual additional type in a coupled class may replace its current representative, producing another actual frame. Hence retain as tensor generators only additional candidates whose replacement frame canonical key is in the current map. Subtract the mandatory reps and check exact span membership. Failure removes the frame. This is the previous replacement-orbit closure, and remains a relaxed necessary condition since candidates are not forced to have compatible ownership.

**Unaffected cross substitution odd-cycle rule.** If a chosen unaffected representative is cross, we use the convention that its class has no self types; it has an actual odd replacement cycle of cross types, by the independent row moment. Fix every other unaffected rep and every coupled rep. Replace this one cross by each possible cross with old labels and up to two fresh endpoints. Retain only replacements whose full canonical frame key belongs to the current survivor map (and avoid repeats with fixed reps). Every actual edge of the replacement cycle passes, because substituting it produces another genuine representative choice. Therefore the graph of all permitted replacement crosses cannot be bipartite. This necessary nonbipartiteness can be tested using all currently fixed radius labels and three fresh labels: if a fresh/fresh cross is admitted, three fresh labels form a triangle; if none is admitted, fresh labels are independent twins with equal old-neighbor sets, so bipartiteness of this 3-fresh test implies bipartiteness of the full allowed graph with arbitrarily many new labels. Exact radius-label canonical keys treat the unaffected reps as unordered, preserving all necessary tests. If any cross-represented unaffected class fails this test, remove the frame. Chosen unaffected self reps need no replacement-cycle test.

Both operations preserve the invariant by simultaneous induction on rounds. Replacing a cross rep by any edge of its true odd cycle remains within the same unrestricted convention; replacing a coupled rep is also unrestricted. In particular this proof does not incorrectly use a cross-preferred coupled-frames map to test loop substitutions. Canonical identity handles fresh radius relabeling exactly.

## 3. Exact closure and result

The standalone checker uses the independently developed jointClosure module (Global lane) and asserts all levels and closure outcomes. Starting from 834 canonical keys:

    round 1: 241 coupled-tensor rejects, 590 unaffected-bipartite rejects, 3 keys remain;
    round 2: 3 coupled-tensor rejects, 0 unaffected-bipartite rejects, 0 keys remain.

Thus [834,3,0] exact closure, no complete genuine frame possible. Full frozen standalone replay completed PASS. This eliminates q2 triple with h8,d7. The joint rule is general, but on the q2 full-square residual it reproduces [14,4] only because all four stable frames have chosen unaffected self reps, so there is no cross replacement cycle to exploit. No claim of square or full-plane solution is made.
