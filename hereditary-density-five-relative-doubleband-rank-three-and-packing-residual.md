# Relative double-band gluing of a W core: complete rank-two and sparse rank-three affine target theorems, and an unbounded structural reduction at density five

Author manuscript, 31 December 2026 Beijing. This is a continuation of the independently doubly reviewed hereditary density-four W theorem (`hereditary-density-four-W-fullspan-or-scalar-critical-flat.md`). It supplies a relative extension mechanism even when the core has W or intrinsic P but **no scalar six-band character**. The new affine nearzero feasibility theorem is abstract (rational projections, arbitrary prescribed phases, not an equal-length physical assumption). It implies the following genuinely unbounded exclusion at density five:

**Main application.** Let D be inclusion-minimal without W, |D| = 2R + 5, with R its actual rational rank. Suppose no actual ambient residue basis has rationally spanning complement, and F is ANY inclusion-maximal mixed-deficient flat as defined below. Suppose this F has total density exactly 3, a meaningful but additional hypothesis; every critical F contains a density-three sublist, which alone does not establish equality of its own total density. Put E = D minus F and q = R - r(F). Then E has 2q + 2 marks and the mixed cut admits partitions E=I disjoint J, with I a true quotient rational basis and J independent in the true binary quotient. In EVERY such partition, the quotient rational relation rank of J is at least 4 (equivalently its rational span has rank at most q−2); consequently q≥6. In particular the existence of any one such packing with complementary J spanning, or even missing just one rational dimension, would give W and contradict minimality. The theorem applies at arbitrary total direction and relation count and arbitrary actual quotient torsion. It is not a proof of hereditary density five. Fullspan density-five and the genuinely multiply deficient packing case both remain open.

We retain the original Wang–Xue arXiv:2612.28987v1 Theorem 1.1 dependency, now in dimensions at most 3 in the new affine lemma. We also use previously demonstrated W preservation, not any converse from ordinary six, GOOD, M2, or ROOT.

## 1. Exact relative doubled-phase extension

Let F be any proper submenu of an actual finite genuine planar unit menu D, with actual H = H_F = <F>_Z, G = H_D. Let V_F denote its rational span and E = D minus F. Write rho for the rational vector matroid of the unreplaced vectors in V_D/V_F; b or beta for the genuine residue matroids as appropriate. The group G/H may have torsion; none of the phase prescriptions on H below are replaced by prescriptions on the saturation of H. For the projected rational vectors v_e, the rational rank of a list is its vector rank over Q, even though the physical directions have real ambient dimension two.

Write C=[1/3,2/3] mod1 for the closed central arc and L=[−1/3,1/3] mod1 for the closed nearzero arc, both invariant by sign. Then 2C=L. Let psi_H be the circle phase of any W certificate on F: the actual noncentral directions have unique signed lifts r_f∈(−1/3,1/3), whose generators (f,r_f) admit intrinsic parity one. 

Suppose E partitions into I,J with I rationally independent modulo V_F and J independent in the genuine binary quotient B=G/(H+2G). Define the true projected integer relation lattice on J by

    A = {a∈Z^J : sum_j a_j j ∈ H}.

This lattice can have nontrivial index in the saturated integer relation lattice of v_j. Every a∈A is even coordinatewise: reducing sum a_j j into B yields zero and the beta_j are independent. Therefore K=(1/2)A is an integer sublattice of Z^J. Its rational span is precisely the rational relation space among v_j, since rational relations into V_F can be cleared of all rational denominators into H (including the denominators of the representations in H). The literal rank of K equals |J|−rho(J). Define on K the actual target character

    lambda(k) = psi_H(sum_j 2 k_j j).

This is well-defined on the indicated lattice because 2k∈A. To extend W, it suffices to find values y_j∈L satisfying

    sum_j k_j y_j = lambda(k) mod1     for every k∈K.       (1)

Choose a central halfroot z_j∈C with 2 z_j = y_j, possible by 2C=L. Every original a∈A equals 2k, so its actual value relation is satisfied:

    sum_j a_j z_j = sum_j k_j y_j = psi_H(sum_j a_j j).

