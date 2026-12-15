# 520191, part 10: sign boundaries and seam endpoints

[Overview](520191-full-exclusion.md) · [Previous: propagation on the last charts](520191-9-propagation.md)

Use the records and coordinate system of [part 9, §4](520191-9-propagation.md). At p the true contacts are A=12, B=14, C=2–56, V=45, E=5–236. Letters A through D as records refer to the table there, not the contacts. At a boundary t=s write qⱼ=e(s+60j), using j− and j+ for the respective angular sides. When working in the rotated frame s=0, all directions are relative to that frame. At the wrap t=60° to 0°, shift the preceding word by one. In the W sector we propagate only the four groups C_I, D_I, C_*={C_R,C_II}, D_*={D_R,D_II}. An arrow to a particular member of a starred group below can refer to charts arbitrarily close on the indicated side.

We repeatedly use **opposite positive disks**. If a true arm has an incident closed hue on angular arcs approaching q and an incident closed hue on arcs approaching −q, and the arm ray projects positively on those respective arcs, every fixed point on the arm has distance at most one to both q and −q, by nonstraddling on each component and then closedness. This would confine the arm to p. The arcs need not be full all the way to the limit if appropriate charts approach it.

## 1. A new signed terminal

Suppose a maximal 15 seam on the unit circle of p terminates at q, with **no support 4 at q**. Then q is again a signed t₁ terminal. In particular both 2 and 3 are supported at q.

Indeed the 15 arc is active by the true 1 and 5 components at p. Use the literal endpoint charge from the [active-pair theorem](one-component-literal-pair.md) and the [large-component polar cut, §§1–2](large-component-literal-endpoint-charge.md), localized at q as in [the signed corner proof, §2](524286-1-activation.md). Since 4 is absent near q no 145 triple continuum interferes. The polar rectangle and clopen cut can be taken at this one end: the only locus required for nonzero 15 triangle coefficients is Z₁, because locally x15=−t₁ on every closed robust walk. Hence the literal charge ±1 is a projected nonzero charge with all the transfer conclusions of [part 1, §§4–5](520191-1-activation.md). More explicitly, take the rectangle so small that the supported graph at q contains all local graphs and the rectangle misses 4. Its inner radial crossing of the seam lies on an exact 15 arc, and the opposite side can miss the intersection of the two full hue components containing the seam. Choose the clopen cuts close to those components as in the cited polar proof. The two-flag 15 flux is ±1 by telescoping along that radial crossing. To remove the 5 flag, any nonzero subtotal of 1-flagged groups without the other flag would reach the rectangle boundary and limit to a common continuum through q by the Z₁ inner cut, forcing the 5 flag. This proves the local assertion without requiring exact pieces elsewhere on the same component. The local transfer cuts for other hues are made simultaneously as in part 1.

At q one of the twin neighborhoods of 1 is missing an incidence (14). Thus all reductions down to this last branch apply: no minimality or neutral transfer is needed except when *both* twin classes are doubled. We have a straight exit on the 5 side (4 absent), so this must be the unswitched side in the last branch; on the other side the switch is 23. Thus both 2,3 are present at q and in canonical order its labels are physically
                   (1,5,4,i,j,6),     {i,j}={2,3}.
In particular physical 15 is its true A′, physical 1i its true B′. These conclusions are local and can be used before finishing the last branch itself.

## 2. Auxiliary h test

For a genuine 6 outer reflection at j, either summand of type K has to be exact 24. Its associated h=e(60k+v)−e(60k+w) at the first summand k=j−1, or the reversed difference at the second k=j+1, must be genuine 1 on generic poses: it is unit from 24 and from 6 with that 24 apex, forbidding both 236,456. The limiting h directions are j+30° or j−30° respectively (j denoting its bearing in this formula). For a P summand, h misses 1,5,6 and 4, hence must be 2 if p lacks 3. The sign of this approach must agree with a on every active 15 (for 1) or 24 (for 2) axis. These are uniform exclusions when one strict disagreement occurs.

