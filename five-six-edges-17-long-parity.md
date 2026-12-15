# 17. The four-edge path: no sender transition is possible

Part of [Five–six edges](five-six-edges.md). Use the hypotheses and notation of [Part 15](five-six-edges-15-long-mixed.md) and [Part 16](five-six-edges-16-long-flanks.md). The active path at Y is A=12,B=23,C=34,D=45. One full neighbor is given. We complete the proof.

## 1. Diameters against parities, with no full positions

Assume one cofinal word sends at 2,5 and another on a single parity, and no position W_i is full. No full-side hypothesis. Mark central slots participating in adjacent nonsenders by L for an active pair A=12 or B=23 present and R for C=34 or D=45. Such a pair is present because the only triple without any active pair is 135, and its complement 24 is inactive. Adjacent marks differ. Opposite nonsenders on a diameter have equal marks: if one opposition has differing marks then both do by adjacency, and the opposite active edges have to intersect by the union bound, hence each opposition is B,C, impossible at adjacent slots.

By rotation take the new parity even. Slot 5 switches to a low exact P, opposite in mark to any of the adjacent switched slots at 0,4 by the transverse low-switch rule. These latter positions have opposite old marks and cannot both change. Hence by reflection we may take the new senders to be 0,2. Write a for the old nonsender at 0, a low switch pair disjoint from P.

The adjacent slots at 3,4 exchange marks (the old 3 has the mark of a, the new 4 must be disjoint from P). Both sites must be high, hence have list S. Indeed a low site changing marks needs both B,C and therefore has 234. If both were low the neighboring generic lists of size at least two would be impossible. If just one were low it would have 3 through against the transverse S witness, since 24 is inactive.

Write q_j=W₄+u_j. On the new samples q₀=P: it approaches W₅ of list k+P, cannot send against y₀ and needs two central letters. The return q₁ near Y must avoid P and y₁ and contain no locally nonrobust active pair of Y. If P=A then q₁=35, leaving y₁=A or 124. Neither works opposite the disjoint mate C or D of P at 4. By reversal we only have to treat P=B. In this case a=D and the new y₄=D. The choices for q₁ are 14 or 15, so the only nonsender y₁ allowed opposite D is C, and q₁=15. (A triple would have to contain D.) Thus 15 and B are active at W₄.

The opposite C,D give pure and different sectors in 12 at Y, isolating Y among sites supporting both 1,2 by opposite strict limiting signs. Thus both short punctured returns on Γ_{W₄} have only low points. The site W₁ carries C on the new samples and A or B on the old ones (adjacent to switched D). Thus k is absent at W₁ since no W_i is full.

Only the two sender sets just considered are possible near the limit: positions 1,3,4 lack k and 0,5 are adjacent. In all {0,2} words the same new restrictions hold, and in all {2,5} words y₁ is A or B, yielding q₁=35 or 14 or 15. Since 5 cannot pass through Y on Γ_{W₄}, 14 must occur cofinally. By the return-class test of Part 16 §2 a punctured side with cofinal 14 is constantly 14. The cofinal 15 must therefore be on the other side. But this gives antipodal limiting directions of 1 at Y, impossible by the opposite strict signs in 12 already obtained.

## 2. Six full positions

Here even a single cofinal diameter is impossible. Work on a sequence on one physical side σ, with all indicated lists fixed. For each nonsender y_j the translates W_i+u_j have pairs alternating around the i-hexagon, since neighboring lists are disjoint and use the complement of y_j. The return at i=j+3 is central near Y; call it T_j. The other pair is k plus a label a_j. It is active at all W_i with i≡j modulo two, but robust at W_{j±1} as W_{j±2}+u_j approaches these sites. Thus no a_j value recurs at a nonsender on the opposite parity. By the nonrobustness of the path edges near Y the possibilities are

                   y_j         T_j        a_j
                    A           35          4
                    B           14          5
                    B           15          4
                    C           25          1
                    C           15          2
                    D           13          2.

Set the senders at 0,3. The opposite marks at 1,4 agree, as do those at 2,5, by the first paragraph of §1 (which is intrinsic to the single word). Reverse the path so that slots 1,4 use A or B. They cannot both be A by the table, nor both B since that would repeat D on opposite parities at 2,5. By a half-turn place A at 1, B at 4. Then 5 has D and 2 has C. The table forces respectively 35,25,14,13 on the returns for slots 1,2,4,5.

The two opposite unions 123 and 345 give pure and different sectors in 45 and in 12 respectively, so all four hues have true rays and full signs at any of their corresponding activations. In particular the cofinal 1 directions σe₃₃₀ and σe₃₀ from slots 4,5 cannot have opposite signs on a 12 radius. For σ positive they do, at 60+t for small positive t. For σ negative use instead the directions σe₂₁₀, σe₁₅₀ of 5 from 2,1: they have opposite signs at 300+t for small negative t, a 45 activation. This contradiction needs no assumption that the returns fill an interval.

