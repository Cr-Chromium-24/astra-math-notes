# 10. A small lens and the isolated-edge obstruction

Part of [Equal four-label edges](equal-four-edges.md). Use [contact tools](equal-four-1-contacts.md), the [role tests](equal-four-6-roles.md), [capacity](equal-four-7-capacity.md), [alignment](equal-four-8-alignment.md) and the [remaining cell law](equal-four-9-exception.md). Sections 1–4 exclude every high site with two high neighbors. Sections 5–6 exclude an isolated high edge. Angles are in degrees.

## 1. The chosen high cluster and its second pole

Use Part 8 §1 coordinates at a supposed two-neighbor row x=0. The upper A end p and the lower A end 180+d are partners of the lower B start T=360−t, with 0<t<60. The other two A starts q and 180+c are partners of R. We may assume d>p. Indeed either d>p or c<q by the two strict orderings. In the second case reflect the circle by the map s↦a−s, exchanging the two high neighbors and reversing starts and ends, to use the first case. Rename exterior colors if needed.

Use the following labels and points, writing e_s for the unit vector of bearing s, J for positive rotation by 90:
                       
              Y=e₀,       P=e_p,       T=e_{−t},       D=e_{180+d},
              S(P)=S(D)=12k,          S(T)=34m.

Thus Y is the high neighbor at direction 0; on Γ₀ the upper pair near Y is A=12 and the lower one B=34. Normalize Γ_Y near 0 to have 13 above and 24 below. On this row and on the translated row at Y all low starts have exterior m and all ends k by Part 8 §4. In particular 13 approaches x on the upper side of Γ_Y and 24 leaves x below.

Put Z=P+T, the other pole of P,T. It is partial for the triple T by its two partners, and its retained pair from T is 3m. Here are the signs. At T the m ray on Γ₀ is −JT. Its projection on D is positive, since d≤120 by Part 8 §1 and t<60, and T+D supports m. The m arm at T on Γ_Z must therefore point along −JP, not JP, because d>p and det(P,D)<0. So on Γ_Z the pair is a **start** at T. This arm points away from x, so its retained B member is 3 (outer on the lower Γ₀ arc by the true 13 and 24 arms through x). The pole Z must retain k from P, by the uniqueness of a prescribed partial pair. Its three possible lists and diagonal data are
                     
                    2k | 3m,          1k | 3m,          12k | 3m,

where the last means a full P side, not three separate primary intervals.

## 2. Two intersection bearings

One has 0<|Z−Y|<1. Indeed Y is strictly inside the short arc T to P; for two nonantipodal unit vectors, the sum is at distance <1 from unit vectors in the interior of their shorter arc, >1 on its exterior. The sum Z cannot be Y since p+t<120.

The two transverse intersections of Γ_Y and Γ_Z are W₊,W₋ with
                     
                  W₊=Y+e_u=Z−e_v,          W₋=Y+e_v=Z−e_u,
                  p<u<p+60<120,            −120<−t−60<v<−t,
                  120<u−v<180.

Indeed the Γ_Y positions of parameters p,−t are strictly inside the disk of Z. At p+60 the displacement from Z is Y+e_{p+120}−T, of length >1 by the same short-arc comparison since p+120<180. Likewise at −t−60 the displacement is Y+e_{−t−120}−P of length >1. The inside arc on Γ_Y has length 2arccos(|Z−Y|/2) in (120,180); the minus signs follow by the sum identity for the two intersections. In particular on Γ_Z the point W₋ comes strictly **after T by u−p<60**.

Both intersections are low since the adjacent high lists could not equal both Y and Z. At each intersection every Y hue has a local radial restriction by Y's upper 12 and lower 34 arms on Γ₀, since the intersection is off the horizontal. A singleton is impossible since the lists of Y,Z jointly exhaust the palette. A pair is impossible if we can assign a Y hue and a remaining Z hue: on the open side of Γ_Z excluding the former the latter would be a forbidden singleton. Also a robust edge of either center cannot be a pair-list there, and if it occurs inside a triple the remaining hue must be absent from the other center: otherwise it is forced through on the first circle against a transverse unit witness. We use these tests below.

Here are two immediate Y-chart exclusions because Y also has two high neighbors. On Γ_Y, a low 13 start above the horizontal must belong to the arc approaching x and so has bearing >120. Likewise a low 24 end below must belong to the arc departing x, of bearing <240 in [0,360). To see this, let the other high neighbor lie above. The short high-to-high span then carries 13 next to both its ends, the 13 ordinary interval is in the lower semicircle, and 24 occurs only on two intervals incident to the high switches. If the other high lies below interchange 13 and 24 and reflect in the horizontal. We will also use that in the first case a low 24 end above is impossible (its arc there ends at a high), and in the second case a low 13 start below is impossible (its arc there begins at a high).

