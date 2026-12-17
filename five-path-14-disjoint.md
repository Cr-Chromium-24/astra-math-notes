# Disjoint primary lists: a frame for two spanning paths

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Setting

Use the [joint witnessed-triple sample](witnessed-triple-preparation.md) with [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) terminality, and a component of the unit graph of high sites with no four–five edge. In the [primary setting](neither-five-1-primaries.md), let YX be an edge of different five-lists with neither private passage and **disjoint low primary lists**. Use degrees, writing

               Y=0:abcdh,  X=e₀:abcdk,  U=e₆₀:kab,  V=e₃₀₀:hcd.

Assume both sites have spanning active paths. These include the possibility of five-cycles. The primary table gives active ab,hc,hd at Y and cd,ka,kb at X. A spanning path with the active degree bound two adds at least one and at most two links between the components of each of these three-edge graphs. In particular a,b,h at Y and d,c,k at X are nonmiddle in a suitable spanning path there.

Use [Part 1](five-path-1-projection.md) and [Part 2](five-path-2-triples.md) at both centers. Nonmiddle labels have genuine sectors. All the shortest closed arcs of full directions have length less than 180°, with strictly opposite projection signs for active partners toward each interior activating radius. Nearby punctured lists are independent in the active path, and generic nonsenders on either rim are exact active pairs. Use simultaneous generic offsets t with

                uⱼ=e_(60j+t),     yⱼ=S(Y+uⱼ),    xⱼ=S(X+uⱼ),

as in [Part 9](five-path-9-opposite.md): when a slot sends, it carries k at Y or h at X; allow extras unless ruled out. Besides the disjointness of adjacent slots and corresponding translates along a unit edge, U+uⱼ and V+uⱼ have to carry letters in hcd and kab respectively, avoiding the two slots in their column, by [complementary coverage](equal-four-1-contacts.md). We adapt the [cyclic moving-column frame](matched-five-11-D-frame.md), without assuming any selection hypothesis about other edges.

## 2. Two orientations

On Γ_V near Y, at least one of a,b is required, and both together are impossible off Y by the punctured-list rule. Thus the two arms at Y carry a and b separately, since neither can go through against X. Name the true a direction 30° and b direction 210°. On Γ_U near X likewise name the d direction 210° and c direction 30°. The exchange of the centers by half-turn about their midpoint swaps a,d and b,c and h,k, preserving the normalization and t and shifting indices by three.

At Y the full a,b directions have weakly positive and negative projections respectively toward U by the cofinal ab activations there and those true directions. At X their full directions toward Y have the same respective weak signs by the radial comparison. Similarly at X the d,c directions have weakly positive and negative projections respectively toward V and at Y the corresponding horizontal signs toward X. Thus

                       x₂(+) = ka,     x₂(−) = kb,
                       y₅(+) = hd,     y₅(−) = hc

on sufficiently small generic offsets. Indeed near U the positive side on Γ_X goes inside the disk of Y, excluding b, and the negative side excludes a. Every singleton would fail against X. Exchange for V.

At Y the h directions have one strict sign toward V: use its genuine sector, the interior sign on hc or hd, then the limit and nontangency by h passage at V on Γ_Y. Denote the sign by −r, so c,d both have weak sign r there. At X write −s for the corresponding k sign toward U; thus a,b both have weak sign s. The signs r,s are exchanged by the half-turn. Then

                       y₁(s) sends,     y₁(−s)=ab,
                       x₄(r) sends,     x₄(−r)=cd.

Indeed on the side −s at U, k is barred by its restriction from X. On side s at least one of a,b is barred: one is nonmiddle at X and supplies a strict true sign s by its sector. A nonsender would require both. This argument needs no claim of attachment for the other letter.

## 3. The direction bounds

For use at Y rename the letters by this table:

                r      P    Q    C    E
                +      a    b    c    d
                −      b    a    d    c.

Multiply directions at Y by r when giving their angles in the next displays. For example the normalized P direction 30° means the physical direction r e₃₀. The full direction arcs satisfy

                  I_P ⊆ [330°,510°],    I_Q ⊆ [150°,330°],
                  I_C ⊆ [210°,270°],    I_E ⊆ [270°,390°],
                  I_h ⊂ (30°,210°).

For P,Q use only the signs toward U. For C,E use the horizontal restrictions from X and the sign toward V. For h use its strict sign. In particular **we have not used full horizontal signs at Y for P,Q**, or true horizontal signs there for C,E.

Since P,C have disjoint arcs they cannot be robust. The [robust pentagon theorem](five-cut-hamiltonian.md) applies to Y and X. At Y the active graph lies in a pentagon containing PQ,Ch,Eh; its other two edges pair P,Q bijectively with C,E. The complementary robust pentagon cannot contain PC. Thus the possible extra activations are PC and QE, that is ac and bd, with at least one active. At X the possible extra activations are again ac and bd, by exchange.