## 3. Excluding diameters

Consider a whole generic side consisting entirely of diameters at a phase with a full position. A low flank at any full position contradicts Part 15 §5 or Part 16. Thus all full positions are flanked by high sites. An isolated full position with flanks of just S forces two distinct nonopposite senders throughout. A proper consecutive block of two to five full sites with S outer flanks also fails by [Part 8, §3](five-six-edges-8-fork-words.md), which uses no fork hypothesis in that block argument. Six full sites contradict §2.

There exists a phase with a full position by hypothesis. Thus diameters cannot occur at all generic phases. If both diameters and nondiameters occur, take the endpoint toward a nondiameter of an interval maximally filled on generic parameters by **any** diameter classes. At this point some diameter and some parity are cofinal. The preceding paragraph and §2 exclude a full position, and §1 excludes the remaining boundary. This proves the assertion.

## 4. A parity change with no full positions

The disjointness graph of the four pairs is the path 23—45—12—34.

Suppose a switch of sender parity between nondiameter classes has a full generic side and no full positions. In this statement the cofinal other parity suffices. Every changed position is then a low K-switch, its pair fixed on the nonsending side, and an adjacent nonsending slot beside this pair must be its exact disjoint active mate (a complementary triple is barred by the low switch). Thus the local comparisons of [Equal five, Part 3 §3](equal-five-edges-3-parity.md) and [Part 4 §§1–2](equal-five-edges-4-detours.md) apply without change: they use only these local switched pairs and the disjointness walks, transversality, and for a high *unchanged* slot the fact that it has exact S and its low primary pair with Y has a sender cofinally. The latter follows since, on the circle of this unchanged high site near its switched low neighbor, absence of the sender throughout would force both central letters through against the transverse Y witness. These comparisons exclude all but opposite omissions, then the detours of unequal legs. No global absence of full neighbors is used in those comparisons. In particular their translated high-row test at an unchanged position uses its exact S and the switched low neighbors only. The partial-pole argument for the unequal legs uses [the projection bound, §2](equal-four-1-contacts.md).

With equal legs, the words, in cyclic order beginning at one unchanged position, read

                 P Q K M K Q          M K P Q P K.

Here P,Q are disjoint and M is a cross edge. Indeed the slits give true rays in their leftover z at 210,330 for the first side negative, so both unchanged positions lack z and are low. The two low crossed pairs must agree by the active path. Reversing the path names and if necessary exchanging the unchanged positions by a half-turn while reversing the sense of the angles, take P=12,Q=34,M=23,z=5. Thus **4z is active**. All witnesses in z lie strictly in the upper or lower open sectors (60,120),(240,300) by the two true z rays and the low switched endpoint lists. In particular choose an interior 4z activation with projective representative h strictly in (240,300). Both true z rays project positively on h. Every limiting 4 direction hence has strictly negative projection there.

On the first word the opposite union 123 at 0 and 3 gives opposite binary 4z sectors near the vertical at Y. These are pure by activation, with different hues by a full witness (choose a nonexceptional radius). Hence 4 also has a true ray and every full z direction projects strictly positively on h. The opposite union 234 in the second word gives 1z sectors including arbitrarily near the upper vertical, which must be pure 1 there. For any fixed sufficiently close such direction just above 90, use the 12 activations at 120 and 240 approached from above. Their projections of that direction have signs +,−. Consequently all limiting 2 directions have nonpositive and nonnegative projections on e₁₂₀ and e₂₄₀ respectively, putting them in [210,330]. Each projects strictly positively on h. This contradicts the mandatory robust 24 contact at Y: 2 already lacks 1 and 3 as robust neighbors.

## 5. A full position with two low flanks at a parity change

Suppose without loss of generality that X=W₀ is full, W₁,W₅ are low k+P and k+Q, a whole generic side has even sender parity, and the opposite side has cofinal odd parity. Recall X activates k to all members of P∪Q, hence these pairs intersect. We use A=12,B=23,C=34,D=45. Denote the side sign by σ. The even side has y₁=P, y₅=Q; at least one of y₂,y₄ sends. When y₂ sends x₂=P, and similarly for y₄. A nonsender adjacent to the fixed primary at 1 or 5 is an exact mate by the low-switch rule. In particular a nonsending y₂ must avoid P and meet Q, and symmetrically for y₄.

**Equal pairs.**

Both y₂,y₄ must send. If P=A then x₃=35, and if P=B then x₃ contains 1, by avoiding P and the locally nonrobust active pairs of Y. These are the two options up to reversal.

The two positions 2 and 4 each yield at least one of these same labels on a true ray at Y. Specifically if W₂ is high, W₂+u₅ avoids P and gives 35 or a pair containing 1 just as x₃. If W₂ is low it is a switch (y₂ nonsends on odd samples), its pair disjoint from P by adjacency to W₁. Use the one-sided slit on this pair against y₅=P. For P=A the leftover is 3 or 5, and for P=B it is 1. The test at W₄ uses y₁=P in the same fashion. Thus we get the rays σJe₃₀₀, σJe₆₀ in addition to σJe₁₈₀ from x₃.

