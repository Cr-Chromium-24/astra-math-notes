# 14. The three-edge path: the silent hue

Part of [Five–six edges](five-six-edges.md). Use [Part 12, §7](five-six-edges-12-short-path.md) and [Part 13](five-six-edges-13-short-cone.md). In the local frame centered at Y=0 we have W_j=e_{60j}, X=W₄ full, W₃,W₅ both low k34. As before P=12, Q=34, M=23, outsider k, isolated z at Y.

## 1. Two absences

The only possible y₄ slots near X are now

                   12, 23, 123, 124, 23z.

Indeed a cofinal y₄ list cannot contain 34, and Part 13 §3 classified the triples with z. Consequently 2 passes through X on Γ_Y. Thus on the entire Γ_X no point off the Y diameter can carry 2. At Y both 24 and 2z are robust (degree two of the activated 2 amidst the path). Consequently on Γ_X no opposite pair of generic lists can have union 13kz or 134k: their tangent sectors would force 24 or 2z respectively in opposite binary sectors at X, requiring a common arc on Γ_X near Y by the binary projection test. Of course five-letter unions are already impossible.

The through-2 comparison rules out the required arcs in either case. We use [the binary projection test, §4](full-six-edges-1-rules.md).

Suppose a neighbor W of X off the XY diameter is high. It has precisely the other five S′. Both its neighboring positions U,V at ±60° on Γ_X must be high whenever they too are off the diameter: a low primary needs 2. First suppose the simultaneous six positions of W all miss that diameter. Then U also has S′. Let v be a generic direction close to X−W. The three positions X+v, W+v, U+v have pairwise disjoint lists by translated-column transversality. Here X+v stays off the diameter on Γ_X, so it uses S′. Also U+v lies near X+(U−W), another position on Γ_X. If this is off the XY diameter, it too omits 2 nearby. Both these lists have size at least two. Thus W+v must carry 2, since otherwise all three lists would require six labels in S′. This puts 2 through X on Γ_W against Y, impossible.

In applying this observation one must ensure both U−X and U−W are off the diameter. This is automatic if the phase of W is not that of Y: all six positions are off the diameter. In the exceptional phase the two positions neighboring Y on Γ_X are the prescribed low primaries k34. Any additional high position other than the antipode Y′ (in that phase) would be next to one of those low positions as well; the low primary would then require 2, which it lacks. Thus all nonaxial high neighbors of X are excluded, including the four off-axis positions of the exceptional phase.

## 2. Setup at X and the slit rule

Put X at the origin for the proof below; X is full. Y is a unit neighbor with labels 1234z. At X a through-2 arc on Γ_Y excludes every other 2 witness on Γ_X off this diameter, and every position on Γ_X off this diameter is low. Also F_z near X lies in the closed disk of Y, by a true z arm through Y with a point strictly inside the disk of X. The pair 2z is robust at Y. At X, k3 and k4 are active, while 14 is not (it is robust). At generic positions on Γ_X the lists use just T∪{z}, T=134k, with at least two labels per slot. Opposite unions cannot contain all T or all 13kz, and cannot have size five, by §1.

Consider a radius q at a phase off the Y diameter (none of the six slot directions is on that diameter). Suppose q on negative offsets carries a pair covering half of T throughout a short interval, and −q on positive offsets carries its complementary pair throughout. It suffices that one side be full and the other cofinal. This supplies a **slit** in direction −Jq, as follows. For p=R_{−a}q and r=−R_b q on those two sides, the point p+r cannot carry any of T by its two transverse chords to interior carrying arcs. Thus it lies in F₂∪F_z. Varying the full-side angle and letting the other tend to zero, closure gives an entire arm of this union through X, tangent to −Jq.

Call a direction inward or outward according as it projects positively or negatively on Y. Our tangent lifts are strict. An outward slit gives a true 2 arm because z is locally confined to the inside of Γ_Y.

