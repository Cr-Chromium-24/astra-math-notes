# 4. A common triple and the exterior graphs

Part of [Full-six edges](full-six-edges.md). From now on [Parts 2–3](full-six-edges-2-overlap.md) give the same core triple T at U and V on the edge X=0, Y=e₀. Call the other three labels the exteriors, usually d,e,f. Let E_X,E_Y be the parts of H_X,H_Y induced by the exteriors, with T understood relative to this edge. These graphs will only be compared where T stays the same. In particular high arms on the same rim spaced by 120° have the same core triple because they share a primary.

## 1. Local slots

Each core belongs to at most one active cross pair (core with exterior), since the T clique is active. No exact exterior triple arc is possible on either rim: its unit translate by the vector from that center to U would, at a generic interior point, exclude every exterior label on Γ_U, contrary to complementary coverage.

At generic small t, each of X₁,X₅,Y₂,Y₄ has a list of at least two in T. We call these the primary slots and write A,C,B,D respectively for their missing core. When all T occurs take the omission to be an extra symbol distinct from all labels. The other slots

                     X₀, X₂, X₄;     Y₃, Y₁, Y₅

each have at most one core and at least one exterior. A pure exterior choice is an active pair. A mixed choice has one core and one or two exteriors. A core i in such a slot forces two primary omissions to equal i, by neighboring and column disjointness:

                 X₀ : A=C=i             Y₃ : B=D=i
              X₂,Y₁ : A=B=i          X₄,Y₅ : C=D=i.

In each column j the lists at Xⱼ,Yⱼ use at most two exteriors together. Indeed U+e_{t+60j} lies on Γ_U, hence requires an exterior and is barred from the other two lists by transverse chords. We will use both this bound and the opposite-union bound in Part 1.

The off-axis positions X₂(0),X₄(0),Y₁(0),Y₅(0) will be called shoulders. If one of the X shoulders is high it is full, so X₃(0) carries T by equality of the two primary triples of that additional edge. Likewise a high Y shoulder gives Y₀(0) with T.

## 2. A simultaneous-arm obstruction and nonemptiness

Here is a repeated observation. Suppose two neighboring even positions on the X rim (120° apart) are full at some phase, rotated to zero, say Y=e₀ and Z=e₁₂₀. Their shared primary U=e₆₀ carries T. They cannot both carry a given i∈T along a common one-sided interval on Γ_X. Otherwise the two arcs near U
                  
                        Y+e_{120+t},     Z+e_t

carry T∖i on this same side. Indeed they need two labels against their full centers; the first cannot carry i by the transverse unit chord to e_{120+t} and the second likewise by the chord to e_t. But these arcs go to strictly opposite sides of Γ_X by their tangents at U. With their common endpoint they would straddle the full witness X in either of the two remaining hues.

Suppose E_X is empty. Then all of X₀,X₂,X₄ are mixed with the same core i at each generic phase, since they share primary restrictions and no pure choice is possible. Thus A=B=C=D=i and the code i takes all three values cofinally. At an interior endpoint of a constant-code interval with another code cofinal all three even positions are full. Indeed each has two core labels and an exterior, and if low would share two with a neighboring whole-T position. Such ends exist arbitrarily near zero by the three cofinal codes. But the common one-sided i there contradicts the preceding observation. Thus both E_X and E_Y are nonempty.

## 3. Two-trace shear

Suppose there are full Y_s=e_s≠Y arbitrarily close to Y on Γ_X with E_{Y_s}⊆E_X. Their common primary triples stay T by closedness and the exact three-label result. Suppose also E_Y⊆E_X. This is impossible. Indeed every generic slot on Γ_Y approaching X is mixed, so all three codes cofinal at Y₂ also occur there.

On Γ_Y write p(t)=Y−e_t for its central approach to X. Its single core label j(t) forces Y+e_{120+t} and Y+e_{240+t} to carry T∖j(t). The analogous rule holds with Y_s in place of Y, giving some code j_s(u) at Y_s−e_u. The essential choice sets for these rules are uniform on a fixed small interval about zero: near U,V only T is possible, so the centerward slot contains at most one core and its only alternative would be an exterior pair or exterior triple. An exterior triple interval is forbidden as before by the robust primary. An exterior pair active at Y_s would be in E_X and hence is impossible throughout a fixed neighborhood of X, where its robust edge remains absent.

