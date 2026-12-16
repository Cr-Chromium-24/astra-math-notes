# A low double cannot face a full common neighbor

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Fixed sample and statement

Use the same fixed proper dense-open six-hue sample, high component and [assumptions 1–4](one-active-through-doubles.md) as in the [full-common-neighbor theorem](four-six-full-primary.md). A list S(Z) records labels of closed supports at Z. Order four or above is high; order six is full; below four is low. An edge is a unit separation; Γ_Z denotes the unit circle about Z. A pair of labels at Z is active if some open arc of Γ_Z has that exact list. A pair is robust at Z if every neighborhood of Z contains a nondegenerate compact connected subset of the two closed supports.

**Claim.** At an edge YX in this component with Y four and X full, one common unit neighbor cannot be low with both outsiders to Y while the other is full.

This does not assume the exclusion of a low single. We use the [primary and contact tests, §§1–2](dual-four-six-1-rules.md), and give the needed adaptation of the [shared-extra proof, §§1–3](one-active-bb-same-extra.md). In particular we do not assume its second low primary.

Take Y=0, X=e₀, U=e₆₀ low with both outsiders k,m, V=e₃₀₀ full, with e_t the unit vector at t degrees. Let

            F=km,    T=e₁₂₀,    S(Y)=PQ,

where juxtaposition denotes sets, P the sole active pair at Y and Q the remaining two letters. Existence follows from the double-primary test and uniqueness from the fixed degree and no-dual hypotheses. Use slots yⱼ=Y+e_{60j+t} and likewise xⱼ,vⱼ, also for the lists. Generic parameters have locally constant lists on all the finitely many indicated arcs; this is dense open. Cofinal means at generic parameters arbitrarily near the limit, with side specified when needed. Corresponding slots of the three rows are pairwise disjoint, and adjacent slots in one row are disjoint, by transverse chords. On a full rim a slot needs at least two letters. On Γ_Y a generic slot without outsiders is P.

## 2. A forced third letter

The pair F occurs cofinally in x₂ near U, so y₂=P and v₂=Q at those samples. The slot v₂ near Y must omit each Q letter separately cofinally, since neither can pass through Y on Γ_V against transverse full X. At any such omission v₂ must consist of one P member and the remaining Q member: it lies in PQ and cannot carry both P on an interval near Y, since P is locally nonrobust by activation. Thus x₂ cannot contain F, for then y₂ would have to be P.

Consequently S(U)=iF with i central, and x₂ must use i at each such omission. This forces **i∈P**, since both Q choices occur in v₂. In particular U is a robust triple: two different cofinal exact pairs on the full rim give this by the [low shift, §3](full-six-edges-1-rules.md). Its circle is covered by J=jQ with P=ij by [complementary coverage, §2](equal-four-1-contacts.md).

The site T must be full. It contains P, which cannot pass through on Γ_Y against i at U. A nonfull high T would have the same list as Y and force this passage. If low it must add an outsider, again by the P-or-outsider rule. Then j is the only available member of J there, so j would pass through T on Γ_U against the transverse Y, impossible.

Hence both X,T are full. At U all three pairs in D=iF occur cofinally on each of their two circles: at least two letters are required, and none can pass through against the other transverse witness. In particular all three pairs are active at X and T.

## 3. Full angles and intervening intervals

Take a small open angle window about zero. Let S be the closed set relative to this window where X_s=e_s is full. For s∈S the site U_s=e_{60+s} stays low with list contained in D. Since YX_s is an edge of the component, U_s must be a double: a single would require two central letters. Thus the other common neighbor V_s=e_{300+s} is full by the [full-common-neighbor theorem](four-six-full-primary.md), read with the [AA order clarification](one-active-aa-17a-orders.md) and [compulsory double-outsider marker correction](one-active-bb-6-markers.md). Section 2 now applies at this rotated edge. In particular T_s=e_{120+s} is full and U_s has exactly D.

For generic t in the window, the point T+e_t on Γ_T near U needs at least two of D. The corresponding e_t on Γ_Y carries at least one of D by the P-or-outsider rule. Hence the list at e_t contains exactly one D letter. Call the three states P,k,m according to this letter i,k,m, without asserting that an outsider state has no central extra.

At every s∈S **all three states are cofinal**. Indeed the low site T+e_s near U has the two transverse full witnesses T and X_s. Thus it has exactly D with all three pairs cofinal on Γ_T, and by the column comparison these give the three states near s. Here the center T is fixed; the moving T_s is used separately below.

The set S is nowhere dense. On each complementary interval the generic state is constant. To see this, first shorten the window so none of the three pairs of D is robust near X, by activation at X. An end of an interval carrying P with outsider states arbitrarily close would have to be low: a nonfull high list would have to equal Y's. At a low end the [low central-pair switch, §2](dual-four-six-1-rules.md) gives a robust triple with P and one outsider, contrary to the local absence of their robust edge with i. Here use an end of a maximal interval of the interior of the P carrier; on its interior no generic outsider state is possible since the D letter is already i. If there are only outsider states, a change of k and m makes both occur at the transition and also at its adjacent slot near U: the latter always needs an outsider and avoids the former sample's choice. These two sites would be low, contradicting the [adjacent low double comparison, §2](equal-four-2-entry.md).

It follows that no s∈S is isolated. There are infinitely many complementary intervals with both ends in S and with an outsider state. Otherwise the outsider intervals, including at most two cut by the window ends, could approach only finitely many points of S, although S is nonempty with no isolated points and every point of S sees both outsider states.

## 4. The return to Y

Take a lower endpoint s of one of these exterior intervals. For sufficiently small positive r consider the adjacent slots on Γ_{T_s}

                 T_s+e_{s+r},             T_s−e_{120+s+r}.

The first, near U_s, needs two of D and loses the outsider of the interval by the column with e_{s+r} on Γ_Y. Thus i occurs throughout this open arm by closure. The second, near Y, therefore lacks i by the transverse chord, not only generically but throughout the punctured arm. It has at least two of J.

No robust triple J can occur on this latter arm. Apply [no complementary partner, §5](full-six-edges-1-rules.md) to U_s; distances to the arm are near one. As in [the earlier use, §3](one-active-bb-same-extra.md), this argument needs only two fixed transverse full witnesses of D and the three cofinal pairs on each of their circles, not that the witnesses are unit apart. Here they are X_s and T_s. Thus a triple interval or a change of exact pairs on the arm is impossible by the low shift. The arm has a fixed pair generically and carries this pair throughout.

We obtain true rays at Y in both letters of that pair, in direction e_{30+s}. Choose three lower endpoints s<v<w with the same pair. The directions for s and w give opposite strict projections toward the full witness T_v of either letter. The two arms united through Y would strictly straddle distance one from that witness, impossible.

This proves the claim, without making a change of sample or transporting an individual edge. It does not exclude two full common neighbors.