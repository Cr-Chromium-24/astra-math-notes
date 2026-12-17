# Two low primaries when mixed doubles are unavailable

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Exact change of hypotheses

Use the [joint terminal sample](witnessed-triple-preparation.md), including [binary](binary-component-preparation.md) and [ordinary](nonfull-edge-preparation.md) terminals. In a high unit component without four–five edges take a component 𝒟 of the retained different-five-list edges with neither private passage, as in [the primary alternatives](five-path-primary-alternatives.md). Adopt these two hypotheses:

* Every matched vertex of 𝒟 has a spanning active path, possibly closed to a cycle.
* No edge of 𝒟 has one high primary and one low double-private primary.

We allow mixed edges with a single-private low primary, and edges with two high primaries. In particular the global no-high-primary premise of [Part 19](five-path-19-repeated-double.md) through [Part 22](five-path-22-one-split.md) is **not** available.

**Claim.** On any edge of 𝒟 with two low primaries, the lists there are disjoint or both double-private. In the latter case the third letters are different, and at neither endpoint do those third letters have split signs toward their respective primaries. That is, at Y for low primaries U=hka and V=hkc, where Y owns h and the other endpoint X owns k, the weak sign on the full direction arc of a toward U equals that on the full direction arc of c toward V. The projections use rays based at Y. The same holds at X. A sign here is fixed by a limit of strict activation tests, not by assuming the middle vertex of a path has a genuine sector.

By [the two-end result, §4](five-spanning-deficient-returns.md) both endpoints of each edge with **at least one** low primary have spanning paths, in this same 𝒟. With two low primaries the first three bullets of [the primary alternatives proof](five-path-primary-alternatives.md) apply directly: [Part 3](five-path-3-repeated.md) excludes repeated singles; [Parts 4](five-path-4-mixed-hub.md) through [8](five-path-8-mixed-cycle.md) exclude one single with one double; [Parts 9](five-path-9-opposite.md) through [13](five-path-13-overlap.md) exclude opposite singles sharing one letter, and sharing two violates the active pentagon. These arguments on the given edge do not assume anything about other edges' primary orders. Thus the first assertion follows.

In particular **an edge of 𝒟 with a low double-private primary always has two low double-private primaries**. This is the replacement premise for rotations. We check its sufficiency in detail.

## 2. Repeated third letter

Use the frame of [Part 19](five-path-19-repeated-double.md) with Y=0, X=e₀, U=e₆₀, V=e₃₀₀, L=e₁₂₀, Z=e₁₈₀, M=e₂₄₀ (degrees), and lists abcdh,abcdk at Y,X and hka at both U,V. The first comparison of Part 19 §1 uses just these lists and the two spanning paths. In §2 the only demand on a different edge is at a high L or M: YL or YM is in 𝒟 and U or V contains both of its private letters a,k. Consequently Z is a low triple carrying a,k as required. The returns in §§3–4 use just this fact and the first comparison on repeated lists. We therefore have the conclusion of Part 19: neither h at Y nor k at X can have strict true comparisons toward both U and V.

Now use [Part 20](five-path-20-horizontal.md). Its §1 applies as given. In §2 through the proof that M is high the argument is unchanged. **Replace the last inference at high M as follows.** There S(M)=acdhk, the edge YM is in 𝒟, its primary V=hka is single-private owned by M, and Z carries k. A low Z would have to be disjoint from V by §1 above, impossible. If Z is high, apply [the pin result](five-spanning-single-pins.md) to the mixed edge directed Y→M, rotating the angular frame by 240°. Its low primary is V, so the two switched letters at Y are h,a. The pin result gives h a true direction at Y of bearing 240°+30° or 240°+210°, i.e. 270° or 90°. This compares strictly toward **both original** U,V, contrary to Part 19 as just reinstated. This use of the pin result requires only the spanning assumption at matched sites, not the second hypothesis above.

This excludes the negative-sign case of Part 20. Its §§3–4 concern only the given edge and the supported-interface rule in the sample, so the exclusion of repeated third letters follows. We do not use its concluding existence corollary.

## 3. Split signs

In [Part 21](five-path-21-two-split.md) use the distinct lists U=hka and V=hkc. Its §§1–3 work at the two ends of the given edge. In §4 the only additional primary-order tests occur on YL with primary U, private letters a,k, and on YM with primary V, private letters c,k. Whenever one of these flanks is taken high, the corresponding edge lies in 𝒟 and has the indicated low double-private primary. Thus the other primary Z is a low double with a different third letter, exactly as used in §4. The exclusion of two split ends follows.

In [Part 22](five-path-22-one-split.md) the equal-end comparison in §1 is on the edge itself. The high flank in §2 gives XN in 𝒟 with low double-private U and private letters a,h. Thus R is a low double with a different third letter. In §3 the reapplication at XN is legitimate by the same rules, including the preceding two-split exclusion. Finally XT is in 𝒟 with low double-private R and private letters b,h; its other primary V must carry both too, the contradiction there. This proves the claim. No later two-equal-end argument or disjoint-edge iteration is needed.