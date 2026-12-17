# The two forced flanks of a three-high alignment

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Setting and conclusion

Use the exact hypotheses and conclusions of [the alignment](five-spanning-alignment.md), allowing its exceptional direction. Recall

          Y=0,   (X,U,L,Z,M,V)=(e_(60°j)) for j=0,…,5,
          S(Y)=habcd,     S(X)=kabcd,     S(U),S(V) include habcd.

L and M are low. If Z is high it has at least five labels. Write uⱼ=e_(60°j+t) at small generic angular offsets, and yⱼ,xⱼ,pⱼ,qⱼ for the lists at the translates of Y,X,U,V by uⱼ. The signs (+),(−) mean the entire corresponding sufficiently short generic side unless cofinality is specified. Sending means carrying k at slots of the Y row, allowing extras.

**Claim.** The active graph at X contains two disjoint edges. Also

               y₁(+) and y₅(−) contain h,     y₂(−) sends cofinally.

In particular X cannot itself be a center with the same three-high alignment toward Y, even in an independently chosen reflected frame. Indeed after interchanging centers the cofinal sending at its index 2 on negative offsets would give h in x₅(−) or x₁(+). The respective unit-shifted y slots already use h, impossible.

The argument adapts [the cyclic across comparison](neither-five-4-across.md). It does not require X to be cyclic, nor assume any activations at X.

## 2. The exact-pair menus

The five prescribed pairs of the alignment give the following inclusions in the arcs of full directions at Y:

               h:30°,150°;     a:150°,210°;     b:210°,270°;
               c:270°,330°;    d:330°,30°.

These are valid even for the exceptional direction by cofinality. Hence on 0°<t<60° each generic yⱼ nonsender is one of

| j | possible pairs |
|---|---|
| 0,3 | ad, bd |
| 1,4 | hb, hc |
| 2,5 | ac, ad |

Indeed a [nonsender](five-path-2-triples.md) must be an exact active pair with strictly opposite signs on the two full direction arcs. At u₀ the two directions for each of h,c have opposite signs and bar its activation, while a,b have negative signs and d positive. At u₁ the two barred labels are a,d; at u₂ they are b,h. Reversal of the radius reverses all signs together. On negative small offsets decrease the indices by one in the table.

At the returns to Y the [alignment](five-spanning-alignment.md) gives

| slot | positive | negative |
|---|---|---|
| p₄ | cd | ha |
| q₂ | ab | hd |
| x₃ | bc | contains h |

For the first four pair cells apply the following convention. At most one is exceptional, in which case the displayed pair need only occur cofinally. The corresponding position is then allowed its two letters and one extra, but that extra cannot have the indicated true direction through Y. A singleton in any of the four cells is barred by its retaining center.

## 3. Sending at L

On positive offsets y₂ must send if the positive q₂ entry ab is not exceptional: otherwise a is forced at both positions. On negative offsets the same argument uses h at the negative q₂ entry hd. In particular y₂(−) sends at least cofinally, as claimed.

We need the **entire** positive sending side. Suppose q₂(+) is exceptional, so the exceptional direction is 210° and ac is inactive. If y₂ nonsends on positive offsets cofinally, its pair must be ad. In that case y₂ is a low switch with this pair: it also sends cofinally by the cofinal ab at q₂.

The opposite position Z to X is low in this case. Both true directions 30°,150° of h are available since neither is exceptional, so Z lacks h. A high Z would retain b,c and give a second actual bc arm through Y with tangent 270° on Γ_Z. This is impossible together with the one on Γ_X, by [the two-arm test](five-spanning-runs.md) using a nonmiddle member of the pair. Here the allowed set at 270° is exactly bc.

On each positive offset where y₂ sends, y₃ must nonsend and is ad by x₃=bc. Where y₂=ad the slot y₃ must send, as its nonsenders also need d. This would give two adjacent low switches with the same pair, contrary to [the adjacent low-switch rule, §1](unequal-five-1-axial.md), which uses just the low lists and the center. Thus

                         y₂(+) sends,       y₃(+)=ad.

In particular y₁(+) is nonsending and contains h.

## 4. Sending at M

On positive offsets q₃ can use only h,k, by its unit columns with y₃=ad and x₃=bc. If V is full, both are compulsory, so both occur at M=V−X. Then y₄ must send on negative offsets, since M is low and either nonsending pair there would add another two labels.

Otherwise V has exactly Y's list. The negative p₄ entry is either ha or uses at least two of h,a,b in its exceptional case. A nonsending y₄ on negative offsets needs d with a or b. Together these two disjoint lists exhaust h,a,b,d. But x₄ approaches V, so lacks k and could then use only c, a singleton against X. This proves that

                     y₄(−) sends,     y₅(−) contains h,

using the negative-offset row rule at the final step. In these column tests x₄ must avoid both p₄ and y₄ since X is adjacent to U and Y; we do not require U,V themselves to be adjacent.

## 5. The matching

Take a small negative sample with p₄=ha, possible even for its exceptional return. Then x₄ is within b,c,d, since y₄ carries k. Also x₅ misses h since y₅ carries it. Thus x₄ and x₅ are disjoint subsets of S(X) of size at least two.

If both are pairs the matching follows. If x₄ is a triple, it is bcd and x₅=ak. This gives a matching with bc, active at X by the positive x₃ return. If x₅ is a triple, it contains k by disjointness and x₄ lacking k. Now y₅,x₅ together occupy at least five letters. Their column p₅ would be a singleton, possible only in k against U, but k is already in x₅. This finishes the proof.