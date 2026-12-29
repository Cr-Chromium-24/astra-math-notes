# Arbitrary visible rank: rank-two mixed-length flexibility, exact matroid selection, and actual core half-syndrome repair

Research and independent checks assisted by OpenAI GPT-6.2 Astra Ultra. This working manuscript or review is not a peer-reviewed publication. Review date: 30 December 2026 (Beijing).

Author manuscript, 30 December 2026 Beijing. We give two new sufficient mechanisms applicable to an even reserve of ANY relation surplus and ANY visible order-two rank h. First a mixed-length rank-two three-band theorem permits selection of flexible column bases by a new matroid on the reserve, incorporating real rational intersections with the old core. Second a core binary half-character can change the quarter-root syndrome; an actual injective anchor map isolates exactly the remaining subcode that needs flexible indices. Both are rigorous arbitrary-rank structural criteria, not a complete solution of all h≥3 or all plane menus. We also describe their precise limitations. The previous anchored h≤2 closure was independently Cold1 accepted and awaiting Cold2 at the beginning of this research; the proofs here need only the already doubly reviewed hereditary density-three P, nonspanning density bound, and arbitrary-surplus quarter-flex theorem, so do not require that pending manuscript as a dependency.

## 1. Exact principal application

D finite indexed distinct unoriented genuine planar unit directions, G=<D>_Z, δ_D=|D|−2r_D=4, hypothetical inclusion-minimal non-W menu under the separately assumed actual full single-deletion index1. W is the zero-winding lifted parity sufficient class, P its intrinsic-parity sufficient subclass. Previous reviewed absorption gives every nonspanning subset δ≤2 and every proper subset hereditary δ≤3. In particular for a nonspanning old core F all its subsets have δ≤2.

Take a true selected even reserve S outside F, H=<F>_Z, Q=G/H, such that the residues of S in actual Q/2Q are independent and their full rational quotient nonloops, its complement J outside F a genuine rational quotient basis. Such reserve exists in the strict maximal mixed-deficient setting from audited generic matroid selection, including arbitrary l=4−δ_F. (The criteria below need only this actual S,J and the stated core density premise, not a particular l.) For a genuine core P phase, centralizing S and gluing the truly bad subset of J by actual direct sum gives P on D, contrary to non-W.

Write

    R={r∈Z^S : h_r:=Σ r_i s_i ∈ H},
    R⊂2Z^S,   M={(r/2) mod2:r∈R}⊂F₂^S,
    h=dim_F₂ M.

The actual subgroup A_S=<S+H>≤Q has A_S/2A_S naturally F₂^S injecting into Q/2Q, and M is its visible image of A_S[2]. These are the already reviewed exact actual group facts, not rational saturation. Use any F₂ basis rows of M for its column matroid m. The term “flexible” means a direction whose starting genuine phase ψ has 4ψ(s)∈C=[1/3,2/3] (closed); equivalently both choices of doubled phase 2ψ(s) or 2ψ(s)+1/2 lie in I=2C, the closed nearzero arc. If an entire M-column basis is flexible, the audited quarter-root perturbation code makes ALL S central over the same ψ_H. We will find such starting phases by choosing a suitable P certificate on F, rather than require arbitrary-target centralization over every one.

A useful fact throughout: the actual marked S directions are rationally independent in the AMBIENT group G (though not necessarily in quotient over H). Indeed any nonzero rational relation among S clears denominators to an integer row and can be divided by the common gcd to some odd coefficient; reducing that actual equality in Q/2Q contradicts their independent residues. Every T⊂S consequently has genuine ambient rank |T|. This does not assert their rational quotient rank |T|.

## 2. A new mixed-length rank-two three-band theorem

The central/flexible problem can be encoded geometrically without any further arithmetic root calculation. We first prove a standalone result extending the audited pure-unit rank≤2 three-band theorem.

