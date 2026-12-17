# A middle threshold with a possible missing edge in each cycle

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Two contact directions suffice

Keep the exact sample, component assumptions and three frames of [cyclic ownership](five-spanning-single-cycle.md). In particular every matched site in 𝒟 has a spanning active path, no edge in 𝒟 is a mixed double, and we are considering a mixed edge. Use the argument of [the earlier threshold](matched-five-18-threshold.md) with the following changes; the earlier cyclic graph hypotheses are not assumed. We have Y=0, X=e₀, V=e₃₀₀ and

            S(Y)=efCDh,    S(X)=efCDk,   S(V)=kfCDh.

At Y the active order is e-f-C-D-h-e with only fC optional. Write U=e₆₀, L=e₁₂₀, M=e₂₄₀. Directions are in degrees. The true directions at Y include

             e:30,90;    f:210;    C:330;    D:90,150;    h:210,270.

We use the [full arc signs](five-path-1-projection.md) at each center, [generic nonsender pairs](five-path-2-triples.md), and [basic contact and partner comparisons](equal-four-1-contacts.md). The closed arcs enclosing the full direction sets at Y obey

           I_e ⊆ (330°,450°],   I_f ⊆ [150°,210°],
           I_C ⊆ [270°,390°),   I_D ⊆ [90°,210°),   I_h ⊆ [210°,330°].

Indeed ef is activated toward X and U in the limit, with e positive and f negative by the true directions. The horizontal signs of C,D are positive and negative respectively, using the directions 210°,30° at X. Toward L, D is positive and C negative by CD activation and the displayed true directions. Neither can be tangent there by their actual passage at L on Γ_Y. Toward V, f is negative and h positive by the actual directions 330°,150° at V from its rotated frame. Finally h is positive toward M by the eh activations approaching M, and e passes through M on Γ_Y, excluding 330°. These are weak half-circle restrictions except at the indicated excluded tangencies.

There are true common contact directions

                   Df:150°+B,     Ce:330°+A,
                    0°≤B<60°,      0°<A<60°.

For Df take a closed angular sector from just below 150° to just below 210°, choosing the latter boundary past the end of I_D. Only D,f are possible sufficiently near Y off Y, with D alone and f alone at the respective bounding directions. Apply rectangle crossing to closed annular sectors, with the outer radius fixed and inner radii tending to zero. A Hausdorff limit gives a common continuum from Y to that outer circle, supplying a true direction in the intersection. For Ce take a sector from just above 330°, before I_e, to just below 390°, past I_C. This proves both assertions even if some of the other pairs lack true contacts.

For 0°<t<60° use simultaneous generic samples with uⱼ=e_(60j+t) and yⱼ the list at uⱼ. Call indices 0,3 inner, 1,4 middle and 2,5 outer. A sender contains k at Y, possibly with extras. The following absences hold at **all** the indicated positions; the nonsender column is for generic samples.

| slots | absent | possible exact nonsender pairs |
|---|---|---|
| inner | D | ef, fC, eh |
| middle | D before B, f after B; C before A, e after A | ef, eh, CD, Dh |
| outer | e,h | CD, fC |

Indeed D has true directions 90°,150° giving opposite strict projections at the inner positions. Likewise the e and h rays exclude them at the outer ones. In the middle compare the Df direction with D at 150° and f at 210°, and the Ce direction with C at 330° and e at 390°. The pair fC is impossible in the middle even if active: its directions 210°,330° project with the same strict sign. This proves the table. In particular the outer sites are low by the exclusion of four–five edges. Indices in the other two frames shift by four and two, respectively, into this frame, with the same t.

## 2. Two impossible robust triples

At none of these positions R=uⱼ can the list be a robust triple kCD or hCD. Use the [partial pole comparison, §2](equal-four-1-contacts.md).

A robust kCD would partner the robust M=ehf, with poles Y and M+R. The passage of e through M on Γ_Y excludes e at the second pole by transversality. Thus this pole retains precisely hf among the labels of M. But at M there is a true hf arm on Γ_V: it is the switched pair of the third frame's low primary. The partial pole projection applied to shrinking compact subarcs of this arm forces their unique circle center V to be M+R, requiring R=X. Likewise a robust hCD would partner U=kef. At U+R the k passage at U on Γ_X excludes k; the partial pair ef has its actual arm on Γ_Y. Thus U+R=Y. All parallel or exceptional radii just mentioned have bearings divisible by 60°, outside this open parameter range.

In particular at a low position sending cannot be cofinal with CD. The list would be kCD and [the low-switch comparison, §3](equal-five-edges-1-rules.md) makes it robust. Precisely the local short-shift argument of [the switch clarification](matched-five-7a-switch.md) applies: the center has both C and D, and if, for example, k is not cofinal together with C, shift an arbitrarily short arc between a sender without C and an exact CD sample to the circle of a sufficiently near genuine D point. Only C,k remain, with opposite compulsory ends, giving their robust edge by connectedness of the robust graph at a crossing and closedness. No equality of high neighbors' lists is used.

## 3. The terminal interval

At index 1 near t=0 the samples send, but near t=60° they are exactly CD by the negative side of index 2 in the starting data. Let ξ be the left endpoint of the longest terminal interval (ξ,60°) on which every generic y₁ equals CD. Then 0°<ξ<60°, with a different generic status cofinal from the left by local constancy and density. No isolated-change assumption is made.

**Claim.** ξ=B.

First W=e_(60°+ξ) retains C,D and is high. In fact at a low W a cofinal sender would violate §2. Otherwise the middle menu leaves just Dh as a different cofinal pair meeting CD. The two cofinal central pairs make W a robust hCD by [the two-pair short shift, §1](equal-five-edges-1-rules.md), again impossible by §2. Since W carries D, ξ≥B.

Suppose ξ>B. Then W lacks f, so has the five-list eCDhk. The edge YW is in this same 𝒟: the private f at Y is active and so has transverse witnesses to prevent passage, while generic exact CD on a side at W precludes passage of k there. Its outer primary P=e_(120°+ξ) is low and carries k, since immediately to the right of ξ every nonsender there would contain C next to CD. It lacks e,h by the outer rule. By [the primary table](neither-five-1-primaries.md) P cannot be kCD by §2 and cannot be kfD since fD is not active at Y. Thus P=kfC.

Consequently the other primary e_ξ must be another low double-private triple by our no-mixed-double assumption. By [the two-low comparison](five-spanning-double-reuse.md) its third letter differs from C; as an active partner of f at Y this can only be e. But C toward P has negative sign by the true direction 330°, whereas e toward e_ξ has positive sign by 30°. This is a split end, prohibited by that same comparison. Hence ξ=B as claimed.

Each of the three frames has its own threshold ξ, strictly between 0° and 60°. Before that threshold **both middle positions lack D** in that frame. This statement needs neither equality with A nor activation of the optional edge fC.