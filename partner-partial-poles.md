# Complementary partners: partial poles on both sides

Working mathematical manuscript. Hand proof. Not peer reviewed.

Use the dense-open six-hue model, notation and [contact tools, §§1–2](equal-four-1-contacts.md). Thus Oᵢ are disjoint open unit-distance-free hues of dense union, Fᵢ their closures, S(x) the support list and Γₓ the unit circle about x. A robust triple has exactly three labels and all three pairs robust (common nondegenerate compact continua in every neighborhood). Let a,b be robust triples with complementary lists A,B and 0<|a−b|<2. Their poles are the two common unit neighbors y,z of a,b; they satisfy y+z=a+b. A pole is partial for a triple if it retains exactly two of that triple's labels, full for it if it retains three. Each pole has at least two from each list by complementary coverage and transversality.

**Claim.** At least one pole is partial for A and at least one is partial for B. They need not be the same pole. The bound of three poles, isolation, splitting and opposed-role conclusions used in [the contact tools, §§2–3](equal-four-1-contacts.md) apply for each side of the partnership with its own partial pole. At a dual pole, i.e. one partial for both, the square conclusion there applies.

This is the precise input version of the moving-trace proof in [Full-six edges, Part 1 §5](full-six-edges-1-rules.md). We specify why its use does not require a full edge, an adjacency hypothesis at high sites or a prescribed primary configuration.

## 1. The transverse input

Suppose both y,z retain A. Their radii from a are nonparallel, since their difference has length strictly between zero and two. For each i∈A there are exact arcs of A∖{i} on Γᵧ arbitrarily close to a, and likewise on Γ_z.

Indeed approach z by genuine (open) i-points zₙ. The branch of Γᵧ∩Γ_{zₙ} near a exists and tends to a by transversality. It misses Fᵢ by genuine-to-closed exclusion and hence a small interval on Γᵧ does too. Only labels of A are available near a by its exact list. No singleton there on Γᵧ is possible because y retains all A. Thus both remaining labels are compulsory. Reverse y,z for the other circle. The same proof works with any two radii from a with full A and nonparallel directions, even if the distance between their endpoints is not one.

## 2. Moving traces with these inputs

In the cited Part 1 §5 the preliminary argument with the two fixed centers X,Y only serves to ensure full A at the two poles y,z of the alleged partnership. We have this already. For clarity the rest of the argument specializes as follows.

The arcs of §1 exclude every robust A edge near y,z by the two-label ball test and closedness of robust loci. There are distinct aₙ→a with S(aₙ)=A on Γᵧ: otherwise on the two short punctured sides only constant pairs could occur, contrary to all three pairs occurring cofinally. Likewise on Γ_z. For any c sufficiently close to a with S(c)=A, the circle Γ_c near z and near y must carry some B label. Otherwise a list confined to A would have edgeless robust graph and so be a singleton, impossible against c.

The points rₙ=aₙ+z−a near z lie at transverse intersections of Γ_b and Γ_{aₙ}, since b=y+z−a and the limiting intersection at z is transverse. There are at least two B labels there by the preceding B coverage and the transverse witness b. At most three rₙ can have just two: for any prescribed B pair the local partial-pole uniqueness in [the contact tools, §2](equal-four-1-contacts.md) at b applies to these locally B-covered circles. Thus z has all B, and so does y by symmetry. Fix one r=rₙ≠z sufficiently close to z with all B.

Now use the last three paragraphs of the cited Part 1 §5, with inputs as verified: c varies on Γ_z near a, t varies on Γ_z near b, and the local transverse branches are

                  w ∈ Γ_t ∩ Γ_c near y,
                  T_c(t) ∈ Γ_w ∩ Γ_r near b.

At c=a,t=b the values are y,b; T_c(b)=b throughout. Both maps in t are local diffeomorphisms of the indicated arcs by transversality of the original rhombus and proximity of r to z. For S(c)=A the point w must carry a B label. Both t and T_c(t) carry at least two labels from B by fullness of z,r for B and the exact list at b. At generic t each list lies on a through-arc and the two lists must be the same pair, since every carried label is excluded at w by transverse comparison. This generic assertion also rules out triple intervals on these traces.

Thus the maps T_a⁻¹∘T_c for such c preserve the closures of the pair patterns of t, on sufficiently small arcs. This follows by taking simultaneous generic arguments for both comparisons, dense by the local diffeomorphisms, and then closure on each open pattern. For a regular parameter c(s) with c(0)=a, their derivative in s at zero is nonzero for nearby t≠b: differentiating gives

              (w−a)·ẇ=(w−a)·ċ≠0,       (w−t)·ẇ=0.

If T=T_a(t) had zero derivative under this variation, then (T−w)·ẇ=0. Unit length and proximity would force T=t, impossible since Γ_z and Γ_r locally meet only at b. On some one punctured side of b on Γ_z there are two different open pair patterns, by §1 applied to b with y,z now retaining all B. Take a compact interval there with smaller open intervals of the two patterns in its interior. For c≠a tending to a on Γ_z with S(c)=A, the maps preserve pattern closures, converge to the identity and have one strict displacement sign throughout the compact interval, by the nonzero derivative. A sufficiently close fixed such c gives maximum step smaller than the two open intervals and positive minimum step. Iteration from the upstream interval reaches the other, impossible. This proves the claim of partiality for A, and symmetry gives it for B.

## 3. Separate partial poles suffice

At a fixed partnered a the existence just proved gives the initial partial pole in [the contact tools, §2](equal-four-1-contacts.md). Thus the three-pole bound holds at a, and likewise at b. Each is isolated among all robust cycle sites: near a only A labels occur, so every such site there would be a robust triple of type A partnered to b, contradicting the finite bound at b if they accumulated.

For the splitting proof in [the contact tools, §3](equal-four-1-contacts.md), take z partial for A and y the other pole. The exact retained-pair arcs on Γ_z use only partiality for A there and retention of the missing A hue by y (by partial-pair uniqueness). The punctured-trace argument on Γᵧ uses just existence of a partial pole for B at b to contradict two nonparallel full B witnesses. It does not use partiality for B at z itself. Opposite sides, the trapped pair arc and its endpoint argument then use only complementary coverage and the isolation just checked. Thus at a the retained pair at z has the one-sided common arc with the remaining hue on the opposite side, and if y is full for A there are two constant exact pairs switching at a on Γᵧ. The roles of the retained pair relative to z are strictly opposite with the corresponding closed-side restrictions at a and z. These statements apply independently at b with its own partial pole. Only the final dual-square conclusion requires that the selected pole be partial for both.

No assertion here rules out partnerships or high-edge separation.