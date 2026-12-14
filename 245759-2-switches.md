# 245759, part 2: reflected switches

[Setup](245759-1-setup.md) · [Overview](245759-full-exclusion.md) · [Next: the core](245759-3-core.md)

This part proves three tests used later. They depend on the chart and contact rules of part 1.

* At a crossing terminal with true 12,13, even a robust 23 is impossible.
* With true 12,15 and opposite marks 3,4, the same sign test excludes arbitrarily small nearby 25 continua **in the 2 component through the center**.
* With true 14,15 and true projected contacts from 4 to {3,5,6} and 5 to {2,4,6}, the terminal is impossible if it supports 6 or has a true 45. In particular this excludes the special case of true groups 4 to {5,6} and 5 to {4,6}. 

The second test deliberately assumes no attachment on the 5 side. The third will also supply the angular lists needed at the last remaining no-6 terminals.

## 1. Reflected unit distances

Put the center p at 0. Suppose there is an alternating binary phase on each generic chart, possibly with a single specified missing position, called a blank. The phase interchanges under a shift of 60°. A full phase interval is an open interval on which every generic parameter has the same phase. Their union is dense, and a maximal interval has opposite-phase parameters arbitrarily near each end on its other side. Closedness puts the predicted hue throughout any subinterval where that position is never blank.

Take a maximal interval endpoint as angular origin, with positions qⱼ=e(60j). Form

          xⱼ(v,w) = e(60j−60+v) + e(60j+60+w).

This point is unit from both summands, by transverse contacts near v=w=0, so has neither binary hue if the summands come from opposite phases and neither is blank. Its radius is 2cos(60+(w−v)/2), strictly inside the unit disk for v<w and outside for v>w when close to the switch.

Use a nonzero small displacement z on a true central contact. Its sign at j is I or minus when |qⱼ−z|>1, O or plus when |qⱼ−z|<1, and P (a **pin**) at equality. In the first two cases it is an inner or outer blocker respectively: both contact labels are then absent at sufficiently close reflected points on the indicated radial side by strict brackets with p. Make choices in arbitrarily short contacts through p and pass to a fixed table of signs on a subsequence. We can hold a short true arm and its strict blockers fixed while taking arbitrarily small angles, then shrink that arm for limiting assertions.

**Exact neighboring comparison.** Put xⱼ=xⱼ(t,u), yⱼ=xⱼ(u,t), with t<u. Opposite radial assignments forcing the same genuine hue at consecutive positions cannot coexist when the two variables have open phase margins large compared with (u−t)². For example

                    |xⱼ−yⱼ₊₁|² = 5−4cos(u−t).

At j=0, t=u=0 the vector y₁−x₀ is e(120). Vary u in the e(u) summand of y₁: the squared-distance derivative is nonzero. Thus a change O((u−t)²) gives a forbidden exact unit pair. At the other end of this comparison one may instead change u in xⱼ with the same nonzero derivative property. For xⱼ and yⱼ₋₁ use t in place of u. Consequently when all positions are assigned and both signs occur, one variable alone with this slack suffices, since the cyclic word has transitions of both orientations. Take it a distance ε into a full interval, and the other at distance less than ε.

**Moving apexes.** If a reflected point x is genuine 6, a true blocker gives a unit cut at a point z of its short contact and two equilateral apexes x+R₍±₆₀₎(z−x), where R denotes rotation. Name them by their positions near qⱼ₊₁ and qⱼ₋₁. The first has form x−e(60j−60+η), with η small. It is unit from a point on Γₚ near qⱼ at an angular offset

                   w + o(|w−v|);

for the second the offset is v+o(|w−v|). Indeed the transversal solution for the first offset is smooth in v,w,η and equals w when v=w for all small η, and also when η=v by the unit chord with the second summand. Thus its v derivative vanishes at the origin; the mean value bound gives the stated uniform error. In applying this, first make the arm short enough for the error coefficient, then choose small parameters. At an isolated switch we may take equal and opposite offsets, making x radial, so the two apexes are forbidden respectively the hues at j on the w side and the v side, if not blank there. At a general pure interval endpoint it suffices to have a single full-side variable with magnitude dominating the other when using just its apex. All exclusions are by transverse noncontact, and an approximation of x much closer than the separation preserves the conclusions.

