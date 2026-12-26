# Deep rank-one mixed 5/7-adic path with unequal relative cross orders

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 Beijing local date. Version 2 supersedes the one-sided v1 dominance statement by conditioning on either lower-order step first; a new scoped path-coloring result, not a full mixed inverse-class exclusion. The explicit finite templates are checked by verify-rank-one-p57-deep-mixed-dominance.js.

## Statement

Use a legitimate three-root selected path in the full-square residual with deep integer common local unit depth α=K e at p=5 or7 and prime-field G as previously defined. Take middle and one leaf from the same normalized self inverse class, the other leaf from a different inverse class. After the usual independent leaf gauges, in the cyclic free quotient Q=Z/p^{r+1} times the residue subgroup of order ell=2 or3, let B be the middle full-self free step generating the subgroup H of order p. Self steps are A=±B and C=±dB, respectively d=2 for p5 or d=2,3 for p7. The doubled same-class cross step D has residue coordinate zero, while the doubled different-class cross step E has residue coordinate a generator. E_0 is the free coordinate of E. Write L_D for the order of D in Q/H and L_E for the order of E_0 there, allowing order 1.

If the same-class step is lower (k=v_p(M_i−M_j)<K) and L_D≠L_E, the path is three-colorable. This sends the original residual to a six-coloring. The unequal relative-order condition means precisely that the two free cross exponents have distinct p-adic valuations after truncation at r. No restriction on the actual sizes of the quotient orders is made.

If the p5 same-class equality step gives D=0 in Q, that mixed path is also always three-colorable for arbitrary E. Higher same-class steps D=±2B and arbitrary E were already covered by the intermediate-depth theorem. The present theorem's new nontrivial argument concerns D outside H.

## 1. Character rounding and independent constrained leaf cosets

Consider characters χ of Q into R/Z with χ(B)=2^{-1}/p (the inverse of 2 modulo p), i.e. 3/5 or4/7. For any x in Q define F(x)=2 floor(pχ(x)) modulo p using a representative of χ(x) in [0,1). Then
    F(x+B)=F(x)+1 (mod p)
exactly, even across wrapping. If χ(T) has representative c in [0,1), then F(x+T)−F(x) is one of 2 floor(pc),2 ceil(pc) modulo p: this is the elementary floor-sum identity, with wrap subtracting a multiple of 2p. In particular, if χ(D) has circular distance at most 1/p from zero, its effective offset F(x+D)−F(x) is in {0,+2,−2}. If χ(E_0) lies in
    J=[(p−1)/(2p),(p+1)/(2p)],
its effective offset is one of 2(p−1)/2,2(p+1)/2, which are exactly −1,+1 modulo p. These effective offsets are constant on each H-coset, since χ(x+B) adds a multiple of 1/p, and F translates by 1.

We choose middle colors by assigning to (x,j) the k=F(x) entry of a proper p-cycle array M_j, j in Z/ell. Since F(x+B)=F(x)+1, middle self edges proper. A leaf's self edges stay in its H-coset and are shifts ±1 for the same-class leaf or ±d for the different-class leaf. Consequently a leaf's chosen array can be determined independently for every H-coset, according to its effective offset s; the effective offset remains constant along that coset. For a same-class leaf use an array A_{j,s}(k) distinct from M_j(k) and M_j(k+s) with proper ±1 self edges. For a different-class leaf use C_{j,s}(k) distinct from M_j(k) and M_{j+1}(k+s) with proper ±d self edges. We take j as the residue coordinate normalized by E, so E indeed increments j by one. Signs of physical edges are accounted for by the gauge. All actual gauged path angular cosets pull back this coloring.

## 2. Choose χ when the relative orders differ

Assume first L_D>L_E>1. Uniformly varying χ while fixing χ(B) gives χ(E_0) over a coset of the subgroup of order L_E≥p. The interval J has length 1/p, so at least one of these equally spaced points lies in J, including possible endpoints. Fix one such value.

