# Four high cores: stronger singleton branch exclusions and the residual leaf geometry

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

**Scope and results.** This is a companion to [two-source-prescription-singleton-four-cores.md](two-source-prescription-singleton-four-cores.md). Let G be a finite seven-vertex-critical marked planar unit-distance graph with exactly two nonempty degree-six components C,D, where D is a singleton. Its high graph H is six-chromatic by the earlier audited two-component result. The preceding manuscript excludes t≤3 induced high six-critical cores. Here assume exactly t=4. We prove:

1. C cannot itself be a singleton. Thus two singleton low components force at least FIVE distinct induced high six-critical cores.
2. C cannot have a terminal or sole odd block. In particular C cannot be nontrivial and leafless. Thus a singleton opposite a nontrivial leafless cactus also forces at least five high cores.
3. Every leaf in the remaining C must have exactly two high pins in the six-pin ring of D, and those two must be marked adjacent (geometric unit distance). Its distance from D's center is exactly sqrt(3). C has between two and four leaves, all terminal blocks are bridges, and neither a lone bridge nor a three-vertex path is possible. A degree-two parent of a leaf has exactly one high pin from D's ring and lies at twice that pin's direction from D. Two leaves sharing their parent cannot share any pin of D's ring.

These follow from new geometric restrictions: at most FOUR eligible physical source pairs in all of C, every such pair has separation less than sqrt(3), and every eligible high pin is outside all four cores. We do not yet exclude the remaining leafful structures. All core counts are for distinct induced vertex-critical sets, not disjoint cores. Omitted geometric unit edges are allowed throughout.