**Theorem.** Let V=(v_i) be a finite list of nonzero vectors in R², pairwise nonparallel (no two on the same unoriented line). Suppose their lengths are in {a, 2^k a} for fixed a>0 and integer k≥1. If the genuine integer relation lattice

    L={r∈Z^V:Σ r_i v_i=0}

has rank at most2, there is a genuine circle character on <V>_Z assigning every vector a phase in closed C=[1/3,2/3] modulo1. In particular the theorem applies to unit vectors together with four-times-unit vectors on otherwise distinct directions. No rational independence assumption on the longer family is actually needed for this geometric theorem.

Proof. Rescale all lengths by a, so available lengths 1 and D=2^k≥2 (D here denotes the length ratio within this section, not the whole plane-direction menu). Pairwise nonparallel implies any nonzero genuine relation has support at least3, hence coefficient L1-length ≥3. Its relation lattice L is primitive in Z^V because the ambient additive vector group is torsion-free. Rank zero trivial; rank one: interval length of the sole relation over C variables is ||r||₁/3≥1, hence one integer target possible. Rank two: we give the complete shortest-relation dispatch.

Choose a shortest nonzero integer relation a_row (we use a_row to distinguish it from the rescaled shorter length). It is primitive in its rank-two lattice (else shorter nonzero relation), and extends to a Z-basis with b_row of L. Write a,b for these rows in the rest of this proof. Reverse vector representatives to make all nonzero a_i positive; this preserves the symmetric allowed arc C under sign. For indices outside support(a), reverse their signs independently to make b_i≥0. Set B_out=Σ_{outside} b_i. Coordinates outside a's support can vary freely over C, and their b contribution forms a real interval of length B_out/3.

### 2.1 Shortest L1-length three

Support has exactly3, coefficients all1 after orientation, and oriented three vectors sum zero. Their length patterns can be:

- all three shorter (unit equilateral),
- all three longer (D-scaled equilateral),
- two longer and one shorter.

The remaining one-long/two-short pattern is impossible because D>2 violates triangle inequality, or D=2 equality would make the vectors parallel (excluded).

Fix their three phases 1/3. Then a·α=1 integer. The range of 3b·α from remaining directions is the closed interval

    [M_tri+B_out, M_tri+2B_out],   M_tri=Σ_{support(a)} b_i,

with INTEGER endpoints. If B_out≥2 it contains a multiple of3, solving both relations. B_out=0 cannot occur because any two of the triangle vectors are rationally independent and their three-vector relation rank is one, so b could not be independent with support only that triple.

If B_out=1, after subtracting a median integer multiple of a from b, its triangle contribution is of the form x v_i−y v_j with x,y nonnegative integers and distinct triangle positions i,j (possibly x or y zero). The sole outside vector has coefficient1 and length either1 or D, so that triangle contribution must have length one of those. If either x or y zero, the outside direction is parallel to a triangle direction or the sum is zero, impossible. Thus x,y≥1. The following exact norm calculations rule out both positive.

- All-short equilateral: norm²=x²+xy+y²≥3. If it equals D²=2^{2k}, reduce parity: x²+xy+y² is even iff BOTH x,y even. Divide both coordinates by2 and squared norm by4 repeatedly k times; positive integers would yield squared norm1, impossible. Thus neither permitted length.
- All-long equilateral: norm²=D²(x²+xy+y²)>D².
- Mixed triangle two long u,v and one short w, u+v+w=0: u·v=(1−2D²)/2, and u·w=v·w=−1/2, by the three exact norm equations. If the two chosen indices are long, norm²=D²(x²+y²)+(2D²−1)xy≥4D²−1>D². If one long and one short, reorder x,y accordingly: norm²=D²x²+y²+xy>D². Thus neither length again.

So B_out=1 impossible on the actual geometry. The triangle case is solved. This proof does not require two different triangle supports disjoint, which was important in the pure-unit proof but is not assumed here for mixed lengths.

### 2.2 Shortest L1-length four

Only possible positive support patterns are (1,1,1,1) or (2,1,1), since support at least3. Work on the exact slice a·α=2, put t_i=3α_i−1∈[0,1]. On support this means Σ a_i t_i=2. The outside t variables remain independent intervals.

