# A full center with no high neighbor: the three-row fan

Working mathematical manuscript. Hand proof. Not peer reviewed.

## 1. Scope and preliminary rules

Use the dense-open model, robust graph G and active graph E of [active-pair deletion](active-pair-deletion.md). In particular supports Fᵢ are closures of disjoint open distance-one-avoiding hues with dense union, S is the supported list, and an active edge requires a nonempty open arc of **exact** pair lists. Robustness requires common nondegenerate continua arbitrarily nearby, not necessarily through the center. A true ray of a label at a center is a limiting unit secant of a nontrivial connected subset of its closed support containing that center.

Let C have all six labels, with every point on its unit circle having at most three. Assume every active endpoint at C has robust degree at least two and the two-sector rule of [active-pair deletion, §1](active-pair-deletion.md) holds there. We prove that after relabeling by 0 through 5 the active graph cannot have precisely the edges

                    03,04,05,12,13,15,23,24.                 (1)

These are the edges of mask 1916 in lexicographic low-bit-first order. We do not assume anything about more distant high sites. The proof does not use a finite angular test or a classification of complementary triples.

Suppose (1) holds. Put C=0 geometrically. Use the elementary comparisons in [active-pair deletion, §2](active-pair-deletion.md): singletons are genuine after taking interiors of closures; a genuine point cannot face its own closed hue at unit distance; distances from a closed point to a connected subset of the same hue cannot strictly straddle one; a through-arc bars a transverse unit witness. Robust graphs are connected and the robust edge loci are closed. A ball on a unit circle allowing only the labels of a robust edge at the center is impossible. Consequently G at C is contained in

                         01,02,14,25,34,35,45.

The degree assumption forces all except possibly 45. Nearby robust graphs use only these edges.

Each rim list contains an active edge: exact pairs persist by absence of singletons, and a triple without an active edge would persist by closedness and then be constant around the rim, contrary to transversality. At two positions 60° apart the lists cannot share two labels. In fact at an exact pair even one common label is impossible by transversality. For a rim triple x, its circle is covered by the three complementary hues: if a point w of that circle had its whole list in S(x), then it could not be a singleton. Take any robust edge at w. On the circle of w near x the third member of S(x) would be compulsory, since a singleton in the edge is impossible and an edge-only list gives a forbidden two-label ball. This through-arc is impossible against C except at the two collinear w, and complementary coverage there follows by closure. Thus if two rim triples at 60° shared two labels the same transverse contradiction applies, using coverage from one to force the remaining label at the other (or none would be available).

Generic angles below are taken in the dense open set where lists at all six 60° translates are locally constant, avoiding the finitely many specified endpoints when appropriate. Consecutive positions have disjoint lists then.

## 2. Winding forces three short fans

Every active edge contains a row label from 012. On a generic uniform grid of 6N points choose at each site any active edge in its list and then any row label of this edge. This gives a word of residues modulo three. On the integer index line lift it to integers bⱼ with successive increments −1,0,1, extending periodically up to a total increment 3w. The differences D(j)=b(j+N)−b(j) (offset N, i.e. 60°) never vanish modulo three. They change by at most two per step. To cross a multiple of three the two slots would have to exchange the same two labels in one grid step. For all sufficiently large N this is impossible uniformly: a contrary sequence would have a limit pair of positions at 60° sharing two labels.

Hence all Dⱼ lie in one chamber {3L+1,3L+2}. Summing along six successive 60° steps gives w in {6L+2,6L+3,6L+4}. Either extreme would make every Dⱼ equal, with rotation by 60° acting on the word by one fixed cyclic step. But on the actual 12 arc, hit on any sufficiently fine grid, both angular neighbors have to select 0. Thus

                           w ≡ 3 modulo 6.                    (2)

