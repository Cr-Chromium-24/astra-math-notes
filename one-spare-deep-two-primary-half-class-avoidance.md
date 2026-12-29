# One-spare selection avoids a whole deep two-primary half-class: rank-two two-torsion core closure for ordinary coloring when actual deficit is two

AI-generated research by GPT-6.2 Astra; [first independent AI review](oddblock-and-deep-half-avoidance-cold1.md) and [second](oddblock-and-deep-half-avoidance-cold2.md) both passed in the stated scope. Not externally peer reviewed; no claim of external priority.

Author research note, 30 December 2026 Beijing. This strengthens the intrinsic one-spare ordinary-six-color theorem and the preceding two-torsion rank-one image result. The new mechanism excludes an actual odd half-class in the quotient group using a virtual residue in the old strict mixed matroid cut. It handles cyclic torsion factors of arbitrarily large two-power order, not just visible order-two classes modulo two. In particular when the true core deficit dim(H∩2G)/2H is TWO and its 2-torsion M2 map has rank-two half-image, the entire such maximal-deficient-flat case is ordinarily six-colorable, even if all three ambient binary type tests fail. This is an ordinary factorization result, NOT a claim fixed M2 or ROOT certificates always exist in that case.

## 1. Exact old one-spare hypotheses and the actual quotient matroids

D is a finite indexed genuine unit menu, G=<D>_Z (free abelian finite rank), F a proper core, H=<F>_Z. E=D\F, Q=G/H the ACTUAL finitely generated abelian quotient, which can have finite torsion. Write q=rank_Q(G⊗Q/H⊗Q) its free rank (the subscript here means rational rank, not saturation of H). Let ρ be the actual rational quotient-DIRECTION matroid of E (free projection in Q⊗Q), rank q. Let β be the actual binary quotient-RESIDUE matroid of E in Q/2Q=G/(H+2G), represented by residue vectors β_e. They span the full residue space because E generates Q.

Let R_E be an actual integer basis of the projected relation lattice of original D on E. Reducing its rows modulo2 gives exactly the kernel of the map from indexed outside F2 coefficient vectors to Q/2Q. Indeed a vanishing residue combination means its actual sum differs from an H element by 2g; expand g using full actual generators and move these even terms, giving a genuine relation whose projected residue is the original coefficient vector. The converse follows reducing an actual relation. Thus the projected binary relation-column matroid C of rank k is exactly the dual of β (row space of kernel as column representation), and rank_β(E)=|E|−k. The rational projected relation-column matroid is separately dual to ρ; no interchange of these two directions of matroid duality.

We assume the old maximal-deficient-flat one-spare strict mixed cuts already audited in density-four-critical-flat-triangle-unique-root.md:

    q=k+1,
    rank_ρ(X)+rank_β(X) ≥ |X|+1       for every nonempty X⊂E.   (C)

For full E equality: q+rank_β(E)=|E|+1. We do NOT infer (C) just from existence of some one-spare basis. This is the genuine stronger condition in the old maximal critical-flat context, enabling selection of a reserve with additional control. Let d=|E|−q, so rank_β(E)=d+1. We will choose actual partition W∪J=E with |W|=q and |J|=d, W rational quotient basis and full c-span, plus a new requirement on J's actual residue hyperplane.

## 2. One spare can avoid ANY designated nonzero virtual quotient residue

Take an arbitrary nonzero v∈Q/2Q, not required to be the class of any original direction! Add a virtual indexed vector with this residue to β's binary vector representation, contract that one element, and restrict to original E. The resulting matroid β/v has rank formula

    rank_{β/v}(X)=rank(span(β(X)∪{v}))−1
                =rank_β(X)−1 if v∈span β(X),
                 rank_β(X)   otherwise.

This is the usual contraction in the actual quotient-RESIDUE matroid, not the projected relation-column matroid C. In particular rank_{β/v}(E)=d, because original E spans Q/2Q. The loss at most one, together with strict (C), yields

    rank_ρ(X)+rank_{β/v}(X) ≥ |X|

