# The middle return: five possible cycles and two low rows

Working mathematical manuscript. Hand proof; not peer reviewed. Use [Part 5](matched-five-5-middle.md), including the assumption that every matched vertex of D is cyclic. Keep Y=0, X=e₀, S(Y)=abcdh, S(X)=abcdk and U=e₆₀ carrying kab, with the roles and coordinates of [Part 3](matched-five-3-single.md). Hence P=ab. This part restricts the other primary V=e₃₀₀. It does not assume V low until §2.

## 1. Cycles

The horizontal signs toward the other end at Y and X are
                   
                    positive: a,d;    negative: b,c.

Indeed, as at the start of [Part 4](matched-five-4-peripheral.md), the signs agree at both ends and change along c,b,a,d precisely at P=ab. Were a negative and b positive, their directions at Y would respectively lie in [90°,150°] and [270°,330°] by the U roles. In the active five-cycle at Y, two disjoint edges ab and Q have exactly one active edge between their two sets of endpoints. Hence one member of Q is robust with both a and b. Their respective true contacts with this member would face its witness L of bearing 120° with opposite strict signs. 

The active cycle at Y is listed in the table. In the return columns a pair is exact, whereas h denotes compulsory presence. The last column lists low possibilities before further tests.
                   
| row | active cycle at Y | x₃(−) | x₃(+) | low V candidates |
|---|---|---|---|---|
| A | a b c d h | ac | bd | hka |
| C | a b d c h | ac | h | hka, hac |
| D | a b d h c | cd or h | h or cd | hcd |
| E | a b h c d | ac | bd | hkb |
| F | a b h d c | h | bd | hkb, hbd |

In D exactly one side has cd. To check the table, at Y every robust opposite-horizontal pair in abcd must have a common contact at a direction perpendicular to XY, with the corresponding exact pair arm on Γ_X. The only candidates are ac (forced to 90° by a's U role), bd (270° by b's), and cd. A generic side near Y on Γ_X not accounted for this way must have h, by the punctured order bound and the opposite signs required of a cofinal pair. Thus of the six permutations after ab only a b c h d is lost at this test: it requires all three pairs. The V column is just [the primary table with compatibility](neither-five-1-primaries.md), since V≠kab by Part 3 and the active cycle at X is k a c d b.

In every row except D we have s positive. Otherwise the ab activation at y₀(−) would force the entire a support at Y strictly positive and b strictly negative on those interior radii, contrary to the a direction 90° or b direction 270° just obtained. We use the strict support signs of [the fan, §1](neither-five-3-contact-fan.md).

## 2. The low tests

Suppose now V low. In rows A,C the a role at Y toward V, if retained, is negative via its 90° direction; in rows E,F the b role is positive via 270°. Recall x₄(+) is strictly outside the disk of Y near V, x₄(−) inside.

For V=hka, necessarily in A or C, we have x₄(+)=ka. Indeed the cofinal activation ka at X gives opposite roles there toward V. At Y the activation ha likewise gives h the positive role opposite a, so h is absent on x₄(+). Hence x₅(+) sends h: a nonsender there would avoid ka by adjacency to x₄ but be opposite x₂=ka. Thus x₀(+) cannot send and avoids ab by y₀. It must be cd, since k has no active mate within kcd. The two slots y₀ and x₀ on this side now exhaust abcd, leaving none of b,c,d on the translate V+u₀, impossible by complementary coverage of Γ_V.

For V=hkb, necessarily in E or F, we get x₄(−)=kb since h has the negative role at Y toward V. Now x₅(−) must send h by opposition to x₂=kb and adjacency to x₄. But y₅(−) cannot send next to y₀(−), so it is hb, a column contradiction.

For V=hac in C, ac active cofinally toward V at X requires opposite roles at X for these two letters. Yet a has a 90° true direction there by y₀(+)=ab, and c has a true contact there with b at a direction in [30°,90°] by b's positive U and negative horizontal roles. Both compare negatively toward V of bearing 240° from X.

Consequently the only possible low rows are **D with V=hcd** and **F with V=hbd**. High V remains an independent case.