Whenever an intersection has list a Y diagonal plus an exterior supported at Z, and at least one primary member is supported at Z, it is a low endpoint on Γ_Y. In fact the exterior cannot be through there against Z, so on intervals approaching the point the pair is compulsory by the singleton test. It cannot be an interior pair point, again by transversality against Z. There are only finitely many primary intervals on Γ_Y.

## 3. The two partial cases

If Z has 2k | 3m, the two common colors 2,3 are in different pairs at each pole. Each intersection must be 24k or 13m, by the intersection tests in §2: the private colors at either pole are robustly adjacent, so a triple needs one private color of each and one common color, coupled with its two missing-edge mates. Thus W₊ must be a 24k end since a 13m start there is barred. And W₋ must be a 13m start since a 24k end there is barred. The former forces Y's other high neighbor to lie below, the latter above, impossible.

If Z has 1k | 3m, **both** intersections must support 24. The only pair not excluded by §2 is 24. For a triple, the robust km at Z is barred with a third Y hue. A common 1 or 3 with a Y-private 2 or 4 is a robust Y edge, so a third hue must be the other Y-private color. And 13 with k or m is barred by the Z edge 3k or 1m with the other shared hue. These exhaust the lists not containing 24.

On Γ_Z this makes W₋ a double outsider inside a gap, since the presence of a primary pair there too would give an inadmissible high point. The immediate-neighbor rule of Part 6 §§1–2 and Part 8 §1, applicable by Part 9 says that its preceding 60-neighbor must lie in the immediately preceding cluster. This is impossible: W₋ comes less than 60 after T, itself a low start and hence beginning its cluster. The preceding cluster for W₋ can begin no earlier than T.

## 4. The full case

Let S(Z)=12k | 3m. The robust edges at Z include k3,km and at least one of 1m,2m. Here is the local full-side quadrant argument. Partial splitting places 3,m on opposite sides of Γ_T and full splitting separates the group 1,2 from k across Γ_P. The transverse coordinates give the four quadrants. Complementary coverage along each axis provides the respective opposite family's allowed labels. In either quadrant on the k side ordinary binary annular crossing gives k3 or km. For the quadrant with 1,2 against m, if neither 1m nor 2m is robust this absence persists nearby. The local connectedness of robust graphs separates the two groups, so the connected open quadrant uses only one of them. By closure on the axis carrying the other, both groups meet there. On Γ_P strictly on the m side of Γ_T, coverage forces m and 3 is absent. There no mediation through k is possible because k has no robust edges to 1,2 by the full switch at P and the two-label test of Part 1 §1. On Γ_T strictly on the 1,2 side of Γ_P, coverage forces one of 1,2 and k is absent; there 3 cannot mediate since 3m is nonrobust. This is a contradiction in either case.

The intersections are now triples: Y has just one private color 4, and Z's two private colors k,m have a robust edge. No robust Y edge is possible within such a triple. The remaining color would have to be 4, but 12 or 23 together with 4 gives a further robust Y edge 14 or 34 with its third color retained at Z. Also neither km nor 3k can occur by the Z-edge test (for 3k the only remaining color not at Y is m). This leaves precisely the candidates
                      
                            13m,       24k,       24m.

All are Y endpoints. Moreover 13m and 24m cannot occur at opposite intersections, as they would forbid 1m and 2m respectively at Z, contrary to the quadrant assertion. The bearing exclusions of §2 bar 13m at W₊ and 24k at W₋. If W₋ has 13m, W₊ must have 24k, which again puts Y's other high neighbor on two different sides. Thus W₋ has 24m.

This last case has a local sign contradiction. W₋ is a 24 start on Γ_Y below the horizontal. Hence Y's second high neighbor lies below, 24 is its short-span diagonal, and W₋ starts the interval leading to that second high. Across that same high cluster, let U denote the 13k end. Its angle on Γ_Y follows W₋ by some η∈(0,120). It is a complementary partner, so its other pole Z′=W₋+(U−Y) supports m by partial-pair uniqueness.

The m arm at W₋ on Γ_Y points along −Je_v, with strictly negative projection on U−Y=e_{v+η}. On Γ_Z immediately after W₋, the 4 hue is impossible: 4 is inner on the lower semicircle of Γ_Y, whereas this punctured side of Γ_Z is outside the disk of Y. In detail, its outward projection on e_v is positive since the Z bearing there is 180+u, or v−γ modulo 360 with γ=180−(u−v)∈(0,60). Only 2,m remain, both supported at Z, hence both compulsory. The m ray along this side has projection sin(η+γ)>0 on U−Y. This contradicts nonstraddling at the m witness Z′.

