# 2. The angular menus exclude a one-outsider fan

Part of [the five-label triangle obstruction](equal-five-triangle.md). Use the hypotheses there and [the fan argument](equal-five-triangle-1-fan.md).

**Claim.** If X,Y,Z form a unit equilateral triangle of high vertices with support list S of size five and sole exterior k, then at every generic angle each of the three rim hexagons has exactly two slots using k.

In fact for each generic unit vector u, the three lists at X+u,Y+u,Z+u are pairwise disjoint by transverse incidence. A slot with no k uses at least two central labels against its center. Hence exactly one row uses k, and that row uses at most one additional central label. We call it the sender. The three counts over six columns thus sum to six. Each is at least one by the opposite-slot bound. We will exclude a count of one anywhere.

## 1. Coordinates and the two forced axes

Suppose X has a one-k hexagon. Use the preceding fan proof. Put X=0. With k in slot 0 its other five lists are
                         
                     Ae,   Bd,   ef,   Ad,   Bf.

Recall the five true contacts in the radial cyclic order f,A,B,e,d. In the direction lift of that proof, measured from the k slot with a possible simultaneous 180° reversal of **all component directions only**, their chosen bearings lie respectively in
                       
                fA:(−30,30), AB:(30,150), Be:(150,210),
                ed:(210,270), df:(270,330).

The two high tangent axes at X are separated by 60° projectively and each uses two antipodal contact rays. One is fA/Be; the other AB with ed or df. Reflect if necessary, interchanging A,B and e,f and reversing the common direction lift if necessary. Thus the second axis uses ed and the AB bearing is in (30,90). Its positive difference from fA lies strictly between 0 and 120, hence is 60. Rotate coordinates (and name Y,Z) so
                        
                         Y=e₉₀,          Z=e₁₅₀.

Consequently the contact bearings are either
                       
                 fA:0, AB:60, Be:180, ed:240, df:δ∈(240,360),     (1)
                       
or all those bearings plus 180. The initial slots have radii λe_{t+60j} for some |t|<30 and common λ=±1, since the k slot originally differed by less than 30 from the fA line. We retain the same five exact pair labels in either case.

The reversed choice in (1) is impossible. The two hues A,B through X would have strict comparisons away from Y and have their respective actual tangential arms on Γ_Y through X by fan pinning. Thus at −Y both are absent: those punctured arms are strictly farther than one from −Y while each hue has an approach strictly nearer (its other chosen contact). The other three hues all point strictly toward Y somewhere on their components. Near −Y they are therefore confined to the outside of Γ_X. Consequently k is through at −Y on Γ_X by closure from the inner side. At −Z the same test applies with B,e as the two hues first excluded. The two resulting k through-arcs have a transverse unit incidence. This fixes (1) as written.

At X, the two true arms on Γ_Y are fA:0 and Be:180, and those on Γ_Z are AB:60 and ed:240, exact on their punctured portions. Inner near Y relative to X are A,B and outer are e,d,f, by comparison with the other rays of (1); similarly inner near Z are B,e and outer are A,d,f. All these restrictions apply to the whole supports. As throughout, an inner role at a rim point uses the closed disk of the center locally, outer the closed exterior.

Here is the local table on Γ_X at its two high sites; the mandatory hue appears on the entire indicated one-sided arc and at least one of the others must accompany it.
                       
              Y lower (ray 0): A plus e or d
              Y upper (180):   B plus d or f
              Z before (60):   B plus d or f
              Z after (240):   e plus A or f .

Indeed, as the tangent of the radius moves through either of the two pinned contacts at X, the incident hue with true rays on both sides of the perpendicular is excluded on that punctured side. Use this at both antipodal tangents, then both radial roles must be supplied, since k is absent. For example just after bearing 90 one tangent is inside the e wedge between 180 and 240, the other inside the A wedge between 0 and 60, leaving B,d,f. This gives true rays at Y of A:0 and B:180, and at Z of B:60 and e:240.

On Γ_Z near Y, the ray 300 is strictly on the inner side of Γ_X and has exact pair AB, since a singleton fails against Z. On Γ_Y near Z the analogous 300 ray is exactly Be. The respective 120 rays are outside Γ_X. In particular at Y the true B rays are 180,300 and the true A rays 0,300; at Z the true B rays are 60,300 and the true e rays 240,300.

## 2. The two other words

Use the initial one-k phase, simultaneously generic. Slots j refer to the same translation λe_{t+60j} in each row. By the true rays just listed, B can occur in generic lists on the Y row only at 1,4, and on the Z row only at 0,3. Also A is barred at Y slots 1,4 and e at Z slots 0,3. These tests are just strict opposite projections onto the indicated radius and are independent of λ.

