# 3. Two five-slot freezes

Part of [Full-six edges](full-six-edges.md). Continue [Part 2](full-six-edges-2-overlap.md). In both remaining cases the low triples are abc at U and abd at V.

## 1. The crossed matchings: reduction to a clean edge

Suppose the two active graphs extend D by ce,df at X and de,cf at Y, apart from possible ef at each.

Near Y the generic choices on Γ_X are ce,df and possibly ef,aef,bef. Both ce and df occur cofinally: neither e nor f can have a through-arc against its transverse witnesses from the other row's cross activations. The transposed menu near X on Γ_Y exchanges ce,df with de,cf.

Close enough to Y, an interval of ce on Γ_X can end only at a full point. Indeed any other cofinal generic list gives a union of at least four, except possibly ef. In that case the endpoint would have at least cef. If low, work in a small ball admitting just cef. Approximate X by genuine e points and use their unit circles across the endpoint, from a point close to an exact ce subarc on one side to a point close to an exact ef subarc arbitrarily nearby. The shifted arc admits just c,f, with different compulsory labels at its ends. Somewhere both occur, hence cf is robust there by local robust connectedness. This is impossible in a neighborhood of Y by active cf at Y. Here an interval can be taken as a maximal open interval of the closed carrier of ce: if it ends, some other generic list is cofinal by density. The same holds for df, with the corresponding de test, and in the other row.

Choose a full Y′ as close to Y on Γ_X as desired, with a one-sided ce arm (possibly Y′=Y). Such ends exist because df is cofinal. At this edge the common low triples are again abc,abd by closedness and the common-neighbor lemma. The active graphs still contain the same indicated edges: an exact pair interval at Y persists at nearby full centers, since in a small ball admitting only the pair and cut by all their unit circles a singleton is impossible. Rotate and rename Y′ as Y.

The ce arm tangent at Y excludes any d or f limiting secant there in its tangent direction. Indeed apply the active-pair sign law with the true e and c arms against de and cf respectively. If there were full X′ arbitrarily near but distinct from X on Γ_Y, the same graphs and menus would therefore force another ce arm at Y on Γ_{X′}, on the side with tangent close to the given one. Indeed the generic options on Γ_{X′} there again are ce,df,ef,aef,bef, so excluding d,f leaves only ce. At radii from Y strictly between X and X′ both c and e would be barred: the two true arms have opposite strict projections on those radii. This contradicts the generic menu near X on Γ_Y, every choice of which uses c or e.

Consequently no other high neighbor of Y occurs near X on Γ_Y. So the cofinal de and cf intervals there occupy opposite entire punctured sides. Repeating the last argument from a de arm excludes any other high neighbor of X near Y on Γ_X. This gives opposite entire ce and df sides at Y too. This reduction only needs the replacement edge, not an assertion that all original edges were clean.

## 2. Orientation

Use the horizontal coordinate from X=0 to Y=e₀. Write σ=+1 if de is on the north side at X on Γ_Y and −1 otherwise. Write τ=+1 if ce is on the north side at Y on Γ_X and −1 otherwise.

At X the c and d arms have vertical signs −σ,σ, projecting with sign −σ on U−X,V−X respectively. Thus near U the c support is confined to the corresponding closed side of Γ_X, forcing an ab arm on the other side along Γ_Y. This true ab arm in turn confines all a,b supports near X to the opposite closed side relative to Γ_U. Repeat at V. It follows that the limiting secants of both a,b at X lie in the closed cone of half-angle 30 about the horizontal direction of sign σ. At Y similarly they lie in that cone about global horizontal sign τ. In particular neither a nor b can have a nontrivial component through either center, by the one-strict-component test of Part 1 §3 at both U and V (a component lying on both distinct circles is trivial).

On Γ_X approaching Y the ce and df active radii applied to the opposite vertical c,e and d,f arms at X give horizontal weak sign στ for all e,f secants and −στ for all c,d secants. For instance on ce the c arm has projection sign −στ, so all e secants have sign στ; use both true arms and then pass to the limit. At Y the e,f global horizontal sign is −στ in the same manner. Since a has robust neighbors e and f at each center, and thus common limiting directions with each, τ=+1 and σ=−1 follow.

Hence the actual arms are

                    X on Γ_Y        Y on Γ_X
       upper           cf              ce
       lower           de              df .

