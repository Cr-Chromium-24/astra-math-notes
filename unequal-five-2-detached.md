# A private passage forces a detached witness at the antipode

Working mathematical manuscript. Hand proof; not peer reviewed. Continue in the same terminal sample and with the notation of [the axial matching](unequal-five-1-axial.md). We need only terminality at the original ranks 3 through 6.

## Statement

Let Y=0, X=e₀ be unit neighbors with different five-lists C∪{h} and C∪{k} respectively. Assume **no point of order four on Γ_Y**. Suppose h passes through Y on Γ_X: it is supported along a whole arc having Y in its relative interior. Then h has a unique witness Z=−X at Y and **the component of Fₕ through Z is a singleton**.

There is no initial assumption of an h arm at Z. To prove the assertion we will suppose such a component nontrivial and deduce a contradiction for every possible primary order.

## 1. The two radial sides

The through-arc is incompatible with any witness off the X diameter and X lacks h. Terminality provides an h witness, so it is Z. The axial matching and low-primary assertions of Part 1 apply.

Every h point z near Z satisfies |z−X|≥2. Indeed, if |z−X|<2 the nearest point of Γ_X lies on the given h arc near Y at distance below one from z. A fixed different point of that arc is farther than one, impossible. Thus any point sufficiently near Y strictly inside the disk of X has **no closed h witness**. Otherwise such witnesses must approach Z by compactness and uniqueness, contradicting the bound just proved by the triangle inequality.

Every i∈C has points arbitrarily near Y strictly **outside** the disk of X. Otherwise transfer all the old open i in a small patch about Y to h, removing the closed patch from open i. This is the [direct transfer of the preparation, §4](nonfull-edge-preparation.md) with the following boundary detail. Points of the old i support in the patch are either strictly inside the disk of X, with no h witnesses, or on its circle and already in h by passage. Thus every actual gain has no old h witness, and the diameter below one excludes new links between gains. Choose the patch with the required radii and with boundary avoiding H₄ by [the boundary cuts](high-link-cuts.md), inside a neighborhood using only the five center labels. On this boundary at most one hue is added, and the interior loses i. The opens are disjoint with dense union and proper. This would be a rank-five move.

Consequently at X **no shared hue can have a true arm going strictly inside the disk of Y**. By a true arm we mean a connected subset of the closed hue containing X, and here one point strictly inside suffices. Such an arm would force that hue near Y into the closed disk of X by nonstraddling, contrary to the exterior points just proved.

Now suppose the component of Fₕ through Z is nontrivial. It has another point arbitrarily near Z, farther than one from Y by the first bound and uniqueness of the witness. Nonstraddling against this component confines Fₕ near Y to the exterior including the boundary of the disk of Z. Thus sufficiently narrow punctured sectors at Y in directions strictly toward Z miss h, with a sufficiently small radial cutoff.

## 2. The pure-sector test

For any partition of C into two active pairs P,Q at Y, and any interior activation radius n of P not parallel to X, one of ±Jn points strictly toward Z. In a short punctured sector about this direction at Y only Q can occur. Indeed h is excluded by §1, and the two P hues are excluded by bracketing with fixed points of the P arc at either side of n. The robust edge Q is locally absent by activation, so local robust connectedness and connectedness of the sector make it pure in a single member of Q. Thus that member has a true ray toward Z. A true ray here means a limiting unit secant with points in a connected closed-hue set through the site.

In particular neither primary of X,Y can be low. Otherwise by Part 1 §3 it has list k+P with complementary active Q at Y. This primary is a robust triple: both letters of P have transverse witnesses X and Y, so use the [prepared triple rule](prepared-triple-rule.md). Its unit circle is therefore covered by Q and h by [complementary coverage, §2](equal-four-1-contacts.md), hence by Q near X. But the pure-sector test gives one Q member a true ray at Y pointing strictly away from X. By nonstraddling this hue cannot occur near X strictly inside the disk of Y. The primary circle is transverse there, so its entire short inside arm carries the other Q hue. This contradicts §1.

## 3. The two high primaries