For first pattern all1, subtract a multiple of a from b to normalize its support coefficients in sorted order 0,p,q,r with 0≤p≤q≤r. The weighted sum Σ b_i t_i on that slice ranges over the closed interval [p,q+r]: linear extrema under four variables in [0,1] of sum2 occur by selecting the two lowest or two highest coefficients (this follows by moving mass to smaller/larger coefficients). Thus the interval of 3b·α has integer endpoints

    [M+p, M+q+r+B_out],   M=p+q+r+B_out.

A missing multiple of3 requires its integer width q+r−p+B_out≤1 (any integer-endpoint interval of width≥2 contains a multiple3). But q≥p implies r+B_out≤1; either B_out=0 and all three remaining coefficients≤1 or B_out=1 and all zero. Hence ||b||₁≤3, contradicting shortest length four. b independent ensures nonzero.

For pattern (2,1,1), subtract an integer multiple of a and swap the two singly marked positions as necessary to normalize b on support to (q,0,p) where p≥0 and q integer, possibly negative. The slice 2t₁+t₂+t₃=2 in [0,1]^3 has four vertices

    (1,0,0),(0,1,1),(1/2,1,0),(1/2,0,1).

These are all vertices by intersecting cube edges with the plane (some cube vertices occur), or by direct elimination t₁=(2−t₂−t₃)/2 over the full [0,1]^2. The four values of b·t are q,p,q/2,q/2+p; they are paired symmetrically about (q+p)/2. Their total range width is max(|q−p|,p). With outside range B_out, the phase b·α interval is centered at M/2, M=q+p+B_out integer, with half-width [max(|q−p|,p)+B_out]/6. If M even or total numerator width≥3, an integer is reached. A failure therefore requires

    M odd,   max(|q−p|,p)+B_out≤2.

Then p≤2. If p=0, ||b||₁=|q|+B_out≤2. If p=1:
- B_out=0 gives q∈[−1,3] and q+1 odd ⇒ q=0 or2, so ||b||₁≤3;
- B_out=1 gives q∈[0,2] and q+2 odd ⇒ q=1, so ||b||₁=3.
If p=2, B_out=0, q∈[0,4] odd ⇒ q=1 or3. q=1 gives ||b||₁=3. q=3 gives b−a coefficients (1,−1,1) and no outside terms, length3. Every case contradicts shortest four. The two patterns exhaust length four, completing this case without using a false claim that mixed-length vectors have no length-four relations.

### 2.3 Shortest L1-length five

Here positive a support has size s≥3 and total a_i=5, so possibilities (3,1,1), (2,2,1), (2,1,1,1), (1,1,1,1,1); in particular at least one a_i=1 and the maximum coefficient≤3. No geometry beyond support≥3 needed in this case.

Seek a·α=2, so weighted slice in t_i=3α_i−1 is Σ a_i t_i=1. On support this is the simplex of vertices t_i=1/a_i and others0 (all a_i≥1 makes upper t_i≤1 automatic). Let L_min=min b_i/a_i and L_max=max on support. Subtract floor(L_min) times a from b to normalize 0≤L_min<1 (this leaves b·α integrality unchanged on chosen slice). Then all b_i nonnegative; write M=Σ b_i including outside. The exact range of 3b·α is

    [M+L_min, M+L_max+B_out].

Assume no multiple3 in it; M=||b||₁≥5. If M≡2 mod3, the next multiple M+1 must exceed upper endpoint, hence L_max+B_out<1. B_out=0, each b_i≤a_i−1, so M≤5−s≤2, contradiction.

If M≡1 mod3, analogous bound L_max+B_out<2. B_out≥2 impossible; B_out=1 implies b_i≤a_i−1 and M≤5−s+1≤3, contradiction. If B_out=0, b_i≤2a_i−1, so M≤10−s≤7. M≥5 and ≡1 forces M=7; equality requires s=3 and ALL b_i=2a_i−1, hence all b_i/a_i≥1, contradiction to normalization.

