# 262135, part 4: seam endpoints and the matching high case

[Overview](262135-full-exclusion.md) · [Setup](262135-1-setup.md) · [Matching high ports](262135-3-high.md) · [Next: remaining bridges](262135-5-bridges.md)

Assume s=x13+x23, x13 and H₁=x15+x16 nonzero. By parts 2–3, x14=x24=0 and 35 is not robust. Thus we have true A=13, B from 1 to {5,6}, C=34 and D=45, by the literal 3,4 transfers (x34=x45=s). Also E from 5 to {1,2,6} is true: 35 is absent so the 54 total is literal and nonzero by [part 1, §5](262135-1-setup.md).

The order of proof matters. We first obtain a restricted fact when 2 is absent at such a terminal. We apply it to seam endpoints in a **different** charge case, then return to the full matching high case.

## 1. Slot restrictions

Every slot contains a label in {2,3,4,5} by B. The 56 slot fails E, and 345 is excluded by C,D forcing 5,3. All singletons except 2 are barred, including 6. Thus a slot with no 2 can be P=14, X=35 or R=15,156. The 16 is barred by B.

At R the root 15 fails outright. Hence B is true cyclic 16 and forces 5, while E uses 25 or56 and forces 1. Thus R=15. Each neighbor must contain 2 by B and also 3 or4 by the other cycle root 26 or56, so it is Q=23 or T=24.

The slot opposite Q must omit at least two of 1,4,5, by the tangent list against R and the three witnesses (4 by the robust 13). Likewise that opposite T omits at least two of 1,3,5 (3 by the robust 16). If both neighbors are Q, an opposite slot is also disjoint from Q, leaving no possibility. If both are T the same applies. If they differ, the opposite of Q, disjoint from T, must be X, and the opposite of T, disjoint from Q, must be P. But at T against R the roots 16 and34 force 2, whereas at P they force 4 and1 respectively, impossible on a common axis.

In particular the circle has **no open arc with common 15 supports**. Any open arc with common 56 supports must be entirely in 256 by density of generic slots.

## 2. If 2 is absent, 16 or 56 is true

For this section suppose the 2 label is absent at p. Argue by contradiction, assuming neither 16 nor 56 is true. Then there are arbitrarily near 15 pieces in the 1 component on B and in the 5 component on E. Indeed take short subcontinua of the grouped arms through p and choose relatively open pieces off F₆. Take b and e on those pieces separately. At X the signs are

                    a=c opposite b=d=e     (U)

since A,C force 5, D forces 3 and 15 requires 3. At P we have

                    a=b=e opposite c=d     (V)

since A,B force 4 and C,D force 1; 15 requires 4. These sign comparisons use only collars of true arms and the component memberships of the nearby pieces.

On U, 1 and4 are both absent. A 35 seam cannot end there. Its literal 35 coefficient would be nonzero since the endpoint lacks 4 and has no exceptional 345 triangle. The 3 balance forces 23, then the 2 balance requires its high group. This is a matching high terminal without 4, impossible by part 3, §1. Thus X fills the open U interval I on each occurring lift, with width h≤60°. If no X occurs put h=0.

Every other slot lacking 2 is P. A row missing 4 requires X: the A root requires 25 across and there is no other slot lacking both 2,4. Thus a slot containing both 2,4 would need both neighbors X, impossible since they lie on distinct axes. Therefore each non-X slot has precisely one of 2,4, and consecutive non-X slots alternate.

If both lifts of X occur, some P borders X, so both U and V occur. Each endpoint of each lift must have 1 or4, by the same endpoint transfer as in the strict U interval. Both antipodal endpoints cannot have 4, by the two-circle comparison with rays c,d and arms C,D: one ray is strict and the 3,5 components are constrained on opposite sides by interior radii. Nor can they both have 1. If b is strict the 1 component and 3 component would force A on two circles. If instead a is strict, use the arbitrarily near 15 pieces of B in the 1 component. Their 5 points satisfy the opposite closed-side inequalities against the two endpoints by comparison with the 35 interiors: fix an interior radius on each lift, use all limiting 5 secants by the literal-pair theorem, and compare on the connected 5 arc up to the endpoint. This too forces a nondegenerate 15 piece on two distinct circles. The rays a,b are not parallel since both U,V occur. Thus both endpoint axes split the 1 and4 supports, and h<60° since outside 35 every allowed palette has 4. At each endpoint axis one of a,b and one of c,d must be tangent. As in part 2, §3, the sign orientations force c=−b,d=−a as vectors.

Consequently in the double-X case all axes outside the closed U interval have a=b opposite c=d. Moreover e=b as vectors. Indeed on I these two signs agree; just outside either endpoint of I there is no X on any shifted axis since h<60°, so the chart alternates P and slots containing 2. Thus e and b agree on both sides of the perpendicular of b, which is one of the endpoints of I, giving the assertion. In the single-X case its antipode cannot be P by the signs, so carries 2. The rest of the chart alternates P with 2 positions, giving V on the other two axes. With no X all axes are V.

