# A single larger six-coloured disk with only three prescribed arbitrarily small holes

Research note, 27 December 2026. This is an asymmetric constructive improvement in the **number** of missing interior neighbourhoods. Not a larger complete disk, a claim of optimality of three holes, or yet an explicit linear aperture constant. For comparison, the [five-hole extension](flower-five-prescribed-holes.md) admits a [linear hole-size bound](flower-five-holes-linear-size.md); it uses a different colouring.

## Statement and reference

Put D_s={x:|x|≤s}, B(p,s)={x:|x−p|<s}, and use the known Gibbs–Parts radius R₀=√((25+9√5)/10), r=1/(2cos18°), P_i=Rot(72°i)(r,0). For every ε>0 there is δ(ε)>0 and a single proper all-point six-colouring of

    D_(R₀+δ) ∖ [ B(P₀,ε) ∪ B(P₃,ε) ∪ B(P₄,ε) ].

The three removed balls are open. In particular whole neighbourhoods of both central vertices P₁ and P₂, along with the entire new outer annulus, are now coloured. Rotation moves the three consecutive optional holes to any rotated copy. We prove the statement for small ε with disjoint holes, then restrict for larger ε. No uniform δ as ε→0 is asserted here, and the paired construction does not combine differently rotated sources.

Use the certified proper old closed colouring b₀, the compact old hull K_h of every hue h and old outer labelled arc hulls C_h⊂K_h as in the preceding flower theorems. Set s=sin18°, c=cos18°, φ=(1+√5)/2, u=r+φc, U₀=(u,1/2), L₀=(u,−1/2), T₀=(u−c,1/2+s), S₀^±=(r+c,±s), Q₀⁺=(1+rs,1/2). All other indexed points are rotations. The hue of E_i is e_i=1+((2i+1) mod5), of F_i is f_i=1+((2i+3) mod5), and of G_i is g_i=1+((2i+4) mod5). Original hue of each P_i is its V_i hue 1+((2i) mod5). C_h records BOTH exterior arc incidences at W, independently of its chosen owner.

## 1. Patch centres, hues and complete contact inventory

Give petals i=0,1,4 the sign plus and i=2,3 the sign minus, i.e. ++−−+. In a plus petal the upper U_i cap is RED (hue0), the lower L_i cap is g_(i−1), and an inner patch at S_i^− also has g_(i−1). In a minus petal the lower L_i cap is RED, the upper U_i cap is f_i, and an inner S_i^+ patch also has f_i. Other S points are left alone.

At T₃ and T₄ assign e₃ and e₄ throughout their small balls. At T₁ change nothing. At T₀ use

    |y−P₁|≤1 : e₀ ;     |y−P₁|>1 : f₀.

At T₂, the reflected and rotated rule protecting P₂ is

    |y−P₂|≤1 : e₂ ;     |y−P₂|>1 : g₂.

Complete old same-hue contacts for every new target are as follows. The companion standalone algebraic check tests the entire finite union of original same-hue cell closures, using edge endpoints, radial extremal candidates on each circular arc and applicable perpendicular segment projections, with explicit multiple/whole-arc handling. All candidate target hues are incident at their own labelled centres, red included (outer O_i). The old partition identifies the point inside/outside each tested cell. The reference diameter/separation bounds exclude nonextremal interior equalities. Exact checks are by every rotation appearing below, not just exploratory samples.

* At a red U_i, old red unit contacts are precisely L_i and S_i^− (both O_i maxima); at red L_i they are U_i and S_i^+. Both of these original-colour danger centres receive nonred patches.
* At a nonred U_i the only old same-hue unit contact is T_i; at a nonred L_i it is T_(i−1). That junction is changed to hues excluding the cap hue. This never requires changing T₁.
* At S_i^− for the plus case or S_i^+ for the minus case the target hue has **no** old unit contact anywhere in K_h.
* For target e_i at T_i the only contacts are P_i,P_(i+1), maxima in E_i. At T₃,T₄ both ends are holes. At T₀,T₂ exactly one end remains and is protected by the split.
* For f₀ at T₀ the only contacts are U₀ in F₀ (maximum) and P₁ in E₁ (minimum). For g₂ at T₂ the only contacts are L₃ in G₂ (maximum) and P₂ in E₁ (minimum). U₀ and L₃ are both red patches.