If M≡0 mod3, missing the lower multiple requires L_min>0, so every support b_i≥1; and upper endpoint below M+3 gives L_max+B_out<3. At least one a_i=1 gives L_max≥1, so B_out≤1. Because L_min<1 there is a positive deficit E_def=Σ_{b_i<a_i}(a_i−b_i), with 1≤E_def≤5−s≤2 (b_i≥1).

- B_out=1: L_max<2, support b_i≤2a_i−1, hence M≤10−s+1≤8, so M=6. If E_def=2 then s=3 and either (3,1,1) has b=1 at triple index or (2,2,1) has b=1 at both doubles. All single-position b_i≤1 because L_max<2. Consequently M≤4 including B_out, contradiction. Thus E_def=1.
- B_out=0: L_max<3, support b_i≤3a_i−1. At a deficient index a_i≥2, actual b_i≤a_i−1 lowers that maximum capacity by at least2a_i≥4. Hence M≤15−s−4≤8 and M=6. If E_def=2, again s=3, the triple coefficient index has b=1 or both doubles b=1, and all single indices b_i≤2. This gives M≤5, contradiction. Thus E_def=1.

In both subcases ||b−a||₁=M−5+2E_def=3, a nonzero relation shorter than five. This contradiction finishes shortest-five completely, including the new possible (3,1,1) mixed-length pattern, without numerical enumeration.

### 2.4 Shortest relation length at least six

Use a,b any genuine Z-basis. The compact centrally symmetric full-dimensional zonotope {(a·α,b·α): α∈C^V} has lattice width

    min_{(u,v)∈Z² minus {0}} ||u a+v b||₁/3 ≥2.

The classical symmetric planar flatness bound says a centrally symmetric planar convex body with no interior lattice point has lattice width at most2; cite Averkov–Wagner, *Inequalities for the lattice width of lattice-free convex sets in the plane*, arXiv:1003.4365v2, Theorem 2.4, inequality (2.6), as in the independently reviewed pure-unit proof “five-unit-directions.md”. In particular a compact body with NO lattice point cannot have width ≥2: if it missed the entire discrete lattice, a small homothetic expansion about its center would still miss it (compact positive distance) and have width >2, contradiction. Thus the zonotope contains an integer pair. This is the same exact closed-width argument as the earlier audited theorem, without using a recent external general-dimensional conjecture or assertion.

Every possible shortest relation case solved. The chosen phases on V meet all true L relations (basis rows), hence define a genuine character on their actual generated group. This completes the mixed-length theorem.

## 3. Flexible column-basis construction from a new rational matroid

Return to F,S as in §1 with hereditary δ≤2 on F. We show a uniform sufficient condition for any visible-code rank h, choosing a compatible core P phase rather than requiring arbitrary target. Let T⊂S be an M-column basis (|T|=h). Its ambient rational span V_T has rank |T| by §1. For X⊂F, V_X its ambient rational span; write

    d_X(T)=dim_Q(V_X∩V_T),
    Δ_F(T)=max_{X⊂F}(δ_X+d_X(T)).

If Δ_F(T)≤2, the principal mixed reserve is solved. Proof by matroid union: on ground F use the original genuine rational-direction matroid ρ and its projection modulo V_T with rank ρ_T(X)=r_X−d_X(T). The two-elongation of the latter is the matroid with rank min(|X|,ρ_T(X)+2), independent sets having projection relation rank at most2. The condition Δ≤2 is exactly |X|≤ρ(X)+ρ_T(X)+2 for all X, hence matroid union covers F by partition A,B with B genuine rational independent and |A|−ρ_T(A)≤2. This includes projection loops correctly through the elongation. Because T is ambient independent, the genuine rank of A∪T is |T|+ρ_T(A), so relation rank ≤2.

