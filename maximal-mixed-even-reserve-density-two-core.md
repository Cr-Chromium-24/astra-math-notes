# Maximal mixed deficit: an even projected-row reserve and complete density-two core extension

AI-assisted working manuscript (GPT-6.2 Astra Ultra), independently checked by two reviewers on 30 December 2026 (Beijing); not peer reviewed. Neither the Hadwiger–Nelson problem nor whole-plane six-colorability is claimed to be solved.

**Revision v2 (Cold1 scope correction):** §2 now explicitly separates the generic rank-selection/even-row conclusion under weak cuts t=l from the no-loop conclusion requiring t−l>0 or a separate hypothesis. The audit's abstract weak-cut example is included. All principal maximal mixed core applications use strict cuts, and §§3–5 already require nonloops for the arbitrary-target extension. Their proofs and scopes are unchanged. The original v1 is retained separately.

Author theorem, 30 December 2026 Beijing. This directly attacks the remaining no-full-span-binary-basis branch of the actual index-one density-four P/W problem. For a maximal mixed-deficient proper core of density TWO, all quotient torsion depth and bad-subgroup compatibility issues are eliminated by a different central reserve with TWO actual projected relations entirely even. Their divided matrix has no rational coloop, and an elementary rank-two torus covering solves arbitrary required targets. The matroid selection works for general surplus l; central extension is proved for l=1 or2, not automatically for l≥3.

## 1. Actual mixed density cuts, and which maximal core is chosen

Let D finite genuine unit-direction menu, G=<D>_Z of rational rank r, total δ_D=|D|−2r=4 in the principal application. For F⊂D let r_F be its rational rank, b_F the rank of its true residues in G/2G, δ_F=|F|−2r_F, and

    μ_F = |F|−r_F−b_F = δ_F + (r_F−b_F).

If some subset has μ_F>4, choose F INCLUSION-MAXIMAL among subsets satisfying that inequality. This does NOT mean choosing maximum numerical μ. The choice is possible by finiteness, and F proper since μ_D=4. Its strict proper supersets all have μ≤4 by this exact maximality.

Write H=<F>_Z, E=D minus F, Q=G/H the ACTUAL finitely generated quotient. Let q=rank_Q(Q⊗Q), i.e. r−r_F, and t=r_F−b_F the actual binary torsion rank of Q. More explicitly rank_F₂(Q/2Q)=r−b_F=q+t, and for a finitely generated abelian group this excess over q equals number of positive-exponent cyclic 2-primary torsion factors. No saturation simplification.

Let ρ be the true rational quotient-direction matroid of E in Q⊗Q and β the true quotient-residue matroid of E in Q/2Q. The latter is represented by actual residue columns modulo H+2G. Put l=δ_D−δ_F=4−δ_F, so

    |E|=2q+l,   μ_F−4=t−l>0.

For any nonempty X⊂E, using actual quotient ranks,

    ρ(X)=r_{F∪X}−r_F,
    β(X)=b_{F∪X}−b_F,
    ρ(X)+β(X)−|X| = μ_F−μ_{F∪X} ≥ μ_F−4 = t−l.            (C)

In particular every outside direction is a genuine rational quotient NONloop: the singleton cut has left rank sum at least2, each rank at most1. In fact these singleton inequalities show μ_F−4=t−l is exactly ONE for this maximal threshold-violating core, because it is a positive integer and at most1. Thus t=l+1 in this application. Below we state the reserve under the general numerical rank inequalities (C), making the role of this exact slack transparent. No old minimum nonROOT condition is involved.

If D is inclusion-minimal non-P or non-W of total δ4, all proper F have δ≤3 by the corresponding rational two-bases absorption; all proper cores P by the hereditary δ≤3 theorem. Then l≥1. Furthermore the previous surplus-one theorem gives δ≤2 for every nonspanning proper F. In the actual-index-one residual (all genuine noncoloop direction deletions have finite actual subgroup index1), no FULL-SPAN proper F has μ>4, by the separately proved actual-index-one mixed-deficit bound; indeed such F has μ≤3. Thus any present maximal mixed-deficient F is nonspanning, with δ_F≤2 and l≥2. The explicit actual single-deletion index1 assumption is used only for that last reduction, not silently deduced from minimum non-W. The main extension theorem below independently accepts any indicated P/W core satisfying its cut conditions.

