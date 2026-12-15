# 1. Opposite rows and the one-outsider fan

Part of [the five-label triangle obstruction](equal-five-triangle.md). Use the hypotheses there and the [contact tools, §1](equal-four-1-contacts.md). Put X=0. A witness in a hue is a point of that closed hue at distance one. All arguments in this part work with any permutation of X,Y,Z.

## 1. Opposite generic slots

Take a simultaneous generic hexagon q_j=e_{t+60j}, all memberships locally constant and with its three diameters nonparallel to XY. The generic choices are dense open. Neighboring radii differ by 60°, so each joining chord is transverse to the arcs at its ends. Write L_j for the central labels at q_j, omitting k. Neighboring lists are disjoint by transversality. For each j,
                      
                      |L_j ∪ L_{j+3}| ≤ 3.

Otherwise in the two opposite narrow tangent sectors at X about ±J q_j, all labels of that union are excluded by the through-arcs (strict bracket at two fixed bracketing points). Only the remaining central label could occur since k is absent near X. A punctured segment in each direction together with X then straddles the unit witness Y in that same hue.

Call a pair active at X if it occurs as an exact central pair list on any open part of the rim. The active graph on S has maximum degree two. Every active pair is nonrobust at X by the two-hue ball test; active labels have robust degree at least two by condition 2.

Every such hexagon has a k-slot. Otherwise each list has size ≥2 against X. Each opposite pair therefore has a central color in common. Choose one such color on each of the three opposite pairs; the three choices are distinct, since neighboring lists are disjoint. Each slot is barred from the other two common colors of the chosen three. Thus it needs at least one of the remaining two central colors; they must alternate single choices. The six active pairs form a K_{3,2}, impossible by the degree bound.

## 2. When exactly one slot has k

Number that slot 0. Choose A common to 1,4 and B common to 2,5, and let d,e,f be the remaining central colors. Slot 3 avoids A,B; if it used all d,e,f then slot 2 would have only B. Thus write L₃=ef. Slots 2,4 are forced to be Bd,Ad respectively. By the opposite union bound 1 and 5 use just one of e,f besides A and B respectively. These choices are different: the same choice already belongs to the active pair ef and would have active degree three. Choose names so the five exact central pairs are
                      
                   1:Ae,  2:Bd,  3:ef,  4:Ad,  5:Bf.

Only d might occur in addition to k in slot 0. The robust graph at X is exactly the complementary five-cycle with order f,A,B,e,d: each vertex needs two robust neighbors. All subsequent directions are measured from q₀.

At 150 and 330 (perpendicular to slots 1,4), only B,f are possible. Their edge is nonrobust, hence absent in a neighborhood. By local robust connectedness each open sector is pure, and the choices differ by the Y witness. Similarly the sectors at 210,30 are opposite pure A,e. Choose the orientation lift of the argument as follows: if necessary add 180 to **all directions of sectors at X**, leaving the slot bearings fixed; all component projection comparisons between two labels are invariant under this common reversal. In these direction coordinates we may assume B:150 and f:330.

For any active pair ij and its interior radius u, no limiting secant of either whole support at X can be perpendicular to u (strict bracket against the arc). If a true component of i through X has a limiting secant v, all limiting secants of F_j there have strict sign opposite v on u. Indeed the i component confines F_i locally at u to the closed radial side determined by v. The other half-collar must therefore be genuine j. Approximating X by genuine j-points z, the points u+z cannot be in that collar; this gives the weak inequality and tangency is excluded as above. With both true components, all full signs are thus opposite.

At slot 3 the f ray 330 has negative projection, so e has positive, requiring e:210 and A:30. The active edges now bound the full limiting directions as follows (all statements about cones are circular, in the common lift):
                       
             A:(−30,150),    B:(30,210),
             e:(150,270),    f:(270,390),    d:(210,330).

For d use the true B and A rays at slots 2 and 4; the signs of d there are respectively negative and positive. For A and B their other active pair already supplies the indicated interval. The bounds are open and exclude their endpoints since these are interior arc tests. In particular only d occurs near the direction 270, so d also has a true ray. Such assertions about sectors use compactness of limiting directions: when all but one label are excluded at a bearing, the same holds in a sufficiently short open angular sector about it, with the vertex removed. Thus d is absent from slot 0 by tangency, which makes slot 0 exact k.

## 3. All five robust edges are true

The directions
                   
                    330, 30, 150, 210, 270

have genuine punctured sectors in f,A,B,e,d respectively. On each intervening closed angular sector only the two endpoint hues are possible sufficiently near X, by the strict cone bounds. Crossing annular sectors and letting their inner radii decrease gives true contacts through X. Choose a limiting secant of each. Their bearings are strictly in the intervals
                   
            fA:(330,390),  AB:(30,150),  Be:(150,210),
            ed:(210,270),  df:(270,330).

Also no punctured point sufficiently near X has two nonconsecutive colors of this cycle: their active radial signs are strictly opposite. Hence lists there have at most two labels.

For any high neighbor W of X, now using condition 1, each component through X of a central hue must have a consistent side relative to Γ_W by nonstraddling. In particular the two chosen contact directions incident to that hue cannot have opposite nonzero projections on W. When the tangent line perpendicular to W divides the ordered contact directions, both tangent directions must therefore occur among those five chosen directions: an open arc between two successive chosen directions has length <180 (its bounding rays share a hue with strict half-circle sign), so containing one tangent in its interior would give opposite endpoint signs. The only possible antipodal pairs are fA with Be, or AB with ed or df. Hence at most two high directions modulo 180 at X.

In fact on each punctured side at X on Γ_W there is a fixed exact pair, by the central-only neighborhood, no central singleton against W, and the two-label bound. Each consists of consecutive labels in the cyclic robust order. They are disjoint: a common hue would have a through-arc at X on Γ_W, incompatible with the nonparallel witnesses of the hue at X. Each such pair is the one at the respective tangential boundary as identified above: the two labels have opposite strict side tests supplied by their respective other incident contacts, so their chosen common continuum through X is confined to Γ_W. Its initial arc must therefore have this pair. This excludes antipodal high neighbors W,−W as well, since a fixed common continuum so pinned would have to lie on two externally tangent circles (the roles are strict away from their separating line, witnessed on the other incident contacts). Consequently the high degree at X is at most two.

## 4. A switch comparison

Here and in the later parts a k-switch on a row means that generic k-slots and generic nonsender slots (those without k) approach the same position w on the unit circle of its center. Its list is exactly k plus a central pair P: k occurs by closedness, the other slots require at least two central hues against the center, and a mixed high point is forbidden by condition 1. In particular close nonsending slots have exactly P, so P is active at the center and robust at w.

Two such switch sites w,w′ at distance one have disjoint central pairs when the joining line is transverse to both rim circles. Suppose instead that they share a central hue a. We can order the two sites so either ak is not robust at w or it is robust at w′. On Γ_{w′} near w, the third label at w is then compulsory: k,a alone could not be a singleton against w′, and as an exact pair they would contradict local absence of the robust edge in the first case (use robust connectedness) or the common-continuum ball test in the second. Thus the remaining central hue would have a through-arc at w transverse to the unit witness at its own row center. This proves the comparison.
