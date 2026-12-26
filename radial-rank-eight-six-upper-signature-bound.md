# Rank-eight shortest-six: the upper signature bound is sixteen

*Working manuscript. Independently checked by two reviewers; not externally peer reviewed.*

Frozen working manuscript, 26 December 2026. Standalone exact companion checker verify-rank-eight-six-upper-signature-bound.js completed and asserted every count below, ending PASS. This is a finite-obstruction-family theorem, not a solution of the planar unit-distance chromatic-number problem.

## 1. Statement and dependencies

In a finite marked planar unit-distance graph with radial cycle parity rank h=8 and shortest syndrome support d=6 at any center, if G is not six-colorable then its number N of distinct nonzero radial signature columns satisfies

    12 ≤ N ≤ 16.

For every choice of shortest six-column expression, all three outside quotient classes are occupied and each varies on at most three coordinates.

The lower bound follows from the previous at-most-eleven signature theorem. The two-group exclusion and the all-three-group large-variation theorem in the two preceding frozen manuscripts show respectively that all three classes must be occupied and each varies on at most three coordinates, hence N≤18. Here we eliminate N=17 and N=18. The only geometric tools are those already used in the exact radial proofs (two concentric circles and the two rooted leaves with loopless middle path three-color theorems, plus the basic direct or one-cut geometry and odd-cycle flag sieve). No tensor-moment pruning is actually needed in this new exclusion. The companion checker repeats the relevant preceding pure geometric pair screens and all new enumeration, and does not depend on an exploratory timeout or on an unknown solver outcome.

## 2. General pair-core zero test

Fix a shortest six-column basis e₁,…,e₆, with span U. In the three-group normal form choose independent quotient lifts f,g, so the outside columns are the three menus f+X, g+Y, f+g+z+W. The binary diameter-two classification allows each group to be translated to a symmetric menu X on its varying coordinates a, and similarly Y on b and W on c. Each menu is one of the forms listed in Section 3. Their independent lift translations are incorporated in z, the relative translation of the third group. After normalization let q be the size of the union a∪b∪c∪supp(z). Every other inside coordinate is an isolated independent signature class, having even radial boundary and odd parity.

Choose any two occupied groups that both vary. Rename their lifts so that their singleton-offset cores are f+e_i on I and g+e_i on J, with A=|I|≥B=|J| and j=|I∩J|. A quotient group permutation is an invertible quotient basis change, and the normalizations may be transported accordingly; the total active q is preserved, since changing menu lifts within their varying coordinate sets can only alter z inside their union. Relabel coordinates to place I first and J overlapping it on the first j coordinates. The core to test includes all q inside coordinates, even those outside I∪J:

    e_i (1≤i≤q),   f+e_i (i∈I),   g+e_i (i∈J).

Its other columns are ignored, not treated as absent in the full graph. All omitted group moment contributions are irrelevant because we use only necessary geometric selector tests. The true unaffected 6−q coordinates are unmarked in the flag sieve; the q active coordinates are flagged, including those not in I∪J. The flag assignments are partitioned in every way into the four membership categories I∩J, I\\J, J\\I, and the remaining active coordinates, using any order inside a category because that symmetry preserves this core and syndrome. Recursively append all types for the paired columns, allowing old/old, old/fresh, fresh loop, and distinct fresh/fresh labels. Test each subset of size q,q+1,q+2 summing to the coupled syndrome with the two quotient bits intact, appended to the fixed unaffected classes. Exact size q uses C_j after turning flagged self types into fixed ones; larger selectors must fail the direct/one-cut geometry. A complete frame obeying all these necessary restrictions need not be realizable; zero frames implies exclusion.

The same complete shape-to-flag counts are regenerated (six-type families 1,2,5,14,38,107,318; 8 bad six-type shapes; all R_q and C_q rounds as in the preceding two-group theorem). The following eleven core panels are proved to have zero complete frames. Each row lists every recursion depth count beginning with ordered seed assignments, not merely the terminal zero.

    A B j q  levels
    1 1 1 1  0,0,0
    2 1 1 2  2,32,0,0
    2 2 2 2  1,16,0,0,0
    3 1 1 3  30,543,142,0,0
    3 2 2 3  30,543,142,0,0,0
    3 3 3 3  10,181,42,0,0,0,0
    3 3 2 4  276,5172,1958,120,2862,234,0
    3 3 0 6  160,3120,1788,240,5694,44,0
    3 3 3 4  92,1724,628,40,954,122,0
    3 3 2 5  1320,25320,12954,1170,26724,1022,0
    3 3 2 6  1440,28080,16635,2172,51636,1798,0

The last three are genuinely broader than the earlier two-group cases, because q>|I∪J|. All eleven need only the conservative geometric sieve. Any normalized full configuration possessing such a pair is excluded.

## 3. Exhaustive normalized high-count configurations

Every binary quotient group now varies on at most three coordinates. With varying support a, its normalized offset menu X is, using the singleton offsets on a:

- variation 0: {0};
- variation 1: {0,e₁};
- variation 2: {e₁,e₂}, {0,e₁,e₂}, or {0,e₁,e₂,e₁+e₂};
- variation 3: {e₁,e₂,e₃}, {0,e₁,e₂,e₃}, or {e₁,e₂,e₃,e₁+e₂+e₃}.

These are the complete shapes by the diameter-two classification. Each includes all varying-coordinate singletons, is invariant under all coordinate permutations on that support, and has at most four offsets. The complete signature set for a normalized triple is

    {e₁,…,e₆} ∪ (f+X) ∪ (g+Y) ∪ (f+g+z+W).