In particular for small offsets near zero

              x₃(r) = CE or QE,     x₃(−r) sends,
              y₀(s) = ab or ac if s positive,
              y₀(s) = ab or bd if s negative,     y₀(−s) sends.

Indeed x₃(r) cannot send next to x₄(r); its limiting direction at Y is normalized 270°, excluding P, and k is absent near Y. On the other side C,E,Q are excluded in direction 90°. Exchange for y₀. We do **not** require x₃(r) or y₀(s) constant here. Consequently at Y we have the following true directions, including the compulsory E,h arms:

                       P:30°,   Q:210°,   E:270°,   h:90°.

Also 270° belongs to I_C since CE is robust and I_C,I_E can meet only there.

## 4. The neighboring slots

Both L=e₁₂₀ and N=X+U lack k since k passes at U on Γ_X. For s positive, the arm approaching U from below on Γ_L or Γ_N, of outgoing tangent 270° at U, is strictly inside the disks of both Y and X. Thus it misses b,k by the true signs at Y and X respectively. Its singleton a shows a absent at both centers L,N. For s negative use the upper arm of tangent 90° exterior to both disks, missing a,k and forcing b. Thus L,N are low by the no-four–five condition.

On both sides y₂ is an exact pair hq with q in c,d. Indeed at sign −s the ab slot y₁ excludes a,b; at sign s only one of a,b is even possible by the L omissions, and its occurrence with the other at x₂ beside k would leave nothing of kab on the translate V+u₂. Thus use the active list in §3.

The pair hq is fixed across both sides. Otherwise L is a robust triple hcd by [the two-cofinal-pair comparison, §1](equal-five-edges-1-rules.md), with h central there in the comparison at Y. As in [the single-private argument, §2](matched-five-3-single.md), L and U would have another pole B₀=L+U retaining at least two of kab by [the pole comparison, §2](equal-four-1-contacts.md). If only two, arbitrarily near B₀ there would have to be centers of circles carrying compact nondegenerate pieces of that common pair approaching U on the fixed arcs in §2. Indeed project along unit circles to the short arc of Γ_L covered by just those two labels at the pole; a strict intermediate projection position on such a piece would see both supports straddling. The projection is constant and the piece determines X or Y, neither B₀. Thus all kab would occur at B₀. But the ka and kb arms at U on Γ_X are strictly exterior to the disk of B₀ off U, since B₀,X are antipodal about U. All k,a,b near B₀ must then be exterior to or on Γ_U by nonstraddling. This contradicts kab coverage on Γ_L crossing Γ_U there.

So h and q pass through L on Γ_Y. The exchanged conclusion holds on x₅. These are assertions about whole arms of supports; we do not require exact lists at nongeneric offsets along them.

## 5. Two true contacts

At Y fix normalized true common directions

                 PE:330°+A,       Qh:150°+B,
                 0°≤A≤60°,        0°≤B<60°.

Here are the crossing details. For PE the 270° direction of E and the 390° direction of P in §3 bracket the possible meetings. Use a closed sector between slightly below 330° and the P arm at 390°, allowing just P,E. This is possible if Q does not reach 330°: h does not reach 390° by strictness and C ends by 270°. If Q reaches 330°, P starts strictly later since PQ is active; take the initial ray just above 330° where only E remains. In both cases the initial ray has E, and the terminal P arm is an actual circular arm; the sector can have that curved bounding side. For Qh use a starting ray of sole h near 150° and a terminal Q ray near 210°. More explicitly, if P reaches 150° then Q starts strictly later and we start in that gap above 150°; otherwise start just below 150°. As terminal side take a ray just below 210°, above the last h direction and above 150°, where only Q remains by coverage. Thus no exclusion of a limiting direction of C at 210° is needed.

Use [binary crossing, §1](equal-four-1-contacts.md) between the indicated arms in closed annular sectors, taking the inner radius down to zero at a fixed small outer radius. This gives common continua through Y, and their limiting directions are in the intervals claimed. Compulsory memberships on the bounding sides suffice. The same construction at X in exchanged coordinates gives A′,B′.

## 6. An unavailable switch

For 0<t<60° neither of R=Y±e_t can be a robust triple kab. Otherwise use the partners R,V with pole V+R. At this pole h is absent by the h passage at V on Γ_Y and transversality. Thus the pole retains precisely c,d from V and Γ_R has a local cover in c,d there. Applying the fixed-pair projection of §4 to compact pieces of the actual cd arc approaching V on Γ_X would give X=V+R, impossible. In particular no change of sender status at a low R can use ab: use [the low-switch proof, first paragraph of §3](equal-five-edges-1-rules.md), also given in [the switch clarification](matched-five-7a-switch.md). Exchange for X.