For a small displacement each sign row has two or three successive pluses, and three or four successive minuses. At most one antipodal pair is exceptional, with I/I or P/I instead of strict opposite signs. A pin occurs at most once. With a pin in column k the row starting there is

                        P, s, s, −, −s, −s,

where s is either sign and −s denotes reversal. These statements follow by comparing projections of the displacement direction to |z|/2.

## 2. A three-edge sign test

We treat two applications at once. In the first the three edges A,B,C are 12,13,23; in the second they are 12,15,25. In each, A and B are true. The other hypotheses and the binary pairs are:

* **Core.** C is robust. The marks are 4,5, opposite. Indeed a robust 123 triangle marks 4: on a row omitting 4 the choices for roots 12,13,23 would be 35/36/56, 25/26 and 15/16 respectively. Thus 1 and2 occur. The only slot with 1 is 15 since 12 and13 are robust at the center. The last root must then use 16 across, giving the forbidden 15|26. Use symmetry for 5. If both marks occur in one slot its neighbor is 26 or36 (no singleton is possible, including 6 at a crossing terminal). Neither 45 nor456 against that slot completes 23.
* **Mixed.** Assume 3 and4 mark oppositely. There are arbitrarily small nondegenerate compact 25 continua near p lying in C₂(p). We do not require them to contain p.

There are no blanks in either application. Index a position by the three displacement signs. Call it **assigned** if two strict signs agree, and assign it their common sign. For a majority using A,B, reflected points of the indicated radial side force genuine 6 because the two blockers together exclude all three low labels of the triangle, and the summands exclude the two marks. The majority involving C requires the modification below when C is not true.

### Nearby C cuts and demands

Choose the C displacement z on small nondegenerate continua tending to p. At a fixed switch use a small relative open piece on which the six signs are fixed. If there are no points off the six switching circles, take a nondegenerate subarc on one of them by the finite closed cover and boundary bumping. For the true arms prefer points off the union whenever available on arbitrarily short arms; otherwise take an actual circular arm through p. Two pins on the same circle must come from opposite tangents: if their tangents agree the tiny subarc overlaps the arm through p, giving a forbidden triple continuum (123 or125). In particular this applies when the C subarc itself need not reach p.

At an isolated switch with a strict C sign in the majority, impose the exact equation |x−z|=1 using the radial reflected point x=(1+s)qⱼ near qⱼ. The radius is on the required side by the strict sign at qⱼ. In the open reflected region the two marks are absent, and the true A or B blocker excludes 1. Arbitrarily close to x one can take a genuine 6 unit from a nearby point of the C continuum: take a short subcontinuum near z and the open angular window about the unit direction, using genuine-wheel density, so neither C label is possible at a genuine point there. The approximation can have error o(|s|). At a nonperpendicular endpoint with only one full phase side, take the other variable of size o(|z|), then solve the same equation in the full-side variable of the appropriate radial order. The squared-distance excess at zero has size comparable to |z|, and the limiting radial derivative in each variable is nonzero, so the solved variable is of size comparable to |z| in the required open interval. In both arguments fix the true blockers before shrinking z so the strict brackets apply.

Thus a majority containing C forces 1 at both neighboring positions, by taking limits of the common 6-link apexes of C. At an isolated switch we also have the following rules from the moving-apex test.

* For the core, A requires 3 at the neighbor where 5 was just excluded (the alternatives are 3 and5), and B requires 2 where 4 was excluded. The demands are at different neighbors. These statements are made whenever the indicated edge has the assigned sign, and simultaneous conditions may use separate cuts.
* For the mixed case, B requires 2 at both neighbors. No moving demand from A is needed.

### Finitely many switches