Shortestness entails wt(x+y+w+z)≤3 for every x∈X,y∈Y,w∈W. We enumerate exactly all configurations satisfying this necessary condition that have 17 or 18 total signatures. A relative translation z is any six-bit vector that satisfies it. Under a simultaneous coordinate permutation one may arrange the six coordinate membership patterns in increasing order, each a number in 0…15 represented by the four bits (a,b,c,z). Take all nondecreasing length-six sequences of such patterns. The varying support sizes A,B,C can be sorted A≥B≥C by quotient-group permutations. Choose all allowable menus of those variation sizes, check the triple weight inequality in full, retain N≥17. This gives 564 raw configurations with N=17 and 208 with N=18, total 772.

For each group menu T define its translation stabilizer Stab(T)={v:T+v=T}. These are computed exactly by all 64 shifts. If we change normalized lifts by v₁,v₂,v₃ in their respective stabilizers, the relative z changes by v₁+v₂+v₃ while the normalized menus are unchanged. Any permutation of the three nonzero quotient images is an invertible change of the two-dimensional quotient basis. Thus these stabilizer sums and all six group permutations preserve the whole configuration and syndrome up to an explicitly witnessed linear isomorphism, as do coordinate permutations.

For a canonical key use each group's (variation count, menu size, contains zero) type, which distinguishes the listed symmetric menus at each variation, and the sorted sequence of six coordinate membership patterns. Minimize this concatenated word over the six group orders and all sums of their menu stabilizers applied to z. Equal keys witness an isomorphism identifying inside basis sets and full syndrome; no assertion of completeness of further linear equivalence is necessary at this stage. This yields 86 fixed-basis profile orbits with N=17 and 41 with N=18, total 127.

## 4. Change the shortest basis itself

A key new simplification is that the obstruction assumptions apply to *every* shortest expression, not only the chosen first one. For each profile, enumerate all expressions for s of length at most six by iterating subsets of the outside signatures (there are at most twelve). The subset must have quotient XOR zero. Its inside XOR then determines uniquely the necessary inside subset, as each inside column is a standard singleton. If any resulting expression has fewer than six columns it contradicts shortestness. For each length-six expression, the six columns are independent because any linear dependency would give a nonempty zero subexpression whose deletion shortens the expression.

Use these six signatures as a new U basis. Extend it to rank eight by scanning actual signature columns and appending two independent ones, maintaining the exact list of all binary sums. This supplies a coordinate change fixing the new syndrome as the sum of the new six inside singletons. Group outside columns by the new quotient image. If at most two groups are occupied, the prior universal two-group theorem excludes the graph. If one varies on at least four positions, the prior large-variation theorem excludes it (in the three-group case). Otherwise normalize each new group independently to the exact menu in Section 3. Explicitly, its varying positions are the OR of all differences from one offset, and to find a translation to the normalized menu test all candidate shifts taking that offset to a normalized point. If the three such shifts are δ₁,δ₂,δ₃, then the new relative translation is δ₁+δ₂+δ₃. This gives another covered normalized configuration, preserving the full signature set and the syndrome; the checker also verifies that its canonical key is among the enumerated 127 high-count keys. If any of the pair-core zero panels applies to this new configuration, it excludes the original graph, because this is an actual change of shortest basis, not a projection or deletion of type classes.

The exact classification counts are:

    N     direct zero pair   alternate zero pair   alternate large variation    residual
    17           64                   6                        14                    2
    18           33                   2                         5                    1

There are no further shorter-support or two-group exclusions needed in this census (those checks are still performed). The three residual configurations, in one representative of their original six-coordinate normalization, have the following bit masks. Here f=64,g=128, e_i=2^(i−1), and the masks are the actual six low bits. They are:

    N=17,q=3: a=24,b=40,c=48,z=0,
              X=[0,8,16], Y=[0,8,32,40], W=[0,16,32,48].
    N=18,q=3: a=24,b=40,c=48,z=0,
              X=[0,8,16,24], Y=[0,8,32,40], W=[0,16,32,48].
    N=17,q=6: a=35,b=44,c=48,z=0,
              X=[0,1,2,32], Y=[0,4,8,32], W=[0,16,32].

All their alternative shortest-basis canonical keys were checked; each of these residuals has just one such fixed-basis profile orbit.

## 5. Exact complete geometry of the final three cases

Compress the q active positions to consecutive coordinates. For each R_q seed, assign flags in every partition according to the membership patterns (a,b,c,z); any internal order within a category preserves the full signature menus and syndrome. Append all outside representatives, selecting an order that prioritizes completion of more necessary q/q+1/q+2-length selectors. Every actual representative assignment is represented by consecutively naming new radii. Distinct classes have distinct types. Generate every tested selector by iterating outside subsets with zero quotient sum, calculating the unique inside subset to complete the coupled syndrome. Retain lengths q,q+1,q+2, append the true unaffected classes, and test their geometric flag conditions as before. This is an overapproximation of actual geometric feasibility; omitting larger selectors does not compromise rejection by the sufficient screens. No further tensor assumptions are used.

The entire recursion finishes with zero frames in each case:

    N=17,q=3: 60,1086,320,956,0,0,0,0,0,0,0,0.
    N=18,q=3: 60,1086,320,956,0,0,0,0,0,0,0,0,0.
    N=17,q=6: 1440,28080,19860,2172,15645,537909,11110,0,0,0,0,0.

The large q6 branch is a full traversal, not a cutoff. The standalone checker has no time cap, asserts every listed recursion count, checks all classification and canonicalization counts, and completed to PASS. Because actual frames for any hypothetical obstruction would survive every necessary screen, their absence contradicts non-six-colorability. This proves the N≤16 upper bound at rank eight, shortest support six. Together with the preceding companion results, the remaining rank-eight shortest-six obstructions are confined to 12≤N≤16, three occupied quotient classes and variation at most three per class. The independent rank-eight shortest-seven residual remains separate; the whole plane problem is still open.
