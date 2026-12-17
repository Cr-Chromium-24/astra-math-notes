# Exclusion of opposite singles sharing a letter with two spanning active paths

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

**Theorem.** The edge in [Part 9](five-path-9-opposite.md) is impossible. Thus with those fixed sample and component hypotheses and a spanning active path at each end, two low primaries carrying opposite single private letters cannot have exactly one letter in common.

Use [Part 10](five-path-10-low-rim.md), [Part 11](five-path-11-events.md) and [Part 12](five-path-12-synchronize.md). Recall

               Y=0:abcdh,     X=e₀:abcdk,
               U=e₆₀:kab,     V=e₃₀₀:hac,
               Y: d-b-a-h-c,  X: d-c-a-k-b.

The two paths may have their closing edges. The simultaneous change occurs at t=τ strictly between 0° and 60°, with B=D=B′=D′=τ. Write

             Rⱼ=Y+e_(60j+τ),    R′ⱼ=X+e_(60j+τ).

Thus R₁,R₄,R′₁,R′₄ are the four middle sites W⁺,W⁻,T⁺,T⁻ of Part 12. Left and right refer to sufficiently near generic parameters on either side of τ. In particular the right records in each middle column are cross, so both Y middle slots carry h on the right. Also R₀,R₃ lack h,c by Part 12 §1 and are low.

## 1. Four high sites

Suppose all four middle sites are high. Then

                     S(R₄)=abchk,      S(R′₄)=abdhk.

The low primary R₃ of YR₄ must be kab. Indeed [the primary table, §§2–3](neither-five-1-primaries.md) applies also without first checking passages at this edge. Sole private d would require both b,c as mates at Y and c is absent. Both private letters could give only the robust kbd, barred by Part 10 (1). Sole k requires the shared active pair ab as h,c are absent.

Consequently Γ_(R₃) near R₄ is covered by h,c: the triple kab at R₃ is robust and R₄ lacks d. From R₄ the arm of that circle tangent to

                              e_(210°+τ)

goes strictly outside the disk of Y, since R₄ has bearing 240°+τ. The c direction 270° at Y points toward R₄, so by [radial comparison](equal-four-1-contacts.md) this arm must carry h. Its tangent projects strictly negatively on e₀. Yet the right h arm at R₄ on Γ_Y has tangent e_(330°+τ), projecting strictly positively there. These two arms through R₄ contradict nonstraddling against the h witness R′₄.

## 2. Full sites and two low sites

Now W=R₁ and R′₄ are full. The two low sites T=R′₁ and R₄ both have list hka by the low-counterpart test in Part 12 §2 (the ack alternative would require a absent at W; exchange for R₄). Hence the right records in columns 1 and 4 are respectively (hc,ka) and (ha,kb). On the left both Y middle slots send k and both X middle slots send h: for W and R′₄ this follows from Part 12 §1, and at each low site the other ordinary choices require a missing label.

Thus y₀,y₃ are both nonsending on the left, so ab or bd; likewise x₀,x₃ are ac or cd. At R₀ the letter b cannot pass on Γ_Y against the full W. Therefore y₀ sends cofinally on the right since h,c are locally absent. This makes R₀ a low switch with list kab: kbd is barred by Part 10 (1). Here and below use only [the low-switch proof, first paragraph of §3](equal-five-edges-1-rules.md), also spelled out in [the switch clarification](matched-five-7a-switch.md). The pair is robust by its arcs. For the missing label with one pair member use their cofinal arcs if present, otherwise shift a short arc between the two statuses to the unit circle of a nearby genuine point of the other member at the center, forcing a binary crossing.

By exchange R′₃ has hac. In particular x₃ is ac on the left and y₃ must then be bd. On the right y₃ cannot send cofinally, as that would give the prohibited low switch kbd. It cannot be ab either by its neighbor y₄=ha. So **b and d pass through R₃ on Γ_Y**. Both are absent at R₂ by transversality.

Consequently R₂ is low. The left y₂ is a nonsender by y₁ sending there, and hence must be ha or hc since b,d are absent. Thus h must be omitted cofinally on the right against the full W. This forces sending k there, at least cofinally. Hence

                 S(R₀)=kab,     S(R₂)=kha or khc,     S(T)=hka.

## 3. A direction at the full site

For clarity we give the short three-sign test of [the cyclic-row proof, §§3–4](matched-five-9-F-end.md) here with our labels. On Γ_W at each Rⱼ for j=0,2 both members of its pair other than k must be omitted cofinally, by their transverse witness Y. All three labels belong to W and no singleton is possible, so W activates k with each of these two pair members on arcs arbitrarily near Rⱼ. Similarly at T both k,a have the transverse witness X, giving activations hk,ha. Since the active degree of k at full W is at most three by the [ordinary robust degree requirement](nonfull-edge-preparation.md), R₂ cannot be khc. Thus W activates ka arbitrarily near both R₀,R₂ and ha arbitrarily near T.

The left k and right h arms at W on Γ_Y have true directions 330°+τ and 150°+τ respectively. The bearings from W to R₀,R₂,T are 300°+τ, 180°+τ and 0°. The k ray projects strictly positively on the first radius and negatively on the second; the h ray projects strictly negatively on the third. By the [one-arm comparison, §1](equal-five-edges-1-rules.md) on interior radii of the indicated exact activations, then taking limits, every limiting a direction v at W satisfies

              v·e_(300°+τ) ≤ 0,     v·e_(180°+τ) ≥ 0,     v·e₀ ≥ 0.

The first two put v in [90°+τ,210°+τ], strictly in the open left half-plane, contrary to the third. Such a direction exists since W is full. This exhausts Part 12.

Neither disjoint primary lists nor a pair of primaries of a different type is addressed by this theorem.