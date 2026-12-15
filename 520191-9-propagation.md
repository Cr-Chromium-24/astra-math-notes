# 520191, part 9: propagation on the last charts

[Overview](520191-full-exclusion.md) · [Previous: switched exits and the last charts](520191-8-switched.md) · [Next: sign boundaries and seam endpoints](520191-10-endpoints.md)

In the last branch of [part 8, §§4–6](520191-8-switched.md) the true contacts are A=12, B=14, V=45, C=2–56 and E=5–236; we have no robust 13,15,24,34,46. Fix rays a,b,v,c,e. The notation e(t) for a bearing and v,w for reflection offsets is distinguished by context from the rays e,v. Write U for a,b agreement in sign and W for opposition. We first follow two successive U positions. The letters A and B for **records**, as opposed to the arms, indicate which of the two positions has the Y slot.

On generic charts call a U position Y if it is P or a 25/56 in the all-L chart, and X otherwise. Here X always carries 3: regular blanks occur only on a W axis (a opposite b), the irregular X slots are 3 or 36. On adjacent U positions these two bits alternate, even for irregular charts. Put the positions at 0,1 and follow their assignments as the chart turns through the open interval on which both have a,b positive.

## 1. Ordinary boundaries with W at 2,5

Suppose 2 is strictly W. Then every U Y is P. Call state A the pattern Y at 0, X at 1, and B its reverse. Suppose a boundary has A at negative and B at positive angular offsets. Then the outer orders x at 0 (summands 5+,1−) and y at 1 (0+,2−) each have an X at the mutual target and a K at the other summand, as no two neighboring positions can both be X. Thus just 5 or 6 remains by the true AB brackets. One of these orders cannot be genuine 6 sufficiently close, as follows.

For x genuine 6 the K summand must be exact 24. Put

          h=e(60+w)−e(60+v),      v>0>w.

This h misses 3 by the transverse X arc, and genuine 6 and 2 by the triangle h,x,e(60+w) (use the 3-apex support and genuine approximation with the other margins kept). Thus it could have only 1,4,5 on generic poses. But h approaches in direction 330°. The active P arcs at 1+ have positive projection of a,b and therefore require all F₁ secants to have positive projection there, impossible at 330° by taking a fixed slight positive angular offset. At 0− the P arcs require all F₅ secants to have negative projection, again impossible. Hence x genuine 6 arbitrarily close supplies F₄ approaches in direction 330°. We can take generic offsets with h genuine by the open-images argument.

Likewise y genuine 6 supplies F₄ approaches in direction 90° by h′=e(u)−e(z), u>0>z, this time excluding 1 by the 0− arcs and 5 by 1+. Here u,z are the first and second angular offsets of y. The directions 330°,90° project oppositely on the K axis near 2 or 5, and any 6 outcome provides active 24 arcs arbitrarily close to this axis. For a positive at 2 the 4 secant must project negatively there by b, so y cannot be genuine 6. For a negative at 2, x cannot.

Suppose a at 2 positive and the A (negative) side full. Then y is forced genuine 5, and x cannot be 6 when its negative target variable w is a sufficient fixed fraction of its two offsets combined. Indeed the full central 5 at 0− excludes 5 in the A-arm demand toward 1, and its remaining 4 conflicts with the B blocker by the exact-hit radial comparison if needed. More directly, the V-arm ray has strict negative projection at 1: in the A charts it is negative at both 0 by P and 2 by K (as 1 is X). Even at the limiting directions it must be strictly negative on their interior bisector. Thus 4 is absent at 1 by b,v opposition. For the two orders solve the adjacent unit relation, keeping z negative fixed, v>0 arbitrarily small on a B chart and u>0 negligible compared with v on another B chart. The exact small w<0 then has size comparable to v, so the contradiction applies. This uses [part 5, §3](520191-5-square.md) and only the A-side fullness. When a at 2 is negative reflect by j↦1−j, interchanging A and B as the required full side.

