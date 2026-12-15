# 520191, part 3: direct terminals with an internal edge

[Overview](520191-full-exclusion.md) · [Previous: the direct triangle and the extra mark](520191-2-direct.md) · [Next: the remaining direct terminals](520191-4-direct-end.md)

Suppose Gₚ contains 12,13,14,23,24, p has a true projected A=1–23 contact and true B=14, and there is true D=4–236. By [part 2, §§1–4](520191-2-direct.md) there is no true 12 through p, and by part 2, §5 5 marks. We exclude this configuration. We do not require 15 to be absent.

## 1. Strict signs and two types
There is a sequence of robust 13 displacements through arbitrarily short A pieces approaching p: if any short nontrivial such continuum had no 13 pieces, it would be a true 12. Choose limiting ray a on these, b,d on B,D, and c on nearby robust C=24 continua. Work at a maximal full 5 parity interval endpoint off the finitely many perpendicular directions of these four rays. All strict projection patterns persist nearby. Each non-5 slot carries 2 or 3; if it lacks 3 it is 26 or 246 and both neighbors carry1 by the 24 root. Each 5 slot lacks 3. No singleton 6, by projected clearance.

Use the reflected sums of [part 1, §2](520191-1-activation.md). With one non-5 summand and one 5 summand, choose a radial majority of A,B,D. The reflected point excludes 1 and 4 by brackets, and excludes 5 and at least one X hue (X=23). Against a genuine remaining hue (2,3 or 6), at a cut of A the actual 1–X root requires the apex in 45. At D it requires 1 or 5, since the actual root is 4h with h in 236. These requirements apply whether the reflected point is 6 or a remaining X label, using genuine approximation. The moving-apex rule at the non-5 summand, with its central 5 mark on a full side, gives 4 for A and 1 for D. Choose the lift where this 5 is on the full side; by antipodal reversal of both the radial order and the parity the target projective axis is independent of that choice.

If A,D agree at the source this gives both 4 and 1 at the target, hence all three signs there agree by nonstraddling on the 4 and 1 components. Impossible: solve the exact A hit at the source on a shrinking 13 continuum with D held fixed, using the full variable of size comparable to the displacement and an opposing variable in an open chart at negligible distance. Approximate by a genuine hit preserving the margins. The A apex y requiring 4 at the target k has radial excess y·y−1=2z·qₖ+o(|z|) for the displacement z, contradicting a fixed B blocker at k. Hence a,d oppose on all three projective axes.

Write U for AB agreement (so 4 absent), V for BD agreement (so 1 absent). The same reflected demands show that each U points to a V and each V to a U, using its majority radial order. Thus both types occur. There cannot be two V: in that case every non-5 summand contains 3 since each position neighbors a V lacking 1. At a V source C shares a strict sign with A or B. Solve the exact C hit with that true blocker fixed; the summands exclude 3,5 and now the point has to be genuine 6. The 24 cut demands 1 at both neighboring axes, impossible at the other V. Here the full-side variable can be either summand; the 3-bearing one when sparse is chosen on an open chart and its margin preserved. All exact-hit arguments use genuine-wheel approximation as in part 2, §2.

Thus there is exactly one V. Normalize its two lifts to 0,3 in absolute positions qⱼ=e(60j), with a signs +++ at 0,1,2 and b signs −++ there, d opposite a, reflecting if needed. To see this normalization, orient the U lifts 1,2 consecutively with a positive on both: a change of a sign between them would make b change there too, hence a,b would agree everywhere. Reflect to choose the adjacent V lift before them positive for a. With this normalization the negative-offset phase has 5 at even positions. Indeed for this phase a source j with majority sign m=± points to its non-5 summand at j+(−1)^j m, and the other phase reverses this. The U at 1 must point to the V at 0, proving the phase choice.

## 2. Forcing the U arcs

Near the endpoint every non-5 slot on U is 123 or 36. It cannot lack 3 because a neighboring V lacks 1; 4 is barred on U, 13 and 23 are robust and 3 supported. If it is 36 both neighbors must contain 2: B14 can only use 3 there unless the neighbor has 2, whereas the A13 displacements need 6. Their signs agree. Thus both neighbors are 25 (no 4 at U, no 1 at V, and disjointness rules out 6 and 3; a 245 triple is impossible). But at 25 opposite 36 across a row every A root, 12 or 13, requires 5; every possible D root also requires 5 (34 has no choice across this row, and 24,46 need 35). As a,d oppose on every axis, the two radial collars make this slot a singleton 5, impossible. Thus the U non-5 slots are 123.

