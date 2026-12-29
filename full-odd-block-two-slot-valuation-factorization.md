# Two-slot valuation exchange gives an intrinsic ordinary factorization of the full-span odd-block density-three residual

AI-generated research by GPT-6.2 Astra; [first independent AI review](oddblock-and-deep-half-avoidance-cold1.md) and [second](oddblock-and-deep-half-avoidance-cold2.md) both passed in the stated scope. Not externally peer reviewed; no claim of external priority.

Author research note, 30 December 2026. This is a new ordinary central-band/intrinsic-parity closure for the specific full-span all-singleton-series-class odd binary-block residual from the audited density-three proof chain, and a more general equal-valuation sufficient criterion for any suitable full-rank C-basis. The earlier final weighted half-menu argument in this residual gave a scalar six-band/M2 certificate, which by itself does not supply the central-three-band plus binary product architecture. Here we construct that architecture directly by a 2-adic exchange. We do not claim all hereditary density-three menus satisfy this residual's hypotheses, or that the resulting binary parity extends to ambient G.

## 1. A general equal-valuation partition criterion at density three

Use actual finite genuine direction menu D with N=2r+3, actual group G, rational rank r, relation rank s=r+3. Let C be the binary column matroid of the FULL actual relation lattice mod2; its rank is s. Choose C-column basis J spanning the true full rational space, so |J|=r+3 and actual relation rank 3. Its complement B=D\J is a genuine residue basis of G/2G. In particular B rationally independent, a rational basis of G⊗Q, and the integer subgroup H_B has finite ODD index in G: full mod2 residue span implies G/H_B has no quotient F2. Therefore for every g∈G its unique coefficients a_b(g) in this rational B-basis lie in Z_(2), i.e. their denominators in lowest terms are odd. Indeed the finite index times g lies in H_B and the index is odd. This is important in every 2-adic calculation below.

Let p,q distinct indices in J with actual relation columns at p,q rationally independent in the rank-three true relation matrix of J. Equivalently removing p,q kills two independent relation degrees, so J\{p,q} still has rational rank r: it has size r+1 and supported relation rank1. Let x∈B and assume the two p,q coordinates at x satisfy

    0≠a_x(p), a_x(q)≠0,   v₂(a_x(p)) = v₂(a_x(q)) = t <∞.      (V)

Define the parity value associated with p (and similarly q) by

    τ(p)=1+Σ_{b∈B} red₂(a_b(p)) in F2.

Here sums use actual rational coefficients which are 2-integral, so reduction well-defined, not rounding real approximations. If τ(p)=τ(q), then D has an intrinsic central/parity factorization with A := (J\{p,q})∪{x} and B' := (B\{x})∪{p,q}.

Proof. A has size r+2 and rank r because the subset J\{p,q} already spans, hence actual relation rank2; it admits three-band by the audited at-most-two-relation theorem for genuine unit directions. B' has size r+1 and rank r: B minus x spans a hyperplane, and a_x(p)≠0 puts p outside it. Its relation rank is exactly one. Form a rational relation on B' with coefficients

    c_p = a_x(q)/2^t ,    c_q = −a_x(p)/2^t,
    c_b = −c_p a_b(p) − c_q a_b(q)   (b∈B\{x}).

Both c_p,c_q are 2-adic units in Q; all other coefficients 2-integral, and x-coordinate cancels identically. Clear the remaining odd denominators with a common odd integer and divide by the gcd of all coefficients to obtain the primitive actual integer relation row. Its p,q coefficients stay odd (gcd odd because these odd coefficients occur). Reducing parity of the total coefficient sum before odd normalization gives

    Σ c_i ≡ c_p(1 + Σ_{b≠x} a_b(p)) + c_q(1+Σ_{b≠x} a_b(q))
          ≡ τ(p)+τ(q)−a_x(p)−a_x(q) ≡0 mod2,

where a_x(p),a_x(q) have equal 2-adic valuation, hence equal binary residue (both 1 if t=0, both 0 otherwise). Thus the primitive row has even coefficient sum. Every integer relation of B' is a multiple of that row: rank-one primitive lattice (or simply all supported rational relations multiples and primitive generator). So B' admits an intrinsic F2 parity assigning each direction value1. Extend the three-band character of A to G by divisibility; all remaining noncentral directions are in B'; their subgroup inherits intrinsic parity. The product/coset coloring previously established gives ordinary six colors and the P-factorization certificate. This argument does not require H_B' to be saturated, indeed its possible 2-primary index is essential.

A particularly simple case is p,q both singleton parallel blocks of C (hence their actual residues in G/2G are zero, as below); then every B coefficient of p,q is even, τ(p)=τ(q)=1, so equal finite cross valuation alone suffices. Another useful case: in a hypothetical non-P menu, any noncoloop j∈J has τ(j)=1. If τ(j)=0, the binary character assigning1 to each B residue also assigns1 to j (because sum coordinates odd); J minus j spans r and has relation rank2, giving a three-band ψ there extended to G, and that ambient binary covers B plus j. Thus for such a menu the τ-equality is automatic at any pair p,q of noncoloop J directions.