The vectors of A and T are original distinct unoriented directions. Scale just T by4, yielding pairwise nonparallel vectors A∪4T of lengths1,4, unchanged rational span and relation rank≤2. Apply §2 mixed-length three-band theorem to their actual subgroup <A,4T> and extend its character to G by circle divisibility. Now every A direction is central, and every t∈T is FLEXIBLE since 4ψ(t) central. This requires no fictitious independent phase assignment to T roots; the extension is a genuine character on G. Its restriction to H has a P certificate, because the only possible noncentral F directions are a subset of B, which is rationally independent and has intrinsic bit1. Now use the previous actual quarter-flex code on S: all columns of the selected M basis T flexible, so choose genuine quarter-root perturbation killing H and make all S central. The old core phase remains a P certificate. In the principal application its truly bad core group glues with independent quotient supplement J, giving full P and contradicting non-W.

This is an arbitrary-h criterion; even if T has MANY projected relations over H, it works whenever their rational anchor intersections with old-core subsets satisfy Δ≤2. It is not the earlier one-projected-relation basis criterion (which worked over arbitrary fixed ψ_H except short patterns).

### 3.1 Exact selection matroid and structural failure cut

There is a convenient true matroid whose independence on S is exactly Δ≤2, allowing rigorous rank min-max. On marked ground F∪S let N₁ be the two-elongation of the original ambient rational-direction matroid, N₂ the rational-direction matroid restricted to F with all S marked loops. Form their union N=N₁∨N₂. F is independent in N because its hereditary density≤2 gives every union inequality (and S unused); hence contract F to obtain an honest matroid N/F on S. Independence of T in this matroid means the set F∪T is covered by a partition with T on the first side A∪T (S loops in N₂), relation surplus≤2 there, and other side B independent. As above this is equivalent to Δ≤2.

Its exact rank formula for any T⊂S is

    r_{N/F}(T) = |T|−max(0, Δ_F(T)−2).                  (RANK)

Proof directly from the standard matroid union rank formula on F∪T. For a subset X∪P of that ground with X⊂F,P⊂T, recall P ambient independent. Its rank terms are

    r_{N₁}(X∪P)=min(|X|+|P|, r_X+|P|−d_X(P)+2),
    r_{N₂}(X∪P)=r_X.

After adding |(F∪T) minus (X∪P)| and subtracting |F| (rank_N(F)), the contribution is

    |T| + min(r_X, 2−δ_X−d_X(P)).

The minimum over all X,P cannot exceed |T| (choose empty), and r_X≥0. For fixed X the smallest second term occurs at P=T by monotonicity of intersection dimension. Thus the minimum equals the asserted formula. No projected relation-column matroid confused with rational direction matroid.

Hence the existence of an M-column basis satisfying Δ≤2 is exact matroid intersection between m and N/F. If this sufficient mechanism fails, matroid intersection min-max provides some T⊂S with

    r_{N/F}(T)+r_m(S minus T)<h.

Write g(T)=dim{v∈M:support(v)⊂T}=h−r_m(S minus T), the actual visible row subspace concentrated on T. Then g(T)>r_{N/F}(T), together with g(T)≤|T| and (RANK) yields some genuine X⊂F with

    δ_X + d_X(T) + g(T) > |T|+2.                         (CUT)

This is the new necessary obstruction in any principal failure; if no such cut exists the criterion solves. Because T ambient independent, the actual genuine subset X∪T has density

    δ_{X∪T}=δ_X−|T|+2 d_X(T).

If that subset is nonspanning in original D, its density≤2. Substituting in (CUT) forces g(T)>d_X(T). If it spans but remains proper (as here J nonempty outside), hereditary proper density≤3 instead yields the weaker g(T)≥d_X(T), using integral dimensions. These are exact necessary concentration restrictions; not a contradiction by themselves.

