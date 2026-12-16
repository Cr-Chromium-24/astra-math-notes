# Square at X: the full switch and diagonal deletion

Working mathematical manuscript. Hand proof; not peer reviewed. Continue with [Part 19](unequal-five-19-diagonal.md), including the **component assumptions** from [Part 15 §2](unequal-five-15-orientation.md). We use the first comparisons of [Five–six, Part 11 §§1–3](five-six-edges-11-square-saturation.md), then a shorter contradiction by the terminal deletion rule. No classification of graphs at five-sites beyond [Part 17](unequal-five-17-matching.md) is used.

Recall the four-cycle at X, with diagonals A=kg, B=ad and isolated z=r. Sender means h-bearing on Γ_X. Take an interior parity boundary with the fewest full positions; there is at least one by Part 19. All sufficiently nearby parity boundaries have exactly the same full indices, by minimality and closedness. Fix one such index. By extending a generic interval of its parity toward the other class up to a first end, we can and do choose a nearby boundary with that parity on a whole generic side.

Translate X to the vector origin, rotate and number with that full position W₀, and write Wⱼ=e_(60j), uⱼ=R_t Wⱼ, xⱼ=S(uⱼ) with t now a small offset. Thus even parity has a whole generic side. Positions 1 and 5 are low switches with intersecting cross pairs P,Q respectively. Write P′,Q′ for their complementary pairs within A+B. On every even sample x₁=P, x₅=Q. We denote a list at a translate directly by its point when clear.

## 1. The compulsory return

If P=Q then x₂,x₄ both send on all even samples: otherwise a complementary cross pair would oppose P. At 2 we have either a low switch with P′, or a full position. In the former case the [slit comparison, §4](equal-five-edges-1-rules.md) on the opposite 5,2 gives a true z tangent at X for index 5 with the side's sign. In the latter W₂+u₅ near X avoids h,P and cannot carry P′ together on a generic arc by nonrobustness at X. Thus z is compulsory, giving the very same tangent. In both cases index 1 similarly supplies a true z tangent by comparison with 4. The two straddle the full witness W₀. So P,Q are distinct; the same argument applies at any even full position.

Write P=cp,Q=cq with c,m in one diagonal, p,q in the other. Every even sample has x₀ sending: a nonsender there could not complement both P and Q. If 2,4 both send, then W₀+u₂=P and W₀+u₄=Q since each is near the respective low flank and avoids h. If just 2 of them sends then x₄=Q′, x₃=Q by adjacency of nonsenders, and W₀+u₂=P. Reflect for just 4. Thus in every case W₀+u₃ near X avoids h and both pairs P,Q by adjacency or column. It must have exactly

                              W₀+u₃ = zm.

In particular zm is active at W₀. The whole even side supplies a true m ray at X with bearing 270 or 90, according to the sign of the offsets.

## 2. No further even full position

Suppose W₂ is full. Its flanks are low, so x₃ on the even side is a fixed cross pair R. It avoids m by §1 and hence is P or Q. Equality to P gives equal flanks at W₂, already impossible. If R=Q the calculation of §1 at W₂ yields zm again on the same whole side, now returning to X at index 5. The two true m rays at X for indices 3 and 5 straddle W₄. This site does have m: if x₄ is cofinally nonsending on the even side it carries Q′ there. Otherwise W₄ is full or a low switch with Q′, since the odd samples do not send there and W₅ is a switch. This rules out W₂ full, and reflection rules out W₄ full.

## 3. Both internal slots send cofinally

Suppose 4 never sends sufficiently near this boundary. Every even sample then sends at 0,2, giving x₁=P, x₃=Q, x₄=Q′. The opposite P,Q′ share their A mark, so p,q belong to A, with p=k by the two-shared-letter bound of [Part 14](unequal-five-14-quadratic.md) (p=g would give g and both B letters). In particular q=g.

Their tangent sectors at X are covered by q,z: together, P and Q′ occupy k and both B letters. Therefore **qz is nonrobust at every unit neighbor of X**. Indeed choose two different lines through X in the opposite sectors transverse to the neighbor's circle at X. As in Part 17 §2, every sufficiently nearby nondegenerate common qz continuum would project to a constant crossing on each line, placing it on Γ_X by uniqueness of the circle. But no arc there carries z with an A member by Part 19 §1.

Position 2 is a low switch with pair P′, by §2 and the switched neighbor at 1. If 3 sends cofinally it must be full: a low switch with Q cannot be next to P′, sharing q. But then 4 would be a switched flank as well, impossible. Thus the only odd sender set near this boundary is 1,5. On those samples x₂=P′ forces x₃=P and x₄=P′. Hence 4 changes between P′ and Q′, which have different A marks. By Part 19 §2 the site W₄ must have S (it is not full by §2), and A activates there by Part 19 §1.

At W₄ the activated q thus has only the two B letters available as robust neighbors: the other A letter is barred by activation, and z by the preceding projection. It must have both. Yet Q=cq activates there as well. Indeed on the even samples W₄+u₀ near W₅ lacks h by x₀, forcing Q against W₄. This is a contradiction, and reflection handles 2 never sending.

## 4. Deletion at the full site

Since 2 and 4 both send cofinally, both P and Q activate at W₀ by the translates in §1. By the low flank comparison of Part 17 §3 the three pairs hc,hp,hq are active at W₀ as well. Also A activates there by Part 19 §1.

If c belongs to A, then its active neighbors at W₀ include h,p,q,m, exceeding the bound three. Otherwise p,q constitute A. Now all six pairs among h,c,p,q are active at W₀, and the remaining pair zm is active there by §1. Delete zm. The induced robust graph on h,c,p,q has four isolated vertices, since all its pairs are active. This contradicts the [two-sector deletion rule](active-pair-deletion.md), in force in this same sample by [the terminal preparation, §3](nonfull-edge-preparation.md).

This excludes the square case. Together with [the path exclusion](unequal-five-18-path.md), it contradicts the component assumptions in the presence of an unequal five–five edge. It does not assert that a given such edge lacks a private passage when other unequal edges with neither passage are allowed.