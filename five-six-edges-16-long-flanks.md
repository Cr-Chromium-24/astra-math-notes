# 16. The four-edge path: diameter sides and low flanks

Part of [Five–six edges](five-six-edges.md). Use [Part 15](five-six-edges-15-long-mixed.md). At Y=0 use active path A=12,B=23,C=34,D=45 and X=W₀ full with **both** W₁,W₅ low k+P,k+Q. Then P,Q intersect: each member activates with k at X. Use x_i=X+u_i. We prove that no whole generic side can consist of diameters, **even allowing different diameter classes to interlace**.

## 1. The forced words

First, at any cofinal axial diameter (sending at 0,3), the nonsender at 2 must avoid P but meet Q, and the one at 4 must avoid Q but meet P. Both are pairs by the low-switch rule. Of the intersecting path edges only B,C in some order allow both requirements. With P=B,Q=C the axial word is

                         K B D K A C.

Now suppose a nonaxial diameter is cofinal on the given side: take its senders at 2,5 by reflection. Denote the physical side sign by σ; we do not assume it positive.

Here y₁=P and x₂=P. The nonsender y₀ is an exact disjoint pair by the low-switch rule. If P=A, x₃ near Y must be 35 by avoiding P and active pairs local to Y. The opposite y₃ of y₀ then has to avoid 35 and meet y₀=C or D. A triple would have to contain the entire y₀. A pair would have to be A, disjoint from y₀. Impossible. Thus P is not an end.

Use path reversal to take P=B. Then y₀=D. The return x₃ is 14 or 15; it avoids P and cannot contain 45. Hence y₃, meeting the opposite D but not containing it, must be C and x₃=15. Then y₄=A by adjacency to C and opposition to B: the complementary triple 125 exceeds the union bound with B. Since x₄ near W₅ needs a member of Q and avoids A, necessarily Q=B or C. The diameter word is

                        D B K C A K.

The opposite D,C union gives pure opposite sectors in 12 at Y, as these labels are active. Thus Y is isolated among points carrying both 1,2, by the opposite signs of their limiting directions. In particular the two punctured sides near Y on Γ_X have only low points (any high list there must have S since k is absent).

## 2. The other return

On every sufficiently close low interval near Y on Γ_X, the generic lists belong to a fixed one of the classes

                    14,    24,    25,    subsets of 135.

Indeed every cofinal pair is nonactive at Y, and the only triangle among those possible robust edges is 135. A change between pairs would require the corresponding robust triangle by the low shift argument or a high site. Thus the first three classes have fixed pairs.

We claim x₃=24 throughout the opposite side.

* If Q=B, the axial diameter is impossible by §1 and both flanking diameters give x₃=15 by reflection. Thus 1 and 5 are true along the return through Y on side σ. On the other side x₃ cannot contain either 1 or 5 throughout, since they would pass through against their off-axis activations at Y. A side within 135 would therefore use both exact 13 and exact 35 cofinally. This would give active degree at least four at 3 of X, since k3 and 23 are already active (the latter from x₂ above). Thus the return is exactly 24 throughout the opposite side.
* If Q=C, in the displayed nonaxial word B,A opposite give pure opposite sectors in 45 as well as the 12 sectors above. Thus 1,2 and 4,5 have opposite strict signs on their full limiting directions at any fixed interior activation of the respective pair. The cofinal x₃=15 on side σ gives limiting directions σe₂₇₀ of 1,5, so neither can occur on the opposite side (fix activations not perpendicular to this lift). Among 234 only 24 is available there.

Consequently 2 and 4 have true rays at Y in direction −σe₂₇₀. In either case 1 and 2 have opposite full signs at 12 activations, and likewise 4 and 5 at 45 activations.

On the other side x₂=x₄=k3, by the two low primary neighborhoods and the adjacent 24. Thus y₂,y₄ are nonsenders avoiding 3. Moreover y₃ sends: a nonsender avoiding 24 could only be 135, whose adjacent nonsenders would have to be 24, not active. If y₅=Q on such a sample then y₄ must complement Q and y₂ meet Q. Since y₄ is adjacent to the switched Q it is an exact pair; y₂ could be a triple only if containing Q, impossible. So when Q=B we get y₄=D and y₂=A; when Q=C we get y₄=A and y₂=D.