On consecutive strict V positions the 3,5 are absent by the opposed a,c and d,e signs. On the A,B side, 1 is also absent and 6 cannot cut B. Thus binary 2/4 strips fix the phase there. If h<60°, every angular parameter has two such strict axes. The alternating phase extends across a single X by filling it as a 4, or across a double X by the two separate V pairs continuing in phase through the ends of its interval, as in part 2, §4. This contradicts the compulsory flip. For h=60° there can be only one X lift, so positions 2 and4 relative to X are both P, a crescent contradiction since 4 is mandatory outside 35.

## 3. The bridge without 4

Suppose x13=−x12 nonzero, H₂=x25+x26 nonzero, x23=x14=x24=H₁=0, p lacks 4. There are true A=13, F=12, C=35, E from 2 to {5,6}, G from 5 to {1,2,6}; the literal 35 and the further group at 5 use local absence of 4. The support contains 1235, no 6 singleton is possible. Choose e on a true 25 arm if one exists; otherwise take it on arbitrarily near 26 pieces of E in the 2 component.

### Three categories
Every row uses 1 or2 by C. No slot has both since F is robust. Classify positions as I containing 1, II containing 2 and O other. Adjacent categories are distinct. Slots 26 and56 are impossible (at 26 neither root of E works, at 56 no root of G). Thus O contains 4: it is 4,34,45 or345.

At any I, a=f by the 1 arc. On any I touching O the slot must be 15,16 or156 by disjointness from 4. At 15 E=26 could in principle choose 5, but needs a 1 opposite which is absent from O. Similarly for 156. Thus against O the signs are a=f opposite c=e (U): C needs 1 to use 4 from O. Also the 15 root at p cannot be present since its common choices 23,24,34 do not meet that I. Hence G uses only 25 or56, and g=e there since it too needs 1. At any I other than 14, E still forces 1 since a choice of 5 would require 1 across, which is impossible. Thus such an I cannot be antipodal to II, where e=f by the 2 arc.

At a II touching O, the row lacks 1. Thus E requires 3 versus 4. It is Q=23 adjacent to a 4 or45, since 13,35 are barred. At Q the signs are a=c opposite f=e (V). At its O neighbor C,E both force 4, so this O cannot be opposite a Q.

Nor can P=14 be opposite II. The only way to have e=f at P would be for E to use 4 there, so both neighbors must have 3 (1 already occurs in P), hence they are Q. Neither Q can be opposite I since a and f oppose on Q. Thus the two positions beyond these Qs must be O and the II between them is Q, impossible opposite P.

### Words
A chart without I would alternate Q with O, impossible by the preceding antipode restriction. A chart without II would have all three axes U and hence an open sign interval wider than 120° where 2,3 are absent. On the C,E side of a compact subarc still wider than 120°, 5 is blocked and a genuine 6 cannot cut E (neither 25 nor26 is possible against 6). This leaves only 1,4 on the wide strip, impossible.

With both I and II present and never opposite, neither can occur three times. Hence O occurs two or three times. With three O slots all on one parity, two II's would force a Q opposite an O touching another Q, impossible. Thus there are two I and one Q. With two O slots either the chart repeats I,II,O, or an antipodal pair of one category has the other two unlike opposite to one another. An antipodal pair O would leave either the repetition or I,II opposite. An antipodal pair I with the other pairs unlike would force a Q opposite an O touching the other Q. The remaining case is a pair of II slots, one between O slots and the other between I slots. Thus every I touches O and every chart has U and V. The V axis has one Q lift, except possibly two. If just one, positions two shifts away on either side are I.

## 4. No signed 35 endpoint lacking 4

### An endpoint of a 23 seam in the bridge

On a strict V axis, 1 is absent. A 23 seam endpoint q on this axis has x23 nonzero. Thus at q the aggregate x13+x23 is nonzero since x13=0, and H₂ is nonzero since 2 cannot use 1 and part 2 forbids x24≠0. Thus after interchanging 1,2 it is a single-aggregate high terminal with the other low hue absent. By part 3 it has the structure of §§1–2 above, with 1,2 exchanged. In particular q supports 5 and has a true 26 or56 by §2. On Γ_q no arc can carry 25, and any 56 arc also carries 1 (in the original labeling). No 26 arc occurs there either: the exact 26 slot fails both roots of the high group from 2 (26 itself is barred, 25 has no choices in 26), and 256 would include the barred 25.

