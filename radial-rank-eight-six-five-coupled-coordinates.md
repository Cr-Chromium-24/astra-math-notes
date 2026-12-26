# Rank-eight shortest-six: five coupled coordinates are insufficient

*AI-assisted working manuscript; independently verified by multiple reviewers, not externally peer reviewed.*

Frozen 26 December 2026. Exact standalone companion checker verify-rank-eight-six-five-coupled-coordinates.js ran to PASS, with every panel count asserted and no timeout.

## Statement

In a finite marked planar unit-distance graph, at any center with radial cycle parity rank h=8 and shortest syndrome support d=6, non-six-colorability implies q=6, where q counts active normalized coupling coordinates in a shortest six-column expression. Equivalently, the distinct nonzero radial signature matroid has no coloops. Together with other preceding results, the residual h8,d6 obstruction now requires q=6, 12≤N≤16, three occupied nonzero outside quotient classes, and each varying on at most three coordinates.

This uses the prior N≤11 exclusion, universal two-outside-group exclusion, variation≥4 exclusion, upper signature count bound N≤16, and q≤4 exclusion. The q-to-coloop identity and invariance under alternative shortest bases were proved in the q≤2 companion. No claim for the full plane, rank higher than eight, or shortest support seven is made.

## 1. Complete q5 profile classification

The full signature set takes the normalized three-group form consisting of six inside singleton columns and the menus f+X,g+Y,f+g+z+W of varying masks a,b,c. Each varying support size is at most three and each menu is one of the symmetric diameter-two normal forms in the upper signature-count companion. q=|a∪b∪c∪supp(z)|. Enumerate the six four-bit coordinate membership patterns in nondecreasing order, descending group variation sizes, all compatible menus, the full triple weight condition wt(x+y+w+z)≤3, q=5 and 12≤N≤16. This gives exactly 696 raw normalized configurations. Simultaneous coordinate permutations, all quotient group permutations, and the menu-translation stabilizer shifts of z give 207 witnessed fixed-basis profile orbits.

The one relevant pure geometric zero pair-core panel is A=B=3,j=2,q=5 (where q is one greater than the support union). It is regenerated and fully replayed, with recursion levels [1320,25320,12954,1170,26724,1022,0]. The extra active coordinate is flagged correctly. Thus any normalized profile having such a pair is excluded.

Enumerate every alternative shortest basis from the subset of outside signatures and unique inside subset completing the syndrome, as in the previous companions. Each six-column expression is independent or a nonempty dependent zero subset could be deleted to shorten it. Extend to a full basis using actual signature columns; if the new quotient uses only two nonzero classes, or some variation≥4, the corresponding prior universal theorem excludes it. Otherwise independently normalize all three groups and their relative shift, retaining their full signature set and syndrome. The new profile must have q=5 by coloop invariance and its complete canonical key in the 207-profile list. Check the pair-core exclusion in each alternate basis. If no such rejection applies, the set of all alternate shortest-basis profile keys identifies a full linear orbit: a key shared by two configurations witnesses an invertible linear isomorphism taking one full signature set and syndrome to the other. The checker chooses one representative per linear orbit, preferring fewer category permutations and resolving ties deterministically. This does not omit any potential obstruction.

Exact counts:

    Fixed-basis profiles            207
    Direct zero pair                 26
    Alternate zero pair              11
    Alternate two-group              35
    Alternate large variation        71
    Remaining fixed-basis profiles   64
    Remaining full linear orbits     44

The remaining 44 orbits by N=12,13,14,15,16 have multiplicities 7,16,13,6,2.

## 2. Full geometric and joint partial tensor search

The checker restates and reproduces the preceding exact radial geometric screens and flagged necessary families: 318 unlabeled size-six type shapes, eight basic bad shapes, same full R_q and C_q sieve round counts. Geometric sufficient screens use the direct or one-radius-cut tests, rootless radius-graph three-colorability, unrooted pendant extension, the two-ring three-color theorem and the loopless-middle path with two rooted leaves. Every actual unaffected independent class is either fixed self or has a simple odd replacement cycle, justifying the unmarked flag sieve. The unique center-zero cut has zero signature and is never selected.

For each R_q seed assign flags in every partition by four-bit membership category (a,b,c,z). Any ordering within a category preserves the normalized symmetric menus and the syndrome. Append outside representatives in a deterministic order and name fresh labels consecutively, allowing every old/old, old/fresh, fresh loop and distinct fresh/fresh type. Every actual assignment therefore appears up to radius relabeling. Test all subsets with signature XOR the coupled syndrome of lengths q,q+1,q+2, augmented by the genuine unaffected classes. For length q move selected flagged loops to fixed and check C_j; for larger lengths require failure of the basic sufficient geometric test. Testing only these lengths is a relaxation of the necessary conditions, not a restriction on actual selectors. Forty panel orders prioritize completing more geometric tests early, four also prioritize completion of dual-row supports.

Use the joint partial projection theorem proved in the preceding q4 companion. With l representatives assigned, form a basis of the annihilator of the span of all unassigned signature columns. Project the signature factor onto the coordinates of these dual rows, so the unassigned signature contributions vanish exactly. Keep all named radial coordinates distinct and collapse unnamed labels only in the moment factor. Subtract the assigned mandatory tensors from the projected identity

    Σ_e c_e⊗m(e)=s⊗u,  m(xy)=(b_x+b_y,1).

Every possible actual additional type in an assigned class with nonzero projection must pass all currently completed selectors that contain that class upon replacement; enumerate all such candidates with old plus at most two fresh labels, excluding assigned representatives. Relax ownership, mutual consistency and every uncompleted constraint. Exact binary span membership of the resulting residual is necessary. Test each basis row first, then their joint projected tensor if there is more than one active dual coordinate. Apply these tests at every partial assignment. Since all unassigned columns project to zero, no assumption about their actual class moments is used.

At each recursion depth, deduplicate assignments by exact radius-label isomorphism carrying fixed unaffected entries as one common color and each assigned coupled signature entry as a distinctly labeled color. Full triangular adjacency words minimized within invariant groups and sorted connected components yield genuine isomorphism only. Any actual completion transports from a repeated partial frame to its retained isomorphic frame. All geometric tests and projected tensor tests are radius-label invariant. This is a necessary overapproximation and safe exhaustive-search equivalence.

## 3. Replay and conclusion

All 44 linear orbits have zero complete frames. The no-cutoff standalone checker asserts the full structural census, all profile-specific recursion depth counts, row/joint moment reject counts, and duplicate counts. Aggregate:

    44 linear orbits
    642,379 visited recursion states
    162,451 row/joint partial-tensor rejections
    85,314 exact partial-frame duplicates
    zero complete frames.

The checker completed PASS. A true non-six-colorable obstruction would have a normalized signature configuration in one of these orbits and a representative assignment surviving every necessary screen; its absence proves q=5 impossible. Coupled with all earlier h8,d6 exclusions, only q=6 remains, hence at most zero coloop signature columns. This residual is being investigated separately; the present theorem alone is not a full rank-eight or whole-plane six-colorability result.
