# Repeated low singles: alignment and three K letters at C

Continue [Part 1](one-active-aa-1-partners.md) with m not passing through X on Γ_Y. By [Part 21](one-active-aa-21-low-column.md), C is four and A,B are both full. Use P=12, K=kP, Q=34, L=mQ. At U the full X,A give all three K pairs cofinally in x₂ and in a₃; likewise at V in x₄,b₃. We may use [Part 21 §1](one-active-aa-21-low-column.md)'s column table throughout: the triangle X,A,C remains, with a central-only choice on Γ_C requiring an active pair even if none has yet been proved to exist. There is at most one active pair at C. All generic rows obey the disjointness and size tests of Part 1 §1. Each K letter has only one spare active degree at X, and mp is robust at X for each p∈P by [Part 13 §1](one-active-aa-13-low-shoulders.md).

## 1. An alignment rule

Suppose m,p both belong to S(C) with p∈P, and C has an active pair with exactly one of m,p in that pair. Then for all small generic offsets

                   x₃=pλ  (λ∈Q)   ⇒   x₁=x₅=pλ.              (1)

Indeed x₂=x₄=K∖{p}, as are a₃,b₃. Each of x₁,x₅ is disjoint from K∖{p} and opposite a copy of it. Each is therefore an exact pair, either an L pair or pλ since pm is robust at X and p has used its spare active degree. Write Q=λν.

The choice Q leaves just p,m in the two opposite tangent sectors at X. These are mixed relative to C, so the [mixed binary test, §1](one-active-bb-1-shoulders.md) on CX would activate pm at X, impossible. The pair mλ leaves pν, mixed relative to Y, also impossible by degree. The choice mν leaves pλ, giving opposite true p,λ rays at X by that same test. Thus mν at x₁ requires t<0 and mν at x₅ requires t>0, since otherwise the true p ray compares strictly with the same sign toward U,V, contrary to Part 1 §3.

If mν occurs cofinally at x₅ on positive offsets then x₁=pλ at those samples. Just as in [Part 20 §1](one-active-aa-20-low-mixed.md), neither p nor λ can have a limiting direction of 330 at X. Fix one of these true ray pairs of bearings 30+t,210+t. The leftward letter has all directions in the closed left semicircle by the pλ activations near Y using the other true ray. The rightward letter projects strictly positively on a fixed sufficiently close positive-offset activation radius at x₁ by using the left ray, excluding 330. Hence a₄ approaching X at direction 330, avoiding K∖{p} by x₄ and requiring two letters, would be mν, locally nonrobust near X because active there. Reflect for x₁=mν. This proves (1).

## 2. The case S(C)=Km

At a₃=P the table forces c₃=mk and so mk is active at C. At either omission p∈P in a₃ the table requires x₃=pλ for some λ∈Q. Thus both p choices are cofinal; each determines λ by degree. All other x₃ samples are Q, since a choice pQ would leave only m, central at C.

At any mixed sample x₃=pλ we have (1). Also x₀=K∖{p}: it must omit p by adjacency, cannot use mk by local nonrobustness at C, and cannot be m with the other P letter by robustness at X.

Fix p and take a maximal open interval of its mixed choice on a small window about zero, using the generic convention in Part 1 §1. At an interior end s, the actual Y_s=x₃(s) is either low or four with Y's list. In the low case it is a robust pQ by variation and the low shift: any alternative with the other P letter would already give both P letters, and a low triple with both is impossible here. Indeed two mixed pairs with differing P and differing Q letters would give four labels; with the same Q letter a low site would have robust P by the shift, forbidden near Y. Thus the opposite K∖{p} interval at x₀ gives a true m arm at X by [the gate argument, Part 10 §1](one-active-aa-10-fixed-shoulder.md). Two low ends are impossible since the one-sided tangents at bearings 90+s or 270+s would give opposite strict comparisons to full A.

## 3. A high end is impossible

If Y_s is four, apply Parts 1–21 to the edge Y_s X of the same component. Its two low primaries near U,V have only K letters, hence both are K by the low classification. The omitted outsider m cannot pass through X on Γ_{Y_s} against full A, transverse for all small s including zero. Thus A_s=x₁(s), B_s=x₅(s) are both full and C_s=x₀(s) four with list Km.

On the interval side of s, for t near s, the two slots

               A_s+e_{300+t},          B_s+e_{60+t}

on the circles of these new full witnesses tend to C_s. They avoid p by the transverse unit columns to x₅(t),x₁(t), respectively. One can take generic samples on this interval also for these circles with the new centers now fixed. Both need two letters in Km∖{p}; neither can contain mk on an interval by local nonrobustness in a fixed neighborhood of C. Thus both carry the other P letter on the approaching arcs by closure. Their increasing tangents at C_s have bearings 30+s and 150+s and project strictly oppositely toward X. This contradicts nonstraddling against full X.

Consequently every maximal interval of this mixed choice must reach a boundary of the window. The choice is cofinal at zero but not present throughout a neighborhood there, so at least one such interval has zero as an end. That is a high end, already excluded.

This proves **S(C)≠Km**.