Intersect Γ_{p(t)} with Γ_{Y_s} near U,V respectively, writing the two intersections as

                Y_s+e_{120+P_s(t)},   Y_s+e_{240+Q_s(t)}.

These are smooth local maps, P₀=Q₀=id, by the transverse intersections at s=0. At generic positions the two resulting j_s codes must agree with j(t), by transversality at p(t) (the joining chord forms 60 degrees with the direction toward Y at s=0). Differentiating the squared distance equations at s=0 gives

    ∂_sP_s(t)|₀=sin(60+t)/sin60,     ∂_sQ_s(t)|₀=sin(60−t)/sin60 .

Hence G_s=Q_s⁻¹∘P_s has derivative in s at zero given by their difference, nonzero except at t=0 on the small interval. The maps are local diffeomorphisms in t, and on the simultaneous dense-open comparison the two applications give j(G_s(t))=j(t). This preserves the relative closures of the three generic code sets by approximation.

Take a compact interval in one punctured side containing two different open code intervals strictly inside it; this exists since all three codes occur cofinally. Along the nonzero full parameters s→0 the comparison maps tend uniformly to the identity with displacement of one strict sign on that interval. Fix a parameter with step size less than either interval length. The absolute step has a positive minimum on the compact interval. Iterating in the indicated direction from one open code interval into the other contradicts preservation of its relative closure.

In particular the two exterior graphs cannot both be complete. If so, near Y any approach on Γ_X is mixed, all three codes occur cofinally, and every change in the mixed core makes a full point by Part 1 §3 applied with an adjacent primary. Thus there are distinct full Y_s tending to Y, contradicting the shear. More generally the same argument rules out equal graphs whenever persistence or other restrictions guarantee E_{Y_s}⊆E_X.

## 4. A path cannot face a complete exterior graph

Assume E_X={de,ef}, E_Y={de,df,ef}. The approach X₀ has only exact mixed pairs (all exterior pairs are active at the target) and all three core codes occur cofinally. Hence each core has an active cross partner at X. As in §3 take full Y_s→Y where E_{Y_s} is still complete.

We use this finiteness principle repeatedly. For a fixed label and a fixed tangent orientation at X there are at most two nearby full parameters s admitting a one-sided arm in that label at X along Γ_{Y_s}. Indeed three in order in a short interval would give opposite strict projections of the first and last arms toward the middle full witness. Thus we can take Y_s with no return arm at X in any label on either side. Moreover no other full neighbor of Y_s on Γ_{Y_s} is sufficiently near X: otherwise §3 with roles exchanged applies since its exterior set is complete.

On one short punctured side of Γ_{Y_s} at X all points are therefore low. The only possible pure pair is df. It must occur cofinally, since otherwise all choices are mixed with fixed core. Two mixed choices with different cores cannot meet at a low point by Part 1 §3 (an adjacent primary would have the whole T there). In that argument a change in a core value always makes the neighboring primary whole by closedness of the two different complementary pairs.

For clarity, make a graph of the finitely many cofinal generic choices on this punctured side, joining two if their closures meet arbitrarily close to X on the side. It is connected: restrict the punctured side to remove noncofinal choices and nonrecurring adjacencies, then use connectedness of the interval covered by these relative closures. At a meeting the union has at most three labels. Every mixed group of a given core i therefore attaches to df. At an attachment, i d and i f are both robust at X: a triple gives this directly and an intersecting pair gives it by the shift of Part 1 §3, passing to the limit of meeting points. Thus i has to be assigned to e at X. There is room for at most one such core since e has active neighbors d,f.

On that single core i there is at most one exact mixed pair iλ at Y_s. Distinct triples cannot meet, and a triple can meet a pair only if it contains that pair. If there is no exact mixed pair, only i df can attach to df. Otherwise the connected group containing iλ must have λ∈{d,f} (attach directly or through i df); any other isolated triple is i df as well. Thus one of d,f is compulsory on this punctured side. This contradicts the choice of Y_s and proves the claim.