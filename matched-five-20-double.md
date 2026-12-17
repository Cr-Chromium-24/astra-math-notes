# A double-private low primary: the horizontal cut

Working mathematical manuscript. Hand proof; not peer reviewed. Consider the second outcome of [the two-outcome theorem](matched-five-two-outcomes.md) in its fixed sample. Only the local assumptions on the edge are used here: different five-lists, both active graphs five-cycles, no order-four neighbor of either, and a low primary containing both private labels. Use the [primary table, §2](neither-five-1-primaries.md), [fan, §§1–2](neither-five-3-contact-fan.md), and [role conventions](matched-five-3-single.md).

## 1. Notation and the two arms at the primary

As before let e index unit directions in degrees, Y=0, and
                   
              X,U,L,Z,M,V = e_(60j) for j=0,…,5,
              N=X+U,   R=2X,   T=X+V.
              S(Y)=abcdh,     S(X)=abcdk,     S(U)=hka.

The pairs ha and ka are active at Y and X respectively, cofinally at U. Choose the names b,c,d so that the robust order at Y is h,b,a,c,d. At X use the order k,B,a,C,D, with (B,C,D) a permutation of (b,c,d). Such orders exist since the active and robust cycles are complementary. In particular the active edges at Y within abcd are bc,bd,ad, and those at X are BC,BD,aD.

Use simultaneous generic offsets t, uⱼ=e_(60j+t), yⱼ=S(uⱼ), xⱼ=S(X+uⱼ). At Y and X a sender contains k and h respectively. A sign as argument means all sufficiently small generic offsets of that sign. Remarks about opposite signs of members of a nonsender use [the generic role test, §1](matched-five-4-peripheral.md) (also the last two paragraphs of [Part 3 §2](matched-five-3-single.md)): both strict radial signs must occur, and labels of opposite signs must form an active pair. Indeed otherwise a common chosen true direction at the center would have both signs, after omitting finitely many tangencies.

Let ε and η be the respective roles of a at Y and X toward U, positive for a true direction pointing toward U and negative for away. The roles of h and k respectively are −ε and −η by activation. We have
                   
                y₁(−η)=ha,      y₁(η) contains k,
                x₂(ε)=ka,       x₂(−ε) contains h.

Indeed on Γ_Y near U the positive side is outside the disk of X and the negative side inside. Thus the −η side lacks k and must use both h,a by the singleton test; the other lacks a. Exchange centers by reflection for the second line.

## 2. One or two crossing pairs

The horizontal sign μᵢ for each of a,b,c,d is its role at Y toward X and equivalently at X toward Y by [the reciprocal comparison](matched-five-4-peripheral.md). A crossing pair at Y is a sign change on the path b,a,c,d. Use a sign σ for a vertical tangent direction, up for + and down for −.

On Γ_X near Y each short punctured side either contains h throughout or is a constant exact pair within abcd throughout. Indeed near but off Y at most two labels occur by the fan; absence of h requires a pair against X, and this pair is locally forced by closedness and the same singleton test. Such a pair is robust at Y and active at X, so its horizontal signs are opposite. Its chosen common contact must be vertical by the opposite signs, in the direction of this arm since its two labels have direction arcs shorter than 180°. Conversely any crossing pair must have a vertical chosen contact. In its direction only those two labels can occur near Y by the fan, so the pair gives exactly that arm on Γ_X. The same holds upon exchanging Y,X.

Some side is a pair because h cannot pass through Y against its transverse witness U. A side bearing h must have tangent sign −ε by the h role toward U. If both sides are pairs, then they are disjoint since no hue has antipodal limiting directions, so they must be ba and cd, with ba on the ε side by its a. Thus the complete possibilities are
                   
| type at Y | changes on b,a,c,d | x₃(−ε), tangent sign ε | x₃(ε), tangent sign −ε |
|---|---|---|---|
| L | ba | ba | contains h |
| M | ac | ac | contains h |
| R | cd | cd | contains h |
| E | ba,cd | ba | cd |

Type letters in this table are separate from point names. At X use the same table with the capital letters B,C,D instead of b,c,d, and with columns y₀(η), y₀(−η) and k instead of h. In particular **both** nonsending sides are retained as an option.

## 3. The common horizontal signs

If the horizontal signs split one against three, both endpoint types are L or R, and the minority label belongs to both crossing pairs. If the signs split two against two, both endpoint types are M or E, and a belongs to the first pair in both rows. In either case let i be the shared letter just identified. Then
                   
                                μᵢ=εη.

Indeed i has actual arms on Γ_X near Y and Γ_Y near X, pointing respectively with vertical signs ε and η. At equal angular offsets in magnitude t>0 on those arms the two points have coordinates
                   
                     (1−cos t, ε sin t),   (cos t, η sin t).

Their squared distance is less than one if ε=η, and equals 5−4 cos t>1 otherwise (take t small). This fixes the role. For if it disagreed, a fixed point on a true i continuum through Y comparing strictly to X would compare the same way to the second moving point for all small t. The continuum joined to the first arm would then straddle the second point.

In the two-against-two split the permutations are
                   
| Y | X | B,C,D |
|---|---|---|
| M | M | b,d,c |
| M | E | d,b,c |
| E | M | c,d,b |
| E | E | d,c,b |

Indeed the first pair at Y uses a, so its other label must be D, the only common active mate of a at X. Similarly the first pair at X uses a,d. The rest follows by the type definitions.
