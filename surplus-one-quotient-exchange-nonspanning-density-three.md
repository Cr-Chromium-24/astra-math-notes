# Surplus-one quotient exchange: every nonspanning density-three core of a minimum non-P density-four menu is extendable

AI-assisted working manuscript (GPT-6.2 Astra Ultra), independently checked by two reviewers on 30 December 2026 (Beijing); not peer reviewed. Neither the Hadwiger–Nelson problem nor whole-plane six-colorability is claimed to be solved.

Author theorem, 30 December 2026 Beijing. This supplies a new direct ordinary P-preserving extension, independent of scalar minimum nonROOT classifications and intrinsic half-class compatibility. It closes the entire nonspanning proper-density-three-core branch of a hypothetical **minimum non-P** density-four genuine unit menu. A separate statement gives the earlier strict mixed critical-cut application directly. These theorems are unbounded-rank; they do not settle full-span density-four residuals or the entire plane.

## 1. Actual quotient notation and single-row central extension lemma

Retain the established P-factorization definition: a circle character ψ_H on actual H=<F>_Z whose noncentral core directions B₀ have an intrinsic F₂ parity b₀ on L₀=<B₀>_Z, sending each of them to 1. Central means the closed interval C=[1/3,2/3] mod 1. We never require this parity to extend to H or to G.

Let D be a finite indexed genuine unit menu, F a proper core, G=<D>_Z, E=D minus F. Let Q=G/H be the ACTUAL finitely generated abelian quotient and ρ the rational quotient-direction matroid of E in Q⊗Q, rank q=r_D−r_F. This is the actual rational direction matroid modulo span_Q F, not its dual relation-column matroid. For W⊂E the projected integer relation lattice on W is

    R_W={a∈Z^W : Σ_{w∈W} a_w w∈H}.

It has rational rank |W|−ρ(W). Indeed the rational quotient relation space consists of sums into span_Q H; clearing all denominators of that sum and of its coefficients recovers a genuine row of R_W. This lattice need not be primitive in Z^W, since Q can contain torsion.

**Single-row extension lemma.** Suppose E partitions into W and J, W has exactly one actual projected relation degree, and J is rationally independent modulo H. Let a≠0 be a true Z-generator of rank-one R_W (not merely a primitive generator of its rational saturation). If

    Σ_{w∈W}|a_w| ≥3,                                      (1)

then ANY P certificate on F extends to a P certificate on D. More generally the same conclusion holds if the actual phase ψ_H(Σ a_w w) belongs to the circle image Σ a_w C.

Proof. Write h_a=Σ a_w w∈H. Assign central values x_w to W such that

    Σ a_w x_w = ψ_H(h_a) mod1.

The real lift of Σ a_w C is a closed interval of length Σ|a_w|/3, including the cases of negative or zero coefficients. Under (1) its projection covers the whole circle, so this equation always has a solution. Any relation of W into H is an integer multiple of its true generator a, hence the assignment satisfies all actual relations. It defines a genuine homomorphism on H+<W>_Z extending ψ_H: if h+Σ n_w w=0, the row n belongs to R_W and its value equation holds. Extend further to G using circle divisibility. This step does NOT require choosing central roots in a saturated quotient without checking equations.

J is rationally independent modulo H, so its genuine integer-generated group is free on J and intersects H (hence L₀) trivially. Assign its generators parity 1 and combine by actual direct sum with b₀. The true noncentral subgroup of the full extended phase is contained in L₀+<J>_Z because all W were made central. Restrict the combined binary character to that subgroup, yielding P. No old one-spare mixed parity compatibility required, and no fixed M2 or ambient additive binary claim.

For rank-one R_W supported on two axes, if it has l₁-length2 its generator has their two coefficients ±1, in which case the target admissible arc is closed nearzero [−1/3,1/3] modulo1 (since ±C=C, C+C=C−C as circle sets). We explicitly exploit this short-relation case below.

## 2. General rational surplus-one theorem with q≥1

**Theorem.** Let F be P-factorable, q≥1, and E have |E|=2q+1. Assume for every proper subset X⊊E,

    |X| ≤ 2ρ(X).                                             (2)

Then D is P-factorable. No assumptions on torsion of Q, its finite place structure, projected binary ranks, actual half-core groups, or field coordinates.