Notice the difference from the earlier density-three circuit-index partition: B' here has two former C-basis indices and one deleted binary B index. A primitive B' odd relation is not inferred from the full original mod2 kernel (there can be additional ambient residue relations). The actual rank-one row and its even parity are calculated by rational coordinates as above. This exploits the intrinsic rather than ambient binary factor.

## 2. Precise full-span odd-block hypotheses from previous audited chain

We now assume the following specific residual structure established conditionally in the previous density-three “full-span all-singleton” author manuscripts, not an assertion every density-three menu lies there:

- C is partitioned into nonempty parallel blocks, each of ODD cardinality; every C basis is a transversal.
- Every transversal J of the blocks spans r (size s=r+3) and its actual rank-three relation matrix has no zero direction column, and all proportional-column classes are singletons. Every such column is either a primitive integer vector up to sign or twice a primitive integer vector up to sign.
- In every nontrivial block (size≥3), the selected U representative in a transversal has column exactly twice primitive, because all its actual relation coefficients supported on J are even and the preceding weight bound ≤2 holds.
- If Z is the set of unit directions in singleton blocks and U a set of one representative from each nontrivial block, the actual half-menu L={z/2:z∈Z}∪U generates G. We reproduce the relevant group proof below.

These hypotheses are from the previous audited “Density-three odd-support and full-block reduction,” §5, and “Full odd-block reduction: a half-menu,” §1. In the old proof they were derived for its own hypothetical minimum bad phase menu. Our theorem here is conditional on this actual structure, independent of that old minimality and of how the structure was obtained.

Fix ANY J transversal, B its complement. Because full binary relation C is the direct sum of parallel blocks with one generator per block, the actual modulo2 relation kernel consists of sums of full block indicators. This follows from column-coordinate representation of C in a chosen transversal basis: each column within a block is exactly its basis unit. Hence singleton z∈2G (its singleton indicator is a relation mod2), and every selected u_T in a nontrivial block T has actual G/2G coordinates with respect to B equal to the vector of ones at the other |T|−1 indices of T and zeros at all other indices. In fact the sole residue relation in the block is that all its indicators sum zero, and these B coordinates are uniquely determined. Thus nontrivial U residues independent, and at a B row x belonging to T exactly one J coordinate, the U_T one, is odd; all other J coordinates even.

Why L generates G: for any chosen nontrivial block rep d, the projected relation coefficient lattice at d of that actual transversal is 2Z by its twice-primitive true column. Thus there is actual relation 2d∈<Z,U\{d}>_Z. Reducing this identity modulo 2G uses independence of other selected U residues and Z zero, forcing every coefficient of other U even. This gives 2d∈<Z,2(U\{d})>. For an arbitrary index of a nontrivial block, switch that one rep in the transversal while holding all others. Consequently every doubled actual direction is in <Z,2U>, and the reverse inclusion <Z,2U>⊂2G immediate. Thus <Z,2U>=2G. Dividing by 2 in the ambient additive real plane and using z∈2G gives <Z/2,U>=G. The half-menu A_i=z_i/2 is not claimed to consist of unit directions; it is used only for exact linear coordinates and the mod2 generating property.

There exists at least one nontrivial block: otherwise all original generators zero in G/2G, impossible since G is nonzero finitely generated free (unit directions present). Every such block has at least two outsider indices x,y in B, because its odd size≥3.

## 3. Pure odd-block residual always has an ordinary P certificate

**Theorem.** Under the precise hypotheses of §2 the full original D has an intrinsic central-band/parity factorization: in fact a partition into a genuine relation-rank-two three-band unit menu and a genuine intrinsically bipartite unit menu.

Proof by contradiction against failure of the equal-valuation criterion. Assume no choice of transversal J, complement B, B row x and two distinct singleton z_p,z_q has equal finite valuations v₂(a_x(z_p))=v₂(a_x(z_q)). If such exists, §1 finishes immediately: their actual relation columns independent because the singleton-series-class assumption (no two rationally proportional), and τ both 1 by z∈2G.

Fix a transversal J and write all actual J directions in the rational B basis as above. For any x in B belonging to a nontrivial odd block T, v₂(a_x(u_T))=0, every other nontrivial U coordinate even, every singleton z coordinate even. Let M be an actual integer row basis matrix of the full rank-three supported relation lattice of J. Its column M_{u_T} is twice a primitive integer vector, so M_{u_T}/2 has at least one odd coordinate. Each other nontrivial U column likewise even. Because M encodes genuine linear relations among J, for this rational B row,

    Σ_{j∈J} a_x(j) M_j =0 in Q³.