## 3. Equal flanks

If Q=B, both W₂,W₄ are high. Indeed y₅=Q is cofinal by its switch. If on the other side, W₄ has A and D, while W₂ switches to A which intersects the neighboring B switch at W₁, so cannot be low. If on side σ then the reflected nonaxial word occurs: W₂ and W₄ each both send and carry A cofinally, again impossible at low sites next to B switches. Every high witness here carries S, so each of the short sides through Y on Γ_{W₂}, Γ_{W₄} needs two labels. We use two of these directions.

For σ positive all limiting directions of 3 are in [210,270]. Indeed use the true 2 ray 90 at the 23 activations tending to W₁ and W₅, then the true 4 ray 90 at the 34 activations just above 180 (where this ray projects negatively). Similarly for σ negative all 3 directions are in [90,150], using 2,4 at 270 and the 34 activations just below 180. In both cases all 5 directions have nonpositive projection on W₀ by the 45 activation at 0 on side σ and the true 4 ray.

For σ positive take the side in direction 330 at Y on Γ_{W₄}. It lacks 3 and 5, and 1,2 cannot coexist near Y off Y by their active separation. Thus 4 supplies a true ray there, which together with 4 at 90 straddles W₂. For σ negative take direction 30 on Γ_{W₂}; the same test gives 4 there, which together with 4 at 270 straddles W₄.

## 4. Different flanks

Now Q=C. By §2, y₃ sends cofinally; it cannot be full. Otherwise W₂ cannot be high since then it would be full (it sends), with a mixed low flank B at W₁, contrary to Part 15 §1. Thus W₂ is a low switch and its pair D is forced by disjointness from the B at W₁. Nor could W₄ be high: by Part 15 §2 at W₃ it would be full, again with a forbidden mixed low flank, this time C. Thus W₄ too would be low, with pair A from §1. These disjoint low flanks of W₃ are impossible.

It follows that W₃ is low kC by the first nonaxial word. The other nonaxial diameter, sending at 1,4, would require B at W₃ too (reflect and reverse the path names), impossible. Now y₅=Q is cofinal by its switch. On side σ this would give the axial word with D at W₂. On the opposite side §2 also gives D at W₂. Thus W₂ is full since it sends and a low switch to D would share 4 with the neighboring C switch at W₃.

For σ positive the 45 activations approaching W₀ and W₂ give all 5 directions in [210,270] by the 4 ray 90. But all 2 directions have nonpositive projection on W₄ by the 12 activation there and the limiting 1 direction 270. This contradicts the mandatory robust 25 edge at Y.

For σ negative the 45 activations just below W₀ and tending to W₂ put all 4 directions in [270,330], all 5 in [90,150]. Indeed 4 at 270 projects positively just below 0 and negatively at 120 itself; use the opposite limiting direction of 5 as well. Also all 3 directions are in [90,150] by using the 2 ray 270 at W₁ and the 4 ray 270 at the 34 activations approaching W₅ and just below W₃. Thus the side in direction 30 on Γ_{W₂} through Y can use only 1,2, separated strictly, impossible against W₂.

## 5. Only the axial diameter remains

Suppose marks 0,3 (senders of k) fill a generic side at a full X=W₀ flanked by W₁,W₅ both low. By reflection and path reversal normalize the side positive and the neighboring pairs to B,C in that order. By §1 the positive-side row is

                         K B D K A C.

Here A=12,B=23,C=34,D=45. Use x_i=X+u_i and y_i=u_i with positive offsets t in this row. At X there are activated links k2,k3 near W₁ and k3,k4 near W₅. Thus 1,5 are both robust neighbors of k.