Proof. Condition (2) for singleton X implies every quotient-direction element is nonloop (E has at least3). Delete any e∈E. The remaining E minus e has size 2q and by (2) has quotient rational rank q. Apply the ordinary two-copy matroid union theorem to the genuine rational quotient matroid restricted to E minus e. For every subset X of it, inequality (2) gives |X|≤2ρ(X), so the whole E minus e partitions into two rationally independent sets I₁,I₂. Each has size≤q and their sizes sum2q, thus both are genuine quotient rational bases.

### q≥2

Every rational parallel class of the outside quotient-direction matroid has at most two elements. Indeed a triple of distinct parallel elements would be a proper subset of E (|E|≥5) with rank1, contrary to (2). Fix the deleted e. At most one of the two bases I₁,I₂ contains a direction parallel to e, because its parallel class contains at most one further element and bases disjoint. Choose the basis I_i containing no parallel mate of e, and take

    W=I_i plus e,       J=the other basis.

W has rational quotient rank q, size q+1 and exactly one true projected integer relation degree. Its unique projected relation has support at least three: no singleton support because all outside quotient vectors are nonzero; no two support because the rational relation would be a dependency within I_i or between e and a parallel I_i element. Hence any true integer row generator a has Σ|a_w|≥3, irrespective of its actual subgroup index or gcd. J is genuinely quotient rational independent. The single-row extension lemma applies.

### q=1

Now E has exactly three marked directions, all nonzero in the one-dimensional rational quotient space. For any two-element W its actual projected relation lattice has rank one; its nonzero generator has both coefficients nonzero. If any of the three pairs has a generator of l₁-length≥3, take that pair W and the remaining singleton J. The previous lemma applies.

Otherwise all three pairs have l₁-length exactly2. Thus each pair has actual signed difference in H, after possibly flipping either direction orientation. Choose one direction e₁ as reference and flip the other two so all three e₁,e₂,e₃ have the same ACTUAL quotient element mod H. This makes sense because all quotient directions are rationally nonzero, so a class cannot equal its negative; orientation changes do not alter any central arc or intrinsic parity criterion. In particular e_i−e_j∈H for each pair. For the chosen P character ψ_H, put t_i=ψ_H(e_i−e₁) in the circle (t₁=0).

At least one unordered pair has t_i−t_j in closed nearzero [−1/3,1/3] modulo1. Otherwise all three pairs would have strictly central differences, so all three points distinct and, ordering them cyclically, each of the three consecutive arc gaps strictly greater than 1/3 (each such gap is their oriented difference mod1 lying in (1/3,2/3)). Their sum is1, impossible. This is a pure circle identity including endpoint cases: at gaps exactly1/3 the nearzero closed condition already holds.

Choose that pair W and the remaining singleton J. The actual row generator on W is (1,−1) up to sign (true equality into H; coefficient vector primitive and there is no other rational relation). Its target ψ_H(e_i−e_j) lies in C−C, so the more general form of the single-row extension lemma applies. Equivalently choose a common quotient phase α so the two α+t_i, α+t_j both lie in C, which is possible exactly for this difference arc. The remaining J direction is rationally independent modulo H. Thus P extends for any already chosen P core phase, even in this all-short-pair case.

This proves the theorem in all q≥1. The only excluded q=0 case has E a singleton of full rational span dependence: the actual projection relation a=m in that case may be m=1 or2, not addressed by this theorem.

## 3. Consequence for a hypothetical minimal non-P density-four menu

The previously fully proved and independently double-audited hereditary density-three P theorem gives:

- Every genuine finite menu with |X|−2r_X≤3 for all its subsets is P-factorable.
- If D is inclusion-minimal non-P, every proper subset F has strictly smaller δ_F=|F|−2r_F than δ_D. This latter conclusion came from actual rational two-disjoint-bases P absorption with no scalar nonROOT minimality, and applies to P specifically.

Assume D is minimum non-P with δ_D=4. Then all proper F satisfy δ_F≤3 and are P by minimality (also by the hereditary δ3 theorem). Suppose some proper F satisfies δ_F=3 and is NONSPANNING, so q=r_D−r_F≥1. It follows directly by density arithmetic that

    |E| − 2q = δ_D−δ_F =1.

For every proper subset X⊊E, the enlarged core F∪X is proper D, hence δ_{F∪X}≤3=δ_F. Since ρ(X)=r_{F∪X}−r_F, this says exactly |X|≤2ρ(X). Therefore §2 applies and extends P to D, contradiction.

