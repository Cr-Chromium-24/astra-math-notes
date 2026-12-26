# Rank-eight shortest-seven: tipped three-coordinate star excluded by joint unaffected replacement closure

*AI-assisted working manuscript; independently checked by multiple reviewers, not externally peer reviewed.*

Frozen 26 December 2026. Companion exact standalone checker verify-rank-eight-seven-tipped-star.js. Original full tipped-star selector enumeration completed; all moment-compatible frames were eliminated by a new joint full-frame closure checking odd cycles in the independent unaffected classes. No partial search, heuristic geometry, or cutoff is evidence.

## Scope and dependencies

Let G be a finite marked unit-distance graph on distinct planar sites, allowing unmarked unit pairs. At a fixed center form the binary cycle/radial-type parity matrix, radial rank h, shortest syndrome support d. Suppose h=8,d=7. The previously double-reviewed theorem [radial-rank-eight-seven-support.md](radial-rank-eight-seven-support.md) restricts any non-six-colorable obstruction to q=2 with outside triple/square or q=3 with tipped three-coordinate ball. Here q measures varying support of the single outside hyperplane coset. We exclude the latter q=3 case.

Consequently any h8,d7 obstruction is now confined to q=2 (three or four outside signatures). The other branch is investigated separately; we do not claim full rank-eight or plane six-colorability.

Use the prior shortest-basis normalization, cycle parity and radial selection factorization, sufficient radial three-color geometry (including single positive-radius cut, two rings, rootless radius graph, unrooted leaf extension, loopless-middle rooted-leaf path), exact stable R_q,C_q flag sieves, and moment identity. They are regenerated in the companion rather than assumed from a manually curated table.

## 1. Full tipped-star representative enumeration

Normalize coupled basis e₁,e₂,e₃ and quotient lift f. Coupled signature configurations encoded by

    c = [1,2,4,9,10,12,8],    syndrome S=7,

that is e_i, f+e_i and f. Four unaffected inside basis columns remain. Each such class has odd total number of types and zero radial incidence over F₂. Thus if it contains an actual self type choose such a self as a fixed representative. Otherwise its loop-free radial graph on actual positive radius labels is Eulerian with odd edge cardinality, hence contains a simple odd cycle. Choose one such cycle and allow every one of its edges independently as representative. No property of a particular choice is assumed. Distinct signature classes cannot share a type. The coupled representatives are completely arbitrary actual types of their respective classes, including self or cross, with no cross-preference restriction.

Every choice of actual representatives in these seven coupled and four unaffected classes must pass the prior necessary selector tests and moment equation if G were non-six-colorable. In particular each subset of coupled signatures XOR S, augmented by the four genuine unaffected representatives, is a true selector. There are exactly eight such coupled subsets, all length 3 or 4:

    [1,2,4], [4,9,10], [2,9,12], [1,10,12],
    [2,4,9,8], [1,4,10,8], [1,2,12,8], [9,10,12,8].

The companion regenerates all radial type families sizes 0..7 with cardinalities [1,2,5,14,38,107,318,972], 101 basic seven-type failures and exact R_q,C_q sieves as in the prior theorem. Choose every R3 seed, four unmarked unaffected representatives U and three flagged inside reps; inside flags may be ordered once up to coordinate symmetry. Append every possible distinct outside type, allowing old/old, old/fresh, fresh loop, fresh/fresh distinct, naming fresh radii successively. Test all completed selectors immediately. Length3 selected flags moving self types to fixed and use C_j; length4 augmented eight-type selector must fail prior direct/single-cut sufficient geometry. All actual selectors must pass these necessary filters; no survivor presumed physically realizable.

At a full geometrically admissible frame, for each coupled i enumerate all possible additional types e different from every chosen representative, retaining those for which replacing its own representative passes all selectors. Geometry precedes collapse of unknown radius labels. Under projection onto four coupled signature coordinates, all unaffected columns vanish and full exact moment identity is

    Σ_e c_e⊗m(e) = S⊗u,    m(xy)=(b_x+b_y,1), u=(0,...,0,1),

over F₂. Subtract chosen coupled representatives. Actual additional moments occur among the enumerated optional candidates after linear collapse of genuinely unnamed radius labels to a single fresh coordinate. Thus residual must belong to their exact binary tensor span. This is a relaxed necessary condition, not sufficiency. Actual type ownership and joint consistency relaxed. Exact BigInt XOR elimination is used.

Fully replayed counts:

    seeds / append depth counts : [294,5363,6130,3385,18955]
    complete geometrically screened frames: 18,955
    moment-compatible frames: 1,991.

Every seed and append candidate visited exhaustively, no stop or sample. Earlier prior tipped branch remained difficult after coupled closure alone; the new step treats the unaffected choices jointly at the full-frame level.

## 2. Canonical family and joint replacement closure (new)

