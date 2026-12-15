# 6. A singleton exterior graph: projected traces

Part of [Full-six edges](full-six-edges.md). Suppose E_X={de}, with f the remaining exterior. There is no condition yet on the nonempty exterior graph of the full neighbor Y. Use [Part 5](full-six-edges-5-gates.md) for shoulders and gates.

## 1. The missing exterior cannot form an exact mixed pair toward Y

Suppose X₀ uses i f cofinally for a core i. Then i f is active at X. At such a chart A=C=i and X₂,X₄ can only be de or i f: each touches one of those two primaries and is opposite the other, so a triple with core i is impossible by the opposite-union bound.

They cannot both be de. Otherwise both axes through X₂,X₄ leave just i,f in their tangent sectors. The sectors are pure, in different hues on opposite rays. Thus i has true rays at one of 30+t,210+t and at one of 330+t,150+t. Projection on Y requires both rays to point east or both west. But for t>0 the east-facing rays have opposite strict signs toward V, and for t<0 toward U. The same applies to their negatives.

Continue throughout the largest adjacent open interval where X₀ carries i and f. On this entire interval the same adjacent primary equalities and choice dichotomy hold, and a selected other i f slot stays i f. A change to de would make that point high, impossible with an adjacent fixed primary: any such full incidence requires all three pair choices cofinally at the primary. At an endpoint close to zero where X₀ ceases carrying i,f the new choice makes X₀ full. Indeed a different mixed core is impossible at a low change by the shared-two comparison; pure de is disjoint, and a mixed list with i but not f must be i de by the uniqueness of the active partner. Such an endpoint exists since all three primary choices are cofinal at zero.

At this endpoint both adjacent primary slots have all three T pairs cofinally, so the other i f slot also has cofinal choices dropping i. By the same argument it too is full. This contradicts the simultaneous i arms on the old interval (Part 4 §2). This proof did not use low hypotheses on the shoulders.

## 2. Two traces when the low shoulders have different compulsory letters

Let R=X₄(0)=−U and Z=X₂(0)=−V both be low, with cores a,c and different compulsory letters e,d respectively. Thus a≠c; let k be the remaining core.

Take y∈F_f near Y with |y−X|≠1, initially genuine. Consider the short joining arc of Γ_y between its intersections near X with Γ_U and Γ_R. It lies in one of two arbitrarily narrow sectors about ±JU, not containing X, when y is sufficiently close to Y. Indeed the two intersections are smooth functions of y. In smooth coordinates about X for y, using angle and signed excess |y−X|−1, the two intersections equal X all along the zero-excess axis. Their excess derivatives at Y agree and are nonzero by the tangency of Γ_U,Γ_R and transversality to Γ_Y. Thus both displacements are comparable to that excess and their difference is little-oh of it. The short joining arc inherits the same directional estimate. It consequently misses e by the through e arc at R on Γ_X and misses f by genuineness of y.

Only T,d are possible on this short arc. Among them c is isolated in the robust graph throughout a neighborhood of X since the T clique and cd are active at X. Thus c is absent along the arc: at the Γ_U end d is compulsory by complementary coverage and excludes c by robust connectedness; the closed groups cannot mix. At the Γ_R end the robust triple a d e requires a member of (T∖a)∪{f}. This forces k. Similarly near ±JV, the Γ_V end needs e and the Γ_Z end needs k. These projection requirements extend by approximation to every y∈F_f sufficiently near Y off Γ_X.

Every common f k continuum near Y lies in Γ_X. Indeed for such a continuum off Γ_X both projections to Γ_R,Γ_Z must be constant: a nonconstant image contains a relative open k arc, with an interior point unit from its k preimage by a transverse chord. The two constants are distinct since the circles intersect only at X near X, giving a contradiction. Use boundary bumping if needed. In particular, with no f arc on Γ_X near Y, f k is nonrobust at Y.

Under that same no-f-arc condition, e f is nonrobust at Y too. The projections of F_f near Y off Γ_X onto Γ_V carry e. The same holds for Γ_{V′} with V′≠V sufficiently close on Γ_X carrying all T: use the same d tangent gap and local exterior coverage as in Part 5 §4. The two projections again prove the assertion.

Here is the angular information in §2. Take genuine f-points y tending to Y on a fixed side of Γ_X, possible along a subsequence. The near-X projections on Γ_V and Γ_R have forms

                  V+e_{120+t},         −U+e_{60+s}

with t,s of the same sign, opposite that of |y−X|−1, by the equal negative horizontal derivatives. At Γ_V the compulsory e excludes e in X₂(t) by the transverse translate, forcing c d there and A=B=c. At Γ_R the compulsory k excludes k in X₁(s), so A=k. Projections range over intervals when y varies in an open genuine ball, hence we may use generic parameters. Thus A varies on one side with A=B=c cofinally there. Likewise the Γ_U and Γ_Z projections have the opposite parameter sign and give C=D=a and C=k cofinally on that side.

Consequently X₂ has exact c d and X₄ exact a e cofinally **on both sides**: on the side where A varies, X₄ cannot have de throughout by the gate law; where C varies use X₂ likewise.

## 3. A singleton source with two or three full arms

