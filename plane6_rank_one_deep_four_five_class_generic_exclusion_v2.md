# Finite exceptional-prime screen extends four/five-class structural exclusion to all p≥5 except p=73

> Developed with GPT-6.2 Astra Ultra; independently checked as part of the complete deep local-unit proof chain. Not externally peer reviewed. The unrestricted planar six-colorability question remains OPEN.

Frozen 27 December 2026 Beijing local date. Extends and depends on `plane6_rank_one_deep_four_five_class_generic_exclusion_v1.md`, whose formal exact checker author replay completed PASS. Same scope: local-unit rank-one full-square residual at deep common positive self depth, no global square/plane claim. Version 2 closes 14 of its 15 named potential prime exceptions and leaves p=73 only.

Use v1 proof and finite symbolic state/coset/sign enumeration unchanged. Its exact 1196 cases, 98 masks, 51 nonempty masks, 102 cases, 89472 signed state checks, 58 nonzero integer determinant norms (max160081) PASS. Potential residue primes p≡1 mod8 dividing these chosen norms are exactly
    17,41,73,97,137,193,257,337,353,593,1297,3593,6577,16561,160081.

In v2, for each signed-state matrix M over Z[ζ8], retain its chosen generic determinant certificate norm n. For each of the 15 primes dividing n, evaluate M at each of the four distinct primitive eighth roots z∈Fp (exhaust all z with z^4=−1). Use exact finite-field Gaussian elimination on the resulting matrix. If full column rank, all coset parameters vanish. If deleting column i lowers rank, its coefficient force-zero by linear independence. Otherwise, for each pair i<j and η=±z^k (k=0..3), apply the invertible variable change Y_i=X_i−ηX_j, Y_j=X_j (adds η column i to column j). If deleting column i of changed matrix lowers rank, then Y_i=0 and the assumed distinct cosets coincide. These are rigorous necessary contradictions for any actual normalized residue assignment. At primes not dividing the chosen witness norm, v1 certificate already suffices; no finite evaluation needed. The algorithm deliberately over-allows any evaluated matrix not rejected by these conditions; no unresolved matrix is asserted insoluble.

Companion `plane6_verify_four_five_class_generic_order4_v2.js` has formal exact proof replay, with modular Number arithmetic at primes ≤160081 (products safely below2^53, Euclidean modular inverses exact). Author observed PASS:
    155136 evaluated (state,sign,prime,root) checks,
    only 192 checks not rejected, ALL at p=73.
No other exceptional prime survives this necessary screen. The result therefore excludes four/five inverse classes at EVERY deep local-unit odd prime p≥5 except p=73. No claim those 192 are realizable; further direct finite phase screening pending. 
