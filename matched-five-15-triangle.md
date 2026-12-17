# A triangle of three different five-lists: the next low primary

Working mathematical manuscript. Hand proof; not peer reviewed. Continue [the three alternatives](matched-five-alternatives.md), using the **same** component 𝒟. Assume outcomes 1 and 2 there fail:

* every matched vertex in 𝒟 is cyclic, i.e. has active graph a five-cycle;
* no edge in 𝒟 with both endpoints cyclic has a low primary carrying both private letters.

We consider the remaining alternative of a unit triangle of three pairwise different five-lists with a cyclic vertex in 𝒟. We will be allowed to replace this triangle within the fixed sample.

## 1. Selecting an exterior low primary

Around the cyclic vertex consider the six equally spaced unit neighbors including the other two vertices. Not all six can be high. Indeed the [fan, §2](neither-five-3-contact-fan.md) requires two chosen contact directions for each high antipodal pair, and these six directions would be distinct among only five chosen ones.

Take a maximal consecutive run of high neighbors containing the other two vertices. It has length two through five. For length two or three at least one end is an original different-list neighbor. For length four or five either end has a high antipode in the run and is therefore a five-site with list different from the center, by that same fan comparison. Take such a different-list end.

The edge from the center to this end belongs to 𝒟 by [Part 2 §1](matched-five-2-two-cycles.md), since the center is cyclic. Its common unit neighbor just outside the run is low, and the one on the inside is high. By Part 2 §2 both ends are cyclic. The low primary is single-private by assumption. The [primary table](neither-five-1-primaries.md) makes it a triple, contained in the list of exactly one endpoint, which we call its **owner**. [Part 10](matched-five-10-high.md) says that the high primary has a five-list different from both endpoints.

Normalize this new triangle with Y=0, X=e₀, U=e₆₀, V=e₃₀₀, so that its vertices are Y,X,V and its first exterior primary is U, owned by X. Use [Part 3](matched-five-3-single.md), [the middle return](matched-five-5-middle.md) and [Part 6](matched-five-6-middle-table.md):

                   S(Y)=abcdh,   S(X)=abcdk,    S(U)=kab,
                   S(V)=abcdhk minus m,       m∈abcd.

At X the robust order is k,c,b,a,d and active order k,a,c,d,b. The horizontal roles at Y and X toward one another are positive for a,d, negative for b,c. Toward U at Y, a is positive and b negative. Use degrees and simultaneous generic offsets as in Part 3, with yⱼ,xⱼ the lists at the respective translates by uⱼ=e_(60j+t). On the two whole short sides at zero, with s the sign selected there,
                   
           y₀(s)=ab,  y₀(−s) contains k,    y₁(s)=k,  y₁(−s)=ab,
           x₂(+)=ka,      x₂(−)=kb.

In particular at X, toward U of bearing 120°, a,b have role s and k has role −s. Every letter at X has two nonantipodal true contact directions by the fan. In testing a unit witness, some comparison is strict and all strict signs agree; at the witness the full support is confined to one closed radial side. At an activation approaching a witness the two roles there are opposite. A passage through the witness forbids even a tangent limiting direction at the center by comparison with two bracketing points of the arc.

## 2. The primary opposite U about its owner is low

Put S=X+V, the exterior primary of XV. This site is antipodal to U about X. The two tangent directions at X for this axis are 30° and 210°.

The chosen ab contact at X is vertical, by the opposite horizontal signs. The two contacts involving k cannot be tangent on the axis US, by the k passage at U. Of the remaining two contacts, bc can only be tangent at 30° by its horizontal sign and ad only at 210°.

For s negative neither is possible. The b comparison toward x₂(−) on Γ_X is negative near U, but 30° would project positively. Similarly a toward x₂(+) has negative comparison, whereas 210° would project positively. Here the strict roles near U persist by the strict true comparison at U.

For s positive, any such chosen tangent contact retained in both letters at S would give an exact pair arm on Γ_S at X by the fan. That arm, strictly exterior to the disk of U off X, contradicts the positive comparison toward U of its a or b. If S were high, some tangent contact would be retained in both letters: indeed each direction is a chosen contact or belongs to a gap whose common letter must be omitted at S. The letters used for these two tests are disjoint since each letter's direction arc has length less than 180°, and S misses at most one. This also explains why in the negative case no tangent contact already excludes a high S.

Thus S is low. Since the edge XV is in 𝒟 by cyclicity at X, [Part 2 §2](matched-five-2-two-cycles.md) makes V cyclic too. Hence S is also single-private. We have used only the original primary, the different five-list at V and the fixed assumptions, so this opposite-primary test can be applied again after renaming.

## 3. The roles used at the two new sites

At X the roles of a,b and k toward S, if retained, are −s and s respectively by opposition. Each of c,d also has role s there if retained: its true contact with k has strict comparison toward U by the passage. If s is negative, neither c nor d is retained at S, since then its contact with b or a would have to be tangent by the opposing comparisons toward U and S. These are exactly the impossible tangencies in §2.

At X the following table gives the roles toward V, of bearing 240°, whenever the letter occurs there:

| s | positive | negative |
|---|---|---|
| + | d,k | a,b,c |
| − | a,b,d | k,c |

Indeed a,b have a common vertical ray given by y₀(s), and k has the opposite vertical ray. For s positive use also the bc direction in [30°,90°] and the kd direction in (210°,270°], by the horizontal and U signs. For s negative use ad in [210°,270°] and kc in (30°,90°]. Only strict projections in this table are needed.