All remaining extensions form an affine coset of the character group annihilating <H,E_0>. In the cyclic Q, this subgroup has size p L_E and contains H; the order of D modulo it is L_D/L_E because L_D>L_E and the cyclic subgroup lattice is a chain. Thus, conditional on the chosen χ(B),χ(E_0), values χ(D) range uniformly over a coset of the subgroup of order L_D/L_E≥p. The nearest point of this equally spaced coset to zero has circular distance ≤1/(2p)<1/p. Choose it. This produces both desired rounded effective offset conditions in §1.

If instead L_E>L_D>1, reverse the choices. First vary extensions of χ(B) and choose χ(D) within 1/p of zero, possible because L_D≥p. Fix this value. The remaining extensions are a coset of the characters annihilating <H,D>. The order of E_0 modulo this cyclic subgroup is L_E/L_D≥p. Therefore its conditional evaluations form a coset of the subgroup of that order, and the interval J of length 1/p contains one of its points. Choose χ(E_0) in J. This meets exactly the same two effective offset conditions. Neither direction demands independence of the original evaluations.

For these conditions the companion checker freezes three positive middle/leaf template configurations:
* p=5,d=2: two middle residue-layer arrays.
* p=7,d=2: three middle residue-layer arrays.
* p=7,d=3: three middle residue-layer arrays.
They include all same-class effective offsets s=0,±2 in every layer and both different-class effective offsets s=±1 across each successive residue layer, including wrap. Replay checks every middle and leaf self edge plus both required cross neighbors. Total 8 middle arrays and 40 leaf arrays, 832 exact edge comparisons. There is no search completeness or numerical tolerance assumption. The explicit arrays give the coloring in §1.

If L_E=1, then E_0=s_0B exactly in Q. All χ with the required χ(B) have χ(E_0) fixed, and F(x+E_0)=F(x)+s_0 exactly. The same conditional-character argument for D, now of order L_D≥p modulo H, chooses χ(D) within 1/p of zero. Use the previously certified base cyclic p*ell path coloring with D=2B, E=(s_0B,1) in H×Z/ell. Its twist is ell E=ell s_0 B, so this is one of the prior all-twist base arrays in verify-rank-one-positive-depth-p57.js, reshaped by its group isomorphism into the residue-layer coordinates. Retain its middle arrays M_j and different-class leaf arrays C_j, which see exactly s_0. For the same-class leaf the base arrays work at effective offset +2; for −2 translate that leaf's array by −2, exchanging which neighbor is shifted. For offset 0, the allowed lists on each self p-cycle are the two colors other than the proper nonconstant M_j(k). These lists are not all identical, so the elementary odd-cycle two-list argument colors them (choose adjacent different lists, start with a color unavailable at the terminal list, greedily continue around the other direction). This covers all effective D offsets {0,±2} and proves the unequal-order result also for L_E=1.

## 3. Fixed-good p5 cancellation for arbitrary E

In the p5 deep prime-field equality alternative the actual cross has doubled free coordinate D=0 in Q and residue coordinate1 multiplicatively (zero additively). For a selected same-class/different-class path its image group is generated by H and E as in the prior p57 all-twist padding proof. Retain the middle/different-leaf coloring from that proof with D=2B, disregarding its within-class leaf. In each H-coset the same-class leaf with D=0 sees identical middle colors at both required neighbors, so its proper self p-cycle has nonconstant two-element lists and is colorable by the same elementary argument. This works for every coset order of E. It also allows same-class D=0 in other contexts if otherwise established. Higher D=±2B was already covered; p7 bad equality D=±B is not included.

## Conclusion

A mixed inverse-class path is ruled out whenever its repeated-class lower doubled cross and its different-class counterpart have unequal p-power quotient orders. The proof uses finite positive templates plus exact cyclic character extension/rounding, works with arbitrary large orders, and treats the limiting case with E free coordinate in H separately. The case of equal nontrivial relative orders, two-different-class-spoke paths, and p7 bad equality edges is not settled. This is a partial arithmetic square exclusion, not a full rank-one square or plane coloring theorem. The companion positive templates and 832 exact edge comparisons are unchanged from v1.