Every U carrying 5 neighbors such a 123, so can only be 5 or 56, since 4 is absent on U. If 56, the bilateral tangent test against its antipodal 123 leaves at most 4. This singleton has a witness by the A demand in §1. Hence all U 5 slots are genuinely 5.

## 3. The 123 reflection trap

More generally suppose a flip at zero has this same pattern at positions 1,2,4,5: on nearby available negative charts U positions 1,5 are exact 123 and 2,4 genuine 5; on positive charts these switch. One side is full and the other has charts arbitrarily close. Assume the true contact B=14 has a strict minus displacement at position 0 and p lacks support 5 (automatic here).

For v<0<w on these respective charts, both reflected sums
     x=e(−60+v)+e(60+w),   x′=e(120+w)+e(240+v)
are genuine 6: the first is inward at 0 and the second outward at 3, so the strict B blockers exclude 4, and each has a 123 and a 5 summand. The strict signs are antipodal since this is the nonexceptional case. They share a near-p apex
     z=e(60+w)−e(60+v).
Indeed x−z=e(v), x′−z=−e(w). Each corresponding 5 summand (e(60+w) for x, e(240+v) for x′) is a unit-equilateral apex over that edge.

If the negative side is full, take w→0, varying v through its full-side charts. The limits z(v)=q₁−e(60+v) form an arc through p on the circle about q₁. For generic v the edge from z(v) to x′(v)=q₂+e(240+v) has a **genuine 5** apex e(240+v), and x′(v) runs on a full F₆ arc by closedness. Its tangent is transverse to that edge, whose direction is −e(0). Hence z(v) misses all three of 4,5,6. Indeed for 4 or 6, approximate z(v) genuinely in that hue, solve unit distance on the F₆ arc by the strict transverse bracket keeping the 5 margin, and translate the arc point to genuine 6 keeping the other two margins. This violates the 456 prohibition or properness. Hue 5 was already excluded by the genuine 5 neighbor. If the positive side is full, take v→0 instead and use x(w)=q₅+e(60+w), with genuine apex e(60+w), to obtain the same assertion on the arc about q₄. It is important to use the companion reflection to retain a genuine 5 margin when one variable tends to zero; closed inclusion in the union F₁∪F₂∪F₃ alone would not suffice.

The center q₁ (respectively q₄) supports all of 123 with all three pair roots, from its full-side exact 123 arc. Thus on the new arc neither a singleton from 123 nor any exact pair among 123 is possible. By density of generic v (respectively w) and generic charts on the new circle, the arc lies in F₁∩F₂∩F₃. This gives true 12 through p, contrary to part 2, §§1–4. All phase endpoints in the stated branch must therefore occur at finitely many exceptional parameters. An isolated switch with full intervals on both sides is compulsory.

### Finite signs at the isolated switch

Take a compulsory isolated switch; normalize it to have the 5 mark at the even slots on the negative side. A, B, D, C stand for the four finite sign rows of the previous notes with projections a,b,d,c. A finite sign at j is +,−,P according to distance below, above or equal to one from the unit point qⱼ, on small nonzero displacements taken in arbitrarily short arm continua through p (for A using points where 13 is robust, available since no true 12; for C use points on nearby 24 continua). Take one common subsequence of fixed signs and limiting unit directions. Each row has 2 or 3 consecutive pluses and at least 3 consecutive minuses, with at most one pin P. Opposite positions have strict opposite signs unless their common axis is tangent to the limiting ray, when also (−,−),(P,−),(−,P) are possible. Starting at a pin the row is P,s,s,−,−s,−s.