Fix limiting directions on the two true arms and the nearby C continua. Off their finitely many perpendicular axes modulo 60° all signs are strict and reverse at antipodes. At an A,B disagreement, 1 is absent on the whole axis and C assigns the position, forcing 1 at both neighbors. Thus two or more disagreement axes are impossible, since two disagreements would be adjacent. With no disagreements, all positions are assigned by A,B and the exact neighboring comparison applies.

With just one disagreement axis j, the full assignments at j+1,j+2 must be equal: otherwise the reversed transition at the antipodes gives one comparison with the available full variable. Hence j has neighbors of opposite signs, one conflicting with its C assignment. At the antipode the same occurs with reversed signs. Use the conflict for which the full-assignment neighbor has its adjustable variable in the full interval. At the disagreement solve for the point unit from the C continuum as above, and approximate it by a genuine 6 as closely as necessary. At the neighboring full assignment use the same t,u with the opposite radial order and adjust its full-interval variable by O((u−t)²) for an exact unit pair. The derivative calculation in §1 applies unchanged. This is impossible.

All full interval endpoints are therefore in the finite exceptional set. As the phase is locally constant on a dense open set and flips after 60°, we have an isolated switch with a full interval on each side.

### Neighboring assignments at an isolated switch

Consecutive assigned positions cannot have opposite signs. If one is an A,B majority take the other point radial and approximate it as above if necessary. Now both variables have slack for the exact neighboring comparison. If each needs C and either has A,B strictly disagreeing, that one lacks 1 contrary to the demand from the other. Thus both would need a pin from A or B. Normalize A pinned at 0, B at 1. Write b for the sign at B0 and a for that at A1. The two majorities require C0=b and C1=a=−b. Reflect and interchange the two true rows if needed to have a=+, b=−. At 2,4 the A,B signs are both positive and both negative respectively. At 3 they disagree. If C3 is strict, its assignment conflicts with one of these two full neighbors, already impossible. Hence C3=P. This pin and C1 positive imply C2 positive. All three signs at 2 are positive, so C requires 1 at 3, impossible.

### Two unassigned positions are necessary

If at most one is unassigned, all assigned positions have the same sign, necessarily I since antipodes cannot both have plus majorities. Each fully assigned antipodal pair requires at least one exceptional row there, and any unassigned position requires a pin. Thus exactly one of the three rows is exceptional on each axis. The other two rows on that axis must have opposite signs or one lift has a plus majority. Hence every assigned position has two minuses and one plus. The minus positions of C include two consecutive assigned positions: with no unassigned position it has four minuses; if a position is unassigned the row with the pin there has three consecutive minuses elsewhere, and every other row has four consecutive minuses retaining a consecutive pair after deleting one. At the selected adjacent positions the other requires support 1 by the C demand. But A and B have opposite signs there, impossible.

### Completing the hand check

A column is **rigid** if its three signs are strict and not unanimous. Two neighboring rigid columns cannot have the same minority edge; a unanimous column cannot neighbor a rigid column. In the core the only possible label among 123 at a rigid column is the label opposite the minority edge by nonstraddling. If that edge is C, its majority requires 2 and3 at different neighbors; otherwise C requires 1 at both. A unanimous column requires 1 and another low label at each neighbor. In the mixed case a rigid minority C excludes 2 by A,C opposition and requires 2 at both neighbors by B. A minority B or A excludes 1 and requires 1 at both neighbors by C. A unanimous column requires both. The mixed exclusion of 2 uses precisely the attachment of the C continua in C₂(p), not an attachment in C₅(p).

Two antipodal positions cannot both be unassigned: each needs a P edge giving a strict minus at its antipode, and the remaining edge has a minus at one of the two positions. Thus a pair of unassigned positions has separation 60° or 120°. Index it by 0 and k, k=1 or 2, and take distinct edges A,B pinned at 0,k respectively. The remaining edge is C. In this table only, the names A,B,C have thus been permuted; use “original C” for the former 23 or25. All positions here are modulo six.

