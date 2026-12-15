# 8. Two singleton graphs: matching the common-letter gates

Part of [Full-six edges](full-six-edges.md). Continue [Part 7 §5](full-six-edges-7-singleton-stars.md). Suppose E_X={de}, E_Y={df} with four low shoulders. Use gate cores a,b,c,g at X₄,Y₅,X₂,Y₁ as in [Part 5](full-six-edges-5-gates.md). Their compulsory letters are denoted by λ with the corresponding subscript (positions understood).

## 1. The nonshared letter occurs at a shoulder in each row

By the two singleton locks, any mixed X₀ uses only c or a as its core, assigned by its shoulder at X to exactly one partner d or e. The same holds on the Y row. No exact i f occurs near Y on Γ_X and no exact i e near X on Γ_Y by Part 6 §1.

Claim: if i d is active at X then X₀ cannot use i ef cofinally. In such a choice the primary omissions are A=C=i, so X₂ and X₄ have only the possibilities de and i d (a triple would have opposite union of size five). If one is i d it forces B=i or D=i. In that case any Y₃ choice omitting f would be exact i d, impossible as robust at X. So X₃ cannot carry f by the same-column comparison with Y₃. Nor can it carry d or i. It needs e by the opposite union bound with i ef. Consequently X₂ and X₄ must both be i d. Now Y₃, with B=D=i, cannot carry e by the same column as X₃, cannot contain df since that and X₃ together would contain all exterior labels, and cannot be i d. Only i f remains. But that activation at Y is impossible with i ef on X₀ cofinally, hence a robust i f at Y.

Thus both X₂ and X₄ are pure de whenever X₀ uses i ef. Follow one such open interval until an endpoint still close to zero where another generic choice accumulates. An endpoint exists since the three primary omissions all occur cofinally. The X₀ slot there is high: any other generic choice must either contain d or use another core with ef, since i e and i f are not active at X. At this full site both neighboring primary slots are triples. Thus both pure shoulders give one-sided translated f arms at X with opposite horizontal signs by Part 5 §1, a contradiction.

Consequently d, which cannot be through at Y, must be omitted on a mixed core assigned to e at X. The analogous assertion at Y gives a core assigned to f. Thus every row has a shoulder with compulsory letter different from d.

The two shoulder letters in each row are either different (call the row variable) or both equal the nonshared exterior (call it flat). We prove neither row variable.

## 2. A shared-letter gate must match

Suppose λ_c=d at X₂. On Γ_V through X the punctured sides are covered by e,f by the tangent gap at X₂. There are open intervals carrying e arbitrarily near X: for genuine f points y tending to Y the transverse intersection Γ_y∩Γ_V near X needs e, and the same holds on an interval using the genuine neighborhood of y.

Write x′=V+e_{120+t} on one such open interval for small generic t. Then X₂(t) cannot have e and therefore must be c d, so A=B=c. At y′=V+e_{60+t} on Γ_V near Y, e is barred by the transverse unit chord to x′. The compulsory letter of Y₁ is also barred by its through-arc at Y₁(0) (it is either d or f). The remaining letter of df must occur by complementary coverage, so Y₁(t) cannot carry it. Thus Y₁(t) is g λ_g, and A=B=g. This proves c=g. Similarly λ_a=d forces a=b, and the same comparisons work from Y.

## 3. Two variable rows with different d-assigned cores

Label so λ_c=d, λ_a=e. If the d-assigned cores differ, the d gates are at opposite primary positions by §2. Thus c=g and a=b. Let k be the remaining core, identical for both rows. Use Part 6 §2 at X: for genuine f points y near Y, the short arc of Γ_y between Γ_V and Γ_{−V} is away from Γ_Y (its points have bearings near ±JV, not vertical); it avoids f and avoids d by the through d-arc at X₂. The Γ_V end needs e, and the Γ_{−V} end needs k, as proved there. Therefore robust k e occurs at points on this short arc. Otherwise k would be isolated all along it by the active core clique, and could not be connected to its e end. On the other hand the same double trace with X and Y exchanged shows every k e continuum sufficiently near X lies in Γ_Y: the two constant projections prohibit a continuum off Γ_Y, without any no-e-arc hypothesis. This contradiction excludes this case.

## 4. Two variable rows with the same d-assigned core

Again λ_c=d, λ_a=e, and let k be the remaining core at X. The d gates are at matching positions by §2 and uniqueness of that core's partner. Thus g=c, λ_g=d. Since c d is active in both rows, every X₀ choice contains e and every Y₃ choice f: any omission would be an exact pair with d on the d-assigned core by the two row locks. In particular f passes through X on Γ_Y, forbidding f off the XY diameter on Γ_X. Consequently the generic X₃ near zero uses only T since d,e are barred by the two X shoulders. Likewise X₀ can use only de, a e or a de (c d at Y bars any c de triple). Write E for the omitted core at X₃ with the usual extra value on T.

Take genuine f points y tending to Y with the same nonzero sign of |y−X|−1. The Γ_y projections near X on Γ_V and Γ_{−U} are respectively of the form V+e_{120+t} and −U+e_{60+s} with t,s of the same sign, opposite that of |y−X|−1. This follows from the equal negative horizontal derivatives of those two parameterizations. As y varies over a small open ball, each projection ranges over an interval so the parameters may be taken generic. At the first, e is compulsory by §2, forcing X₂=c d and hence A=E=c. At the second, k is compulsory by the double trace, forcing A=k at parameter s by disjointness with X₁(s) along the fixed translate U. Thus on one punctured side both A=E=c and A=k recur cofinally.

This violates a further version of the row lock. At A=E=c, X₄ and X₀ are both pure de. A failure of E=a blocks the mixed X₄ and pins A locally; a failure of A=a blocks the mixed X₀ and pins E locally by the gate argument Part 5 §1. For the latter use only nonzero parameters so the tangent of X₀ is transverse to the fixed full witness Y. Continue A=E=c on a maximal interval. At an interior endpoint both A and E slots are full T by the same gate logic; in particular A is. Thus the X₄-pure interval gives a one-sided f arm at X. Two such interior ends give opposite horizontal signs, impossible. Cofinal recurrence of the two different states on that punctured side is excluded.

## 5. Only X variable

Normalize λ_c=d, λ_a=e and let k be the remaining core. Assume Y has both through letters f. Then f passes through X on Γ_Y (every mixed core assigned f, no exact mixed e, and any mixed triple omitting f would contain de active at X); hence Γ_X near Y has no generic f and the double trace gives no robust f k at Y. Nor is e f robust at Y. Indeed on Γ_V through X, only e,f are needed by complementary coverage and the X₂ tangent gap, and the same holds on Γ_{V′} for a fixed second whole-T point V′ on Γ_X close to V (see Part 5 §4 for the second trace). For y genuine f near Y the two projections near X to these circles are therefore e. Extend by closure to all y∈F_f there. An e f continuum off Γ_X would project constantly to both circles by transversality as in the double trace, impossible. Such a continuum could always be chosen from robustness, since no f arc occurs on Γ_X near Y.

But λ_c=d gives g=c by §2. Thus f at Y has active neighbors c,d and cannot be robust with k,e. There is at most one robust neighbor left, impossible. This finishes the proof that both rows must have constant nonshared shoulder letters.