For these finite signs redefine Vⱼ to mean strict opposition of A,B and Uⱼ to mean strict opposition of B,D. The former bars 1 at qⱼ, the latter 4, by nonstraddling on the corresponding central component. At any majority of A,B,D of strict sign m at j, the non-5 summand of the corresponding reflection is at k=j+(−1)^j m.
* An A majority demands 4 at qₖ, hence not Uₖ. Moreover if a is nontangent at k then Aₖ cannot agree with a strict Bₖ or Dₖ. A D majority analogously demands 1 at k, so not Vₖ, and for d nontangent there Dₖ cannot agree with a strict Aₖ or Bₖ. This is exactly the radial comparison of the ordinary proof applied at equal opposite offsets, solving the A or D hit first. The reflected point is genuine after an arbitrarily accurate approximation. The full 5 arc excludes 5, the two active blockers exclude 1,4; whether the remaining hue is 2,3 or 6, the A cut requires 4,5 and the D cut 1,5 at the apex. The moving-apex estimate excludes 5 at the indicated neighbor.
* No two V positions are consecutive. Indeed at a V source with C not pinned, solve the C hit with its matching true A or B blocker held fixed. Both neighbors of this V on either phase, whenever non-5, contain 3: a non-5 slot without 3 is 26 or 246, requiring 1 at both neighbors. Thus the reflected point must be genuine 6 after approximation; C demands 1 at both neighbors. Consecutive V would require C pinned twice.

## 4. An AD source can target only a B pin

Suppose A,D have the same strict sign at j and let k be its target. The 1 and 4 demands there require all strict signs among A,B,D to agree if B is strict (including the case of a single strict sign). If A,D are both strict there, radial comparison makes both a,d tangent at k. If just one is strict, radial comparison makes that ray tangent and the pin makes the other tangent as well. If both are pinned both are tangent directly. Thus in all cases of strict B the rays a,d are the same, as they agree at j. On either neighbor of k they have matching, nontangent signs. When at least one of A,D is strict at k it has a majority there with B, contradicting its radial comparison on the target neighboring axis. If both pinned, the AD minus majority at the antipode of k gives the same contradiction. Thus B is pinned at k.

The target map for a fixed sign m is a perfect matching, so at most one AD minus overlap is possible. A plus overlap would give a minus overlap at the antipode, with its own antipodal target and hence a second B pin. Thus there is **no AD plus**.

## 5. Eliminating the single minus overlap

If present, rotate by even shifts or reflect by j↦1−j to put it at 0. It targets 5, so B5=P and
                B0=B1=s,   B2=−,   B3=B4=−s.
At least one of A,D has a nonplus antipode 3 (no AD plus), hence is tangent to axis0 with its signs at 1 and 2 equal to some u=± and those at 4 and 5 equal to −u.

First suppose A has this form.
* If u=+, then s=+ gives AB plus at 1 targeting U0, impossible. If s=− then 1,2 are consecutive V.
* If u=−, then s=+ gives consecutive V at 0,1; s=− gives AB minus at 1 targeting 2 where A2=B2=− with a nontangent, impossible.

Thus D must have this form.
* If u=+, s=+ gives BD plus at 1 targeting V0. For s=−, both 1 and 2 are U and any A minus there would give AB minus targeting the other. Since A cannot be plus there either, two A pins are needed.
* If u=−, s=− gives BD minus at 1 targeting 2 where B2=D2=− with d nontangent. For s=+, neither A1 nor A2 can be minus (a second AD overlap). A1 cannot be plus since AB plus would target U0. Hence A1=P and A2=A3=+, giving consecutive V at 2,3.

This proves there is **no AD strict overlap of either sign**. In particular the limiting rays a,d have angular separation at least 120°: their finite plus blocks are disjoint, and a block of two pluses is centered on the limiting ray, while one of three has center within 30° of it. The same proof applies to arbitrary displacement choices on true D and on true projected A (for the A radial comparison the exact hit may use any actual 1–X root), although the slot-36 comparison uses a chosen 13 approach.

## 6. Classifying the finite rows

Normalize by even shifts or reflection j↦1−j, preserving 5-even on the negative side. No AD strict overlap implies their plus blocks extend to complementary three-blocks just by filling each pin as plus: if the two plus lengths sum to 5, the remaining position needs a pin, and if they sum to 4 both uncovered positions need pins. Each row with 3 pluses has no pin. Thus we can take
    A=+++−−−, D=−−−+++,
with A optionally replacing one of 0 or 2 by a pin, and D one of 3 or 5.