#### 1. Adjacent unassigned positions, k=1
The two pinned rows are
          j  0   1   2   3   4   5
          A  P   a   a   −  −a  −a
          B  b   P  −b  −b   −   b
where a,b are signs and −a means sign reversal. If C is also pinned at 0 its signs on 1,2,4,5 are opposite to A, and it has minus at 3. Positions 3,4 are then both assigned minus, but 2,5 are assigned −b and b respectively, impossible by adjacency. Likewise for a duplicate pin at 1. Otherwise C has signs −b,−a at 0,1 by their unassigned status.

* If a=b=+, positions 3,4 are assigned minus. Positions 2,5 therefore require C signs minus or P. This leaves 3,4 strictly positive in C, since only one antipodal pair in a row can be exceptional and the pair 2,5 already is exceptional. Positions 3,4 are rigid with the same minority C.
* If a=b=−, then C at 0,1 is positive, so at 3,4 negative. Positions 3,4 are rigid with minorities B,A and assigned minus. At 2,5 a plus in C would give an opposing majority; a minus would duplicate the adjacent rigid minority B,A respectively. Both would need P, impossible.
* If a=+, b=−, position 2 is assigned plus, 3 minus since C at 0 is positive. The reversed unequal case gives the same contradiction at 5,4.

#### 2. Unassigned positions separated by 120°, k=2
Now
          j  0   1   2   3   4   5
          A  P   a   a   −  −a  −a
          B  b   b   P  −b  −b   − .
For a duplicate pin at 0 the C signs are opposite A on 1,2,4,5 and minus at 3. Position 5 is assigned minus, 4 rigid and assigned −b, so b=+. Then 3 has three minuses, impossible next to rigid 4. A duplicate at 2 is symmetric. Otherwise C has signs −b,−a at 0,2. Positions 3,5 are always assigned minus: at 3 either b=+ or C at 0 is positive so C at 3 is negative, and similarly for 5.

* If a=b=+, C is negative at 0,2, hence positive at 4 for short displacements. Indeed a limiting unit direction with nonpositive projections on e₀,e₁₂₀ has strictly negative projection on their sum e₆₀. Thus 4 is rigid with minority C. At least one of 3,5 has C positive, since the two antipodal pairs to 0,2 cannot both be exceptional. That rigid neighbor duplicates the minority C.
* If a=b=−, position 4 has a plus majority contrary to position 3.
* If a=+, b=−, position 3 is rigid with minority B. At 4, C cannot be positive (opposite majority) or negative (repeated rigid minority B). Hence C is pinned at 4. The three unassigned positions 0,2,4 each have one P and opposite remaining signs: for 4 this follows from a≠b. All odd positions have minus majorities (1 has A positive, B negative and C negative opposite its pin). At whichever even position the original C is pinned, the two other edges have opposite signs so 1 is absent. But on one of the two adjacent odd positions the original C has a minus sign and therefore forces 1 at this even position. Contradiction. The other unequal case is symmetric.

This proves both versions of the three-edge test.

## 3. The projected outer switch

Suppose A=14, B=15 are true and there are true grouped contacts C from 4 to {3,5,6} and D from 5 to {2,4,6}. We first derive a binary phase under either of these two alternatives:

* p supports 6, so the a,b cone of part 1 holds;
* 45 is itself true.

Whenever a row lacks 1, each C root needs 2 (34 requires 25 across, 45 requires 23, and 46 requires 23 or25). Each D root needs 3 symmetrically. Write L=12, Q=13, R=23. A slot missing 2 and3, called a blank W, can only be 45,46,56,456. Both its neighbors are L,Q or R by the 1-free row rule. Against R, C must use 5 opposite 2 and D must use 4 opposite 3, so W is exactly 45. At W against L, A needs 5 and B needs 4 or6; against Q, B needs 4 and A needs 5 or6. Thus a,b oppose on every blank axis, whereas they agree at L,Q.