At the b boundary or inside the W-pair interval, q₀ is U positive and some P lies on its axis on the W-pair side. The position 2 is W positive; a 24 on its axis is available in each of the uses below involving a P summand (A_I, B_I or C_I on one side). Thus a 6 outcome using a K summand at 1+ (source 2) is impossible: the 1 approach at 150° conflicts with the P on axis 0. Likewise for K at 5− (source 4), using approach 210°. For p lacking 3 the P summands at 3+ (source 4), 0− (source 5) forbid 6 whenever 24 on axis 2 is available, by their 2 approaches at 270°.

## 3. Interior records at the b boundary

Here 60°<L<120°, t=d=L−60°, a,b strictly positive at 0 and a positive, b negative at 2. The e sign at 2 is strictly positive since its bearing exceeds 120°.
* Any transition into D needs P at 3−: the outer order at 2 uses K at 1+ and 3−. A,E and K leave only 3 or 6; §2 excludes 6. If 3− carries 3, impossible. Thus neither A_R nor B_I can occur arbitrarily close on the left of such a D.
* Any transition B→C requires C_I. The 1− P arc and any 4+ K arc would force the B arm into both opposite closed disks. Further B_I→C_I is impossible: the outer orders at 3 and 4 both use P and 24. At 3 the strict positive E blocker excludes 6 by its neighboring W at 2; at 4 the P at 3+ excludes 6 by §2. Both outcomes would be genuine 3. We will apply this comparison only with a full W record on the right, which suffices by [part 5, §3](520191-5-square.md).
* A_I→D_I is likewise barred when both sides are full: outer orders 4 and 5 are both P against 24, with the P summands barring 6 by §2. In this case p lacks 3 by D_I.

## 4. Inside W

For an interior group change the left side is full C_I. If the right group is C_*, use any of its records occurring arbitrarily close; the left full side suffices for the adjacent comparison. A transition C_I→C_II is impossible by the adjacent 3 reflections at **4 and 5**: these use 3+ P against 5− 24, then 4+ 24 against 0− P. Since C_II excludes 3 at p, both P summands bar 6 by §2. A transition C_I→C_R is impossible since outer 4 uses X at 3+ and 24 at 5−: B,V positive at 4 (v negative strictly at 1 by the negative projections at 0,2) exclude 1,4,5 leaving only 6, impossible at the 24 summand by §2. A transition C_I→D_I is impossible by 4,5 as for A_I→D_I. Thus the only possible group change is C_I to D_*.

## 5. At the wrap

For 60°<L<120° use the grid with 0 tangent to a, and 1 positive U, 2 positive W. From the preceding t near 60°, shift the record by one. These shifted words apply at L=60° as well, where the signs are tested separately:
       C_R X P X K X K      C_I K P X K P X      C_II X P X K P K
       D_R K X K X P X      D_I X P K X P K      D_II K P K X P X.
A C→A change is impossible. In C_I, 3− is 24, with a projecting positively there, and 0+ is P, again a positive. This puts the A arm in opposite closed disks. Otherwise x₁ uses P at 0+ against X at 2−, giving genuine 6 by AB. The order x₂ uses X at 1+ against K at 3− with strict positive A,E, again giving 6 (or immediate contradiction). Here e strictly positive at 2 by the C_R or C_II records arbitrarily close before that lift (forcing r<120°). The indicated X and K positions are common to the two C_* records, so the adjacent outer comparison applies throughout. Any D→B change needs D_I or B_I, since the other left records have K at 0− and B_R has P at 3+, putting V into both opposite closed disks. The same veto holds for C_I→B_R.

## 6. No B record for width L=120°

If L=120° there is a U pair throughout 0<t<60°, with fixed A or B bit. In the B case the preceding word at the wrap (shift by one) has K at 0− and P at 2−. A B_R chart on the right has P at 3+, so V has positive sign at both opposite positions 0− and 3+ via their 4 and 5 arcs. This is impossible: a displacement on V must lie in the opposite closed unit disks by nonstraddling, hence be p. More precisely take limits of the angular arcs to the opposite radii with the signs of the limiting ray fixed on those arcs; all connected arm points obey the same inequalities by approaching p within the component. Here v at 0− is positive by b, and v at 3+ positive by −a. For B_I on the right use instead B on 2− P and 5+ K, both positive by b. This rules out B, without needing to propagate the subscript.

