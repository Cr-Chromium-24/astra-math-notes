# Two non-singleton leafless low components require four high six-critical cores

**Theorem.** Let G be a finite seven-vertex-critical planar unit-distance graph embedded at distinct sites, with all marked edges unit but geometric unit edges allowed to be omitted. Suppose the graph induced by its degree-six vertices has exactly two nonempty connected components, both leafless. Then the induced high graph contains at least **four distinct induced six-vertex-critical cores**. The cores need not be disjoint.

This finishes the entire both-leafless branch at exactly three high cores. It combines a new analytic long-odd-block comparison with an exact, finite eight-rich-center incidence obstruction. All overlapping patterns of the at-most-three failed physical triples are excluded by a small standalone **BigInt** verifier; the disjoint pattern is excluded analytically. There are no floating-point comparisons in the proof or verifier. The verified scopes do not exclude both-leafful components at exactly three high cores, nor low graphs with more components, nor the full planar six-color problem.

**Dependencies (independently cross-checked before this manuscript):**
- The high graph for exactly two low components is six-chromatic and contains at least three induced high six-critical cores (three-high-cores-both-leafful-final.md and its checked dependencies). The degree-six components are Gallai cacti, with blocks bridges or odd cycles (triangles included).
- The singleton theorem in singleton-five-cores-full.md already requires five high cores if either low component is a singleton.
- The global at-most-three distinct physical failed-type-B palette triples theorem at exactly three high cores in three-core-packing-mixed-four-cores.md, including the local partial-pin comparison.
- The earlier source-color prescription in two-source-prescription-singleton-four-cores.md: any marked-independent source pair P with at most four cores avoiding it can be made monochromatic by a proper high six-coloring (in particular if there are only three total cores). A low with a repeated high-neighbor hue extends its connected low component by the usual strict-degree-list-surplus greedy argument.
- The two-circle B4 special-hub classification and the exact six-single triangle/hub bound in three-high-cores-both-leafless.md §1. For a set B of four distinct pins on a rich opposing low unit ring, at most two exterior geometric sites can contact two B pins whose complementary two B pins form a unit pair. For the six singles at two adjacent noncut tips of an opposing terminal triangle with one shared high, at most four of those six singles belong to B or these special hubs.
- The independently checked sole triangle exclusion at exactly three cores when opposite another nontrivial leafless component, in three-core-leafless-two-subbranches.md §1. The disjoint-triple incidence argument there §2 is generalized below by weakening its hypotheses to the abstract eight-center criterion, so it does not require terminal triangles in the present application.

**Exact companion verifier:** verify-three-core-eight-rich-overlap.js. Standalone JavaScript, run with Node.js; its arithmetic is BigInt and it needs no packages, files, randomness, geometry search, or external input. The author replayed the exact code and obtained the totals in §4.

## 1. Any opposing rich ring must use two different triples

Assume exactly three high six-critical cores, and neither low component a singleton as the singleton case is already excluded. A rich low is a low vertex of low degree two, hence with four distinct marked high pins B on its geometric unit circle about its low center b.

Let W be a sole or terminal odd block of the other low component. There is such a block in every nontrivial leafless cactus: a sole bridge or terminal bridge would supply a leaf. For any chosen noncut subset U of W, a high pin is partial on U if it has marked unit edges to some but not all of U. If w is such a partial pin outside B and there is a geometrically independent pair P⊂B geometrically nonunit from w, then the physical independent triple P∪{w} with distinguished pivot w is a failed-type-B palette triple. This is the audited whole-block comparison: if its support N_H(P∪{w})∪{w} omitted a hue, recoloring P to that hue makes the source low repeat and its component extend, while comparing target assignments before and after recoloring w to it would change that hue's availability at some but not all noncut vertices of W, contradicting the fixed identical odd-block lists under uncolorability. If the pivot recoloring creates a repeat itself, the target extends immediately. All source and target high edges in this argument are marked.

