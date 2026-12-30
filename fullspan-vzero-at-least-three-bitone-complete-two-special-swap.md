# Complete coloopless full-span V-zero class exclusion when at least THREE members carry bit one

Author theorem, 30 December 2026 Beijing. The independently reviewed bounded-anomaly theorem for the coloopless class with |Z_b|≥3 is now upgraded to a complete contradiction. Its common-plane at-most-two special patterns cannot repeat: a repeated rank-two row would be an actual binary coordinate evaluation supported only on x in a genuine bad rank-three F_x, contradicting primitive column x. A non-paired case thus has exactly two marked special rank-two rows, whose difference is one genuine pair mask. A single true residue-basis exchange with an active singleton transfers that pair to an impossible pair in the new genuine rank-three bad core. The proof carefully accounts for additional bit-zero members of the NEW full V-zero proportional class (coloops of F_x), and never assumes the selected support itself is that entire class. Together with the audited |P|≥5 exclusions, this solves the coloopless class sizes3,4 when at least three bit-one members, at arbitrary rank, and in fact gives the stated ≥3-bit-one theorem beyond a size threshold. It is NOT a full density-four W or whole-plane theorem; one/two bit-one members and possibly coloop-containing complements remain.

## 1. Exact setting and previously reviewed facts

Assume D genuine indexed distinct unoriented planar unit directions, G=<D>_Z free rank r, |D|=2r+4. T an ACTUAL G/2G residue basis and its complement J full rational rank r with no rational coloop. Thus J true relation rank4. Let b=b_T be the ambient bit assigning every T residue one. In a no-P residual let the nonempty bit-one set Z_b={p∈J:b(p)=1} lie in one true nonzero proportionality class P of relation columns (necessary by the reviewed intrinsic parity k=0 two-column swap). We assume here
    |Z_b|≥3.
P may also contain bit-zero directions. No-W implies no intrinsic parity certificate P-factorization; to distinguish notation, marked class P and certificate are not the same object.

Put K=J minus P. It is a genuine bad-threeband rank-three list with no rational coloop (otherwise extend three-band from K to the proper outer subset P minus Z_b freely modulo K and let ambient parity separate all others). Each true relation column c_k of K is primitive nonzero, each rational proportionality class size≤2, by the reviewed genuine bad-rank3 primitive and class theorems. All K residues b=0.

For x∈T let a_x denote rational T coordinate, reduced mod2 legitimately because T actual residue basis ⇒ T a basis of the actual 2-local group (odd determinant in an integer G basis). Let R_x=(a_x(k) mod2:k∈K) binary row, and S_x its indexed support. Its support rank always means rational rank of the genuine K relation columns, not physical dimension of these unit vectors.

We invoke the following precise previously independently dual-reviewed results, in their actual settings.

1. **Special-row bound** (large V-zero class theorem and coloop extension): every K row support rank≤2. A rank-two row x must be special, i.e. its ambient coordinate row on all P equals the bit pattern b|P. Indeed the flipped central requirement F_x=(K minus S_x)+Q_x+x with Q_x={p:a_x(p)=b(p)}; proper Q_x has no relative relation over K; adding x can add≤1; K minus S_x relation rank3−rank support. Thus if support rank3 or rank2 with Q_x proper, F_x relation rank≤2 giving P. In special rank2, Q_x=P and F_x=(K minus S_x)+P+x is genuinely bad-threeband rank3, and x a genuine rational noncoloop: K remainder rank1 in relation degree, P adds at most one relative relation, x one; both increments must occur for bad rank3. These statements also hold if J has rational coloops (all included central), although our original and exchanged complements below are coloopless.

2. **Common-plane / at-most-two patterns** in the exact COLLOOPLESS |Z_b|≥3 case of `fullspan-vzero-coloop-extension-special-support-anomaly-structure.md` §4: if any rank-two K row occurs, all rank-two row supports have pairwise difference support-rank≤1. Any nonzero rank-one binary K row is exactly the full mask on a genuine two-member proportional class (evaluate the ambient bit on the true relation lattice; both equal up to sign nonzero primitive columns must sum zero mod2). Hence the distinct rank-two patterns number AT MOST TWO, and if two occur they differ in one complete genuine pair mask (otherwise differences to a fixed one along two different disjoint pair masks yield rank2). All active singleton classes have binary residue given by the indicator u of the T indices with rank-two rows; on rank-one rows they cannot occur and their rank-two row value is constant because only complete pair masks differ. If such an active singleton exists, u nonzero and has EVEN weight because K has b_T zero. All these facts use true column geometry, not merely ambient residue rank.