for EVERY nonempty X, and the same inequality holds for empty X with value0. By the ordinary two-matroid union theorem E partitions into W independent in ρ and J independent in β/v. The sum of maximum sizes is q+d=|E|, so |W|=q, |J|=d, W a rational quotient basis and J a contracted binary basis. By the rank formula J is actually residue-independent in Q/2Q and v NOT in the span of its residues (otherwise it would lose one rank under contraction). Since its size is d, its residue span is a hyperplane of original Q/2Q. The actual projected C rank on W is k:

    rank_C(W)=|W|−rank_β(E)+rank_β(J)=q−(d+1)+d=q−1=k

by matroid duality. Therefore W meets precisely the genuine rational-independent/full-binary-column-span condition of the previously reviewed one-spare central/parity ordinary extension (and of the scalar one-spare theorem when applicable). We have proved existence of that reserve while ensuring an arbitrary designated nonzero virtual quotient residue v is excluded from the span of J.

Let Q_J be the ACTUAL integer subgroup of Q generated by the classes of J. The true residue independence gives a useful one-step purity identity:

    Q_J ∩ 2Q = 2Q_J.                                           (1)

If an element in Q_J reduces to0 in Q/2Q, express it as an integer sum of its indexed J generators. Their residue independence forces all coefficients even, so half the coefficients give an actual element of Q_J whose double is the given element. The reverse inclusion clear. This argument works even if J contains torsion elements in Q and does not claim general 2^n-purity for all n. In particular no naive passage from (1) to “Q_J is a direct summand” is used.

## 3. Deep two-primary parent residue: exact definition and why one-step purity is enough at the minimal exponent

The actual finitely generated abelian quotient Q decomposes into free part, odd finite torsion, and 2-primary torsion of form ⊕_{i=1}^t Z/2^{a_i}, a_i≥1. Assume t>0 and let a=min_i a_i. Every order-two class τ∈Q[2]={g∈Q:2g=0} has at least one (2^{a−1})-root ξ∈Q, by this cyclic decomposition. Define its **minimal-depth parent residue**

    Π_a(τ)= ξ mod 2Q,     where 2^{a−1}ξ=τ.

This is well-defined: any difference of two roots is killed by 2^{a−1}, hence lies in 2Q, because in each 2-primary cyclic factor of exponent a_i≥a, every element killed by 2^{a−1} is a multiple of 2 (and free/odd torsion gives zero killed by such power). For a=1 the root is just τ. Sum of roots is a root of sum, so Π_a is F2-linear. In a cyclic decomposition it records the τ coefficients in factors with exponent exactly a as coordinates of their generators modulo two; factors with larger exponents contribute zero residue because their parents are still divisible by2. In particular Π_a is not identically zero: choose generator ξ of any factor of minimal exponent a and τ=2^{a−1}ξ. Then Π_a(τ) is its nonzero generator residue. No assumption τ itself visible in Q/2Q (for a>1 it is not).

**Deep avoidance lemma.** If Q_J is as in §2 and τ∈Q_J∩Q[2], then

    Π_a(τ)∈span_{F2}(β(J)).                                    (2)

For τ=0 trivial. For τ≠0 start y₀=τ. Repeatedly divide within Q_J up to a−1 times. At step i, with 2^i y_i=τ, the order of y_i is exactly 2^{i+1}: it is killed by 2^{i+1}, and not by 2^i. For i=0,…,a−2 this order ≤2^{a−1}, so y_i lies in 2Q by the minimal exponent argument above. By (1) it equals twice an actual y_{i+1}∈Q_J. After a−1 steps we have y_{a−1}∈Q_J with 2^{a−1} y_{a−1}=τ; its residue is Π_a(τ), giving (2). For a=1 no steps needed beyond τ∈Q_J. This is precisely why deeper torsion does not defeat the virtual-residue avoidance at the minimal exponent. We do NOT use this argument for an arbitrary higher-depth root when smaller-order torsion factors exist; then an intermediate root need not be in 2Q.

