# An unmatched endpoint at a low double-private primary: the two flanks

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Scope

Use one [witnessed-triple terminal sample](witnessed-triple-preparation.md), including the [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) rules. In a component of the unit graph on high sites (at least four closed support labels) with no four–five edge, consider the retained graph of different-five-list unit edges with neither private passage, as in [the primary table](neither-five-1-primaries.md). Fix a connected component 𝒟 of this graph containing an edge. We assume only the following additional restriction:

> Every matched vertex of 𝒟 has a spanning active path.

An active pair of a center's own labels occurs as the exact list on an open arc of its unit circle; matched means two disjoint active pairs. A private passage would be an endpoint's exclusive label covering an arc through that endpoint on the unit circle of the other. A primary is either common unit neighbor. A low double-private primary carries both exclusive labels and one shared letter.

Suppose some edge of 𝒟 has such a primary D and an unmatched endpoint Y. The other primary is unrestricted. We derive a short list of possible returns in this note and exclude them in [the continuation](five-spanning-deficient-returns.md).

## 2. Two spanning flanks

In degrees let Y=0, X,D,T,Z,M,V be the six successive vectors e_(60j), j=0,…,5. By [the deficient switch argument, §§1–3](neither-five-2-deficiency.md) we may take

                 S(Y)=ad+R,   S(X)=kd+R,    S(T)=ka+R,
                 S(D)=adk,    |R|=3.

Indeed D is a low switch for the letter k missing at Y, with switched pair ad having no disjoint active mate at Y. One flank is the given other endpoint. The deficient switch argument gives two five-flanks omitting different members of ad, matched at both. Both edges YX,YT are in this same 𝒟, since each has both its private letters at D and so has transverse witnesses barring their passage. Therefore X,T have spanning paths. We reflect if needed to put the ad status on positive offsets; this may exchange which flank was given. In particular we do not assume that V rather than Z is high.

Use small generic offsets t, with uⱼ=e_(60j+t), and yⱼ, xⱼ, wⱼ, gⱼ the lists at the translates by uⱼ of Y,X,T,D respectively. These lists are locally constant along the traces, low, disjoint at unit translates and at adjacent positions of a row. Use [the row conventions, §1](five-fork-4-repeated.md), including the bound three on the number of central labels in the union of two opposite slots of any five-center, not just a matched one. Generic offsets form a dense open set; (+),(−) mean the whole sufficiently short generic side unless cofinality is specified. Cofinal means occurring arbitrarily close to zero. Membership throughout a generic interval extends by closure.

From deficiency we have coverage of Γ_Y by a,d,k. The robust triple D gives [complementary coverage](equal-four-1-contacts.md) of Γ_D by R. The short sides supplied by the deficient switch argument are

| slot | (+) | (−) |
|---|---|---|
| y₁ | ad | k |
| x₂ | contains a | dk |
| w₀ | contains d | ak |
| y₀ | contains k | contains d, no k |
| y₂ | contains k | contains a, no k |

At either spanning flank use the [path projections](five-path-1-projection.md) and [nonsender theorem](five-path-2-triples.md). The shortest closed arcs Iᵢ spanning the full limiting secants of each label there have lengths below 180°, and on each interior activating radius the two partners' arcs have strictly opposite projection signs. If the path is closed, take a path containing the relevant active edge. Punctured lists sufficiently near a flank are independent in its active graph; each nonmiddle label has a genuine sector. A nonmiddle position in any spanning path suffices. A true direction uses the component through the point, while a full direction does not require attachment.

At y₀(−) exact pairs occur cofinally. Otherwise every such generic list would be an independent triple of the path at X, hence one fixed triple, since five consecutive vertices admit just one independent triple. By closure and the punctured order bound this gives a constant triple arm through to X, contained in S(Y) since k is absent. This contradicts [the triple-arm lemma, §2](five-spanning-triple-arm.md). Likewise at y₂(−). Thus at Y there are active pairs dr and ar′ with r,r′ in R. Since Y is unmatched we have r=r′. Write

               R={r,b,c}.    The active graph at Y is exactly ad, dr, ar.

Indeed no other edge could meet all three. Both dr and ar are cofinal in the two indicated negative slots. In particular at X the full arcs of d,r contain 270°, and at T those of a,r contain 30°. The k arcs contain 90° at X and 210° at T.

## 3. The positive returns

