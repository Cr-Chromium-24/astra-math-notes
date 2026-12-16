# A mixed pair of low primaries: recurrence when the other outsider does not pass

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand argument; not peer reviewed.

## 1. Assumptions and the second full center

Keep exactly the fixed hypotheses of [the mixed-edge theorem](one-active-ab-mixed-edge.md), with Y=0, X=e₀, e_t the unit vector of bearing t in degrees. Thus Y has four labels P∪Q with sole active pair P, and X is full. The outsiders are k,m. The two low common unit neighbors are U=e₆₀ with list kP and V=e₃₀₀ carrying k,m. Assume **m does not pass through V on Γ_X**.

We derive a contradiction. This argument adapts [the full-angle recurrence, §§1–3](one-active-bb-same-extra.md); it does not apply the two-double theorem to a mixed edge. The local rules are [the primary and contact tests, §§1–2](dual-four-six-1-rules.md), with [the full-rim shift, §3](full-six-edges-1-rules.md). Generic angular samples have locally constant lists on the finitely many indicated arcs, a dense open condition. We always extend mandatory memberships to endpoints by closure; no discreteness of changes is assumed.

The pair km is cofinal on Γ_X at V. Failure of m passage there gives a further cofinal exact pair kh, with h a third letter at V. It belongs to P: k already activates at X with both members of P and with m, saturating its degree. Therefore V is a robust triple

                             D=hkm

by the full-rim shift. Its circle is covered by the complementary three labels.

Put Z=e₂₄₀, so X+Z=V. We claim Z is full. The pair P occurs cofinally on Γ_Y at Z by the primary test. It cannot pass through there against the transverse h witness V. A nonfull high Z would have Y's list, forcing P through by the central-only test. A low Z must add an outsider, also by the central-only test. But then near Z on Γ_V the only available member of the complementary three would be the other P letter. It would pass through Z against Y, impossible. This proves the claim.

In particular X,Z are two transverse full witnesses of V. On each of their circles all three exact pairs of D occur cofinally at V: every slot needs at least two letters, and none of the three can pass through against the other full witness. Each such pair is active at both centers.

## 2. Recurring gaps near X

In a sufficiently short open interval about 0, say of length less than 30 degrees, put

          X_s=e_s,     U_s=e_{60+s},    V_s=e_{300+s},    Z_s=e_{240+s}.

These are on Γ_Y. Keep U_s,V_s low with lists contained in the original lists there. Also Z+X_s stays in the low neighborhood of V, with list contained in D.

At generic s the unit column X_s, Z+X_s has disjoint lists. The second position on Γ_Z needs at least two members of D. The first needs at least one, since it has an outsider or is P. Thus the first has exactly one D letter and the second the other two. Name the three generic states at the first position by P,k,m respectively, according as this letter is h,k,m. In the first case the entire list is P.

Let S be the relatively closed set of s where X_s is full. It contains 0 and is nowhere dense. At every s in S **all three generic states are cofinal**. Indeed the low point Z+X_s has two transverse full witnesses Z and X_s, so it has all of D and all three exact pairs are cofinal on Γ_Z there. Use the column at generic nearby arguments. Here the center Z remains fixed.

On each complementary interval the state is constant among generic samples. A change involving P would give a low transition point: a nonfull high point containing an outsider is impossible on Γ_Y. At an end of a maximal interval of P membership in the gap, an outsider would be cofinal; the low switch rule gives a robust triple including the edge from h to that outsider. Both possible edges are locally nonrobust near X by §1. If a change between k and m occurs without P, both outsiders occur at the change point and also at V_s at the same parameter: V_s requires an outsider on generic neighboring samples, opposite to the outsider at X_s by adjacent disjointness. This contradicts [the adjacent low double test, §2](equal-four-2-entry.md). These arguments can be applied to an interior end of a component of the interior of the closure of a generic state, or of the common P locus. Thus there are no isolated full angles, since two adjacent gaps would supply at most two states.

There are infinitely many gaps of state k with both ends in S. Otherwise the finitely many such gaps, together with at most two cut off by the interval boundaries, could approach only finitely many full angles, whereas every full angle is approached by state k and S is nonempty without isolated points.

## 3. Three lower endpoints

Take the lower endpoint s of any such k gap. Now Y,X_s is an edge in the same component, with U_s a kP single and V_s a double by the primary tests and the local lists. The arc of Γ_Y to the right of s carries k, giving a true k ray at X_s along e_{90+s}. Its projections on U_s−X_s and V_s−X_s have opposite strict signs. Hence [the mixed-edge theorem](one-active-ab-mixed-edge.md) excludes m passage through V_s on Γ_{X_s}. Applying §1 in this rotated frame, V_s has exactly D and Z_s is full. Here the third letter at V_s can only be h by its prescribed low neighborhood. Notice that Z_s, not just the fixed Z of §2, is now a full witness, and

                         V_s=X_s+Z_s.

On Γ_{Z_s} take the two adjacent positions, for sufficiently small positive r in this gap,

               L(r)=Z_s+e_{s+r},       M(r)=Z_s−e_{240+s+r}.

The first is near V_s and must have at least two letters in D. It loses k by its column with X_{s+r} on the gap. Thus h occurs throughout this open interval in the first position. The second position near Y lacks h by the transverse chord to the first, even at nongeneric arguments interior to the interval. Its list therefore lies in the three central letters other than h, precisely the complement of D, and has size at least two.

A robust triple in those three is forbidden there by [the no-complementary-partner lemma, §5](full-six-edges-1-rules.md) at V_s. Indeed the distance to V_s is near one, and the input for that proof is the robust triple with all three pairs cofinal on two fixed transverse full circles. As also used in [the recurrence argument, §3](one-active-bb-same-extra.md), their centers need not be adjacent: the distinct circle centers are used to rule out a common projection center, and the remaining two-pole and moving-trace steps do not use the distance between them. Here those centers are X_s,Z_s.

Consequently one constant pair fills M(r) for generic r in a sufficiently short such interval. A triple subarc or a change between distinct pairs would give the forbidden robust triple by the full-rim shift. By closure this gives true rays in those two labels at Y of direction e_{150+s}, since M(0)=Y.

Of the infinitely many chosen lower endpoints take three s₁<s₂<s₃ with the same pair. For a common label, the rays at Y from the first and last endpoints compare strictly oppositely with the full witness Z_{s₂}. Indeed

                    e_{150+s}·e_{240+s₂}=sin(s−s₂).

These two arms in the same closed support meet at Y, contradicting nonstraddling. This excludes the failure of m passage, as claimed. No part of the proof replaces the sample, and all shifted high sites used are in the component by adjacency to Y.