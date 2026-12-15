# 7. Four corners and a branching obstruction

Part of [Equal four-label edges](equal-four-edges.md). Use [the local role tests](equal-four-6-roles.md), [contact tools](equal-four-1-contacts.md) and [thresholds](equal-four-3-sectors.md).

**Conclusions.** There is no 1×1 cell anywhere. At every dual pole with a high unit neighbor all cells are 2×1 up to reversal, and every low endpoint participates. With one high neighbor this means 2+1 ends versus 2+1, with the same exterior color repeated on the two diagonals. With two high neighbors at 0,a, one has 60<a<180; the primary A has two upper arcs and one lower, and B exactly one arc in each semicircle.

## 1. The second common unit neighbor

At a 2×2 cell with center x, suppose four low endpoints on Γₓ have types

                 p,p′:12k,       q,q′:34m

and are pairwise partnered across the two classes. In particular all four are robust triples, and angles to them are distinct even projectively: opposite types cannot be antipodal by the contact test, and opposite same-type radii would create antipodal poles of the other type, excluded by Part 1 §4. Translate x to zero, identifying points with their radius vectors.

By Part 1 §4, every endpoint has just three poles, all partial for its type. Thus each D_{pq}=p+q (and variants with primes) has exactly four labels and is a dual square. Its two active pairs have the form

                       αk | βm,   α∈12, β∈34.

Here k and m must occur by uniqueness of each prescribed partial pair. For fixed q the two choices of β at D_{pq},D_{p′q} differ. For fixed p the two choices of α at D_{pq},D_{pq′} differ.

Suppose that for fixed q the α choices **also** differ. Then the two poles D=D_{pq}, D′=D_{p′q} share exactly k,m. Besides those two, their lists comprise two private colors apiece, and jointly exhaust the six. Their second common unit neighbor besides q is

                            W_q=p+p′+q .

It is low since the poles have different four-lists. We claim W_q is a robust triple of one of the same two types 12k,34m.

Every label of D has a strict side restriction near W_q relative to Γ_D. For α,k the true arcs through D on Γ_q give opposing tangent rays parallel to Jp. Indeed Γ_q is covered by 1,2,k, just α,k available near D, and these colors split by the transverse Γ_p. Both must occur on opposite sides. Likewise β,m give opposite rays parallel to Jq on Γ_p. Their projections on W_q−D=p′ are nonzero. Nonstraddling gives the stated local restrictions, opposite within each active pair. The same applies at D′.

A singleton is impossible by the union of the two lists. A pair of private colors of the same pole is impossible by its robust cross edge. For every other pair, choose one color with a side restriction from a pole such that the remaining color belongs to the other pole. On the latter circle, the open side excluding the first color leaves a forbidden singleton. Thus three colors occur. A robust edge of one pole in this triple requires the third color to be absent at the other pole: otherwise it would be forced through on the first circle, impossible by transverse incidence. This excludes two private colors of one pole together and also excludes k,m together (use the pole opposite the one retaining the third color). It leaves one private color of each and one common color, which must form a missing edge with each private color. Thus the list is 12k or 34m.

For clarity such a triple is robust. Write c for the common color there, a,b for the two private colors. Orient local transverse coordinates s,t from the two circle distances so that c requires s,t≤0, a requires s≥0 and b requires t≥0. Then the three quadrants (−,−),(+,−),(−,+) are respectively pure c,a,b. This gives the two ca,cb arcs, and crossing the remaining positive quadrant by nested two-color annular rectangles gives a true ab contact through the junction.

If this difference of α choices holds for both fixed q and fixed q′, both W_q and W_{q′} must have type 12k. Indeed they are distinct, and neither is an original point: equality to a summand would require antipodes, while equality to the omitted vector would identify two nonzero sums of unit vectors without identical unordered pairs. A nonzero sum determines its two unit summands up to order. A new triple of type 12k partners its indicated q or q′ since |p+p′| is strictly between zero and two. One of type 34m partners **both** p,p′ by the same test. Thus a 34m result would give both p,p′ degree three and one of q,q′ degree three as well, or give p,p′ degree four. This violates Part 1 §§2,5. Consequently both new triples are 12k, q,q′ have degree three and p,p′ have degree two.

## 2. Effective signs

In the coordinates of Part 3 §1, x has the normalized high neighbor y=e(0°). Reduce all primary bearings modulo 180° into (0°,180°); all 12 bearings precede all 34 bearings, strictly for crossed partners. Let ε_p=1 if the k arm at p leaves in the positive-angular direction and −1 otherwise. Define the **effective sign** to be ε_p times the sign of the vertical coordinate of p, and similarly at the other endpoints.

At p the αk arm of Γ_{D_{pq}} points along σJq, σ∈{−1,1}. Its k ray and the k ray ε_p Jp on Γₓ must have the same strict projection sign on q′, since p+q′ retains k. Hence

                  σ=ε_p sign(det(p,q′) det(q,q′)).

The αk arm points to the inside of Γₓ precisely if σ det(p,q)>0. The inner label of 12 is 1 at an upper p and 2 at a lower p. Since the sign of det(p,q′) det(p,q) is independent of p by the projected order, α differs at the two poles for fixed q exactly when the two p effective signs are opposite. This works equally for fixed q′, and interchanging the two classes gives the same criterion on the other axis.

