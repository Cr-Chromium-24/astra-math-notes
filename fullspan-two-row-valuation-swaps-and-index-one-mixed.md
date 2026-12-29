# Full-span density-four actual two-row valuation swaps and a restriction on the no-full-span branch

AI-assisted working manuscript (GPT-6.2 Astra Ultra), independently checked by two reviewers on 30 December 2026 (Beijing); not peer reviewed. Neither the Hadwiger–Nelson problem nor whole-plane six-colorability is claimed to be solved.

**Revision v2 (Cold1 scope clarification):** §3 now correctly notes that the exchanged J'=K+x has no rational coloops; K's old relation support survives and the new x is dependent on K. The rest of the proof and all theorem scopes are unchanged. The original v1 is retained separately.

Author research note, 30 December 2026 Beijing. These are direct actual-group P-factorization criteria and necessary full-span residual constraints for minimum non-P (also minimum non-W, where W denotes the previously established zero-winding lifted parity certificate class). They are not scalar minimum nonROOT assumptions. The two-row criterion handles true rank-two parity relations by the saturated 2-local coordinate ROW module, not by the ambient mod2 relation matrix; it strictly extends the earlier density-three one-row valuation criterion as an algebraic test. The final section isolates which parts of the previously reviewed full-span all-ones scalar closure transfer to the new ordinary certificate minimality. No full density-four or plane result.

## 1. Actual complementary rank-four side and optimal local basis

Let D be a finite genuine unit-direction menu with rank r, |D|=2r+4 and an indexed partition

    D=T ⊔ J,  T a true rational basis of size r,
    |J|=r+4,  r_J=r.

For an inclusion-minimal non-P or non-W menu of total δ=4 such partitions exist: all proper subsets have smaller δ by the respective rational two-bases absorption, and the menu itself has δ=4; hence two-copy rational matroid union covers 2r elements by two disjoint spanning bases. Assign four leftovers to one base. No full-span BINARY basis conclusion is implicit in this observation.

For a fixed rational reference basis of the common V_D, minimize v₂(det T) among all such partitions. This is a finite minimum, as in the complete hereditary density-three P theorem. Put

    M = Σ_{x∈T} Z_(2) x,

where Z_(2) are rationals of odd denominator, and a_x(d) denotes the unique rational T-coordinate of a direction d. Every rational noncoloop p of J belongs to M: if any a_x(p) had negative valuation, swapping p into T instead of x would leave J minus p spanning r and give determinant valuation strictly smaller, impossible. This argument needs no primitive deletion theorem in rank four. A rational coloop of J need not belong to M.

Let R_J be a genuine integral basis matrix of the actual rank-four relation lattice on J. Denote its rational columns by c_j in Q^4. Thus j is a noncoloop iff c_j≠0. For U⊂J, removing U kills rank_Q(c_U) independent relation dimensions; in particular if c_U are independent, J minus U retains rank r. This is actual projected rational row duality, not a statement about the mod2 relation matrix.

For p∈M define

    τ(p)=1+ Σ_{x∈T} red₂ a_x(p) ∈ F₂.

Here and below red₂ means reduction of an actual 2-integral rational coefficient. We distinguish this affine parity from the coordinate x of any one valuation row. In an optimal partition it is defined on every J noncoloop. When J has no coloops all original directions belong to M, so M is exactly the 2-localization of G=<D>_Z and T really is an ambient G/2G residue basis: one inclusion follows all generators in M and the other from T⊂G. With coloops we make no such inference.

## 2. General k-row intrinsic parity transfer, k=0,1,2 at density four

**Theorem.** Choose k∈{0,1,2}, a subset U⊂J of k+2 genuine directions whose R_J columns are rationally independent, and X⊂T of size k. Assume every U direction lies in M (automatic at the above optimum) and the k by (k+2) coordinate matrix

    L = ( a_x(u) : x∈X, u∈U )

has rational row rank k. Let

    S_L = (span_Q of the rows of L) ∩ Z_(2)^U

be the primitive-saturated row module over Z_(2), and red₂ S_L denote its residue row space in F₂^U. If

    (τ(u):u∈U) ∈ red₂ S_L,                                   (P_k)