## 2. General reserve selection via generic projection of the true torsion residue space

Let α be the genuine free-quotient residue matroid on E in

    (Q/Tor(Q))/2(Q/Tor(Q)).

It has rank q; the canonical map from Q/2Q onto this space has kernel K of dimension t. For every X⊂E the β-column span maps onto the α-column span, hence

    dim(span β(X) ∩ K)=β(X)−α(X).

We construct an ordinary auxiliary linear matroid λ on E with rank

    λ(X)=min(β(X), α(X)+l),                                  (L)

for t≥l≥0. For completeness this can be done by generic projection without invoking an unproved simultaneous matroid intersection claim. Extend the ambient binary vector space to an infinite field of characteristic2, e.g. the rational function field over F2 with l*t algebraically independent variables. On a fixed basis of K, choose the l by t matrix Γ of independent variables. It has rank l. For any subspace U⊂K defined over F2 of dimension d, the restriction Γ|U has rank min(l,d): some minor of that size is a polynomial not identically zero, since a suitable specialization to a binary matrix has the required rank (choose a linear map of rank min(l,d) on U and extend to K). Therefore over the rational function field that minor remains nonzero. The case l=0 means zero map, rank0; the case l=t gives full invertibility.

Now quotient the extended ambient β-vector space by the actual generic subspace K₀=ker Γ⊂K (of dimension t−l). For every span of a marked subset X, its intersection with K₀ has dimension max(0,β(X)−α(X)−l); this follows from the true intersection with K and the restriction rank just proved, with ranks unchanged by extension of scalars. Consequently the represented quotient columns have rank (L). This defines a genuine linear matroid on the same finite indexed E; the generic auxiliary field is only a rank-selection device, not a new field of physical directions or coordinate specialization.

In particular λ loses at most t−l ranks compared with β, so for every X (empty trivial) condition (C) yields

    ρ(X)+λ(X) ≥ ρ(X)+β(X)−(t−l) ≥ |X|.

Apply ordinary two-matroid union to ρ and λ on the marked E. It partitions E into J independent in ρ and W independent in λ. Their maximal ranks are q and

    λ(E)=min(q+t,q+l)=q+l,

summing |E|=2q+l. Thus exactly

    |J|=q,     ρ(J)=q,
    |W|=q+l,   β(W)=q+l,   α(W)=q,    ρ(W)=q.

The equalities for W follow λ-independence and the min rank formula; α(W)=q forces ρ(W)=q because a full free mod2 rank implies full rational rank in the actual free quotient.

This delivers a true rational quotient basis J and a W set spanning the quotient rationally with exactly l projected relation degrees and ACTUAL BINARY RESIDUE INDEPENDENCE. For W, let

    R_W={a∈Z^W : Σ a_w w∈H}

be the actual projected relation lattice. It has rank l and every coefficient of every row is even: reduce the actual relation identity in Q/2Q and use β-independence of W. The actual lattice may have arbitrary further index; we do not replace it by its rational saturation or claim all halved rows are true projected relations. Under the STRICT cut hypothesis t−l>0 of §1 the singleton cuts imply every outside direction, hence every W direction, is a rational quotient nonloop. Alternatively the nonloop condition may be imposed separately. The generic rank-selection and even-row lattice conclusions just proved also hold when t=l under the corresponding weak cuts, but no rational nonloop conclusion follows from those weak cuts alone. In that weak case do not apply the arbitrary-central-target covering lemmas without separately verifying nonloops.

For clarity, an abstract quotient-group example of the weak-cut distinction (not a genuine unit-direction assertion) is Q=Z⊕Z/2 with q=t=l=1 and three marked columns (1,0),(1,0),(0,1). For these data |E|=2q+l and ρ(X)+β(X)≥|X| for every X: on the two repeated free columns both ranks are one, on the torsion-only singleton the sum is one, on a mixed pair it is three, and on all three it is three. The empty set and single free columns are immediate. A rational basis J must select one of the free columns, so W contains the rational quotient loop (0,1) although its projected relation lattice is rank one and entirely even. This illustrates precisely why the nonloop condition for the central extension requires the strict cut (as in ALL the maximal mixed core applications below) or an independent hypothesis.

