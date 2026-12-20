# Small components: mixed covers and block restrictions

AI-assisted working manuscript, independently checked, not peer reviewed.

[Proof guide and theorem](two-thick-small-interface.md). Prior foundations: [finite critical interface](finite-critical-interface.md) and [small-supplier bound](three-pin-small-supplier.md). [Choosability in Graphs](https://www.renyi.hu/~p_erdos/1980-07.pdf).

## In the two-thick three-component branch, the small low component has at least three blocks

**Scope.** Let G be finite marked-unit vertex-7-critical on distinct Euclidean sites, H its high graph, χ(H)≤5, and exactly three nonempty low components A,B,C. Assume the pin-graph covers of A and B both exceed 156. Then the small-supplier theorem gives τ(F_C)≤4 and |C|≤30. Here we prove that no one-block or two-block C is possible, and that the four-cover of its pin graph can be chosen to contain all the high pins specified below. This is an elimination of actual low-cactus configurations within the two-thick branch, not a numerical high-core floor or a proof against all χ(H)=5 cases.

### 1. Spare-list covers and universally helpful high sites

Use the Gallai block-palette characterization of bad degree-lists as in the finite-critical-interface manuscript. On the low cactus of bridges and odd cycles, any uncolorable list system with each list of size at least its internal degree has tight lists, each the disjoint union of the palettes of the original blocks at that vertex (one hue per bridge and two per odd cycle). In particular the low sites whose lists contain the spare hue must be a union of vertex-disjoint whole original blocks. The one-slot argument below uses only this necessary consequence, not any converse for other colors.

Call a high site x helpful for C if its attachment D(x) (its marked low neighbors within C) is (i) a singleton, or (ii) a nonempty proper subset of the vertex set of one odd-cycle block K of C. In either case no H-independent supplier bundle U covering A and B can both avoid x and be independent together with x. Indeed if U does so, compare the proper high coloring obtained by coloring U to the spare with the one also coloring x to the spare. The two supplier components extend both ways. If a low in D(x) already has a high pin in U, the second coloring gives it a repeated spare hue, extending C. Otherwise the set of spare-bearing lists loses exactly D(x). Both list systems would have to be bad, hence their spare-bearing sets are nested unions of disjoint original blocks.

Here is the elementary comparison fact used to rule this out. For vertex-disjoint block covers of nested sets U₀ ⊃ V₀, discard common selected blocks. The bipartite comparison graph of the remaining larger-side and smaller-side blocks uses an edge when the blocks share a vertex. It is a forest: distinct original blocks meet in at most one vertex, the block-to-vertex incidence graph of a cactus is a tree (also retaining noncut vertices as leaves), and at any comparison node the intersections with distinct opposite nodes use distinct vertices by cover disjointness. In a comparison tree the pairwise crossings account for each retained site once on each side, and each lost site appears once on the larger side. Therefore, if ℓ is the number of lost sites in that comparison component,
    Σ_selected_blocks (|block|−2)=ℓ−2.
Every nonempty component has at least two losses, ruling out a singleton. For losses in a proper subset of a single original block K, if K is absent from the comparison forest, each component intersects K in at most one vertex (paths between different K vertices in the block-to-vertex tree run through K), again impossible. If K is present, it must be on the larger side since the smaller set misses at least one K site. Then all the losses lie in its one comparison tree, and ℓ≥|K| by the displayed identity, contrary to properness. This proves the helpfulness assertion. Notice that x must not already belong to U; this is included in the definition of the restricted supplier families in the next section.

### 2. A mixed pin cover containing every helpful site

Consider the rank-at-most-two family W on H comprising all pin-pair edges of F_C and singletons {x} for every helpful high site. Its transversal number is at most four. For a pair r in W, restrict F_A,F_B to pin pairs compatible with r (endpoint overlap is allowed); for a singleton {x}, restrict to pairs disjoint from x and with no H-edge to x. The two restricted families are mutually incompatible: in the pair case a full triple gives all three components the repeat, and in the singleton case this would give the forbidden supplier bundle above. In either case at least one restricted family has cover ≤24 by the same geometric three-matching argument in the small-supplier theorem. Label r by one supplier with such a cover.

If the total mixed family had transversal number ≥5, some label class has transversal number ≥3. Fix an inclusion-minimal subfamily M of that class with transversal number ≥3. Removing one set lowers the number by at most one (add a vertex of that set to a cover of the remainder), hence τ(M)=3 and any removal lowers it. Let j count singleton anchors. A pair containing a singleton anchor would be redundant in M; thus the pairs form a vertex-cover-critical graph of cover number 3−j, on other sites and without isolated sites. Write v,e for the total number of sites and sets, respectively, in M. When j=0, Erdős–Gallai and [Gyárfás–Lehel, Order plus size of τ-critical graphs](https://arxiv.org/abs/1908.05225) give 4≤v≤6 and v+e≤10. When j=1, the residual graph is τ-critical at τ2, so its orders 3,4 have e≤3,2 respectively by the same bound. At j=2 the residual is just one edge; at j=3 no pairs remain.

Let J be the labeled supplier. For each member r of M fix a restricted cover T_r of size ≤24, and let S be all sites with marked H-neighbors in at least two distinct M sites (≤v(v−1) sites by unit codegree). In addition forbid the j singleton anchors themselves. For any J pin pair outside all these sites, its two endpoints collectively have marked contact with at most two M sites, not enough to hit all sets of M. For an untouched pair r the pin pair is thus compatible; for an untouched singleton it is disjoint from that singleton as well, and has no cross edge. In either case it belongs to a restricted family but misses its cover T_r, contradiction. Thus
    τ(F_J)≤24e+v(v−1)+j.
The maxima for j=0,1,2,3 are at most 156,109,86,81 respectively, all contradicting thick τ(F_J)>156. This proves the mixed four-cover; it must contain every singleton anchor. In particular there are at most four helpful sites, and one may choose the pin-cover seeds of C to include all of them.

### 3. Low blocks that are excluded

A singleton low has six private high sites, all helpful. If C is a single bridge, each end has five high pins and at most two pins are shared between the ends; hence at least six private high sites are helpful. In a single odd cycle every high pin is helpful: no high site sees all cycle vertices, since the marked unit graph on one unit circle is bipartite (angular steps ±π/3), and every attachment lies in that one block. Take two lows each with four high pins and at most two shared; there are at least six helpful highs. All cases contradict the mixed four-cover. Thus **no one-block C** is possible, including the lone-bridge case; this conclusion is for the present exactly-three two-thick branch, not the earlier exactly-two branch.

Let T be the entire high interface N_H(C). By the four-cover degree budget, n≤30 and D≤4·3−3=9, hence |T|≤Σ t_v=3n+3+D≤102. Delete T from both thick pin graphs. Their remaining covers both exceed 156−102=54; using a three-matching on either, no compatible pair union would give the opposite cover≤24, impossible. We can therefore recolor a supplier bundle for A,B avoiding ALL of T. In every proper five-coloring of H this leaves C's original degree-lists unchanged, so those original lists must already be bad. The globally spare hue is present in every one of them, and hence C has a partition into vertex-disjoint whole original blocks (a full block factor). Such a factor is unique: two different full covers have a nonempty comparison forest with no losses, impossible by the comparison identity. This structural fact is graph-only and independent of which five-coloring of H was used.

A two-block cactus cannot have a full block factor: each original block contains a noncut site, so both would be forced, but they share an articulation. Thus C has at least THREE blocks. If exactly three, forced terminal blocks must be disjoint (they cannot meet at a common articulation), and the middle block can only be a bridge joining them: its vertices must be covered by the two terminal blocks, each meeting it at at most one site. Each terminal block is a bridge or odd cycle; these remaining shapes are not excluded here. No seven-chromatic witness is produced.

---

## Exclusion of every three-block small component in the two-thick single-spare branch

Use the hypotheses and results of the preceding small-block-factor manuscript: finite marked Euclidean unit-distance 7-critical G, χ(H)≤5, exactly three low components; two thick pin covers exceed 156; the small C has a four-cover, satisfies the unique full spare block factor in every initial high five-coloring, and is not a singleton, one-block, or two-block component. This addendum proves that C cannot have exactly three blocks either. No claim for three components without the two-thick hypotheses.

If C has exactly three blocks, its terminal blocks B_1,B_2 are disjoint and joined by the middle bridge M={a,b}; every low belongs to one terminal block. The sets covered by vertex-disjoint families of whole original blocks are exactly
    ∅, B_1, B_2, C, M.
Consequently the only possible nonempty differences of two nested such sets are B_1, B_2, C, M, C minus M. Any high pin x whose marked attachment D(x) in C is not one of these five supports is universally helpful as a singleton: if an independent supplier bundle U for the other two components excludes x and is independent with x added, compare coloring U to the spare and coloring U∪{x}. If a low in D(x) already sees a U pin the second assignment extends C via surplus. Otherwise exactly D(x) loses the spare between two nested supports, which cannot both admit block covers. The mixed-cover proof in the preceding manuscript works for ALL such singleton helpers, because it needs only this incompatibility (explicitly excluding the singleton itself), not the earlier narrower definition. Thus one four-cover S of F_C must contain all helpful high sites; at most four exist. This argument does not assume high-site positions generic.

**Case 1: at least one terminal block is an odd cycle.** Choose two distinct noncut low sites on that cycle. Each sees four high pins, their marked high sets intersect in at most two, so the union has at least six high sites. No high can see a whole odd cycle, because its unit ring is bipartite (steps ±π/3). Among the listed five allowable loss supports, B_i containing the chosen cycle and C are therefore impossible; the other terminal block and M miss these noncut sites. The only possible nonhelper in their union has attachment exactly C minus M. This support contains at least three distinct low sites (at least two from the cycle, one from the other terminal block), so by the common-unit-neighbor bound at most one high sees all of it. At least five highs are helpful, contradiction.

**Case 2: both terminal blocks are bridges.** The low component is a marked path P_4 on distinct sites numbered 1,2,3,4. The four possible nonhelper pairs of attachments are 12,23,34,14; a nonhelper may also see all four. Every attachment to one or three sites is helpful, as is a pair on either diagonal 13 or 24. For the mixed four-cover S, each low has at most two high pins outside S (any triple of pins on its ring has a nonunit pair). Its two ends each have 5 pins and its inner sites each have 4, so the total number of marked low–S incidences is at least 3+2+2+3=10. The total low–high incidence demand is 18.

- Suppose a universal high x touches all four path sites. No other high can see any triple of these sites. Along the ring about x the marked low path uses three π/3 steps with the same sign (an immediate change of sign would revisit a vertex). Thus sites 1 and 4 are antipodal and their ONLY common unit neighbor is x. Take an arbitrary initial proper five-coloring of H. Since the original C-lists are bad, the block palette of the middle bridge has a hue k distinct from the globally spare hue (both terminal bridges have the spare). The two inner lows' tight lists are {spare,k}; accordingly neither has a high pin of hue k. Each endpoint has tight list {spare}, so has one high pin of hue k. The universal high x is not of hue k. Therefore the two endpoint high pins of hue k are distinct, each private to that endpoint, and both helpful. Since S contains those two private pins and every other high besides x touches at most two lows, S has at most 1+1+4+2=8 incidences (even allowing x in S). This contradicts 10.
- Without a universal high, the required 10 incidences over ≤4 sites force at least two triple-attachment highs. Every triple contains exactly one diagonal of the path cycle 1,2,3,4,1. Each diagonal already has a marked common LOW neighbor (2 for 13 and 3 for 24), so at most one HIGH can touch it. There are thus exactly two triple-attachment highs, one for each diagonal, and no other high can attach to either diagonal. The two triples are helpful; with at most four helpful sites total, the other helpful highs number at most two and must be private. Each triple contains exactly two of the four nonhelper pair supports 12,23,34,14. Those four pairs admit at most eight common-high incidences total (at most two highs per pair), and the two triples already consume four of them, so there are at most four nonhelper pair highs. Counting all low–high incidences gives at most 2·3+2+4·2=16, below 18. This contradicts the marked total degree-six condition.

This closes every exactly-three-block small C. In the two-thick single-spare branch the small low component therefore has cover ≤4, at most 30 low sites, a unique full block factor, and at least FOUR original blocks. Four-block and larger cacti, one-thick branches, and six-chromatic H remain open here. No actual geometric witness or full-plane conclusion is produced.

---

## The small component in the two-thick branch cannot have four blocks

Keep the same hypotheses as the two-thick block-factor eliminations: finite marked Euclidean unit-distance 7-critical G, high graph H≤5-colorable, exactly three low components, and two pin-cover numbers greater than 156. The remaining small component C has a unique full spare block factor, a mixed pin cover S of size at most four containing every universally helpful high singleton, and at least four original blocks by the preceding result. This proof excludes exactly four. The mixed-cover bound applies to any singleton whose compound comparison with a disjoint independent supplier bundle would extend C; it does not require the earlier narrower type-(i)/(ii) descriptions.

Assume C has four original blocks. Let selected blocks be those in the full block factor (their vertex sets partition C). By the standard block count Σ_all (|B|−1)=|C|−1 and Σ_selected |B|=|C|, the total size of unselected blocks is exactly 3. Since every block has at least two sites, exactly one block is unselected, of size three, necessarily a triangle K. Its three sites belong to three different selected blocks, since distinct original blocks meet at most once. Thus C consists of that central triangle and three pairwise disjoint terminal blocks B₁,B₂,B₃, attached one at each central site. Any union of vertex-disjoint original whole blocks is either a union of some terminal blocks or the central triangle alone. Hence the nonempty differences of nested such supports are exactly: a nonempty union of terminal blocks, the central triangle K, or C minus K. For a high pin x with any other attachment support, marking it with the spare (in addition to a disjoint compatible supplier bundle) makes C extend by the spare-bearing-support comparison as before, so x is helpful and belongs to S.

If any terminal block is an odd cycle, take two of its noncut lows. Their pin union contains at least six high sites (each four, with at most two shared). Among the allowable loss supports, a union of terminal blocks seeing a noncut site on that cycle would contain the whole odd cycle, impossible for one high site (its ring is bipartite). K misses the noncut sites. Thus the only conceivable nonhelpful high in this union sees exactly C minus K. That support includes at least three distinct low sites and can have at most one common high. Hence at least five highs are helpful, contradiction.

Thus all three terminal blocks are bridges and C is a triangle with one pendant leaf at each triangle vertex. Use any proper five-coloring of H. The original C-lists are bad, and the full block factor of the spare consists of the three terminal bridges. The middle triangle has a fixed two-element block palette {j,k} disjoint from the spare. Its three low vertices have those two hues plus the spare available, so neither j nor k appears at any of their marked high pins. Each leaf has exactly the spare available and sees all five original hues, one marked pin per hue. In particular every high pin of hue j or k appearing in this interface attaches only to leaves, and each of the three leaves is seen by exactly one pin of each such hue.

A nonempty attachment meeting only leaves is helpful unless it comprises all three leaves (the set C minus K). At most one high site can be common to all three leaves. If neither hue has such a universal leaf pin, each of the two hues has at least two distinct helpful pins, giving at least four sites required in S, all leaf-only. This would leave no pin of S at any central low, but each central low has three high neighbors and needs some in S (no triple of high pins may be outside a pin cover). If one hue has the universal leaf pin, the other hue has at least two helpful pins in S, whose total leaf incidences are exactly three. At most two other sites can belong to S, and they contribute at most 3+2 leaf incidences (at most one site can touch all three leaves), giving at most eight leaf incidences overall. Yet every leaf has five high pins and at least three belong to S, requiring at least nine. Both alternatives are impossible.

Thus in the stated two-thick branch the bounded small low component C must have at least FIVE original blocks. There is no assertion about the five-block and larger cases, no inference from eligible-only covers to whole low components, and no seven-witness constructed.

---

## Terminal block and five-block pruning in the one-spare two-thick branch

Use the exact hypotheses and mixed-cover argument of the two-thick small-block-factor manuscripts. In brief: a finite marked Euclidean unit-distance 7-critical graph with H≤5-colorable and exactly three low components is assumed to have two thick pin covers >156. The small C has a pin cover S of size ≤4 containing every helpful high singleton, and its unique full block factor of spare hue forces a partition by disjoint original blocks. Here a singleton is helpful whenever its attachment D in C cannot occur as a nonempty difference of nested spare-bearing supports (each a union of vertex-disjoint original blocks). It is forbidden as a supplier-compatible singleton avoiding itself by comparing U and U∪{x}, as proved earlier. Among other things, C already needs at least five original blocks.

### 1. Terminal blocks are bridges, and almost all cycles are triangles

A noncut vertex of one original block B in C is a low site belonging to no other block. If an attachment D can occur as a nested-support difference and contains one noncut site of B, the larger cover must select B and the smaller cover must omit B; hence D must contain ALL noncut sites of B. For an odd-cycle block with at least three noncut sites choose two distinct ones. Both have internal degree two and see four high pins; their union has size ≥6. Among the union only a high seeing all the noncut sites could be nonhelpful. At most one high sees three distinct low sites in common. Hence at least five helpful singleton pins, contradiction.

A triangle block with two noncuts also fails: the two noncut lows have the third low vertex as common unit neighbor, so at most one common HIGH pin; their high union has ≥7 sites, at most one nonhelpful. In particular a terminal block cannot be a triangle. A longer terminal odd cycle has at least four noncuts, already excluded. All terminal blocks are therefore bridges, each giving a distinct internal-degree-one low leaf (the whole C is not a single bridge). There are at least two low leaves by the block-cut tree.

At any leaf there are five high pins and at least three lie in S. Any two distinct low leaves can have at most two marked common high pins. Consequently S has exactly four sites, every leaf sees exactly three of them, these triples are distinct, and every pair of leaves already shares its maximum two high pins within S. Thus there are at most four low leaves, and no high outside S sees two distinct leaves. The two outside high pins at each leaf must be marked adjacent, or their co-low pin edge would avoid S.

The finite block-cut tree has exactly those 2–4 terminal bridge nodes as its leaves (a cut-vertex node has degree ≥2). Every node degree is at most four, and the sum of (degree−2) over degree≥3 nodes is at most two. An odd-cycle block can have at most four cut vertices and at most two noncut vertices, so its length is 3 or 5. A pentagon with exactly two noncuts is impossible:
- If those lows are nonadjacent on the 5-cycle, they share a marked low neighbor on it; at most one common high, so as in the triangle case at least six helpful pins.
- If adjacent, let r count common marked high pins. When r≤1, again at least six helpful pins. When r=2, exactly four highs see just one of the two noncuts. They are all helpful and saturate S. The two shared highs are the other two equilateral apices of a unit pair, separated by √3, so form a pin edge not covered by S, contradiction.
Thus any pentagon has four cut vertices and one noncut. This means exactly four low leaves, one degree-four block node and no other node of degree ≥3 in the block-cut tree. There is at most one pentagon, and all other odd-cycle blocks are triangles along its four branches. Every triangle has at least two cut sites.

### 2. Four anchor hues and the four-leaf chart

If there are at least three leaves, any two sites of S co-occur at some leaf (three distinct 3-subsets of a four-set contain every pair). Hence the four S sites have pairwise distinct high hues in every proper five-coloring: the small target is rainbow in each such coloring by the one-spare hierarchy (or tightness of its original bad lists). When there are four leaves, each 3-subset occurs exactly once. Normalize one high S anchor to 0; the three leaves touching it are p,q,r on its unit circle. Label the other three S anchors to see low pairs {q,r}, {p,r}, {p,q}, respectively. The second common unit neighbor to each pair besides 0 is its vector sum; the distinctness assumption rules out a collapsed antipodal pair. Thus
    S={0,q+r,p+r,p+q},    leaves={p,q,r,p+q+r}.
The fourth leaf p+q+r is the unique point unit from the three nonzero S sites: they are translates/reflections of three distinct noncollinear unit directions. This is a necessary finite-chart parameterization, not a realized complete C. In the induced case two distinct leaves cannot themselves be unit neighbors in a nontrivial connected C, so in that case neither sums nor differences of distinct directions in {p,q,r} have unit norm. That latter distance claim is not made for marked graphs.

### 3. Exactly five blocks: only a six-vertex path survives

If C has exactly five original blocks, the full spare block factor has unselected block sizes summing to 4 (Σ_all(|B|−1)=|C|−1 and selected blocks cover each low once). There is no size-four original block; thus exactly two unselected bridges and three disjoint selected blocks. The two bridges connect the three selected blocks in a chain: each joins distinct selected blocks (otherwise would lie on a cycle), the contracted graph is connected, and there are only two bridges. End selected blocks are terminal and hence themselves bridges. The middle selected block has at most two cut vertices; so it is a bridge or a triangle. In the latter case the two unselected bridges meet different triangle sites (a triangle with two noncuts is excluded). If the middle block is a bridge, the omitted bridges attach either to opposite sites of it (low path P_6), or to the same site, giving a degree-three fork with one one-edge arm and two two-edge arms.

**Fork exclusion.** Let a be the fork center and ℓ the leaf with one-edge arm. Every spare-bearing support is covered by disjoint bridges, so it contains as many vertices of each tree bipartition. Accordingly a permissible loss set has equally many from each side. Each of the two outside high pins of ℓ sees no other low leaf. Among nonleaf sites the only one on the opposite bipartition side from ℓ is a. Hence each such pin must also see a to be nonhelpful (in fact its support would be exactly {a,ℓ}). This is impossible because the two outside high pins are unit-adjacent and would both be adjacent to a and ℓ, which are themselves unit-adjacent: a unit K₄. The argument does not require inducedness.

**Triangle with two length-two arms.** Label the lows by bridges 12,23,56,67 and triangle 345. Let x be an outside high pin of leaf 1. Its attachment D contains 1 and not 7, and is a difference of nested block covers; otherwise x is helpful and in S. If 2 also belongs to D, retain this option. If 2 is retained, the larger cover has bridge 12, so the smaller must select 23 to retain low 2. Thus 3 is also retained, and the larger cover must use triangle 345 (it cannot use 23). The smaller cover cannot use that triangle, so 4 is lost. If 5 were retained then the smaller cover must select bridge 56, hence retain 6; the larger must then select 67 to cover 6 (56 conflicts with its triangle). Since 7 is not lost the smaller would also need 67, conflicting with its 56. Thus 5 is lost. Neither 6 nor 7 can be lost: 7 is excluded from D by the leaf-sharing bound, and if the larger contains 6 while containing triangle 345 it must take 67, which means the smaller must also take 67 to retain 7. Therefore in this case D={1,4,5}. The two outside pins of leaf 1 cannot both see 2 (unit K₄ on the adjacent lows 1,2 and the two unit-adjacent outside highs), so there exists an outside high with D={1,4,5}. By reversal there is another outside high with D={3,4,7}. These are the two distinct outer equilateral apices associated to sides 45 and 34 of the central triangle, since the inner apices are low vertices. Their mutual distance is 2. Both see low 4 and are outside S, giving an uncovered pin edge. Contradiction.

Thus if C has exactly five original blocks it must be the six-vertex path P_6. That case is not excluded here; neither are arbitrary larger cacti. This is structural pruning in an actual geometric critical-witness branch, with unchanged three-component and five-colorable-high hypotheses.

---

## The five-block path P₆ is impossible in the two-thick branch

Keep the hypotheses and conclusions of the terminal-and-five-block pruning: marked-unit Euclidean 7-critical G, exactly three low components, H five-colorable, and two thick pin covers >156. The small component C has a mixed 4-cover S (including all universally helpful singleton highs), every initial high five-coloring leaves C's degree-lists bad, and if C has exactly five original blocks its only remaining candidate is a six-site path P₆. This note eliminates that P₆ candidate by a tiny exact finite enumeration of necessary, not sufficient, incidence data; it neither solves the plane problem nor excludes larger cacti.

### Exhaustive finite abstraction

Number the low path 1 through 6. The full spare block factor consists of the three bridges 12,34,56 (this is the unique matching covering the path). The two other bridges 23,45 have respective hues α,β from the five original high colors, possibly equal, by the bad degree-list block rule. Since all other blocks contain the spare, the occupied original high-color set at every low is the whole five-color palette except α at lows 2,3 and except β at lows 4,5. This describes the high hues exactly, including the fact each required hue is used by precisely one marked pin at that low. At the leaves both have all five high hues.

By the general leaf theorem, four S sites are forced, two (call them A,B) seeing both leaves, one (C) seeing leaf 1 only, one (D) seeing leaf 6 only, where "only" refers to the leaves. No low interior can see both A and B because A,B already have two common unit neighbors at the leaves. Every interior low has four high pins and sees at least two S pins by the pin-cover rule. Thus the interior's incidence with S is exactly one of seven possibilities:
    {C,D}, {A,C}, {A,D}, {B,C}, {B,D}, {A,C,D}, {B,C,D}.
When fixing colors, normalize A,B,C to three distinct original colors 0,1,2 (they co-occur at leaf 1); D differs from A and B, so either uses 2 or, after renaming remaining labels, 3. No earlier assignment for α,β is used; they range over 25 ordered choices.

Every remaining high of H incident with the path lies outside S, so its attachment is not helpful and **must** be a nonempty difference of nested supports each covered by vertex-disjoint original blocks. On a path these supports are empty or unions of disjoint edges among the five consecutive pairs. No outside high can touch both leaves, since all their common high pins are already in S. We compute all such necessary attachment masks by listing the path supports and their nested differences, omitting both-leaf masks. For each original hue independently, take its required low sites and subtract the sites already assigned an S pin of that hue (reject if such an assignment is forbidden or would duplicate a hue at a low). The remaining high sites of that hue partition the remaining low set into disjoint nonempty masks from the list. This is exact because tightness of bad lists implies one pin per required hue, not just at least one. Different high vertices may have identical attachment masks and are counted separately; the enumeration does not impose any extra absence of shared physical sites.

Only now test low-low codegrees: any pair of lows shares at most two distinct unit neighbors total. If their path indices differ by 2, the middle low is already a marked common unit neighbor, leaving a capacity of at most one high rather than two. This necessary bound applies independently of unmarked exact unit distances. No constraints on high-high marked adjacency, within-ring pin geometry beyond previous cover facts, or all-high coloring extension are imposed in the finite check. In particular failure of every candidate under this *relaxation* suffices.

There are 13 low-support masks of disjoint path edges, 13 permissible nonempty loss masks after the leaf filter, 2401 choices of interior anchor supports (7⁴), 680 support-and-color choices admitting the hue partitions, 7396 completions, and ZERO meeting all low-low codegree capacities. Thus P₆ is impossible. In this two-thick branch the small component must have **at least SIX original blocks**. The proof is exact finite incidence enumeration; no numerical solve, optimization status, or nonexistence assertion for a real geometry beyond the specified P₆ is used.

### Standalone replay (standard Python 3)

```python
from itertools import combinations, product
from functools import lru_cache

FULL = 0b111111
ENDS = 0b100001

def mask(vertices):
    return sum(1 << (v-1) for v in vertices)

def path_supports():
    E = [mask((i, i+1)) for i in range(1, 6)]
    results = set()
    for sub in product((0,1), repeat=5):
        M = 0
        for e, take in zip(E, sub):
            if take:
                if M & e:
                    break
                M |= e
        else:
            results.add(M)
    return results

U = path_supports()
LOSS = sorted({A ^ B for A in U for B in U if A != B and (A & B) == B
               and ((A ^ B) & ENDS) != ENDS})

@lru_cache(None)
def partitions(R):
    if not R:
        return ((),)
    w = R & -R
    return tuple((D,) + P for D in LOSS if (D & w) and (D & R) == D
                 for P in partitions(R ^ D))

def mains():
    allowed = [0b1100, 0b0101, 0b1001, 0b0110,
               0b1010, 0b1101, 0b1110]
    choices = compatible_color_choices = completions = survivors = 0
    for local in product(allowed, repeat=4):
        A = [ENDS, ENDS, 1, 32]
        for low, stamp in enumerate(local, 1):
            for j in range(4):
                if (stamp >> j) & 1:
                    A[j] |= 1 << low
        choices += 1
        for tail_color, alpha, beta in product((2,3), range(5), range(5)):
            C = [0, 1, 2, tail_color]
            required = [FULL] * 5
            required[alpha] &= ~mask((2,3))
            required[beta] &= ~mask((4,5))
            for j in range(4):
                color = C[j]
                if (required[color] & A[j]) != A[j]:
                    break
                required[color] ^= A[j]
            else:
                menus = [partitions(R) for R in required]
                if any(not menu for menu in menus):
                    continue
                compatible_color_choices += 1
                for outside in product(*menus):
                    completions += 1
                    attachments = A + [D for P in outside for D in P]
                    for i,j in combinations(range(6), 2):
                        bits = (1 << i) | (1 << j)
                        count = sum((D & bits) == bits for D in attachments)
                        if count > 2 - (j-i == 2):
                            break
                    else:
                        survivors += 1
    print(choices, compatible_color_choices, completions, survivors)
    assert len(U) == 13
    assert len(LOSS) == 13
    assert (choices, compatible_color_choices, completions, survivors) == (2401, 680, 7396, 0)

if __name__ == "__main__":
    mains()
```

---

## Four leaves and six blocks are impossible in the two-thick small component

Same marked-unit Euclidean 7-critical setup as the small-supplier branch: exactly three low components and high graph H five-colorable; two pin covers exceed 156. The small component C has ≤30 sites, a mixed pin cover S of size four containing each helpful high singleton, and unique full spare block factor. Prior lemmas show every terminal block is a bridge, every low leaf sees exactly three of S, these triples are distinct, and no outside high (outside S) sees two leaves. At each leaf its two outside high pins have a marked unit edge. We use “helpful” in the spare-list sense: a high attachment that cannot occur as a nonempty difference of nested vertex sets each covered by vertex-disjoint original blocks is necessarily in S. The P₆ exclusion already requires at least six original blocks.

### 1. An adjacent-pendant obstruction

Suppose a triangle block has distinct vertices a,b each belonging to exactly two original low blocks: their triangle and individual terminal bridges {a,ℓ_a},{b,ℓ_b}. Such a pair of pendants is impossible here. Take an outside high pin x of ℓ_a. It does not see ℓ_b. Its attachment D must be a nested-support difference (otherwise helpful in S). If a were retained, the larger block cover must select bridge {a,ℓ_a} to cover lost leaf ℓ_a, and the smaller must use the triangle to cover retained a. Hence b is retained both ways. Since the larger cannot use the triangle (it conflicts at a), it must use {b,ℓ_b} to cover b. Leaf ℓ_b is not lost, so the smaller must also use {b,ℓ_b}, which conflicts with its triangle. Thus a itself belongs to D. Both outside high pins of ℓ_a would therefore see a and ℓ_a and be adjacent to each other. Along with the adjacent lows a,ℓ_a this is a unit K₄, impossible. This proof does not require inducedness.

### 2. The four-leaf branch collapses

If C has four low leaves, their triples in S are the four distinct triples. Every pair in S already has two common low neighbors among the leaves. Consequently a nonleaf low can see at most one S site. A low of internal degree two has four high pins and needs at least two in any pin cover, so no such low exists in this branch.

Each odd-cycle block was previously restricted to a triangle or a pentagon with four cut sites and one noncut. The latter has an internal-degree-two noncut and is impossible. Every triangle now has three cut sites, so its block node has degree three in the block-cut tree. Any cut node of degree two must touch a triangle: otherwise its two blocks are bridges and its low vertex has internal degree two.

The block-cut tree has four leaves, giving total excess Σ(degree−2) over branching nodes equal to two. Classify the number of triangles.

- With none, C is a tree with four leaves and no degree-two site. It is either a star with one degree-four site or two degree-three sites joined, with leaves at them. Each has two terminal bridges sharing a cut vertex. All terminal blocks must belong to the full block factor (their noncut leaves need coverage), so this is impossible.
- With one triangle, the remaining branching node is a degree-three cut node. If it lies on the triangle, its two other blocks must be terminal bridges: any further intermediate cut would have degree two and both its blocks bridges. If it lies off the triangle, it is one bridge away via a triangle cut site (again there is no bridge-only cut of degree two in between); its other two arms are terminal bridges for the same reason. Both cases have two forced terminal bridges at one cut, impossible.
- With two triangles, all cut nodes have degree two. The triangles either share one cut or are joined by a single bridge: a longer chain would have a bridge-only cut of degree two. Each of the two other sites on each triangle supports a terminal bridge immediately (no branch or additional triangle remains). If they share a cut, all four terminal bridges are selected, neither triangle can be selected, and the common cut is uncovered. If the triangles are disjoint and joined by a bridge, each has the forbidden pair of adjacent pendants from Part 1. More triangles would exceed the branching budget.

Thus C has exactly two or three low leaves, and its only odd-cycle blocks are triangles. Each triangle has at least two cut vertices; at most one can have three because the block-cut branching budget is now at most one.

### 3. Parity, and the six-block exclusion

When the block-cut tree has two leaves it is a path. Its blocks strictly alternate between selected and unselected in the full spare block factor: every intervening cut belongs to exactly its two consecutive blocks and must be covered once. Both terminal blocks are selected, so the total number of original blocks is odd.

With three leaves the block-cut tree has a unique degree-three node.
- If it is a cut node, exactly one of its three adjacent blocks is selected. Along each arm the block statuses alternate, ending at a selected terminal block; the arm starting selected has odd block length, and the two starting omitted have even length. The total number of blocks is odd.
- If the branching node is a block, it is a triangle with three cut sites. If it is selected, each of its three arms starts omitted and ends selected, so their lengths are all even and the total count (including the center triangle) is odd. If it is omitted, arms start and end selected, all their lengths are odd, and the total is even.

Therefore an even block count requires three leaves and an omitted central triangle with three arms of odd positive block lengths. Six blocks then requires lengths 1,1,3. The two length-one arms are terminal bridges attached to distinct sites of the central triangle, each such site belonging only to that bridge and the triangle. This is exactly the impossible pair of adjacent pendants in Part 1.

The small component now needs at least SEVEN original blocks, has two or three low leaves, and has only triangle cycle blocks. Shapes with at least seven blocks and the branches with fewer than two thick suppliers remain; no entire graph or plane six-colorability result is asserted.
