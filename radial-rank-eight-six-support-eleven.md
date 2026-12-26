# Rank eight, shortest support six: eleven distinct signatures are insufficient

AI-assisted working manuscript, 26 December 2026. Independently cross-checked by two separate mathematical reviewers; not peer reviewed. Companion exact standalone checker verify-rank-eight-six-support-eleven.js. Full frozen replay completed successfully for the author and both independent reviewers, with every panel/step count asserted. The reviewers independently obtained the same orbit counts from direct full-six-coordinate enumeration, and also eliminated all six strict signature-preserving final orbits without nontrivial signature automorphisms. No approximate geometry, numerical solver statuses, or external unpublished theorem beyond the cited prior radial results are used.

## 1. New scope

For any finite marked unit-distance graph on distinct planar sites and any center, let M be the binary cycle parity matrix in radial types, h=rank M, N the number of distinct nonzero signature columns, s=M1, and d the shortest number of types summing to s. If h=8,d=6,N=11 then G admits six colors. Together with the previous ten-signature exclusion and earlier at-most-nine exclusion, this shows

    h=8, d=6, χ(G)>6  implies  N≥12.

This is an exclusion of a finite-witness family, not a general rank-eight theorem, nor a solution of planar six-colorability.

The proof uses the strengthened flagged selector and projected boundary moment method explained in the companion [rank-eight shortest-six ten-signature exclusion](radial-rank-eight-six-support-ten.md), and the earlier [rank-eight shortest-seven large-variation exclusion](radial-rank-eight-seven-support.md). The geometric inputs therein are the independently verified [two concentric circles three-color theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/two-concentric-circles-three-coloring.md) and [two rooted leaves with loopless middle three-ring path theorem](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/mixed-three-ring-path.md). The new step is exhaustive classification of five outside signatures including equivalence of their quotient-lift normalizations, and exact exclusion of all corresponding panels.

## 2. Five outside signatures

A shortest expression consists of six independent signatures, renamed e₁,…,e₆, spanning U. Every nonzero signature in U is one of the e_i, or replacing its ≥2 coordinates by the single column would shorten. The five remaining distinct nonzero signatures lie outside U. Their quotient images in F₂⁸/U≅F₂² are nonzero and span the quotient. Therefore, up to ordering the three nonzero quotient classes, their multiplicities are precisely

    (4,1,0), (3,2,0), (3,1,1), (2,2,1).

Two signatures in the same quotient class differ by a vector in U of Hamming weight at most two, or the pair could replace ≥3 inside terms. Three signatures occupying the three different quotient classes have XOR in U of weight at most three, or they could replace ≥4 inside terms. These two restrictions imply the finite normalizations below. We need only necessary restrictions; any included impossible signature set would merely be an extra panel to exclude.

Within a quotient class, translate its offsets in U to include zero and consider their varying coordinates. The offset set has Hamming diameter ≤2. With at least three varying coordinates it lies, after translation, in a binary radius-one ball, or is the parity tetrahedron {0,e₁+e₂,e₁+e₃,e₂+e₃}. Indeed after a point is translated to zero all supports have weight≤2; doubletons must contain every singleton, and in the absence of any singleton the doubletons pairwise intersect, hence form a star or the three edges of a triangle. With one singleton translate by it, and with two or more singletons no doubleton can extend beyond them. The ball contains each varying singleton and may include its center. With two varying coordinates the full binary square is the only four-point set and all three-point sets are translates of {0,e₁,e₂}. With three varying coordinates a three-point set is the tipless three-singleton star. Consequently the following menus cover all cases, and their varying coordinate permutations are harmless.

### (4,1,0): 4 panels

Take the singleton outside signature as an actual quotient lift g and ignore its class in the coupled projection. The four offsets in the repeated quotient f are one of:
- q=2 complete square {0,e₁,e₂,e₁+e₂};
- q=3 tipped ball {0,e₁,e₂,e₃};
- q=3 parity tetrahedron {0,e₁+e₂,e₁+e₃,e₂+e₃};
- q=4 tipless ball {e₁,e₂,e₃,e₄}.
The four signatures are f plus each of these offsets. The omitted g class projects to zero and none of its representatives is selected in any test, so the true syndrome is preserved in every selector. This case also follows directly from the previously known rank-seven proof projected onto span(U,f), whose argument uses only that moment identity and actual selectors. We verify all four panels independently here.

### (3,2,0): 10 panels

The group of three has varying coordinate count A=2 or3, and its offsets T are respectively {0,e₁,e₂} or {e₁,e₂,e₃}, as classified above. The group of two has signatures g,g+b, 1≤B=wt(b)≤2. Let j measure overlap of support(b) with those first A varying coordinates. Since T has full permutation symmetry on them, place the overlap on their first j indices and the rest on B−j fresh coordinates. Thus q=A+B−j≤5, with all A=2,3, B=1,2 and 0≤j≤min(A,B). The two group menus are f+T and {g,g+b}. This gives ten normalized panels.

