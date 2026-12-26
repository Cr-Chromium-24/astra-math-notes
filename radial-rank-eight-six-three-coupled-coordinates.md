# Rank-eight shortest-six: three coupled coordinates are insufficient

*AI-assisted working manuscript, independently checked by two reviewers; not externally peer-reviewed.*

Frozen 26 December 2026. Companion exact standalone checker verify-rank-eight-six-three-coupled-coordinates.js completed PASS, including each exact traversal count. This theorem also introduces a stronger general necessary partial tensor-row screen, usable in higher-coupling cases.

## Statement and scope

For a finite marked planar unit-distance graph with radial cycle parity rank h=8 and shortest syndrome support d=6, non-six-colorability implies the active normalized coupling-coordinate count q is at least four. Equivalently, the binary matroid of its distinct nonzero radial signature columns has at most two coloops. This strengthens the companion low-coupling theorem (q≤2 excluded). Combining with the earlier universal quotient-group and upper-signature-count exclusions, the remaining h8,d6 obstruction requires three occupied outside quotient classes, each varying on at most three coordinates, 12≤N≤16, and q∈{4,5,6}. The full plane problem is still unresolved.

We use as prior the radial rank-eight shortest-six N≤11 theorem, the universal two occupied quotient group exclusion, universal variation at least four exclusion, and the low-coupling q≤2 theorem. The conversion of q to 6−q coloop columns is proved in that last manuscript and is invariant under changing the shortest basis. The current result directly treats q=3 with all 12≤N≤18, even the N17/18 branches already eliminated independently.

## 1. Finite profile and alternative shortest-basis classification

Use the normalized three-group signature menu formulas from the upper-signature-bound companion. For a shortest basis e₁,…,e₆, all other nonzero signatures are f+X,g+Y,f+g+z+W, with varying masks a,b,c, and relative shift z. Each menu on its varying positions has Hamming diameter≤2 and is one of the normalized symmetric offset lists of variation zero, one, two, or three. The active mask a∪b∪c∪supp(z) has size q=3. The triple shortening condition wt(x+y+w+z)≤3 is checked for all offset triples. Enumerate ordered membership patterns (a,b,c,z) over six coordinates, quotient-group variation sizes sorted nonincreasing, all menus, and N≥12. There are exactly 2,460 raw q3 forms. As in the previous companion, the menu translation stabilizers, all group permutations and simultaneous coordinate permutations yield witnessed linear equivalences, preserving the shortest basis set and syndrome. The canonical word of group-menu types and sorted coordinate membership patterns gives 453 fixed-basis profile orbits.

Only three zero pair-core geometrical panels from the previous proof are needed: (A,B,j,q)=(3,1,1,3),(3,2,2,3),(3,3,3,3), with level counts respectively [30,543,142,0,0], [30,543,142,0,0,0], [10,181,42,0,0,0,0]. These are replayed independently within the checker. A profile with a corresponding pair is immediately excluded.

Then enumerate every alternative shortest expression as in the upper-bound proof: each outside subset with quotient XOR zero uniquely completes with inside singleton columns to sum to s. A length less than six is disallowed; each length-six basis is independent (else deleting a dependent zero-sum subset shortens). Extend the basis with actual columns to rank eight, and compute new quotient groups by exact binary coordinate reduction. If only two are occupied, invoke the previous universal two-group theorem. Otherwise normalize the new menus and shifts and check the pair-core exclusion again. (A≥4 is also tested but cannot survive with q=3.) Since q is the non-coloop count among the six inside basis columns, it is invariant; each alternative canonical key must be in the enumerated q3 profiles. If no direct alternate exclusion applies, the set of alternative shortest-basis canonical keys itself identifies a witnessed orbit under linear changes of basis preserving the complete signature set and the syndrome. A common key entails an actual such witnessed isomorphism. It is enough to test one representative per resulting orbit; the checker chooses the one with the fewest category flag orders and breaks the tie lexicographically.

Exact census:
    
    Fixed-basis profiles             453
    Direct zero pair                 281
    Alternate zero pair               69
    Alternate two occupied groups     12
    Remaining fixed-basis profiles    91
    Remaining full linear orbits      52

No previously time-capped exploratory test is used in this census. The 52 orbits by signature count N=12,13,14,15,16,17,18 have counts 16,14,11,7,2,1,1.

## 2. Geometry and full selectors

Rebuild the independently verified earlier radial type geometric screens and flag sieves: unlabeled six-type shapes 1,2,5,14,38,107,318, eight basic failure shapes at size six. Direct or one-radius-cut three-colorability is decided only by the sufficient screens based on rootless radius-graph three-coloring, unrooted leaf extension, two circles, and the three-circle path with nonadjacent roots and loopless middle. The actual graph is finite and its distinct planar sites give unit neighbors on a different positive radius at most two per site, so the pendant extensions are valid. Center-zero cut is never selected. The R_q,C_q flag families are pruned by the sound odd-cycle replacement criterion for the unaffected independent classes; the exact checker replays every flag sieve round.