Put Wⱼ=e_(60j), uⱼ=e_(60j+t), yⱼ=S(uⱼ). Thus W₀=X, W₃=Z and W₁,W₅ are high, hence have list C∪{k}. The only exceptional position is W₃.

Use [the return comparison, Part 1 §2](unequal-five-1-axial.md). For negative generic offsets y₄ must send. Indeed otherwise W₁+u₄ carries h by that comparison with auxiliary center W₀ and limiting position W₅. This return tends to Y in direction 150, strictly toward Z, impossible by §1. For positive generic offsets y₂ similarly must send by reflection.

The position W₂ is low. If high it too has C∪{k}, and y₅ on negative offsets must send by the return W₂+u₅ with auxiliary W₁ and limiting W₀. Its direction 210 is strictly toward Z. This contradicts adjacent sending with y₄. Likewise W₄ is low.

Apply Part 1 §3 to W₂ as a primary of Y,W₁ and to W₄ as a primary of Y,W₅. Write

                   S(W₂)=k+P,       S(W₄)=k+R,
                   Q=C∖P,           T=C∖R.

Both partitions are active. We have exact P cofinally at bearings just below 120 since y₂ must send on positive offsets. On those P samples y₄ sends and y₃ is disjoint from both, hence is exactly Q (it misses h generically and needs at least two of C). Dually y₄=R cofinally just above 240, with y₃=T. Thus the following exact activations occur at Y, cofinally on their designated sides:

                P:120−,      Q:180−,      R:240+,      T:180+.

Even when two pairs coincide the two specified one-sided statements are retained.

## 4. The four angular requirements

Apply the pure-sector test separately to these four activations. Taking interior radii sufficiently close to their limits gives true directions of the following members of C at Y:

           a∈Q near 210 from below,    b∈T near 150 from above,
           c∈P near 270 from below,    d∈R near  90 from above.

Each direction has strictly positive projection on Z. Choose errors below 5 degrees, retaining the strict side, and fix the resulting four labels. The directions for c and d have opposite signs toward W₁, so c≠d. Those for b and c have opposite signs toward W₅, so b≠c. Here W₁ and W₅ actually carry every label of C.

We use the following sign consequence for each pair activated cofinally toward 180. If a member has a true direction toward Z, its mate has **no** true direction toward Z. Moreover, every limiting direction of the mate from its exterior points of §1 is 270 for activations approaching 180 from below, and 90 for activations approaching from above.

Indeed for each sufficiently late interior activation radius n, the first member has a true direction with n-projection strictly positive. Near the arc point n this confines its support to the closed disk of Y by nonstraddling. In a ball there using only the exact pair, the exterior side is genuine in the mate (use the interiors of the closures). If the mate had a limiting direction at Y with positive n-projection, genuine approximants approaching Y along it could be translated by n into this genuine exterior, impossible. Tangency is excluded by bracketing against the arc. Thus all limiting directions of the mate have strictly negative projection on each such n. In particular none points strictly toward Z. Directions supplied by the exterior points near Y have nonnegative Z-projection by |x−X|>1. They must be tangent, and the two one-sided signs select exactly the stated possibilities. These directions exist for each shared hue by §1.

If P=R then Q=T. Applying this sign consequence using a, its mate would need both distinct tangent directions as its only possible exterior direction. If P,R are disjoint, R=Q and T=P, so b,c are both in T and distinct, each with a true direction toward Z. Again impossible.

It remains that P,R intersect in one member. Name P=12, R=13, so Q=34 and T=24. If a=4 or b=4, both must be 4: each of the pairs Q,T contains 4 and cannot have two members with true directions toward Z. Otherwise a=3 and b=2, so their common mate 4 has contradictory exterior directions from Q,T. Thus a=b=4. It follows that 2 has no true direction toward Z by T and 3 has none by Q. Hence c=d=1, also impossible.

This exhausts the high-primary case and proves the asserted singleton component at Z. It is not isolation of Z in Fₕ. The argument assumes a passage and proves a restriction on its witness, not nonexistence of all unequal five-list edges.
