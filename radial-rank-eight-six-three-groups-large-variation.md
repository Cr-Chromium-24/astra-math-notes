# Rank-eight shortest-six: no outside quotient class can have large variation

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed. Exact companion checker verify-rank-eight-six-three-groups-large-variation.js replayed to PASS by the author and both independent reviewers. One reviewer additionally enumerated all 23 individual admissible cross-quotient offsets rather than orbit representatives; another checked all 192 raw labeled seeds and all 11 offsets containing outside-I coordinates, with direct subset enumeration. All required exclusions still hold. This is a new universal reduction, with no enumeration by increasing signature count.

## Statement

For a finite marked planar unit-distance graph let h be the radial cycle parity rank at a center, s the syndrome and d its shortest support, as in the previous rank-eight radial proofs. Suppose h=8,d=6 and all three nonzero quotient classes outside the span U of a shortest six-column expression are occupied. If a quotient class's offsets in the shortest basis vary on at least four positions, the graph is six-colorable.

Consequently any hypothetical non-six-colorable graph with h=8,d=6 has at most four signatures in each of its three outside classes, so N≤18. Together with the companion two-group theorem and the prior exclusion of N≤11, the residual shortest-six range is precisely restricted to all three classes occupied, each varying on at most three coordinates, and 12≤N≤18. The actual existence of any residual geometric obstruction is not claimed. The result holds for every choice of shortest expression.

## 1. Shortestness and choice of lifts

The shortest expression consists of independent columns e₁,…,e₆. They are all the nonzero signatures in U. The three occupied outside quotient classes have representatives f+t, g+x, f+g+y, with offsets t,x,y∈U. Choose the lift f so a class of variation A≥4 contains every singleton offset in its varying support I, |I|=A, and at most an optional zero. This uses exactly the binary diameter-two classification from the companion two-quotient-group proof (any same-group difference of weight≥3 shortens the syndrome). Choose g to be an actual signature of its own group, hence one of its offsets x is zero.

Let q be the number of coordinates used by the offsets of all three groups in these chosen lifts, i.e. the size of the union of I and the supports of all x and y. Then A≤q≤6. Coordinates outside this union have single independent classes e_i, and each such class's radial moment is zero boundary, parity one. They can be unmarked in the flagged screen, since each supplies a fixed self type whenever available, or otherwise a fixed simple odd replacement cycle of cross types. All possibilities for q are enumerated, so no minimization of q over lift choices is required.

Reorder inside coordinates to take I as the first A and the other q−A active coordinates next. The coupled columns below have their remaining 6−q bits zero. The one-group singleton-offset core consists of

    e_i (1≤i≤q),  f+e_i (1≤i≤A).

Other columns are ignored in this core, and none need be selected. Their possible contributions to the moment identity are irrelevant here because we use no moment test at all.

## 2. One-group core geometric screens

Use exactly the prior direct/one-radius-cut screen and the flag sieves R_q,C_q, reproduced in the companion checker. Recall that a selector with signature XOR s yields a vertex bit differing on every unselected edge; a three-coloring of selected edges gives six product colors. The sufficient three-color screens are rootless radius-graph three-colorability, peeling unrooted leaves, at most two rooted residue circles, and a three-circle path with two nonadjacent roots. The last two use the independently verified two-circle and loopless-middle path theorems from the earlier public radial proofs. Toggling a radial cut adds only unrooted pendant circles beyond the named ones. All previously stated treatment of the center, exact finite shape canonization and odd-cycle-safe flag replacement applies. These are sufficient geometric tests only; failure is a necessary condition for an obstruction.

The six-type shapes have counts 1,2,5,14,38,107,318 through sizes zero to six, with eight geometrically bad at size six. The checker verifies the previous all-flag and cross-only fixed point counts, including C₆=0 and the final R₆=8.

For each R_q seed, assign its flagged representatives to the first A and last q−A coupled coordinates in every possible partition. Arbitrarily order inside each category, since these permutations preserve the one-group core and its syndrome. This reduction is for the one-core enumeration only; the lost permutations will be restored in Section 3 before introducing the other groups. Append each paired column f+e_i representative with all possible old/old, old/fresh, fresh loop, and distinct fresh/fresh labels, naming new radii consecutively.