At the opposite orientation B (negative), A (positive), still assume a at 2 positive and the A side full. The mutual targets at 1−,0+ are P. The other summands, 5+,2−, may or may not carry 3. If 2− can carry 3 arbitrarily close, then the outer order at 1 gives genuine 6, demanding 2 by B toward 0 by the full 3 at 1+. Prescribe the exact B hit with the sparse variable in such a 3-chart and the larger variable on the A side. The strict A blocker at 0 rules this out.

Thus nearby 2− slots on B charts lack 3. If any such slot is a regular blank, p lacks 3 by part 8, §5. Otherwise 1−=P touching a K at 2− is irregular: the 0 position is X opposite X (since 0 is U), and both K slots are exact 24. If p supports 3, the X positions are 36 so b=e there by B,E forcing 3 between P and K. This gives e strictly positive at 0 and at 2 (K), but negative at 1 by P, impossible. Thus p lacks 3.

In particular, for the outer order x at 0, a genuine 6 with P at 1− gives the same auxiliary h as above, now forcing F₂ approaches in direction 330°: the P summand excludes 1 and 5, the 456 triangle excludes genuine 4, x excludes 6 and p lacks 3. We argue in two steps to avoid assuming that every 5+ summand is a blank.

First, if arbitrarily close A charts have a 5+ slot **without 3**, restrict the positive variable of x to such charts. A genuine 6 outcome would require this slot to lack 6, so it is exact 24 (a K or a blank). That gives the active 24 comparison, impossible since a at 2 is positive whereas 330° projects negatively there. Hence x is forced genuine 3 on all these inputs. The comparison with y now uses a full positive target variable u at y and the full 3 at 1+. Fix v positive at x on one of the indicated charts; take z<0 on the sparse B charts tending to zero and w<0 negligible compared with |z| on the same side; solve u>0, comparable to |z|. The C-arm ray is strictly negative at 0. In any nearby B blank chart it is opposite a at the two adjacent P positions 1,3 (C requires 1 there against the blank) and agrees with a at the K position on axis 2 (the K is necessarily in a 1-free row). In an irregular B chart, c is negative at 1 by its neighboring 24 and positive at 2 by the 1-free K. Hence in both cases c projects strictly negatively at 0 even at the boundary, since the positions 1 and 5 are 120° apart and have weakly negative projections. Thus 2 is absent at 0 by the strict opposing A,C blockers. A genuine 6 in the order y is impossible by the full central 3 on 1+ and the B demand. As y has a 24 or blank summand without 3 at 2−, and P at 0+, the only remaining hue is 3, contradicting the exact unit pair.

Second, we may therefore suppose 5+ carries 3 on the full A side. Now x is genuine 6, using that 3 and P at 1− with both A,B positive. Thus h belongs to F₂ on all sufficiently close such charts. Send w→0 on the B side for each fixed v on the A side. By closedness the full arc e(60)−e(60+v) lies in F₂ for small positive v. This gives a ray in the 2 component at p in direction 330°. The 2− slots carry 2, since they are blanks or exact 24. Their radii near 120° require the positive sign of a on this component. This contradiction finishes the reverse orientation.

It follows that no full A interval can begin or end in this open domain. In fact if both states occurred, take a maximal open interval with only A on its generic charts and an interior end facing B charts arbitrarily close. The two orientations above treat its two ends. Reflect for the other a sign at 2. Thus the U bit is constant.

## 2. Third-axis boundaries

In an all-U neighborhood no switch is possible: both outer orders would have a 3 and 5 summand, giving genuine 6 by AB. Thus the two bits are constant on every connected piece away from the boundaries where the third axis changes type. At such a boundary (if it is internal to the two strict positive U conditions), both sides are full in the corresponding bit. If the bit changes, one of the two outer orders has both marks 3 and 5 from its summands: take its non-mutual summand from the all-U side. The order then gives genuine 6. Its mutual target demand of 4 or 2 by the central 5 or 3 on the other side is impossible by the exact radial A or B hit, all A,B signs at both positions being strictly positive. Thus the bit cannot change at this boundary either.

In particular the angular separation of a,b is at least 60°. Otherwise the common positive interval would have length above 120°, and its subinterval where both t and t+60° lie in it would have length above 60°. The bit at t would be constant throughout that subinterval and also have to flip within it.

## 3. The consecutive W positions

