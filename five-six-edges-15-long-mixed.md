# 15. The four-edge path: mixed flanks

Part of [Five–six edges](five-six-edges.md). Use [Part 1](five-six-edges-1-rules.md) and [Part 2](five-six-edges-2-matching.md). By Parts 3–14 **every** five-site adjacent to a full one in the component now has a four-edge active path. In particular every one of its labels is active; no label can pass through such a site on a unit circle.

## 1. The low primary

At Y=0 use S=12345 with active path A=12, B=23, C=34, D=45, outsider k, full position X=W₀ on Γ_Y. Write y_i=u_i, x_i=X+u_i with u_i=e_{60i+t}, W_i=e_{60i}. Suppose W₅ is low and W₁ high (thus containing S). Write W₅=k+P. The low-primary rule gives a K-switch, exact cofinal pair P, and activates at X both links from k to the members of P.

In the mutually disjoint column y₄,x₄,W₁+u₄, the last translate is a return near Y of size at least two, central since Y lacks k. It contains no active pair of H_Y.

If y₄ sends, x₄=P; if it does not, then y₄ uses exactly two central letters, since x₄ uses at least one member of P. Thus it is an exact active pair. It cannot be P. If it meets P, the first two lists together exhaust P and the return again avoids P. When y₄ is disjoint from P, x₄ must have k and one P letter, leaving only the other P letter and the fifth central label for the return.

For P=23 the return always has 1. Indeed avoiding 23 it is in 145 and excludes 45, and in the disjoint case y₄=45 it has 1 as the leftover label. Thus 1 would pass through Y on Γ_{W₁}, impossible since all five labels are active at Y. By reversal P cannot be 34 either.

Set P=12 after reversal. The return is exactly 35 if it avoids 12. For y₄=45 only 13 works, and for y₄=34 it has 15 or 25. Thus **both 45 and 34 occur cofinally** at y₄ (to prevent 5 and 3 respectively passing through). When W₄ is low it is a robust 345 triple by the two cofinal exact pairs. But the [complementary triple test, Part 7 §4](five-six-edges-7-fork-shoulder.md), with primary W₅, excludes this (W₄ is not opposite W₅). Thus W₄ is high.

## 2. Suppose W₁ has just S

Throughout let p_i=W₁+u_i and q_i=W₄+u_i; p₄ and q₁ tend to Y.

Here is the return table from §1, including marks Z sending k:

                 y₄         x₄          p₄
                 B           k1          35
                 C           k1          25
                 C           k2          15
                 D           k2          13
                 Z           12          35

Indeed the column consists of disjoint lists, with x₄,p₄ requiring at least two letters each (for Z the latter two use 12 and a pair avoiding both 12 and the active pairs 34,45, respectively). At B,C,D the lists partition the six labels. By §1, C and D are cofinal. In particular 13 is active at W₁. Also 25 must be active there: otherwise 15 is required at C, and to omit 1 somewhere on the return requires 35 as well, giving a forbidden active triangle. Thus y₁ cannot contain 13 or 25.

**If W₄ is full.** Then y₁ cannot be C or D. In fact q₀ near W₅ uses at least two of k12. For y₁=C, if y₀ nonsends then it must contain both 1,2: it is disjoint from C and nonsenders are active pairs or triples. That is incompatible with q₀. So y₀ sends, forcing q₀=12. But q₁ avoids both this pair and C, leaving at most 5 near Y.

For y₁=D the return q₁ must be 13, since near Y it must avoid D and cannot contain 12 or 23. Thus q₀=k2. This bars k and 2 from y₀. But a nonsender disjoint from D must contain 2.

Nor can a triple at y₁ omit 2. Among 134,135,145,345 the first two conflict with activation 13 at W₁, and the others leave q₁ within 23 or 12, impossible. All possibilities leave 2 through at W₁ on Γ_Y, a contradiction.

**If W₄ has S.** At W₄ the pair 12 is active. Indeed on Γ_{W₄} near W₅=k12, k cannot pass through against X. On any nonsending slot there the pair 12 is compulsory.

Here y₄ uses only B,C,D. Its opposite y₁ can use only A,B,C,D or 234. For a triple it would have to contain the opposite pair and avoid 13,25. The only other candidate 145 leaves q₁ within the forbidden 23.

If y₁=A is not cofinal then B and D must both be cofinal, to omit 4 and 3 respectively. At D the return q₁ forces 13 active at W₄. At B it forces 14 or 15, since 45 is locally nonrobust near Y. This would give active degree at least three at 1 of a five-site. Thus y₁=A is cofinal. On those samples y₄=B. The opposite union 123 gives two tangent sectors at Y in the active pair 45. They are pure and different by the transverse X witness. The true rays in both labels give opposite signs on all limiting directions at any interior 45 activation. Thus Y is isolated among nearby points supporting both 4 and 5, so p₄ near and distinct from Y is low (k is absent near Y, and high neighbors of W₁ have S).