3. **At most one active singleton theorem** (`fullspan-vzero-general-pair-sums-at-most-one-active-singleton-mixed-compression.md`, dual PASS): for ANY such K with at most one genuine singleton proportional class of nonzero ambient residue, arbitrary pairs (including unequal residues) are handled by actual whole/half pair-sum compression and a complete mixed rank-three phase. Its extension to P gives true scalar-sixband whenever the actual projected total weight after compression at least3. In particular this holds for |P|≥3 because each coefficient of projected generator nonzero (actual lattice w or integer w/2). Thus in our |Z_b|≥3 no-W residual there must be AT LEAST TWO distinct active singleton classes of K. This fact is independent of total cardinality and includes the prior all-zero and equal-residue paired cases. We do NOT use its low-weight-two unequal-residue residual as solved.

By point 3 and point 2 there is at least one rank-two row (an active singleton cannot occur in a rank-one row). We will show the entire residual impossible.

## 2. Exactly TWO marked special rank-two rows, with opposite members of one true pair

First strengthen the at-most-two DISTINCT rank-two pattern result to at-most-two actual marked rows: no two distinct T labels can have identical rank-two support.

Suppose x≠y in T both rank-two with R_x=R_y. Both special by fact1. F_x=(K minus S_x)+P+x is a genuine bad-threeband rank3, x a rational noncoloop. Evaluate the actual ambient binary functional a_x+a_y on all indexed F_x directions:
- on K minus S_x both row values zero, since R_x=R_y;
- on P both equal b(p) by specialness, so cancel;
- on x itself a_x(x)=1, a_y(x)=0.
Thus its value pattern on F_x supported ONLY at x, with value1. Applying this true character to any actual integer relation on F_x shows its coefficient at x EVEN. But the actual rank-three bad-core theorem says the nonzero true relation column at x is primitive, hence there exists a genuine integer relation with odd x coefficient (otherwise its column gcd divisible2). Contradiction. Thus no duplicate marked rank-two rows. This uses actual ambient mod2 evaluation of genuine relations and primitive deletion only in bad rank3.

By fact2 the number of marked rank-two rows now at most2. It is positive and even because an active singleton exists and its actual ambient residue the rank-two indicator u has even weight. Consequently there are EXACTLY TWO distinct marked rank-two rows x,y. Their patterns differ by one complete true pair mask by fact2; denote that genuine two-member proportional class of K as Q={k1,k2}. In particular
    R_x + R_y = 1_Q,           u = β_G(x)+β_G(y)         (A)
where the right equality for u is in the actual ambient binary vector space using T basis. Every genuinely active singleton of K has exactly this residue and belongs to BOTH S_x,S_y. (All old rank-one rows are complete pair masks and thus vanish at every genuine singleton.)

The two rows must contain precisely OPPOSITE members of Q. To prove this, again evaluate a_x+a_y on F_x. On P it vanishes by specialness, on x equals1, and on K minus S_x its support is precisely Q minus S_x by (A). If both Q members in S_x, this character supported only x, impossible by primitive column. Similarly both in S_y impossible. Since Q is exactly their symmetric difference, membership of each Q member is reversed between the two rows; therefore each row contains exactly one. Label
    S_x∩Q={k1},    S_y∩Q={k2}.                           (B)
The same evaluation on F_x now has support exactly {x,k2}. Because x true column nonzero primitive, k2 MUST be a genuine noncoloop of F_x: otherwise every actual relation would have k2 coefficient zero, even x coefficient by this ambient character, contrary to primitive x. In fact their mod2 columns in any true F_x relation matrix equal and nonzero, but rational proportionality is not yet claimed.

