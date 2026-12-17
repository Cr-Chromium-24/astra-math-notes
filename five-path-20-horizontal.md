# Repeated double-private primaries: the two horizontal matchings

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** In the component setting of [Part 19](five-path-19-repeated-double.md), assuming the first two [primary alternatives](five-path-primary-alternatives.md) both fail, no edge of 𝒟 has repeated double-private primary lists.

Keep the notation of Part 19 §1, including the direction arc, row and complementary coverage tests there. In particular

               Y=0:abcdh,   X=e₀:abcdk,   U=e₆₀:hka,   V=e₃₀₀:hka,

and L,Z,M are the slots of bearings 120°,180°,240° on Γ_Y.

## 1. The two matchings

Suppose the displayed configuration occurs. By Part 19 neither private letter at its own center can have strict comparisons from true directions to both U,V. It follows from [Part 1](five-path-1-projection.md) that each active graph is an exact spanning path with the private letter in the middle: any nonmiddle position supplies a genuine sector. In particular **all four common letters at both ends** have such sectors. Nor can a private letter cover even one entire short arm on the horizontal neighbor's circle ending at its own center. Its vertical tangent would compare strictly to both primaries. These facts use no assertion that a whole private component is trivial.

Reflect across the horizontal line to make η positive. The signs ε,η in Part 19 §1 are those of a toward U at Y,X respectively. Thus

            at Y:   Iₐ ⊆ ε[30°,150°],   I_h ⊆ ε[210°,330°],
            at X:   Iₐ ⊆ [30°,150°],    I_k ⊆ [210°,330°].

At Y, on approaching by x₃ at offsets of sign −ε the limiting direction is εe₉₀, excluding h. So a nonsender pair within abcd is compulsory there. On the other side a is excluded, and nonsenders are cofinal since h cannot hold a whole arm. All pairs on the two sides must be disjoint across sides by shortness of the arcs at Y. Hence each side has a unique nonsender pair, and the first one contains a. At X apply the same argument to y₀, with limiting direction e₉₀ for positive offsets.

These two perfect matchings of abcd are different. Indeed the two pairs at slots x₃ are active at X and cannot be active at Y since they occur near Y off Y, and likewise for y₀. Thus we may name the letters so that

                  y₀(+) = ad,     y₀(−) = bc or sending k,
                  x₃(−ε) = ac,    x₃(ε) = bd or sending h.

All four displayed pairs occur cofinally. In particular at Y the arcs Iₐ,I_c contain εe₉₀ and I_b,I_d contain −εe₉₀.

At Y the horizontal signs toward X on the whole arcs are

                 a,b: weak ε,        c,d: weak −ε.

Indeed εe₉₀ has sign ε toward the positive-offset y₀ radii activating ad, and −εe₉₀ has sign ε toward the negative-offset radii activating bc. Use strict opposite signs there and pass to the limit. Each of the four labels has a true strict comparison of the sign indicated by its sector. At X the signs toward Y are therefore the same by [radial comparison](equal-four-1-contacts.md). In particular for every common label sufficiently near Y, not merely its direction arc, the corresponding closed radial restriction relative to X holds as well, using a true strict comparison at X.

The active graph at Y is exactly

                      ad, ha, hi, bc,      i∈{b,c},

and at X it is ac,ka,kj,bd with j∈{b,d}.

## 2. Opposite primary signs

Suppose ε negative. On negative offsets y₀ cannot send. For if it sends, y₁=y₅=ha, hence y₂,y₄ send k by adjacency and opposition, as in Part 19. Thus x₂,x₄ send h. Now x₃=bd and y₃ is a nonsender avoiding bd. It must be ha, since hc would leave no b,c,d for U+u₃. This is impossible: Iₐ at Y contains e₂₇₀, which projects negatively onto the negative-offset u₃, while a fixed true direction with strictly negative horizontal coordinate projects positively there.