Check every subset of this core of lengths q,q+1,q+2 whose XOR equals the coupled inside syndrome. Together with the unaffected unmarked classes, every such subset is a legitimate full selector. Exact length q must belong to C_j after flagged loops are moved to fixed and j is the remaining number of flagged crosses. Larger selectors must fail the sufficient geometric screen. A shorter selector would contradict shortestness, and testing only these three lengths can only relax the necessary conditions. Test a subset when its final assigned representative becomes known.

The exact full panel counts are:

    A q  tested subsets  recursion levels
    4 4         8        23,431,144,4,0
    4 5         8        110,2110,930,74,0
    5 5        16        22,422,180,9,0,0
    4 6         8        120,2340,1154,132,4
    5 6        16        48,936,440,39,2,0
    6 6        32        8,156,80,5,0,0,0

There are zero complete frames except A=4,q=6, with four complete geometric frames. Thus only this last case needs the additional two quotient groups. No tensor relaxation or assumption that the omitted groups' moments vanish was used.

## 3. Cross-quotient pairs close the residual

Now q=6, I={1,2,3,4}, so there are no unaffected types. Restore every permutation of each initial membership category I and {5,6}. On the four surviving frames act by all 4!·2! permutations, also permuting the paired outside representatives in the same way. Remove exact radius-label isomorphisms while marking each core column by its individual signature color. This produces exactly 144 fully labeled canonical seeds. The canonical word records the full colored triangular adjacency matrix (and component multiset), and hence equates only true radius relabelings. Every possible core assignment for a further fixed signature configuration is represented.

Take any one signature g+x and any one signature f+g+y from the other two occupied groups. Replacing the lift g by g+x changes precisely these selected pair coordinates to g and f+g+v, where v=x+y. It fixes the core and syndrome; it does not need to preserve the unused classes, since no other signature is selected in this test. Shortestness of the full six-term syndrome implies

    wt(v+e_i) ≤ 3    for every i∈I,

by using the three columns f+e_i, g+x, f+g+y to replace the corresponding inside terms. Hence either wt(v)≤2, or v is the all-ones vector on I. Indeed, if wt(v)≥3 then every i∈I must be in its support and wt(v)−1≤3; so necessarily wt(v)=4 and v=I.

Up to the permutations already restored, the only seven representatives of v are 0, e₁, e₅, e₁+e₂, e₁+e₅, e₅+e₆, I. Enumerate pair representative types for these two new signatures, allowing all old and genuinely fresh labels as usual. For every subset of the augmented core of length 6,7,8 whose XOR is s and which contains both added types, apply the same C_j or basic shape screens as in Section 2. Choosing only these subsets is necessary for any actual obstruction, regardless of all the unused signatures.

The frozen replay checks the exact orbit list and returns:

    v                qualifying core seeds   surviving pair frames
    0                         144                     6432
    e₁                        144                     1296
    e₅                          0                        0
    e₁+e₂                      32                      224
    e₁+e₅                       0                        0
    e₅+e₆                       0                        0
    I                           0                        0

In particular, every v with a coordinate outside I is impossible in an obstruction. This conclusion applies to *every actual pair* g+x, f+g+y, even though all other signatures are ignored. Recall that our original g lift was an actual signature, so there is x=0. Taking that x first shows that all y vanish on coordinates 5 and 6. Taking any of these y then shows that all x also vanish there. The f group offsets vanish there by construction. This contradicts q=6. Therefore there is no class with A≥4 in an obstruction.

## 4. Residual count and scope

Every outside group's offsets have Hamming diameter at most two, so the earlier classification for A≤3 gives at most four signatures, including possible singleton groups. There are exactly six inside nonzero columns and at most twelve outside columns; hence N≤18. The two-group theorem and the N≤11 theorem give the lower and occupancy restrictions stated above. None of these results claims to have eliminated the remaining three-group configurations, or the d=7 branch, or solved Hadwiger–Nelson.