Now assume two or more of the three even positions at zero are full. All odd slots at zero have T by Part 4. At small generic t the even positions are pure de or use one core. If two are mixed they have the same core i, all odd omissions are i and both mixed lists are exact pairs, by the opposite bound. The preceding §1 applies at each full even position.

A mixed choice missing e at any even position must have i d active at X, where i is its core. At a low shoulder this is clear. At a high position the only additional possibility by §1 is i df. If i d were not active, that triple could only change at a high point: there is no exact pair in the triple available for the change. Its neighboring omissions are i and its opposite omission is not i by the opposite bound. Both other gates are therefore pure de. Continue the triple up to a change within the small angular neighborhood, which exists by cofinal primary variability. At that high end the two neighboring primaries have whole T, and the two remaining de gates contradict the double-gate rule of Part 5 §1. Interchange d,e for the analogous conclusion.

## 4. No through letter at a full arm

In the setting of §3, neither d nor e can pass through Y on Γ_X. We prove this in a slightly more general form for a nearby phase where just Y is full: retain the three odd T locations, the mixed-choice rule of §3 on a small neighborhood, and some transverse full witness of X in addition to Y. The other full witnesses from §3 need not move with the phase. The two other even positions are each either full or low shoulders, with their corresponding menus. Use coordinates with the current XY horizontal.

Suppose e passes through. Then Y has no transverse e witness, so E_Y={df} by nonemptiness. Both Y shoulders are low, since they too cannot carry e. At X on Γ_Y, neither d nor f passes through since X has a transverse full witness. Generic choices there avoid e, and the two omissions require exact mixed pairs with d and f. Their cores must be the two distinct Y shoulder cores by the same-row lock of Part 5 §3; those shoulder partners are d and f respectively. Call the d core j and call the third core k.

Apply §2 with the roles exchanged, the singleton Y having exterior pair df and missing e. There is no e arc on Γ_Y near X. Thus e k and e f are nonrobust at X. Also e has an active core partner at X: d must be omitted near Y on Γ_X by the transverse df witness at Y, so use §3. With de active, the robust degree of e at X now requires both Y shoulder cores as robust neighbors. Thus its only possible active core partner at X is k.

Reflect so the d shoulder is Y₁. On Γ_V near Y the d tangent gap and complementary coverage require e or f. For genuine e points near X the intersections there require f, hence f occurs on intervals arbitrarily near Y. At a generic parameter on such an interval, V+e_{60+t} near Y excludes f at Y₁(t) by the transverse translate, forcing Y₁=j d and A=B=j. The point V+e_{120+t} near X on Γ_V cannot have f by the transverse chord to that f arc. It therefore needs d or e; consequently X₂(t) must omit d or e by the transverse translate. Its core is j by the shared primary omission. But j e is not active at X, and j d is robust at X by the exact mixed occurrences on the returning Γ_Y. This contradicts the mixed-choice rule.

## 5. Exactly two high arms are impossible

Normalize the two full positions as Y=e₀,Z=e₁₂₀ and the low one R=X₄(0) as a d e, with compulsory e. Use E for the omission at X₃, besides A,C at X₁,X₅. By §4 a choice missing e is cofinal at Y, say with core i. The low position X₄ is excluded from that choice, i d is active and i≠a. We have A=i and at least one of C,E=i at those parameters.

Inside any interval with A=i on the generic set, a subinterval with C=E=a cannot stop in its interior. Indeed X₀ and X₂ are then pure de. At a change both C and E must become full T: either retained value a keeps blocking the opposite mixed gate needed to change the other value. This contradicts Part 5 §1. Thus an entire maximal interval of A=i on which the assumed choice occurs has no C=E=a, and X₄ is pure de throughout. Two interior endpoints with A full T are impossible by the opposite f arms from this single gate. Consequently along a whole punctured side S of zero, A=i and X₄ is pure de. This last interval inference follows by taking the cofinal occurrences on one side: no interval can pass across zero, and among intervals not bounded on both ends in the small working neighborhood at most one per side is possible.

The translated f arm at X from X₄ has horizontal sign S. For genuine f points y arbitrarily near Y the sign of |y−X|−1 is therefore −S. On Γ_y the short arc between the near-X intersections with Γ_U and Γ_{−U} avoids f and e as in §2. The Γ_U end must have d. Thus i is absent throughout the short arc, being isolated by the T clique and i d. But at the other end −U+e_{60+t} we have sign(t)=S. Choose y in its genuine open neighborhood for generic t. X₁(t) has T∖i, excluded by the unit translate, and −U needs a member of (T∖a)∪{f} there. This forces i, a contradiction.

This excludes exactly two high arms.

## 6. A one-high boundary

In the three-full-arm setup consider a neighboring phase s at which just one even position is high. Rotate to that arm. Then the other two positions are low shoulders. An entire one-sided interval with e common to the three even slots cannot meet s, and similarly for d.

Indeed if the compulsory letters of the two shoulders agree, the same-row lock restricts every mixed choice at the full arm to one of their cores. By the mixed-choice rule it must include that common letter, so that letter passes through, impossible by §4. If the letters differ, §2 gives both exact mixed gates on both sides, barring such an interval.