The other rows have k counts three and two: k is barred in column 0, and the count-three row therefore uses k exactly in the odd columns. The other uses it in columns 2,4 and nowhere else. Call this latter row R. Its central lists in slots 1 and 5 are subsets respectively of Bdf and Ade, by the X list. Each has at least two labels. Since R's slot 0 must avoid both and still use at least two, the two lists are pairs sharing d, and slot 0 is the complementary pair to their union. Slot 3 uses a subset of ABd, meeting slot 0 by the opposite bound.

If R=Y then slots 1,5 must be Bd,de: B is forbidden in 0, so slot 1 uses B, and if slot 5 were dA then 0 would be ef, impossible against 3. But 3 must be Ad since B is absent. This gives active degree three at d, impossible.

Thus R=Z. Slot 1 is df by the B exclusion, and slot 5 must be de because otherwise 0 would contain e. So
                       
                   Z:0=AB,   1=df,   5=de,
                   Y: k in 1,3,5;    0⊆edf.

In particular at Z the hue d has precisely A,B as robust neighbors, by the active-degree bound and condition 2.

## 3. A forced sector at Z

Recall the elementary sign test: for an exact activated pair, a true component ray of one label fixes the strict opposite projection sign of **all** limiting secants of the other at the center. We may compute signs using e_{t+60j} in place of λe_{t+60j} throughout these pair comparisons because both signs reverse together.

At Z consider the open sector of bearings (60,120), working in closed subsectors as necessary. This is outside Γ_X and inside Γ_Y. The label A is barred by its ray 0 at Y pointing away from Z. Only d,f remain; their edge is missing at Z by activation in slot 1. Hence there is one common pure choice in every sufficiently short closed subsector by local robust connectedness, with the same choice on overlapping subsectors.

It must be d. Otherwise the true f ray 90 would give all d secants negative projection on e_{t+60}, i.e. angles in (150+t,330+t). The outside-X restriction cuts this to (150+t,240]. But B at Z is both inside Γ_X and inside Γ_Y (use B:180 at Y), restricting its secants to [300,420]. So the robust dB edge would be impossible. This proves the d sector, and now **f** has all its limiting secants at Z in (150+t,240] by the reversed slot-1 test. These have strictly negative projection on Y−Z=e₃₀.

Near Z the 60 ray on Γ_X is consequently exactly Bd, and the 120 ray on Γ_Y is exactly Ad. In particular Ad is active at Y. Also at Z, f cannot have robust neighbor B by the disjoint cone bounds. It lacks d as well, so its robust neighbors include A,e by condition 2.

## 4. The last needed directions at Y

At Y the d support is inside Γ_Z by the d sector at Z. This makes the lower ray on Γ_X exactly Ae. On the upper ray there are Bd arcs arbitrarily close to Y. Otherwise f is through on that one-sided arc by closedness and the upper choices in §1; its 180 ray would force the whole f support near Z into the closed disk of Y, impossible by the strict f secant bound at Z. More explicitly, a point of this upper ray missing f gives a relative open Bd subarc. We have proved robust Ae,Bd at Y without assuming a true d ray at 180.

On the 120 ray of Γ_Z near Y the three candidates are e,d,f, and d is compulsory because ef is robust at Z. So Y has a true d ray 120 as well as e:0. In its open sector (0,120), only e,f are possible: A,B are inside Γ_X and d is inside Γ_Z.

Slot 0 at Y cannot be the whole edf triple: then the tangent sector at Y around 90+t would exclude all three, yet A,B are impossible there. If it were df, the true d ray 120 would force all f secants to project positively on e_t, excluding direction 180. Then f is absent on both punctured arms of Γ_X near Y (the lower is Ae); B and f can meet only on Γ_X locally by opposite roles. Thus f would lack robust neighbor B and also A,d by its Af and df activations, impossible.

If slot 0 were ef, the true e ray 0 forces f to have negative projection on e_t. In the open sector (0,120) the choice e,f would be pure since ef is nonrobust, and it would be e by the exclusion of f near direction 0. This gives true e directions projecting negatively onto e_t near 120, impossible against slot 0 by nonstraddling.

Therefore Y slot 0 is ed. Both hues have components, so all e secants project positively on e_t. The 120 ray on Γ_Z near Y is consequently exactly df. Hence f also has a true 120 ray at Y, and the sector (0,120) has a true ef contact in its interior: near its 120 end e is impossible, and near its 0 end f is impossible by the Af activation at Y just after the bearing of X, using A:0. Apply annular rectangle crossing and take the limit. In particular ef,df are robust at Y. The f contact in (0,120) points strictly away from Z, confining f near Z outside Γ_Y.

## 5. No other high directions, and three menus