then D admits an actual P-factorization, with a genuine relation-rank-two three-band part and an intrinsically binary genuine relation-rank-two part.

Proof. Take

    A = (J minus U) ∪ X,
    B = (T minus X) ∪ U.

Both have r+2 indexed directions. J minus U spans r by rational independence of its deleted relation columns, so A rankr and relation rank2. It admits genuine three-band by the already double-reviewed rank≤2 phase theorem. For B, projection along T minus X has dimension k and the U coordinates on it have full row rank k by assumption. Hence B spans r and has actual relation rank2.

We calculate precisely its intrinsic parity. An actual coefficient relation on B consists of a vector z=(z_u) on U such that Lz=0, and its coefficients on T minus X must equal −Σ z_u a_x(u) for each retained basis direction x. Over Z_(2) these latter coefficients are automatically 2-integral since all U directions in M. Thus the 2-local actual relation lattice on B is identified with

    ker_{Z_(2)} L ⊂ Z_(2)^U.

Indeed localization of a true integer relation gives such a solution; conversely every such local solution can be multiplied by a common ODD integer clearing the denominators of z and of its determined T coefficients, producing a genuine full integer relation without changing its reduction mod2. Therefore no ambiguity from a rationally primitive but nonlocal relation lattice.

For any such local relation, reduce its total coefficient sum:

    Σ_{u∈U} z_u − Σ_{x∈T minus X} Σ_{u∈U} z_u a_x(u)
       ≡ Σ_{u∈U} z_u τ(u)  mod2.

The omitted X-coordinate contributions vanish exactly by Lz=0. Hence the intrinsic binary condition on B is that τ annihilate the reductions of this actual local kernel.

That annihilator is precisely red₂ S_L. For an elementary justification, use Smith normal form over the discrete valuation domain Z_(2) on the full-rank matrix L, with invertible local row and column operations. The transformed matrix has diagonal nonzero powers of 2 times units in its first k coordinates, and zero remaining coordinates. Its true local kernel is supported on the last two coordinates. The saturated rational row module consists of ALL local rows supported on the first k coordinates, independent of those powers of2. Reducing the two complementary coordinate subspaces gives exact annihilators; inverse column transformations preserve duality and reduction because their determinants are local units. Equivalently the local row module after saturation is a direct summand and the kernel orthogonal complement. This proves the equality of annihilators even if the original rows have high powers of2 or dependencies after direct reduction.

Condition (P_k) therefore gives an intrinsic binary character on the actual group <B> assigning every B direction 1. Extend A's genuine three-band circle character to G by divisibility. All resulting noncentral directions are within B, whose binary map restricts to their subgroup. This is P (and therefore W and ordinary6). It is not necessarily ambient binary parity on G/2G.

The criterion is actually necessary for B itself to admit intrinsic binary parity under these hypotheses, though only sufficient for a P partition of D because there may be other phase/partition choices.

### k=0

The zero-row matrix has S_L=0. Thus τ must vanish on both selected independent relation columns. Consequently in any residual non-P or non-W menu the noncoloop directions of J with τ=0 all lie in a single rational proportionality class (or none exist). This holds without the no-coloop or ambient-residue-basis assumption.

### k=1

Take a single basis row x, three independent relation columns U, and t the minimum finite valuation among their a_x(u). The saturated row module has one primitive local generator (a_x(u)/2^t)_u. Thus (P_1) means either τ is identically zero on U, or its ones are EXACTLY the directions whose coordinate valuation equals this minimum (zeros and larger valuations are other entries). In particular if τ=1 on all three, and their row coordinates have the same nonzero finite valuation, P follows. This is the density-four three-slot counterpart of the density-three equal-valuation two-slot test.

### k=2

Take two basis rows x,y and four independent relation columns U. Obtain any two independent-mod2 primitive local rows spanning the same rational row space by local row reduction; test τ against their binary span. This also catches cases in which neither single row gives the previous triple condition.

