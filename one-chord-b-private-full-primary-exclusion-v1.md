# A full primary cannot occur in the one-chord b-private chart

*AI-assisted research note for the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508). The argument and the companion finite replay were independently checked; the result is not peer reviewed. The hypotheses concern a fixed prepared chart, not arbitrary six-colourings of the plane.*

Use one fixed ordinary/binary/witnessed-triple terminal sample and a high unit component without a four–five edge. Let YX be a retained unequal-five unit edge. At Y the complete active graph is the path a–h–b–c plus the isolate d, and the complete robust graph is d–h–c–a–b–d plus da. The other site X is strict (exact robust pentagon and exact active three-edge path plus isolate, with its true fan) and its list is Y's with **b replaced by k**. Then **neither equilateral primary of YX is full**. This proof takes neither the two-low nor the nonrepeated-strict-primary result as input. It does not exclude any exact-five primary.

Suppose P is full. Reflect if needed and put Y=0, X=e₀, P=e₆₀, with e_j denoting the vector of bearing j degrees. Write V=e₃₀₀ for the other primary, at this point without any order hypothesis. Superscript phases below refer to simultaneous angular offsets t from the six multiples of 60°; $y_j,x_j,p_j$ denote the resulting lists on the rims of Y,X,P.

## 1. Role and arm inputs, with only one genuine Y-origin comparison

At X each of its four colors retained by Y has a true nontrapped component. Write ρ_i for its strict role toward Y, inside positive, outside negative. By ordinary nonstraddling the **whole** support of that color near Y is on the corresponding closed side of Γ_X. The [one-ended retained cut argument](strict-one-ended-retained-cuts-disjoint-v1.md) gives the unique actual cut ah: otherwise if all shared roles agreed b would pass, and any cut on the shared strict pentagon path must be exact and active at Y, whose only shared activation is ah. Write s for the phase sign of its exact arm at X on Γ_Y (tangent $s e_{90}$). The opposite near-X branch sends k; a generic nonsender is exact by [triangle-free no masking](triangle-free-robust-rim-no-masking-v1.md) and can only be ah, but ah contains an active hue at X whose full arc is short, so it cannot occur cofinally on both antipodal tangent branches.

The shared robust cycle at Y is a–c–h–d–a. If an edge of it crosses the ρ partition, the two full closed sides at Y pin a nondegenerate common continuum to Γ_X. All these crossed edges except possible da are active at X: a generic third label on their arc would make a robust triangle at Y by closedness, and the only such triangle is abd. Do **not** force the crossing da to be unmasked. No true common continuum at Y is inferred.

For every actual interior ah radius on the strict arm near X, [active-pair deletion](active-pair-deletion.md) at Y gives a real genuine c sector (the remaining components are {c} and {b,d}). Of the two actual perturbed perpendiculars it is on the side required by ρ_c. Its limiting vertical sign is $-sρ_c$: the positive perpendicular to a radius with signed small angle of sign s has horizontal projection of sign −s. The genuine sector points attach to Y along their short rays; hence this is a true limiting direction, and at P=e₆₀ it gives strict comparison sign $-sρ_c$. Nonstraddling places the whole c support near P on that side of Γ_Y. We use **no** other Y-origin role at P, and no reciprocal confinement near X from X's components alone.

Let τ be the strict X component roles toward full P for its five hues. They confine the full support at P relative to Γ_X. By [the retaining-cut theorem](strict-edge-retaining-primary-matching-v3.md), two disjoint exact X-origin cuts occur on Γ_P at X; Y is a transverse unit witness at P for b, the hue omitted by X, so the retaining-cut exception is barred. They are exactly the robust edges crossing τ. Both τ_a and τ_h equal s by the actual ah ray at X and $e_{90}·(P-X)>0$. The two X-origin cuts at P have tangent $e_{30}$ on positive phase and $e_{210}$ on negative phase at X. Each includes a color other than k, so its orientation is fixed by the ρ role of every such color: $e_{30}$ projects negatively toward Y from X and $e_{210}$ positively.

## 2. Necessary finite rows and replay

Require every generic list to have size 1–3, by the ordinary generic rim rules and absence of high intervals. In a five-center row a list omitting its missing hue cannot be a singleton, and a two-letter one must be active at the center. Allow all central triples in that initial domain. A full center has no generic singleton. Impose disjointness on neighboring slots within each row and on corresponding slots across each of the three unit edges. Their unit chords are transverse at sufficiently small generic nonzero offsets (avoid the finitely many parallelisms). No opposite-union cap or four-row completion is needed.

Besides the orientation and profile tests in §1, the complete list filters are:

- **Near X on Γ_Y, slot y₀.** Exact ah on s; otherwise a k-sender compatible with the local triangle-free robust graph at X and with b absent.
- **Near Y on Γ_X, slot x₃.** Only Y's palette and its local robust pairs are available on generic arcs. A b-sender is permitted. A nonsender is exact on the shared square (no shared triangle and no singleton) and active at X. Its pair must cross ρ: if it were on one side only, an exact pair point would have a whole ball admitting only those two hues, leaving the other open side empty.
- **Near Y on Γ_P, slot p₄.** Only Y's palette and locally robust pairs, with b free and other hues selected by ρ. The tangent for positive phase is $e_{330}$, projecting positively toward X; for negative it is the opposite. Thus a shared hue on this branch must have ρ equal to the phase sign. This is the main near-Y restriction of the full-center row, not an assumed Y fan.
- **Near X on Γ_P, slot p₅.** Fix the actual exact X-origin cut for the phase of that arm, oriented as in §1.
- **Near P on Γ_Y, slot y₁.** The approach tangent $e_{150}$ for positive t projects negatively toward X from P. Every X hue in this list must therefore have τ opposite to the phase sign.
- **Near P on Γ_X, slot x₂.** The approach tangent $e_{210}$ at positive phase projects positively toward Y from P. If c occurs, its full Y-origin role $-sρ_c$ must equal the phase sign. Also use the [endpoint tangent comparison](strict-edge-retaining-primary-matching-v3.md) §2 for each actual cut at X on Γ_P. If hue i on the cut has inside role τ_i=+, at P it can approach on the Γ_X tangent pointing in the direction of that actual cut at X; if outside, it can approach only on the reverse tangent. Thus for a cut of phase ε (direction $εe_{30}$ at X), its hue i near P in x₂ is allowed only if $-\operatorname{sign}(t)=τ_i ε$. These are full direction exclusions from comparisons with a fixed actual short subarm, not a claim of attachment at P.

The [dependency-free verifier](one-chord-b-private-full-primary-exclusion-v1.js) enumerates exact X robust pentagons and complementary active P4s, all role assignments, all orientations consistent with those roles, and the two phase tableaux independently with the same fixed profile. Its buckets AA, AH, HA, HH classify the ρ roles of c,d relative to a or h. The four entries per bucket count original profile/roles, oriented full-primary comparisons, those admitting positive phase, and those admitting both. The exact counts are

```
AA [8,32,9,0]    AH [6,36,8,1]
HA [2,12,2,0]    HH [12,48,18,0]
```

They count **necessary** symbolic profiles, not realizations. The single remaining profile has X robust cycle a–h–d–k–c–a, active path a–k–h–c with isolate d, ρ-positive hues h,d and τ-positive hues d,k. Its ah arm has s negative. Its incoming oriented X cuts at P are hd for negative phase and ck for positive. Forced lists by replay are

```
negative phase: x₁ ∈ {hc, acd, hcd},  y₅ = bc;
positive phase: x₄ = ak.
```

The listed universality is verified by fixing each allowed domain value in turn and checking all necessary completions. Any sufficiently near generic sample of a real profile would be one such completion. No statement of geometric sufficiency is used.

## 3. One unit column excludes the remaining profile

By closedness the negative y₅ and positive x₄ samples approaching **V** put c and a respectively in S(V). We do not need to determine V's other labels. At X the actual ah arm has direction $e_{270}$, which projects strictly toward V (bearing 240° from X); its a component therefore has a strict inside comparison to V. The actual ck arm on Γ_P has direction $e_{30}$, projecting strictly away from V; the c component has a strict outside comparison. Since V itself is a witness for a and c, nonstraddling puts the respective **true components through X** wholly on those opposite closed sides of Γ_V. The fixed true common ac continuum of the strict pentagon at X lies in both components, so a nontrivial part through X is pinned to Γ_V. This reasoning concerns those components, not all detached support near X.

Both a and c have ρ negative and Y retains both. Thus their true components at X lie outside the open disk of Y, excluding the Γ_V tangent $e_{150}$ (strictly toward Y) and fixing the surviving tangent $e_{330}$. On Γ_V the point X has radius $X-V=e_{60}$, so this is the **negative** short branch of its slot 1. Triangle-free no masking at X makes the short cut exact ac at generic points. In particular V+$e_{60+t}$ carries c for all sufficiently small negative generic t. The replay makes X+$e_{60+t}$ carry c too. They form a unit column (X and V are unit adjacent); for t≠0 its chord is transverse to these rim arcs. This contradicts generic closed-list disjointness.

The one symbolic full profile is therefore impossible. The other possible high-primary order, exactly five, remains outside this exclusion.