Identify equal full frame keys by exact radius-label isomorphism keeping all unaffected entries one common label and each coupled representative individually distinguished by signature. Minimize also over all linear automorphisms of the four-dimensional coupled signature space which preserve the full menu, syndrome S and inside basis set. Exactly six such automorphisms, the coordinate permutations. Earlier verified full triangular adjacency canonicalization with invariant groups and sorted components is used, not a heuristic hash. Choice of actual labels and coordinate permutations preserves the selector family and tensor identity. Including common label on the unaffected entries is legitimate; their independent classes are arbitrary and all conditions here are invariant under their permutation. Each key represents a class of full frames under genuine typed-radius and signature isomorphism; no geometric radius magnitude is asserted changed.

Let M be the finite set of canonical moment-compatible full frame keys. From the initial 1,991 full frames, |M|=1,806. If a true obstruction existed, choose a fixed self representative for each unaffected class with an actual self and a fixed simple odd cycle in every remaining class. Consider the entire family of arbitrary coupled representative choices and independent choices of any edge of those respective cycles. All their canonical frame keys belong to M, by section 1, simultaneously.

Two necessary deletion operations on M:

(a) Coupled replacement moment closure (earlier method). In each frame's optional candidate type menu for class i, retain only a type whose replacement full frame key still lies in M. Any actual additional coupled type gives another member of the genuine family, since coupled representative choice is unrestricted. Thus all actual additional moments retained, and rerunning exact tensor span condition is necessary. Reject if it fails.

(b) **Joint unaffected replacement odd-cycle closure (new).** For every unaffected CROSS representative u∈U of the current full frame, remove u and hold all other unaffected and all coupled representatives fixed. On radius labels define the allowed replacement graph: an unordered cross pair e not already used by a fixed type is an edge iff the entire substituted frame (U minus u plus e, all coupled reps fixed) has a canonical key in M. Every edge of the actual simple odd cycle in this unaffected class gives such a genuine full frame, because all other representatives unchanged and all choices survive simultaneously. Hence the allowed graph must be nonbipartite in any true frame. A fixed unaffected self needs no replacement test.

This criterion can be checked exactly on the finite set of named radii still present after deleting u, together with three new distinct labels not among them. To justify sufficiency, define the same allowed graph on the entire radius-name universe. Membership of an allowed edge invariant under all permutations of fresh labels fixing the named labels: the full frame's colored abstract type graph is relabeled and canonical key unchanged. Thus if any fresh/fresh cross is allowed, the three fresh vertices of the finite test form a triangle, so finite graph nonbipartite. If fresh/fresh crosses absent, every fresh label is an independent twin with exactly the same neighbors among named labels. Any 2-coloring of finite allowed graph extends to entire universe by coloring every fresh label like one of those twins. In particular an actual odd cycle cannot be present if finite allowed graph is bipartite. Old labels no longer used after removing u are correctly regarded as fresh; this is only about equality patterns. Check all old/old, old/fresh, fresh/fresh crosses excluding already used types. Standard BFS parity checks bipartiteness. Reject the full frame if even one unaffected cross replacement graph is bipartite.

This new joint condition is strictly a stronger necessary test than the old per-selector flag sieve: the latter required each individual selector's replacement graph to contain an odd cycle, while the new test requires compatible replacement across the entire full frame, all completed selector filters and surviving tensor conditions simultaneously. No new geometric coloring claim is needed.

## 3. Simultaneous induction and exact count

At each round evaluate both tests against the previous whole set M, not against progressively modified sets. By simultaneous induction the entire family of genuine choices, if it existed, would survive: for (a) every actual coupled extra replacement lies in genuine family and hence previous M; for (b) every actual unaffected odd-cycle replacement lies likewise. Therefore all their keys must remain after deletions. If several abstract frames have the same key, hold one exact canonical representative; isomorphism and menu-preserving signature permutation transfer all relevant candidate shapes and full replacement memberships, no choice lost. The stored geometric optional menus are sound under this transfer (complete selector family invariant); iterated filter only removes options whose replacement key fails the previous round. No assumed conclusion based on not finding a numerical realization.

The entire computed iteration from the initial canonical 1,806 keys produced:

    378 fail coupled replacement tensor span;
    1,428 further frames fail an unaffected replacement bipartiteness test;
    zero survivors.

Thus counts [1806,0], rejection order as indicated (not a claim that the two sets are disjoint under both tests without that precedence). This is one exhaustive round of the combined exact test. The companion reuses previously checked radial geometry and flag sieve definitions and asserts all initial counts, eight selectors, full 294 seed range, six signature automorphisms, exact closure counts and both rejection counts. Actual completed original chart took 34.758 s and combined closure took 10.277 s on native Dot. The separately frozen assembled companion performs exactly these calls. No cutoff/truncation or UNKNOWN result. This also gives a reusable joint unaffected replacement condition for other coupled-support cases, when the chosen unaffected class is represented by an actual odd-cycle edge and all required coupled choices are retained.

Therefore no genuine h8,d7,q3 tipped-star obstruction. With prior large-variation/tipless/tetrahedron theorem every h8,d7 obstruction must have q=2 and three/four outside signatures, N=10 or11. The h8,d6 branch is separately closed; this result is not broader rank-eight or plane exclusion.
