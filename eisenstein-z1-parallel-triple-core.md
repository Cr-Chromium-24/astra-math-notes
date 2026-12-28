# Three parallel primitive residues with one deep orbit: actual ternary-selector closure

Author manuscript, 29 December 2026 Beijing. Author's exact finite arithmetic replay PASS, two independent Cold reviews passed. This closes the parallel-triple residual core in eisenstein-z1-two-small-cores.md by a binary-plus-ternary extension, stronger than merely conditional six-band reduction for that core. It does NOT assert the remaining near-blocker core or the full redundancy-three theorem is solved. No actual geometry beyond the stated unit norms, common mod-2 residue, and nonzero Q-collinear projections is assumed.

This author theorem and its exact reproduction checks passed two independent mathematical reviews. See [the combined dispatch, exact scope and review index](triangular-redundancy-three-one-and-two-divisible.md). This is AI-assisted working research, not external peer review or a claim of priority for the general known Cayley coloring ingredients.

## 1. Actual relation lattice and its shortest length

Let H be the actual E=Z[ω] module of unit vectors with w a 2-divisible required unit orbit representative, w∈2H. Let u_1,u_2,u_3 be three other distinct actual primitive unoriented triangle-orbit representatives, normalized by powers of ω to have identical nonzero residues in H/2H. Their projections modulo U=K w are nonzero and Q-collinear (the parallel-triple alternative of the preceding ratio-lock proof; K=Q(ω)). We will find an additive character on E w+Σ Z u_i taking all w-orbit directions and each of these three normalized chosen unit representatives into I=[1/3,2/3] modulo one.

Choose χ0 on Ew third-valued, assigning w and ωw both 1/3 (so ω²w also 1/3 modulo one). Its image consists of thirds. Define the ACTUAL integral relation lattice
    L = {a∈Z³ : Σ a_i u_i ∈ E w}.
It is rank 2, because the projected Q-span is one-dimensional and U is exactly Q-span(Ew), so every integer projection relation can be multiplied by a denominator to reach Ew. It may be a proper finite-index sublattice of the saturated projection relation lattice. Its Q-orthogonal complement is spanned by a rational vector with all three entries nonzero (each individual projection is nonzero). Every a∈L has even coefficient sum: its left side reduces to (Σ a_i) times the identical nonzero mod-2 residue, and the right side vanishes since w∈2H. Thus its L1 norm is even.

No length-two relation can lie in L. A sole coefficient ±2 would give 2u_i∈Ew, hence u_i∈K w, contradicting nonzero projected direction. With two coefficients ±1, two signed actual unit representatives have sum in Ew of length ≤2. The squared norm of an Eisenstein coefficient x+yω is x²−xy+y². Its only values in [0,4] are 0,1,3,4 (2 impossible, elementary mod3 since norm ≡(x+y)² mod3; all others listed). Length0 or2 forces the two signed units opposite or equal. Length1 or √3 forces angular difference 120° or 60° respectively via the norm of the sum; in all cases the two representatives belong to the same signed triangular orbit. Distinctness excludes every case. Therefore shortest L1 length≥4, even.

An additive character extending χ0 and sending all u_i into I exists iff there are α_i∈I with
    a·α = χ0(Σ a_i u_i) mod1 for all a∈L.
Indeed defining phases on Z³ and Ew is compatible exactly on these actual relation vectors and descends on Ew+Σ Z u_i. It suffices to enforce a Z-basis of L; no assumption of primitivity of L in Z³.

If shortest nonzero L1 length≥6, choose any Z-basis a,b of L. The centrally symmetric full-dimensional two-dimensional image of I³ under rows a,b, translated by the negative prescribed pair of χ0 phase values, has lattice width min_{(m,n)∈Z² nonzero} ||m a+n b||₁/3≥2. The classical planar symmetric flatness theorem (Averkov–Wagner arXiv:1003.4365v2, Theorem 2.4 and (2.6), as in the previous actual-unit rank-two argument) gives a Z² point. Equality allowed by a small homothetic expansion if the compact translated image contained no lattice point. This solves the system.

## 2. Shortest relation length four, exact finite reduction

Otherwise let a be shortest with ||a||₁=4. It is primitive IN L: divisibility by integer ≥2 within L contradicts shortest. It extends to a Z-basis a,b of this rank-two free abelian lattice regardless of whether a is primitive in Z³ or L is saturated. In particular (2,2,0) is explicitly included, NOT rejected merely because gcd of its entries is2.

Reverse any selected unit orientations and permute coordinates to make a all nonnegative. Reversals preserve distinct orbits, mod-2 residues, projected nonzero and the phase condition (I symmetric modulo one). Since no relation can be supported on a single coordinate, the three possible sorted patterns are
    (3,1,0), (2,2,0), (2,1,1).
Introduce x_i=3α_i−1∈[0,1]. Write j,k∈{0,1,2} for 3χ0(Σ a_i u_i),3χ0(Σ b_i u_i) modulo3. The conditions become
    a·x = j−4 mod3,    b·x = k−Σ b_i mod3.
When j=0 its possible exact first level is t=2; when j=1 levels t=0,3; when j=2 levels t=1,4. Negating all circle targets and phases (replace α by 1−α or take −χ0 and negate final character) interchanges j=1,2 and permutes k. It suffices to check j=0,1 with arbitrary k. In particular the ENDPOINT t=0 for j=1 is also evaluated; the level t=3 is used for the width bound, not falsely declared the only valid slice.

