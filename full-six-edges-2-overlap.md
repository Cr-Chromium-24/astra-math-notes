# 2. Two different primary triples

Part of [Full-six edges](full-six-edges.md). Use [Part 1](full-six-edges-1-rules.md). By Part 1 §§2,5 the primary triples cannot meet in just one label or be disjoint. Suppose they are different. Take X=0, Y=e₀, U=e₆₀ carrying abc and V=e₃₀₀ carrying abd. Let e,f be the remaining hues. H_X,H_Y each contain

                       D={ab,ac,bc,ad,bd}.

## 1. No four-clique

Suppose H_X contains cd, so is the four-clique on abcd plus possibly ef. Near Y on Γ_X generic lists are either pairs of H_X∖H_Y or independent triples in H_Y. Indeed a high list would be full and cannot hold on an interval by the tangent test at X; other limits follow by robustness from cofinal arcs. Similarly near X on Γ_Y.

At either end a,b,c,d cannot pass through the corresponding other circle since U or V is a transverse witness. If H_Y contained ef then near Y only cd and possible triples cde,cdf could occur, impossible since both c,d would pass through. Indeed an independent triple in H_Y could then use at most one exterior, hence must use c,d as the only possible independent pair in abcd. If H_Y contained cd, then near Y all lists would contain ef, giving a forbidden two through-hues at Y by Part 1 §2. Thus H_Y contains neither cd nor ef.

The only further active edges possible at Y are from c,d to e,f. Both e,f must be used among these edges. Otherwise if they use at most e, then every generic list near X on Γ_Y contains e: exact pairs can only be ce or de, and independent triples of H_X necessarily use ef. Then e is through at X on Γ_Y. Consequently no nearby generic arc of Γ_X near Y can contain e, since it would give a nonparallel witness at X. But excluding e leaves only cd,cdf near Y, again impossible. Thus H_Y adds ce,df up to naming, by the single free degree at c,d.

Near Y on Γ_X the only generic lists are therefore
                   
                       cd, ef, aef, bef.
                   
There must be cofinal slots containing ef, since c cannot go through.

## 2. Pure sectors and the upper and lower arms

Write these cofinal slots as e_t and take a sequence t→0 through positive values, reflecting and renaming U,V, c,d, e,f as needed. The interior tangent comparison at any such slot excludes e and f in opposite open sectors at X about 90+t,270+t. The four-clique in H_X makes both sectors pure by local robust connectedness, and they use distinct hues by the Y witness. By Part 1 §3 these must be c,d. Which is on the north side is fixed by U as witness of c. There cannot also be cofinal ef slots at t<0: that would put true rays of c on opposite strict sides toward Y. Thus for all small negative t, the generic slot is cd.

Nor can cd occur for sufficiently small positive t. Fix one of the positive ef slots at a small angle t₁. For any 0<t<t₁ there are c rays at the corresponding tangent bearings for t₁ and for a second ef slot at 0<t₂<t. These have strictly opposite projections on e_t. This bars c at e_t by nonstraddling. Thus at Y there are true c,d arms of bearing 270 on Γ_X, and e,f arms of bearing 90 there.

Both ce and df are active at Y. An interior radius of ce cannot be tangent to any limiting secant at Y of either member. Its projection on the e ray 90 and on the c ray 270 has opposite strict signs. Therefore c has no limiting secant at bearing 90, by the active-pair sign law of Part 1 §3 against the true e arm. Likewise for d. On a short upper arc at Y on Γ_X the labels are therefore confined to a,b,e,f with e,f compulsory. If ef is not active at X, then every generic interval here has aef or bef. They cannot meet because their union is high and c,d are absent. Thus one of a,b has a true upper arm at Y, impossible by Part 1 §3 together with c's true lower arm, both transverse to U. Hence ef is active at X.

## 3. The two forced sides cannot meet the required contacts

If c is on the north side at X, it points toward U, and d on the south side points toward V. Near U the c support must lie inside the closed disk of X. Thus the punctured side of Γ_Y at U outside this disk is an ab arm. It has a strict point farther than one from X, confining both a,b near X to the closed exterior of the disk about U. At V use d similarly. If c is south both comparisons reverse. The full limiting secants of a,b at X are therefore in a single closed 60° cone about either 180 or 0, from the two normals at 60,300.

In particular a,b are absent on both punctured sides of Γ_Y near X. Since H_X contains the four-clique and ef, there are no independent triples. Thus generic pairs on Γ_Y near X are ce,df. A change on a punctured side would require all four labels, impossible by the absence of a,b and the equal-list rule. So each side carries a single pair. Both choices are used by the transverse witnesses U,V. Hence e and f have opposite true rays 90,270 at X.