At p no nearby 15 continuum exists since there is an I touching O. Take the 5 arm G at p. Since q supports 5, distances to q on this arm lie on the closed side prescribed by c, which is strict. On the other hand all sufficiently close F₂ secants at p lie on the opposite closed side of the disk centered at q. Indeed fix an interior point of the Q=23 seam ending at q, close to q. The literal-pair rule gives the strict f sign on this interior radius for all limiting F₂ secants. Compare from genuine approximations along the connected 2 arc to q and take limits. Thus any 25 part of the short G arm would have to lie on Γ_q, which contains no 25 arc. Any point of the arm outside F₆ would have a relatively open 25 piece yielding such an arc by boundary bumping: off F₆ the other possible pieces are 15, already barred by the local absence of robust 15. Hence G can be taken to be true 56. The same argument rules out true 25, so on E there are arbitrarily near 26 pieces in the 2 component.

The true G arm is not locally confined to Γ_q: otherwise it provides a 56 arc and hence a 156 arc arbitrarily close to p, contrary to 15 not robust there. Thus there are F₆ points approaching p with distance to q strictly on the c side, and from the 26 pieces of E also F₆ points approaching p with distance to q strictly on the opposite f side: otherwise a short nondegenerate 26 piece would be on Γ_q, which has no 26 arc. Approximate genuinely from the two sides. Comparing along the 6 component at q forces that entire component onto Γₚ. This is impossible since it is nontrivial and the nearby strict V positions at p cannot contain 6: they cannot be I by the incompatible signs, and O and Q have no 6. In the middle II of the double-II type, a 256 slot would have to meet one of 15,16,156, impossible by disjointness. A 26 slot already fails E. Thus no endpoint is possible on a strict V axis.

### The 60-degree contradiction

The 23 seams now fill V, which is one projective interval of width ≤60° and hence exactly 60° since every chart needs Q. Both lifts are impossible by the two-disk argument for the mandatory 1 endpoints (outside 23, 456 forbidden): U and V both occur so a,f are not parallel, one of them is nonperpendicular at a chosen endpoint axis, and the 2,3 components have opposite constraints by limits along the 23 interiors. With just one lift the angular word rule puts 1 at both relative positions 2 and4, impossible by the crescent.

In particular **no signed 35 seam endpoint lacking 4 is possible**. Indeed at such an endpoint at least one of x13,x23 must be nonzero, their sum is nonzero by the 3 balance, and there is no matching nonzero high group by part 3, §1 since 4 is absent. But H₁+H₂ is the negative of this sum, so exactly one low crossing and the opposite high group occur, the bridge just excluded.

## 5. Completion of the matching high case

Return to §§1–2 without any restriction on support 2. Use §4: a 35 seam cannot end where 4 is absent. As before no slot contains 15, there is no exact 56 or16, and no 345 triple. Thus the non-2 slots are P=14 and X=35.

At X the signs are a=c opposite d=e. Indeed A,C both force 5 and D,E both force 3. At P we have a=b opposite c=d. In particular 4 is absent at a strict X-pattern axis. Thus every X seam fills its entire projective sign interval on its lift (one interval, normalizing the a sign to positive). Its width h is at most 60°. Put h=0 if no such slot occurs.

Both lifts of X are impossible. Their two antipodal endpoints at either boundary axis must both support 4. At a boundary axis with either c or d nonperpendicular (one exists since there are two boundary axes), the 4 component has its two closed-side constraints, while 3,5 have opposite constraints by limits from the X interiors. This forces one of C,D to lie on two circles.

Any row missing 4 needs 25 across by A and thus has X (no other non-2 slot lacks 4). A slot 24 would require two neighbors X, impossible. Consequently each non-X slot contains exactly one of 2,4 and these alternate in consecutive non-X slots. The antipode of X cannot be P by the signs, so carries 2, as do both its neighbors at positions one step away from X by the alternating path. Thus 2 marks, and every other projective axis has a P lift.

At each P we even have e=a. A neighbor carrying just 2, or 25,26,256, forces E to use 4 there: for 15 it cannot use 1; for 25 there is no completion; for 56 it must pair 4 with 2. If there is no such neighbor, both neighbors are Q=23, since P cannot neighbor 12 or24 and its own non-2 neighbors are excluded by the 2 mark. But each Q has a=c by its 3 arc, so cannot be opposite a P. This would require X lifts or other 2 slots opposite both Qs, impossible since there is only one X and both opposite slots must lack 2. This proves the assertion.

Thus every strict axis outside the closed X interval has a=b=e opposite c=d. Consequently at consecutive such positions the A,B side lacks 1 and cannot have 6 by a B cut, while 3,5 are absent by the opposed a,c and d,e signs. Two binary 2/4 strips fix the phase. For h<60° every parameter has at least two such strict axes so the 2 phase cannot switch. For h=60° a full X seam needs the 4 crescent, impossible since both relative positions 2 and4 carry 4 on P slots. This closes the single-aggregate high turn.