## 7. No B record for 60°<L<120°

In the U-pair range (0,d), d=L−60°, take a putative B interval. At an interior switch put qⱼ=e(60j) in the rotated frame. The two possibilities are
             B_R: X P X P X K,    B_I: 3 P 24 3 P 24,
where the 3's in B_I are singleton and the X's on axes 0,1 always carry 3. The 0,1 positions are strictly U positive and 2 is W positive in a.

First there is no B_R→B_I with full B_I on the right. At 3 use outer summands 2+ =24 and 4− bearing 3. At 4 use 3+ singleton 3 and 5− K. Both E signs are strictly positive: at 3 on the I side since e is negative at 0, and also on the R side by its P, and at 4 by P on both records (1 on R). Thus 5 is excluded and a 6 is impossible by the adjacent W and E. At 4, c is strictly positive: on B_I positive offsets c is negative at 1 since it must provide 1 on the P side against 24, hence cannot be tangent there as the sign at 2 is positive. So 2 is absent at 4 by C. Both reflections give genuine 1, impossible by adjacent comparison with a full positive side. In particular every full B_I interval starts at 0, by taking a maximal one with opposing B_R arbitrarily close otherwise.

There is no full B_I→B_R either. At q₄ the 15 arc terminates (3 is present on the right X). No 4 is supported at q₄ by the strict opposite b,v projections, which persist from the P on axis 1 on both records. This is the terminal of §1. At q₃ we have support 3 from the left and 1 from the right. For small ε>0 take
                  y=q₃+e(300°−ε).
This point near q₄ is on the unit circle of q₃ and exterior to the circle of p. At 4 the strictly positive E,V exclude 4,5 and also 6 by the E cut toward the strict W at 5; the latter prohibition holds for genuine 6 and hence off a whole neighborhood by strict brackets. The transverse unit contact with the 24 arc at 5− (the difference to its point e(300°−ε) is exactly q₃) excludes 2 and 4. Thus only 1,3 remain and neither can be genuine there as both are supported at q₃. This gives a whole 13 arc to q₄. Its limiting ray there has angle 210°; the 15 seam ray has angle 150°. By §1, i=3 and these serve as B′ and A′. Under x↦240°−x the angles are b′=30°, a′=90°, so L′=120°. The new 0+ position, physically 240°−ε, is disjoint from the P on the circle of p at that same bearing since the two centers are unit apart and the bearing is not parallel to their difference. It cannot be P′=physical 12. Thus only B is possible at q₄, contrary to §6.

Consequently a B sector has a single subscript throughout. At the b boundary §3 excludes B_I leading to any W record: it cannot lead to D, can use only C_I among C's, and that too was excluded by adjacent comparison. If B_R, a C on the right must be C_I. A D_I on the right is impossible via the opposite B disks at 1− P and 4+ K. Thus by part 9, §4 and the present §4 the final group at the wrap is C_I or D_*. Both are impossible before B_R there by the opposite V disks (§5). This excludes B.

## 8. No A for 60°<L<120°

C→A is excluded at the wrap by §5. Thus we must enter D, either at the b boundary from A or at an interior switch in W from C_I. In the former case A_R on the left arbitrarily close is excluded by §3, so the left is full A_I. Thus on either transition the left is
             P X 24 P X 24,
with X carrying 3, and on the right D_I is already excluded by §§3–4. Write s for the transition parameter (0<s<60°), qⱼ=e(s+60j).

The right group is D_*. If D_R occurs arbitrarily close on the right, q₀ is an endpoint of the full P arc on the left, since on those right charts X carries 3. There is no support 4 at q₀: b positive and v negative strictly, by P on axis 0 on both sides. Thus §1 applies. Compare any nearby simultaneous generic negative chart at p with the chart at q₀ at the same physical bearings. Each pair of corresponding slots is disjoint since away from parallel bearings the unit comparison is transverse. At q₀ the normalized last-branch records apply, with 60°≤L′≤120°. They always have a P′ slot and no all-U or all-W charts on these generic parameters.

