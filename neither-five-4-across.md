# Across the aligned fan: a nonpentagonal endpoint with a matching

Working mathematical manuscript. Hand proof; not peer reviewed.

Use [the five-ray fan](neither-five-3-contact-fan.md). Assume the high component has no four–five edge, and that each different five–five edge of it has both common unit neighbors high. Consider such an edge YX, with an active five-cycle at Y, and normalize as in Part 3. Recall
              
                         Y=0,     (X,U,L,Z,M,V)=(e_(60j))_{j=0}^5,
                         S(Y)=habcd,       S(X)=kabcd.

Both U,V retain all five labels of Y, and L,Z,M are low.

**Claim.** U has the same five-list as Y. The active graph at X contains two disjoint edges and is not a five-cycle.

## 1. The nonsending positions

Use uⱼ=e_(60j+t), and write yⱼ, xⱼ, pⱼ, qⱼ for the lists at the corresponding translates of Y, X, U, V respectively. At Y the sender label is k, at X it is h. Take simultaneous generic samples; see [Part 1](neither-five-1-primaries.md). For 0<t<60, a nonsending yⱼ must have the following form.

| j | compulsory | at least one, and nothing else |
|---|---|---|
| 0,3 | d | a or b |
| 1,4 | h | b or c |
| 2,5 | a | c or d |

Indeed in row 0 the two true contacts of each of h,c at Y project with opposite signs on the slot radius, excluding h,c. Of the remaining labels a,b have both signs negative, d positive. Both sign classes must occur: else all labels at that point are locally confined to the same closed radial side by [nonstraddling, §1](equal-four-1-contacts.md), impossible by coverage and the local absence of other labels. For row 1 the excluded labels are a,d with b,c negative and h positive. For row 2 they are b,h with c,d negative and a positive. The other three radii reverse signs. These computations use just the five contact directions of [Part 3 §3](neither-five-3-contact-fan.md). On small negative offsets take the rule with index decreased by one.

## 2. Returns through Y

For small generic offsets, Part 3 gives
              
                        positive t        negative t
               p₄           cd                ha
               q₂           ab                hd
               x₃           bc             contains h.

To check the last entry, the negative return on Γ_X has limiting direction 90°. Neither b nor c can occur there: its directions would have to be strictly separated from the two true h directions 30°,150° by an active normal, but the 90° direction is a positive linear combination of them. Without h this leaves only a,d; they cannot coexist punctured near Y by the opposite strict signs of their activation, and neither alone can face X.

In particular on both sides y₂ must send. On the positive side it would otherwise contain a against q₂; on the negative side h against q₂. Hence k passes through L on Γ_Y, forbidding k at the transverse witness U. This proves S(U)=S(Y).

For small positive t, y₃ must be ad. It cannot send next to y₂; the row rule puts d there with a or b, but b is barred by x₃. Consequently q₃ can use only h,k by its columns with y₃ and x₃. If V is full, both are compulsory against V, so h,k are present at M.

**For small negative t, y₄ must send.** Otherwise the rule requires d with a or b; p₄=ha excludes a, so y₄=bd. This is impossible if V is full since M is low and already carries h,k. If V has the five-list of Y, x₄ near V lacks k and is disjoint from both bd and ha, forcing a singleton c against X. This too is impossible.

## 3. The matching at X

On a small negative sample y₅ is nonsending next to y₄, so contains h by the row rule. Consequently x₅ misses h, and so does x₄ by adjacency to x₃. Thus x₄,x₅ are disjoint lists within S(X), each of size at least two. Further x₄⊆bcd by the columns with y₄ and p₄.

If both lists are pairs, we have the matching. If x₄ is a triple, it is bcd and x₅=ak, which together with bc from the positive return x₃ gives the matching. Finally x₅ cannot be a triple: it would have to contain k since x₄ lacks k and the two sizes would sum to five. The lists y₅ and x₅ are disjoint and use at least five labels in all. Their column p₅ could then only be a singleton, which would have to be k against U, impossible since k is already in x₅.

If X had an active five-cycle, [Part 3 §3](neither-five-3-contact-fan.md) applied at X would permit just one high neighbor of a different five-list. But both Y and U are such neighbors. This proves the claim.

The argument does not exclude a five-cycle at the first endpoint. It lets us choose the other endpoint, in the same component, for an existential reduction. No passage or list is transported to another sample.