A concrete sufficient signature when τ=1 on all four is the following. Split U into two disjoint pairs P,Q. Suppose at row x the two P coordinates have equal finite valuation t_x, while the Q coordinates have strictly greater valuations (zero allowed), and at row y the two Q coordinates have equal finite valuation t_y, while the P coordinates have greater valuations. Normalize the rows by 2^{t_x},2^{t_y}; their residues on U are (1,1,0,0) and (0,0,1,1). They are independent, span the saturated binary row module (they have a local unit minor, hence already primitive-saturated), and their sum is τ=(1,1,1,1). Thus P. The two individual residue patterns each touch only two directions and need not meet the one-row three-slot criterion. This is an algebraic sufficient signature on the true coordinate data; we do not assert an arbitrary specified signature has a realization by genuine unit directions or that every candidate has such rows.

Every proposed minimum non-P or non-W density-four menu with an optimal T,J must therefore simultaneously avoid ALL these actual local swaps, including normalized multi-row signatures. Merely checking ambient parity of an original B basis or separate equal-coordinate valuations does not capture this stronger test.

## 3. General full-span Vzero singleton residue constraints

Here assume in addition J has no rational coloops, so the optimal T is a true ambient residue basis by §1 (or directly assume an ambient residue basis for this section). Write b_T for the binary character on G taking every T direction to1. Let Z={j∈J:b_T(j)=1}, i.e. τ=0. In any non-P menu, Z's relation columns lie in one proportionality class by k=0. If Z nonempty, let P be that entire class (possibly including b_T=0 directions). Then J minus P has actual relation rank3: supported relation rows are the kernel of the one nonzero class column functional. All its remaining relation columns nonzero because distinct original proportionality classes survive that kernel.

J minus P must lack three-band. If it had one, the directions of P outside Z could be made central independently relative to J minus P: the relative projected rational relation space has rank one and its generator has every P coefficient nonzero; any proper subset of P is rationally independent modulo the complement (a complete relation involving only some P would have to have a missing nonzero class coefficient). At least one P member lies in Z and need not be central. Extend this core character prescribing the other P directions central; no obstruction from actual finite index because their subgroup is rationally independent relative to the base. Extend further to all G. The original ambient bit b_T=1 on T∪Z separates all remaining directions, yielding P, contradiction. Hence J minus P is a genuine bad-three-band rank-three core; its nonzero true relation columns are primitive and each proportionality class has total absolute weight at most two, by the already proved rank-three structure. No minimum nonROOT inference occurred.

A useful sharper case is when P is the SINGLETON {p}, necessarily Z={p}. Let K=J minus p; it spans r and is bad-three-band rank3, all noncoloops. Write each T residue row on K as R_x=(red₂ a_x(j):j∈K), and write its coordinate of p as a_x(p) mod2. Assume actual full D deletions have index1 for all noncoloops (in particular for all T directions, which are noncoloops of D because J spans). Then:

(i) p's residue has every T coordinate 1; in particular r is odd.

(ii) Each row support S_x={j∈K:R_x[j]=1}, viewed as column subset in the genuine rank-three relation matrix of K, spans at most rank2. The same is true of every pairwise symmetric difference S_x Δ S_y.

Proof of (i). Suppose a T direction x has a_x(p) even. Flip just its bit in b_T; all other T still1, x now0, p still1, and every K direction in S_x now1. Thus the central requirement reduces to F_x=(K minus S_x) plus x. If S_x is nonempty, deletion of at least one K noncoloop leaves relation rank≤2; adding x gives rank≤3. If rank≤2, three-band gives ambient P. If rank3 and F_x had three-band, same. Otherwise F_x is genuine bad rank3, and x a noncoloop because addition increased relation rank by1. The primitive-deletion theorem forces x∈<(K minus S_x)>_Z. But each retained K direction has its x residue coordinate zero, whereas x's own residue coordinate is1. Contradiction. Therefore S_x must be empty. If both a_x(p) and all K row coordinates even, every D direction other than x has x residue coordinate zero, so x cannot belong to actual <D minus x>. This contradicts full D's actual index1. Hence a_x(p) odd for every x, and b_T(p)=1 means r odd.

