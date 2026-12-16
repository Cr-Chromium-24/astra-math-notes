# A four-cycle at a separated five-center forces a cusp

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use [the prepared, edgeless hypotheses and the five-center comparisons](edgeless-five-ends.md), [the four-site and path exclusions](edgeless-four-wall.md) and [the pentagon exclusions](edgeless-pentagon.md). Thus no point has order four, and at a point C=0 of order five the only remaining exact active graph is the four-cycle

                         01, 12, 23, 30

with isolated central label d and missing hue k. We exclude this last case. Use degrees for angles, J for the positive quarter-turn, and Γ_p for the unit circle of p.

## 1. Pair states

Write ā for the unique edge of the cycle disjoint from edge a. Use the four closed pair states U_a and exterior state K from the five-center comparisons. Take six slots xⱼ at angular positions θ+60j, j modulo six. Generic angles have locally constant full lists and state memberships at all slots, and are dense open. In a generic word choose any state at each slot. Neighbors carry disjoint labels, so neighboring pairs are complementary. Opposite pairs intersect. K does not coexist with pair states at generic positions.

Write N for a point in K and a pair state, T for a point in two pair states. Their lists are respectively an edge with k, or three cycle labels. There are at most two states anywhere. At T the shared label of the two edges has a through-arc because locally only these states are available. Here are comparisons for neighboring slots in pair states at **any** angle.

* Without a T, the pairs are complementary, by a through-pair if present and otherwise by the outside-central comparison at two N's.
* Two T's cannot neighbor each other: their all-central triples would share at least two labels, contrary to complementary coverage in the five-center comparisons §2.
* A T cannot neighbor a through-pair, which would meet its triple. If it neighbors an N, one of its edges is complementary to the N pair: otherwise its triple contains both labels of the N pair, again impossible by complementary coverage.

We use the [exchange rule, §1](edgeless-pentagon.md): a one-sided a-state arc at x with angular sign σ and the ā state at −x give an actual one-sided d-arc through C with limiting secant σJx.

## 2. Opposite K's are impossible generically

Suppose a generic word, after rotation, is

                         (K,a,ā,K,b,b̄).

Its pair choices are unique since each has a neighboring pair and the complement is unique. The edges a,b share a label h. Group the two pair states containing h as one class, the other two as another, with K the third class. Each class carries a fixed hue, and there are no triple class meetings. The same two classes cannot meet twice at spacing 60: for K use the outside-central comparison, and for the two other classes use the adjacent T exclusion.

Apply the lifted-grid chamber argument of [entry, §2](equal-four-2-entry.md) on sufficiently fine generic grids of step 60/N. All lifted 60° differences lie in one chamber {3L+1,3L+2} by the no-swap test just checked. Any fine grid meets the displayed open pattern, whose class sequence is a three-letter cycle repeated twice. Thus at that hexagon the six differences are identical, by their equal residues. Their sum around any grid hexagon is the same, namely the total lifted change around the grid. Each difference must therefore attain that same extreme of the chamber. In particular every grid hexagon has precisely two opposite K's. As any different generic pattern would persist on an interval, this holds at every generic angle.

The finitely many closures of generic-word loci cover the circle. At a meeting of two closures with identical K slots the words agree: changing either of two complementary neighbors would change both, giving adjacent T's or impossible disjoint pairs at a slot. Nor can three different placements of the K's meet: all six slots would be N, forcing alternation of complementary pairs and contradicting the opposite-pair rule in a limiting word. Some meeting of different words occurs by rotation and connectedness. In its neighborhood only those two words occur generically. There is an open interval of one word ending at such a meeting: both occur on open sets nearby, so take a component of the complement of the second closure with endpoint in it in this neighborhood. All the first word's states hold throughout that interval by closure.

Take the displayed word first and reverse angular numbering if necessary so that K moves to slots 1 and 4. The adjacent N tests at 0,1 and 3,4 force the next word to be

                         (ā,K,b,b̄,K,a).