It follows directly from the defining relations that z_j and psi_H define a genuine circle character on H+<J>_Z, extending psi_H; extend further to G by divisibility of the circle. Equivalently the binary freedom places all J into central phases, without any requirement that the core's intrinsic binary parity extend into the ambient true residue space. No arbitrary "half of j" is inserted into G. Every new noncentral direction belongs to I. The lifted old bad subgroup in H⊕R and the new bad lifts from I form a direct sum, because their first-coordinate rational quotient classes in V_D/V_F are independent. Keep the old parity and give every new bad lift value1. This is W on D. No deletion index or scalar character on F was required.

Thus the task is an arbitrary **affine nearzero** feasibility problem (1) on the projected rational configuration J, not on the original physical unit menu. In solving it we may extend lambda from K to the larger true rational-relation lattice

    K_sat = ker(Z^J → span_Q(v_j), m ↦ sum m_j v_j)

by circle divisibility. This is an extension of the prescribed target character for a sufficient construction, not a change of the original subgroup H, not a replacement of the actual original row equations by falsely divided ones, and not an assumption that the actual quotient is torsionfree. A solution to the extended system necessarily solves the literal (1).

## 2. Abstract target and restriction/contraction principle

In this section take any finite indexed list of NONZERO vectors v_i in a finite-dimensional rational vector space. Repetitions or parallel vectors are allowed; no distinctness, norm, unit length or embedding dimension is assumed about these projected vectors. Denote by M their rational matroid, r its rank function, s=|S|−r(S) the nullity (relation rank), and R their saturated integer relation lattice, the true kernel of the map from Z^S to the actual free group generated by these rational vectors. A prescribed target tau is any character R→T (circle). A solution means **all** coordinates y_i in L with ∑ a_i y_i = tau(a) for all a∈R. Equivalent statements for a finite-index sublattice of R follow by extending its target as just explained.

We use two elementary structural observations.

**(a) Haar parameterization.** Extend tau to the full free coordinate lattice Z^S by divisibility; this gives one phase vector y^0, not necessarily in L. The other solutions to the unrestricted affine equations are exactly y_i^0 + alpha(v_i), with alpha a character of the actual free group generated by the v_i. Its character torus has dimension r(S). For Haar-uniform alpha, each coordinate is uniform in T; any indexed sublist of rationally independent v_i has jointly uniform independent coordinates in its own product torus. Indeed the map to those coordinate phases is surjective (prescribe values on the freely generated independent subgroup and extend), so Haar pushes forward to full product Haar. Offsets do not alter this. A forbidden coordinate means y_i∉L, i.e. in the open arc (1/3,2/3), of measure 1/3. The character torus is connected; closed endpoints of L are essential in tight union-bound cases.

**(b) Full flat elimination.** Let X be a full rational flat in S in the elementary vector-matroid sense: it contains every indexed vector whose rational image lies in its span. Suppose the restricted affine problem for X can be solved, for the target restricted to actual rows supported there. Fix that solution. On the remaining list S minus X, project the original row lattice to these remaining coordinates. The image is a sublattice of full rank in the rational relation lattice of the remaining projected vectors modulo span_Q X, because clearing denominators extends any rational projected relation to an actual row of the original rational vectors. Its kernel in R is exactly the rows supported in X, already satisfied by the fixed solution. The new target on the projected row image is tau(a) minus the sum of fixed coordinates times their coefficients in a; it is well-defined independently of the original row chosen to lift a projected row, and is additive. Extend this target to the full saturated projected lattice, by divisibility as before. The remaining vectors are nonzero in the new quotient because X is a full flat. Their relation rank is s' = s − (|X|−r(X)), by rational row projection or cardinality. If their affine problem can be solved for this target, the original problem is solved. This contraction is an operation on the TARGET-COMPLETION problem; it does not change the literal relation equations (1) that justified the W extension.