It follows that if Π_a(τ)=v≠0, select the reserve avoiding v in §2. Then τ cannot belong to the actual subgroup Q_J. This excludes deep order-two classes through avoiding a parent generator residue, even if the order-two class itself lies in 2Q or higher powers. More generally all τ with same nonzero Π_a image v are simultaneously excluded by that one reserve choice.

## 4. Application to actual two-torsion M2 core, including the whole actual deficit-two rank-two residual

Assume the core has a genuine φ:H→T2[2]≅F2² with all listed F directions nonzero. As in the preceding two-torsion core paper, define H₂={g∈G:2g∈H}, V=(H∩2G)/2H. There is a true isomorphism

    Q[2] → V,       (g+H) ↦ 2g+2H.

Well-defined because changing g by element of H changes double by 2H; injective because if 2g=2h with h∈H then g=h by G torsion-free; surjective from definition of H∩2G. Put η:Q[2]→F2² equal to φ on this double (well-defined since φ kills 2H). Its image is previous S=φ(2H₂). For each nonzero w∈F2², H_w=<f∈F:φ(f)=w> has intrinsic binary parity b_w given by φ coefficient of w. Ambient rank≤1 already gave true M2; consider rank2.

Suppose t=dim V=2. Then η is a linear isomorphism onto F2². The 2-primary torsion has exactly two elementary cyclic factors, whose exponents can be arbitrarily large and unequal. Choose τ=2^{a−1}ξ in any minimal-exponent factor as in §3, with parent residue v≠0. Let w=η(τ) (nonzero). Choose W/J by §2 avoiding v. For the ordinary one-spare correction we want

    φ(H_w ∩ 2H_J)=0,       H_J=<J>_Z ⊂ G,                    (O_w)

where H_J is in G, and its image in Q is Q_J. Suppose contrary that there exists h in this actual intersection with φ(h)=w. It is in H and equals 2g for g∈H_J. Then g+H lies in Q[2], and η(g+H)=φ(h)=w. Since η is iso, this class MUST equal the chosen unique τ, independently of which odd combination of same-type directions was used or which lift g gave it. But g∈H_J implies τ∈Q_J, contradicting the deep avoidance. Thus (O_w) holds.

Apply the previously audited one-spare ordinary central/parity extension: on core choose ψ_H=λφ/2 where λ:F2²→F2 nonzero with kernel span w. All other types central (phase1/2), bad type exactly w with intrinsic parity b_w on H_w. Extend ψ assigning W central via direct rational quotient independence and divisibility. All actual relations on F∪J have even coefficients on J because W spans projected C, so the all-ones parity on H_J descends and vanishes on H_w∩H_J=H_w∩2H_J. Condition (O_w) gives b_w zero there. Glue them on H_w+H_J and color cosets by parity, paired with the three half-open circle intervals of ψ. This yields a proper ordinary 6-coloring of the full true marked D graph. No extension of γ to ambient G is claimed; indeed all three ambient type odd-class obstructions can be present.

Hence under (C), a genuine TWO-torsion core φ of H with dim V≤2 always yields ordinary six-colorability of D: rank S≤1 was already M2, and rank2 implies dim V=2 and the above proof. In the rank-two case this handles ALL two-primary exponents, including simultaneous Z/4 or higher cyclic factors, not merely the case where a nonzero type's order-two class is visible modulo 2Q.

In the earlier maximal deficient critical-flat context for total density δ=4, set s_F=|F|−r_F and b_F actual residue rank of F in full G/2G. Old q=k+1 and identity k=s−|F|+b_F give s_F−b_F=δ+1=5. Therefore if the actual core has TOTAL density δ_F=s_F−r_F=3, then

    dim V = r_F−b_F = (s_F−b_F)−δ_F = 2.

