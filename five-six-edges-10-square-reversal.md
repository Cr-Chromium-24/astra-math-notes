# 10. Four-cycle: classes and diameters

Part of [Five–six edges](five-six-edges.md). Keep [Part 9](five-six-edges-9-square-diagonal.md), with X a full neighbor, Y=0, H_Y consisting of all cross pairs between the selected diagonal A=13 and B=24.

## 1. No change of class away from full positions

Fix any phase W_i=e_{60i} with **no full** positions. All six positions then have nonaxial bearings relative to X: neither lift of X can be one of them. A high position has exact S, stays nonsending nearby, and by the diagonal lemma its diagonal return is available: on Γ_{W_s} near Y there are exact A arcs, so the opposite slot y_{s+3} lacks A cofinally by the column. It must then send: if it carried just B+z, the opposite y_s would also have B+z by the union bound. The two opposite isolated slots would need four sending neighbors. Hence the opposite of a high position supports k. In particular **opposite high positions are impossible**.

At a low position two cofinal nonsending cross pairs have the same A mark. Otherwise if disjoint the limit is high; if intersecting they force a low robust triple containing A by the short shift argument, barred by the annular paths. A triple with an A mark would already make the limit high if a different mark were cofinal. Thus opposite slots cannot both change between different binary marks here: each such change would need a high position. All changes between sending and nonsending are low K-switches with a fixed exact cross pair, and adjacent switches must use complementary pairs.

### Changes involving a diameter

Use C,D for the two A marks. A diameter with senders 2,5 is C D K C D K up to mark names. Against a different diameter take new senders 1,4 by reflection. The changed slots 2,5 acquire C by the adjacent switch test; thus 0,3 become D, forbidden.

Against a parity word take new senders even after choice of cyclic origin. They cannot include both 0,4 since switch 5 would need to oppose both marks. Thus take 2,4 up to reflection. The new mark C at 5 forces D at 0, and at 3 by opposition: both are actual binary marks, since an opposite slot without A would force the same B+z triple at both and thus four sending neighbors. Again impossible.

### Parity changes

A double at 2,4 reads C D K C K D because 5,0,1 are adjacent nonsenders; its opposite 3 cannot be a B+z triple. A triple against a double gives five consecutive changed slots, forcing identical marks at the three original nonsending positions 1,3,5, impossible. A double against one of opposite parity with adjacent omissions, say new senders 3,5, has new word E F E K F K. Switches 2,3,4,5 would force E,F both opposite C. With opposite omissions the second word is E K F E F K, forcing F=C and E=D: both opposite positions 0 and 3 change marks, impossible by the high test above.

If two opposite triples of senders are cofinal, all six switch and their fixed nonsending pairs alternate two complementary pairs. This fixes the only two possible nearby words: at least one of each opposite pair must send, since otherwise its two nonsending pairs would be disjoint. Take a nearby boundary between these two generic words with one on a full generic side. The one-sided slit on the three opposite positions gives three true z rays at Y spaced 120° apart, straddling X. No such change is possible.

Thus every phase with **no full** position is interior to one sender class.

## 2. Full position alternatives

At any phase with full W₀=X (Y=0, W_j=e_{60j}), its two adjacent positions W₁,W₅ are either both exact S, or both low k+P,k+Q with P,Q cross pairs. For completeness, a low primary must have this form: central-only would force a triangle at Y by transverse comparison against X, and k cannot pass through against X. At X, all k–P and k–Q links are active arbitrarily near these low positions respectively, by the two-label minimum against X and the impossibility of a central letter passing through against Y. Hence P,Q intersect by the active-degree-three bound at X.

If W₁ is high, consider the three mutually disjoint lists y₄=u₄, x₄=X+u₄ and W₁+u₄ near Y, with u_j=R_t W_j. The last two lists need two letters each and the return avoids k. If y₄ nonsends it is an exact cross pair. The return cannot take the complementary cross pair (active at Y), so carries z. If W₅ were low, on sending y₄ samples x₄ would be its cross pair, again forcing z on the return. This gives z through Y against X, impossible. Thus W₅ is high. Moreover y₄ sends cofinally and so by symmetry does y₂. Two adjacent full positions therefore propagate to six full positions, impossible by Part 9 §4. This proves the alternatives.