Use a,b strict and W when opposed. On the positive-a W interval, two adjacent strictly W positions must alternate between K=24,46,246 and X=3,23,36, by the 1-free, 5-free row rule. Consider the overlap parameter t with q₁,q₂ both in this interval. Orient by increasing angle with a at 90° and b at L−90° for L the width of the common positive interval (0,L). The W bearing interval is (L,180°).

If e also projects positively at both positions, the entire exterior collars near these two positions (not just the exact arcs) support only 3,4. The A and E brackets exclude 1,2,5; a genuine 6 at such a cut of E is impossible, for 56 directly, and for 25,35 the required 1 at the other W position is absent by strict A,B opposition. Hence the neighboring binary strip lemma fixes the K/X bit on these two exterior collars, which selects uniquely K or X in the chart. It follows the bit is locally constant wherever these strict signs persist. On any generic chart the K position always has e positive. Where e is negative at one of the positions, that one must be X. We do not yet propagate through its zero.

If a,b separation exceeds 120° then this proves an immediate contradiction. In fact at all-W charts e agrees with a on all axes. Such charts cover the positive-a W interval near both ends (there are two more W positions modulo 180° when sufficiently close inside each end). Therefore e is positive on the whole interval by semicircle convexity. The K/X bit is constant on the subinterval of positions whose next neighbor is W, which has length above 60°, and yet must flip within that interval. Thus 60°≤separation≤120° by this and §2.

## 4. The possible records, 60°≤L≤120°

Put d=L−60° and track the three consecutive positive-a positions at t,t+60°,t+120°, 0<t<60°. For t<d the first two are U. Their bit is fixed by §§1–2. For t>d the last two are W. Here the first is U; some P occurs on that axis as there is no all-U chart and even the irregular charts need P. At q₂, e is positive: either K appears on axis 2, giving this sign, or both lifts are X in the repeated irregular pattern with P at 0 and K at 1. Then e is negative at 0 and positive at 1, hence positive at 2. At q₀ for t<d, e is negative as well: either some P occurs on that axis or the irregular pattern has K at 2 and P at 1. The same analysis gives e positive at q₂ for t<d, so the angle of e lies in [150°,210°]. Write r=angle(e)−90°, so e begins positive at r∈[60°,120°].

Here are the records from part 8. Upper-case letters R,I,II beneath the record name distinguish regular, repeated and split charts. X denotes the 3-bearing position or the possible regular blank between two P's; the blank can occur only on the single W axis in the A or B records. K denotes 24,46 or 246 on a 1-free row, always 24 on the irregular charts.

           0<t<d:
           A_R    P X K X P X       A_I    P X K P X K
           B_R    X P X P X K       B_I    X P K X P K
           d<t<60°:
           C_R    P X K X K X       C_I    P X K P X K      C_II    P X K P K X
           D_R    X K X P X K       D_I    P K X P K X      D_II    P K X P X K

Indeed a regular record puts P on the Y lift of each U axis, K on the Y lift of each W axis. An irregular chart has a P pair on a U axis. On a repeated chart both K are on one W axis; on a split chart they occupy different W axes. This lists all orientations. At L=60° or 120° use only the nonempty interval.

For the W pair the first position q₁ has e negative or positive according as t+60° is below or above r. If negative it must be X with opposite X, hence the chart is C_I. Once positive the argument of §3 fixes the K/X assignments on **both** W axes and **both** lifts. At the antipodes use the interior collars, since A,E are strictly negative on them and the W neighbors again exclude 1. The four bits determine precisely one of the four groups

             C_I,   D_I,   C_*={C_R,C_II},   D_*={D_R,D_II}.

They do **not** distinguish R from II within a starred group: those records differ at a U lift. Thus the only possible interior **group** change in the W-pair interval is from C_I at t=r−60° when r>L. We allow arbitrary changes within a starred group except when separately excluded.

In the repeated patterns the X positions opposite X are either singleton 3 or 36. At 36 both B and E force 3, so b=e there. In B_I, e is negative at 0, unlike b; in D_I, e is positive at 2, unlike b. Thus B_I and D_I have singleton 3's. In the split patterns C_II and D_II both X's are singleton 3 by part 8. Any such pattern excludes 3 at p.