Crucially g(T) counts row residues supported modulo2 on T, not necessarily actual relation rows supported on T. One cannot bound it by even d_F(T) without extra arithmetic. Abstract limitation example: G free rank2 on s₁,s₂, H=<2s₁+4s₂>, S={s₁,s₂}. Both quotient directions nonloops, S residues independent in Q/2Q because H⊂2G. True R generated by (2,4), so M generated by (1,0). For T={s₁}, g(T)=1, yet H rational span has zero intersection with span s₁, i.e. d_H(T)=0. This is a genuine abstract group example, not a plane-unit or non-W counterexample; it shows why the naive g≤actual rational intersection inference would falsely close (CUT). The actual row lifting and core phases matter.

## 4. Independent additional mechanism: core half-character changes the visible syndrome

The preceding matroid selection uses rational intersections and flexible basis. There is another exact avenue, through genuine half-characters on H that leave a chosen P factorization available but alter the quarter-root low-bit syndrome. It works for arbitrary h without the Δ condition.

Use H,G,S,R,M,h_r as in §1, actual G torsion-free. Let

    D_deep = span_F₂{h_r mod 2H : r∈R∩4Z^S} ⊂ H/2H.

Call this the deep anchor residue space. For m∈M choose any true r∈R with (r/2) mod2=m and define

    Λ(m)=h_r mod (2H+D_deep) ∈ (H/2H)/D_deep,

