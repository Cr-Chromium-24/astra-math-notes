# 5. Shoulders, gates and angular caps

Part of [Full-six edges](full-six-edges.md). Use the slots and omissions of [Part 4 §1](full-six-edges-4-exteriors.md). In order the four coordinates A,B,C,D refer to X₁,Y₂,X₅,Y₄. Thus A,B approach U and C,D approach V. The gate of an omission is the opposite slot of its own row.

## 1. Gates

At a parameter s near zero where a primary slot q has the whole triple T, the opposite gate in its row cannot have an exterior pair P through. For example q=X₅(s) and the gate is X₂. Near X the circle Γ_q is exterior-covered, since there are no robust T edges in that neighborhood and an edgeless T-only list would be a singleton against q. A through-arc of P at the gate excludes both its members in tangent sectors at X on both sides. Thus the third exterior ν would pass through X on Γ_q against the transverse full witness Y. The other three gates work identically using the other full center as witness. We also use the rule at a gate in position 0 or 3 if the opposite slot is T: then take a nonparallel full witness when invoking the through-arc contradiction.

Consequently throughout any open interval with P compulsory at a gate, its opposite omission is fixed and exact (a change makes a whole T by closedness). The following endpoint form needs no through-arc witness. If an interval with P in gate Xⱼ approaches s on one side and the opposite primary q there carries T, the arc

                          q+e_{60j+t}

through X on Γ_q carries ν on that side, because at t≠s close to s both P labels are excluded by the transverse chord to Xⱼ(t). This gives a true ν arm at X, of bearing +J e_{60j+s} for a right interval and its negative for a left interval. Similarly on the Y row.

For X₂ and X₄ the right-hand tangent bearings at zero are 210 and 330; for Y₁ and Y₅ they are 150 and 30. Thus two such gates in a row with the same P cannot give the arms from the same side (opposite horizontal signs). Nor can one such gate give arms from opposite sides, even at different nearby parameters. We will also need the following double-gate rule in the presence of two full arm witnesses at X, say Y=e₀ and Z=e₁₂₀ after rotating. The respective projection sign pairs on Y,Z for right intervals in the even X gates 0,2,4 are

                  s>0:     (−,+), (−,−), (+,−);
                  s<0:     (+,+), (−,+), (+,−).

Left intervals reverse the signs. At s=0 the translated arcs for gates 0 and 2 lie strictly farther than one from Y and Z respectively off X (circles about their antipodes). Thus a right interval gives the first row, a left one the negatives of the second. In each case **two such gates with the same P approaching whole opposite triples from the same side are impossible**.

## 2. The low-shoulder list

Take W=X₂(0)=−V low. It carries at most one core: a second would violate the shared-two rule with U, or leave a list entirely in T, impossible against the generic neighboring X₁. Nor can W carry only exteriors. Otherwise two distinct pure pairs are cofinal since one pair cannot be through by §1 and a triple interval is barred. Their shift gives a robust exterior triple (Part 1 §3), impossible since 0<|W−U|<2 and U is a primary (Part 1 §5).

So W has one core i. Some cofinal slots at W omit i since X₁ realizes every T pair; hence an exterior pair P occurs, giving S(W)=iP. Since P cannot pass through, an exact mixed pair iλ with λ∈P also occurs cofinally. It is unique by the free degree of i in H_X. The generic menu is therefore

                         P, iλ, iP,

with the first two cofinal. In particular λ passes through, iλ and P are active at X, and W is a robust triple by the shift. Near X the circle Γ_V is covered by the two exteriors other than λ by the tangent gap for λ at W. All these conclusions apply with the corresponding roles at each low shoulder.

For a low shoulder use its core as a lower-case gate label. Write a,b,c,g respectively at X₄,Y₅,X₂,Y₁, opposite A,B,C,D. These are variables in T, not necessarily distinct. The compulsory exterior of a gate is determined by its position or row, not by its core alone across different rows.

## 3. Coordinate locks

Use any comparison below whose two opposite shoulders are low. A coordinate varies on a side if it does not settle to one fixed exact pair omission on that punctured side. If at least one compared coordinate varies, at every sufficiently close generic phase on that side the corresponding clause holds:

                A=c or C=a;             B=g or D=b;
                A=g or D=a;             B=c or C=b.

For instance a failure of the first clause blocks X₂ and X₄ from using their respective cores by the controls of Part 4. They are pure, so A,C are locally exact and fixed by §1. Continue the two fixed values on a maximal interval. At an interior end at least one slot becomes whole T; in fact both do, since otherwise the retained nongate value keeps blocking the gate opposite the other throughout a neighborhood. Thus each end gives a true translated ν arm from each gate. Two interior ends are impossible by §1. Cofinal failure would therefore force a whole punctured side of fixed values. The other clauses follow identically; for example A≠g blocks Y₁, D≠a blocks X₄. If the two compared gates are in the same row and use the same pure pair, the clause holds **even without variation**, since even a single end, including zero itself, would give incompatible arms.

