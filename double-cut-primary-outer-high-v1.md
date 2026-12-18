# Neither original parent is the mixed end of a three-list five-primary with a double cut

Frozen necessary-row candidate for independent audit. Use exactly the fixed ordinary/binary/witnessed-triple terminal sample and no-four–five component of [the audited double-cut spanning theorem](three-list-five-primary-double-cut-spans-v1.md). Thus A and B are strict unequal five-sites, W is a common unit neighbor of exact five-order with a third list, and at least one original strict parent gives W two true cuts. **The other common neighbors of AW and BW are both high.** In particular neither AW nor BW is mixed. The same-D mixed edge supplied by the audited spanning high-run argument therefore has a different endpoint E. This does not ban any high list of E, prove that the exterior mixed edge is double-private, or apply to full W, a repeated five-list, or two single-cut parents.

## 1. Geometry imported from the audited proofs

Use [the identical-pair row proof](identical-primary-cut-single-side-v1.md) §§1–2 for the strict-source profiles, true-cut branch signs, W's full quadrant cover, and generic shifted rows at A,B,W. These constraints were proved as geometric necessities independently of the identical-pair assumption. The proof uses the audited true-cut incidence [contact charge, §1](two-strict-parents-primary-contact-charge-v1.md) and [local triangle-free no masking](triangle-free-robust-rim-no-masking-v1.md). At a two-cut comparison the cuts are disjoint, by the audited double-cut spanning theorem §1; one of the comparisons must have two cuts.

That spanning theorem gives a spanning active path at W. Since W is matched with an unequal five-neighbor and no four-neighbor, the [robust Hamilton theorem](five-cut-hamiltonian.md) puts its active graph inside a complementary five-cycle. Thus the active graph at W is exactly a four-edge spanning path or a five-cycle. The [spanning central-triple exclusion](five-path-2-triples.md) applies in this same sample: each generic W-row slot is a sender (carries W's missing hue) or an exact active pair of W. Its first rule omits no allowable sender extras.

For the slot of a parent row approaching W, refine the earlier full-side constraint at W as follows. Write W=0 and the actual arm endpoint at parent X as p. For a cut arm from p on Γ_W with tangent v, a retained hue on the arm has at W a known full closed side relative to Γ_X. If inside, a genuine sequence in the putative tangent direction −v would be strictly nearer than one to p and strictly farther than one to a fixed interior q of the arm (q·v>0). If outside, +v similarly gives the strict reverse signs. This strictly straddles the connected arm, so the indicated tangent direction is forbidden; approximation by genuine points gives the exclusion for full limiting directions. This is the audited [endpoint comparison, §2](strict-edge-retaining-primary-matching-v3.md) inside its local hypotheses, applied to any true cut. By compactness the hue is absent on the short branch approaching W in that forbidden tangent direction. Geometrically the sign of v toward the other strict parent Z is the same when measured at X or W: v·(Z−X)=v·(Z−W), because v is perpendicular to X−W. Thus when the actual arm has branch sign s toward Z at X, its W hue with role inside relative to Γ_X can remain only in branch s of Γ_X at W; a hue with outside role can remain only in the opposite branch. This is a necessary exclusion, not an assertion that the remaining tangent occurs. No reverse full support at a strict source from the true components there is used.

## 2. Assume a low exterior L and add a fourth row

Normalize A=0, B=e₀, W=e₆₀, and test L=e₁₂₀, the other common neighbor of A,W. Relabel/exchange the parents to test the other exterior as well; the enumerator allows cut count 1/2, 2/1 or 2/2, with A the tested end.

The unequal AW edge is retained because B is high (a private passage would force two low primaries by the ordinary repeated row). Thus if L is low the [ordinary primary table](neither-five-1-primaries.md) gives a robust exact triple. Use m for the missing hue at W, k for the missing hue at A, and C=S(A)∩S(W). The checker includes **all** three low types and exactly the following required activations:

| L's list | at A | at W |
|---|---|---|
| k+i+j, i,j in C | ij | ki,kj |
| m+k+z, z in C | mz | kz |
| m+i+j, i,j in C | mi,mj | ij |

This uses only the old ordinary primary table, not any newer ownership or individual low-side restriction. By [robust triple complementary coverage](equal-four-1-contacts.md) §2 with the [direct cover clarification](five-cut-1a-cover.md), every slot on Γ_L contains at least one of the three colors outside L's triple. We do not require equality with that complement, or any L-row neighbor or opposite-column constraint.

Put the six slots at center+e_(60j+t) on each of the four centers. Generic phases of both signs may be taken arbitrarily close to zero. A slot 2 and W slot 3 approach L, so on both signs their lists are subsets of the same low three-list. The extra columns A↔L and W↔L at each common angular index contain disjoint lists for the same transverse unit-translate reason as the three old columns; there is **no** B↔L column (their separation is √3). The previous adjacent-slot, column and opposite-central-union rules remain on A,B,W, with the same known nonparallel witnesses for the opposite-sector rule available in the triangle. At the three old near-neighbor slots use the strict true-arm and full-side rules of the audited identical-pair proof, except there is no assumption of a repeated pair and no need for any robust-subset filter near W from the active graph. The only new local hue exclusion at those slots is the true-arm tangent comparison of §1.

## 3. Replay and exact scope

[double-cut-primary-outer-high-v1.js](double-cut-primary-outer-high-v1.js) is dependency-free ES2022. It enumerates all strict profiles (pentagon plus marked active isolate) of B, with A normalized by relabeling, all third five-lists of W, all allowed sign menus, and all exact spanning active graphs of W drawn from the complements of all robust pentagons. It does not require those robust continua to be true through W. For every hypothetical L triple satisfying the ordinary activation table it tests the four finite slot rows at both signs, independently but with the same profiles, roles and L list. Domains are pruned only by failure of a necessary binary constraint; remaining cases are exhaustively branched.

Run `node double-cut-primary-outer-high-v1.js`. For each key the triple counts initial necessary profiles, profiles passing the positive phase, and profiles passing both signs; labels A/W/D mean singly owned by A, singly owned by W, or double-private. The expected counts are

`
12A  8832      4   0       12D 15424   156   0       12W 6672   76  0
21A  1968     26   0       21D 12960   268   0       21W 8000  118  0
22A   288      0   0       22D  3872    20   0       22W 2176   16  0
`

These are counts in a necessary finite model, not realized colorings. The last zeros exclude L low under the stated audited inputs. In the W-centered regular hexagon the two now-high outer positions together with B,A form four consecutive high sites. The maximal run containing them has length **four or five**, since [the spanning hexagon theorem](five-spanning-hexagon.md) rules out six high vertices in the fixed no-four–five component (any vertex of order at most four is actually low). The [spanning high-run theorem](five-spanning-runs.md) gives a nonretaining end of this run, which lies outside the original two parents and makes a retained unequal mixed edge with W as in the audited spanning result. It does not say both run ends are nonretaining, does not classify the outside endpoint's low triple, and does not supply the all-matched-spanning hypothesis of the unrelated mixed-double exclusion.

AI-assisted research note, independently checked and not peer reviewed. A local structural result for [the planar unit-distance six-color problem](https://www.erdosproblems.com/508).