where notation means quotient of the residue space (equivalently mod the full preimage in H). This map is well-defined and F₂-linear: two chosen rows with same divided residue differ by R∩4Z^S, and the actual anchor map r↦h_r is additive. It is INJECTIVE. To prove, suppose Λ(m)=0. Then actual h_r equals 2a + a sum of genuine deep anchor vectors h_{r'} (integer coefficients can be chosen lifting the F₂ residue expression), for a∈H and r'∈R∩4Z^S. Since every r even, divide this actual vector/group equality by2 in ambient torsion-free G: each h_r/2 is the ACTUAL element Σ (r_i/2)s_i (not an abstract fraction outside group), each h_{r'}/2 is an actual sum with even coefficients in S. Thus

    Σ (r_i/2)s_i ∈ H+2G.

Reduce to Q/2Q: this says Σ m_i β(s_i)=0, hence m=0 by actual residue independence. No assumption H saturated. In particular visible anchor images of rank h are genuinely independent modulo deep anchors in H/2H; all these anchor residues lie in kernel H/2H→G/2G because true rows even. No assertion the ambient kernel equals these spaces.

Choose any core partition F=A∪B with a genuine phase central on A and with an intrinsic binary character taking EACH marked B direction 1 (sufficiently B rationally independent). This is slightly stronger than merely a P certificate on the originally bad subset; we need parity available on the entire complementary B, because its phases may change. Such partitions exist in hereditary δ≤2 F by two-copy rational matroid union with ≤2 leftover directions on central side and the genuine rank≤2 three-band theorem. Choose one such phase ψ_H; let ψ₀ be any genuine extension to G.

Let V_A be the F₂ space spanned by actual residues of A in H/2H PLUS D_deep. Define the residual binary row subspace

    Z={m∈M : Λ(m) belongs to V_A/D_deep}
      =ker(M→(H/2H)/V_A).

This is a well-defined subcode which may be much smaller than M; not necessarily itself the visible order-two image of any actual subgroup. We do not apply earlier structural visible-h theorems blindly to Z.

For any binary character η:H→F₂ vanishing on A and on D_deep residues, we can change the actual core phase by η/2, preserving A central. B may change its noncentral subset, but its fixed intrinsic parity on ALL B restricts to that new subset, so the P factorization remains available.

At the same time prescribe shifts k_i/4 (mod1) on S. These and the H shift together form a genuine character on H+<S> iff every true projected relation satisfies its exact anchor equation:

    Σ r_i k_i/4 = η(h_r)/2   modulo1,   for every r∈R.

This condition is necessary and sufficient by the literal presentation of H+<S> over H. Since r even, it is equivalent to

    ⟨m,t⟩ = η(h_r) in F₂,  t_i=k_i mod2,  m=(r/2)mod2.

For deep rows m=0 we imposed η killing D_deep. For other rows the right side is the induced functional evaluated at Λ(m), well-defined. There are no additional true relations hidden by this mod2 calculation; original shift equations are exactly equivalent (multiply by4, reduce mod4, divide both even terms by2).

A low-bit vector t can be matched by some such η iff its linear functional on M annihilates Z. Necessity obvious from η annihilating V_A. For sufficiency, t|_M descends to a functional on the image of M in (H/2H)/V_A exactly when it annihilates the kernel Z. Extend that linear functional to the full finite binary quotient, pull back to H/2H, yielding η killing V_A and satisfying every row. This proves exact syndrome repair by core half-character.

Consequently when choosing low bits t to make every doubled phase good, we need only solve the smaller residual equations Z·t=0, NOT all M·t=0. More explicitly, from ψ₀ the already defined flexible indices admit both low bits; all others have forced bit. If the columns of a basis-row matrix of Z at flexible indices span its full rank, we can cancel forced syndrome within Z. (Exact condition for this particular starting phase and core partition is that the forced syndrome belongs to the span of its flexible columns.) Obtain η as above. The high bits of k_i still free because only t_i enters consistency; choose each to make the original phase on s_i central once good double chosen. The resulting shift is a genuine H+<S> character by exact relation test, and extends to G by circle divisibility. The new core phase still the specified P certificate form (A central, B intrinsic), and all S central. In the principal mixed application the independent supplement J then glues to give full P.

**Uniform consequences.**

- If Z=0 for some actual core partition as above, S centralizes with that allowed core adjustment for ANY h and any starting ψ₀. Even if no flexible directions occur, all forced bits can be repaired by the core half-character.
- If dim Z≤1, choose a column-basis subset of Z rationally independent in quotient over H (automatic for rank1 because S nonloops). Vary initial extension ψ₀ keeping the original core ψ_H fixed to make it flexible (by free subgroup character extension). Then residual syndrome repair applies. Rank0 trivial.
- More generally if the Z column matroid and actual rational quotient-direction matroid have a common independent spanning set of size dim Z, the same argument applies, whatever h. This common basis can be much easier than for M, since core half-characters supply additional degrees of freedom.
- In general visible anchor intersections with central A can block this method; existence of a core partition with small Z has not been proved. In particular do not infer Z is itself a true visible reserve code and quote the previous h2 two-type geometry without rederiving its hypotheses.

This mechanism preserves an actual P factorization even while the core phase changes; it would be invalid to change an arbitrary P core whose bit was available only on its original bad subset without the stronger all-B parity condition. In applications choose an independent B, as above. The map Λ and all shifts concern actual H/2H and actual relation anchors; a core element half-root is used only when the doubled coefficient identity genuinely lies in G.

## 5. Exact scope and frontier

The mixed-length rank≤2 theorem is genuine geometry plus elementary integer interval reasoning and the same audited classical planar symmetric flatness theorem. It removes a barrier to the arbitrary-h quarter-flex selection: Δ_F(T)≤2 for some M-column basis solves regardless of projected relation count, via choosing a simultaneous core phase. The new matroid rank formula gives a precise necessary concentration cut (CUT) in failure; visible residues with coefficients outside support divisible by4 prevent identifying that cut with an ordinary rational-density contradiction directly, as the small abstract example demonstrates.

The independent core half-syndrome criterion leverages actual subgroup anchors to reduce the number of equations needing flexibility, potentially to zero or one even for very large visible h. No universal guarantee of either criterion has been established, and their hypothesis failures need further structural work. No full h≥3 closure, fullspan index-one closure, arbitrary density-four W closure, M2/ROOT theorem or whole-plane conclusion claimed. Any successful application yields intrinsic P over the chosen factorization, hence W and ordinary six, in the exact principal setting. These results concern arbitrary reserve rank and actual character choices, not escalation of a finite direction-count bound. The exploratory small integer checks used in deriving the short-row cases are not a proof dependency; all sign, interval, and short-row arithmetic above is hand-exhaustive. Independent Cold review requested.