All other T rows have support rank≤1, hence either zero or a full pair mask. Consequently the ambient residue vectors at the genuine old pair Q have the form
    β_G(k1)=β_G(x)+v,     β_G(k2)=β_G(y)+v,              (C)
where v uses only original T basis indices different from x,y (both receive the same bit in every rank-zero/one row). As b_T(k1)=0 and b_T(x)=1, v has ODD weight in those remaining T coordinates. In particular there is a genuine basis direction z∈T minus {x,y} with v coordinate1. Its K row is nonempty and contains Q, hence EXACTLY the full Q mask (since rank≤1 and that original proportional class has precisely two marked directions). Thus
    R_z=1_Q.                                            (D)
No assumptions about total size, length of h anchors, or primitive rows in a rank-four menu have been used.

## 3. One genuine basis exchange and the full new proportionality class

Choose an active singleton k∈K. There are at least two by fact3, so this k lies in BOTH S_x,S_y and is distinct from Q. Its actual residue is u from (A). In particular x coordinate1, y coordinate1 and z coordinate0. Replace x in T by this k:
    T'=(T minus x)+k,
    J'=(J minus k)+x.
This is an ACTUAL ambient G/2G residue basis exchange because a_x(k) odd. The character assigning T' all one is exactly b'=b_T+a_x (k old b0, x coord1, old retained T x coord0). J' still spans rational rank r, since original k noncoloop in J.

J' in fact has NO rational coloop. The original k is singleton also in the TRUE J rank-four relation-column proportionality classes: if any other nonzero J column were rationally proportional to it, it cannot lie in P (restriction to K relations would give zero at both, whereas c_k nonzero), and otherwise its restriction to K would be proportional to c_k, contradictory to the singleton assumption in K. Therefore annihilating the original J column of k (restrict rows supported J minus k) leaves every other old column nonzero (linear duality of nonparallel columns), hence all old J minus k directions noncoloops in their genuine sublist. These literal relations persist in J', and new x is noncoloop because J minus k already spans r. Thus J' exact rank4, all noncoloops. The argument is rational rank duality with denominator clearing into actual relations, not a claim deleting k leaves the actual INTEGER group unchanged (not required).

Let
    P' = S_x minus {k}.