This reserve selection works for arbitrary stated l, with no requirement of two disjoint common bases and no restriction on the torsion exponents. The central phase extension will use the exact rank-l projected lattice.

## 3. Even projected relations of rank TWO can meet EVERY central target when there are no rational quotient loops

**Lemma.** Let W be indexed outside directions of a genuine actual core H, assume none is rationally in span_Q H, and its actual projected relation lattice R_W has rank two with every row coefficient even. Then ANY actual circle character ψ_H on H can be extended to H+<W>_Z with every W direction central.

Proof. Take a true integral row basis a^(1),a^(2) of R_W. Divide every entry by 2 to obtain a rank-two INTEGER matrix A (not asserted to be a basis of any actual smaller relation lattice). Its rows need not be primitive, and the physical relation targets must still use the original undivided rows:

    h_i=Σ_w a^(i)_w w∈H,   target t_i=ψ_H(h_i).

We must find central phases x_w∈C=[1/3,2/3] mod1 with Σ_w a^(i)_w x_w=t_i mod1 for i=1,2. Put y_w=2x_w mod1. The doubled central arc is exactly I=[−1/3,1/3] modulo1, of length2/3, and every y∈I has at least one central half-root (including endpoints). Therefore the problem is exactly

    y_w∈I,   A y = t    in (R/Z)^2.                           (E)

We claim (E) solvable for EVERY actual target t∈(R/Z)^2.

Consider the nonzero columns of A as genuine integer vectors in Z². Their rational column matroid has no coloop (it can also have zero columns, which can be ignored here). Indeed if a nonzero column at w were not in the rational span of the other columns, a rational linear combination of the two rows annihilating those other columns would yield a nonzero vector supported only on w. Multiplying back by two and clearing rational denominators gives a genuine nonzero row of the actual rank-two projected lattice supported only on w. This implies a nonzero integer multiple of w lies in H, contradicting the no rational quotient loop assumption. Consequently there are either at least three distinct rational projective lines of nonzero columns, or exactly two such lines with at least two columns on EACH line (rank two excludes fewer).

Case A: at least three distinct lines. Choose one column each from three different lines, c₁,c₂,c₃. They span rank two and any two rationally independent. All omitted y coordinates can be set to zero in I. The integer map of 3-torus to 2-torus with those columns is surjective (its real linear map is full rank). Fix any real/circle solution y⁰ for the desired residual target. The rational one-dimensional kernel has a primitive true integer generator k=(k₁,k₂,k₃), all k_i≠0 because every pair of columns is independent. The circle path y(s)=y⁰+k s modulo1, s∈R/Z, lies entirely in the target fiber. Under uniform Haar s, each coordinate y_i(s) is uniform on the circle (nonzero integer multiplication). Its forbidden set y_i(s)∉I is open of measure1/3, the complement of the closed arc I. These three open forbidden sets cannot cover the circle: if they did, their measures sum exactly1, forcing every pairwise intersection measure zero, which for open subsets of the circle means intersection empty. This would give a disjoint nonempty open cover of a connected circle, impossible. Thus some s puts all three coordinates in I. This proves (E) in that case, with no generic-target assumption or open-endpoint error.

Case B: exactly two lines, each with at least two columns. On each choose two nonzero columns, write them as integer multiples n₁ v,n₂ v of the primitive integral generator v of that rational line. Allow their real y representatives in [−1/3,1/3]; Σ n_i y_i fills a closed real interval of length (2/3)(|n₁|+|n₂|)≥4/3. Its circle image is all of R/Z, so their possible contribution fills the entire circle subgroup generated by v. The two primitive line generators are rationally independent, so the sum of their circle subgroups is the whole 2-torus (full-rank integer map from a 2-torus). Assign contributions covering t and set unused y coordinates zero. This proves (E).