An R needs blanks on both sides and the next two positions cannot have 1 since opposite those blanks. Thus the whole chart would repeat R,45. This would require a,b disagreement on all three axes, impossible under the cone. In the true-45 alternative it is barred by the 45 root itself. Hence R never occurs. A blank cannot border L,Q on opposite sides: the positions beyond those are opposite 1 slots so are nonblanks, and by adjacency must carry 3 and2 respectively with no 1. The original blank's antipode, lacking 1,2,3, would then be another blank with neither neighbor carrying 1, impossible.

Take a blank bordered by Q,Q. Write the word as W,Q,T,U,T′,Q. At either Q, A,B force 3 and C forces 1 against W (34 cannot use 3, 45 needs 6 against 1, 46 needs 5 against 1). Hence 4 is absent on both Q axes, T,T′ cannot be blanks and are 2,25,26 or256. Since U lacks 1 and2, the 1-free row needs 3 in U and C forces 2 at T,T′. So does B, since its 6 choice needs 2 across. Opposite signs b,c give T=T′=2 exactly. In the reflected case the analogous slots are singleton 3.

We have proved opposite 2/3 alternation on every chart except for at most one blank, which uniquely completes to an alternating phase. At a blank, a,b disagree on that axis and agree on the other two. These row conclusions still hold without either alternative if R is separately barred.

### Clean reflections

At an interval endpoint, when A and B have the same strict displacement sign at a position, take their common radial side. This excludes 1,4,5. A reflected pair of nonblank summands of opposite phases then forces genuine 6. At the two apexes the A cut requires 3 and the B cut 2, possibly using different cuts. At a strict agreement axis the slot itself cannot be blank nearby. Thus the moving-apex comparison with either full phase side rules out such a clean reflection. In fact it suffices to have one full side carrying 2 or3 at the position itself; use its variable at distance ε into the side and take the other variable at distance less than ε.

If 45 is true and the a,b angle is at least 120°, every generic chart has at least two disagreements and therefore no blank. Take three rows for the true arms 14,15,45. Any strict majority forces genuine 6 on its side as above, and includes A or B. Away from the finitely many perpendiculars, every position has a majority and the neighboring comparison of §1 contradicts a full interval endpoint. At an isolated switch every position with a majority is impossible: the A or B demand at both neighbors conflicts with the corresponding full hue at one of the two sides of that position by the moving-apex test. At most three columns can have a pin, so this is a contradiction.

For the rest assume the angle is <120° or the full finite cone holds at 120°. Off the perpendicular axes of a,b there is a strict agreement axis. If there is no possible blank, use either lift. Otherwise the possible blank axis is fixed by the signs, as it has to be the unique disagreement axis. Choose two opposite-phase parameters taking the first on the full side at distance ε and the other closer. If their actual blanks use at most one position, an agreement position has neither of those blanks as a summand. Apply the clean reflection there. The one exception requiring further care is a pair of antipodal blanks. We prove a local lemma covering that exception.

### Binary wall lemma

At a putative full phase interval endpoint, suppose two consecutive positions i,i+1 have exactly one of 2,3 on every nearby generic chart, interchanging as the phase changes. Suppose the A,B projections are all strictly the same sign on both positions. Then this is impossible, even if the opposite phase initially occurs only on very short intervals.

On the open radial side at both positions matching the common sign, 1,4,5 are absent. At a reflected point on this side, a genuine 6 would give the A,B demands of 3 and2 near each neighbor. By §1, at the corresponding moving apex its unit intersection offset at the original position is one of v,w up to an arbitrarily small multiple of |v−w|, first shortening the contacts and then choosing small parameters.

First suppose the full side is negative and the blocker side inner. Use position j=i with v in a fixed small interval about −ε and w varying in (−ε/4,ε/4). If the full side is positive use j=i+1 with w near ε and v varying. For an outer blocker exchange the radial ordering, choosing the index so the varying summand is the other member of the displayed consecutive pair. The fixed-side offsets remain strictly within the full phase side. Thus one of the two apex demands of a genuine 6 fails. The whole open reflected rectangle supports only 2 and3.

