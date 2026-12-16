# A mixed pair of low primaries: the detached common outsider

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand argument; not peer reviewed.

Use the fixed sample, assumptions and notation of [the mixed-edge result](one-active-ab-mixed-edge.md) and [Part 1 §§1–3](one-active-ab-1-q-frame.md). In particular Y=0 has list P∪Q with P its sole active pair; X=e₀ is full; U=e₆₀ has list kP; V=e₃₀₀ is low with both outsiders k,m. Assume m passes through V on Γ_X. Thus k passes through U by [Part 5](one-active-ab-5-common-passage.md). Keep xⱼ=X+e_{60j+t}, yⱼ=Y+e_{60j+t}, Wⱼ=e_{60j}.

**Claim.** At X there is no nontrivial connected subset of F_k containing X. In other words the component through X of this closed support is a singleton. This does not restrict all limiting directions of detached k pieces to satisfy any sign rule.

## 1. The two choices next to X on Γ_Y

By Part 1 §3 the pair P passes through W₄ on Γ_Y, so V lacks either P member. At X both k links to P and km are active; k has just the two members of Q as its robust neighbors. At generic small offsets y₅ needs at least one outsider, and y₀ can never include both. Nor can y₀ include k and all of P, since that would give robust pairs near X forbidden by the k activations.

In fact k is absent at all sufficiently close generic y₀ positions. Otherwise take an open interval of generic k membership, using a component of the interior of the closure of the generic k state to continue it. A one-sided k arc reaching X is impossible by the opposite strict sign conclusion of the mixed-edge result (its ray is vertical). Thus one can take a punctured end of a k arc arbitrarily close to X. At such an end P or m occurs cofinally on other generic samples by the central-only test, since k is not there generically on those samples.

If the end is low, a P change requires kP there with no m. A P interval ending against k gives a robust kP triple by the low switch test of [the primary rules, §2](dual-four-six-1-rules.md), contrary to local nonrobustness of both k links. More explicitly near this end the generic states carry either P without k or k without the whole of P, so we can take an interior endpoint of a P interval abutting cofinal k in this low neighborhood. At a change to m instead, y₅ at the same end contains both outsiders, since on nearby generic samples it must take the other outsider. This is impossible at adjacent low sites carrying both outsiders; y₅ stays low near V.

A high end must be full, as it carries k and is adjacent to Y. Rotate the same edge about Y to this full end X′. The two primaries stay low near U,V, respectively. They are a kP single near U and a double near V by their available labels. At X′ the active degree of k is again saturated by P and m. Hence m passes through the new double on Γ_{X′}: a failure would require an exact link of k with the optional third letter in Q. Part 5 and the mixed-edge result now apply to Y,X′. But the given k arc on Γ_Y reaches X′, giving the forbidden opposite strict signs in this frame too. This finishes the endpoint proof.

Thus y₀ always carries P or m generically, possibly with extras. P is cofinal since m cannot pass through X on Γ_Y against V. In particular P is robust and not active at X.

## 2. A hypothetical true k direction

Suppose k has a true ray at X. We use the true-arm nonstraddling and activation rules of Part 1 §2. Its direction cannot be tangent to e₁₂₀ because k passes through U. Multiply all displacement directions at X,Y by a common sign σ=±1 so that this ray, of normalized angle α, projects positively on e₁₂₀. Do not change t or the radius vectors. The mixed-edge result gives

                         150 ≤ α < 210.

Write Dᵢ for normalized limiting directions of the entire closed support at X, and D_P for the union for the two members. The cofinal k links at U imply D_P⊂[210,390]. Thus the y₀ arm giving normalized angle 90 has m throughout by §1. This true m ray and the km activations toward V then give D_k⊂[150,330].

Some g in Q has a true normalized ray at 150 at X. Indeed if k passes through V, the k,m tangent gaps and the exclusion of P give a whole sector there admitting only Q. This sector is pure upon shrinking it: the P passage at W₄ leaves two opposite sectors at Y admitting only Q, so by [binary projection, §4](full-six-edges-1-rules.md) all common Q continua near X lie on Γ_Y. Thus off that circle no point sufficiently near X admitting only Q can have both labels, by connectedness of its robust graph. If k does not pass through V, then V has a third letter q in Q, with mq cofinal on Γ_X as well as km. The low full-rim shift makes V a robust triple. Hence Γ_V near X is covered by P and the remaining Q letter g, and the arm at normalized 150 has only g among these.

In either case let Q=qg. The g ray at X puts all g near Y on the normalized right to first order by nonstraddling. But the tangent sectors at Y from the P passage at W₄ include the normalized 150 direction, so q has a true ray there. Consequently D_q is in the closed right semicircle. By robustness of kq we obtain

                          D_k ∩ D_q ∩ [270,330] ≠ ∅.

It follows that neither P member can have a true ray of nonzero projection on e₁₂₀ at X. Such a ray would have negative projection, forcing all k directions to have nonnegative projection on e₁₂₀ in the limit of their cofinal activations with that member near U. This contradicts the displayed intersection.

If α>150, the true k ray has positive projection on e₂₄₀; thus D_m⊂[330,510] by cofinal km at V. On the y₀ side at normalized 270 only P is possible by §1, a forbidden pair of true rays. Hence α=150.

## 3. The tangent exception

Since α=150, k cannot pass through V, and in the notation above V=qkm with mq cofinal. The true m ray at 90 and the cofinal mq links toward V now give

                          D_q ⊂ [270,330].

On sufficiently small **positive t**, x₄ cannot be km: the true k,m rays 150,90 both project negatively on e_{240+t}. Thus x₄ contains m,q, possibly k too. By [the exact-Q exclusion](one-active-ab-1-q-frame.md) and local nonrobustness of P at Y, x₃ must be jg with a member j of P. At x₂ this forces ki for the other member i. At any such jg activation the true g ray 150 forces all j directions to have strictly negative projection on e_{180+t}; hence D_j lies in the closed right semicircle for either choice occurring cofinally (discard noncofinal choices).

If x₅ carries g, consider the two tangent sectors at X from the opposite slots x₂,x₅, about normalized 30+t and 210+t. The letters k,i,g are barred by these slots. The q directions miss both, and j misses the former by D_P⊂[210,390], the latter by the right semicircle. Only m remains for both sectors, impossible by nonstraddling against V. Therefore x₅ lacks g.

It already lacks m,q by x₄. It must therefore have k since P cannot be an exact pair on Γ_X by §1. This forces m in y₅ (which needs an outsider) and hence P in y₀, throughout sufficiently small positive t. This gives true vertical P rays at X, impossible by §2.

Any nontrivial connected k subset through X would have at least one limiting direction, so this proves the claim.