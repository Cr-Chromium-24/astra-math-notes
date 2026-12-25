# Minimum-three simple exact-five sources have at least FIVE five-plus rim switches

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Exact extension of the preceding ≥4 switch theorem, excluding every exactly-four five-plus placement. No claim of an unrestricted plane solution.

## 1. Setting and theorem

Use precisely the assumptions and prior results in 'simple5-min3-atleast4-switches.md'. Let p be a simple exact-five source with exactly three compressed centered balanced runs. Its unit circle has three alternating saturated B arcs and three singleton missing-hue M arcs, each of length60°, between six regular-hexagon true switch vertices q_0,...,q_5, indexed so B edges are 0,2,4. Each switch supports its adjacent B pair and M. The outward-wedge argument in the previous manuscript shows EVERY switch support is ≥4, and the verified exact zero/one/two/three fiveplus placement compiler shows at least four fiveplus switches.

We now exclude EXACTLY FOUR fiveplus switches, proving that at least FIVE of the six regular-hex switch sites must be fiveplus. The test allows both full simple and exact-five simple or repeated high switches, with the checked degree-normalized sector property. It is independent of any additional graph-wide assumption that the fiveplus switch sites themselves are minimal simple sources.

## 2. Exact four-high placement representatives

The B/M-preserving dihedral group consists of rotations of the indices by 0,2,4 and reflection i→1−i modulo six (and their compositions). Exactly-four high subsets correspond by complement to unordered pairs of exact-four low switches. Pair classes, as explicitly enumerated in the previous two-high compiler, are:
    same B edge (3 pairs),
    adjacent M edge (3 pairs),
    minor angular index gap2 (6 pairs),
    opposite (3 pairs).
The complement of a group orbit is a group orbit. Four-high representatives are thus:
         HIGH        low complement
       [2,3,4,5]       [0,1] same B
       [0,3,4,5]       [1,2] adjacent M
       [1,3,4,5]       [0,2] gap2
       [1,2,4,5]       [0,3] opposite
The orbit sizes3+3+6+3 exhaust all 15 possible four-high placements. In particular the first two representatives are precisely the two four-CONSECUTIVE high placements up to symmetry. The third/fourth include all nonconsecutive ones.

## 3. Necessary compiler unchanged

Use the exact sign/cyclic-sample compiler of the preceding ≥4 manuscript with this set HIGH. The normalization and sampling argument applies without modification to any number of high switch vertices:
- source p hue names 0..4, missing M=5. Relabel the first ordered B pair to (0,1); the other two ordered pairs are independently distinct-label pairs, 20 choices each, 400 triples.
- at a high switch choose exact5 support (M, its two adjacent B labels and any two of the remaining three source hues), or full; at each low switch choose exact4 palette (M, B pair and any one extra source hue). All switches high≥4 by the earlier outward-wedge argument.
- enumerate all synchronized common-hue near sets along the six rim unit edges, imposing only the checked actual chord-side constraints: a B edge has both actual source pair labels NEAR and M FAR; M edge has M NEAR and any common actual exterior B-half-arc hues FAR. Along each p edge the inside/outside source B labels fix NEAR/FAR; every extra supported source hue gets an independent enumerated bit. No p-edge sign assigned to missing M.
- at each q_i six strict positive directional sign cells relative (p,prev,next), along with four actual p-circle-side samples at its two tangent crossings, must admit a cyclic sampled sequence with each hue in at most one run. For an actually repeated high q_i, choose each of six strict-cell sample rays avoiding all limiting sector boundary rays, so these sample hues are from positive sectors, never the repeated zero-opening cusp. The opposite two p-rim tangent sample groups have disjoint label sets ({A,B} vs {M,M}), so a sampled repeated hue cannot occur in both groups, and any occurrence inside one group is contiguous. Thus the same sample-run requirement is necessary even at a repeated exact-five q_i. The proof in the preceding theorem selects these actual samples simultaneously on one sufficiently small centered circle and uses only sound fixed sign constraints.
- central p has twelve strict sign cells with NEAR sets 01,012,12,123,23,234,34,345,45,450,50,501. Each must admit an actual source hue compatible with every shared q_i sign; every source hue p supports must have at least one compatible strict cell. This coverage requirement is necessary independently of p's sampled cyclic order.

All choices retained are necessary-state relaxations. We do not impose extra geometric conditions, reciprocity, exact-four port orientation, or that any local surviving assignment can be realized by an actual map.

The same early mask pruning as in the three-high extension applies. Initially all five source hues are possible in each central cell. Whenever a local transition determines q_i's support list and its p-edge bits, remove a source hue from a cell mask ONLY if that hue is supported at q_i and its sign to q_i conflicts with the cell. No constraint is imposed from an unassigned vertex, an absent hue, or an unknown sign. Empty cell masks or a supported source hue no longer allowed in any cell are exact monotone contradictions. At the cyclic seam the last q_0 sign assignment is tested identically. All complete candidates would then be tested by the original central sample word CSP; none survive mask coverage in the four placement tests.

## 4. Exact replay and conclusion

Standalone JavaScript 'verify-simple5-min3-atleast5-csp.js' implements these integer finite loops and the monotone central masks. It memoizes local q_i tests using only their actual inputs (B pair and parity, support tuple, previous and next common-hue/near-sign sets), so this changes computation time but no sign choices. All complete candidate bits and placements are enumerated unless an already necessary mask constraint fails. The verifier asserts zero coverage survivors and checks the following counts for 400 ordered B triples in each case:
     HIGH rep       partial seam cycles      complete coverage cycles    central survivors      mask prunes
     [2,3,4,5]              0                           0                        0                  796068
     [0,3,4,5]           2598                           0                        0                 1769778
     [1,3,4,5]            144                           0                        0                 1042200
     [1,2,4,5]              0                           0                        0                 1096878
As before a "partial seam cycle" has compatible six rim edge states, retained p sign bits for q_1,...,q_5 and at least one locally viable q_0 seam bit; every such final assignment fails central mask coverage. A prune counts a partial branch extension or seam choice rejected by the masks, not a full rim configuration. No numerical geometry or approximate solver used.

Thus every exactly-four placement is impossible. Combining with ≥4 prior theorem yields at least FIVE distinct fiveplus SWITCH neighbors for every simple exact-five source emitting exactly three compressed balanced runs. This also independently excludes the previously proposed four-consecutive minimal-only ladder placements as a necessary local configuration at any such p (without using the wider ladder palette-transfer proof).

Every simple exact-five site with at most FOUR fiveplus unit neighbors must therefore emit at least FOUR compressed runs. No claim yet about whether exactly five high switches are feasible, or that this neighbor restriction alone contradicts all joint high-support maps. The result remains scoped to the prepared regular-map class.


**Status of this intermediate result.** These arguments form the analytic and finite progression culminating in [exclusion of every simple exact-five three-run source](all-exact5-four-compressed-runs.md). The more limited conclusion is retained for reproducibility and as a record of the conditional geometric mechanism, not as separate priority for the stronger theorem.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. These conclusions are scoped to the stated jointly prepared regular-map model.