**No inward slit can coexist with a true 2 arm reaching strictly outside Γ_Y.** That arm would force F₂ near Y into the closed exterior of Γ_X. Take a nondegenerate continuum C in F₂∩F_z sufficiently near Y, avoiding Y (shorten by boundary bumping if necessary). Then every point of C is strictly outside Γ_X, since 2 is absent on the punctured circle there.

For the inward slit suppose p varies on the full side (interchange p,r if needed). Choose a fixed small positive a with p−q strictly inside Γ_Y. Take C so close that all its distances from p−q are less than one. For infinitely many distinct interior samples r tending to −q on the other side, the arc of sums as p varies from q to this fixed p lies in F₂∪F_z and goes from all distances to C greater than one to all less than one. On this arc no point can strictly straddle distance one on C, by nonstraddling in its own hue. Hence each arc contains a point at distance one from **every** point of C. Such a point is unique, since two distinct unit circles cannot share C. It would belong to the unit circles of infinitely many distinct r on Γ_X, forcing it to be X. This is impossible since C is strictly outside Γ_X. In particular, an inward and an outward slit cannot coexist.

## 3. The z classes

In generic charts on Γ_X call a slot marked if z occurs. Each chart has at least two marks. Otherwise four consecutive unmarked slots alternate exact complementary pairs of T, giving all T at opposite positions. Neighboring marks are impossible, so the classes are individual diameters (opposite marked slots) and the two parities (two or three marks of one parity).

At a change occurring off the exceptional phase through Y, all positions are low. Each switched slot, cofinally marked and unmarked, has just z and one unmarked pair, fixed whenever it is unmarked. Adjacent switched slots have complementary unmarked pairs, since the two low triples cannot share two labels on a full rim. Adjacent unmarked slots also have complementary pairs. A fixed neighboring block of two unmarked slots cannot change its pairs between cofinal charts at this phase: disjoint changes make a high site, and intersecting changes on one slot force the complementary change on the other, making two neighboring low triples sharing the two exchanged labels.

First no diameter class changes off the exceptional phase. Take an old diameter at 2,5 and write its word

                      A B Z C D Z,

where Z marks a slot, A,B complementary and C,D complementary. Opposite unmarked pairs always meet. Against another diameter, say 1,4, the new pairs at 2,5 must be A,C by adjacent switches. The new pairs at 3,0 must therefore be B,D by adjacency. Thus the old and new lists at the opposite slots 0 and 3 give opposite slits: A against B, C against D. This is impossible at a full-side change. For a new parity, choose even marks, exchanging the two blocks by a shift of three if needed. Both 0 and 4 cannot be marked, as the unmarked pair at 5 would have to avoid A and D, giving A=D contrary to the old opposite intersection. Thus after reflection take new marks 2,4. Then the new pair at 5 is C, hence the new pairs at 0,1 are D,C. This changes a fixed neighboring unmarked block (A≠D), impossible.

For clarity about the full-side condition: the diameter states are finite, including their pairs, and we need consider only full-side changes, obtained by extending an open generic state to its first endpoint toward another. The preceding fixed-block test rules out any change of the pairs with the same diameter as well. Thus if any diameter occurred in a connected open phase interval without exceptional positions, that entire interval would have one fixed diameter.

## 4. Parity changes without high positions

Consider a full-side change between opposite parities, again off the exceptional phase. Write slot indices modulo six. If three marks face three, all switch and the six fixed unmarked pairs alternate between two complementary choices. This gives three slits in directions spaced 120° apart, hence both inward and outward, impossible.

For an old double 2,4 against a new triple 1,3,5, the switched unmarked pairs at 1,3,5 are equal by their common adjacent switches. The old unmarked slot 0 complements the pair at 1 and must meet the one at 3, impossible. For two doubles with adjacent unmarked omissions take new marks 3,5; again 3 and 5 have the same pair by the switch at 4, giving the same contradiction at 0. Exchanging words, reflecting and shifting are harmless; where slits are needed the full side is on one or the other word.

The remaining doubles have opposite omissions, and the words read

                 A B Z L Z B       R Z A B A Z,