In the two-S case y₂ and y₄ send **throughout** a neighborhood: the same column test for y₄ requires six central letters if y₄ nonsends, since x₄ and the return both lack k. Likewise at 2. Thus only the even class is possible there.

## 3. Two or more projective z witnesses

Suppose z has witnesses in at least two nonparallel directions from Y. If some diameter occurs, extend its generic sender state to an endpoint with another sender class cofinal, available by the 60° shift. By §1 some W is full. Take W₀ full; its neighbors are both low by §2. All diameter nonsenders are exact cross pairs by Part 9 §3. A matched diameter means the opposite nonsending pairs are identical.

A diameter sending at 1,4 would have y₅=Q,y₀=Q′ the complementary cross pair. If matched then y₃=Q′, but x₄=Q by the y₄ column, so x₃ near Y has at most z left. The same holds by reflection for senders 2,5. For a diameter sending at 0,3 one has y₁=P, y₂=P′, y₅=Q, y₄=Q′; matching would require P,Q disjoint. So at least one mismatched diameter occurs in the row. This conclusion only needs any one full-side endpoint.

By Part 9 §5, z1,z3 are now nonrobust at **every** high neighbor, and A is active at each (use the two projective z witnesses). At X the A member of P has links in H_X to k and to the other A member, and is not robust with z. It must therefore have both members of B as robust neighbors. Likewise for the A member of Q. In particular P,Q are robust at X. Thus x₂,x₄ near the two low positions always have k, and y₂,y₄ never send. So the diameter on the full generic side sends at 0,3. Since opposite A marks agree, P and Q must differ in their A members. They meet, so after naming

                     P=12, Q=23.

All four cross pairs are now robust at X. By reflecting the angular setup and renaming 1,3 as necessary take the full side positive. Thus

           y₀ K,   y₁=12,   y₂=34,   y₃ K,   y₄=14,   y₅=23.

## 4. The outer two slots

The true k ray at X along Γ_Y has bearing 90°. By the k1,k2 activations approaching W₁ on Γ_X (radii tending to 120°), every direction of the full 1 and 2 supports at X has nonpositive projection on e₁₂₀. Similarly by the k2,k3 activations near W₅ every 2 and 3 direction has nonnegative projection on e₂₄₀. Here use the strict opposite signs at each nearby interior activation, then take the weak limit.

At any sufficiently small generic t>0, the column and adjacency tests give

                 x₁ ⊆ 34z,      x₅ ⊆ 14z,

since x₂,x₄ have k. At bearing 30+t near X the three letters 1,2,3 are barred by the preceding projection signs. Also k is barred by the arc at x₂ (this bearing is tangent to its radius), and all x₅ letters by the opposite arc there. Thus x₅ cannot include both 4 and z. Nor can x₅ be 14 since this pair is robust at X. Hence x₅=1z. Now if x₁ included 4, the x₀ list, avoiding x₁,x₅ and k, would be contained in 23, again robust at X. Thus x₁=3z.

Consequently a short punctured ray at 30+t has only 4. The same holds at 150+t: the 1 and 2 directions there are forbidden by the e₁₂₀ test, and the x₁,x₄ arcs bar 3,z,k. These two true 4 rays straddle Y from X. This rules out all diameter endpoints under the two-direction assumption.

## 5. A single projective z witness

Otherwise choose W₀ full, fixing phase 0. Every phase strictly between 0 and 60 has no high positions. By §1 the sender class is fixed on this interval of generic parameters. If a diameter occurs it therefore fills the interval, and all other generic intervals by shifts.

On this interval each of the two adjacent cross-pair blocks is constant. A change of its complementary pairs would give adjacent low sites each containing two cofinal pairs. The pairs must meet, else the site is high, so the two sites would have triples sharing the two changed letters. This is forbidden by the low shared-two test (both triples central). Constancy follows by finiteness and connectedness.

The low neighbors W₁,W₅ of W₀ both send cofinally and both nonsend cofinally. Thus the two diameters on the sides of 0 send at 1,4 and 2,5 in some order. In fact the diameter on (0,60) sends at 1,4 and that on (−60,0) sends at 2,5, since a negative sample at index j equals a positive-interval sample at index j−1. On (0,60), y₅=Q, y₀=Q′. Therefore on (−60,0), y₁=Q′, so P=Q′. This contradicts the required intersection of the two low pairs. There are no diameters in either case.
