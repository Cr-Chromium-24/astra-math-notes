# Two genuinely forced chords: no rephasing of a specified δ3 partition centralizes three outsiders

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

Author manuscript frozen 31 December 2026. This is an existence example testing the boundary of the large-cyclic-visible-torsion reduction, NOT a minimum non-W example. In fact it has an explicit full P certificate by the supplementary binary-pair route. It is stronger than obstructing a given phase on the old group: every central phase on the selected old factor fails the triple-centralization goal.

For every n=5^a, a≥1, we construct actual distinct unoriented unit axes with D=F⊔{e1,e2,e3,e4}, F=A⊔B, r(F)=12, |F|=27, r(D)=13, |D|=31. Both old factors span the flat; A has exact relation rank two and admits a central phase, B has exact relation rank one and is intrinsically binary. Every old X⊂F satisfies |X|−2r(X)≤3. The true G/〈F〉 is Z with all four marks of height one (so any three generate). But K=(〈A〉+〈e1,e2,e3,e4〉)/〈A〉 is Z⊕C_n with a 2+2 split into actual classes. No phase central on A can be central on three outsiders. The precise feature this example does not have is specified in §6.

## 1. A physical forced pair in the inner group

Use complex coordinates and the positive square roots. Put
    ω=(-1+i√3)/2,    u=(17+i√35)/18,    v=3−3u=(1−i√35)/6.
The five actual axes A0=(1,ω,ω²,u,v) are distinct up to sign and individually unit. On the three triangle directions every central character takes uniform 1/3 or uniform 2/3, since the sum of their three values is an integer in [1,2], attained only at the uniform endpoints. Hence χ(1+2ω)=0 and χ(3)=0. Since 3u+v=3, the constraints χ(u),χ(v)∈[1/3,2/3] imply
    χ(u)∈[4/9,5/9].
Indeed 3χ(u) must be central modulo one while its actual representative ranges from 1 to 2. These constraints are consistent, for instance by χ(1)=χ(ω)=1/3, χ(u)=1/2 on their true rank-three basis; all remaining A0 marks are integer combinations. Therefore the two distinct physical vectors
    d1=u,      d2=u−i√3 = u−(1+2ω)
are always strictly forced central, and actually have the same phase. Neither choice nor rephasing of a central character on A0 can change this property. This elementary five-axis example is also consistent with the prior triangle-containing forced-center classification.

## 2. Four true unit endpoints and their fields

Set e1=(1+i√3)u/2 and e2=e1−d1; both are unit. Let q0=√105/9; direct multiplication gives |d2|²=4−q0 with 0<q0<4. Define
    e3=(d2/2)(1+i√(q0/(4−q0))),    e4=e3−d2.
Again both have norm one, with differences d1 and d2 as required.

The field E=Q(i,√3,√35) has real fixed field Eplus=Q(√3,√35), totally real. The classes of 3 and 35 are independent square classes over Q and also over Q(i) (a positive rational square in Q(i) is a rational square). Thus 1,√3,√35,√105 are a basis over Q(i), and e1 has nonzero √105 coefficient while span_Q(i)(1,ω,u) only uses the first three. In particular e1 is outside that span, though in E. If e3 belonged to E, the formula would put the real square root of q0/(4−q0) in Eplus. But under its real embedding changing the sign of √35 and fixing √3, q0/(4−q0) becomes negative, impossible for a square. Hence e3,e4∉E, so z=e3−e1∉E. Each pair has nonzero difference shorter than 2, so its unit axes are distinct up to sign; the two pairs are separated by field membership.

## 3. Three free unit directions imposing exactly the intended torsion

Choose any sufficiently large positive even integer Q coprime to n so that 0<|w|<1 for w=(n/Q)z. There exist three units b1,b2,b3 with b1+b2+b3=w such that
    a1 b1+a2 b2+a3 b3 ∈ W   (a_j∈Q(i))
implies a1=a2=a3, where W=E+Q(i)e3 is a fixed countable Q(i)-vector space containing w.

Proof: let b1 range on the unit circle, put c=w−b1 (0<|c|<2 throughout), and take b2=(c/2)(1+i√(4/|c|²−1)), b3=c−b2, two unit axes before excluding accidents. All are real-analytic functions of the angle, with no zero denominators. For a coefficient triple not all equal the indicated combination cannot be a constant. If a2=a3 this follows from its nonzero b1 coefficient. Otherwise a constant combination would imply b2=k b1+d with fixed complex k,d. If k=0, the condition |w−d−b1|=1 for every b1 forces w=d, inconsistent with d being a unit. If k≠0, |k b1+d|=1 identically forces d=0, |k|=1. Then |w−(1+k)b1|=1 identically forces either w=0 or k=−1 and |w|=1, both excluded. Thus for any specified constant in W the solution set is at most countable by real analyticity. A countable union over coefficients and constants leaves an allowed b1. This is an existence argument, not a claimed finite numeric certificate for the auxiliary angles.