Here are two useful consequences. If a coordinate varies, its gate must have its mixed core cofinally on that side: a pure pair throughout pins the coordinate. Thus both controlling coordinates of that gate take its core cofinally. If all four shoulders are low and a≠b,c≠g, the only possible variation patterns divide the coordinates into two pairs, one coordinate from A,B and one from C,D varying on each side, with the complementary pair varying on the other. Indeed if at least three vary, or both of A,B or both of C,D vary, all four clauses hold. Each coordinate can meet at most one clause, so the only possibilities are

             (A,B,C,D)=(c,g,b,a)   or   (g,c,a,b).

In either case A≠B and C≠D, blocking every mixed shoulder. This makes all coordinates fixed by the gates. Finally every coordinate has to vary on at least one side to give the three cofinal exact omissions. The claimed split follows.

## 4. Active complement at a shoulder

Take the low X₂ position of §2 with P=λμ and third exterior ν. If μν is active at X, the opposite punctured sides of Γ_V at X carry opposite single choices among μ,ν. In particular one entire punctured side at X₂ has exact iλ on the generic set, forcing A=B=i there. We call this the trigger.

Indeed for an interior radius r of an exact μν arc at X, not parallel to XV, all sufficiently close unequal points p∈F_μ,q∈F_ν near X satisfy

                   |Jr·(p−q)| ≤ M |r·(p−q)|

for some M. Otherwise the two unit circles about genuine approximants have an intersection tending to X+r (use the near-orthogonal bisector direction and choose the lift); neither μ nor ν is allowed there, impossible.

Crucially we have **two** different such binary arcs through X. Take a point V′≠V on Γ_X close to V with all three core labels; it exists from the three distinct cofinal pair choices. On Γ_{V′} near X exterior coverage holds by the local absence of robust T edges, and λ is excluded on its two punctured sides as on Γ_V, since the tangent gap at X around the tangent directions to Γ_V is open. Choose r not parallel to either XV or XV′. Parameterize both arcs near X by r·(z−X), an invertible coordinate on each. At an equal nonzero parameter their points are distinct by transversality, so the displayed inequality prevents opposite label choices. Thus both have exactly the *same one* of μ,ν at each such parameter. By connectedness each side is constant, and the two sides differ against the full transverse witness Y.

Finally for w(t)=X₂(t) near W, its translate V+w(t)∈Γ_V (X=0). On one punctured side the latter carries μ, so μ cannot occur in any generic slot w(t) there by transversality (t≠0). This forces the exact pair iλ throughout that generic side, as claimed, in particular both A(t) and B(t) are the constant omitted core i. More generally, on any low shoulder whose through letter is an endpoint of its center's two-edge exterior path, the other edge gives this test.


## 5. A two-hue angular cap

At full adjacent X,Y, suppose one side at Y on Γ_X has a compulsory pair iλ with i∈T, λ exterior. If all other labels are active neighbors of i or λ at Y, the common tangent direction v of these arms has a punctured sector permitting only i,λ, by the active-pair sign law.

Then X is isolated among the full neighbors of Y in Γ_Y. Otherwise for every full X′ sufficiently close to X on that circle the corresponding one-sided arc of Γ_{X′} at Y falls in that sector. Both hues are compulsory against X′. Three such centers (including X if desired) in a short ordered arc contradict nonstraddling of the two outer arms in one hue against the middle center.

Moreover no member of i,λ can occur in generic incoming slots on Γ_Y approaching X from both sides: tangent sectors at Y near v from those slots would force the other hue on pure rays projecting oppositely to X. This uses through-arc exclusion, not exact pair activation in the incoming slot.

Now let E_Y∖E_X consist of pairs all carrying λ. If the binary cap holds then one incoming punctured side at X omits λ. It contains at most one core per slot, no pure exterior pair and no exterior triple. Thus every slot is mixed, and the shared-two comparison with a neighboring primary prohibits a change of core on that side. In particular a core arm through X is forced.

Along Γ_X only finitely many full Y_s can exhibit this cap with such a λ, by the at-most-two-per-hue-and-orientation argument of Part 4 §4.

For example, if E_X={de,ef}, E_Y={df,ef}, an exact i f occurrence near Y on Γ_X can end only at a full point: a low alternative with a different core is impossible by the shared-two rule, pure de is disjoint, and with i the only other possibility i de has union size four. At any such sufficiently close endpoint Y_s the cap applies, since f remains active with d,e at Y_s and i with the other core labels. The only possible pure return pair outside E_X is still df. Thus any cofinal i f intervals must occupy an entire punctured side at Y, with a fixed i.


In this example only the hypotheses E_Y={df,ef}, de∈E_X, df∉E_X, and a nonempty pure return set consisting of pairs containing f were needed. The same isolated-interval conclusion holds after renaming, and for the analogous return in the other row.