The directions of J' with b'=1 are EXACTLY P': on P old bit pattern special at x so cancels; on x new b'=0; on K minus k old b0 so new bit exactly row x. Moreover J' minus P'=F_x. Since F_x has genuine relation rank3 and J' relation rank4, all P' relation columns lie in the one-dimensional annihilator of the true rational row subspace supported on F_x. They are nonzero (J' coloopless), so all proportional. Let P'' be the FULL rational proportionality class in J' containing P'. Some bitzero members of F_x may also lie in this class: precisely those F_x rational coloops whose J' columns vanish on the F_x relation row subspace. We DO NOT identify P' and P''. Put K'=J' minus P''. This is F_x minus those additional F_x rational coloops. Hence K' genuine relrank3, no coloop, bad-threeband (the old bad F_x would extend any threeband from K' by freely assigning its rational coloops). Equivalently follows the standard V-zero core construction in the new genuine T',J' setting.

x and k2 are genuine noncoloops of F_x by §2, so both remain in K'. In fact all further use of row supports on K' is simply restriction of the computed binary support on actual F_x; removing its possible extra coloop directions cannot remove x or k2. This check is essential when there are bit-zero members in the new outer class.

There are at least2 bitone directions in P': both original active singleton directions (at least two) and k1 belong to S_x; removing k leaves at least one other original active singleton plus k1, distinct. Thus |P'|≥2. (If one tried the argument with only one active singleton, this cardinality may drop, but that case already solved by previous theorem.) All other members of P'' if any have bitzero; no assumption their coordinates are special.

## 4. Two new coordinate rows give a primitive-class contradiction

Use the exact ambient coordinate change modulo2 for the actual basis T' replacing x by k (whose x coordinate odd). For any retained basis direction t≠x, its new coordinate functional mod2 is
    a'_t(d)=a_t(d)+a_t(k) a_x(d).
The new coordinate at k is old x-coordinate. These identities follow directly by expressing old x in new basis modulo2, or elementary residue basis inversion. We only use the retained directions y,z (distinct from x and k).

### New y row

Since k an active singleton, a_y(k)=1 by (A), so a'_y=a_y+a_x. Its support on F_x computed in §2 is EXACTLY {x,k2}. As both stay in K', its support on the new genuine bad-rank3 core K' is exactly {x,k2}. On P'=S_x minus k, its support is S_x∩Q={k1}, by (A),(B). In particular among the at least two genuine bit-one P' members of full P'', at least one other has new y coordinate zero. Therefore this y row in the new fullspan T',J', outer class P'' setting is NOT special: its coordinate pattern on P'' cannot equal b'|P'', regardless of any extra bitzero class members.

Apply the already reviewed special-row bound (fact1) now to the new setting. As no P certificate still holds, the row support in true K' relation columns must have rank≤1. Those columns of x and k2 nonzero. Hence the two lie in one and the same rational proportionality class of K'. Its total allowed weight≤2 by genuine bad-rank3 theorem, so this class consists EXACTLY of x and k2, each primitive and equal up to sign. No third member in K' can be proportional. Notice that x is the former basis direction; the proof gives a real proportionality class of the NEW actual relation matrix, not just an equality modulo2.

### New z row

Choose z from (C),(D), an old T direction different from x,y with old K row exactly Q. Because active singleton k residue u=β(x)+β(y), its z-coordinate zero. Thus a'_z=a_z unchanged. Its support on P'=S_x minus k is EXACTLY {k1}, since R_z the complete Q mask and only k1 in S_x. Therefore this row also NOT special for outer full P'' in the new setting, as there is another bit-one P' member missing. Again its true K' relation-column support rank≤1.

But its K' support CONTAINS k2 (old coordinate z(k2)=1, and k2 retained) and does NOT contain x (old basis directions x,z distinct so a_z(x)=0). We just proved the unique genuine proportionality class of k2 in K' is exactly {x,k2}. A rank-at-most-one support containing k2 cannot contain any other nonproportional column; with x absent no other member of that class exists. Hence its support must be the singleton {k2}. This is impossible for an actual ambient coordinate functional evaluated on TRUE integer relations of K': such support would force every coefficient at k2 even, whereas its true nonzero rank-three bad-core column primitive. Contradiction.

The contradiction resolves all non-paired cases that could still survive the audited at-most-one-active-singleton theorem under original |Z_b|≥3. No relation with only a rational saturation anchor has been substituted for a true integer relation. All coordinates used are actual ambient G/2G functionals, all rank3 primitive uses apply to genuine bad-threeband K or F_x/K', and no false assertion that the swapped displayed P' itself is the entire new class.

## 5. Exact conclusion

Under the original genuine full-span ACTUAL ambient residue basis T, rationally fullspan COLOOPLESS J, nonempty bit-one set in one rational proportionality class P, |Z_b|≥3, there is no non-W menu:
- if at most one genuinely active singleton in K, audited generalized pair-sum compression gives true scalar-sixband (outer class size≥3);
- if at least two, §§2–4 give a contradiction to no-P and hence to no-W.

This is a complete theorem at arbitrary total rank for these hypotheses. In view of the already reviewed class-size≥5 theorem, it completes the |P|=3,4 class branch with ≥3 bit-one members. The proof itself never uses a total size bound, nor even the established local support≤6 count. We use only the common-plane at-most-two-pattern conclusion and genuine residue basis swaps. No dependence on actual index-one deletion of D beyond whatever earlier hypotheses required for the invoked general setting; nothing in this new contradiction derives or assumes saturated subgroup membership.

Original one/two bit-one member classes (including size2 low unequal pair, size3/4 low width structures), original complements with rational coloops for this ≥3 result (coloop-stable width/support theorem is reviewed but this exact swap proof assumed original J coloopless), no fullspan actual basis, higher-defect mixed terminals and the whole plane problem remain. We do not claim W=P; the already-solved scalar compression gives W.

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. This working manuscript or review is not a peer-reviewed publication. Review date: 30 December 2026 (Beijing).

