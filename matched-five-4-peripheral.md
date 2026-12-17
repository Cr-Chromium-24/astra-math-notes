# Two cyclic ends: the peripheral-pair table

Working mathematical manuscript. Hand proof; not peer reviewed. Use [the single-private primary](matched-five-3-single.md), with Y=0, X=e₀, S(Y)=abcdh, S(X)=abcdk, S(U)=kab at U=e₆₀. The robust order at X is k,c,b,a,d and a,b have respectively positive and negative roles at Y toward U. As before the s side of y₀ near X is the exact pair P, the other side carries k, and y₂ near L=e₁₂₀ has exact pair Q on the −s generic side. We study the two **peripheral** options P=ad or bc, as opposed to P=ab.

## 1. Horizontal signs

For i in abcd the role toward the opposite endpoint is the same at Y and X. Indeed a positive role at Y confines Fᵢ near X to the closed disk of Y, so the strict comparison at X is positive, and likewise for the negative role. Call this the horizontal sign. Its positive half-circle for directions at Y faces right and at X faces left. We use closed half-circles for the allowed directions, a strict sign for a role.

At X the sign changes along the robust path c,b,a,d exactly at P. Indeed P changes sign by its activation at Y near X. To change sign a robust pair must have its chosen common contact perpendicular to XY. At one of those directions the only possible labels are the two of P, by their actual arc there and the [fan, §1](neither-five-3-contact-fan.md). At the other, k occurs and no common pair from abcd can occur. More explicitly, a limiting direction belongs to at most two of the five direction arcs in the fan.

Thus a,b have the same sign λ. There is just one minority letter, d for P=ad, c for P=bc. At Y this minority has only one robust neighbor among abcd: two would require two different perpendicular chosen contacts incident with it, against the strict gap below 180°. Hence it is robust with h. Since ab and P are active, completing the active five-cycle gives
                   
| P | active cycle at Y | robust cycle at Y |
|---|---|---|
| ad | a b h c d | a c b d h |
| bc | a b c d h | a c h b d |

For instance in the first row d cannot be active with b as well as a, and it is robust with h, so its remaining active neighbor is c. The second row exchanges the roles.

Two useful consequences used below:

* At a generic nonsender at either cyclic center both roles must occur. Two letters of opposite role there cannot be robust neighbors by their chosen common direction; avoid perpendicularity to the finitely many chosen directions. Thus every occurring letter in the nonsender needs an active mate in its list.
* At a high V=e₃₀₀ on the rim of Y, a tangent bearing 30° or 210° at Y not occupied by a chosen contact lies in a gap of a missing letter of V by [the fan, §2](neither-five-3-contact-fan.md). The whole gap lies in that letter's direction arc. In particular a letter passing at L on Γ_Y cannot account for either tangent, whether in a gap or a contact. In fact two fixed bracketing points of the passing arc exclude its limiting directions perpendicular to YL. Both incident chosen rays have the same strict sign toward L and the shorter interval between them also has that sign. We use only this interval between the chosen rays and nontangency, not a sign assumption on every detached direction.

## 2. The pair at L

At Y the common labels with horizontal sign λ have their directions in the corresponding half-circle. Intersect with [330°,510°] modulo 360 for a and [150°,330°] for b, using their roles toward U. In particular:

* for λ positive, all b directions are in [270°,330°], strictly negative toward L;
* for λ negative, all a directions are in [90°,150°], strictly positive toward L.

For P=ad the robust bd contact at Y is at 270°, since b,d differ horizontally and b is negative toward U. For P=bc the robust ac contact is at 90°. These are true common contacts, not just inclusions of the rays in the enclosing arcs. The opposite tangent at Y on Γ_X carries h: a generic point on that side without h would need a common pair by the singleton test, exact by the punctured order bound. Its letters are robust at Y and opposite in horizontal role by activation cofinal at X's radius to Y. The only such pair has just been pinned to the other tangent (neither member can have both antipodal rays). This gives h at bearing 90° in the first row and 270° in the second.

Now Q is active at Y and its two letters compare oppositely to L. The following table records Q, a letter q that passes through L on Γ_Y, and the necessary omission at V if V is high:
                   
| P | λ | Q | q | V high misses |
|---|---|---|---|---|
| ad | + | ch | h | d |
| bc | + | cd | c | h |
| ad | − | cd | d | h |
| bc | − | dh | h | c |

Here are the details. For P=ad only cd,ch are active among cdh. At positive λ both c (via its contact with b) and d (via 270°) compare negatively to L, so Q=ch. At negative λ both c (via its contact with a) and h (via 90°) compare positively, so Q=cd. For P=bc the options are cd,dh. At positive λ both d (via b) and h (via 270°) are negative, so Q=cd. At negative λ both d (via a) and c (via 90°) are positive, so Q=dh.

The claimed q passes because the other letter of Q is robust at Y with both a and b. Explicitly, [Part 3 §2](matched-five-3-single.md) permits only Q or f with at least one member of Q, where f=b for s positive and f=a for s negative. In the first row c is robust with a,b. In the second row d is likewise robust with a,b. In the third row c is robust with a,b, and in the fourth d is robust with a,b. Hence an exact pair avoiding q is impossible.

For positive λ at 210° only the minority and h can have chosen rays, or a gap containing that bearing. For negative λ the same applies at 30°. The passing q rules out one of those two letters at that bearing, leaving no contact there and only the displayed missing letter possible for a high V. In that case V has exactly five labels by the no-four hypothesis.

## 3. If V is low

In the two ad rows it must be hkb; in the two bc rows hka. Indeed V cannot be kab by Part 3, and the [primary table and compatibility](neither-five-1-primaries.md) leave just h plus two active neighbors of h at Y, or hk plus a common active neighbor of h at Y and k at X. The former option would require bc active at X in the ad rows, or ad active there in the bc rows, impossible. In particular every possible low V must show both sending and nonsending status on Γ_Y.
