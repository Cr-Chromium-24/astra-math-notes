# The strict shoulders of an interior fork neighbor

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Work in the setting of [Part 9](five-fork-9-open-span.md) with Y=0 an exact fork (active graph pi,pj,de), missing k. Let X be a high neighbor with a perpendicular in the **open** span I there. By rotation and reflection use

                   X=e₀,    U=e₆₀,    L=e₁₂₀,
                   Z=e₁₈₀, M=e₂₄₀,   V=e₃₀₀,

and take the perpendicular in I to be 90°. Call the two shoulders U,V **strict** here if the shortest closed arc P containing the full p directions at Y lies in the open interval (30°,150°). Equivalently the full p directions project strictly positively toward U and strictly negatively toward V (recall they include 90°). This is an extra hypothesis.

**Theorem.** Suppose the shoulders are strict. Name d,e so the d directions at Y project strictly positively toward X, the e directions strictly negatively. Then the following lists are necessary:

| position | possibilities |
|---|---|
| U | pijkd or pij |
| V | pijke, pij, or pik with either leaf denoted i |

At least one shoulder has the displayed five-list. The order-five shoulders all give different-five edges at Y with neither private passage. In the pik case, M has list pjkde with i the displayed leaf. The theorem is only a reduction; it does not assert any listed pattern occurs.

## 1. Setup

By [Part 9 §1](five-fork-9-open-span.md), X has list ijdek; the stated signs of d,e hold; there is an actual ij arm at Y on Γ_X of tangent 270° and a genuine p sector about 90°. By [Part 12](five-fork-12-every-edge.md) each different-five edge at Y has neither passage and has a high primary. At X on Γ_Y both sending (carrying k) and de occur cofinally, that is, on generic offsets arbitrarily close to the limit. Indeed the first would otherwise give way to a de passage since p is absent. But two labels of a five-site cannot both pass: both would have only axial witnesses, and the [axial matching, §2](unequal-five-1-axial.md) for one requires the other to be active. The second cofinality is by nonpassage.

Put uᵣ=e_(60r+t) and yᵣ=S(uᵣ), xᵣ=S(X+uᵣ) on simultaneous small generic offsets as in [Part 4](five-fork-4-repeated.md). Near U,V,L,M no de slot is possible since a perpendicular from each exact de arc lies in P. Therefore the neighboring slots y₁,y₂ alternate between k-sending and a hub edge by [Part 2](five-fork-2-triples.md); so do y₅,y₄. When y₀ sends, y₁,y₅ are hub edges and y₂,y₄ both send. In particular both shoulders retain p. By the [primary table](neither-five-1-primaries.md) a low shoulder can only be pij or pik up to leaf names.

We use these consequences of [Part 1](five-fork-1-projection.md). At a bearing where p is absent as a full direction at Y, there is at most one possible member of d,e, by their strict separation. In particular on either arm of Γ_W at Y for W=U,V,L,M this applies. If W retains both d,e, a leaf must then occur on each arm against W. Each leaf has a short containing arc of directions, so cannot occur on opposite tangents. Hence the two leaves occur one on each arm and each is compulsory on its short arm through Y. The statements about possible labels follow by compactness of the sets of limiting directions. Here and below use [nonstraddling and the radial comparisons](equal-four-1-contacts.md).

## 2. A low shoulder with both private letters

Suppose U=pik. On the cofinal samples where y₀ sends, x₂ must contain p: it misses k by its column with y₂ and i alone cannot face X. Since p at U is confined to the closed disk of Y by the genuine p sector, these offsets are positive. But L+u₀ approaches U strictly outside that disk on positive offsets, and on these samples it also misses k. Thus i is a singleton there, so L lacks i. These are the two displaced tests of [Part 6 §2](five-fork-6-hub.md).

On every small negative generic offset x₂ misses p and must be ik. So y₂=pj, since de is not possible here. This makes y₁ send. On the previous samples y₁=pi and y₂ sends. Hence L is high by the [adjacent low-switch test](unequal-five-1-axial.md): the two switched pairs share p. Its list is pjkde as there are no four-neighbors. At Y along Γ_L with tangent 30°, the letter j is impossible by its negative full signs on the activations pj approaching L from negative offsets. Thus i is compulsory by §1, contradicting its negative full signs on the activations pi approaching U. This rules out U=pik.

For later use, suppose V=pik instead. The same displacement gives M=pjkde. Here are the details to fix the signs. On the samples with y₀ sending, x₄ needs p and so lies outside the disk of Y, forcing t positive. The translate M+u₀ then lies inside, misses k by y₀, and gives singleton i. On negative offsets x₄ must be ik, hence y₄=pj, so again we have adjacent switches forcing M high with i absent.

## 3. Neither high shoulder retains both d,e

Suppose first U retains both. By §1 the two leaves have true arms at Y on Γ_U with tangents 150° and 330°. Neither leaf can be present at M: its arm is strictly exterior to M off Y, whereas the ij direction 270° on Γ_X projects strictly positively toward M. Thus y₄ must send on all nearby generic samples, since de is impossible there. In particular k passes at M, so V lacks k. It follows that V retains both leaves: if high its list is precisely the list of Y, and if low use the primary table. But the leaf of tangent 150° also has the true direction 270° at Y, with opposite strict signs toward V. This is a contradiction.

If V retains d,e, the leaf on Γ_V at Y of tangent 30° has this direction and 270°, with opposite strict signs toward U. But U retains both leaves: a low U is pij by §2, while a high U was just shown to miss a member of d,e and has at least five labels. This also gives a contradiction.

## 4. The orientation of the omission

Any high shoulder therefore retains p,i,j,k and just one of d,e; in particular U always retains i,j. Suppose a high V retains d. On Γ_V at Y along tangent 30° only d and the two leaves are possible, and at least one of the leaves is excluded as well by the strict negative leaf sign on a cofinal hub edge at U. Thus the other leaf is compulsory against V. This is impossible by the opposing signs toward U just used.

Suppose now a high U retains e. On Γ_U at Y along tangent 150° only e and the two leaves are possible. Again at least one leaf is excluded: use the positive leaf sign on a cofinal hub edge at V. Thus the remaining leaf is compulsory. If V retains both leaves this contradicts their signs toward V as in §3. Otherwise V=pik and M=pjkde by §2. The excluded leaf at 150° is i since the cofinal hub edge at V must then be pi. Thus j has a true arm on Γ_U through Y and is retained at M, impossible by the external-tangency comparison with M in §3.

This proves the table. [Part 12](five-fork-12-every-edge.md) supplies the requirement of at least one high shoulder and the nonpassage assertions. No angular enumeration is required.
