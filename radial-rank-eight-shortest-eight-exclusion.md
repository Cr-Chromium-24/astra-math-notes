# Complete exclusion of radial parity rank eight with minimum syndrome support eight

Author manuscript, 29 December 2026 Beijing. Two independent complete reviews passed; both checkers accompany this public copy. Exact companion verify-radial-rank-eight-shortest-eight.js, a fresh implementation of the finite pattern enumeration plus new pair consistency screen, re-read from persistent file and run to PASS.

**Theorem.** Let G be a finite simple marked planar unit-distance graph (each marked edge has Euclidean length one; unmarked unit pairs need not be edges). Fix any center O. Let M be a binary row basis of cycle-parity vectors in unordered radial edge types (self types allowed), h=rank M, and s the sum of all type columns. If h=8 and the minimum number d of distinct types expressing s is eight, then G admits six colors. This is a restricted finite graph theorem, not an assumption that arbitrary graphs admit such a center. Combined with the already published h≤7, support≤5, h8/d6 and, the separately double-reviewed final h8/d7 dispatch, one obtains that any finite non-six-colorable graph would have h≥9 at **every** center.

Public dependencies: radial selector/bit factorization and previous exact odd-cycle consistency method in
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-six-six-coloring.md
and the seven-type extension
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-seven-six-coloring.md ;
the exact two-ring actual coloring theorem
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/two-concentric-circles-three-coloring.md ;
the true three-ring loopless-middle path theorem
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/mixed-three-ring-path.md
(including its earlier odd/odd dependency); the latter safe screen also used explicitly in https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/radial-rank-eight-seven-support.md .
No geometry of angles from the previous h8,d7 square is used. In particular 111 is not a premise for this theorem.

## 1. Independent selector classes and fixed simple odd cycles

For a set of actual radial types whose column XOR is s, every site cycle has even parity of the nonselected edges. A parity bit on sites can be integrated along spanning forests, separating every nonselected edge and agreeing on selected edges. A proper three-coloring of the selected-edge graph, paired with the parity bit, is a proper six-coloring of G.

A minimum eight-term expression for s uses eight independent columns (any nonempty dependent subcollection could be omitted), hence a full basis of the rank-eight column space. In this basis s has all eight entries one. Any other nonzero column of Hamming weight≥2 could replace those coordinates' selected columns by one, shortening the expression. Therefore all occurring nonzero columns are singletons. For each of the eight classes of types having a given singleton column:
- total number of types is odd, from s's coordinate;
- their cross-type graph on radii has even degree at every radius, since its characteristic coordinate row comes from the parity rows of closed site cycles (a closed site walk enters/leaves every radius evenly, self types contribute no cross incidence).

If a particular class contains any actual self type, choose and fix one such type. For every other class the actual pure-cross graph is finite, simple, even-degree and has odd edge count; decompose into simple cycles, at least one odd. **Choose one fixed actual simple odd cycle C_i in that class**, and choose an arbitrary representative edge e_i from C_i. These fixed cycles for different classes are edge-disjoint (distinct column classes). All arbitrary independent choices of exactly one edge from each of the fixed cycles, with the chosen roots unchanged, are genuine selectors of eight distinct types. This Cartesian product of choices is a nonempty family ℒ. The important stronger fact is that each chosen cross representative is on the fixed actual odd cycle for its own class, rather than merely belonging to a class containing some odd cycle elsewhere. No claim that every actual type in a class has this property is needed.

The center radius 0 is not selected: its only possible incident type {0,1} has zero column because it is a site cut. In testing sufficient cuts one can always separate the center by its own parity adjustment. All geometry and hypothetical labels below are positive radii, distinct whenever their labels differ. All our hypothetical extra labels are a conservative relaxation; many may not be physical radii of any actual unit-edge type.

Assume for contradiction G is non-six-colorable. Then every selector in ℒ fails every sound sufficient three-color test. Each finite canonical-family elimination below preserves **every member of ℒ simultaneously**, not just one favorable choice.

## 2. Finite sufficient selector color screens and complete shape enumeration

Represent a selector as a simple undirected radius graph with marked loops (one per vertex possible) for actual self types; cross types distinct edges. In a rootless component, any proper three-coloring of the radius graph yields a three-coloring of actual sites by radius. In a rooted component remove unrooted vertices of cross degree≤1 until stable. Each can be restored in reverse order because a point on one positive circle has at most two unit neighbors on a distinct positive circle; three colors suffice for that step, and the removed ring has no internal retained edges. A remaining component on ≤2 radii has three colors by the cited actual two-circle theorem. Additionally, when a remaining component consists of exactly three distinct positive radii, two rooted leaves and a loopless middle with no retained edge between the roots, the cited complete loopless-middle path theorem gives three colors. Connectivity remains under unrooted leaf peeling unless the component vanishes. Do not use this rule for fully rooted paths or when the two roots are adjacent.