At each of X,Y,Z the only high neighbors are the other two vertices. At X this is the fan result. At Y a high direction must have both tangents outside the interiors of the true A and B wedges (300,360) and (180,300) by nonstraddling, which allows only the two axes already used. Antipodes are impossible by the same externally tangent comparison of §1: the e arm on Γ_X through Y has a strict approach away from X (the ef contact), and the f arm on Γ_Z through Y has a strict approach away from Z. At Z use the B and e wedges (300,420),(240,300). The d arm on Γ_X at Z has a strict approach away from X in the d sector; the e arm on Γ_Y has a strict approach away from Y by its 240 ray. This excludes the antipodes there too.

Consider any generic column whose direction is r modulo 180 with −30<r<30. A nonsender must admit some pair subset from the respective menu:
                      
                       X: Ae, ef, Ad
                       Y: Ad, de, Af
                       Z: BA, Bf.                                 (2)

At the column 60 later the menus in row order are
                      
                       X: Ae, ef, Ad
                       Y: Be, Bf
                       Z: de, df, Ae.                             (3)

At the column 60 earlier they are
                      
                       X: Bd, Bf
                       Y: Ad, de, Af
                       Z: de, df, Ae.                             (4)

Here is the check, also covering any central triple. On each row the two non-B columns exclude B by its true rays. On the remaining four labels, the pairs **not** in the respective non-B menus are robust:
                      
                     X: Af, ed, df;
                     Y: Ae, df, ef;
                     Z: Ad, Af, ef.

So any central pair must be one of the menu choices. Every triple of the four labels contains a menu pair, since each displayed forbidden subgraph is a path. On the B-capable columns, at X both A and e are excluded by the true rays in (1), and if B were absent d,f would be a forbidden robust pair. A sole Bd or Bf pair or a triple containing one of these suffices. At Z both d,e are excluded by true rays 60,120 and 240,300 respectively, and Af is a robust pair. At Y the A rays exclude A; d,e,f have true rays 120,0,120 that project with the same strict sign at this column, so cannot suffice by radial side coverage. The robust Bd excludes this exact pair. This proves the menus.

## 6. Why sender changes are impossible off the high bearings

At any change of sender in a column, the two changing rows give switch sites with disjoint central pairs, by Part 1 §4. The comparison applies both to simultaneous changes within a column (the unit line is parallel to a side of the original triangle) and to two adjacent changes of a row (a 60° chord). In both tests the unit line is transverse to the corresponding rims: we work off bearings 30 modulo 60. Thus we may compare the two cofinal words with no regularity assumption on their transition.

Use (2) as the central column. We can work entirely with the menus, also choosing pair subsets in unchanged triple slots. The only disjoint choice for X and Y if Z sends is X:ef, Y:Ad.

* A switch between X and Y requires these same two disjoint pairs at the event. On the side with Y:Ad the preceding column must have Y sending, since every entry of that row's non-B menu (4) meets Ad. Where Y sends in the central column it cannot send in the preceding one. Thus Y would switch simultaneously in two adjacent positions with intersecting primary pairs, impossible. Here and throughout, “side” only means a sequence of generic parameters approaching the event; pass to a fixed choice of all needed slots.
* A switch between Z and Y fails by exactly the same Y:Ad test on the Z-sending sequence.
* For a switch between Z and X, on the Z-sending sequence we have X:ef, Y:Ad. In the following column X must send: otherwise its menu (3) forces Ad to avoid ef, but Z cannot send there and every Z entry in (3) meets Ad. On the X-sending sequence X cannot send in that following column and must use Ad there, since it must avoid the primary ef of its simultaneous switch one column earlier. This forces Z to send there, again by (3). But then X and Z switch in the following column with intersecting primary pairs, impossible.

The argument works in every open interval of bearings between two consecutive multiples of 60 shifted by 30. Indeed shifting the column by 120 permutes the rows X→Y→Z→X and labels A→d→e→A with B,f fixed in the three menus; adding 180 preserves the menus. The only same-row comparisons in the argument involve two non-B menus. The transversality conditions are automatic away from the six boundary bearings. Thus the closures of the three sender choices on each such open interval are disjoint and cover it, so there is one constant sender throughout on generic parameters.

Let c_j be the sender on (60j−30,60j+30). Adjacent c_j differ by the 60° unit shift. At the boundary 30, row Z is high (at Y), so it cannot send on either neighboring interval. At 90 and 150 row X is high, and at 210 and 270 row Y is high. In particular
                   
                {c₀,c₁}={X,Y},   {c₁,c₂}={Y,Z},
                {c₂,c₃}={Y,Z},   {c₃,c₄}={X,Z}.

This forces c₁=Y, c₂=Z, c₃=Y, contradicting the last pair. Hence a one-outsider phase cannot occur at a vertex of the triangle.