At X the limiting directions of c,d point weakly east, those of e,f weakly west, those of a,b into [150,210]. At Y reflect across the vertical and exchange e,f. At X the directions just east of north are pure c: d is barred at north by the df activation sign against f there, and the other labels are west. Just east of south they are pure d. In a fixed closed sector between two such interior directions only c,d are possible. By rectangle crossing in the annular sectors (Part 1's contact tools), a Hausdorff limit as inner radius decreases to zero with fixed small outer radius yields a true cd contact strictly east, with some bearing θ∈(−90,90). The same argument gives true sectors f just west of north and e just west of south.

## 3. Secant gaps, rows and the unique high direction

No generic slot on Γ_X can carry e and f together, nor can two opposite generic slots carry e and f respectively. Otherwise a tangent sector pointing strictly west at X (choose a nonhorizontal axis) excludes both by the through-arc tests. There c,d are absent, so only a,b remain. By the missing robust edge ab throughout a small ball the sector is pure, giving a forbidden component at X. In particular neither active graph contains ef.

Near U the c support is inside the closed disks of X and Y. Hence X₁=ab for t>0, Y₂=ab for t<0. Similarly near V, X₅=ab for t<0, Y₄=ab for t>0. With the previous notation Xⱼ=X+e_{t+60j}, Yⱼ=Y+e_{t+60j}, the forced generic rows are

       t>0    X: ce ab df ab ce (abd)          Y: ab de (abc) de ab cf
       t<0    X: df (abc) df ab ce ab          Y: ab de ab cf (abd) cf ,

where parentheses allow any pair or triple from the indicated set. Here is the verification. By complementary coverage Γ_V is cef-covered and has at X a true c arm of bearing 30 (only c among those points strictly east). Thus c is absent at X₂(0)=−V: that arm is strictly farther than one from −V off X, whereas the true north ray approaches −V. Likewise d is absent at X₄(0), and similarly at Y₁(0),Y₅(0) respectively. For the slot X₂ the two adjacent lists X₁,Y₂ exclude ab, so among def only df is a possible exact pair, and the complementary triple def is forbidden. This gives X₂=df. The same comparisons give X₄=ce, Y₁=de, Y₅=cf. Then X₃,Y₀ are exact ab by adjacency. In particular the four indicated middle pairs around each center are carried throughout the corresponding small open arcs, including the zero phase. The true cd direction satisfies −30<θ<30 by d through at 120 and c through at 240: tangencies are excluded by these arcs, and the signs must agree with the true vertical d and c rays respectively. This needs no exact-list assertion at the single parameter t=0.

In fact Γ_X has no other high site. The point at 180 cannot be full: e,f each have an arm through X on Γ_Y strictly farther than one from −Y off X, and also have true sectors strictly approaching −Y. At any other nonhorizontal full point W=e_s on Γ_X, c and d both occur. Their opposite vertical arms and shared θ at X force s=90+θ modulo 180 by nonstraddling. Choose the upper lift for the argument, reflecting across the horizontal and exchanging c,d and e,f if needed. The two common neighbors of X,W have triples whose three pairs belong to H_X, so only abc or abd are possible. At s−60∈(0,60) the d arm south and the θ arm have opposite strict projections, so this is abc; at s+60∈(120,180) the c arm north and the θ arm give abd. Apply Part 2 §§1–3 to X,W: cd is not active at W. But on Γ_W near X a punctured side points strictly east and permits only c,d. A singleton is impossible against W, so this forces the barred activation.

The reflected statement holds at Y.

## 4. Freezing the crossed rows

For generic t∈(0,60) the five consecutive slots X₀ through X₄ on Γ_X start, just above zero, as

                          ce   ab   df   ab   ce.

The active graph is exactly D plus ce,df. No generic slot can carry both e,f as shown earlier; nor can it have both c,d by their two opposite vertical arms and their shared θ (this would require an exceptional diameter). Every slot at every interior parameter is low by the unique high direction. Therefore these five lists stay fixed.

Indeed if not, take the first boundary t₀ in (0,60) with the displayed lists on a dense open set on its left but a different generic row cofinal from its right. Pass to one fixed such different row. At each slot the old and new lists have union of size at most three, since both are supported at t₀. Neither member of any old even-slot pair ce,df can disappear **unless** the new list is a pair intersecting the old one. The c or d in it cannot disappear at all: its other member e or f has no alternative active partner. Thus c,d,c remain in the even slots. Now at either odd slot a change losing one of ab would have to be to a pair containing c or d, the only available replacements, both forbidden by its two neighbors. Hence both odd slots retain ab. This conversely forces the old pairs in all three even slots to remain, since a replacement for e or f would require a or b. They cannot gain a third label: a,b are excluded by adjacency, and cd and ef are impossible. Neither odd slot can then gain a third label. This contradicts the chosen change.

As t tends to 60 from below, X₀ tends to U, where e is absent. This contradicts the freeze and completes the crossed-matching exclusion.

## 5. The opposite stars: a group separation

Now suppose the extras at X are ce,de and at Y cf,df. The e support passes through Y on Γ_X, and f passes through X on Γ_Y. Consequently X has no f witness except possibly Y,−Y; Y has no e witness except on the same diameter. In particular for 0<t<60 all six slots of both rows are low. Near Y on Γ_X the generic choices are ce,de,cde, and near X on Γ_Y they are cf,df,cdf. Both exact pairs in each menu occur cofinally.

No off-horizontal q on Γ_X can be a robust cde triple.

Indeed throughout a fixed small ball at X no robust edge joins P={a,b,e} to Q={c,d}: all six cross pairs are active at X. In any connected arc in that ball missing f, all lists must stay on one side P or Q. This is immediate from local robust connectedness and closedness of the group unions.

Fix a point on Γ_Y in the ball, arbitrarily close to X, with exact cf. Approximate Y by genuine f-points y. The arcs Γ_y across a fixed smaller ball about X miss f. They have points near the chosen cf site, where c is therefore compulsory; choose the cf site interior to this smaller ball. The entire arcs are Q-covered with no P label. But Γ_q at X is transverse to Γ_Y, so each such arc meets Γ_q near X. This contradicts abf-coverage of Γ_q by the robust triple. The reflected statement holds at the other center.

In particular no generic cde slot occurs, and no off-horizontal q on Γ_X can carry both ce and de as cofinal exact pairs. In the latter case it is low with exactly cde; approximate X by genuine e-points and take their circles in arbitrarily small balls about q between the two pair types. The shifted arc carries only c,d with different required labels at the ends, forcing a robust cd contact arbitrarily near q. This gives the prohibited robust triple. Thus the punctured sides at Y carry opposite entire ce and de arms, and similarly the punctured sides at X carry opposite cf and df arms.

## 6. Orientation

Write ρ_X for the vertical sign of the c arm at X and ρ_Y likewise. The projections of the c,d arms at X on U−X and V−X respectively have sign ρ_X. As in §2, the forced ab arms on Γ_Y at U and V then put the limiting a,b directions at X within 30 of the horizontal sign −ρ_X. At Y they similarly lie within 30 of the global horizontal sign +ρ_Y.

The ce activation radii on Γ_X approaching Y force all e directions at X to have weak horizontal sign −ρ_Xρ_Y, by the true c arm and the active-pair sign law. Similarly the f directions at Y have weak global horizontal sign +ρ_Xρ_Y. The active a neighbors b,c,d force a to have robust neighbors e,f at each center, thus common limiting directions with them. This implies ρ_X=ρ_Y=+1.

## 7. Freeze again

Near U the c support is inside both disks of X,Y; near V the same holds for d. Consequently X₁=Y₄=ab for t>0 and Y₂=X₅=ab for t<0 at sufficiently close generic phases. Thus for both signs, X₂ and X₄ near t=0 are confined to cde by the adjacent ab (in the same or translated row) and the invisible f. Their options are exact ce or de. Exact de occurs cofinally at X₂ (use a cofinal X₁ containing c), and exact ce at X₄. Section 5 excludes a second cofinal choice at either slot. Hence for small positive t the five consecutive slots X₀ through X₄ are

                          ce   ab   de   ab   ce.

They remain fixed for all generic t in (0,60). At a first change compare the displayed row with a fixed different cofinal row. The union in each slot has size at most three by the low condition. Thus loss of one of an even-slot pair requires changing to an intersecting pair. Loss of c or d there could only give the opposite e pair, impossible by §5. At odd slots, loss of a or b would now require a pair with c or d against the two neighbors. Thus each odd slot retains ab. The even slots consequently keep their pairs since e could be replaced only by a or b. No even slot can gain a third label: a,b are barred and cde is forbidden. Neither odd slot can gain any third label either. But this freezes e through X₀ up to the approach to U, where it is absent. This completes the opposite-star exclusion.


We have proved that the two primary triples coincide at every full edge of the chosen component.