### (3,1,1): 15 panels

Normalize the triple group f+T as above, and choose actual g in one singleton group. The other singleton has signature f+g+b. For each t∈T the cross-quotient triple relation imposes wt(t+b)≤3. In particular wt(b)≤4. For T={0,e₁,e₂} it forces B≤3; if B=3 then both e₁,e₂ belong to b. For T={e₁,e₂,e₃} if B≤2 there is no further inequality, and if B=3 or4 then all three of those indices must belong to b. The normalized support of b is again first j of the A varying coordinates and B−j fresh ones. Enumerate A=2,3, 0≤B≤4, 0≤j≤min(A,B), and retain exactly those satisfying all wt(t+b)≤3. Thus q≤5, and fifteen panels remain.

### (2,2,1): 55 normalized panels

Choose actual f,g in the two repeated groups. Their signatures are f,f+a and g,g+b; the last singleton has signature f+g+c. Shortestness gives
    1≤wt(a),wt(b)≤2,
    wt(c), wt(c+a), wt(c+b), wt(c+a+b) ≤3.
By exchanging the repeated groups take A=wt(a)≥B=wt(b). Put a on the first A coordinates and b on the first j of these and the next B−j coordinates, where 0≤j≤B. For c choose a number of positions in each of the four disjoint membership classes a∩b, a\b, b\a, outside a∪b. Within each any positions are equivalent by permutation fixing a and b, so take the first x,y,z,w there. Enumerate
    0≤x≤j, 0≤y≤A−j, 0≤z≤B−j, 0≤w≤3−x−y−z,
and test all four displayed inequalities. This covers every c of weight≤3 with the constraints. Total varying count q=|supp(a)∪supp(b)|+w is at most five: if the first union has size ≤2 this is immediate from wt(c)≤3, if its size is 3 then weight-three c must overlap it or wt(c+a)>3, and if its size is 4 then a,b are disjoint weight-two vectors and wt(c+a+b)≤3 forces overlap ≥ceil((4+wt(c)−3)/2), giving union≤5. These formulas give 55 panels.

This yields 84 normalized panels in total. All coordinates outside their q stated varying positions have signature classes e_i independent of the coupled space, as in the previous radial proof. Each such class has moment u (zero radial boundary, parity one), so either fixes a self type or contains a simple odd cycle of cross choices in its odd Eulerian type graph. Arbitrary simultaneous choices in these classes are independent of all coupled selectors.

## 3. Exact quotient-lift equivalence, reducing 84 to 50 panels

For (4,1,0) keep the four projected configurations separately. In each other panel there are actual independent quotient signatures x,y outside U. One can use them as the quotient lifts in place of f,g. For an outside signature c, express its quotient as i·x_bar+j·y_bar (i,j binary) and replace its inside coordinate vector by the lower U coordinates of c+i x+j y. The new quotient bits are (i,j); this is an invertible linear change on the coupled space fixing the six inside directions. Any permutation of the q varying inside coordinates is also allowed, preserving their sum s on those coordinates. To recognize equivalent panels, enumerate every ordered pair of actual outside signatures with different quotient images, hence independent, and every permutation of these q inside coordinates (q≤5). In each case form the sorted list of resulting outside signatures. The canonical key is the minimum of these lists (including q to keep different ambient labeled dimensions separate).

If two such keys agree, composing their witnessed invertible linear transformations gives an isomorphism between the full coupled signatures preserving the inside basis set and its syndrome; selector XORs, representative choices and the moment condition are transported exactly. Conversely we only need those equivalences we witness; leaving duplicates would be harmless. This deduplication reduces the 55 last-family panels to 21; the other 4+10+15 remain separate. Total 50 canonical panels. The checker regenerates all normalizations, verifies counts 84 and 50, and retains one explicit representative of each equivalence class. Their varying-count distribution is q=1,2,3,4,5 with counts 1,11,22,13,3.

## 4. Geometric and moment screens

Use the method in the ten-signature companion, restated concisely. A type selector with signature XOR s supplies a site bit differing on all nonselected edges, so three colors on the selected graph produce six on G. A cut at the sites on one positive radius toggles that type cut without changing the cycle syndrome. The conservative test toggles all possible edges to that named radius; all unnamed positive radii become unrooted pendant rings, which can extend against at most two actual unit neighbors on the parent ring. The center-zero type is itself a cut, zero signature, and can remain nonselected.

For either direct or one-cut selection, a rootless component passes when its simple radius graph is three-colorable. Peel unrooted leaves; a rooted residue on at most two radii passes by the two-circle theorem, and a residue on exactly three radii, precisely two rooted and those roots nonadjacent, passes by the loopless-middle path theorem. Only these sufficient screens are used. There are 318 unlabeled six-type shapes, of which 8 are bad under the strengthened screen.