At D the a arm x₂(+) has tangent 210°, pointing toward Y, and the d arm w₀(+) has tangent 90°, pointing away. Hence at Y all full directions of a have weakly positive projection on D, and those of d weakly negative, by [radial comparison](equal-four-1-contacts.md). Thus x₃(+) approaching Y with tangent 270° cannot send a; w₅(+) with tangent 30° cannot send d. Both are therefore exact active pairs at their own centers. They avoid the active pairs dr,ar respectively by [the active-pair corollary](prepared-triple-rule.md) near Y. Write

              P=x₃(+) in {db,dc,rb,rc,bc},
              Q=w₅(+) in {ab,ac,rb,rc,bc}.

For simultaneous positive offsets the following table gives forced information, allowing exchange of b,c. A single letter in a g column denotes the compulsory member of R; extras outside R are not excluded.

| P | y₃ | g₃ | Q | y₅ | g₅ |
|---|---|---|---|---|---|
| db | ar | c | ab | dr | c |
| rb | ad | c | rb | ad | c |
| bc | ad | r | bc | ad | r |

Indeed both y₃,y₅ are nonsenders by the adjacent y₂,y₀. At P=db the y₃ list avoids db and must leave a member of R for g₃, so it is a pair involving a, necessarily ar. For P=rb or bc, only ad can spare the remaining R label. The Q column is the same argument. The returns g₃,g₅ tend respectively to T,X with tangent directions 270°,30°.

**P must be bc throughout the sufficiently short positive side.** Suppose for instance P=db or rb cofinally. Then I_c at T contains 270°, which projects strictly positively toward Y (bearing 300°). So neither Q=ac nor Q=rc occurs sufficiently near zero: the other letter of either pair has 30° in its full arc at T, also projecting positively on u₅ for t>0. Consequently **all** nearby Q contain b. This gives a true b direction 30° at Y, strictly toward X. Thus at X every full b direction projects weakly positively toward Y. But in P=db or rb the other letter has 270° in its full arc at X, projecting positively on u₃ for t>0. Hence all full b directions at X must also have weakly negative projection toward Y, by the limits of these activations.

The only tangent permitted by this last negative sign on u₃ is 90°. Thus I_b at X would be the singleton 90°. It cannot meet I_d or I_r there since both contain 270°. Since b is activated, it needs two robust neighbors, so both k and c must be robust with b. Thus P=bc cannot occur. If dc or rc occurs cofinally, the same argument with b,c exchanged would give a second singleton arc I_c at X, impossible since every nonmiddle label has a genuine sector.

Consequently b occurs throughout P and throughout Q on the sufficiently short positive generic side. This supplies a whole b arm at Y on Γ_X of tangent 270°, as well as the true b direction 30° toward X. Now the tangent 90° at X is impossible by the comparison of [the triple-arm proof, §1](five-spanning-triple-arm.md), which for this step only needs one arm. Indeed genuine b points approaching X in that direction are strictly nearer than one to Y by the closed disk restriction and strictly farther than one from a fixed sufficiently short point on that b arm. This contradicts nonstraddling, finishing the proof that P=bc.

## 4. Consequences

We thus have the following actual arms or directions:

* At Y the pair bc has true direction 270°, from x₃(+). In particular all full b,c directions at T have weakly negative projection toward Y since 270° points away from T at Y.
* The list y₃(+) is ad and r has true direction 270° at T from g₃(+), giving weakly positive projection toward T for all full r directions at Y.
* The slot y₄(+) sends, since it avoids ad and Γ_Y is covered by adk. Thus x₄(+) misses k, and it avoids bc by adjacency to P. The pair dr cannot be active at X by the cofinal negative y₀ lists near X. So x₄(+) sends a. Its tangent at V is 330°, pointing strictly away from Y. Hence at Y all full a directions have weakly negative projection toward V as well as weakly positive projection toward D, i.e. they lie in [30°,150°].

Finally **Q cannot be constantly bc on this short generic side**. Otherwise both b,c have true direction 30° at Y toward X. Thus their full arcs at X both project weakly positively toward Y. At the P=bc activations on u₃ for t>0, one of the two arcs must have strictly negative projection. This requires a singleton 90° arc: any strictly positive projection toward Y survives for sufficiently small t and the opposite tangent 270° has positive projection on u₃. But with this singleton arc the activated member cannot be robust with d or r by their 270° directions, or with its active partner. This contradicts the robust degree bound.