Choose central half-roots x_w of the found y_w. They meet BOTH true undivided row equations with the actual targets t_i. Every actual projected relation is an integer combination of the original two true rows, so the assignment and ψ_H define a genuine homomorphism on H+<W>_Z, no divisibility ambiguity. This completes the proof.

The analogous rank-one even-row lemma is simpler: with no rational quotient loop the rank-one true generator has at least two nonzero even coefficients, total absolute weight≥4. Central intervals of length1/3 have sum interval length≥4/3, covering every target. Thus arbitrary target extension is available also for l=1 under these reserve hypotheses.

## 4. Density-four maximal mixed core of density two closes in P AND W

Let F be a P-factorable or W-factorable core, total δ_D=4, δ_F=2, with the maximal mixed-deficit cuts of §1 (in particular t≥3). Then l=2. The reserve selection of §2 supplies W of quotient rank q, two true projected relation degrees, every coefficient of every projected row even, and no rational quotient loops. By §3 we can extend the chosen ACTUAL core phase, P or W, making all outside W directions central. Extend from H+H_W to G via circle divisibility.

The remaining J directions are rationally independent modulo H, so assign them intrinsic binary1 and glue by true direct sum to the bad subgroup of a P core; the core bad group lies in H so intersection trivial. In the W case use the lifted actual bad subgroup in H⊕R and the lifts of the remaining noncentral J directions. Their rational quotient independence again makes lifted direct sum valid by projection to the real additive group. In either case the noncentral full-menu subgroup is contained in the combined subgroup, yielding the corresponding full certificate.

**Conclusion:** An inclusion-minimal non-P or non-W density-four genuine menu cannot have an inclusion-maximal mixed-deficient proper core of density2. In the actual single-deletion index1 no-full-span-binary-basis residual, such a mixed-deficient maximal core exists by matroid union, must be nonspanning (full-span index1 bound), and already has δ_F≤2 by the surplus-one closure. The new theorem forces every chosen such maximal violating core to satisfy δ_F≤1, hence outside surplus l≥3 and actual 2-primary torsion rank t=l+1≥4.

No scalar phase claim about arbitrary P/W cores is made: the result preserves whichever certificate was supplied. The crucial extension uses actual projected EVEN rows and a genuine rank-two torus covering; it does not assert arbitrary target coverage for a primitive unscaled projected rank-two system.

## 5. Why the rank-two arbitrary-target proof cannot simply be copied at higher rank

The generic reserve lemma is valid at every outside surplus l. But the central-covering step after dividing even rows becomes an image of a cube of coordinate arcs of length2/3 into an l-torus. Already for l=3 there is an abstract matrix obstruction to the assertion “rank-three integer matrix with no column coloop always covers every target.”

Take A with columns the three standard basis vectors of Z³ and −(1,1,1). Its rank3 column matroid is a single four-element circuit (no coloops). The torus kernel consists of the common shift of all four coordinates (1,1,1,1)s. Choose target whose fiber has a representative with four coordinates 0,1/4,1/2,3/4. For y in that fiber all four values have these same evenly spaced relative offsets. They cannot all lie in ANY closed arc of length2/3: their least containing circle arc has length3/4 (remove one of the equal gaps 1/4). In particular they cannot all lie in I=[−1/3,1/3]. Thus the rank-two three-open-arc argument is sharp as a purely column-no-coloop arbitrary-target assertion; four open forbidden arcs of length1/3 can cover the kernel circle.

This is only an abstract obstruction to a GENERAL torus-covering lemma, not a geometric actual unit menu satisfying the density-four remainder, nor necessarily the output of our reserve in that remainder. The residual selection also has |W|=q+l and stringent actual rational constraints, often extra columns, and a true phase choice on H rather than a fixed arbitrary bad target. Additional geometry or target flexibility could eliminate higher l. The present theorem leaves δ_F≤1, l≥3 no-full-span mixed cases and the other actual full-span index1 cases open.

Two independent reviews passed. The proof uses no finite direction bound, numerical search, special CM field, or transfer from old minimum nonROOT; dependencies are ordinary matroid union, actual P/W certificates and their independent reserve extension, and the previously proved proper-density/nonspanning/mixed-index1 reductions only for the corollary.
