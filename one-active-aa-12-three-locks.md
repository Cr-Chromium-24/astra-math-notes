# Repeated low singles: the third K

Use [Part 11](one-active-aa-11-gates.md) under [Part 1](one-active-aa-1-partners.md), with m not passing through X on Γ_Y. Assume both shoulders low, so their lists iR,jS have distinct K letters i,j. Write r for the third K letter, and retain the omitted L letters ν,ω at A,B respectively.

We show that **C cannot have list K**. Suppose it does. The slot x₀ is P on k samples of y₀. Since at least one of i,j belongs to P, this pair cannot pass through C against A or B. Thus C is a robust K by variation.

## 1. Three directional continuations

Write γ,α,β for the omissions from K in x₀,x₂,x₄, respectively, using 0 if the whole triple occurs. Call the opposite gates pure when x₃=Q, x₅=S, x₁=R, respectively. Throughout any open interval with a pure gate the corresponding omission is fixed and nonzero. Otherwise a low shift or triple interval gives a robust K, hence a through-arc at X in m,ω or ν, respectively, by [the gate argument, Part 10 §1](one-active-aa-10-fixed-shoulder.md). Fix witnesses at X for these three letters; the corresponding witnesses are transverse to the relevant axes Y,C or B,U or A,V since each axis has both endpoints missing its letter.

Choose directions p,q,d (increasing + or decreasing − on the parameter window) for α,β,γ respectively, with the following property:

* At an interior end in the chosen direction of an interval with the corresponding pure gate, the omission remains fixed on a whole neighborhood across that end.

Indeed failure at an end gives a robust K and thus a true arm of the corresponding letter at X from the one-sided gate. Failures at ends in opposite directions would give opposite strict comparisons to the fixed witness, working throughout a sufficiently small common window. Hence at least one direction has the stated property for each omission.

By [Part 11 §2](one-active-aa-11-gates.md) and adjacency,

       β=i ⇒ (γ,α,β)=(i,i,i),       α=j ⇒ (γ,α,β)=(j,j,j).

Also x₁=R unless I: γ=α=i, and x₅=S unless J: γ=β=j. Both I and J are cofinal by the two shoulder variations. The third gate x₃=Q holds unless α=β∈P: otherwise both P letters are barred.

## 2. Opposite directions p,q

Suppose p≠q. Then I extends in direction p to the boundary of the window. To check this take p=+, q=− for the linear order, reversing it if needed. At an alleged right end of I, α=i persists since x₅=S. While α=i, any open interval of γ≠i has x₁=R and β≠i by the first implication above, so x₃=Q as well. Thus both β and γ are fixed there. At its left end the pure R extends β≠i across, so x₃=Q throughout a neighborhood there and γ persists too. This rules out such an interval starting just after the alleged end of I, and equally a sequence of them approaching it: take maximal open intervals within the α=i neighborhood, whose left ends cannot lie in the preceding I interval. This proves the continuation. With the roles exchanged, J extends in direction q.

Hence I and J occupy opposite whole punctured sides, since both are cofinal but disjoint. At least one of i,j must be k since γ=k is cofinal. Reflect physically if needed so i=k and P=jr. On I we have x₂=P and x₃=Q. On J we have x₄=x₀=kr.

At each interior parameter s of the J side the actual position x₃(s) lacks r by the r passage at x₄(s) and the transverse chord. Thus it is low with list contained in jQ. A change of pairs or triple interval there would give a robust jQ. Its complementary circle would have m through X by the x₀=kr gate, impossible against the transverse m witness. Thus x₃ is constant on J. But x₂=kj must occur cofinally, and does not occur on I. This forces x₃=Q on J too. Consequently m passes through X on Γ_C, impossible.

## 3. Coincident directions p,q

Reflect physically so p=q=+. Both I and J must be cofinal on the negative side: otherwise x₁ or x₅ is pure there and the corresponding omission would be fixed across zero, impossible since both primaries have two cofinal k pairs.

If d=−, I extends rightward from any of its intervals as in §2: α=i persists at a putative end, and while α=i any maximal open subinterval of γ≠i has x₃=Q. Now its left end extends γ directly by d=−. This again contradicts J cofinal on the negative side. Similarly if i=k then α=i alone forces x₃=Q, and I extends regardless of d. Exchange the roles for j=k. Thus d=+ and P=ij.

On γ=k samples one has x₁=R,x₅=S and necessarily x₃=Q: either exceptional equality α=β=i or α=β=j would force a different γ. Thus γ=k continues rightward by d. This cofinal state fills the positive side; it cannot occur sufficiently near zero on the negative side by the cofinal I and J there.

At zero the three pure gates on the positive side yield true rays at X of ν at 150, ω at 30 and m at 270. Neither ν nor ω can be m. If both are m the three rays spaced by 120 are incompatible with any m witness. If only ν=m then B carries m, and the m rays 150,270 compare oppositely to B. Reflect the comparison for ω. Thus ν,ω are Q letters, distinct by their opposite horizontal signs toward Y. Write ν=v, ω=u, so R=mu and S=mv.

The true u,v rays at X have opposite strict horizontal signs and Q activates cofinally near Y. Therefore the full support directions D_u at X lie in the closed right semicircle and D_v on the left. At Y all nearby u points are exterior to the open disk of X and v points inside the closed disk. By the supported-interface argument of [the mixed pair proof, Part 1 §5](one-active-ab-1-q-frame.md), each P member has a cofinal mixed partner in x₃. That paragraph uses just the two Q disk roles, local P nonrobustness at Y, and the supported-interface prohibition for the P letters with witnesses U,X. The partners must be u for i and v for j: the only extra active link of i beyond its K partners is iλ with λ∈R, and similarly for j. Also the mu,mv activations near A,B and the true u,v rays force D_m⊆[210,330].

But x₃=iu must occur on a negative sample, forcing α=β=i and hence γ=i, so x₀=kj. At the upper tangent 90+t only m,v remain after excluding x₀,x₃, and both are barred by the displayed direction bounds. This contradiction finishes the proof.