Dependencies: source-color prescription and bad degree-list block palettes in the preceding manuscript; sufficient independent-transversal sizes M_3=6, M_4=11; six-critical lower bounds v_6≥42,e_6≥182 (de Grey–Parts [arXiv:2303.14714](https://arxiv.org/abs/2303.14714) p.3, previously verified); the audited one-/two-ring offsite lower bounds from [ring-deficits-three-four-core-packing.md](ring-deficits-three-four-core-packing.md); and the vector base-degree deficit from [two-circle-vector-far-close-extension.md](two-circle-vector-far-close-extension.md). All new estimates and exclusions below are analytic.

Notation: write D={d}, and B=N_H(d) for its six distinct marked high neighbors, all geometrically unit from d. For any low vertex v of C let T_v be its marked high-pin set. Define an **eligible pair** to be a geometrically nonunit pair P⊂T_v−B for at least one such v. These are unordered physical two-site sets, regardless of how many low vertices witness them. Call a low vertex eligible-rich when it has at least three high pins outside B.

## 1. Sharpening the single-ring offsite bound to 29

We first prove an elementary graph estimate for any finite n-vertex graph with at most two common neighbors per pair of distinct vertices. For each v let c_v=binom(deg(v),2). Let D_2 be the number of unordered vertex pairs with exactly two common neighbors, and D_1 the number with exactly one. Then W=Σ_v c_v=2D_2+D_1, and W−D_2≤binom(n,2).

The number of neighbor pairs of a fixed v that have a second common neighbor w besides v is at most min(c_v,n−1): each such pair has uniquely specified w and two different neighbor pairs cannot give the same w, since v,w would then have at least three distinct common neighbors. Summing these counts over v gives exactly 2D_2, so 2D_2≤Σ_v min(c_v,n−1). Consequently

    Σ_v [c_v + max(0,c_v−(n−1))]
    = 2W−Σ_v min(c_v,n−1)
    ≤ 2W−2D_2
    ≤ n(n−1).                                            (1)

For n=28, a graph with 109 edges has total degree 218. The integer function f(k)=binom(k,2)+max(0,binom(k,2)−27) is discretely convex: its consecutive differences are nondecreasing, as is seen by the convex nondecreasing positive-part composition, or directly at the threshold between k=7 and k=8. Hence the minimum at fixed total degree is at balanced integer degrees: six degrees 7 and twenty-two degrees 8. Their f-sum is

    6·21 + 22·29 = 764 > 28·27 = 756.

This violates (1). More edges are ruled out by deleting arbitrary edges down to 109 (the common-neighbor bound persists), and smaller n by padding isolated vertices to 28. Every at-most-28-site marked unit graph therefore has at most 108 edges.

Now take a six-critical core Q with a fixed omitted center p and e≤28 vertices off its geometric unit circle. The audited ring deficit gives
    
    3|X|+ceil(|X|/6) ≤ 2e,

where X is the set on the circle: all its marked internal components are angular hexagons or paths; a full six-cycle requires a degree excess above five. Thus |X|≤17 (18 would require 57>56). The ring edges number at most |X|, and off-sites have at most two contacts each to the ring. Hence the total edges of Q are at most

    17 + 2·28 + 108 = 181,

contrary to e_6≥182. We have proved at least **29 vertices off any single unit circle whose center is outside a six-critical core**. This small numerical improvement is used below to separate all distinct eligible-pair assignments; it is not an independent six-color obstruction.

## 2. At most four eligible physical pairs, and their distance restriction

For any eligible pair P, q=4 cores avoid P. Indeed if even one core met P, q≤3 and the preceding source prescription with forbidden set Z=B (size six) would give P its own hue while omitting that hue from B. The corresponding low v has a high repeat, and d has six high pins using at most five colors, so both low components extend. This contradicts χ(G)=7.

For the same reason there cannot be an independent transversal of the four cores outside N_H(P)∪B: one can adjoin P, which is outside that support and independent of every site outside its open marked neighborhood, and then use the sixth-hue construction. Consequently for every eligible P some induced six-critical core Q (which avoids P) has

    |V(Q) − (N_H(P)∪B)| ≤ M_4−1 = 10.                   (2)

Assign one such core to each eligible pair. Geometrically its vertices lie on the two unit circles about P, or in B, or in at most ten additional exceptional sites. All its centers in P are omitted.

Two distinct eligible P,P' assigned the same Q cannot be disjoint: intersect their two-ring covers. Outside B and the at most twenty additional exceptions, every Q vertex lies on one circle of P and one of P', at most eight physical intersections in total. This gives |V(Q)|≤6+20+8=34<v_6. If P,P' share exactly one pin a, the same cover comparison shows at most 6+20+2=28 Q vertices outside the single circle centered at a, because outside the common circle the two different remaining circles have at most two intersections. This center a is outside Q. It contradicts the 29-offsite bound of §1. Thus each assigned core receives at most one physical eligible pair, and there are at most four such pairs globally.

Each eligible P={a,b} additionally satisfies |a−b|<sqrt(3). To prove this, assume instead s=|a−b|≥sqrt(3). The two pins lie on the geometric unit circle of the same low center v, so s≤2. Let Q be any core avoiding P, and write X for the assigned two-ring base union in Q, E for its off-sites, x=|X|, e=|E|. The earlier proved vector inequality for two rings with omitted centers and s≤3 states

    s x/3 ≤ Σ_{z∈X}(4−d_X(z)).

Since every Q vertex has degree at least five, and each off-site has at most four contacts to the two assigned rings, this implies

    (1+s/3)x ≤ 4e,     edges(X) ≤ (2−s/6)x.             (3)

Suppose e≤16. Then x≤64/(1+sqrt(3)/3)<41, so x≤40. Also edges(X)≤floor[(2−sqrt(3)/6)·40]=68. The off-to-base edge count is at most 64. For the off-sites, the elementary two-common-neighbor edge inequality 4m²−2mn≤2n²(n−1) (Cauchy on Σ degree(degree−1)) gives at most 48 edges when n≤16: pad to 16, and m=49 would give 4·49²−32·49=8036>7680. Larger m cannot occur either (or delete edges to 49). Hence Q has at most 68+64+48=180 edges, contradiction. (For completeness, 64/(1+sqrt(3)/3)<41 follows from sqrt(3)>69/41; and 40(2−sqrt(3)/6)<69 from sqrt(3)>33/20.)

Thus every core avoiding an eligible P with s≥sqrt(3) has at least 17 geometric off-sites, hence at least 17 outside the marked N_H(P). After excluding all six B pins, every remaining core candidate set would have at least 11=M_4 sites, yielding the independent transversal that extends both low components. This contradiction proves the desired strict distance restriction.

Inside T_v−B, any geometric unit path of two edges on three distinct pins must have the opposite endpoints at separation sqrt(3): the two neighbors of its middle pin are at angular steps +60 and −60 on the unit ring about v. They would be an eligible nonunit pair, contradicting the restriction. Accordingly the geometric unit graph on T_v−B is a matching (maximum degree one). In particular:
- Any three outside pins contain two intersecting eligible pairs, and each outside pin among three or more has a nonunit partner.
- If there are k≥3 outside pins, their eligible pair count is at least binom(k,2)−floor(k/2), giving at least two for k=3, four for k=4, eight for k=5.
- Every eligible-rich low's outside pins avoid all high critical cores, because each is in an eligible pair and every eligible pair avoids all four.
- Distinct low centers share at most one physical eligible pair, by circle intersection, and each physical pair occurs at at most two low centers by geometric common-neighbor codegree. Thus there are at most four eligible-rich lows in all of C.

These statements remain valid for a geometric unit edge omitted by the marked graph, since eligible pairs were defined by actual geometric nonunit separation.

## 3. A core containing at least five B pins; exclusion of two singletons

If one eligible pair exists, (2) and the earlier 15-offsite two-ring bound imply its assigned Q contains at least five members of B: certainly |V(Q)−N_H(P)|≥15, whereas at most ten of this set may be outside B. Fix such a Q_B whenever eligible pairs exist.

If C is a singleton with six high neighbors B', at most two are in B, so at least four are outside B. Every one of these has a geometrically nonunit partner among the others (a unit ring has geometric maximum degree two), and their pairs are eligible. Interchanging D and C in the same source-color prescription gives the symmetric property: each of the at least four pins B−B' avoids ALL four cores. Indeed each has a nonunit partner outside B' and such a pair could not meet a core, or its source hue could forbid B' and make both low singletons extend. Thus every core contains at most two B pins. But an eligible pair on B' forces Q_B with at least five B pins, contradiction. This proves the first five-core theorem.

## 4. No terminal or sole odd block can occur in C

For any sole or terminal odd block W of C let U be its noncut low vertices. Each has exactly four marked high pins T_u. The uniform B-incidence proof of the preceding manuscript applies to such a block irrespective of whether C also has leaves: for noncut u,v∈U, a B pin touching u but not v could be paired nonunit with another B pin outside T_v. Source prescription q≤4 allows avoiding all four T_v pins while repeating on D; then the two noncut lists differ in availability of the source hue, contradicting the identical block palettes required if C were not list-colorable. Hence T_u∩B is independent of u in U, and has size at most one. For at least three noncut vertices this is the unit-codegree bound; for exactly two (terminal triangle) the third low vertex consumes one of their two possible geometric common apices.

If that shared B set is empty, any two noncut vertices each have four outside pins, hence each has at least four eligible pairs by §2. Their eligible pair families can share at most one physical pair, so their union has at least seven, contradicting the global four-pair cap. Thus they share exactly one B pin b, and each has three outside pins and at least two eligible pairs. Distinct noncuts in this block cannot share an eligible pair, since together with b it would give them three distinct geometric common unit neighbors. Therefore 2|U|≤4 and |U|≤2. A sole odd block has at least three noncut vertices, already impossible. A terminal odd block must thus be a triangle with exactly two noncut tips u,v.

For these tips their outside pin triples A_u=T_u−B, A_v=T_v−B are disjoint: the common high b and the third low of the triangle are already the two distinct geometric common apices of u and v. Their eligible pair families are disjoint and each has size at least two, exhausting all four eligible pairs. Thus each family has exactly two pairs on its respective triple, and these pairs intersect.

There cannot be ANY further eligible-rich low w in C: its at least three outside pins yield two intersecting eligible pairs by §2. The global palette of four eligible pairs is partitioned into the two tip families on disjoint outside triples. Two intersecting pairs of w must both come from the same tip family, so their union is that tip's entire three-site outside triple. Those three sites would be geometric common unit neighbors of w and the distinct tip, impossible. But a finite non-sole Gallai cactus with a terminal odd block has another terminal block (the block-cut incidence tree has at least two leaf blocks). If this other terminal block is a bridge, its leaf has five high pins, at most two in B, hence is eligible-rich. If it is odd, its noncut vertices have four high pins, at most one in B by the same uniformity argument, hence also eligible-rich. These vertices are distinct from the original noncuts. Either contradicts the absence of any further eligible-rich low.

Consequently C has no terminal or sole odd block. In particular a nonsingleton leafless cactus is impossible, since a nonsingleton Gallai cactus must have a sole block or terminal blocks, and any sole or terminal bridge has a low leaf. This proves the second stated five-core theorem.

## 5. The surviving leafful structure

For t=4 the opposite C is now nonsingleton and has only terminal bridges, so it has at least two leaves. Every leaf has five high pins and at most two in B, giving at least three outside pins and hence eligible-rich status. The total eligible-rich count from §2 gives at most four leaves. If any leaf had at least four outside pins, it would already use at least four eligible pairs. A distinct leaf supplies at least two eligible pairs, at most one shared with the first, contradicting the total cap. Thus every leaf has exactly three outside pins and exactly two B pins. The latter two must form a marked edge of H: if they were marked independent, §1 of the preceding manuscript with this source pair and empty forbidden set would make them monochromatic for q≤4, giving repeats simultaneously at d and the leaf. In particular they are geometrically unit-separated, and the leaf is their other common geometric unit apex, distinct from d. Its distance from d is then sqrt(3).

A leaf gives an eligible pair, so the core Q_B containing at least five B pins from §3 exists. For every leaf v with low parent u, the B pins at u are a subset of B pins at v. Otherwise pick b∈(B∩T_u)−T_v. There are at least four B pins outside T_v, so choose a geometrically nonunit partner b' there (only two unit neighbors of b on B). The source pair {b,b'} meets Q_B: it has two distinct members of B and at most one B pin can be outside Q_B. Hence q≤3. Prescribe its hue while avoiding T_v (five forbidden pins). D gets a repeat. The hue is available at leaf v, but unavailable at u because b is a marked high pin at u. If C were uncolorable, the degree-sized list at v, which has size one, is exactly the palette of bridge vu, and that palette is part of the list at u. This contradicts availability at v but not at u. Thus C would color, impossible, proving the subset condition.

In particular C cannot be just a bridge, since opposite directions of the subset condition would make both leaves share their two B pins, whereas d and two distinct leaves cannot be three common neighbors of those two pins.

If a parent u of a leaf v has low degree two, it has four high pins and at most one B pin: it cannot share both B pins of v, since d and v already give two common low apices. If u had no B pin, it would supply at least four eligible pairs, while its distinct leaf supplies at least two, with at most one shared, exceeding the four-pair cap. Thus it has exactly one B pin b, shared with v. Write c for v's other B pin. Translating d to the origin, the geometric apex relation gives v=b+c. The two intersections of the unit circles about b and v are c and 2b: c is unit from b (the B pair is adjacent) and from v, and 2b is the reflected second apex. They are distinct since 2b is not on the unit circle about d. As u is a low site distinct from the high pin c, it must be 2b (in general 2b−d before translation).

Finally no two leaves v,w having a common parent can share a B pin. If they did, their B pairs are distinct (the two common low apices of a B pair already include d), so their union contains three B pins. The remaining three B pins include a geometrically nonunit pair P, which necessarily meets Q_B. It is disjoint from T_v∪T_w, a union of at most nine high pins because both leaves share that B pin. Thus q≤3 and the source prescription can forbid all of T_v∪T_w while repeating on D. In any hypothetical uncolorable assignment C's two leaf lists must each be the singleton source hue, but their two distinct incident bridges meet at the common parent. Their fixed palette sets at that parent must be disjoint under the bad degree-list characterization, contradiction. This proves the stated restriction. If C were a three-vertex path, its two leaves share a degree-two parent, which must have a B pin shared with both by the subset condition and the degree-two-parent result; impossible.

The nontrivial leafful case beyond these restrictions remains open. The present results only improve the necessary structure of a hypothetical finite seven-critical witness with one singleton low component, not the full planar chromatic number.