If an exterior partial pin w has no such compatible pair, its unit circle meets the distinct Γ_b in at most two sites; fewer than two contacts leave at least three B pins, which contain a geometrically nonunit pair. Thus exactly two B contacts must occur and the remaining two pins be unit-separated. Such w is one of at most two special hubs from the earlier B4 classification. We call a failure pivot an exterior partial pin for which at least one compatible pair exists. Each different failure pivot gives a different physical triple, since its triple has exactly one point outside this fixed B.

We show there are at least TWO different failure pivots for every such B versus every available W, choosing U suitably.

If W is a triangle, choose two noncut tips u,v (a sole triangle has three noncuts, but was already excluded in this branch). They have at most one common high pin because their third triangle low is one geometric common apex. If there is no common high, their partial singles number eight; at most four belong to B and at most two to special hubs, leaving at least two failure pivots. If they share one high pin, the two tips have six singles. The audited exact geometry lemma from the earlier both-leafless proof gives at most four of these singles in B∪Hub(B), so at least two failures again.

It remains to prove the useful new assertion for an odd block of length at least five. Choose U to be four consecutive noncut lows along W (possible for a sole or terminal odd block of length≥5). Suppose there is at most one distinct failure pivot. Then at most three partial pins outside B exist (the at most two special hubs plus this one failure).

If the four lows share a universal high h, it is unique and each other high pin sees at most two U. The four consecutive lows on Γ_h follow four consecutive hexagonal directions, since a reversal would revisit a low. Of their six low pairs, two skip one low and have the skipped low as the other common apex (in directions 1,ω,ω²,−1 with ω=exp(iπ/3), 1+ω²=ω and ω−1=ω²); the antipodal endpoint pair has h as its only unit apex. Thus at most three low pairs can have an additional common high pin. Their twelve non-h high incidences use at least nine distinct partial pins, whereas B plus the at most three exterior partials supplies at most seven. Contradiction.

If there is no universal high, all sixteen high incidences of U are partial. Each outside pin touches at most three U, so at least seven incidences must be to B (outside contributes at most nine). Each U site has at most two B pins by distinct-center geometric circle intersection, hence at least THREE of these lows have two B pins.

Whenever a target low sees two B pins, those pins must be marked adjacent. Otherwise the earlier pair-source prescription could make them monochromatic in H, simultaneously giving a repeat at the rich source b and at the target low, extending both low components contrary to seven-criticality. In particular they form a geometric unit edge of B. Each such unit edge can be used by at most one target low, since its two geometric unit apices already include b. The four-site geometric unit graph on Γ_b has at most three edges, and three only for four consecutive hexagonal directions: its components are paths or full angular hexagons, and four sites cannot have a full hexagon. Thus B must have four consecutive directions, and all three unit-edge apices besides b must occur in U.

Normalize b=0 and B={1,ω,ω²,−1}. These three target low apices are 1+ω, ω+ω², ω²−1. The extreme two have distance three (their difference is 3), so on the four-low unit path U they must be its endpoints, with all three unit segments collinear by equality in the triangle inequality. But the middle B-edge apex ω+ω² is not on the line joining those endpoints (in coordinates the endpoints have imaginary coordinate sqrt(3)/2 while the middle has sqrt(3)). This rules out all arrangements. We conclude that at least two exterior failure pivots exist for any such longer W as well.

Therefore each rich B in either component contains two members of at least two different physical failed triples, in both cases with distinct third members outside B. Distinct pivots ensure that the physical triples are distinct. This conclusion used whole-block comparison and geometry, not an assumption about how many triples are assigned per core.

## 2. Reduction to eight centers and three high triples

Each component now supplies four distinct rich lows paired into two marked geometric unit edges. If it is a sole odd block, the sole triangle case was already excluded by the checked earlier theorem, so choose four consecutive lows of a sole odd cycle of length≥5, and pair the first two and last two. If it is multiblock, it has at least two terminal blocks, both odd since leafless. Each supplies two distinct adjacent noncut lows (take neighboring vertices of the path after deleting its one cut vertex); pair those two. The terminal noncuts from distinct blocks are distinct. This produces eight distinct rich lows in both components together, with a perfect matching of four marked unit edges. Their four-pin sets B may have additional high pins outside the failed triples, and matched lows need not be triangle tips; they are allowed to share two pool pins.