**Polarized tangent sectors at Y.** The opposite unions D,C and B,A leave respectively the active pairs 12 and 45. In the opposite tangent sectors of Y they give pure and different hues by the high witness. Thus all four labels 1,2,4,5 have true rays. Assign sign α positive when 2 is on the tangent lift near 30 (and 1 near 210), negative in the other case. Similarly β is positive when 4 is near 150 (and 5 near 330). These signs are well-defined for all sufficiently small positive samples: opposite full limiting signs at the fixed activations of 12 and 45 prevent a reversal arbitrarily close to any one of those tangent lifts (choose the fixed radii not perpendicular to the limiting lifts).

At X the true k ray 90 implies, via activations at bearings approaching 120,240 respectively, that all 2 directions are in [210,390] and all 4 directions in [150,330]. By nonstraddling at Y, when α is positive, near X the support 2 is confined inside Γ_Y and 1 outside; reverse these for negative α. For positive β the support 4 is outside and 5 inside; reverse for negative β. Here inside and outside include equality.

Now W₁+u₅ and W₅+u₁ approach X at 30 and 150 on the positive side. By the two low robust triples k23,k34 they need, respectively, a label of 145 or 125. At 30 the 4 directions are excluded and the point is exterior to Γ_Y. At 150 the 2 directions are excluded and it is interior. Thus α=−,β=+ fails at the first point; α=+,β=− fails at the second. Hence α=β. When both positive the two returns therefore supply 1,5 respectively; when negative they supply 5,1.

## 6. The axial return 24

For α=β=+, the side from Y in direction 90 on Γ_X has exactly 24. Indeed on this direction the projections toward both 60+t and 120+t are positive. Using the 12 and 45 activations at 240+t and 120+t shows only 2 and 4 respectively can occur within those pairs. And the 23 activation at 60+t bars 3 by the true 2 ray. Thus both labels are compulsory against X. For α=β=− the same argument gives 24 in direction 270. This activates 24 at X either way.

For negative signs, x₃=24 on the positive offsets, so x₂=x₄=k3. At x₁ the y₁ column and the shifted return W₅+u₁ exclude 23 and 1; k is also barred by x₂, leaving 45. Likewise x₅=12. Then x₀ has to avoid 1245 and the sending y₀, impossible.

## 7. The positive signs

At positive offsets x₁ is within k14 and x₅ within k25 by the columns and shifted returns of §5. At least one has k; otherwise x₀ would again have at most one label. If x₁ has k, x₂=23. Now 2 has three active links k,4,3, so x₅ cannot be 25, forcing k there too. If x₅ has k initially use x₄=34 and the analogous saturation of 4. Thus both have k and x₂=23,x₄=34, x₃=15.

The active graph at X contains the clique k234. All its members need their two remaining neighbors 1,5 as robust links. So x₁ contains 4 (it cannot be k1), and x₅ contains 2. Hence x₀ is within 135 and must contain 15 (13 and 35 are robust), forcing x₁=k4,x₅=k2.

Now work on negative offsets. Here x₃=24, hence x₂=x₄=k3. The two shifted returns of §5 have directions 210 and 330 respectively. Interior to Γ_Y only 5 can meet the first 145 demand, and exterior only 1 can meet the second 125 demand. Consequently x₁ is within 245 and x₅ within 124. Their opposites carry k3 so neither is a triple. By the robust links above both are 24 throughout this side.

Thus 4 passes through X+e₆₀ and 2 through X+e₃₀₀ on Γ_X. Both bar their hues at 2X by transverse chords. But on the positive side x₀ carries 15, and on cofinal negative samples y₀ nonsends (y₁ sends cofinally at the low switch). Such a y₀ is a pair or triple; since the target X has no robust links inside k234 or 15 it must be a pair, necessarily A or D from the active path at Y. On these samples x₀ avoids 24 by adjacency, and cannot use both 1,5 by its column. Hence x₀=k3: it cannot use any robust pair alone, and a triple 1k3 or 5k3 is barred by the opposite 24. Therefore 2X carries k135, lacking 2,4. This is a forbidden four-label neighbor of X. The axial diameter is excluded.