A,B complementary. This follows by adjacent switches and adjacent unmarked slots. At the two unchanged positions, L meets A and R meets B by opposition. Also L uses only B and one letter c of A, since the limit there is low, and likewise R uses A and one letter b of B. They are pairs: a triple would force opposite union T. Thus L is c and one letter of B, R is b and one letter of A. The letters b,c are fixed by the low limiting lists.

Write c′ for the other member of A and b′ for the other member of B. In the first word the two Z slots have exactly z c′ (they avoid B,L), and in the second word they have exactly z b′. The opposite union at 1,4 in the first word omits just c among T, and in the second just b. Neither c nor b can be 4 by the forbidden union 13kz. The pair bc is active at X: if its members are 3,k this is known. If c=1 then 4 is in B since A cannot be 14; L must therefore be 1b since L also cannot be 14. If b=1 use R instead.

These two descriptions cover all nearby generic samples, with the stated fixed memberships. Indeed slots 0,3 are locally unmarked by their low triples in T, so there are just these two marked patterns in the absence of diameters. If only cofinality rather than a full second side is available, take an interval of one state toward the other up to its first boundary. In the argument below we give a direct justification of the full second side rather than assume discrete changes.

## 5. The opposite lift

Take q at slot 1. Suppose the first word fills a negative side and the second is cofinal on the positive side, reversing the angular convention or exchanging the two opposite switches when needed. At q, b′ passes through; at −q, c′ passes through. These pairs of prescribed memberships apply even if the states interlace nearby.

When both words fill their respective sides, the old B opposite the new A gives a slit in the direction −Jq. The other lift +Jq has a true 2 arm. To see this, take a small angular sector there. The two through letters b′,c′ are absent by transverse brackets. Also z is absent: for a small vector of length ρ and angle Jq+δ the two intersections of its unit circle with Γ_X have offsets δ+arcsin(ρ/2) at q and δ−arcsin(ρ/2) at −q. At least one is strictly on its z side. Hence the whole punctured sector has just 2,b,c. Along a ray on the old angular side the opposite arcs leave only 2,c, and along a ray on the new side just 2,b. In a small punctured neighborhood b and c cannot meet off F₂ in this sector, since the local robust graph at such a point would require bc. Hence each path avoiding 2 has only b or only c. [Planar rectangle crossing, Part 9 §1](five-six-edges-9-square-diagonal.md), in annular sectors between the two rays therefore gives a 2 continuum joining radial levels; let the inner level decrease to zero with fixed outer level to get a true arm through X in this small sector.

It remains to justify the two full sides in case of interlacing. At any boundary with a full side, the old-versus-new comparison already gives a slit in one lift. If a reversed transition with a full side occurs arbitrarily near it, then we obtain nearby slits in both inward and outward directions, impossible by §2. Indeed with q indexed continuously in the small neighborhood the two fixed B,A assignments do not change, and reversing the angular order reverses the slit. If the cofinal new side were not full, such a reversed transition would exist: choose a new interval before a later old interval on that side and extend it toward the old interval until the first change. Thus the required full sides exist, with no finiteness assumption on the boundaries.

Now the true 2 arm in the +Jq sector and the slit at −Jq are incompatible. If the slit is outward it gives a true 2 arm outside Γ_Y while the first arm reaches inside, contrary to nonstraddling against Y. If the slit is inward use §2 directly. This excludes all parity changes off the exceptional phase.

## 6. Final shift

On the open 60° phase interval between successive exceptional phases the class must therefore be fixed, by the full-side boundary convention. In the local indexing of the original full position X=W₄ relative to Y, positions x₀,x₂ on Γ_X stay in the k34 neighborhoods on both sides of the exceptional phase. Thus z is absent from both positions. A diameter could only be 1,4 on each side, impossible since the fixed class shifts by one slot over 60°. A parity could only be odd on each side, equally impossible. This closes the three-edge path at the five-neighbor under the working component assumptions.