By the checked global theorem there are at most three physical failed triples. Since each rich ring uses at least two, there are at least two. If only two, adjoin a dummy third triple of three distinct arbitrary new geometrically independent sites, not among any previously used site (the purely geometric lemma below allows these auxiliary pins to have no low contacts). Thus we can take three distinct physical geometric-independent triples T1,T2,T3. Write A for their union. For the eight low sites L_i, retain only the **exact** intersections of their four-pin sets with A. Call them M_i; they satisfy:

(a) |M_i|≤4, and some two distinct triples intersect M_i in exactly two pins each, with distinct missing pins. In particular |M_i|≥2.
(b) For any two distinct high pool sites there are at most two retained M_i containing both, by geometric unit-circle codegree. Any two M_i intersect in at most two pins (two distinct low sites cannot have three geometric common unit neighbors).
(c) Every point of M_i is geometrically unit from L_i; all known high and low sites are physically distinct. Any two distinct pins in an individual triple T_j are geometrically nonunit by definition of a failed palette triple. These geometric facts do not require every unit pair to be marked.
(d) The eight lows have a perfect matching of geometric unit edges.

If two high sites a,b are shared by two distinct low centers L_i,L_j, then those two lows are the two geometric common unit apices of a,b:

    L_i+L_j = a+b.                                           (1)

This holds in the Euclidean vector plane; even when other geometric edges were omitted, the known two common unit incidences are actual unit distances.

We prove no such abstract eight-center configuration exists for any of the three-triple overlap patterns. Only constraints (a)–(d) above are used by this incidence obstruction; no remaining part of G or any unknown outside-pool high pin is assumed or enumerated.

## 3. The disjoint-triple obstruction is analytic

Suppose T1,T2,T3 are pairwise disjoint. By (a), a four-pin ring must consist exactly of two pins from each of two triples; there is no spare pin, and the two-triple category {i,j} is unique. There are at most three distinct lows in each category: if two of them use the same pair from one triple, they also share at least one pin in the other, having at least three shared pins, contrary to (b). Hence eight centers imply category sizes 3,3,2 (or, if considering a larger family, at least these). Relabel the triples so that categories {1,2},{1,3} each contain three and category {2,3} contains two.

Write T1={A_1,A_2,A_3}, S=A_1+A_2+A_3. For each i,j distinct, let u_ij be the unique low in category {1,2} and v_ij in category {1,3} using the pair A_i,A_j; all three such pairs are used exactly once in each full category. Then by (1) v_ij=A_i+A_j−u_ij.

In category {1,2}, the three used T2 pairs are all distinct, so label its pins B_i as the unique common T2 pin of u_ij,u_ik for {i,j,k}={1,2,3}. These labels are distinct (pairwise intersections of the three different two-subsets of a three-set are all different). The two common geometric unit apices of u_ij,u_ik are A_i and B_i, so B_i=u_ij+u_ik−A_i. Similarly label pins of T3 by C_i=v_ij+v_ik−A_i. Put U=u_12+u_13+u_23, V=v_12+v_13+v_23=2S−U, and t=U−S.

A category {2,3} low z seeing B_i,B_j is the other common unit apex besides u_ij (they are distinct categories with disjoint high triples), hence

    z=B_i+B_j−u_ij=U−S+A_k=t+A_k.

From its pair of C pins it similarly has form −t+A_l, as V−S=−t. Thus both lows of this category lie in (T1+t)∩(T1−t). The vector t is nonzero, since otherwise these low centers coincide with high pins of T1. The three-site set T1 and its nonzero translate by 2t therefore intersect in at least two sites. Direct edges A→A+2t within T1; at least two such edges, in/out-degree≤1 and no cycles (nonzero translation), force a single directed path of length two on the three sites. Thus T1 is a collinear three-term arithmetic progression along t.

