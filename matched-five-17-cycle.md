# Three successive normalizations force one cyclic row

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the notation and hypotheses of [Part 15](matched-five-15-triangle.md) and the cyclic ownership of [Part 16](matched-five-16-owner.md). Normalize each directed edge in the order YX, XV, VY, with its exterior primary at the positive 60° position from the first endpoint. Its owner is the second endpoint.

## 1. The next names

Write a′,b′,c′,d′,h′,k′ for the names after one step, from YX to XV. The new angular frame is turned through 240° from the old one, preserving the sign of an offset. Here h′=m, k′=h. Write P=a′b′, so the low primary at S is h+P. At X the pair P is active; its roles are opposite both toward S and toward V, with a′ positive and b′ negative toward both. This uses the normalized U roles and the horizontal signs from [Part 6](matched-five-6-middle-table.md) in the new frame. In particular among the four labels of X retained at V there are exactly two positive roles and two negative toward V. Thus, by Part 15 §3,
                   
                     s positive ⇒ m∈abc,
                     s negative ⇒ m∈abd.

Testing the active cycle k a c d b at X against the two role splits in Part 15 §3 gives P=ka or kb, or possibly bd when s is positive. Indeed cd has the same role in both letters toward S; ac has equal roles toward V for s positive and loses c at S for s negative. In the negative case d is absent from S too.

For bd, let s′ denote the new sign. The pair on x₅(−s′) at S is P, by the y₁ formula in the new frame. Thus s′ must be positive: x₅(+) cannot be bd opposite x₂(+)=ka. We would have a′=d, b′=b and d′=k by the two positive roles toward V. But the missing label m′ at the high primary of the new edge (the old Y) is k, contradicting the positive-sign restriction m′∈a′b′c′.

So P contains k in every normalization. This shows m′=k is a′ for s positive and b′ for s negative. Going around the cycle, m always belongs to ab. The other letter in P must be the one of a,b different from m.

The table follows using the roles at X toward V, then reading the active cycle of X from a′ to b′. Its last column gives the new row in Part 6.
                   
| s | m | a′ | b′ | c′ | d′ | h′ | row |
|---|---|---|---|---|---|---|---|
| + | a | k | b | c | d | a | C |
| + | b | k | a | c | d | b | A |
| − | a | b | k | c | d | a | E |
| − | b | a | k | c | d | b | F |

Every row displayed requires s′ positive by Part 6. Therefore all three signs are positive, all m are a and all three rows are C. In particular the common letters of the three center lists are b,c,d, and
                   
            S(Y)=abcdh,      S(X)=abcdk,     S(V)=bcdhk,
            S(U)=kab,        S(S)=hkb,       S(M)=ahb.

To pass from the first frame to the next, shift indices by 4 modulo six and replace a,k,h by k,h,a respectively, keeping b,c,d. These rules refer to the proved data only. No equality of intermediate angular parameters in different frames is assumed.

## 2. The two initial sides

With a sender entry k meaning compulsory presence (not necessarily a singleton), the lists at Y on short generic sides of zero are
                   
                      0    1    2    3    4    5
                +    ab    k   cd    k   ah    k
                −     k   ab   cd    k   ab   hc.

Indeed 0 and 1 are known. Indices 4,5 are the x₂,x₃ entries of the third frame by row C: x₂ has its two exact arms and x₃(−) the pair of the first and third common letters, x₃(+) the sender.

On positive offsets x₂=ka and v₂=hb, the latter by the third frame's initial pair. Thus y₂ is cd by disjointness and the singleton test. By [Part 3 §2](matched-five-3-single.md) the negative pair at y₂ is fixed and the only possible variation on the positive side would use b. Hence it too is cd. These two letters pass through L on Γ_Y, barring both at Z. The two sides of y₄ then force k at y₃ by adjacency and the singleton test. This proves the table. The corresponding assertions at the other two centers use the same index and label changes as above.
