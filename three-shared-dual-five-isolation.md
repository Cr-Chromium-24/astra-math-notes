# A dual four-neighbor isolates a five-site

Working mathematical manuscript. Hand proof.

Fix one dense-open six-hue sample terminal for [ordinary preparation](nonfull-edge-preparation.md). Lists are the closed supports, and H_m denotes the sites with at least m supported letters. As in [the radial split](three-shared-dual-split.md), assume (T3) all unit edges in H_4 share at most three labels, and (R4) no unit edge sharing three labels admits a cofinal entry by open exact central-pair intervals from a four-site endpoint. A dual four-site has two active pairs, that is, each pair is the exact list on a nonempty open interval of its unit circle.

**Theorem.** If a five-site O has a dual four-site X at unit distance, O is isolated in H_4. More precisely the four distinct letters i,k,d,e described below satisfy
[
 (F_i\cap F_k)\cap B(O,r)=(F_d\cap F_e)\cap B(O,r)=\{O\}
]
for some r>0. In particular every nonisolated five-site (nonisolated in H_4) has only singly active four-sites among its high unit neighbors. This conclusion is pointwise conditional: no existence of either kind of five-site is asserted.

## 1. An elementary local contact test

Suppose A,B are unit neighbors retaining hues a,b at both. At B suppose there is a connected a-arm giving a strict distance comparison to A, a connected b-arm giving the opposite strict comparison, and a one-sided arc of the unit circle centered at A, starting at B, throughout which both hues occur. Then F_a and F_b intersect near A only at A.

Write Γ_C for the unit circle of C. By [nonstraddling](equal-four-1-contacts.md), the two strict comparisons along arms through B put the full hues near A on opposite closed sides of Γ_B. Fix comparison points on the respective arms. Any other candidate z sufficiently near A must therefore lie on Γ_B, and the two fixed comparisons persist against z by strictness. The initial tangent of the common one-sided arc at B is perpendicular to A−B. For z on Γ_B, close to but different from A, it is not perpendicular to z−B. Take a sufficiently short initial subarc. It has points strictly nearer to z than one or points strictly farther away than one, with the same choice for both hues. For one of the hues this is opposite its fixed comparison. Joining the subarc to the corresponding arm through B gives a connected set strictly straddling the unit distance to z, impossible.

## 2. Two disjoint isolated contacts

By counting and (T3), the overlap of O and X is exactly three. Use [dual sides](three-shared-dual-sides.md) to name S(O)=ijkde, S(X)=ijkq with activations ij,kq. The known one-sided exact ik arc of Γ_O at X furnishes the common arc of §1. The actual i and k sectors at X give opposite strict comparisons toward O by that same source, §2. Hence ik occurs simultaneously near O only at O.

By [the two-single exclusion](three-shared-dual-singles.md) one common unit tip Y retains d,e. It is low by [the five-site high-triangle theorem](three-shared-five-emitter.md). If it has a third letter r, then r is at X, for the palette is just ijkqde. All four letters of X have actual monochromatic sectors: for the letter in either active pair choose an interior activation radius of the other pair nonparallel to Y−X. One of the two perpendicular tangent sectors carries r and has nonzero projection toward Y, by [the local dual-sector test, §1](two-shared-dual-entry.md). Consequently r near Y is confined to one closed radial side of Γ_X. The circle Γ_O crosses Γ_X transversely at Y. Hence one punctured arm of Γ_O at Y omits r. If Y has no third letter the same conclusion that only d,e are admitted holds on both arms. Since d,e are both central to O neither can be a singleton on Γ_O. There is thus an actual common de arm there, not merely a subsequence.

In particular de is active at O, so [the radial split and propagation, §§2–3](three-shared-dual-split.md) apply. Near Y on Γ_X there are d,e arms through Y on opposite tangent rays. Their projections toward O are strictly opposite, since the two circles intersect transversely. Applying §1 with B=Y now isolates the pair de at O. Neither the letter at the other tip nor any five-emitter no-entry assumption was used.

Shrink a neighborhood of O to admit only its five letters. At every other point in it at most one of i,k and at most one of d,e occurs. Even counting j this gives order at most three. Finally a high neighbor of a five-site under (T3) must have order four by counting; any four-site has at least one activation by [four-site activation](three-shared-active-entry.md), and its activations form a matching. Thus a nonisolated five-site has no dual neighbor and all its high neighbors are singly active as claimed. There is no claim of any particular high neighbor, nor that isolated high sites cannot occur.

*AI-assisted research (GPT-6.2/6.3 Astra), independently checked; not peer reviewed. This is a local result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), not a proof of the plane’s chromatic number.*