As a useful preservation property, if |Y|≤2r(Y) for every indexed Y⊆S and X is a tight flat with |X|=2r(X), then after contracting X the same hereditary inequality holds: for each remaining Y, |Y|+|X|≤2r(X∪Y), giving |Y|≤2(r(X∪Y)−r(X)). If the chosen flat is not tight, this preservation is not assumed. Some proofs below only need lower remaining relation rank and looplessness, and therefore do not require that inequality after contraction.

## 3. All loopless rank-two relation systems achieve every affine nearzero target

**Theorem A.** For any finite indexed rational vector list of nonzero vectors, if the relation rank s≤2, every affine target on its true relation lattice admits values y_i∈L. This is unrestricted in rational rank or list size.

For s=0 there are no constraints. For s=1, a nonzero primitive row a has l1 length at least two (all vectors nonzero). The image of independent representatives in [−1/3,1/3] under a is a closed interval of length (2/3)||a||_1≥4/3, whose circle projection covers. Solve the only basis equation.

For s=2, choose an actual integer row basis R0 (two by |S|). The real image Z=R0 [−1/3,1/3]^S is a compact centrally symmetric convex body of full dimension two, since R0 has rank2. A target vector t in T² is solvable iff the translate of Z by minus a real representative t meets the standard integer lattice Z². For any nonzero integral covector m in Z², its width on Z is (2/3)||m^T R0||_1. If every nonzero relation has l1 length≥3, the lattice width of Z is at least 2. If a target translate entirely missed the lattice, compactness and lattice discreteness would permit a slight dilation about its center still missing the lattice (within a fixed large compact neighborhood there are only finitely many lattice points). That centrally symmetric hollow body would have width strictly greater than2, contradicting the cited symmetric flatness theorem in dimension2 (Wang–Xue v1, Theorem 1.1). Hence every target is covered with the original CLOSED box, including endpoints where its width equals2.

Otherwise some nonzero row has l1 length exactly two. There cannot be a single nonzero coefficient (vectors nonzero), so its two coefficients are ±1 and the vectors have equal or opposite true rational projection. Let X contain ALL vectors in their common rational line. Its size is either 2 or3 because total relation rank is2, and r(X)=1. For the restricted affine problem use the one-dimensional connected character torus from §2(a), with at most three forbidden open inverse-image sets of Haar measure 1/3 each. At most two cannot cover by measure. If there are three and their union covered the torus, equality of total measures to one forces all pairwise intersections to have Haar measure zero. A nonempty intersection is open and has positive Haar measure, so they would be pairwise disjoint. Each is nonempty; a connected circle cannot be covered by three nonempty disjoint open sets. Thus some phase makes all X safe in L, also in the equality case. Contract this FULL flat using §2(b). The remaining list is loopless and its relation rank is s−(|X|−1)≤1, so the elementary cases already prove feasibility for the true induced target. This handles all short rows, even when the original lattice is not generated by the short row and another arbitrarily chosen relation. The theorem is rank-free in the rational span, with only its precise relation-rank hypothesis.

## 4. Complete sparse rank-three affine target theorem

**Theorem B.** Suppose the relation rank is at most 3 and EVERY indexed subset X of the rational projected list satisfies |X|≤2r(X). Then every affine target is achievable with all coordinates in L. Again no norm, physical dimension, integral primitiveness of the original target lattice, or rational-rank bound.

We may assume s=3, since Theorem A covers the other cases. Choose a true row basis R0 of size3. If there is no nonzero row of l1 length≤4, the box image Z=R0 [−1/3,1/3]^S has lattice width at least 10/3>3. Symmetric flatness in dimension3 rules out any lattice-free translate, as in §3.

Otherwise examine a short actual integer row. A row of support at most three yields a rationally dependent list of at least two nonzero vectors and rank at most2. Let X be the full flat spanned by these vectors. It contains all their list companions in the span. By the hereditary assumption |X|≤2r(X)≤4 and it has positive relation rank at most2. Theorem A solves its restricted affine problem. After fixing and contracting this full flat the remaining relation rank is at most2 and the vectors have no rational loops, so Theorem A applies again. We do not assert that the hereditary inequality survives the contraction of a nontight X.