Slots 2,5 are both T at the meeting: b=a would instead require disjoint pair states to meet. At 2,5 the actual first-word arcs have opposite complementary states in the second word. The exchange rule gives opposite d-secants through C. Thus every d witness must be parallel to x₂ by nonstraddling, yet both x₂,x₅ are T points missing d. This contradicts [preparation, §3](nonfull-edge-preparation.md).

## 3. The two opposite T's

At a generic angle there are at least two K slots: five successive pair slots would alternate complements, violating the opposite-pair rule. With neither adjacent nor opposite K's, all K's have a single parity. Call the other parity dominant. Let Pᵢ be the closure of the generic angles with dominant parity i. Both closed sets occur by rotation; they cover and meet. Generic angles persist locally in one exclusive region. Both exclusive regions accumulate at each meeting by definition of the closures.

At a meeting all six slots have pair states. By approximation from either side at least two slots in each parity are N. Thus at most one T occurs per parity, and two such must be opposite. In fact both occur. Suppose one parity i has no T there. In a neighborhood its slots have fixed possible pair states. Choose an interval of dominant parity i ending at a meeting in this neighborhood, by taking a component of the complement of the other closed set as before. The three fixed pair states hold throughout.

At this endpoint all three slots of parity i have the same pair a. This follows by alternation at the five or six positions not T. Each opposite slot includes the pair ā, even at a possible T by the N comparison. The three exchange arcs for d give equally spaced limiting secants through C with projections of both strict signs on any witness, impossible.

Now take such a one-sided dominant interval ending at a meeting. Rotate and reflect as needed so the endpoint has θ=0, the interval is just before it, its dominant parity even, and the opposite T slots are x₀=(1,0) and x₃=(−1,0). Slots 1,2,4,5 have fixed possible pair states near it, from their N lists. Slot 3 has no K near the endpoint, so on the interval its generic pair is complementary to those at 2 and 4. Thus 2,4 have the same ā, and 3 has a preceding a-arc. The endpoint pairs at 1,5 are then both a and the T at 0 includes ā. But a preceding generic pair at 0 cannot be ā by opposition to 3, so the other pair of this T has an actual preceding arc. Relabel so a=01, ā=23 and that other pair is 12. Thus

                         S(x₀)=123,     S(x₃)=012 or 013.

Slots 2,4 have preceding ā-arcs opposite a at 5,1. The exchange rule supplies d-arcs through C with limiting bearings 30°,150°.

## 4. The lower cusp

Put h(t)=1−√(1−t²). Take the cusp

                   z=(s,−t),   0<t≤δ,   −h(t)≤s≤h(t)

for a sufficiently small fixed δ>0. The right boundary is on Γ_{x₀}, the left on Γ_{x₃}. Except possibly on the right boundary the labels 1,2 are excluded. Indeed the equation

                   s cos α−t sin α=(s²+t²)/2

has a transverse solution on the preceding 12-arc at a small negative α: the difference is negative at zero, positive at −2t since |s|≤t²/2+O(t⁴), with derivative strictly negative throughout. On the right boundary 2 is still excluded by its through-arc at x₀ against the transverse witness z if 2 were present there.

Thus 0,3,d cover the cusp, by closure on the right boundary. Labels 0 and 3 cannot coexist: they form an active pair, so by the [prepared triple rule, corollary](prepared-triple-rule.md) any such point sufficiently near C has at least four supports, hence at least five since order four is excluded. But both k and 2 are absent. The right boundary is covered by 0,d by complementary coverage at x₀; the left by 3,d by complementary coverage at x₃ and absence of 2.

Truncate to η≤t≤δ with 0<η<δ. Apply the [closed rectangle crossing, §1](equal-four-1-contacts.md) to the two closed unions F₃∪F_d and F₀∪F_d on this topological rectangle. Their intersection there is just F_d. Thus a d-continuum joins the levels η,δ. A Hausdorff limit as η decreases to zero gives a nondegenerate d-continuum through C with limiting secant of bearing 270° by h(t)=O(t²). Together with the d-arcs of §3 its three directions give strictly positive and negative projections against any witness of d, impossible by nonstraddling.

No order-five site remains under the stated hypotheses.