Translate/rotate and relabel to A_1=−d,A_2=0,A_3=d on the real axis, with d>0. The outer pair has two distinct low apices, forcing d<1. The three low positions u_12,u_23 have respective real coordinates −d/2,d/2 and independently imaginary coordinates ±h, where h=sqrt(1−d²/4); u_13 has real coordinate zero and imaginary coordinate ±k where k=sqrt(1−d²). Now 0<k<h. Since S=0, the vector t=U is purely imaginary with imaginary part ±h±h±k, never zero because the first two signs give 0 or ±2h. This contradicts nonzero t parallel to the real-axis progression. Hence no configuration of §2 exists in the disjoint case, regardless of its low matching. 

## 4. The overlapping-triple obstruction: exact finite verifier

The standalone companion certifies every remaining case by the following exhaustive finite reduction. All eliminations use integer arithmetic over BigInt, with fraction-free row operations. No approximate search or rank tolerance is present.

### 4.1 Complete overlap classification

Up to permuting the three triple labels and renaming pins, their Venn counts are: c pins common to all, a,b,e pins in exactly pairs 12,13,23 respectively, and exclusive counts

    x=3−c−a−b,    y=3−c−a−e,    z=3−c−b−e.

Because the triples are distinct, c≤2 and max(c+a,c+b,c+e)≤2; all counts are nonnegative integers. Permuting the three triple labels induces every permutation of their three unordered pair labels, so we may impose a≥b≥e. The exact loops give the twelve possible patterns, the all-zero (c,a,b,e) being the disjoint case of §3. For each pattern, label its high pool sites with consecutive integers, in order double/triple/exclusive Venn groups, to produce three bit masks. This enumerates all possibilities up to renaming.

For each of the remaining eleven patterns, enumerate every possible mask M on the pool with two to four members. Retain it iff there are at least two different triple masks meeting it in exactly two, with distinct missing singleton masks. This is exactly condition (a), allowing any unknown other pins outside the pool. Form multisets of eight retained masks in sorted order, checking (b): every high pair occurs at most twice, and any two different low-center masks intersect at most twice. Repetition of two-site masks is allowed (the pair count automatically limits it to twice). Repetition of any larger mask is not permitted because it would give at least three common high sites. Sorting is only enumeration symmetry; it does not eliminate any geometric arrangement. The enumeration imposes no adjacency constraints at this stage.

There are 35 retained eight-mask families across the eleven patterns:
    
    (c,a,b,e)          pool size   families
    (0,1,0,0)              8           0
    (0,1,1,0)              7          16
    (0,1,1,1)              6          18
    (0,2,0,0)              7           0
    (0,2,1,0)              6           0
    (0,2,1,1)              5           1
    (1,0,0,0)              7           0
    (1,1,0,0)              6           0
    (1,1,1,0)              5           0
    (1,1,1,1)              4           0
    (2,0,0,0)              5           0

### 4.2 Exact position relations

For each candidate family, introduce planar vector positions of every known high pool site and all eight low centers. Add the vector-linear equation (1) whenever two masks share two pins. Also translate high site 0 to the origin, which is always possible by common translation of the full configuration. These are necessary equalities; no arbitrary extra geometric restriction is added.

The verifier eliminates this homogeneous integer linear system, using row operations over the rationals implemented fraction-free: after choosing a nonzero pivot p, for a row with entry q in its column replace the row by p·row−q·pivotrow, clearing the column. Divide integer rows by their common gcd and normalize sign as desired; these operations preserve the rational row space. At the end each pivot column is zero except at its pivot row, and the pivot-variable expressions contain only free variables. Use the least common multiple D of the absolute nonzero pivot coefficients to express every position as an integer coefficient vector in common free planar vectors Z_j, where a free position with original value F_j is represented by D Z_j (take Z_j=F_j/D). Thus all solutions are still represented, with integer coefficients for every point. Identical coefficient vectors for two distinct sites force them to coincide, contrary to (c).

