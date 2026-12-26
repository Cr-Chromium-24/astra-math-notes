# Rank-one full-square residual: exact exclusion of residue field F_128

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This is a finite-field, exact scoped result. It complements the earlier positive 2-adic self-ideal exclusions and the parallel small-field exclusions. It does not claim general exclusion of all characteristic-2 residue fields.

## Theorem

In the five-root full-square residual geometry (three core roots, two outsiders, actual cross types on K5 minus the outsider pair), assume all half-self and cross angular generators reduce to units at a local place of residue field F_128, and all a_i=x_i−x_i^{-1} are local units. Then one genuine selector admits a proper three-coloring; hence the putative non-six-colorable finite graph cannot have this residue place. This only uses the residue model, not rank-one arithmetic per se.

The exact geometric input is verify-rank-eight-seven-square-nine-paths-triangle.js (PASS): all triples other than the core triple support an available selected rooted path; the core triple supports a genuine selected triangle. The nine paths, with their middle listed first, are
    (0,3,4),(1,3,4),(2,3,4),(0,1,3),(1,2,3),(2,0,3),
    (0,2,4),(2,1,4),(1,0,4).
Here 0,1,2 are core roots, outsider 3 uses directed cycle 0->1->2->0, and outsider 4 the reverse. Other selector components extend by the prior isolated self/pair/cut-pendant lemmas, yielding six colors of the graph.

## 1. Exact residue enumeration

In characteristic 2, reducing the chord law gives
    a_i = x_i+x_i^{-1} != 0,
    z_ij+z_ij^{-1} = a_i a_j+a_i/a_j+a_j/a_i.
The actual self rotation is u_i=x_i², never residue 1 because a_i is nonzero. In F_128 all nonzero elements form a cyclic group of order N=127. Implement the field as F2[X]/(X^7+X+1); X has primitive order 127, verified by replaying its powers to exhaust all nonzero residues (which also proves the represented ring is a field). Represent nonzero elements by exact polynomial bitmasks and perform carryless multiplication with reduction. There are 63 inverse classes for possible x_i, represented by x_i=X^k, 1<=k<=63; their a_i are all distinct because x+x^{-1}=a has precisely one inverse pair. Inverse class fixes the residue self exponent 2k up to sign. For each pair of classes compute the right hand trace and find an inverse pair of z roots by trying powers X^p, 0<=p<=63. A pair is compatible precisely when such a root exists, and its unsigned exponent p is unique (sign does not affect any unit edge).

The physical roots must have all nine pair types compatible. We enumerate sorted core inverse-class labels (including repetitions) and both ordered outsider labels among the common compatible classes. Sorting loses no case: if a relabeling reverses the core orientation, exchange the two outsider names, and they are enumerated in both orders. This includes arbitrary coincidences of residue classes even for distinct physical radii.

There are exactly 1008 compatible unordered inverse-class pairs (with equality allowed), 6272 compatible sorted core triples, and 892024 complete assignments. All are eliminated below.

## 2. Repeated classes and winding masks

If any inverse class occurs at least three times, take a legitimate selector on three roots with that class (path or core triangle). Their self residues are U or U^{-1} for fixed nonidentity U=x², and the trace for every cross reduces to a²=U+U^{-1} (the two ratios sum to zero in characteristic 2). Hence all their cross residues are U or U^{-1}. The whole selected component can be colored by a proper 3-coloring of the cycles of translation by U in the finite multiplicative group: all edges shift residue by U or its inverse, never by the identity. This eliminates 133336 assignments.

For every other assignment test the exact finite characters n/127 times the cyclic angular residue exponent, 1<=n<=126. A self exponent m is proper under the three half-open phase thirds if its phase is in I=[1/3,2/3]. A cross unsigned phase in I is proper with equal ring shifts. A cross phase in J=[0,1/6] union [5/6,1] is proper with ring shift difference 1/2, for both signs. All masks use integer endpoint comparisons (3v>=N and 3v<=2N for I; 6v<=N or 6v>=5N for J), v in 0..126.

For each core triangle, intersect the three self masks and test all three cross masks with an even number of J's (equivalent compatible ring shift pattern); the optional all-zero cross case instead uses shifts 0,1/3,2/3. This eliminates 501424 of the remaining assignments.

For each available path, intersect the three self masks with the unions I|J of the two cross masks. The two leaf shifts are independent. This eliminates another 257194 assignments. These mask tests are sufficient conditions only; we do not claim failure implies non-3-colorability.

## 3. Exact residual color arrays

The remaining 70 sorted-core/ordered-outsider assignments each have an explicit proper residue-graph 3-coloring of one available path. The path quotient has three cyclic layers of 127 angular residue exponents each. Within layer i the two self shifts are ±2k_i; cross edges from the middle layer to each leaf use both ±p_ij. For each assignment the frozen certificate JSON records its five class indices, an actually available path (middle listed first), and an explicit 381-character array of colors 0,1,2. No search result is trusted: the verifier checks every specified self edge and both cross signs at each residue exponent, all 62230 constraints in the 70 certificates. Arrays were found by exact finite search but replay needs no solver or random generation.

The self-contained checker is verify-square-rank-one-residue128.js, with exact certificate data square-rank-one-residue128-certificates.json. Run with Node, passing the certificate file as argument. Frozen native replay PASS:
    pairCount=1008, core=6272, count=892024,
    same=133336, tri=501424, path=257194,
    res=70, colorChecks=62230.
No assignment is left, and every certificate key is consumed once.

## 4. Pullback and scope

For arbitrary complete physical rings, choose independent base angles on cosets of the angular subgroup generated by the actual selected self and cross rotations. On each coset, the angular subgroup reduces homomorphically to F_128^× because all these generators are local units. Apply the verified phase/cycle/array coloring to that residue exponent, with the appropriate ring label. Both signs of every actual unit rotation are included. This is an ordinary proper coloring, with no measurability claim. Each other selected component is colored by earlier geometric lemmas and the parity-selector construction gives six colors of the original finite graph.

Thus residue degree 7 in characteristic 2 is impossible in an α=0 local-unit full-square residual. Together with the all-positive 2-adic self-ideal result, such a local-unit place above 2 cannot have residue field F_128 at all. No conclusion is asserted for other residue degrees unless independently proved by the corresponding finite-field checker. In particular this does not close arbitrary algebraic-unit fields or the full rank-eight branch.