Also try any single active positive radius cut. Flip retained/nonretained marked edge types across that radius. This preserves the syndrome (cycle crosses the site cut evenly). On the named radii, conservatively toggle every hypothetical cross adjacency incident to that radius; actual new retained graph is a subgraph of this supergraph because some nonretained types may not exist. Loops unchanged. Other positive radii newly touched by this cut can only be unrooted leaves adjacent to that one active radius (there were no original retained types at them), hence extend afterward by the same ≤2-neighbor rule. Center 0 separated as above. This is a sufficient screen only; its failure is not a noncolorability theorem.

The companion independently generates every unlabeled set of t distinct radial types, t=0,…,8, from the empty pattern by adding either a loop at an existing unrooted label or a fresh label, or a cross between existing labels, one existing and one fresh label, or two distinct fresh labels. No isolated unmarked labels are introduced. Every pattern admits an ordering of its types built by these operations up to relabeling. Exact graph canonicalization splits connected components, initializes color refinement by root flag and cross degree, refines by its own current cell and multiset of neighbor cells until partition stable, then enumerates every permutation within invariant ordered cells and minimizes root-bit plus lower-triangular adjacency word. If two vertices in a cell have identical adjacency to every other vertex outside the pair and equal root flags, their transposition is an automorphism; only the first remaining member among such twins needs permuting, with unchanged minimum. The sorted component words are an exact canonical graph key (not a probabilistic hashing criterion). This exhausts all patterns, with counts
       1,2,5,14,38,107,318,972,3111.
The older screen without the loopless-middle addition leaves 870 initial bad eight-type shapes under direct/single-cut trial. The code also independently reproduces the published earlier size-seven counts and closure 147→70→31→12→4→0 as a regression.

## 3. Conservative replacement graphs and why finitely many fresh labels suffice

Let B be an allowed set of canonical selector patterns containing every selector of ℒ. Fix P in B and one cross representative e_i, freeze all seven other types. Form the graph of all possible replacement cross edges x≠y not duplicating a fixed retained type, on an abstract universe of arbitrarily many positive radii, with edge iff the canonical shape of the resulting selector lies in B. If P is actual, every edge of the actual fixed odd cycle C_i is in this graph. The replacement criterion depends only on the remaining named labels and equality patterns of fresh labels, not on identity of a never-before-named radius. Thus all fresh vertices are twins with identical adjacency to named vertices, and their induced graph is either complete or empty.

The previous bipartite screen can be computed with only three anonymous fresh labels: if fresh-fresh edges exist they already give a triangle; if not, fresh twins independent and any finite bipartite coloring extends to all by equal coloring of twins. Starting at the 870 old bad patterns, this screen in simultaneous old-set iterations leaves
       870→622→413→265→188→169→166.
No new claim is made by this old-method count alone.

For the stronger screen we keep every named vertex of the original P (including endpoints that would disappear when e_i is removed), so the required edge e_i is literally named. In any actual fixed odd cycle through e_i, fresh vertices occur in runs between successive named vertices. If the fresh induced graph has no edges, each run has length at most one. If complete, compress any nonempty run to one vertex for odd length or two for even length, retaining distinct fresh vertices in distinct runs; all intervening edges exist by the twin property and clique. This preserves parity and simplicity of the odd cycle, and preserves the named edge e_i. The number of named vertices is n, hence at most n runs, and at most 2n fresh vertices after compression suffice. We use 2n+4 fresh labels conservatively. The same argument applies when two or more replacement conditions are intersected: use as named set the union of labels named in the conditions, and all remaining fresh vertices still interchangeable. The required edge remains named.

For each finite replacement graph, determine the (vertex-)biconnected edge block containing e_i by ordinary undirected Tarjan DFS lowlink decomposition, pushing tree/back edges onto a stack and extracting a block when low(child)≥disc(parent). Every simple cycle lies inside a single such block (its vertices form a biconnected subgraph). If the block containing e_i is bipartite, no odd cycle through e_i exists; this is sufficient to reject. We need no converse. A missing e_i itself similarly rejects. This stronger necessary condition exploits our initial choice of e_i from a fixed simple C_i, and was not assumed for arbitrary members of pure-cross classes.

First take the prior 166 stable patterns, remove any newly passing the loopless-middle screen, leaving 142. The new block test and simultaneous old-set closure give
       142→120→101→88→75→61→54.
If any P belonged to ℒ it would survive because the whole actual fixed C_i lies in its allowed graph and compresses to an odd cycle through e_i in the finite test. All actual choices preserved.

## 4. New pairwise simultaneous-replacement intersection test

This step is stronger than one-edge consistency. Let P have crosses indexed by i,j (these are different independent classes, each with its own fixed cycle C_i,C_j), and let x be a possible candidate replacement of e_i in the old replacement graph. Denote P_i(x) the selector shape after that replacement.

If P and x are actual choices from ℒ (i.e. actual P, x∈C_i), then for EVERY y∈C_j, both selector choices
       P_j(y) and (P_i(x))_j(y)
are actual Cartesian-product choices. Hence both shapes lie in old B. Moreover each y avoids all fixed other representatives in either selector, since the classes are disjoint. Therefore define the **intersection replacement graph for j**: it contains a cross y iff it duplicates no fixed type of either P with e_j removed or P_i(x) with e_j removed, and both resulting canonical shapes lie in B. Necessarily the entire actual C_j lies in this intersection, including the old representative e_j.