The only possible short-row case not covered this way is a row with support four, necessarily all coefficients of absolute value1. We may suppose there is no dependent list with support at most3 (if there is one, apply the preceding full-flat argument regardless of l1 length of its relation). Hence this support has rational rank exactly3. Let X be its full rank-three flat. By the hereditary inequality its size is 4,5 or6. For size4 or5 its relation rank is1 or2, and the identical Theorem A contraction solves it and the remainder. For size6, X itself has relation rank3 and every sublist of at most three vectors is rationally independent. We now solve that genuinely affine case directly, without any assumption that a failed translate must have some special symmetric extremal form.

### The uniform rank-three six-vector moment argument

On the connected Haar character torus of these six rational vectors, with any fixed affine offset y^0 as in §2(a), put T_i equal to the indicator that its coordinate is outside L. Then each T_i has success probability 1/3 and each triple (in particular each pair) of distinct T_i is jointly independent: its three actual vectors are rationally independent, and its coordinate phases are product-uniform even after translating by y^0. Write N=T_1+...+T_6. Without asserting joint independence of all six, the first three factorial moments are

    E N = 6/3 = 2,
    E[N(N−1)] = 6·5/9 = 10/3,
    E[N(N−1)(N−2)] = 6·5·4/27 = 40/9.

Therefore E N²=16/3 and E N³=148/9. Use the cubic polynomial

    p(x) = −(x−1)(x−3)(x−4)/12.

For integer x in {0,1,...,6}, p(0)=1; p(1)=p(3)=p(4)=0; p(2)<0 and p(5),p(6)<0. Hence p(N) is pointwise at most the indicator that N=0. Its expectation is determined by the three displayed moments:

    E p(N) = −(148/9 − 8·16/3 + 19·2 − 12)/12
           = 1/54 > 0.

Thus Haar probability of no forbidden coordinate is at least 1/54. This proves an arbitrary-target affine extension on the entire rank-three flat of six marks, genuine even as to nontrivial affine shifts and with any allowed rational integer frequencies. Its contraction leaves relation rank zero, so all remaining nonzero projected vectors are independent, and their remaining affine problem is trivial. This closes Theorem B, including the uniform U_{3,6} case that could not be settled by width 8/3 versus the dimension-three flatness bound alone. The moment argument is exact, with no sampling or enumeration of geometric menus.

## 5. General unbounded decomposition consequence

Theorems A and B apply to affine systems irrespective of the rational rank, the original core's intrinsic parity dimension, and the size of the outer set. More generally any rational configuration that can be reduced by a flag of eliminations of full flats, each satisfying Theorem A or Theorem B in the current rational quotient, followed by another such terminal list, achieves every affine nearzero target. This follows by §2(b) successively, with the induced target extended at each step. This statement also allows arbitrarily large *total relation rank*, for instance many disjoint full-flat relation blocks of rank one, two, or sparse rank three and independent residual directions. One must really check looplessness and the relevant current sparse hypothesis; the statement is not a claim every higher-rank configuration has such a flag. In particular, repeated tight-flat elimination preserves hereditary |X|≤2r(X) throughout and yields a direct sufficient structural criterion for the arbitrary-rank sparse problem.

## 6. Actual density-five application, no-fullspan branch

Let D be hypothetically inclusion-minimal without W and have delta(D)=|D|−2R=5. Then every proper subset has W. Use the already proved and independently audited general deficit-gap lemma of the hereditary-density-four W manuscript, §2: delta(X)<5 for each proper X, and delta(X)≤3 for each NONSPANNING X. Its proof takes the true rational quotient, applies two-independent-set W absorption and, when a nonspanning subset has gap one, the surplus-one single-row central extension. Hence the gap concerns actual W, not a minimum nonROOT or nonordinary menu. We use the earlier hereditary density-two actual scalar theorem (six-colors-relation-rank-thirteen.md §1) and the earlier scalar mixed-cut gluing lemma of the same hereditary-density-four W manuscript (§3).