If the p signs differ, then p,p′ have degree two, q,q′ degree three, and W=p+p′+q is a third partner of q, by §1. At D=p+q the pair p,W has q as partner, and p has just q there since its other partner q′ uses the other pole p+q′. Thus this is a 2×1 cell, and similarly at D′=p′+q. Part 6 §5 implies that at q each of the lines along the pole directions p,p′ separates the other two directions, the third being −q. Equivalently

             det(p,q)det(p,p′)>0,    det(p′,q)det(p′,p)>0.

In particular q lies in the shorter arc from p to p′. The same holds for q′. This is impossible if q and q′ are on opposite open semicircles relative to the high diameter. Indeed all A bearings precede all B bearings modulo 180 in the thresholds coordinates, strictly for partnered pairs. Thus det(p,q) and det(p,q′) then have opposite signs. Interchanging the classes gives the symmetric statement.

In particular if both classes of a 2×2 straddle the high diameter (one point on each semicircle in each class), neither effective-sign pair can differ.

In particular the short sector a<60 of Part 6 §3 is impossible. Its two consecutive A ends on the same lower arc have opposite effective signs, whereas their two B partners straddle the high diameter.

## 3. No-difference cells force four 1×1 cells

When neither effective-sign pair differs, all four triples have degree two. In fact if q had degree three the third partner would have to be W=p+p′+q, using D,D′ as poles, since all unordered pairs of its three poles would be realized. At W these two poles retain the very same pair αk from A+k, by the determinant rule of §2. This contradicts uniqueness of a prescribed partial pole. The other triples work identically.

Thus for each of the four cross pairs its second pole is a dual pole and on that circle the pair forms a 1×1 cell. Neither end could have another partner there: each already has its two partners on the original circle and the two poles of any given pair are unique. The four second poles are distinct, since the nonzero sum of two unit vectors determines the two summands up to order. Each second pole is at distance <2 from the original one.

## 4. No 1×1: geometric capacity instead of local finiteness

By Part 6 any pole with a 1×1 cell has h=1. By the cluster count, its remaining cell is 2×2. In both repeated classes one endpoint is at the high cluster and one at the corresponding ordinary cluster (the ordinary clusters switch), so both straddle. By §§2–3 this pole therefore has four distinct successor poles with a 1×1. A successor can have **at most one predecessor**: it has only one such cell, whose pair determines the other pole uniquely.

These conditions would force at least 4ⁿ different sites within radius 2n of a fixed starting site: successors of different sites are disjoint, whether or not some paths return to earlier layers. We give a uniform quadratic upper bound.

At each site of this family there is a partner pair at distance ≤2sin(75°)<2. Indeed for the repeated A-class in cluster coordinates the upper A endpoint has bearing a in (0,60), the lower one a bearing 180+t with 0<t<120; their angular separation is >60. Of the distances from any one opposite endpoint to these two, not both can have angular separation >150, since that would put both repeated points within a 30° cap of its antipode.

Choose such an ordered pair for each site under consideration. Its two members lie within radius 2n+1 of the start. Partition the plane into half-open squares of side 1/100. Group the first members by their little square and their exact triple list. Within a group every first member partners every second member: the lists are complementary, precluding equality, and the distance is at most 2sin(75°)+√2/100<2. Thus by the partner bound at most three distinct members of each kind occur in a group. Each pair has just two poles, so a group gives at most 18 sites. There are only O((n+1)²) occupied square-list combinations. This contradicts the growth bound. No discreteness or uniform separation of the high locus was assumed.

This excludes all 1×1 cells. In particular §§2–3 now exclude any 2×2 cell with both classes straddling the high diameter.

## 5. One or two high neighbors

For h=1 the stated count is immediate: the two low-end multiplicities of each diagonal are 2+1, and repeating opposite exterior colors would give a 1×1.

Let h=2 and use the notation of Part 6 §4. First exclude homogeneous B endpoints, say both B+k. The B intervals would be [a,b] and [z,360], with lengths strictly below 60 by partnership, so z−b>120: for a≤120 use b<a+60 and z>300, and for a≥120 use b<180 and z>180+a. At least one A+m endpoint lies above, in (0,a), since otherwise the ordered three states A,k,m would give constant shift sign on this interval of length >60 with A at both ends. Another lies in (b,z), because the same comparison over length >120 with k at both ends is impossible (each end is adjacent to a true k exit). By the pole bound these are the only two A+m ends. The resulting 2×2 cell straddles on both sides, impossible.

With both B classes, A has two upper and one lower arc, with each of the two A classes straddling the high diameter. If B had three arcs, its extra arc would be entirely upper or entirely lower. Among its four low ends the effective signs would be three of one kind and one of the other: the upper B exit from the high-incident arc and lower B entry are both effective +, and the two ends of the extra arc contribute one of each sign. Since each B class has two ends, some B class would have differing effective signs. Its opposite A class straddles, contrary to §2. This leaves exactly two B intervals as claimed.