Use as named vertices all labels in P and P_i(x); a fresh candidate x may have zero, one, or two new endpoints, considered distinctly. In this intersection graph every remaining fresh label is still interchangeable, so the same 2n+4 cap and block test apply with the union named set. For every other cross index j, require a nonbipartite block containing e_j. If one such intersection lacks it, x cannot belong to the true fixed C_i. This deletes x from the candidate graph of class i. All x of any one label type (old/old, old/fresh, fresh/fresh relative to P) can be tested by one representative; relabeling arbitrary unused labels preserves both canonical conditions and the intersection graph. Thus there is no need to presume which actual fresh radii occur, or assume different fresh endpoint patterns are identical when they share a named endpoint. If x introduces fresh endpoints, those are promoted to named labels when considering y, which preserves all possible shared-endpoint interactions.

After filtering all candidate types of class i this way, again require a nonbipartite block containing its selected edge e_i in the filtered replacement graph (over P's named labels and enough fresh twins). If it fails, delete P. This is sound: for every actual P, every actual x∈C_i passes all j intersection tests by the full Cartesian-product argument, and thus the whole actual C_i would still lie in the filtered graph. Compress its odd cycle through e_i. All choices in ℒ survive the simultaneous old-B iteration. No independent selection of different intersection witnesses is assumed sufficient; this is only a necessary pruning.

The checker explicitly tests every candidate type relative to P's named labels, constructs exactly the two-shape intersection graph with all union named labels and 2n+4 interchangeable fresh labels, and applies the block criterion. It then filters the original single-replacement graph by those tested type predicates and applies the block requirement through e_i. The entire old-set iteration yields
       54→13→3→3 stable.
Pair intersection test counts per round: 2003,136,120; candidate types deleted333,13,0. These counts are exact, not an optimization convergence criterion.

## 5. Last three shapes and direct contradiction from class-disjoint odd cycles

The final exactly three canonical shapes (representatives up to radius relabeling, loop notation ii) are
       {00,01,02,11,12,22,33,44},
       {00,01,02,11,13,22,33,44},
       {00,01,02,11,22,33,34,44}.
Each has **five rooted positive radii total** (one loop at each of the five) and exactly three cross representatives (the three cross layouts respectively a triangle, a three-edge path, or a two-edge wedge plus disjoint edge). The checker asserts the number of roots and distinct radii in all three, and the count of three.

Any actual P must be among these shapes. Our genuine selector family ℒ fixes precisely its five root types forever, on these same five labels; the other three singleton classes are pure-cross classes with their three fixed simple odd cycles. For every edge x of any of these cycles, replacement at its slot yields another actual member of ℒ and so is one of the SAME three possible shapes, all having just the five rooted labels as their entire radius support. Thus **every edge of each of the three fixed odd cycles lies among the same five labels**; a fresh endpoint would create a sixth distinct radius, excluded. Their edges are pairwise disjoint as they belong to distinct signature classes.

Three simple odd cycles in the simple graph K5, pairwise edge-disjoint, would require at least 9 edges. If any were longer than 3, it has length≥5 and the total would exceed K5's 10 edges. So all three are triangles. Their union of 9 distinct edges has even degree at every vertex (each triangle contributes even degree). But deleting a single edge from K5 leaves exactly two odd-degree endpoints, impossible. Equivalently, the checker enumerates all ten K5 triangles and confirms no disjoint triple. This direct parity contradiction eliminates the final three shapes **without any additional assumption about physical circle angles**.

Therefore ℒ cannot exist in a non-six-colorable graph of h=8,d=8. Selecting types and integrating the parity bit proves the stated theorem.

## 6. Reproduction details

Original exact JavaScript companion verify-radial-rank-eight-shortest-eight.js read from its persistent file, executed end-to-end PASS. No symbolic geometry guesses, native heavy process, randomness, or unknown solver status. Exact output:
- size-seven old regression 147,70,31,12,4,0;
- shape size counts 1,2,5,14,38,107,318,972,3111;
- old eight closure 870,622,413,265,188,169,166; old-set pair-check counts 137928,86017,49716,31109,24621,23308,23197 including final stable round;
- loopless/block 142,120,101,88,75,61,54; checks604,508,433,363,299,242,235;
- pair closure54,13,3, stable, with counts in §4;
- final three concrete patterns as in §5, all five roots on five named radii; K5 triangle triple packing count0.

Reproduction checklist: independently regenerate 3111 canonical shapes (can use prior canonical algorithm as regression), check chosen fixed odd cycles and Cartesian-product preservation, verify the finite fresh-run compression for both block and pair intersection tests, test that x endpoints become named in each pair intersection (essential for exact equality patterns), confirm old-set simultaneous rounds, and independently inspect terminal three shapes. The combination with h8,d7 is a separate dispatch; the required branches have now been independently confirmed in the accompanying complete-rank theorem.
