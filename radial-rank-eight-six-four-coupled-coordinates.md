# Rank-eight shortest-six: four coupled coordinates are insufficient

*AI-assisted working manuscript; independently verified by multiple reviewers, not externally peer reviewed.*

Frozen 26 December 2026. Companion standalone exact checker verify-rank-eight-six-four-coupled-coordinates.js completed a no-cutoff replay to PASS. It asserts all census and search counts. This is a restricted finite-witness theorem and introduces a stronger joint partial tensor projection test for subsequent cases.

## Statement

For a finite marked unit-distance graph with h=8 radial cycle parity rank and d=6 shortest syndrome support, if G is not six-colorable then q≥5, where q is the active normalized coupling-coordinate count relative to any shortest six-column basis. Equivalently the radial signature matroid has at most one coloop. Combined with prior results, every such obstruction has 12≤N≤16 distinct nonzero signature columns, all three nonzero outside quotient classes occupied, each varying on at most three coordinates, and q=5 or6. This is not a result for arbitrary rank or the whole plane.

Use the independently established lower signature count bound, universal two-group exclusion, universal three-group variation≥4 exclusion, and q≤3 exclusion. The previous low-coupling theorem proves that q is exactly six minus the number of coloop signature columns, hence invariant under change of shortest basis. The present theorem considers q=4 throughout.

## 1. Complete profile census and shortest-basis reductions

Use the exact normalized menus for the three quotient classes from the upper signature bound proof: the signature set consists of the six inside basis singletons and the menus f+X,g+Y,f+g+z+W on varying masks a,b,c, with q=|a∪b∪c∪supp(z)|. Each varying size is at most three. Enumerating the six four-bit coordinate membership patterns in nondecreasing order, all symmetric diameter-two menus, descending group variation sizes, total N≥12, and the triple weight bound wt(x+y+w+z)≤3 gives 1,612 raw q4 profiles. The already proved normal-lift translation stabilizers, quotient-group permutations and coordinate permutations give witnessed linear identifications; there are 338 fixed-basis canonical profiles.

Exactly two previous geometric zero pair-core screens are used: (A,B,j,q)=(3,3,2,4) and (3,3,3,4), having recursion arrays [276,5172,1958,120,2862,234,0] and [92,1724,628,40,954,122,0]. The checker independently replays these, using all four active-coordinate membership categories, and records their complete-frame counts zero. Any full profile with one of these pairs fails by geometry alone. Note that the second screen has an extra active coordinate not in the union of the two paired supports, and this is flagged rather than incorrectly made unmarked.

For each remaining profile enumerate every alternative shortest basis, as in the q3 and upper-count proofs: an outside subset with quotient XOR zero determines the inside subset needed to sum to s, every six-column expression is independent (otherwise delete a nonempty zero subexpression), and complete it to rank eight by actual signature columns. Group by the new quotient images, apply the previous two-group or large-variation exclusion if possible, otherwise normalize all menus and shifts and apply the zero pair-core tests. Any candidate new profile has the same q=4 by the coloop characterization, and its canonical key is checked against the complete 338-profile list. For profiles without such exclusion, collect the set of canonical keys of all alternative shortest bases. A common key witnesses a full linear isomorphism identifying the entire signature set and its syndrome, so one representative per resulting orbit suffices. The choice of representative favors fewer category-order assignments and deterministic discovery order; completeness does not rely on that choice.

Exact census:

    Fixed-basis q4 profiles         338
    Direct zero pair               133
    Alternate zero pair             33
    Alternate two-group             47
    Alternate large variation       33
    Remaining fixed-basis profiles  92
    Remaining full linear orbits    56

The 56 orbits have counts by N=12,13,14,15,16 respectively 14,18,13,8,3. No q4 profile with N17/18 remains after the exact structural screens. This census does not use past incomplete/capped runs.

## 2. Geometric selectors and partial row moments

Rebuild the same exact six-type shape and flag families as the prior radial proofs (318 unlabeled shapes of size six, eight basic bad; full R_q and C_q rounds asserted). The sufficient geometric screens are the direct/one-radius-cut tests based on rootless three-colorable radius graphs, unrooted leaf extension, the two-circle theorem, and the two-rooted-leaf/loopless-middle three-circle path theorem. Unaffected classes are independent coloop coordinates and therefore legitimately unmarked. Their cross representative choices contain a simple odd replacement cycle unless a self type is fixed. All previous flag-sieve validity and center-zero treatment apply.