Use the six directions g=(1,ω,u,b1,b2,b3) as a Q(i)-basis of V=span_Q(i) g: any Gaussian-rational combination of the b's in span_Q(i)(1,ω,u) must have all coefficients equal k by the preceding property, and then equals k w outside E unless k=0. The first three are Gaussian-rationally independent by §2. Define A to consist of A0, the three b_j, and all six i g_l. Its actual group M is exactly the free Gaussian module Z[i]^6 in this basis, because ω²=−1−ω and v=3−3u. Thus A consists of 14 distinct axes, rank 12 and genuine relation rank two. The extra A phases are free: assign the b_j and the six i g_l phase 1/2 in addition to the genuine old central phases in §1.

We have e1∉V: if e1=x+Σ k_j b_j with x∈span_Q(i)(1,ω,u), then all k_j coincide by the property with W, and e1=x+k w with e1,x∈E forces k=0, contrary to §2. The element z belongs to V and has exact order n modulo M. Indeed nz=Q Σ b_j∈M. If an integer t gives t z∈M, write this as x+Σ a_j b_j with a_j∈Z[i], x in the first three Gaussian coordinates. Again all a_j are equal a and (t−a n/Q)z=x∈E forces t=a n/Q. Since t is integral and gcd(Q,n)=1, n divides t. In particular all e's lie outside V, since they differ from e1 by z,d1,d2 as appropriate. This verifies distinctness from old marks without using a rational saturation in place of M.

## 4. The full binary part, hereditary old density and actual old quotient

Put ζ=(3+4i)^a/5^a. For each of the six Gaussian basis slots g_l put ζg_l and conjugate(ζ)g_l in B. Put one more odd-denominator rational Gaussian unit rotation with odd real numerator in the first slot, chosen different up to sign from the finite set already used. There are infinitely many options, e.g. (1−4k²+4ki)/(1+4k²). Write ζ=(R+iI)/n: R is odd, I even and both numerators nonzero modulo 5, as evaluating i at +2 and −2 modulo 5 gives 1 and 0 for (3+4i)^a. In particular ζ and its conjugate are independent over Q and distinct up to sign from 1,i. Q(i)-basis independence separates different slots; the remaining A marks ω² and v each involve two slots, so B and A are disjoint up to sign. B has 13 marks, rational rank 12 and thus one actual relation.

All marks of F have coefficients in Z_(2)[i] in the displayed basis (rational numbers with odd denominator for the real and imaginary coordinates). On this actual subgroup take β=Σ real-coordinate residues modulo two. Every B mark has value one by construction, so its list is intrinsically binary. For any Y⊂F, the rel-ranks of Y∩A and Y∩B are at most 2 and 1, respectively, and their ranks are each ≤r(Y). Hence |Y|≤2r(Y)+3. The equality at Y=F is literal.

On each b_j slot, A includes b_j, while B includes the two ζ rotations. Their sum is (2R/n)b_j and gcd(2R,n)=1, so the actual H=〈F〉 contains b_j/n. Consequently z=(Q/n)Σ b_j∈H. The full actual G generated by F and all four e's is H⊕Ze1: the real differences d1,d2,z are all in H and e1 is rationally independent of V. On the other hand the exact order of z modulo M in §3 proves that K=(M+〈e1,e2,e3,e4〉)/M has torsion C_n and two equal classes twice (those of e1,e2 and e3,e4). This difference between the visible and full-old quotients is substantive.

## 5. Triple placement impossible, but whole D has full P

Any three outsiders contain one of the pairs e1,e2 or e3,e4. Their phase differences are always χ(d1)=χ(d2) in [4/9,5/9] for every central A phase. A closed length-1/3 arc cannot contain both members of either pair. Thus no circle character on all G, among *all* choices central on A, can put three outsiders centrally.

Nevertheless D has genuine P. On H extend the binary certificate above (it was already defined on H), then assign β(e1)=1 using G=H⊕Ze1. Since Q is even and n odd, β(z)=0, hence β(e3)=1 too. Absorb the mixed pair e1,e3 with B. For the complementary e2,e4 their difference has exact order n modulo M, as it is ±z plus elements of M. Keeping any fixed central A phase, its extensions allow all n equally spaced roots for that difference. Choose one of circular distance ≤1/(2n)≤1/3 from zero. A continuous common height shift then puts both endpoints in C. A and these two are the central side, while all others lie in the single actual binary-certified list B+e1+e3. No change of A partition is necessary for this full P, but one cannot demand three central outsiders.

## 6. The extremality condition that fails

Here D has total density five as asserted by its counts, but the old F is *not* a density maximizer among nonspanning full-menu subsets. Delete from F exactly i b1 and the two B rotations on the b1 slot. This leaves old rank 11 (the real b1 slot remains, its imaginary axis is gone). The retained rational span contains d1,d2,z via the unchanged original A0 and the three unchanged real b_j. Now add all four outsiders; they add only one rational rank because each differs from e1 by that retained span. The resulting set has rank 12<13 and size 28, i.e. density 4. In particular it cannot counterfeit the full high-m3 maximum-nonspanning δ3 / minimum-nonW hypotheses. What it genuinely excludes is a proposed uniform strategy using just the hereditary δ3 old partition, the correct true old quotient and rephasing to centralize three outsiders, even for unbounded cyclic visible order.