### B must cross between 0 and 1
No consecutive V is possible. Hence B4 is not plus, since B4+ would share a neighboring plus at 3 or 5, both V with 4. The pairs B0=B1=+, B1=B2=−, B3=B4=− are impossible: respectively AB+ at 1 targets U0, BD− at 2 targets V1, AB− at 3 targets U4. Thus B3 is positive or pinned unless B4 is pinned instead. If B4=P then B5=B0=s, B1=−, B2=B3=−s, so s=−. If B3=P then B4=B5=−, B0=−, B1=B2=+. If B3=+ then B2=+, B0=− (except an impossible B0 pin: it would make B3 minus). Consequently the possibilities are
    B=−+++−−, optionally pinning 1 or 3;
    B=−−++−−, optionally pinning 4.
In the second case A0=P by no consecutive V at 0,1.

Write a,b,d for limiting directions, a taken on robust 13 approaches within A. The isolated switch has 5 at even positions on negative charts, odd positions on positive charts. Use k−,k+ for positions with those angular offsets. The finite signs are
        A=+++−−−, D=−−−+++, B=−+++−−,
each with at most one pin replacing either end plus, except B may also be −−++−− with an optional pin at 4 and necessarily A0=P. The angles of a,b,d lie respectively in [30,90],[90,150],[210,270]; b=150 in the extra case. From the disjoint A,D plus blocks the separation of a,d is at least 120°.

## 7. Four outer positions

The non-5 slots 1−,5− and 2+,4+ are the outer pairs. In comparing signs, the following distinction is important.

* Opposed A,B blockers exclude 1 and opposed B,D blockers exclude 4. One can use signs either of the limiting projections at the actual chart or of fixed strict displacements at the endpoint, which persist nearby. This is direct nonstraddling on the respective central components. Both signs of B alone exclude both hues.
* In invoking the complete shifted wheel choices in a collar we use strict **limiting** signs at the actual chart, so the cut lies arbitrarily close to p compared with the chart margins. A special case of a fixed blocker will be proved directly below.

Position 5− lacks 4: B5 is negative and D5 positive or pinned; in the pinned case d=e(210) projects positively at 300−ε. Position 4+ similarly lacks 4 by D4 positive and B4 negative or, if pinned, b=e(150) negative at 240+ε. At both these positions a and b have the same limiting sign. Their non-5 slots are 123 or 26. Indeed the other possibility 36 would force both neighbors to contain 2: B14 must have the option 6 there, otherwise its forced 3 collar conflicts with the 13 approaches. Thus both neighbors are 25 by disjointness and the upper lists. But at 25 opposite 36 across a row, every possible A and D root requires 5 (34 has no available pair, 24 and 46 need 35). Therefore a,d agree on both neighboring axes; otherwise their two half-strips make 25 a singleton. The agreement interval has width at most 60° projectively, so cannot contain two chart axes strictly. Every 26 here and below requires 1 at both neighbors by 24.

At position 1+ there is no 4: b projects positively, and D1 is strictly negative. When B1 is positive, position 1− lacks 4 by the fixed B1,D1 opposition; if also the angle of b is below 150°, the same 36 deletion as above gives 123 or 26 at 1−.

## 8. The case B3 positive

Then 1 is absent in an entire neighborhood of q₃ since A3 is strictly negative. Thus both 2+ and 4+ lack a required neighbor for 26. We have 4+=123, and 2+ lacks 4 by B2,D2 opposed. Suppose 2+ is 36. The fixed D2− blocker excludes a genuine 6 in a sufficiently short **inner** collar: a cut to the grouped 4-to-236 contact from such a 6 would require 1 at the neighboring apex near q₃ (46 impossible; 24 or 34 with a genuine 6 both need 1). Shorten the arm first for this fixed open absence near q₃; no angular margin on other lists is used. Thus the inner collar is 3. Since b projects positively on 2+, B must have the option 6 there or both sides would force 3. This again requires 25 at both neighbors, impossible as in §7. Hence 2+=123 too.

Position 1+ is genuine 5: it neighbors 123 and lacks 4. The possible 56 would leave at most the singleton 4 in the tangent test against its antipodal 123. A 4 witness is provided by the AB+ demand at 1 if B1=+, by AB− at 4 if B1=P, and by AB+ at 2 in the extra B case.

Indeed if B1=P then b=e(150). At 4− its limiting projection is positive, excluding 1 by A4−. Therefore 5−=123. We have A4=−, B4=− in the B1=P case. In the extra B case A2=B2=+ as A0=P. Thus in every case 4 is witnessed.