The half-turn about the midpoint of XY exchanges ends and primaries, retaining the angular offset and shifting indices by three. It preserves the normalized sign data of this case (the new η is the old −ε). Thus x₃ cannot send on negative offsets either. In particular b has an actual arm at Y with tangent 90° from those x₃ slots, by closure.

On Γ_U and Γ_V near Y, b is compulsory on their arms directed to the left: among b,c,d it is the only one with any negative horizontal direction at Y by §1. Thus b has true directions 150° and 210° at Y as well. The 90° and 210° directions give opposite strict comparisons toward M, so M lacks b.

For small positive generic offsets y₅ sends k and x₄ sends h. Indeed at X the true sign of a toward V is negative, barring a on the y₅ offsets interior to the disk of X. At Y this sign is positive, barring a on the x₄ offsets exterior to the disk of Y. Thus y₄ is a nonsender avoiding h and b, hence ad. Now y₃ must send k, since a nonsender there would have to avoid ad by adjacency and meet it by opposition to y₀.

On cofinal offsets with y₅=ha the slot y₄ must send k since b is absent from M and every active pair other than bc meets ha. Consequently M is high or it and V are adjacent low switches with a common pair member a, contrary to [the adjacent switch test, §1](unequal-five-1-axial.md).

If high, M has the five-list acdhk. By the [primary table](neither-five-1-primaries.md) its common neighbor V with Y activates ka and kh at M. Thus the private letters b at Y and k at M are both activated, which precludes passage by their transverse witnesses. Hence YM belongs to 𝒟. Its primary V is single-private, so Z must have a disjoint list, contrary to k at Z by the positive y₃ slots. This excludes ε negative.

## 3. Equal primary signs

Now ε is positive. We first show i≠b. If i=b, the arc I_h at Y misses 270° because b has that direction and hb is active. But h is robust with d since h requires two robust neighbors and ha,hb are active. Consequently I_h meets the left half-circle. By its range in §1,

                         I_h ⊂ [210°,270°).

Also h is robust with c, so I_c meets this range and contains 90°. Thus I_c has directions of both strict signs toward M. On cofinal x₄=ka samples, necessarily at positive offsets by the negative a sign toward V from Y, y₅ sends k by the same a sign from X. So y₄ is a nonsender missing a, hence hb or bc. Neither can occur: b at 270° and any direction of I_h compare positively toward M, while I_c straddles. This contradicts the strict sign tests for active pairs at the approaching radii.

Hence i=c. Reflecting to exchange the centers gives j=d, since this exchanges c,d and preserves the primary signs. On negative offsets y₀ cannot send: if it did, again y₂,y₄ would send k by opposition to the two ha slots. Thus y₃ would be a nonsender disjoint from x₃=ac. The only candidates within b,d,h are absent from the active graph of Y now that i=c. By reflection neither can x₃ send on positive offsets.

## 4. The supported interface

We are left with x₃=bd on the whole short positive generic side, so both b,d hold on that actual arm of Γ_X through closure. On the other arm through Y there are no h points sufficiently close off Y by the upper limiting direction and the range of I_h.

On the punctured h support near Y only b,d can accompany h, since ha,hc are active. Moreover b is confined near Y to the closed disk of X, and d to its closed exterior by §1. Thus the old h support in a small closed disk about Y splits into two compact pieces:

* its part inside or on Γ_X, assigned b;
* its part outside or on Γ_X, assigned d.

Every nonsingleton on each piece already carries its target. This includes the overlap, because on Γ_X near Y any point in h carries both b,d, including Y itself. There is no need to exclude rare extra h points on the bd arm.

These are precisely the forbidden data of the [supported-interface rule, §3](nonfull-edge-preparation.md) at the high site Y with source h, which has two transverse witnesses U and V. This gives the contradiction. The rule is a no-move property in this fixed sample; it does not transport a component to another sample.

Combining the theorem with [the primary alternatives](five-path-primary-alternatives.md), if the first two outcomes fail there is an edge of this same 𝒟 with primaries hka and hkc for **different** common letters a,c and spanning active paths at both endpoints. That distinct-letter case is left open here.