For each q3 configuration, choose every R_q seed and flag partition by its four-bit coordinate membership patterns. Within an identical category any order is sufficient, since the symmetric normalized menus and relative shift are unchanged by those coordinate permutations. Append each outside representative allowing every old/old, old/fresh, fresh loop, and distinct fresh/fresh choice. The actual frame is represented after consecutively naming new radii. Include every subset of full coupled signatures whose XOR is the coupled syndrome and whose length is at least q. There are no larger omitted selectors here; checking a subset after all its representatives are assigned gives a necessary geometric constraint. The true unaffected 6−q types augment every selector. For exact length q move flagged loops to fixed and check C_j (j remaining flagged crosses); greater lengths must fail the sufficient direct/one-cut screen.

## 3. New partial tensor-row test

The complete moment identity used previously is
    
    Σ_e c_e ⊗ m(e) = s⊗u,       m(xy)=(b_x+b_y,1),      u=(0,...,0,1).

Here e ranges over actual radial types, c_e is its signature vector, b_x is the unit vector of radial label x; it follows because each cycle has even incidence at every radius and its parity equals the row sum of the cycle parity matrix. Restrict to the coupled q+2 signature coordinates, so every unaffected signature vanishes.

Suppose we have only assigned representatives for the first l coupled signature classes in the chosen outside discovery order (all q inside representatives assigned first). Choose any nonzero dual row α of F₂^(q+2) that annihilates every as-yet-unassigned signature column. Its support I among classes is therefore completely assigned. The moment equation gives the exact row identity
    
    Σ_{class i∈I} Σ_{actual types e in class i} m(e) = α(s)u.

Project the radial-label vector space by keeping named radius labels distinct and collapsing all further labels to a single fresh coordinate. The row identity is preserved by this linear projection. Subtract the mandatory assigned representatives in I. The residual must lie in the span of the moments of possible additional types in those same classes.

To form an overapproximation of these possible additional types in class i, enumerate every candidate unequal to all currently assigned representatives (and all fixed unaffected representatives), including old/old, old/fresh, fresh loop and distinct fresh/fresh. It is sufficient to require every *already complete* tested selector containing i to pass its necessary shape condition after substituting that candidate for the assigned representative. All selectors involving a still unassigned class are ignored. All as-yet-unassigned representative types, if they happen to appear in this candidate menu, may also remain. A genuine additional type in class i must pass these relaxed tests: substituting it for the chosen true representative creates a legitimate actual selector for each completed signature subset. Since one candidate has only two endpoints, naming at most two new radii covers every possible true type, and collapse is done only after geometric tests. The residual is then tested by exact BigInt binary span elimination.

This is a necessary row condition, not a sufficient existence criterion. It does not posit that unassigned classes have zero actual moments; they are eliminated exactly by α(c)=0. It makes no assumption about consistency, ownership, or the number of admissible additional types. Allowing all their projected moments as span generators only enlarges the actual possible moment set. If the row residual fails this relaxed condition, no true frame can extend the partial assignment. We apply each such α when its final supported signature class first receives a representative. Rows whose support ended before the start of the search need not be checked, a harmless relaxation; later full-frame checks are unnecessary on the present q3 panels because none has any complete frame. The algorithm's row order or choice of earliest application only affects efficiency.

For illustration: the difficult profile with N=13, three-coordinate offsets a=24,b=32,c=32,z=0, X=[0,8,16],Y=W=[0,32] had more than 113,000 complete geometric frames visited in a truncated exploratory search without partial row pruning. In the new exhaustive search the recursion levels are [30,543,160,0,0,0,0,0] and all 160 frames at the second appended class are rejected by the exact partial row test. The exploratory count is not used anywhere in the proof.

## 4. Full exact replay

For the 52 remaining linear orbits, regenerate every selector and apply the geometry and partial tensor-row tests at every specified depth. The complete frozen traversal has 676,564 visited recursion states in total, of which 35,608 are explicitly rejected by the partial row test. Every terminal complete-frame count is zero. The largest remaining panel, N=12 with the three two-point groups each varying on a different position, has levels

    60,1086,5306,114752,7372,0,0,

and all 7,372 states at the displayed last nonzero depth fail a newly available row condition. All other 51 level arrays and row-prune arrays are asserted individually in the standalone checker. It has no time cap or numerical solver; a full frozen standalone run completed PASS.

Thus a putative obstruction would furnish a true frame surviving all necessary geometry and partial moment tests, but there is no such complete frame in any linear orbit. This excludes q=3. Combined with the q≤2 theorem, every rank-eight shortest-six obstruction requires q≥4, equivalently at most two coloop signatures. The partial-row test is valid for arbitrary active q, so it supplies a new scalable method for the residual, but the remaining q4,5,6 cases are not asserted solved here.