Replace b by b−floor(b_1/a_1) a so 0≤b_1<a_1 (indices 1-based here). It is still an actual basis of L, parity remains even, and k changes but still one of three values. If no feasible solution, on EACH nonempty permitted slice a·x=t the image of b·x, a closed interval, has length strictly <3. Otherwise it meets every target residue modulo3. Use specifically the interior level t=2 for j=0 or t=3 for j=1. The following inequalities are direct:
- a=(3,1,0): on either t=2 or3, x_2 traverses [0,1], x_1=(t−x_2)/3, x_3 free; width exactly |b_2−b_1/3|+|b_3|. Thus |b_2−b_1/3|<3 and |b_3|<3; as b_1∈{0,1,2}, a conservative bound is |b_2|,|b_3|≤7.
- a=(2,2,0): x_1+x_2=t/2. First coordinate traverses [0,1] at t=2 or [1/2,1] at t=3; x_3 free. Width is respectively |b_1−b_2|+|b_3|, or |b_1−b_2|/2+|b_3|. Hence |b_1−b_2|<6 and |b_3|<3, with b_1=0 or1; again |b_2|,|b_3|≤7 safely contains all failures.
- a=(2,1,1): at t=2, compare actual slice points (1,0,0) to (1/2,1,0) and (1/2,0,1); b-width at least both |b_1/2−b_2| and |b_1/2−b_3|. At t=3 compare (1/2,1,1) to (1,0,1) and (1,1,0); same two lower bounds. Thus both <3 and b_1∈{0,1}; again the conservative ±7 bound applies. All three boxes cover every possible failing normalized b even at boundary levels; only an actual interior allowed slice is used for the bound.

Therefore enumerate b in the finite rectangular box
    b_1∈{0,...,a_1−1}, b_2,b_3∈{−7,...,7},
keeping even sum, all entries of a×b nonzero (the projected rational coefficient vector nonzero in every position, thus necessary under actual hypothesis), and no length-two vector in the lattice Z a+Z b. No gcd-of-minors/saturation restriction is made. For a length-two vector z, membership in this lattice is tested exactly by any nonzero 2×2 minor d of the basis: Cramer's numerator coefficients must be divisible by d, and substitution in all coordinates must agree. This works for all unsaturated lattices. As all vectors of this lattice have even sum, no odd length1 or3 need be separately tested.

For every such pair and j=0 or1, k=0,1,2, consider EVERY permitted level t. The slice of the three-dimensional unit cube by a·x=t has all its vertices obtained by choosing all but one coordinate at 0 or1 and solving for one coordinate of positive a_i, retaining it if in [0,1]. This captures degenerate levels and free zero-coefficient coordinates as well. Linear extrema occur at these vertices. All coordinates are integral in scale6 since a_i∈{0,1,2,3}. In scale6 the desired b-equation is congruence
    6 b·x ≡ 6(k−Σ b_i) (mod18)
where 6b·x means the scaled interval endpoints, NOT restricting interior x to grid. A closed interval [lo,hi] meets this residue progression iff lo + ((target−lo) mod18 in 0,...,17) ≤ hi, all integer exact. If any permitted level meets it, some real point of convex slice realizes both equations.

The exact persistent verifier verify-eisenstein-z1-parallel-triple.js implements this enumeration. From read-back persisted code the counts per (a,j), raw b, valid b after parity/projected-rank/short2 filters, and number of failing (valid b,k):
    (3,1,0), j=0: 675,302,0
    (3,1,0), j=1: 675,302,0
    (2,2,0), j=0: 450,190,0
    (2,2,0), j=1: 450,190,0
    (2,1,1), j=0: 450,190,0
    (2,1,1), j=1: 450,190,0.
It returns an empty failing list. This is a finite arithmetic certificate for the target conditions (arbitrary third values, not just ones realized geometrically); no additional unit-vector reconstruction or external solver needed. The bound derivation ensures complete enumeration of all hypothetical failures, not a finite cap on actual relation sizes. Thus the actual character always exists.

## 3. Extension and precise gain

The earlier two-small-core reduction left precisely the triple-parallel core and the near-blocker core after closing two parallel pairs and all N>=7. In the triple-parallel case choose the common normalized singleton on the common F4 residue line as the kernel's nonzero vector of a binary trace bit. The deep w orbit has zero residue; both other members of each primitive orbit have nonzero bit, and the selected three normalized u_i have phase in I from the present lemma. Extend this actual additive character to all H using divisibility of circle. All remaining primitive singleton basis F4-lines are complementary to the core residue line, as in that reduction. They may have arbitrary actual characteristic-zero overlap with the core, but each orbit has one phase in I∪(I+1/2); choose that singleton, prescribe its half shift and bit kernel independently on its residue line. The common half-character vanishes on the full core residue line, so leaves all three selected core phases and the full deep orbit unchanged. Pair bit and ternary phase interval color, giving ordinary six colors on all H. No six-band character of the four-orbit core is needed, nor any direct-sum assumption or Rado condition for this case.

Thus z=1,e=2 now has only the earlier five-orbit near-blocker residual (one deep orbit, four projective primitive lines with projected Q-rank2 under sole valid λ). The one-parallel-triple case is fully solved; the companion near-blocker dispatch now completes z=1,e=2. The theorem uses the classical symmetric planar flatness theorem and exact small-table arithmetic; it is not a claim of general arbitrary-three-relation Cayley classification. Internal author proof only, await Cold review.