For any one row hue P its full rim trace modulo 180° is not contained in a closed interval of length less than 120°. Here are the details of the spread argument. Call the other two row hues K,M. At any common rim point of K,M its two angular neighbors 60° away both carry P: otherwise one of K,M would be compulsory on a through-arc at that neighbor, since they cannot both occur there, contrary to transversality. If P lay inside [0,α] modulo 180° with α<120°, the common K,M points would thus have to lie in [120°,60°+α] modulo 180° (empty if α<60°), by intersecting the two shifted intervals. These lie in two short antipodal intervals that may be enlarged slightly while remaining disjoint from P. All K↔M transitions on sufficiently fine grids are inside these two enlarged intervals by compactness. Each interval uses only K,M and hence contributes at most one in absolute net crossings. But the total signed crossings of any one oriented edge of the three-cycle equal w, contradicting (2).

Consequently any two true rays of each row hue have angular separation at most 60°. Indeed, use the union of their two witnessing connected subsets through C. Every rim witness of the hue must have weakly same-sign projections on the two rays by nonstraddling. For separation β these witness axes lie modulo 180° in an interval of length 180°−β.

## 3. The cyclic order of the true arms

Use degree angles and radii x(t)=e_{t+90°}; a ray has positive projection on x(t) for angles strictly between t and t+180°. Deleting 12 in G leaves 0 isolated and 345 connected. Deleting 04 leaves 1 isolated; deleting 05 leaves 2 isolated. By the two-sector rule, choose genuine punctured sectors in 0,1,2 respectively about tangent directions T,U,V from exact 12,04,05 arcs. At the tangent T+180° only 345 occur.

At the exact 12 arc giving T, all full limiting directions of 1,2 at C are strictly on opposite sides of the tangent line. Indeed by the projection comparison of [active-pair deletion, §2](active-pair-deletion.md), sufficiently close points of 1 and 2 with equal projection along the activation radius must coincide, and tangent sectors miss both labels. The genuine radial segments of 1 and 2 through U and V project onto opposite half-intervals since they cannot occupy the same projections. These same segments exclude every near point of the opposite label on their own side. Thus after reflection if necessary

                        T−180° < U < T < V < T+180°,

with 2 absent uniformly on the lower closed half-angle from T−180° to T near C, and 1 absent on the upper one.

Between U and T there is a true 10 arm. Indeed cross the closed annular sectors between small radii η and δ using 0 versus the other hues: the two angular sides have opposite groups. The closed two-color rectangle crossing gives a common continuum between radii; the Hausdorff limit as η decreases to zero at fixed δ gives a common arm through C (as in [the contact tools](equal-four-1-contacts.md)). Every common point away from C must carry 1 by robust connectedness and the absence of 2. Between T and V the analogous crossing gives 02. Between T−180° and U cross the groups 01 versus 345: the only possible robust bridge in this half-angle is 14. Similarly between V and T+180° one gets 25.

Thus choose true common limiting rays with unwrapped angles

               r₀ (14) < U < r₁ (10) < T < r₂ (02) < V < r₃ (25).

The strict inequalities follow from the open sectors. Each consecutive r-difference a,b,c respectively is at most 60° by §2. For a and c their unwrapped lengths are already below 180°. For b the two rays of 0 are individually within 60° of T since on opposite sides within 180°, so their unwrapped separation is at most 120° before applying §2 to the pair.

## 4. Available selections including triple arcs

Rotate so r₀=0. Thus r₃=a+b+c≤180°. For generic t modulo 180° one can select an active edge from the following table in the actual list at x(t), and independently at the other lift. We do **not** assert that every edge present in a triple has to obey the table.

                    I₁=(0,a)          03,04,23,24
                    I₀=(a,a+b)        12,15,24,13,23
                    I₂=(a+b,r₃)       03,05,13,15
                    I₃=(r₃,180°)      03,13,23

Row labels 1,0,2 respectively are absent in I₁,I₀,I₂ by true straddling between their two rays. Also a list cannot consist entirely of labels having true rays with the same strict projection sign. For positive sign, each such arm gives a fixed point strictly inside the unit disk about the rim site, whereas C is strictly outside the unit disk about any nearby outward displacement of the site. Thus all those labels are excluded at that displacement by nonstraddling, which is impossible by closedness. For negative sign reverse inside and outside.