This immediately excludes 31 of the 35 families: 12 of the 16 in pattern (0,1,1,0), all 18 in pattern (0,1,1,1), and the one in pattern (0,2,1,1). Four families in pattern (0,1,1,0) remain for the final step.

### 4.3 Exact unit-square and nonunit checks

For each of the four residual families, enumerate all 105 perfect matchings of its eight labeled lows (7·5·3·1=105). This is deliberately unrestricted: even matchings of centers that could not be in the same low component are permitted, and sharing two high pins is not prohibited. Every actual selected low matching must appear.

For any candidate positions represented as P_i=Σ_k a_{ik} Z_k, introduce real Gram variables g_{kl}=Z_k·Z_l (symmetric). For any pair of positions, their squared distance is the linear form

    |P_i−P_j|² = Σ_k (a_ik−a_jk)² g_kk
                 + 2 Σ_{k<l} (a_ik−a_jk)(a_il−a_jl) g_kl.

The coefficient vector is integer. Every known low-to-mask-pin edge and every selected low-low matching edge must have squared distance exactly one, giving a system of linear equations in the Gram variables. Unknown outside-pool pins are not used. In fact no rank or positive-semidefinite Gram-matrix check is necessary: all surviving patterns are contradicted by the linear equations and simple positivity/distinctness/nonunit constraints alone.

The verifier again applies integer fraction-free row elimination, this time to these inhomogeneous equations. A zero coefficient row with nonzero right-hand side rules out the entire matching. Otherwise for each known pair of distinct sites it tests whether the linear system fixes that pair's squared distance to a nonpositive number, which is impossible for distinct Euclidean sites. It also tests each geometrically independent pair within each failed triple for forced squared distance one, which contradicts that triple's geometric independence.

For exact determination of a forced squared distance, introduce a symbolic extra variable T for the tested linear expression c·g. The test row is [c,0,1], sign convention c·g=0+T. The known equations have T coefficient zero. Applying the previous pivot rows eliminates the known pivot columns of this test row, with the same fraction-free operations. If all remaining Gram coefficients vanish, the final row is 0=R+K T with K nonzero, determining exactly T=−R/K. The sign of this rational is obtained by multiplying numerator and denominator (no division or rounding); equality to one is exact equality of numerator and denominator. If any Gram coefficient remains, no value is claimed fixed. This check is necessary for every actual geometric configuration, irrespective of its unknown Gram rank.

The exact replay of all four families and 105 matchings each gives:

    physical patterns (overlapping)                  11
    retained eight-mask families                    35
    families excluded by forced position coincidence 31
    remaining matching cases                       420
      inconsistent unit-square system              164
      forced nonpositive distance of distinct sites 240
      forced squared distance one within a triple   16
      surviving cases                                0

The categories use the first detected contradiction in the program's deterministic order. The verifier returns a per-pattern count table and throws if any overlap chart survives. The complete proof conditions have been stated here: the exact enumeration is finite over three-triple overlaps, eight pool intersections, and perfect matchings; the algebra uses necessary geometric equalities only. No hypothetical geometric realization is rejected merely on the basis of an inconclusive solver or missing numerical witness.

## 5. Conclusion

If both low components are nontrivial and leafless, exactly three high six-critical cores would force the eight matched rich centers of §2. The disjoint-triple possibility is impossible by §3 and every overlapping one by §4. Singleton cases were already excluded by stronger theorem. The earlier general two-low-component lower bound of three cores therefore increases to four for every both-leafless configuration.

Together with the already verified mixed leafless/leafful four-core lower bound (three-core-packing-mixed-four-cores.md), this leaves only the both-leafful configuration as a possible exactly-three-high-core branch in the hypothetical two-low-component seven-critical graph. We do not assert that this remaining branch or arbitrary core counts are excluded.

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*
