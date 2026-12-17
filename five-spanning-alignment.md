# The three-high alignment at a spanning five-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Use [the high-run setting and its angular tests, §§1–2](five-spanning-runs.md). At Y=0 suppose a maximal run of three high hexagon neighbors has both ends retaining the five labels at Y. The middle X has a different five-list. The two positions just outside the run are low; no assumption is made at −X.

**Claim.** We can choose coordinates and labels as follows, in degrees:

           (X,U,L,Z,M,V)=(e_(60j)) for j=0,…,5,
           S(Y)=habcd,   S(X)=kabcd,    S(U),S(V) contain habcd.

For the indicated tangents of the circles through Y we have the following alignment.

| tangent | on the circle of | pair |
|---|---|---|
| 30° | V | hd |
| 150° | U | ha |
| 210° | V | ab |
| 270° | X | bc |
| 330° | U | cd |

All are pinned pairs, with at most one exception in the next table. A pinned pair gives the exact pair on the corresponding short open arm at Y. On the remaining tangent 90° of Γ_X there is an actual h arm. The notation for the active graph is the order h-b-d-a-c-h, possibly with a single edge deleted.

| exceptional angle | allowed labels there | deleted active edge |
|---|---|---|
| 330° | bcd | bd |
| 210° | abc | ac |
| 30° | hcd | hc |
| 150° | hab | hb |

At the exceptional angle the prescribed pair in the first table still occurs on exact arcs arbitrarily close to Y in this direction. Its extra allowed label does **not** have this true direction. In particular the direction lies in both full direction arcs of the prescribed pair; no true pair-arm is asserted there.

This is an extension of the [five-cycle alignment](neither-five-3-contact-fan.md) to a spanning active path. We do not use the existence of five true contacts for a path.

## 2. Five pinned pairs

Each of the two retaining ends pins every one of its nonexceptional tangents. At X at least one of its two disjoint tangent sets must be entirely retained, and cannot then be a singleton. Among pinned pairs a label occurs at most twice: three directions in its short arc would give true rays straddling the middle normal against the very high site retaining it there. Thus there are at most five pins.

First suppose there are five pins. Each label is used twice. The remaining direction is at X: indeed the only other possibility would be an exceptional tangent at a retaining end, when the angular tests of [the high-run lemma, §2 items 3–4](five-spanning-runs.md) allow only four pins. Put X=e₀ and reflect if needed so its pinned direction is 270°.

Join the two pinned directions of each label by an edge on the five selected positions. Endpoints have separation at most 120° by shortness. If they skip a tangent on this short interval the two true rays straddle its normal. So only h may skip a tangent, and only at 90° or 270°. In particular if the chord across 270° were used, the edge across the missing position 90° would be unavailable. In the linear order 150°,210°,270°,330°,30° this leaves the four consecutive edges and the chord joining the second and fourth vertices. Degree two everywhere is impossible even allowing repetition: each outer vertex needs a doubled edge, saturating both neighbors and isolating the middle vertex. Thus only consecutive edges in the cyclic order of the five positions are possible. Their multiplicities are one, since the neighboring multiplicities sum to two around an odd cycle. The edge across 90° is h.

This proves the first table by naming the remaining four labels in order. All five pairs there are robust at Y, so the active graph lies in the complementary pentagon. At 90° the omitted h belongs to the allowed set by its two true directions. If the set is not exceptional, h is compulsory on the arm since any other allowed label alone would face X.

Here we exclude the possible exceptional set at 90°. It would have to be adh as the opposite direction uses b,c. In particular ad would be inactive by the arc intersection. For small positive generic t let uⱼ=e_(60°j+t) and yⱼ be the list at uⱼ. At a nonsender y₂, the only possible pairs are ac or ad. Indeed in direction 120°+t the two displayed contacts of b have opposite signs, as do those of h; a has positive sign and c,d negative signs. Use the strict opposite signs on the arcs for any activation. But V+u₂ uses ab at its return to Y in tangent 210°. Thus y₂ cannot nonsend, by disjointness of lists under the transverse unit shift V. So y₃ nonsends. On the axis t of this slot, h,c have both signs, a,b have negative sign and d positive sign. The pair must be ad or bd. The return X+u₃ uses bc in direction 270°, leaving ad, impossible. This excludes the exception in the five-pin case.

Throughout, generic angular samples have locally constant lists simultaneously on the finitely many shifted circles used, avoiding the finitely many parallel positions. They are dense open. Corresponding slots at unit shifts have disjoint lists by transversality, as do adjacent slots on one circle. At Y nonsenders are exact active pairs by [the path triple theorem](five-path-2-triples.md).

## 3. One exceptional tangent at X, without five pins