For (ii), flip x again, now p joins the central requirement because its bit becomes zero. If S_x spans rank3 in K's true relation matrix, K minus S_x has relation rank zero. Adding p,x gives relation rank≤2, so central phase on F'_x=(K minus S_x) plus {p,x} and ambient parity give P. Thus every such row support has rank≤2.

For symmetric differences, swap any x∈T with p to form the genuine partition T'=(T minus x)+p, J'=K+x. The new T' is a rational basis with the SAME 2-local lattice (swap coefficient at x is odd), hence a true residue basis as well. The same b_T assigns every new basis element1 because p also had bit1. J' has full span since K spans, and relation rank4. Its only bit1 member is x. K itself remains the same genuine rank3 bad core. In fact J' has no rational coloops: every K direction retains its original nontrivial relation in K, and the added x is dependent on the spanning K. Flipping any single bit of T' yields the same argument above: its bit1 member x may or may not change, and if the resulting nonzero-support K deletion kills all three K relations, even adding both that T' direction and x gives relation rank≤2. Thus all new T' coordinate row supports on K have rank≤2 in K's actual relation matrix.

By the genuine coordinate basis change modulo2 (p had all entries1), for y∈T minus x the new residue row on K is R_y+R_x, and for the new basis p the row is R_x. Therefore the symmetric-difference supports also have rank≤2, as claimed. No primitive deletion hypothesis on full rank-four columns was used for (ii); the actual full D index-one premise was used in (i), and genuine rank-three primitive deletion for F_x was necessary.

This is a uniform necessary constraint on singleton Vzero full-span residuals, not an elimination of all such residuals. In particular rank-two supports in different planes can have rank-two symmetric differences if they share and cancel a common class; one cannot simply infer all supports lie in one rank-two plane.

## 4. Actual index-one makes every FULL-SPAN proper mixed deficit at most three

This observation clarifies where a failure of full-span binary basis existence could still reside. Let D have total δ4 and every noncoloop deletion index1. Let F⊊D be any full-rational-span proper subset, E=D minus F (nonempty). Set H=<F>_Z, Q=G/H finite, and b_F=rank_F₂ of its direction residues in G/2G. All directions in E are noncoloops of D, as F already spans. Because deletion index1, removing ANY one outside e still generates G, so the classes of E minus e generate Q. Consequently

    t:=dim_F₂(Q/2Q)=r−b_F ≤ |E|−1.

The equality follows actual residue exactness G/(H+2G); no saturation. Since F full span, δ_F=4−|E|. Therefore

    |F|−r_F−b_F = δ_F+t ≤ 3.

For the full D itself this mixed quantity equals4.

Suppose no complementary partition exists with T a true ambient residue basis (binary rank r) and J rationally spanning rank r. Equivalently there are no two disjoint independent spanning bases, one in the actual binary direction residue matroid of D and the other in its actual rational direction matroid; a spanning rational basis in J extends to its full complement automatically. Matroid union then supplies a subset F with |D minus F|+r_F+b_F<2r, equivalently

    |F|−r_F−b_F >4.

By the previous paragraph F MUST be nonspanning. If D also minimum non-P or minimum non-W at δ4, the new surplus-one quotient theorem has already shown every nonspanning F satisfies δ_F≤2. Write q=r−r_F, t_F=r_F−b_F, and l=4−δ_F≥2. Then |F|−r_F−b_F=δ_F+t_F>4 forces t_F≥l+1≥3. The actual Q quotient has free rank q and binary residue rank q+t_F. Every outside direction of a minimum non-P or non-W D is a noncoloop (a rationally free direction can be added central independently to a proper P/W core). If full D deletions index1 as assumed here, deleting any outside e still generates Q. Hence q+t_F≤|E|−1=2q+l−1, so q≥2.

Thus any no-full-span-binary-basis obstruction in this exact index1 residual originates in a genuinely nonspanning density≤2 core of quotient free rank≥2 and larger actual torsion-rank deficit. It cannot be a hidden full-span high mixed deficit. This uses ordinary P/W minimality only for the established nonspanning density bound, and actual index1 separately as a premise; no ordinary-index2 result has been misused to assert index1 for every minimum non-W menu.