Finally the short upper arc at Y on Γ_X has generic lists in ef,aef,bef, and ef is active at X. To apply an ef activation as close to the horizontal as desired, suppose instead that on some such arc only aef,bef were generic. The connectedness argument of §2 would again contradict Part 1 §3. Thus there are cofinal exact ef activations there. At such a radius e_t with small positive t, the opposite true rays of e,f force strict opposite projection signs of their full limiting secants at X by the sign law. The a,b cone projects strictly to just one side, so at least one of e,f cannot be robustly adjacent to a. But a's three active neighbors b,c,d leave only e,f for its required two robust neighbors. This contradiction proves the claim.

## 4. Remaining menus

Thus neither graph contains cd. The only possible extras are one edge per c,d going to e or f, and optionally ef.

No exact triple interval complementary to U occurs on Γ_X or Γ_Y. Indeed U is a robust triple by its cofinal arcs, so Γ_U is def-covered by complementary coverage. For q in a hypothetical def arc on Γ_X away from the XU diameter, q+U−X is on Γ_U but has all three hue choices excluded by the transverse arc at q. Use the same argument at V. Thus neither def nor cef can be a generic list.

Near Y on Γ_X, the slot X₀ is either an exact pair in H_X∖H_Y or independent triple in H_Y. Thus it is one of
                   
       ce,cf,de,df,ef,    aef,bef,    cde,cdf,
                   
subject to those graph tests. The same holds with roles exchanged for Y₃. Each a,b,c,d is omitted cofinally in either slot by the U or V witness. A hue through X₀ cannot occur in any generic Y-row slot close to this phase (its through-arc at Y on Γ_X forbids every transverse unit witness at Y); similarly through Y₃.

## 5. Three graph forms

Let L_X⊆{e,f} denote the exteriors used in active cross edges from c,d, excluding ef. Define L_Y likewise.

* If L_Y has both, say H_Y contains ce,df, then X₀ cannot use cde,cdf. To omit both e and f individually, since both have transverse witnesses at Y, it must use de and cf cofinally. Thus H_X has the crossed matching. Likewise starting with X.
* If L_X={e}, L_Y={f}, all X₀ choices contain e and all Y₃ choices contain f. Neither ε=ef is active, by the through-arc exclusions, and all generic X slots avoid f while all generic Y slots avoid e. Therefore the X₀ list is ce,de or cde. To omit c,d individually both ce,de are active. Similarly both cf,df are active at Y.
* If L_X=L_Y={e}, then to omit e both X₀ and Y₃ require cdf cofinally. Hence f has witnesses at both centers. To omit f, both rows must have some e-cross absent at the other, giving precisely opposite choices ce at X and de at Y up to naming.
* If L_X={e}, L_Y empty, Y₃ necessarily contains f. Then X₀ cannot use f and must contain e, which now cannot occur in Y₃. This leaves only cdf in Y₃, impossible.
* If both are empty, neither graph can contain ef: if one did the other high slot only allows cde,cdf. Thus there are no extras. In this case X₀,Y₃ are triples from the menu. The triple aef requires both neighboring low slots T_U,T_V to omit a; similarly bef requires omission b; cde,cdf require omissions c,d respectively.

  At U the omissions X₁,Y₂ must agree: otherwise X₂ avoids two different pairs in abc and hence uses only def, impossible with no extras and no complementary triple. Similarly X₅,Y₄ at V. Choose a cofinal phase omitting a at X₁. Thus X₀=Y₃=aef and X₁=Y₂=bc, X₅=Y₄=bd. Now X₂⊆adef and it is opposite X₅=bd. Any triple must meet bd by the opposite bound (union ≤4, Part 1 §2). Thus X₂ must contain a,d: the only exact pair is ad, and the triple def is barred. Similarly X₄ contains a,c. Hence X₃⊆bef, which has no active pair, so X₃=bef. But X₃,Y₃ must be disjoint, impossible.

Thus only the crossed matchings, the two stars on different exteriors, and the two single edges to one exterior remain. In the first and third cases ef may provisionally occur in either graph; in the stars it cannot.

## 6. The same-exterior single edges fail by hand

Suppose H_X adds ce and H_Y adds de apart from optional ef. If H_X contains ef, near X on Γ_Y only de and cdf are available: they both carry d, impossible. Exchange roles for the other optional ef. Thus neither graph contains ef.

The two cofinal U omissions X₁,Y₂ agree at every nearby generic phase: otherwise X₂⊆def, with no active pair there and the complementary triple forbidden. Likewise X₅ and Y₄ agree, using Y₅⊆cef. Choose a generic phase omitting a at U, so X₁=Y₂=bc. Then X₀ avoids bc and hence must be aef. Thus X₅=Y₄=bd, and Y₃ avoiding bd and bc must also be aef. Now X₂⊆adef, opposite bd, contains ad (the only active pair; any triple must include d and def is forbidden). Similarly X₄⊆acef, opposite bc, must contain c because the only exact pairs are ac,ce and a triple must meet bc. Hence X₃ avoids a,c,d; it also avoids Y₃=aef, leaving at most b, impossible. This leaves only the crossed matchings and the two opposite stars, treated in [Part 3](full-six-edges-3-freeze.md).