At every generic varying parameter the rectangle lacks the hue at the varying summand by transverse noncontact, so is genuine in the other hue there. Consequently every maximal phase interval endpoint in this varying range gives an open exact 23 arc in the rectangle: hold its varying parameter fixed, and move the other through its fixed interval. These arcs have uniformly positive length. Each is centered at the corresponding varying summand r on Γₚ, which supports 2 and3 and has at least one nontrivial component there by the full interval ending at that parameter. By [part 1, §4](245759-1-setup.md) the full seams are circular and their endpoints are on cycles using 23. There are only finitely many such endpoints in the compact region on 2 components of this lower-bounded diameter by the packing at 2 of part 1, §6: a cycle using 23 is not the exceptional 256. Two endpoints give at most two centers. Thus there are only finitely many phase interval endpoints near zero, making the switch isolated.

Now both sides are full. At either position the entire sufficiently small radial half-strip on the common side supports only 2,3. Indeed express each nearby point uniquely locally as the reflected sum by independence of the two summand directions. One of |v|,|w| is at least |v−w|/2, so the corresponding apex offsets remain strictly on a full side, contradicting one of the two demands if the point were genuine 6. The binary strip test of part 1, §3 therefore fixes the limiting phase at both positions, impossible.

For the antipodal blank exception the two other axes have strictly agreeing a,b projections. With the blank at 0, the common signs at 1,5 are opposite, since their radius vectors sum to the radius at 0. Thus positions 1,2 have the same strict common sign, and neither can be blank nearby. The lemma applies. This proves that the only remaining full phase endpoints are at the finitely many perpendicular parameters; they are isolated switches.

### An isolated switch

Choose generic opposite-phase parameters with arbitrarily small equal magnitudes and pass to a subsequence fixing the actual blanks on each side.

* With a blank at just one position, the blank side has exactly one disagreement axis. At least one of the other two axes is a strict agreement at the switch. Indeed if both had a perpendicular of a,b, use the opposite common signs on the two sides of the blank axis as above. Orient a,b toward the common positive neighbor and away from the negative one in projection. The two extreme tangent directions satisfying these weak signs are separated by 120°; tangency to both neighboring axes would require those two extremes. But then every generic chart has two disagreements. Thus use the lift of a strict agreement axis without a blank summand. For antipodal actual blanks the agreement pattern is the same on both sides. No limiting ray can be perpendicular on an axis: the other ray would also have to flip there, making them parallel or antiparallel everywhere. Apply the binary wall lemma.
* With distinct blank axes the unique disagreement moves from one to the other, so each ray has a perpendicular on one of those axes and the remaining axis has strict agreement. If the blanks differ by 120° there is a lift of that remaining axis with neither neighbor blank. If by 60°, normalize them at 0 on the negative and 1 on the positive side up to reflection. At 5 and2 the inner order uses only nonblank summands. One of these antipodes has the inner agreement. If the order of sides is reversed use the outer order.
* With no actual blanks, for an angle <120° at least one axis has strict agreement: a closed projective disagreement interval shorter than 120° cannot cover the three axes. At angle 120° there is also a strict agreement unless the endpoints of the closed disagreement interval are axes of the switch. In this last case every generic chart has two disagreements, so no blanks occur even at other nearby parameters. Rotate and reflect to a=e(30), b=e(150) as directions, with perpendicular axes at q₂,q₁. The projections of b and a at the respective antipodes q₅,q₄ are negative. Avoiding strict agreement there for simultaneous small displacements y along a and z along b would require |q₅−y|≤1 and |q₄−z|≤1. Their directions would then be strictly below 30° and strictly above 150°, respectively, impossible by the finite-displacement cone of part 1, §3. Thus a clean strict assignment is again available.

In each event a clean comparison contradicts the switch. This proves the projected outer switch test. In particular **a signed 14 seam endpoint must support 2 or3**: otherwise its nonzero 14 forces 15 by balance at 1, hence it is a crossing terminal, with the only further groups at 4 and5 going to {5,6} and {4,6}. If 6 were absent these groups would already give a true 45.