Use temporarily the numerical path labels 1,2,3,4,5, and put the exceptional direction at 0°. Write r,s,w for the chosen true directions of 14,24,25 (respectively a,s,c in the high-run angular tests), reversing the path as in those tests. If the only exceptional tangent is at X, the other two centers give four pins. X must retain 135, since otherwise it retains 2,4 and pins 24 at the opposite tangent, giving five pins. The angular tests allow only the three chosen pairs and one of 13,35. By reflection and path reversal choose the fourth as 13. Their order is forced:

                  60°:13,     r=120°:14,     s=240°:24,     w=300°:25.

Write Wⱼ=e_(60°j−90°), uⱼ=e_(60°j−90°+t), 0°<t<60°, and yⱼ for the list at uⱼ. As in [the hexagon proof, §4](five-spanning-hexagon.md), y₀,y₃ send and y₁,y₄ use 4 while y₂,y₅ use 2. The calculation needs only the displayed directions and the exceptional set at 0°. If X=W₀ then W₁ is retaining. Its return W₁+u₄ for small positive t uses the pinned 24 at tangent 240°, meeting y₄ in 4, impossible. If X=W₃, W₂ is retaining. Its return W₂+u₅ for small positive t uses 25 at tangent 300°, against 2 at y₅.

## 4. Two exceptional directions

There are at most two, and they cannot both belong to retaining ends. Each such end would also pin 24 on the opposite tangent, contradicting uniqueness in the angular tests.

Take one exceptional direction at 0° at a retaining end H, the other at 60° at X, using a reflection and if necessary path reversal to give the ordering in §3. Then s=180° by the pin at H. The two tangents 120°,300° are pinned at the remaining retaining end R. They cannot use 24. They are respectively 14 or 13, and 25 or 35, not both 13 and 35, by [the angular tests, §2](five-spanning-runs.md) using H.

Use Wⱼ,uⱼ,yⱼ as in §3. For all 0°<t<60° the slots y₀,y₃ send and the remaining four nonsend. Near either end of this phase interval y₁,y₄ use 4 and y₂,y₅ use 2. Indeed this is the short-offset comparison of [the hexagon proof, §5](five-spanning-hexagon.md): near zero the 25 direction w and 0° both project positively on u₁, and near 60° the 14 direction r and 60° both project positively on u₂. This needs no other high vertices.

The consecutive centers H,X,R are W₀,W₁,W₂ or W₃,W₄,W₅. In the former case R+u₅ approaches Y in tangent 300° as t approaches zero from above; y₅ uses 2 so the pin cannot be 25. As t tends to 60° from below R+u₄ approaches in tangent 120°; y₄ uses 4 so the pin cannot be 14. This would use both 13 and 35, impossible.

In the latter case, R+u₂ approaches Y in tangent 120° at the start. The choices 12,23 at y₂ preclude 13 and force the pin 14 and y₂=23. Likewise R+u₁ approaches in tangent 300° at the end. The choices 34,45 at y₁ preclude 35 and require the pin 25 and y₁=34. Thus the two short sides at W₂ on Γ_Y both carry 3, by closure. This contradicts the transverse witness H=W₃ retaining 3.

## 5. One exceptional tangent at a retaining end

We keep 0° at this exceptional direction, and the path ordering of §3. Again s=180° by the opposite pin. The other retaining center supplies two more pins and X at least one, so there must be exactly four in all. By reflection and path reversal use 13 rather than 35 as the fourth. Their order gives

                  60°:13,      r=120°:14,      s=180°:24,
                  w=240° or 300°:25.

The other nonexceptional tangent is at X. Its allowed set has at most two labels, so the missing label h of X is compulsory there (otherwise the tangent would be pinned or a singleton facing X).

For w=300° the remaining tangent is 240°, and h=2 by straddling from 180° and 300°. For w=240° the remaining tangent is 300°, and h=5. Indeed 1,4 are excluded by their antipodal directions at 120°. A true 2 direction at 300° would straddle the pin at 240° using 180°, and a true 3 direction there would straddle the retaining end with tangent 0° using 60°. The compelled h arm gives a true direction.

On the exceptional arm itself only 135 are possible. The label 1 cannot have true direction 0°: it would straddle the pinned normal at 60° using the true direction at 120°. Thus generic subarcs without 1 approach the end Y, and they must give the exact pair 35 since the center retains both. In particular this pair is robust. Together with the four pins this gives the robust pentagon and restricts the active graph to its complement.

For explicit normalization, map old bearings φ to the displayed new ones. The first column is w, the second the old bearing of X. The last column lists the old names of h,a,b,c,d in that order.

| w | X | new bearing | h,a,b,c,d |
|---|---|---|---|
| 300° | 330° | 330°−φ | 2,4,1,3,5 |
| 300° | 150° | φ−150° | 2,5,3,1,4 |
| 240° | 30° | 30°−φ | 5,2,4,1,3 |
| 240° | 210° | φ−210° | 5,3,1,4,2 |

These choices put X at 0°, its pinned tangent at 270° and its h arm at 90°. The extra allowed letter at the exceptional position is the old 1, forbidden as a true direction as above. The absent active edge is the old 15, since the exceptional direction lies in both arcs. The tables of §1 follow. This proves the claim.