As y₄=B is cofinal, 35 is active at W₁, excluding 15 by the path. Thus the only rows of the table are B→35, C→25, D→13. All three are cofinal. But p₄ near and distinct from Y is low by isolation, so C and D cannot change into each other there. Nor can C and B: a cofinal change between 25 and 35 would give a robust 23 by the low-pair shift, impossible near Y. Finally a B/D change would make y₄ high, hence supporting 3. At the corresponding p₄ the two cofinal returns 35 and 13 would give 3 through, since C cannot be cofinal at that change. This violates the transverse witness y₄ (the chord is parallel to W₁ and is transverse to Γ_{W₁} at p₄ for nonzero small offsets).

Thus each short punctured side has a fixed pattern, too few for three cofinal possibilities. This proves the claim.

Consequently W₁ is full.

## 3. Two adjacent full positions with two low outer flanks

Suppose positions W₀=X and W₁ on Γ_Y are full and W₅,W₂ low. Every nonsender y_i is an exact active pair, since x_i=X+u_i and p_i=W₁+u_i also have size at least two and the three are disjoint. Use §1 at each end. Thus set W₅=k12, and W₂=kE for E=12 or 45. W₄ and W₃ are high, respectively. They must be either both five or both full: a mixed pair would contradict §2 at its full position (its other neighbor is low).

The cofinal y₄ nonsenders are in B,C,D (23,34,45), including C and D. If W₃,W₄ both have S then y₃,y₄ are always disjoint central pairs nearby. Since y₄=C occurs, y₃=A=12 occurs, hence E=D. Then y₃ is in A,B,C. Disjointness now forces y₃ in A,B and y₄ in C,D: C at y₃ or B at y₄ would need respectively A at y₄ or D at y₃. This puts 4 through W₄ against the transverse W₃, impossible.

Thus W₃,W₄ are full. At W₂=kE, the two nonparallel full witnesses W₁,W₃ imply all three pairs in kE activate at W₁: no one label can pass through the low site on that circle. If E=D, then 5 already has active neighbors k,4 there. But the table in §2 has 15 or 25 on the C samples, and 35 on any B or sending samples. Thus B and sending are impossible at y₄ by the active-degree bound, again leaving 4 through W₄ against W₃.

So E=A. Both W₀ and W₁ activate the triangle k12. In this case, like y₄, y₃ has only B,C,D as nonsenders and C is cofinal there too. On a sample y₄=C, y₃ cannot be central as only the disjoint A would work. Thus y₃ sends and y₂=A. Now p₃ near W₂ is A, so x₃ near Y is 35 (it avoids the active 34 and 45 as pairs). Hence x₂ must be k4 by avoiding y₂=A and x₃=35. But these x₂ approach W₁ and give k4 robust there. By reflection using y₃=C we likewise get p₅=k4, activating k4 at W₁. This contradiction concludes the case. Hence W₂ is high.

## 4. Even parity

In the mixed case we now know W₁ is full and W₂,W₄ are high. Every nonsender anywhere on Γ_Y is an exact pair since two adjacent full translates use at least four labels.

If y₀ sends, q₀ near W₅ has A: it lacks k and needs two central labels. Then q₁ near Y is 35 by avoiding A and the locally nonrobust pairs 34,45. Thus y₁=A, and of course y₅=A. This forces y₂,y₄ to send since each nonsender would have to avoid A at one neighbor and meet the opposite A. Also y₃=A since x₄=A and x₃=35. The same pattern results if y₄ sends initially, by starting with this last argument and y₅=A.

Thus any even parity has exactly the word

                            K A K A K A.

It cannot fill a whole generic side. Indeed for i=1,3,5 the returns W_{i+3}+u_i through Y would have 35 by avoiding A and locally nonrobust pairs. This gives true 3 rays at Y spaced 120° apart, straddling a full witness.

## 5. No cofinal diameter

By §4 it remains to bar the diameter sending at 2,5. First suppose W₄ has just S. In this case y₄ does not send and W₂ is full because it sends and is high. W₃ cannot be high: if it had S, the y₄,x′₄,p₄ column with x′₄=W₂+u₄ near W₃ would require six central letters; if full, the y₅,W₂+u₅,W₃+u₅ column forces y₅ to send throughout the neighborhood against its switch. Thus W₃ is low and its primary with W₂ has kE for E=A or D. Since y₂ sends, q₂=E, and q₁ near Y must carry the complementary nonactive pair 35 or 13 respectively. Hence y₁=E. But y₃=E as well, so y₀ would have to avoid E at its neighbor and meet E at its opposite, impossible.

We may therefore assume W₄ full. Then y₀,y₄ are both in B,C,D. Neither can be B. At y₄=B the adjacent nonsender y₃ must be D and x₄=k1, so the return x₃ avoiding y₃=D has to be 13, contrary to adjacency to x₄. The reflected test at W₄ gives the same contradiction for y₀=B. Thus y₀,y₄ are both in C,D. Neither can be C, since the adjacent disjoint A would have to meet its opposite in C,D. With both D, neither possible neighbor A,B meets the opposite D. This rules out the diameter.