All cases for Z fail. There is no high site with two high neighbors.


## 5. An isolated high edge and a new dual pole

By Part 3 §1 every remaining high edge would be isolated. Let x=0 and y=e₀ be its ends. The one-neighbor charts and exact 60° touches give, with 0<a,c<60 and 0<L,M<60,
                      
                  H=[300+a,360+a],      U=[120+c−L,120+c],
                  V=[180+c,180+c+M].

By Part 8 §4, H uses 34 then 12, U uses 34 and V uses 12. The H exterior is k at both ends, U starts with m and ends with k, V starts with k and ends with m. Let
                      
                P=e_a,  R=e_{120+c−L},  F=e_{120+c},  S=e_{180+c}.

Thus P,S have list 12k, R has 34m and F has 34k. In particular R has both P,S as partners, making x, R+P, R+S its three partial poles. Hence c≠a (otherwise the last two poles would be antipodal around R). Interchanging x,y and rotating by 180 exchanges a,c by the exact touching of the H clusters with the opposite middle gaps. We can assume c>a.

Set D=R+S and θ=60+L, the positive angle from R to S, strictly between 60 and 120. At R the m arm on Γ₀ points along −JR and has positive projection on P, since the bearing of R is strictly between a and 180. The m arm on Γ_D must therefore point along +JS: the other pole R+P supports m and JS·P=sin(c−a)>0. In particular the retained pair on Γ_D has an **end** at R, since R−D=−S.

Temporarily rotate so S=e₀. Thus F=e_{−60}, R=e_{−θ}. The k arm through S on Γ₀ points along −JS. Near S the circle about F is covered by 1,2 by complementary coverage (m absent). The two opposite radial roles at S relative to x make its two rays of directions 150,330 respectively inner and outer, with one of 1,2 on each. Write i for the inner label and j for the outer. The ray of j at 330 has strictly positive projection on R as θ<120. So does the k ray of direction 270. Therefore D cannot be full for S: full splitting would separate k from both 1 and 2 in the comparison to D. Equivalently on Γ₀ the 12 arm +JS has negative projection on R whereas the j ray just found has positive projection, so D cannot retain j at all.

Consequently D is partial for S with pair ik, a dual pole. In the original axes the pole directions from R, namely S, −R, P, lie in this order on the arc from 180+c to 360+a of length 180+a−c<180: the middle bearing is 300+c−L. Thus R is a middle singleton at x. By the last consequence of Part 9, R has no third partner since D is dual. Of its two partners only S occurs on Γ_D, since P uses the other pole R+P with x. The cell on this dual pole is 2×1, so S must have a second partner on Γ_D.

## 6. A wrapped start with the wrong next partner

Continue in the rotated axes at S=e₀. By Part 1 §4, S has three partial poles. Let its remaining pole be E=S+n with n a unit vector. The direction to x is 180, to D is 360−θ. E retains jk. Its actual common jk arm at S on Γ_E has tangent ±Jn with bearing in [270,330]: j lies on the outer side of Γ₀ and k on the inner side of Γ_F since its −JS ray projects strictly positively on F−S=e_{240}. Hence n has bearing in [0,60] or [180,240].

But S is the double-incidence triple at D, so by Part 6 §5 the line of the direction R to D separates −S from n strictly. This leaves the first interval only, and 0 is impossible by nonantipodality. Write 0<ν≤60 for the bearing of n. The three directions 180, 360−θ, ν at S are wrapped: their successive gaps are 180−θ, θ+ν, 180−ν, all strictly below 180.

The ik arm at S on Γ_D must point along −JR. Indeed the original k ray −JS projects negatively on n, the witness direction to E. Of the two tangent choices at S, −JR has the same sign because 0<θ+ν<180. Thus S is a **start** on Γ_D. The partner R follows S on that circle by θ, since the two radius vectors are −R and −S.

Now D cannot have zero high neighbors by the local middle-pole law of Part 6 §1, as its double incidence is wrapped. It cannot have two by the small lens. In the one-neighbor chart above, the singleton-class start with two partners can only be the start of U. Its partner following within 180 is the start of V; the other partner, at the end of H, precedes it by less than 180. In particular the following partner is a **start**, whereas §5 proved that R is an end. This contradiction rules out the isolated edge.

This proves that under the two hypotheses of Part 2 the high graph has no edges.