# Endpoint- and midpoint-private P5 versus a strict five: no two low primaries

Working mathematical manuscript prepared with GPT-6.2 Astra Ultra. Independently checked in a separate review; not peer reviewed.

## Scope

In one fixed ordinary/binary/witnessed-triple terminal dense-open proper six-hue sample, fix a high unit component containing no four–five edge. Let YX be a retained, different-list five–five unit edge. At Y the exact active graph is a–h–d–b–c; its private hue p is replaced by k at X. Assume X is independently strict (exact robust pentagon, exact active four-vertex path plus isolate, true contact fan, and nontrapped hue components). If p=a (endpoint) or p=d (midpoint), the two common equilateral primaries **cannot both be low**. Path reversal covers p=c also. This proof does not use any both-high or mixed-primary exclusion.

## Actual contacts and menus

Use Y=0, X=e₀, U=e₆₀, V=e₃₀₀. The signed rim words y,x,u,v have slots C+Rₜe₆₀ⱼ for C=Y,X,U,V and j=0,…,5, with small simultaneous generic positive or negative offset t. Such offsets are dense open on each side. Membership forced at generic offsets extends to the corresponding closed-support arcs by density. A list occurring in a candidate word, in contrast, is not claimed to occur in the sample.

The Y-side geometric inputs are from [the near-end two-low proof, §1](p5-near-end-vs-strict-two-low-exclusion-v2.md), up to its private-hue-dependent statement about the ab cut. They depend only on the active P5, not on which hue is omitted at X: the matched-five Hamiltonian theorem leaves the possible robust pentagon a–b–h–c–d–a and optional chord ac. The full limiting arcs of all five hues have length less than 180°, and a,h,b,c are attached through pure sectors. In particular ab,hb,hc are true common continua **through** Y: the two short arcs in each pair overlap across an end, each leaves the other, and every third full arc avoids that overlap, because it is disjoint from at least one of the pair. The binary crossing in a slightly enlarged sector gives an attached continuum, not only cofinal robust contact. This uses neither a true d component nor a claim that every robust pair of Y is true.

The [strict one-ended cut lemma](strict-one-ended-retained-cuts-disjoint-v1.md) yields the nonconstant shared roles ρ from X, with whole nearby Y support confined to the matching side of Γ_X. The one or two actual X→Y cut pairs are disjoint and among the shared Y activations. Consequently the possibilities are a: {hd}, {bd}, {bc}, {hd,bc}; d: {ah}, {bc}, {ah,bc}, with every phase assignment. At Y each of the **shared** true ab,hb,hc pairs split by ρ lies on Γ_X through Y: their attached components, already confined at Y by X, have strict opposite roles and their common continuum gives a local one-sided arm there. No third hue masks these pairs in the allowable Y graph, so each is an actual exact receiving arm, activating at X. If two such cuts share a color their exact arms cannot be on the same side, and opposite sides would give antipodal full directions in that color; hence they are disjoint too. Their phases may be enumerated and the necessary two-point tangent consistency rule applied: for the same hue on two opposing-center cuts the role is inside for opposite signs and outside for equal signs. If another shared cut at Y is possible, no test here requires it to be absent. For a,h,b,c only, the attached Y component reflects its strict ρ-role back as whole support confinement at X.

The [low-primary table](neither-five-1-primaries.md), with required activations at X, gives the same low lists as in [the mixed proof](p5-end-midpoint-vs-strict-no-mixed-v1.md), independently of that proof's enumeration or outcome. If both primaries are X-owned singles (include k but not p), their lists must repeat by the degree-two bound at k, which is forbidden by [the repeated-single theorem](five-path-3-repeated.md) for any spanning P5 at Y. No repeated double-private or Y-owned list is skipped.

## Checked four-rim reductions

