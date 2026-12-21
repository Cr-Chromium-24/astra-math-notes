# Exactly two high cores exclude all sole odd low components in the both-leafless branch

*AI-assisted research note; independently checked, not peer-reviewed.*

**Theorem.** Let G be a finite seven-vertex-critical graph drawn on distinct planar sites, every marked edge unit (unmarked geometric unit pairs are allowed). Suppose its degree-six graph has exactly two leafless components C,D and the induced high graph has exactly two induced six-vertex-critical cores. Neither low component can be a sole odd cycle. In particular the two-sole-pentagons configuration is impossible. Both components are multiblock and each has a terminal triangle. If one has a long terminal odd block, it is a pentagon, that side has exactly two terminal blocks (the pentagon and a triangle), and the other side has exactly two terminal triangles and exactly four rich lows. In this last branch exactly ten rich lows occur in total.

Dependencies already audited: the degree-six Gallai cactus and whole-block bad-list cover, the physical bound of at most two distinct failed independent comparison triples for two high cores, the four-pin special-hub count, prior singleton exclusion, and the ten-rich/18-low bound in the both-leafless case. No computer search is used.

## 1. Generalized partial-site packing

Fix a rich low on D, with its four marked high pins B. For each odd block W in C, let U_W be any specified collection of its non-cut vertices. A high pin w is partial for U_W if it is marked-adjacent to some but not all of U_W. The audited whole-block comparison applies verbatim to this arbitrary U_W, not just the four-consecutive and triangle choices: before adding w to a candidate hue c, the touched non-cut low forces W into the bad c-availability block cover; afterward c is lost at that low and W must be excluded. An untouched non-cut low of U_W still has c and cannot be covered. A repeat makes C extend immediately; the recolored opposite pair already makes D extend in both comparisons. Thus every geometrically independent triple P∪{w}, where P⊂B is a nonunit pair and w∉B is partial, fails the same comparison test as in the audited notes.

For a partial site w outside B, either it can be compared against such a pair P, or it is one of the at most two geometric special hubs that hit every nonunit pair of B. Each fixed physical failed triple contributes at most one possible exceptional exterior site (if the triple has exactly two points inside B, its unique point outside). Therefore the set X of all sites partial for AT LEAST ONE of the selected U_W, even over multiple blocks, obeys

    X ⊆ B ∪ Hub(B) ∪ Exterior(B),     |X| ≤ 4+2+2 = 8.          (1)

This union statement uses the SAME two physical failed triples for all choices of W and U_W. The marked definition of partial and the geometric definition of hub are intentionally distinct.

## 2. A sole odd cycle exceeds the eight-site budget by one pair incidence

Suppose C is a sole odd cycle with odd length ℓ≥3. All ℓ degree-six vertices have four marked high pins, and all count as non-cut. Choose U_W to be the entire cycle. A universal marked high neighbor cannot exist: viewed from it, the cycle's distinct lows lie on its unit circle, and every marked low edge advances by ±π/3. A closed sequence of odd length cannot make net angular step divisible by 6. Thus X contains every high pin attached to the cycle, and there are exactly 4ℓ incidences between its lows and X.

For w∈X let d_w count its marked low neighbors on the cycle. The pair-incidence sum M=Σ_w binom(d_w,2) counts marked common-high-neighbor incidences of unordered low pairs. Write m=(ℓ−1)/2. For every integer d, binom(d,2)≥m d−m(m+1)/2, because the difference is (d−m)(d−m−1)/2≥0. Padding X to eight sites with d=0 if useful, or using (1) directly, gives

    M ≥ 4mℓ − 4m(m+1) = 4m² = (ℓ−1)².

By two-circle geometry, two distinct low sites have at most two geometric common unit neighbors. For each cyclic two-step pair the intervening cycle low already occupies one of those sites, so there is room for at most one marked common high. There are exactly ℓ distinct unordered cyclic two-step pairs: a duplication from reversal would require ℓ to divide 4, impossible for odd ℓ≥3. This includes ℓ=3, where all pairs have a middle low. Therefore

    M ≤ 2 binom(ℓ,2) − ℓ = ℓ(ℓ−2) = (ℓ−1)²−1,

a contradiction. The proof does not require that the geometric unit pairs of G are induced.

## 3. Consequences and a residual saturation constraint

A multiblock leafless low cactus has at least two terminal blocks, all odd cycles (a terminal bridge would give a leaf). A terminal odd block of length ℓ has ℓ−1 distinct rich non-cut vertices, and those contributions are disjoint across terminal blocks. Thus both components have at least four rich lows. If either lacked a terminal triangle, two long terminal cycles would contribute at least eight rich lows there, for at least twelve combined, contrary to the audited cap ten. If either one has any long terminal cycle, its contribution is at least four in addition to at least two from another terminal block, and the opposite component contributes at least four. Equality is forced. Hence the long terminal block is a pentagon, the other terminal block on that side is a triangle, and the opposite side has exactly two terminal triangles with no additional rich vertices. The [companion note](two-high-cores-partial-seven-terminal-triangles.md) excludes this hypothetical pentagon branch as well.

The whole-union bound (1) applies to the two or more terminal blocks on either side. The six singles for each terminal triangle (the earlier common-high result) in particular overlap in at least four if they come from two such blocks in the same component.

There is a sharper consequence when this union X has size eight: for every opposing rich B, all four B pins and both special hubs belong to X, and two **distinct** exterior pins of X come from the two physical failed triples. The latter two triples each contain their tested pair in B. If the global triples shared a pair, observing both exterior sites as distinct would force B to contain that shared pair: the only alternatives placing two sites of each into B are to place exactly one shared site and both exclusive sites (making the unchosen shared site the exterior pin for both), or to place no shared site (impossible as each triple then has only one available site). A fixed common pair can occur on at most two opposite rich centers, whereas the opposite multiblock cactus has at least four. Consequently in the |X|=8 branch the two physical failed triples share at most one site. In particular every opposing rich ring uses two distinct supporting pairs. If the triples share exactly one site s, every such rich ring must contain s: if it did not, each triple would have to use its two non-s sites, so the exterior site would be s for both. In that subbranch, all opposing rich centers lie on the one unit circle centered at s.

This rules out sole cycles under the stated hypotheses, not all both-leafless configurations or ordinary planar six-colorability.

Proof dependencies: [leafless menu](two-high-cores-leafless-menu.md) and [eighteen-site bound](two-high-cores-leafless-eighteen.md).