The kernel dimension identity follows directly from the map H/2H→G/2G with rank b_F. Thus any such core with an admitted two-torsion M2 map yields ordinary six-colorability of the full critical D, including the entire ambient rank-two/all-three-self-odd situation. This is a genuine conditional coverage of that actual density-four critical configuration, not a full density-four theorem: arbitrary M2 cores need not be two-torsion; some critical cores have smaller total density and larger actual residue deficit; and a minimum nonROOT phase menu may still be ordinarily six-colorable. Ordinary six coloring contradicts an actual seven-chromatic marked witness, NOT by itself hypothetical minimum nonROOT. All conclusions from the ambient rank≤1 branch that gave true M2 remain unchanged.

## 5. General exact odd-class condition, including rank>2 and arbitrary central/parity cores

For a general η of rank2 with t>2, let T_w be the actual set of possible odd-half classes

    T_w = {g+H∈Q[2] : g∈G, 2g∈H_w, φ(2g)=w}.

It may be empty, in which case ambient per-type criterion already gives M2. If nonempty it lies in η^{-1}(w). The map is genuinely well-defined on each class because φ kills doubles of H. We do NOT assume that every class in the fiber has such a representative in H_w; using the larger affine fiber only gives a sufficient (potentially stronger) test.

If for some w the set Π_a(T_w) consists of a SINGLE nonzero residue v, then choose W by §2 avoiding v. By (2) none of the actual odd half-classes T_w can belong to Q_J, so (O_w) follows and ordinary six colors again. One sufficient condition for this is

    Π_a(ker η)=0,    and Π_a(T_w)≠{0} with T_w nonempty.

Under the kernel condition Π_a factors through the surjective linear η, so its image on any fiber is a singleton. Since Π_a is nonzero there exists some w with nonzero image; if its T_w happens empty the stronger ambient criterion already applies, otherwise use the ordinary argument. Note the actual kernel condition here pertains to the minimal-DEPTH parent map Π_a, not just the natural map Q[2]→Q/2Q; the latter may vanish completely even in the fully covered t=2 case.

More generally for any central/parity core of the preceding one-spare ordinary extension, let L0 be its actual bad-direction subgroup and b0 its intrinsic parity on L0. Let

    T = {g+H∈Q[2]: 2g∈L0, b0(2g)=1 for some g∈G}.

Here b0 need not agree on arbitrary lifts of the same quotient class (unlike the two-torsion φ), so the set is defined by existence of an odd representative, not a purported quotient character. If Π_a(T) contained one nonzero v only (or T empty), reserve avoidance ensures no element of L0∩2H_J can have b0=1. Then the exact ordinary compatibility (P) holds. This supplies a general subgroup criterion independent of all fields or integrality. If 0 is in this parent image, this particular singleton avoidance test fails; no claim of noncolorability.

A useful additional sufficient selection condition for several distinct parent residues is: if all parent residues of the relevant odd classes can be assigned value1 by a binary linear functional λ on Q/2Q AND the set A={e∈E:λ(β_e)=1} can be included in an eligible quotient-independent/full-C-span reserve, then choosing W containing A makes span β(J) lie in ker λ and avoids every such class by (2). The exact forced-A matroid criterion is the previously patched contraction in ρ/A and C/A (matroids of quotient directions and binary relation columns). It is not automatic just from the one-spare cut: a single virtual v may always be excluded via §2, a prescribed whole hyperplane or many designated indices need not be possible. This limitation is real and we do not collapse all t>2 residuals into the proven case.

## 6. Scope and residual

The result uses only exact integer quotient torsion, binary matroid union, the old strict critical-flat cut, and the previous intrinsic coset-parity one-spare extension. No local places, CM, rank-limited searches, assumed root residue behavior or fixed grid exponent. It eliminates the entire two-torsion rank-two actual deficit-two critical case for ORDINARY coloring, including arbitrary deep two-primary invisible classes. Ambient rank≤1 still gives actual M2 by separate prior result. The core two-torsion hypothesis remains essential to the type-parity interpretation; general S2 M2 phases do not carry this map η. If t>2 and the parent residue varies across actual odd classes of every relevant type, or if arbitrary M2 core has no such factorization, the general case is unresolved. Also the exact old maximal-deficient strict cut (C) cannot be replaced by existence of an arbitrary one-spare-looking basis. Both independent reviews passed.
