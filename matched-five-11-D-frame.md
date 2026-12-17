# The complementary-primary row: two moving columns

Working mathematical manuscript. Hand proof; not peer reviewed. Keep the fixed sample of [Part 2](matched-five-2-two-cycles.md). To distinguish the graph component D from row D of [Part 6](matched-five-6-middle-table.md), write 𝒟 for this component of passage-free different-five edges.

Assume that every matched vertex of 𝒟 is cyclic and that neither of the following occurs:

1. an edge in 𝒟 with two cyclic ends and a low primary carrying both private letters;
2. a triangle of pairwise different five-lists with one cyclic vertex in 𝒟.

Under these assumptions, **every** edge of 𝒟 with a cyclic end and a low primary has two cyclic ends and has the complementary-primary form below. Indeed use Part 2 §2 for both cycles. The given primary must be single-private. Apply [Parts 3](matched-five-3-single.md), [4](matched-five-4-peripheral.md), [5](matched-five-5-middle.md) and [6](matched-five-6-middle-table.md), [Part 10](matched-five-10-high.md) for a high other primary, and [Parts 7](matched-five-7-F-events.md), [7a](matched-five-7a-switch.md), [8](matched-five-8-F-lock.md) and [9](matched-five-9-F-end.md) for low F. Only low D remains. In particular any other use of the complementary-primary form below is by this implication, not by assuming the eventual exclusion of low D.

## 1. The two signs

Use unit vectors e_t in degrees. Write
                   
              Y=0,    X,U,L,Z,M,V=e_(60j) (j=0,…,5),
              S(Y)=abcdh,    S(X)=abcdk,
              S(U)=kab,      S(V)=hcd.

Use uⱼ(t)=e_(60j+t), yⱼ=S(Y+uⱼ), xⱼ=S(X+uⱼ) at simultaneous generic offsets, as in Part 3. The active cycles are a b d h c at Y and k a c d b at X. A role at a center toward a witness is the sign of a strict comparison by a true ray, positive for pointing toward the witness. The corresponding label near the witness is confined to the closed inside or outside, respectively, of the unit disk of the center. Use [the fan, §§1–2](neither-five-3-contact-fan.md) throughout. In particular the two true chosen contacts incident with any one letter give distinct nonantipodal rays.

Denote by s and r the signs of the sides on which
                   
                         y₀(s)=ab,       x₃(r)=cd

near zero offset. On the other sides k and h respectively are compulsory. Recall the positive horizontal letters a,d and negative b,c, and the normalization that at Y toward U, a is positive and b negative.

There is an **exchange**: turn the figure by 180° around the midpoint of XY, exchanging a with d, b with c and h with k. This interchanges r,s and interchanges U,V. To check the roles, at X the roles of c,d toward V are opposite by the cd activation there. For s positive the kd contact is in [210°,270°] by the roles of k toward U and d toward Y; for s negative the kc contact is in [30°,90°]. So d is always positive and c negative toward V. Thus the normalization after exchange is indeed the one prescribed by Part 3, including the robust order at the other end.

Part 3 and exchange give
                   
            x₂(+)=ka,   x₂(−)=kb,     y₅(+)=hd,   y₅(−)=hc,
            y₁(s)=k,   y₁(−s)=ab,    x₄(r)=h,    x₄(−r)=cd.

Also y₂ on **both** generic sides near zero has a fixed pair h plus one of c,d. Indeed Part 3 §2 gives such a pair on the −s side. On the s side its possible extra f (b for s positive, a for s negative) is barred: y₂ and x₂ together would exhaust kab, leaving no covering letter at V+u₂. Here and below use [complementary coverage, §2](equal-four-1-contacts.md) for the robust triples U,V and the transverse unit translations of the simultaneous sample. Thus both these letters pass at L on Γ_Y; h also passes at V. In particular the h rays at Y cannot be tangent at 30° or 210° by the through-arc comparison.

## 2. The middle and the adjoining position

Fix 0<t<60°, θ=60°+t and η=+1 or −1. Consider
                   
        n=η e_θ,     W=Y+n,       T=X+n,
                     R=Y+η e_t,   R′=X+η e_t.

The **middle** slots W,T have indices 1 for η positive (upper), 4 for η negative (lower); their adjoining **core** slots R,R′ have indices 0 or 3 respectively. Exchange reverses η and preserves t.

For analysis at Y make the following temporary names:
                   
                 r      P   Q   C   E
                 +      a   b   c   d
                 −      b   a   d   c

Thus the active order is P Q E h C and the robust order is P E C Q h. These letters replace the earlier local symbols for slot pairs. At X use the exchanged capitals P′,Q′,C′,E′ with h replaced by k. For example if s is positive, P′,Q′,C′,E′ are d,c,b,a.

Two cut values A,B in [0°,60°] are defined by the chosen contacts in this table. The angles 330°+A are read modulo 360°.
                   
| r | CE | QC | Ph | PE | Qh |
|---|---|---|---|---|---|
| + | 270° | [210°,270°) | (30°,90°] | 330°+A | 150°+B |
| − | 90°  | [30°,90°) | (210°,270°] | 150°+A | 330°+B |

Indeed cd=CE gives opposite horizontal signs and is therefore tangent, on the stated lift by x₃(r). At Y toward V the cd role is r and h has the opposite role by y₅. Combine these comparisons with the horizontal signs and those of a,b toward U. Distinct contacts and the strict restriction on h give the indicated endpoints. At X denote the exchanged cut values by A′,B′.

Here are the consequences. They follow by testing the chosen contacts on the indicated radii; signs in the tables are multiplied by η.
                   
| slot at Y | P | Q | C | E | h |
|---|---|---|---|---|---|
| core R | r | −r | −r | absent | absent |
| middle W | r if t≤A | −r if t≤B | −r | −r if t≥A | r if t≥B |

In the middle row a failed inequality means absence. For instance the middle tangents are 330°+t and 150°+t. Crossing the PE direction changes the missing gap letter from E to P; crossing Qh changes it from h to Q. The signs of retained letters follow from Ph, QC and CE. The core tangents 90°+t and 270°+t are strictly in the two gaps for h,E in one order or the other, so the core is always low. The signs and absences on the second row apply in particular to all limiting sites in this open interval, not just generic samples.

At X apply the same tables with r replaced by s, η by −η, and primed letters. At either center a sender carries the missing label (k at Y, h at X). Each letter in a generic nonsender has an active mate in that slot of opposite role by [Part 4 §1](matched-five-4-peripheral.md). Consequently at R every nonsender contains P with Q or C. At W a nonsender contains one of
                   
                            PQ, PC, hC, hE.

Only the indicated inclusions are used: a generic slot need not be a pair. In applying this test we may omit all finitely many critical angles.

## 3. Cross and ordinary columns

At a generic t call the middle column **cross** if W,T are both nonsenders with h at W and k at T. Each then contains a pair h+w and k+v respectively, with w in cd and v in ab. All other columns are called ordinary. In an ordinary column any nonsending W contains P with Q or C and lacks h, and symmetrically at T.

Indeed if a nonsending W has h, T cannot send. If T does not have k, choose its nonsending pair from cd,ac,bd. It must avoid h+w, hence use the other letter of cd (the pair cd itself is impossible), exhausting cdh between W and T. This leaves no covering letter at U+n. Thus k occurs at T. Exchange gives the converse.

Both columns are ordinary near 0° by the formulas for y₁ and x₄. Both are cross near 60° by y₂,y₅ and exchange. In particular a cross column requires t≥B and t≥B′.