**New necessary structure:** Every nonspanning subset F of any inclusion-minimal non-P genuine menu of total density4 must have δ_F≤2. All full-span proper subsets still only known to have δ_F≤3. In particular this closes the entire former nonspanning critical core branch with δ_F=3, irrespective of the actual 2-primary torsion rank or depth, independently of how the old scalar minimum nonROOT critical flats were selected. No inference of this necessary structure for a mere minimum nonROOT menu, nor an assertion that a non-P menu cannot be ordinarily six-colorable by some other method.

For any hereditary δ≤4 menu which is not P, an inclusion-minimal non-P subset must have total δ4, by the hereditary δ3 theorem and the proper-density reduction. The new nonspanning restriction applies to that inclusion-minimal subset. It is still possible a hypothetical obstruction has only full-span density-three proper cores, including single noncoloop deletions, and we do not eliminate these here. The theorem is not simply “increase a finite size threshold”: it removes a whole arbitrary-rank family of proper-core structures.

## 4. Separate direct application under old strict mixed one-spare hypotheses, δ_F=3 and torsion rank2

For completeness here is an independent sufficient condition that was the initial insight before the rational strengthening in §2. Assume E and F as above, q≥1, β the actual quotient-residue matroid represented by e mod (H+2G) in Q/2Q; let t=dim_F₂ Q[2] (2-primary torsion rank), so rank β=q+t. The original old strict one-spare cuts were

    ρ(X)+β(X) ≥ |X|+1 for every nonempty X⊂E,
    ρ(E)+β(E)=|E|+1.

Assume t=2, so |E|=2q+1. This includes the precise old maximal-critical-flat δ_D=4, δ_F=3, q=k+1 old setting when those strict cuts hold, but we use them solely as given hypotheses, not inferred from minimum non-P.

Let α be the free quotient-residue matroid of E in (Q/Tor(Q))/2(Q/Tor(Q)). It has rank q because E generates Q, and its residue columns are images under the canonical full-to-free quotient map from Q/2Q. The kernel has binary dimension exactly t=2 (odd torsion vanishes mod2), so α(X)≥β(X)−2 for every X. An α-independent subset is genuinely rationally independent in Q⊗Q, since integral relation coefficients with gcd1 would give a nonzero residue relation in the free quotient.

Let ρ⁺ denote the one-elongation of the rational quotient matroid on E: its independent sets have |X|−ρ(X)≤1 and the rank formula is min(|X|,ρ(X)+1). This is a genuine matroid, e.g. ordinary matroid union of ρ and the rank-one uniform matroid. For every ρ-dependent nonempty X,

    ρ⁺(X)+α(X) ≥ ρ(X)+1+β(X)−2 ≥ |X|.

For ρ-independent X the same inequality holds as ρ⁺(X)=|X|. Empty X also trivial. Thus matroid union partitions E into W independent in ρ⁺ and J independent in α. Their maximum sizes q+1 and q sum |E|, so sizes exactly these; W actual quotient rank q and projected relation rank1, J actual rational quotient basis.

The sole actual projected row generator a on W cannot have l₁-length1 or2. The strict cuts for singletons force ρ(e)=β(e)=1, hence there are no genuine quotient loops or one-element relation supports. A length2 relation would thus be ±e±f∈H for distinct e,f, giving their quotient rational vectors proportional and their β residues equal nonzero. On that pair ρ+β=2, contrary to the strict mixed cut value≥3. Hence (1) applies, extending any P core. In particular even the actual deep two-primary rank-two critical compatibility problems from the earlier intrinsic one-spare work disappear altogether in this setting by choosing one more central outside direction and one fewer binary outside direction. We neither invoke nor claim the arbitrary-half-class avoidance condition for the old single-direction-smaller W; we choose a different reserve.

This last statement has mixed hypotheses rather than rational condition (2); they need not be equivalent. It is valid on its own without deducing proper-density inequalities.

## 5. Scope, dependencies, and next obstacle

The essential new mechanism is one extra central direction solved through a single actual projected row, with a rationally independent parity supplement, and a special three-points circle argument for the q=1 all-short branch. Uses only actual subgroup algebra, ordinary matroid union, established P-factorization, and the previously double-reviewed proper-density reduction for min non-P. No additional phase-palette or field theorem. Two independent reviews passed. Full-span q=0, proper δ≤2 cores with more outside surplus, and general hypersparse or higher-density menus remain open. This is an ordinary P-preserving result, not a ROOT or M2 claim.