For q flagged coupled entries, remove and replace any unmarked cross by all compatible crosses retaining membership in the current flagged family. Bipartiteness removes that frame because any true unmarked cross class has an odd replacement cycle, all of whose choices are legitimate. As before three fresh labels suffice to test bipartiteness, since they form a triangle if fresh/fresh choices are allowed and otherwise are independent twins. Iterate to stability. Compute both all-flag seed lists R_q and cross-only flag lists C_q (selected flagged loops may be held fixed instead, reducing the flag count). Exact sieve round counts:

    q   R_q rounds         C_q rounds
    0   8,0                8,0
    1   37,0               25,0
    2   84,3,1             39,3,1
    3   110,14,10          33,8
    4   84,25,23           14,7
    5   37,22              3

Canonicalize labeled type shapes by colored adjacency words, split by connected components, compute the least full triangular adjacency word over permutations within diagonal/edge-count invariant groups, sort component codes. This exact enumeration and odd-cycle safe pruning are detailed in the two preceding notes and identical checker functions.

Fix every seed in R_q and every one of the q! assignments of its flagged entries to the ordered inside coupled basis. As the supports of individual quotient classes need not be symmetric, ALL orders are used. Append a distinct radial type for each outside coupled signature, allowing old/old, old/fresh, fresh loop and genuinely distinct fresh/fresh labels. Every actual representative assignment can be transported into this enumeration by naming new radii consecutively. Outside signature discovery order is chosen deterministically to finish more tested selectors earlier (a simple finite permutation comparison); it affects only efficiency, not the set of frames.

Every subset of coupled signatures of length at least q with XOR the coupled syndrome, augmented by the fixed unaffected types, gives a true full selector. Test all such subsets as soon as all its representatives are specified: a q-entry subset has total size six, and its marked CROSS subset must belong to the appropriate C_j with its flagged loops made fixed; larger selectors must fail the basic direct/one-cut screen. There are exactly eight tested subsets in every normalized panel (including the projected-out singleton case). Shorter selections need not be tested, since if present they would directly contradict shortestness; relaxing their exclusion does no harm.

For a full frame, the necessary tensor moment identity is
    Σ_e c_e⊗m(e)=s⊗u,       m(xy)=(b_x+b_y,1),     u=(0,...,0,1).
It uses even radial boundary in every cycle parity row and the definition of the full syndrome. Project onto the coupled q+2 coordinates, or the q+1 coordinates in (4,1,0), with the omitted singleton class mapped to zero. Unaffected classes vanish. Subtract all mandatory coupled representatives. For every additional type in each class, replacing that representative must still pass every tested selector. Enumerate all possible such extra types with existing labels and at most two genuine fresh endpoints; collapse fresh labels only in the moment calculation. The residual tensor must lie in the F₂ span of the admitted additional tensors, a necessary test relaxing class-ownership and mutual geometric consistency. Use exact BigInt row elimination. Nothing is deduced from surviving nonrealizable abstract frames.

## 5. Results and final orbit closure

The complete standalone checker asserts every frame recursion count for every one of the 50 panels. Summary across canonical panels:

    multiplicities   raw panels   orbit panels    full frames    moment-feasible
    (4,1,0)                4            4                0                0
    (3,2,0)               10           10            65624                0
    (3,1,1)               15           15            40176                0
    (2,2,1)               55           21            39791               24
    total                 84           50           145591               24

Counts of frames include harmless repeated seed/order representatives. All full frames pass every selector shape screen; only the listed 24 also pass the tensor span condition. They belong to a single (2,2,1) panel:
    q=2, inside 1,2, outside 4,5,8,10,12,
    a=e₁, b=e₂, c=0, f=4, g=8.
This panel represents four of the normalized inputs by the exact quotient-lift equivalence. The recursion counts after each appended outside signature are 2,32,132,2216,3920,4946 (including the initial ordered seeds), ending with 24 moment-feasible full frames.

As in the ten-signature proof, every actual choice of representative must itself have survived the first tensor moment test. Impose this stronger requirement on each possible additional type when substituted for its own representative. For matching substituted frames, distinguish each coupled entry by its own signature color, leave unaffected fixed types unlabelled as a set, and minimize the canonical weighted adjacency key over the exact permitted linear automorphisms preserving the coupled configuration, inside basis set, and syndrome. For this residual the automorphism-induced permutations number two. The 24 feasible frames give three canonical keys, and after this strictly necessary replacement filtering each of the three fails its tensor span condition. Exact closure 3→0. No forced occupancy or fresh-star refinement is needed.

The frozen checker re-enumerated every normalized panel and equivalence, every selector, all spot and recursion counts, and the final closure, and reported PASS. This closes h=8,d=6,N=11. In combination with the prior at-most-ten theorem, d=6 at rank eight requires at least twelve distinct nonzero signatures; the N≥12 branch remains open. The separate rank-eight shortest-seven theorem restricts that branch to N=10 or 11. None of these is an unrestricted six-colorability proof.