Finally, no two distinct modified centres sharing an assigned hue can be unit neighbours. This follows from the inventory: every changed centre's assigned hue is in its own old closed hull, and each listed unit interaction with another **modified** centre has disjoint target palettes at the two ends. In particular T₀ excludes the g₀ of L₁ and T₂ excludes the f₂ of U₂. The companion script tests all pairs including both split choices directly. One may preselect one fixed upper bound on all patch radii that rules out every same-hue new/new interaction between distinct centres, makes all different geometric patches disjoint and of individual diameter <1, and keeps the selected interior balls away from the three holes and outer boundary. Cap balls themselves cross the outer circle by design.

## 2. Why a complete old neighbourhood of P₁ survives the split

Only this argument and its reflection are not already compact positive-gap cuts. Put p=P₁, z=T₀, n=z−p (a unit vector at angle 18°). Near p the only old e₀ points possibly in unit contact with z are in E₀, where |z−x|≤1. The two transverse edge tangents of E₀ point **strictly toward z**: their minimum n-projection is at least sin36° as proved in the four-corner 16Δ theorem (by the 36° axis reflection). Hence there are κ,ρ>0 such that for every x∈E₀ with 0<|x−p|<ρ,

    n·(x−p)≥κ |x−p|.

For the far old hue f₀ the only possible contact at p is in E₁. The two E₁ tangents at p have angles 72°+α and 180°, where α=arg(Q₀⁺−P₀) satisfies 36°<α<90°. Indeed the coordinates of Q₀⁺−P₀ are positive and its cross product with the ray at 36° is positive, verified exactly. Both tangents have strictly NEGATIVE n-projection. The feasible tangent cone is their smaller sector by the known nonreflex corner geometry of E₁ (a rotated copy of the E₀ starting corner), or by the minimum-distance bound at p excluding directions with positive projection. Thus, decreasing κ,ρ as necessary,

    n·(x−p)≤−κ |x−p|  for x∈E₁, 0<|x−p|<ρ.

Other same-hue cells of these two colours do not meet p: the local four cells there are C,V₁,E₀,E₁ with different original hues. All finite geometry statements above hold also for their closures.

For every y sufficiently close to z, replacing n by y−p preserves both inequalities with κ/2. If |y−p|≤1 and x∈E₀ near p with x≠p, then

  |y−x|²=|y−p|²−2(y−p)·(x−p)+|x−p|² < 1

provided ρ<κ. This covers the closed equality side of the split. The old colour of p itself is V₁, not e₀. If |y−p|>1 and x∈E₁ near p, the same identity makes |y−x|>1, including p if ever needed. Thus neither choice creates a unit conflict near p, although p was not deleted. Reflection about the bisector through T₀ followed by rotation sending T₀ to T₂ gives exactly the stated T₂/G₂/E₂ rule protecting P₂. By disjointness no changes are made to b₀ on sufficiently small full neighbourhoods of these two central points.

## 3. Choose actual radii: dependencies are acyclic

For each protected point fix a small neighbourhood satisfying §2, wholly internal. All other old unit contacts must either fall in one of the three prescribed ε-holes or inside another patch ball with disjoint target hues. One must choose that other ball FIRST: merely knowing centre distances is not enough. A complete valid order of radius choices is below. Within each line choices are independent. We denote the selected S centre of petal i by S[i]. The words after the colon list relevant non-hole centres already chosen up to the protected exceptions.

1. T₃,T₄ and all five S[i]: only ε-holes, or no contacts at all.
2. L₀, U₃, L₄: their respective nonred contacts are T₄, T₃, T₃.
3. U₀, L₃, U₄ (red): their contacts are respectively L₀/S[0], U₃/S[3], L₄/S[4].
4. T₀, T₂ split: respectively U₀/P₀-hole/P₁-protected and L₃/P₃-hole/P₂-protected.
5. L₁, U₂: their respective nonred contacts are T₀ and T₂.
6. U₁, L₂ (red): their contacts are L₁/S[1] and U₂/S[2].