Use exactly the core constraints of the near-end two-low proof, §§1–2, updated as above for which X→Y and Y→X cuts are installed. No deletion-sector pruning or exterior-arm pruning is needed **in** the signed-word elimination. For clarity:
* Each low center gets strict X roles on its X-retained hues and, separately, true Y roles only on its retained a,h,b,c. Vary the X partition and also the Y partition when its retained hues are all attached. Otherwise there is a void side, or a pure side in the parent's sole missing hue contradicted on the transverse other-parent rim. A split true pair in a low triple is impossible by its robust-triple property; the test uses all X robust pairs, but only ab,hb,hc at Y. Actual forward and reverse cut bearings set retained roles at both primary sites as in the near-end proof.
* For both signs, near each named site restrict to its palette, and near X and Y test each pair in a candidate list against the exact X robust graph or the **maximum** allowable Y robust graph respectively. On Γ_Y generic words are senders or exact active pairs. On Γ_X we allow central triples in addition to senders and exact active pairs. The slots y₀ and x₃ use the actual cuts and tangent comparisons of §1 of the two-low predecessor. On a phase with no forward cut at y₀, its central exact pair can meet the opposite-phase X cut only at X's isolate (whose full arc is not assumed short); on a phase with no installed reverse cut at x₃, its central nonsender cannot contain a hue from the opposite installed Y cut (all Y full arcs are short). When both cuts are installed on opposite sides of a slot, neither exception is used.
* The primary-center near slots y₁,x₂,y₅,x₄ use the applicable X and known Y roles, with relative inside/outside signs exactly as in the predecessor. The slots u₄,v₂ approaching Y use inherited whole confinement from X, while u₅,v₁ approaching X use only whole confinement justified by the four attached hues at Y. Each low rim requires a complementary hue throughout. Same-slot disjointness across unit-separated centers and adjacent-slot disjointness on each rim are simultaneous at t. At Y and X, the union of central hues at opposite slots is at most three. Iteratively intersect all surviving lists at each slot to get compulsory arcs; geometric true-arm signs and complete per-sign word support remove impossible lists. They cannot remove any actual generic word. No such arc is inferred merely from a hue occurring in one candidate word.

The [standalone ES2022 replay](p5-end-midpoint-vs-strict-no-two-low-v1.js) counts both signs before, and after, the opposite-rim and actual-arm filters:

| Private hue and forward cut set | Role menus | Both preliminary signed words | After bounds and propagation |
|---|---:|---:|---:|
| a, bc | 64 | 4 | 0 |
| a, hd | 128 | 4 | 0 |
| a, bd | 240 | 2 | 0 |
| a, bc and hd | 16 | 0 | 0 |
| d, bc | 172 | 16 | 8 |
| d, ah | 172 | 16 | 8 |
| d, ah and bc | 72 | 0 | 0 |

The endpoint case is therefore exhausted. Each of the sixteen midpoint menus normalizes by planar reflection in YX and/or reversal of the named P5 (a↔c, h↔b, d and k fixed). In the normalized frame X→Y is bc on y₀⁻, Y→X is hc on x₃⁺, ρ's positive subset is c, the X isolate is a, and the X robust cycle is a–h–b–c–k–a. Each U,V has list hdk or bdk, independently as far as these necessary menus go. This gives four representatives, with no assertion of realization. The script checks the final proof on **all sixteen original** menus by transforming both the slot and the hue data.

## The forbidden exact four in all midpoint menus

In the normalized frame put F=X+V. For either U list, write S(V)={w,d,k} with w∈{h,b}, and let s be the other hue of {h,b}. In every surviving menu, **all** generic lists at x₅⁻ contain d, at v₀⁻ contain a, and at x₅⁺ contain s,k. These three branches tend to F. Thus S(F) contains a,d,s,k by closedness. The program asserts these intersections of the final domains, not just membership in some candidate list.

At X the true c arms y₀⁻ and v₁⁺ have bearings 270° and 150°, respectively, and each arm lies entirely in F_c along the short closed-support segment to X, since c is compulsory on each indicated signed slot. Relative to F−X=e₃₀₀ their projections are strictly positive and negative. Their union through X is connected and distances to F strictly straddle one. Thus F lacks c. At V, the w arms y₅⁺ and x₄⁻ have bearings 30° and 150° relative to F−V=e₀, again with strictly opposite projections. Their connected straddle similarly excludes w at F. The replay checks the limiting coordinates of all seven tested slots and the strict distance signs.

These four presences and two absences fix S(F) exactly at order four. But F is unit-separated from the exact order-five X and hence would be in the same high component via a four–five edge. This is forbidden. The contradiction exhausts the midpoint menus too.

In combination with the separately proved endpoint/midpoint mixed and both-high exclusions, these two private positions cannot occur at **such** a retained P5/strict unequal-five edge. No conclusion about the near-end private mixed branch, a nonstrict neighbor, an edge outside the stated component hypotheses, or the full plane problem follows.