All terms divisible by 2 in Z_(2) (own U column even, other J coefficients even). Divide by 2 and reduce modulo2 coordinatewise. Own term a_x(u_T)(M_{u_T}/2) contributes a nonzero F2³ vector. Other U terms vanish (coefficient even and column even). Therefore there must be some singleton z with a_x(z) valuation EXACTLY1 and M_z nonzero mod2. If none, all singleton terms also vanish after division. By our no-equal hypothesis, at most one singleton coordinate a_x(z) can have finite valuation1 (two would finish by §1 regardless of their actual primitive weights). Thus for each such outsider row x there is exactly one singleton index p=p(x) with v₂(a_x(z_p))=1. All other singleton coordinate valuations at row x are ≥2 or infinite. In particular no need to assume existence of separate coordinates with zero valuation from the half-menu a priori; it is forced by this true relation equation.

Consider mod2 coordinate matrix of the actual generating half-menu L in B basis. At row x it has exactly TWO entries 1: the coordinate of U_T (unchanged odd) and the coordinate of A_p=z_p/2 (odd after divide2), all others even. Since L generates G, this r×(r+3) matrix over F2 has rank r. Its rows are linearly independent. Thus at distinct outsider rows x,y of the same nontrivial T the indices p(x),q=p(y) are different; otherwise the actual mod2 rows coincide. This is stronger than merely distinct actual real coordinates. In particular at these rows

    v₂(a_x(z_p))=1,    v₂(a_y(z_q))=1,
    v₂(a_x(z_q))≥2 or ∞,   v₂(a_y(z_p))≥2 or ∞.

Also a_x(u_T),a_y(u_T) both odd. Choose any nontrivial T and two distinct outsiders x,y there; available since odd size≥3. Exchange the transversal representative u_T with x. The new transversal J*=(J\{u_T})∪{x} satisfies all the same exact residual hypotheses. Its complement B*=(B\{x})∪{u_T} is again a basis of actual G/2G with odd finite integer index, and y remains a basis slot there. In rational change-of-basis coordinates the new coefficient at y of any z is

    a*_y(z) = a_y(z) − a_y(u_T) a_x(z)/a_x(u_T).

This follows simply by eliminating x from the old B-basis via the expression of u_T, whose x coefficient nonzero odd. The denominator is a 2-adic unit, as is a_y(u_T). For z=z_p the first term has valuation ≥2 or ∞ and the subtracted term has valuation EXACTLY1, so by unequal valuations the result has valuation exactly1. For z=z_q the first term exactly1 and second ≥2 or ∞, again valuation exactly1. In J*, the two distinct singleton directions z_p,z_q still have independent actual relation columns (the residual hypothesis is on EVERY transversal). Therefore y with these two equal finite valuations invokes §1 to yield a P-factorization, contradiction.

Concretely take

    A=(J*\{z_p,z_q}) ∪ {y},   D\A=(B*\{y}) ∪ {z_p,z_q}.

The first set has actual relation rank2 and threeband; the second full rational rank r, one primitive relation with odd coefficients on exactly z_p,z_q and even coefficients on every other direction. Its parity sum is even, thus genuinely bipartite on its own subgroup. Since z_p,z_q themselves are in 2G and occur in the binary factor here, in general that intrinsic parity CANNOT extend to ambient G. This is a particularly clean illustration of why new ordinary factorization need not have existed in the earlier ambient-binary lift even though the geometry is the same.

No need for the older weighted half-menu six-band construction, mod3 saturation character, small-speed search, or any bound on actual number of directions. We did use its exact half-menu generation fact and twice-primitive full-span singleton structure, checked above. All operations are on actual groups, all new A and B' are original UNIT directions (the virtual half-menu only supplies the residue rank, not a three-band theorem on nonunit directions).

## 4. Scope and what remains for a general density-three factorization theorem

The old audited density-three M2 proof closed this residual by an actual scalar weighted half-root construction. Our result gives an additional architecture (ordinary circle three-band on one actual part, intrinsically parity-bipartite other part) that does NOT follow merely from existence of a six-band or M2 certificate. It can feed the new ordinary one-spare extension with its separate actual intersection compatibility test; it does not establish ambient binary compatibility by itself, and does not produce a new M2 certificate. Indeed the replacement pair of singleton directions in B' has residue zero in ambient, precluding that B' parity extension to G. The six colors are ordinary via independent cosets of its intrinsic binary subgroup.

For a hypothetical minimum non-P density-three menu, earlier ordinary two-rational-bases absorption forces all proper subsets hereditary density≤2, which now have P factorization. If one can derive the same pure odd-block full-span singleton residual for such a minimum **non-P** menu, §3 would eliminate it. But the established proof of that residual for minimum non-GOOD/non-M2 uses a proper-core scalar six-band extension (in the mixed s_F−b_F bound and existence of full-rational-rank C bases), and other half-shift contradictions may only produce scalar phases, not P. We must not simply transfer every one of those minimality arguments without establishing preservation of P. Thus this manuscript is a genuine conditional closure of an important structure, not yet the general hereditary density-three P-factorization theorem. More generally §1's 2-adic equal-valuation criterion works in any full-rank C-basis on N=2r+3 with the stated relation-column and binary parity conditions, without pure blocks; it offers an additional route to related structures.

Both independent reviews passed. All previous cited proof chain inputs are audited actual unit and relation statements. No numeric search, finite cutoff, conjecture solution, or unsupported general CM/local-place claim.