This also displays why the old plus/minus neighbours of T₁ need no junction recolouring and why the supposed dependency chain never loops.

Formally, when choosing a radius for centre z and target h, consider K_h inside the old disk minus the OPEN ε-holes and minus the OPEN HALF-radius balls at all earlier modified centres on its contact list. If a protected P₁/P₂ is on the list, also delete a small open neighbourhood as in §2 from this compact test set. By the exact inventory the resulting compact set has a strictly positive unit-distance gap from z. Choose a sufficiently small positive radius around z preserving that gap, even on its closure. For a split enforce this for each candidate hue separately and impose §2's uniform upper bound on the radius. Within the omitted protected neighbourhood use the **one-sided exact inequalities** of §2, rather than claiming an untrue uniform strict gap there. Deleted earlier half-radius neighbourhoods are eventually covered by patches of disjoint hues. Keep the same global upper bound from §1 throughout. Open or closed inner patch boundaries can be assigned by a fixed convention; take all modified balls closed here, and use ≤ for the near side of the two splits. Original survivors outside all patch balls retain b₀.

Enlarge the initially punctured old disk by the ten full closed cap balls. Paint every indicated ball as prescribed, overwriting b₀ where applicable. Retained old-old pairs were proper. A patch point cannot have an old retained unit neighbour of its new hue: the compact cut covers all possibilities apart from genuinely missing holes, earlier disjoint-colour patches and the two protected exact sign cases. Same-hue pairs originating in different new balls are excluded by §1; one ball has diameter <1. This proves a single proper full-cap-neighbourhood extension, including all unchanged circle and hole boundaries.

## 4. Complete the rest of the annulus without introducing any unit pair

Let b_min be the minimum of the ten positive cap radii. For each old exterior arc hue h take z₀∈C_h at distance at least half the radius of **each** cap from its centre. The original noncritical exterior theorem gives a uniform strict gap from every y∈K_h by finite compact arcs, handling both incident old colours at W. For any patch (z,h) these exterior points also lie in its compact cut from §3: cap contact points were removed there only with half-radius balls, protected P-neighbourhoods and all other holes/earlier interior balls are strictly away from the outer circle. Therefore there is a uniform m>0 for every such z₀ against the full K_h and every new h-patch closure. This distinction is important for a red upper U_i, whose old red closure has equality at the opposite L_i on the outer circle, and for T₀/f₀ at U₀: the opposite/specified cap neighbourhood MUST be omitted from the compact test; it was not a global outer gap.

Choose 0<δ<min(b_min/2,m/3). A new annular point outside the already coloured cap balls projects radially to an old z₀ that meets these half-radius distance restrictions. Give it the original owner hue b₀(z₀). Moving a single endpoint by ≤δ or two radial endpoints by ≤2δ cannot erase the gap m. The new radial points, old survivors, all changed interiors and the ten complete caps consequently form one proper colouring. Restrict to D_(R₀+δ) minus the three indicated OPEN holes. This finishes the theorem.

## Scope

The source disk is the Gibbs–Parts fivefold reference, but this colouring breaks its global fivefold symmetry. The result fully restores two of the five former central hole neighbourhoods at the price of different cap/junction paintings and an unspecified small outward increment. The amount of extension is an existence statement: no linear constant for this three-hole construction or complete larger disk follows. The exact extrema scripts use the original real radical field and reference cell boundaries, not sampled comparisons. The [author verifier](verify-flower-three-holes.js) and [independent verifier](verify-flower-three-holes-independent.js) are standalone JavaScript programs that check the finite contact and transverse-cone data. The compactness arguments are in the text above.

**Credit.** Based on the Gibbs–Parts reference disk from the Polymath16 Hadwiger–Nelson project. The new asymmetric construction and verification were developed with GPT‑6.2 Astra. Two independent internal mathematical reviews checked the argument and its finite inputs; it has not been peer reviewed.