At each profile choose every R_q seed and every partition of flags by the distinct (a,b,c,z) membership categories. Any order within the same category preserves the full configuration and syndrome. Append distinct outside representatives with all old, fresh, loop and cross possibilities, naming fresh radii consecutively. Every actual frame is represented. Test every indicated subset of coupled signatures with XOR the coupled syndrome, appending the fixed unaffected types to obtain a true full selector. Length q must satisfy C_j after moving flagged loops to fixed; larger lengths must fail the conservative basic sufficient geometry.

For 42 of the 56 orbits, check all selectors of length≥q and apply each partial tensor row exactly when the final supported signature has been assigned, as proved in the preceding q3 companion. The row α annihilates every unassigned column, so its necessary moment expression involves only assigned classes; candidate additional types must pass every already completed selector involving their class upon substitution, and collapse of fresh labels is applied only to the moment vector. Exact binary span rejection is sound. These 42 traversals have zero complete frames.

## 3. Joint partial tensor projection, not merely separate rows

The 14 other orbits are eliminated with a stronger version of the same moment argument. Suppose the first l coupled signature representatives have been assigned. Let V_l be the span of all still-unassigned coupled signature vectors in F₂^(q+2). Take any basis α₁,…,α_t of its annihilator V_l^⊥. Define the linear projection

    P_l(c) = (α₁(c),…,α_t(c)).

When t=0 there is no test. Every unassigned signature is killed exactly. Project the tensor identity
    
    Σ_e c_e⊗m(e) = s⊗u

by P_l on the signature factor and by keeping the current radial labels distinct and collapsing all future labels to one coordinate on the boundary factor, with u retaining odd parity. The resulting identity involves exclusively the assigned classes having P_l(c_i)≠0. Subtract the mandatory representatives' projected tensors. Its residual must lie in the binary span of projected tensors P_l(c_i)⊗m(e) for possible additional types in those classes.

Exactly as for a single row, each candidate extra type e is required to be distinct from every currently assigned and unaffected fixed type, and satisfy all *currently completed* selector tests using its class when substituted. Any real additional type is covered by old labels and at most two genuine fresh labels. Ignoring every future selector and relaxing mutually compatible ownership and multiplicities gives a superset of actual possible additional moments. Collapse fresh labels only after these geometric replacement tests. An actual full graph therefore forces the stated residual span membership, at every partial assignment. The checker first applies each basis row separately and, if t>1, also tests this full joint projected tensor with exact BigInt elimination. Unlike the earlier single-row version, it applies the basis of all currently active rows at every partial depth, so later geometric constraints can strengthen previously passed row tests. No zero-moment assumption on unassigned classes is made: their signatures vanish under P_l by construction.

For these 14 orbits it suffices to test selector lengths q,q+1,q+2, omitting larger selectors only to improve efficiency. Selector discovery orders prioritize completion of subsets, and in nine orbits also completion of dual row supports. Both choices merely order a complete traversal. At each depth, additionally deduplicate by exact radius-label isomorphism in which each assigned coupled signature representative carries its individual signature color and the fixed unaffected representatives share a distinct common color. Minimize the full colored triangle adjacency word within vertex invariant groups, split into connected components and sort their full canonical words. The resulting isomorphism fixes the assigned class labels and the current unaffected set, so all tested geometry and tensor conditions are invariant. Any future true extension of one frame relabels into a true extension of its retained isomorphic frame. This deduplication is sound even when later representative discovery order changes because the full subsequent search is exhaustive under that retained labeling. The proof does not count noncanonical frames as distinct geometric objects.

All 14 traversals (nine using row-support-priority discovery order and five using original geometric-selector-priority order) have zero complete frames. There is no time cutoff, no retention cap that can discard a necessary frame before the asserted terminal zero, and no numerical geometry. The row and tensor span tests are only necessary as stated.

## 4. Exact replay and consequence

The frozen standalone checker repeats the profile and alternative-basis census, the pair-core and flag screens, and all 56 full traversals with their independently specified discovery orders and geometric/partial-moment modes. It asserts every recursion-level, row-pruning, and deduplication count. Totals:
    
    56 full linear orbits
    972,339 visited recursion states
    136,530 partial row/joint tensor rejects
    33,175 partial radius-isomorphism duplicates
    0 complete frames

The checker ran to PASS without cutoff. A hypothetical actual obstruction would produce a frame surviving every necessary geometric and tensor test in its signature-profile orbit, contradicting the zero terminal counts. This rules out q=4. Along with the previous q≤3 exclusion, the remaining h8,d6 case has q∈{5,6}, at most one coloop, N12..16, all three groups occupied and each variation≤3. Neither these two residual cases nor the whole-plane Hadwiger–Nelson problem is claimed solved.
