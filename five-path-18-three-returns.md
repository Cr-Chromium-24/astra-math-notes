# Two double-private primaries: three returns at an unmatched center

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Local claim

Use [joint witnessed-triple preparation](witnessed-triple-preparation.md), including [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) terminality, in a component of the high unit graph with no four–five edge. Keep a component 𝒟 of different-five-list edges with neither private passage as in [Part 15 §1](five-path-15-middle.md). Do **not** assume (D). A primary is double-private if its list contains both letters private to the two ends. Assume instead that:

* every matched vertex of 𝒟 has a spanning active path;
* whenever an edge of 𝒟 has a low double-private primary, its other primary is low and double-private too.

**Claim.** At every edge of 𝒟 with a low double-private primary both ends are matched, and hence both have spanning active paths.

Here matched means having two disjoint active edges. The proof uses just the [deficient switch argument, §§1–3](neither-five-2-deficiency.md) and the supply of genuine sectors in [Part 1](five-path-1-projection.md), together with [the primary lists](neither-five-1-primaries.md) and [the basic comparisons](equal-four-1-contacts.md).

## 2. The three switches

Suppose Y=0 is an unmatched endpoint, missing k. Write Wⱼ=e_(60j) in degrees with indices modulo six, and take X₀=W₀ as the other end. At W₁ and W₅ are low double-private primaries, so they are sender switches on Γ_Y with three-letter lists containing k. Both are deficient since Y is unmatched.

Thus the other flanks X₂=W₂ and X₄=W₄ are of order five by the deficient switch argument. Indeed the specified flank X₀ omits one member of the switched pair, so the other flank is high and omits the other member. The two new edges YX₂,YX₄ lie in the same 𝒟: each shares a low primary with YX₀ and that primary carries both new private letters, barring either passage by transversality.

It follows that W₃ too is a low double-private primary and a deficient switch, between X₂ and X₄ on Γ_Y. For each even index j let iⱼ be the letter missing at Xⱼ. For each consecutive pair of these three flanks the two omissions must be distinct by deficiency and the intermediate list is

                         S(Wⱼ₊₁) = k iⱼ iⱼ₊₂.

In particular the three letters i₀,i₂,i₄ are distinct. Write c,d for the other two letters in S(Y). Each flank Xⱼ is matched by the disjoint mate at a deficient switch's two flanks, proved in §3 of the deficient switch argument.

Take simultaneous generic offsets with uⱼ=e_(60j+t), yⱼ=S(Y+uⱼ). By deficiency, at each odd position there are whole generic sides of sending k and not sending; on each side the two neighboring statuses are opposite to that position. Hence the odd positions all send on the same side, which we can take negative by reflecting and reindexing.

## 3. The three returns

For t negative and sufficiently small and j even,

                  yⱼ contains iⱼ₊₂ and iⱼ₋₂, but not k,
                  S(Xⱼ₊₂+uⱼ) = k iⱼ.

For the first assertion use the two covers at Y from the neighboring deficient switches and the omission of iⱼ near Xⱼ. For the second, the slot approaches Wⱼ₊₁, avoiding iⱼ₊₂ by its column with yⱼ. Neither remaining letter can be a singleton against Xⱼ₊₂.

Thus by the same disjoint-column rule the returns

                            Wⱼ₊₃ + uⱼ

use only c,d. Indeed the three centers Y,Xⱼ₊₂,Wⱼ₊₃ are pairwise at unit distance. The returns approach Y; this two-letter coverage extends by closure on their short arcs. Each arc off Y goes strictly toward exactly one of the three flanks and strictly away from the others, with the three choices different. Its tangent at Y is −J Wⱼ, where J is positive quarter-turn, pointing toward Xⱼ₋₂ and away from Xⱼ₊₂. For the last comparison use |uⱼ−2Wⱼ|>1 off zero.

At each flank at least one of c,d has a genuine sector by its spanning path, so has a strict true comparison to Y. It cannot point toward Y, since the resulting radial restriction would leave only the other letter on **both** arcs going away from that flank. Those two arms of the other letter through Y would strictly straddle a flank witnessing it. Hence the chosen strict comparison points away from Y. This forces the other letter on the one arc going toward that flank.

Doing this at all three flanks supplies one actual letter-arm on each return. Two of the three use the same letter, again straddling a flank that witnesses it. This contradiction proves the claim. No pole count, selection of cyclic flanks or simultaneous occurrence outside 𝒟 is needed.