In I₁, among labels 0,2,5 the true rays r₁,r₂,r₃ have the same sign. Hence besides a row 0 or 2 there must be 3 or 4, proving the first row of the table. Similarly I₂ forbids confinement to 0,1,4. In I₃ every label except 3 has a true ray of the same strict sign. The I₀ row is immediate from (1) and absence of 0. This proves the selection assertion even on whole triple intervals. Since both lifts of I₃ carry 3, its length d is at most 60° by transversality. Thus a,b,c,d≤60° sum to 180°, with a,b,c positive and d possibly zero.

## 5. The fourth interval is forced to row zero

Write angles numerically in degrees. On either lift of I₃ let the current angle be t (r₃<t<180 modulo 180), and inspect its two neighbors t+60 and t−60. Their reduced angles are t−120 and t−60 respectively. Neither can select 3 since t carries 3. The former neighbor lies in I₁ or I₀, the latter in I₀ or I₂, since a+b≥60 and a≤60. These two axes cannot both be in I₀. On the first axis, whenever it is in I₀, the other axis is in I₂, and an adjacent slot on that other axis has 5 (it is adjacent to the opposite I₃ lift); this bars 15 on the first. Likewise 24 is barred on the second when that one is in I₀. Hence the selections at the two neighbors belong respectively to

                          {04,24,12},    {05,15,12}.          (3)

For clarity the six slots in cyclic order start with t, then the first neighbor, then the antipode of the second, then the antipode of t, then the antipode of the first, then the second. Thus the same argument works for each lift.

The status “selected row 0” is constant throughout each open lift of I₃. Indeed a meeting between 03 and 23 choices would require the first neighbor to have 2 where 03 was selected and 0 where 23 was selected, by (3) and disjointness. This gives two limiting positions 60° apart sharing 02. A meeting between 03 and 13 is similarly impossible using the second neighbor and 01. This applies to any common limit of choices, so follows by density and connectedness without assuming any regularity of switches.

Suppose a lift has nonzero row. Compare generic choices just before and after its upper endpoint t=180, passing to constant subsequences. Each slot must retain at least one label between its two selected pairs, since the limiting list has size at most three. Before the endpoint the current pair is 13 or 23; after it is from I₁. The first neighbor before has 04 or 24, since 12 would intersect the current pair. After the endpoint this neighbor lies in I₀ or I₂ since a≤60. Every continuing choice there must have 2: in I₀ this follows from retaining a label from 04 or 24 by the table. In I₂ one would have a+b=60, hence a<60, so just before the endpoint this neighbor was in I₀ and had 24; nothing in I₂ can retain either of those labels, already impossible. Hence after the endpoint the current pair must be 03: it cannot carry 2, and 04 is disjoint from its old pair. If the old pair was 23 this gives a forbidden 02 exchange with the first neighbor (previously 04). If it was 13 then the second neighbor previously had 05 by (3); after the endpoint that neighbor lies in I₂ or I₃ since a+b≤120, and to retain a label from 05 while missing 03 it must carry 1. This gives a forbidden 01 exchange. In every case a contradiction, including a=60 or a+b=120. Thus both lifts of I₃ use row zero whenever this interval is nonempty.

## 6. Winding contradiction

Take the fine grids of §2 with these selections. Throughout I₀ only row 1 or 2 is used. On each lift of I₀ and the one step entering and leaving it, the net 1→2 crossings have absolute value at most one: they are in a single consecutive word over 1,2, possibly flanked by zeros. Outside these two blocks no 1↔2 transition can occur, since I₁ lacks 1, I₂ lacks 2 and I₃ uses only 0.

The sole possible exception to this last statement is d=0, forcing a=b=c=60, at the direct boundary from I₂ to I₁. Any 1→2 transition crossing it on arbitrarily fine grids would limit to the change 13→23, the only such pair choices sharing a label. The neighbor 60° ahead goes from I₁ to I₀, hence must change from 04 or 24 to 15 by disjointness from 13 and then 23. This is impossible since the two choices would be disjoint. The reverse transition is impossible by the missing rows. Thus for sufficiently fine grids the signed total has magnitude at most two even here.

This contradicts (2), proving the claimed exclusion. No high-edge existence or ordinary-coloring conclusion is asserted by this local argument.