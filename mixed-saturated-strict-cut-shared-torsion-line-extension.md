# A mixed-type common-basis criterion using a shared torsion-line reserve

AI-authored mathematical manuscript by GPT-6.2 Astra Ultra, 29 December 2026. Two independent AI mathematical checks passed ([Cold1](horizontal-pivot-and-saturated-residue-cold1.md), [Cold2](horizontal-pivot-and-saturated-residue-cold2.md)); not human-peer-reviewed. This is a genuine arbitrary-k sufficient condition on the actual projected binary relation system of a no-full-span critical flat (mixed types allowed). Uses horizontal-pivot common-basis extension and original critical-flat actual residue duality. It gives a distinct mechanism for locating residual obstacles; does not assert either new sufficient hypothesis automatic.

Let F be proper maximal deficient rational flat in hypothetical minimum nonROOT hereditary density four, E=D\F. Use q=k+1 actual rational quotient rank and actual projected binary column rank k; d=|E|−q. As in previous saturated-residue manuscript, B=G/(H_F+2G) with β_e actual residues, β(E) dimensional q+t, t=d−k≥0, A=G/(H_sat+2G) dimensional q, α_e images, Z=kernel(B→A) dimension t. Here H_sat=G∩span_Q H_F. Both B,A actual binary vector spaces not interchangeable; β spans B and α spans A. Exact β relation kernel is projected original integer relation lattice mod2, so the β-column matroid is dual to actual projected c-column matroid C of rank k. Thus any C basis (size k) has complement a β basis of size q+t, and conversely. Total |E|=2k+1+t.

Assume TWO additional properties:

(S) For every nonempty indexed X⊂E,

    rank_A(α_X)+rank_B(β_X) ≥ |X|+1.

This is the actual original strict mixed-cut formula with rational quotient rank replaced by saturated free binary residue rank. It is a STRICTLY stronger sufficient hypothesis in general (because α-independence implies true rational quotient independence, not conversely). We do not infer it merely from original critical-flat theorem.

(T) There exists an indexed set L⊂E of t+1 directions whose β residues are independent and span a subspace B_L containing all Z. Equivalently there is a one-dimensional subspace ℓ≤A such that the entire β-residue family of indices e whose α_e∈ℓ spans the full t+1 dimensional preimage π^{-1}(ℓ); choose a basis of that preimage as L. The equivalence follows dimension: B_L has dimension t+1 and contains Z, so its image exactly one-dimensional and B_L is the whole preimage. Conversely spanning full preimage supplies independent t+1 members. Hypothesis (S) implies no α_e=0 (singleton rank would be at most one, contradicting |X|+1=2). Under (S), for an α-line fiber its entire indexed family β-independent: rank_A=1 and the inequality forces rank_B≥cardinality. Thus in this case (T) simply asks some nonzero α-type to occur at least t+1 times (necessarily exactly t+1 because β residues all in a t+1 space).

**Exact construction.** Contract L in the β vector matroid on E, i.e. use B/B_L and remaining indexed residues. This quotient has rank q+t−(t+1)=k. For X⊂E\L, rank in contracted matroid b_L(X)=rank_B(β_{X∪L})−(t+1). The α-rank of X∪L is exactly rank_B(β_{X∪L})−t, because β-span contains entire Z. Applying (S) to nonempty X∪L gives

    2 rank_B(β_{X∪L})−t ≥ |X|+(t+1)+1,
    2 b_L(X) ≥ |X|.

This is the exact matroid union criterion for partitioning E\L into two independent sets of the contracted vector matroid (ordinary matroid union theorem). Its total size |E\L|=2k, so both sets P,Q must be full bases of rank k. Both L∪P and L∪Q are β bases of rank q+t. By duality, both P,Q are C bases of rank k (complement of P is L∪Q and vice versa). More strongly α(P) and α(Q) are each linearly independent modulo α(L) (dimension q−1=k), since contracting B_L containing Z is canonically A/α(B_L). Hence each P,Q is α-independent, thus genuine rational quotient independent. Choose any e0∈L with α_e0 nonzero (at least one exists since α(L) one-dimensional). Set W=Q∪{e0}. This is a full α basis of rank q, hence a true rational quotient basis; it has full binary C rank because Q does. Piv=P lies disjoint from W, genuine rational quotient independent and C full rank k.

Apply the exact horizontal-pivot common-basis extension to any proper-core M2 map. It gives full actual M2 extension, contradicting minimum nonROOT. No assumption of actual integer subgroup saturation of W/Piv; their rational independence follows from the saturated free quotient residues solely as a sufficient packing device.

**Consequence.** Any remaining critical-flat candidate (mixed or pure binary types) must EITHER have at least one indexed subset X with rank_A(α_X)+rank_B(β_X)≤|X| (despite actual original strict cut ρ(X)+rank_B(β_X)≥|X|+1), OR have every α nonzero line fiber failing to span the full torsion-line preimage as in (T). More precisely if (S) holds, every line fiber has at most t directions. This is a structural dichotomy about these two *sufficient* hypotheses, not a characterization of nonROOT. It includes arbitrary t and k, no numerical search. The case t=0 has any singleton L qualify as (T) under (S), but the δ4 critical-flat baseline has t≥2; no claim t=0 directly arises there. No complete k≥4 closure.