If 5−=123 occurs on charts arbitrarily near zero, the inward B0− reflection trap of §3 applies to 5−,1+, with 1+ genuine 5 opposite 4+=123. Only the inward hit is needed: take the negative variable to zero, varying the positive 5 variable over a full interval. This is impossible. Thus 5−=26 near zero. The required neighbor 1 at 4− implies b has angle strictly less than 150° (otherwise its projection conflicts with A4−). In particular B1=+. Hence 1− is 123 or 26 by §7, and the common 1-bearing neighbor 0− excludes 123. This leaves 1−=26.

The opposite pair of angular slots 1−=26 and 4+=123 forces a genuine 4 approaching p. In fact for small v<0<w the sum
                z=e(60+v)−e(60+w)
is unit to both summands, whose two lists together exhaust 1236, so these labels are excluded by transverse noncontact on generic charts. Hue 5 is absent near p because 1+ is genuine 5. The limits give a 4 continuum through p with ray e(330), using equal opposite offsets and density. This is impossible: the AB+ demand at 1 gives 4 at q₀, while B0− puts C₄(p) on its weak exterior side.

## 9. The case B3 pinned

Now b=e(90), B1=+, so there is again a 4 witness at q₀ and the same impossibility of opposite 1−,4+ slots of types 26 and 123 when 5 is absent near p. At 0+ the fixed B0− and the strictly positive limiting projection of b exclude both 1 and 4. Thus 0+ is 26 or 36. If 4+=123, the neighboring 5+ slot lacks both 1 and 2. This precludes 26 at 0+, and forces B to choose 3 there at 36. But a also projects positively at 0+, and the 13 approaches require 6, impossible. Hence throughout this side 4+=26.

At 1− and 5− we have the two choices of §7. Since 26 needs both neighbors carrying 1, either both are 26 or both 123 on each negative chart. If the latter occurs arbitrarily near zero then some such chart makes 2− genuine 5: it neighbors 123, lacks 4 by B2,D2 opposition and cannot be 56 by the 4 witness and the 123 antipode. Thus p lacks 5. Taking the negative variable to zero along 1−=123 charts, varying the positive variable in the full 4+=26 side, gives exactly the forbidden 4 arc through p of §8. Consequently 1−,5− are both 26 throughout the negative side. The 1-bearing 0− then forces A0=P by B0−, so a=e(90). At 2+ we also have 26: 2+ lacks 4, shares a 1-bearing neighbor with 4+, and 36 is barred by common limiting a,b signs. Thus 1+,5+ both contain 1 and 5. At 0+ the non-5 slot is 26, not 36 since the B=14 choice at 36 against such neighbors is 3 and a,b agree there.

## 10. The exact B arc

The repeated 26 slots in §9 give 1 at 0− and 3+, so both q₀,q₃ support 1. B0− and A3− confine C₁(p) to the weak exterior of **both** corresponding unit disks. Its limiting directions are vertical, and only north is possible by the open 1-bearing slots at 1+ and the positive B projection there. There can be no robust 12 points on the projected A arm arbitrarily near p: the 1−=26 slot with 1,5-bearing neighbors forces 2 for B in its positive radial collar; a 12 approach on the same side would need 6. Thus a short A arm is a true 13 contact.

The B arm through p must lie on the circle about q₃, after shortening. A positive B sign at 3 is already impossible by C₁(p). A negative sign arbitrarily near p on shrinking arms would give AB minus at 3, demanding 4 at 4; but B4− and D4+ bar that witness. Hence on some short B continuum the sign is everywhere pinned. Its ray is north, so it contains the arc z(t)=e(t)−e(0) for all sufficiently small t>0.

Choose a small generic t>0. The point x=e(t) carries 26 and the point z(t) is a true 14 point at unit distance from x. The edge from z(t) to x has the apex
                         y=e(t)+e(120).
It must support 2 or 3, by approaching x genuinely in 6 and solving the unit equation on the true B arc (transverse since t≠0), then using genuine wheels with the genuine 6 margin. But 2 is excluded by the transverse 26 arc at x. Also |y|>1 and y→q₁ as t→0. The north-going 13 arm gives a fixed strict positive 3 blocker at q₁, excluding 3 by nonstraddling on C₃(p). This contradiction finishes the isolated switches, and thus the stated branch.