## 5. Transfer of the previously reviewed all-ones/no-coloop scalar branch to minimum non-W

This is a bridge of scope, not a new scalar construction. Suppose a genuine density4 D has an ambient residue basis T whose complement J spans r and has no rational coloops, all actual full D noncoloop deletions index1, and τ=1 at all j∈J (equivalently V=allones of the previous full C-basis notation). Assume D is minimum non-W, hence cannot admit an ordinary scalar six-band (which directly implies W by the reviewed zero-winding theorem), nor P.

For each x∈T put S={j∈J: a_x(j) mod2=1}. This support is nonempty if x actual deletion index1: empty would leave its ambient residue coordinate zero on every other direction. Flip its bit in b_T (initial b_T=0 on J, 1 on T). Central requirement becomes F_x=(J minus S) plus x. If S has rank ≥3 in the true rank-four relation columns of J, then J minus S has relation rank≤1, and F_x rank≤2, so three-band gives ambient P, contradiction. If S has rank exactly2, J minus S relation rank2 and F_x rank≤3. If three-band unavailable it must be genuine bad rank3, with x a noncoloop. Primitive deletion forces x∈<(J minus S)>_Z, impossible from its own ambient residue coordinate zero on all retained J directions. Thus S spans rank1, so lies in one rational proportionality class of J. This rederives the crucial prior parity-rank-metric/anchor support restriction DIRECTLY from minimum non-W and the actual residue basis; no appeal to old scalar minimum nonROOT.

At this point the subsequent scalar proof in the independently reviewed “Density four: all full-span no-coloop bases with V=all ones are excluded, including paired and large classes” applies when N>30. To specify exactly why: that manuscript's §1 thereafter uses genuine relation-column class weights, nonempty outside supports confined to one class (just proved), binary parity on class weights, and even row counts from τ=1. It needs J bad-three-band, which follows here already from P failure using b_T on outside T (alternatively its old half-character repair would give scalar six-band). The entire §2 class analysis assumes only genuine rank3 primitive/class theorem and that no scalar half-character repair can solve D, available here by no-W. §§3–5 build a true weighted half-menu scalar character for all-small paired cases, using only those structures and actual lattice correspondences, with the stated N>30 cardinality needed in its finite F3/list dispatch. Its odd-singleton-block escape is likewise the previous standalone odd-block half-menu theorem with its actual hypotheses. §§6–7 handle unique large-class and length-two residual by genuine rank3 scalar six-band and weighted half-menu extension; these constructions use only the actual class structure, not old proper-submenu M2 minimality. No part after these rederived hypotheses needs W to imply ROOT or conversely. In every N>30 branch the old manuscript constructs a TRUE circle six-band on D itself, hence W, contradiction.

For N≤30 the old universal ROOT result already gives ordinary6, but need NOT give W, so we do not claim a contradiction to minimum non-W in that size range. Nor does the transferred branch prove all min non-W D admit a full-span binary basis, allones V, or no coloops. This section clarifies use of previous reviewed scalar results in the new minimality framework only.

## 6. Remaining frontier and dependencies

The principal new direct results are the actual k-row intrinsic parity swap (rank-2 local saturation, usable without any ambient residue basis), its singleton Vzero residue constraints, and the actual-index-one mixed-deficit restriction. They are precise structural conditions, not a finite size bound. The allones bridge only repurposes an earlier scalar construction under explicitly replaced hypotheses. The full-span index-one density-four residual still has Vzero/mixed support and coloop/no-basis cases; the present swap criteria do not prove all such candidates W/P. The use of zero-winding ordinary certificates might further cover partitions failing the intrinsic swap condition, but no global phase selection proof yet. Independent Cold review required. Dependencies: audited rank≤2 genuine-unit three-band, rank3 primitive deletion/class weight, ordinary matroid union, the prior actual rational P/W absorption and surplus-one theorem, and the explicitly named old allones scalar proof only in §5. No new numerical search.