At both 24 positions of p, the new X′ is impossible: its usual canonical 3 is physical 4, and a blank would need P′ neighbors, one at an old P. Thus there is a Y′ at both positions, forcing an irregular chart with K′=physical 5i. If i=2 both Y′ must be P′, so both K′ have to lie at the old X positions. If i=3 both Y′ must be K′ (P′ is physical 12), so both P′ have to lie at the old X positions. In either case both old P positions are X′ bearing physical 4. Consequently q₀+e(s+180°−ε) belongs to F₄ on arbitrarily close generic parameters. These points approach p in direction s+90°, inconsistent with its active 24 on any fixed nearby 2− axis (bearing close to s+120°): the 4 secants must project negatively by b there, whereas this direction projects positively. The D_R transition is impossible.

Hence the record is D_II on a full right interval. Both 1 and 2 outer orders have a P and a 24 summand. The one at 2 is genuine 3, by the 24 auxiliary test of §2; the one at 1 is restricted to 3,6. If c were strictly positive at 1 the C cut would veto 6 by the adjacent W at 2, violating adjacent comparison. Since c is positive at 1 on right charts by 24, it is tangent at 1 and has angle s+150°.

We need D_II itself to persist to the wrap, not just its group. If the initial D_II interval has an interior right endpoint t, then D_R occurs arbitrarily close beyond it, by the D_* group constraint. Thus the P arc at position 0 ends at e(t). There is no 4 by strict b,v opposition (P on axis 0 throughout, and b positive there). Nor is there 2: a is positive while c at angle s+150° projects strictly negatively at t, since 0<t−s<60°. This violates §1. Hence the final record remains D_II.

At the wrap the old record shifted is K P K X P X, and the A record has X at 1. So we have a P endpoint at bearing 60°. No 4 is supported there, by b positive and v negative strictly (v is negative on right-side A positions 0,2 by P and K). Nor is 2 supported since a positive and c negative strictly there. This contradicts §1.

## 9. Width L=60°

Here a=90°, b=−30°, W pair for the whole 0<t<60° interval. The same W propagation proof holds up to the wrap (e negative on 0, positive on 2, by P on axis 0 and K on axis 2 except D_I, where e positive on 1 still gives positive on 2). Thus either the group is constant, or it starts C_I and ends D_* by §4. At the wrap, if the final group is C_I or D_* then 0− is K and 3+ is P, impossible by opposite positive V disks: the signs follow from b at 0− and −a at 3+. If the group is constantly C_* or D_I then 1− is P and 4+ is K, impossible by opposite positive B disks. This excludes the width.

Only L=120° with A remains.

## 10. Width L=120° with A

Throughout 0<t<60° we have P at 0 and K at 2, so b positive and v strictly negative at bearing 60° (on each chart v is negative at 0 and 2 by these slots). The 15 arc on (0°,60°) ends at q=e(60°) as immediately after it are X slots carrying 3. Thus §1 applies at q. Also A_I cannot occur arbitrarily close to the end t=60°: the K=24 then occurring at 3− in the wrap grid, and P at 0+, would give opposite positive A disks, using 2 and 1 respectively. So on some interval just below 300° the old circle carries P as well, from the 4 position in A_R.

At q take A′ from the old 15 seam, angle 330°. By §§6–9 only L′=120° with A is possible. The required P′ at its normalized 0<t<60° has physical bearings (240°,300°) for the positive orientation, or (0°,60°) for the reflected orientation. In either case it overlaps an old P angular interval. Both carry 1, impossible by transverse comparison at the two centers distance one apart. This excludes the last branch.

A minimal lit site exists by part 1. It cannot be direct by parts 2–4, nor have either class doubled by parts 5–6. The two single classes cannot both have straight options by part 7. Parts 8–10 have excluded all remaining possibilities. This proves the exclusion of 520191.