Three equally spaced true rays of the same hue straddle a full witness. The one remaining case is P=A and the two low switched pairs C,D in some order. The switch with C carries 3. The D switch gives a true 3 slit ray, which together with the 3 ray from x₃ straddles the C switch. (For C at W₂ the rays are σe₁₅₀ and σe₂₇₀.) Impossible.

**An end and its neighbor.**

Take P=A,Q=B by reversal and reflection. Then y₄ sends and x₄=B. The other y₂ cannot also send since x₃ would have to avoid 123, leaving only the nonrobust 45. Thus y₂=C, y₃ a nonsender adjacent to C. As x₃ avoids B it is 14 or 15. But y₃ must be A or the complementary triple 125, impossible.

**The two middle pairs.**

Take P=B,Q=C. Then y₀ sends (no active pair avoids B and C), and y₂ is K or D, y₄ is K or A. We always have x₃=15. Indeed if both send the return avoids B and C. With y₂=D, y₄ sends and x₃ must be 15 or 25, while y₃ is A,B or 123, excluding 25 and leaving only B when x₃=15. Likewise y₄=A forces x₃=15, y₃=C. In all cases y₃ is B,C or 234. So we have 1 and 5 true at σe₂₇₀.

### No cofinal sender at 3

If W₃ were full, neither W₂ nor W₄ could be full: that would make B or C a mixed flank. At least one of them sees k, so is low; then the other cannot be high by the mixed tests of Part 15 §§1–2 at W₃. With both low they have switches D,A respectively (they are low primaries against X′=W₃ and disjoint from their adjacent switches). These flanks are disjoint, impossible.

If W₃ sends cofinally and is low it has kB or kC. Suppose kB, reflecting and reversing if needed. Then y₄ always sends on the even side as y₃=B. At W₄ a low switch with A would contradict the neighboring B, so W₄ is full. This full site too has B,C flanks, and the same even parity. Hence the same x₃ return test recentered there gives 15 at σe₁₅₀. But W₂ carries 5: either it is high or it has D by the even samples with y₂=D or by a low switch with pair disjoint from B. The two rays in 5 straddle W₂.

Thus y₃ nonsends in a whole neighborhood. Neither W₂ nor W₄ can be full: a full one would force W₃ high by the low-primary rule, again putting B or C at a mixed flank.

### The remaining row

If both y₂ and y₄ send cofinally on the even side, both endpoints are low switches with pairs D,A. On odd samples y₃ would have to avoid both, impossible. Thus say y₂=D throughout the even side; y₄ sends. The opposite D,C yield pure opposite sectors in 12 at Y, so Y is isolated among nearby points supporting 1,2 (the resulting true rays force opposite full signs at an interior 12 activation). The two short punctured returns on Γ_X therefore have only low points.

Use the return-class argument of Part 16 §2. The opposite side to x₃=15 must be 24. Indeed a fixed 14 or 25 would pass one hue through; the remaining class within 135 would need both 13 and 35 cofinally, contradicting active degree at 3 since k3 and 34 (from x₄) are already active at X. On the opposite side x₂=x₄=k3. Thus y₂ and y₄ both nonsend. The nonsender y₃ would have to avoid 24, leaving only the triple 135; its nonsending neighbors would then need the inactive 24. This is impossible.

This excludes a whole side of the parity of the full position when both flanks are low.

## 6. A minimal boundary

Both parities occur by the 60° shift. A boundary means a phase with both parities cofinal, not necessarily an isolated change. Choose such a phase minimizing the number of full W_i. In a sufficiently short open neighborhood every boundary has **exactly the same set** of full positions: no additional ones by closedness and no loss by minimality. Also each low position stays low there. Either desired parity can be taken on a whole generic side at some boundary in this neighborhood: start in an open interval of that parity and advance toward a generic point of the opposite parity, stopping at the first endpoint of its maximal generic run. The latter parity is cofinal on the other side by construction.

No full positions at all would contradict §4, and all six contradict [Part 1, §4](five-six-edges-1-rules.md). If a full W_i has a low flank, take the whole side's parity to be that of i. Two low flanks contradict §5, and one high and one low contradict Part 15 §4 (its normalization has W_i at 0, and every even-parity sample gives the forbidden whole-side pattern).

Hence all full positions have two high flanks at the minimal boundary. If one has two flanks of just S, the two positions at ±120° from it send throughout the neighborhood, as in §3. Otherwise take the start W_i of any consecutive full block of length at least two, with the preceding position of just S. Again the position i+4 sends throughout the neighborhood by that same column argument. Either permanent sender forbids the two parities.

This eliminates the last active graph at a five-site with a full neighbor in the stipulated component.