Assume no true G/2G basis has rationally spanning complement. Let b(X)=rank_F2(X mod 2G). Choose ANY inclusion-maximal F⊂D with m(F)=|F|−r(F)−b(F)>5, possible by matroid union of the true rational and actual residue matroids (their disjoint bases of full rank would be exactly the excluded fullspan split). By the exact mixed-cut calculation in that manuscript, F is proper and nonspanning, m(F)=6, E=D minus F, q=R−r(F)>0, with rho(Y)=r(F∪Y)−r(F) and beta(Y)=b(F∪Y)−b(F) for Y⊆E, satisfying

    rho(Y)+beta(Y)≥|Y|+1 for all nonempty Y⊆E,
    rho(E)+beta(E)=|E|+1.

In particular all projected directions are nonzero. The matroid union theorem on these two quotient matroids gives a partition of E into I rational independent and J beta independent; grow I to full rational basis by moving suitable members from J, which preserves J's beta independence. No common basis theorem for three matroids is assumed here. The scalar gluing from the earlier manuscript would give W of D if F admitted a scalar six-band character. It does not. Every sublist of F is nonspanning in D and has delta≤3 by the above gap. The true hereditary-density-two scalar theorem implies some subset X⊆F has delta(X)=3 (otherwise F scalar).

Note carefully that this does not prove delta(F)=3: a nonscalar sublist of density3 can lie in a larger list whose total density is smaller. The exact mixed-cut identity m(F)=6 merely gives delta(F)=6−(r(F)−b(F)). The following main structural application treats equality delta(F)=3 explicitly rather than claiming it is automatic. 

**Precise application for a density-three critical flat.** Suppose the chosen critical F has delta(F)=3. Then |E|=2q+2 and for every Y⊆E whose quotient rational span is proper (rho(Y)<q), F∪Y is nonspanning, so

    |Y| ≤ 2rho(Y)                 (relative hereditary sparsity on nonspanning sets).       (2)

For every actual mixed packing E=I disjoint J with I rational basis and J beta-independent, |J|=q+2. If J spans the quotient, its relation rank is exactly2; Theorem A combined with §1 extends W from F to D, contradiction. If J misses precisely one rational dimension, its rank is q−1 and its relation rank is3. Now all subsets of J are nonspanning, so (2) supplies precisely the hereditary hypothesis of Theorem B. That theorem and §1 again give W. More generally any J admitting the contraction flag of §5 is excluded, without requiring it to span the quotient or have low total relation rank. Therefore every mixed packing at this critical F has rank(J)≤q−2, and none has such a contraction flag. Since J is nonspanning, (2) gives q+2≤2rho(J)≤2q−4, implying q≥6. This exclusion applies at unbounded q and eliminates all near-fullspan residue packings even when their core has no scalar phase.

**Other critical densities.** Without the additional delta(F)=3, put a=5−delta(F)≥2. Then |E|=2q+a, |J|=q+a, relation rank of J is at least a. If a=2 the above applies; if a≥3, the same extension mechanism applies whenever the actual packing J meets Theorems A, B or §5. For a wholly spanning J with relation rank3 (a=3), Theorem B additionally needs actual hereditary |Y|≤2rho(Y) for every Y⊆J; it cannot be inferred from the gap at a core of density2, and indeed |J|=q+3 exceeds 2q for small q. Thus no unconditional assertion covering all these critical densities is made here. We have not proved that maximally mixed-deficient F itself has density3 merely because it contains a density3 sublist, and deliberately keep that as a remaining structural issue.

This author result is a relative affine-target and W-extension theorem plus a structural exclusion and sharp bookkeeping for one significant density-five critical-flat setting. The condition of at least two missing rational dimensions in every packing (not just a total finite count) is what remains in its precise delta(F)=3 branch. It does not establish existence of a suitable packing at every no-fullspan D, hereditary density five in general, or unrestricted planar six-colorability. Independent Cold1/Cold2 review requested, especially actual half-row target integrity, affine restriction/row-image extension, flatness use and the Haar cubic inequality.

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. Working manuscript or review, not a peer-reviewed publication. Review date: 31 December 2026 (Beijing).

