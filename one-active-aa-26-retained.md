# Repeated low singles: a retained omission cannot repeat

Continue [Part 24](one-active-aa-24-equal-gates.md) and [Part 25](one-active-aa-25-missing-q.md) with the hypotheses of [Part 1](one-active-aa-1-partners.md), including m **not** passing through X on Γ_Y. Thus X,A,B are full, Y has P∪Q, U,V have K=kP, L=mQ, and

                         S(C)=(K∖{d})∪Q,      d∈K.

In the small generic windows of Part 24 write α,β for the omissions in x₂,x₄ respectively, allowing 0 for a triple, and D(h) for all directions at X of the support of h. All K edges and Q are active at X. For p∈P the pair pm is robust there by [Part 13 §1](one-active-aa-13-low-shoulders.md). Each shoulder x₁,x₅ is adjacent to a K pair or triple, so carries at most one K letter.

**Claim.** For p∈P an equality α=β=p requires p=d. Thus any p∈P in x₃ must be d, since both of its neighbors must omit it.

## 1. A pure pair at both shoulders

We record that whenever α=β is a K letter, x₁ and x₅ cannot equal the same pair R from L. This is [Part 24 §§2–3](one-active-aa-24-equal-gates.md) also with an arbitrary R in place of Q. Indeed both shoulders are fixed on such an interval. If only one omission changes at an interior end, its opposite shoulder is low and must change too, else the gate gives passage through X in the remaining L letter. Thus it has the robust triple consisting of R plus the old omission, by the low shift and exclusion of robust L near the shoulders. The two gates give opposite rays of the remaining L letter. If both omissions vary, the same letter has both gate rays of Part 24 §3, impossible by comparison to full A or B including the external tangency at zero. Every such interval has an interior end since all three omissions are cofinal at zero.

## 2. The menu when α=β=p∈P

Both shoulders are exact pairs from pL by adjacency and opposite union. In fact they must belong to

                           Q, pλ,        Q=λν,                  (1)

with at least one pλ. Each pair containing p must use a Q letter, necessarily fixed by degree. Further, if x₅=mν for a Q member ν, the opposite K∖{p} leaves only pλ in the two tangent sectors at X. The [mixed binary test](one-active-bb-1-shoulders.md) gives cofinal exact pλ activations of X near Y and true p,λ rays at 30+t and 210+t in some order. This again fixes λ by degree. By [Part 1 §3](one-active-aa-1-partners.md) this requires positive t: at negative t either p ray has equal strict projection signs on e₁₂₀,e₂₄₀. Similarly a shoulder containing m at x₁ requires negative t.

Suppose then x₅=mν cofinally with these equal omissions, reflecting if necessary. At the same samples x₁ is either pλ or Q. Fix one of the above true opposite ray pairs at 30+t₀,210+t₀ with t₀>0 small. By the pλ activation near Y and the sign law, the two support direction sets D(p),D(λ) lie respectively in opposite closed horizontal half-planes, according to their fixed rays. If x₁=pλ occurs cofinally on these positive samples, 330 is excluded from both sets, since it is on the right but has negative projection on e_{60+t} for small t>0, while the rightward letter must have strictly positive projection by the leftward true ray. Therefore at such samples a₄ near X, approaching from bearing 330, misses p,λ. It also misses K∖{p} by x₄, requiring mν throughout a subarc. This is impossible since mν is locally nonrobust at X.

Hence x₁=Q cofinally at positive offsets. First suppose the fixed true p ray points right. Then 330 is barred for λ by the horizontal sign and for ν by the Q activations toward x₁ at small positive offsets (use the fixed leftward λ ray). Thus on the small positive side, even nongenerically, a₄ is restricted to K∪{m}. On the negative side a₃ must omit p since that ray projects positively toward U, whereas the points a₃ near U on this side are exterior to the disk of X. If instead the p ray points left, 150 is barred for λ,ν: it points left but has positive projection on those Q activation radii. Hence a₄ is restricted to K∪{m} on the negative side, and a₃ omits p on the positive side.

Consequently on the side with the restriction on a₄, at least the other two omissions in a₃ are cofinal, since the two full transverse centers X,A require all K pairs there. But a₄ is adjacent to a₃ and needs two letters, hence is exactly m with the omission, which is nonzero. At an interior change of omission on this side the actual a₃ carries K and the actual a₄ carries m plus two K members. They cannot both be low by the shared-two test. Nor can a₄ be four, for then its list is mK and a₃ would be a low primary without an outsider for a₄ A. This proves (1), using §1 to exclude Q at both shoulders. No simultaneity of the pλ activations near Y with the samples under test has been assumed.

## 3. A retained p

Suppose p≠d, write K=phd. In (1) both shoulders must be pλ since even one Q leaves only h for x₀. Therefore x₀=hν. By the active degrees at p and h, the induced active graph of X on S(C)=phQ has just the edges

                          ph, pλ, hν, Q,

so no triangle.

Take a maximal interval with the equal omissions p and an interior end s. If A_s is high then it is full by Part 24 §1, and C_s is four: a common low primary of two full sites X,A_s would require a triangle in the displayed graph. If B_s is full too then by [Part 22 §3](one-active-aa-22-alignment.md) the two slots on the interval side

                        A_s+e_{300+t},   B_s+e_{60+t}

near C_s avoid pλ by columns with x₅,x₁ respectively, so both carry hν there. Their increasing tangents at C_s have opposite strict projections toward X, impossible.

If B_s is low then it is a primary of C_s X holding both p,λ retained at C_s. So it is a single, with one further letter d or m. That letter must be d: the outsider activates with both at X, whereas pm is robust. But V_s holds h,d and cannot have p since it would share two with B_s. Thus x₄=hd through V_s, excluding d at B_s by a transverse chord.

Hence A_s is low and likewise B_s. In particular s≠0. Suppose α changes, reflecting if needed. Then U_s has K and A_s changes from pλ to a choice omitting p. By the low shift and adjacent comparison with U_s it is a robust triple pλm or pQ. Hence β must change as well: a through opposite gate x₄=hd would give passage at X in the remaining L letter against a transverse full witness. So B_s is likewise pλm or pQ. They cannot be equal, since the gates x₂=x₄=hd on the interval side then give true rays at X in the same remaining L letter at 210+s,330+s or both reversed. As in Part 24 §3 these have strictly opposite projections on e₆₀ for s>0 or on e₃₀₀ for s<0.

Thus one is pQ and one pλm. C_s must be low by the distinct primaries. It contains hν, so it cannot contain p or λ by adjacent low comparison with pQ. Yet the changed slot at the pQ shoulder has Q without p, forcing x₀ to omit ν, impossible.

This proves the claim.