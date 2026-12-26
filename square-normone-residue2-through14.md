# Rank-one square: exact norm-one residue exclusions through degree 14 in characteristic 2; angular field degree at least 16

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This is a scoped arithmetic theorem for the five-root full-square residual. It exploits complex conjugation on the angular number field to strengthen the generic residue-degree exclusions. No assertion is made about larger degrees or a complete rank-eight proof.

## 1. Local conjugation reduction

Let K be an angular number field containing the algebraic rank-one generator t and the roots-of-unity factors of all physical half-self and cross rotations. All these angular numbers lie on the complex unit circle; K may be taken to be the field they generate, stable under complex conjugation c, which sends each angular unit to its inverse. Since t is non-torsion, c is nontrivial. Write F=K^c, so [K:F]=2.

Assume t is an algebraic unit. At every prime P of K over 2, all the angular units reduce to nonzero elements. The independent positive-depth exclusions (square-rank-one-deep2-unit-place.md and square-rank-one-shallow2-all-positive.md) show that common α=v_P(a_i)=v_P(x_i²−1) must be zero. In particular each reduced x_i is nonidentity and a_i=x_i−x_i^{-1} is nonzero.

If P is fixed by c, the induced automorphism of its residue field k_P=F_{2^f} sends each angular residue to its inverse. It cannot be the identity: then each reduced x_i would satisfy x_i²=1, hence x_i=1 in characteristic 2, contrary to α=0. Therefore f is even, f=2d, and the induced map is the unique order-two field automorphism, Frobenius x→x^{2^d}. All angular residues lie in the norm-one multiplicative subgroup
    T={y∈F_{2^{2d}}^×: y^{2^d+1}=1},
which is cyclic of order N=2^d+1. In the quadratic extension K/F, a c-fixed prime with this nontrivial residue action is unramified, with residue extension degree two. If P is not fixed, it is paired with c(P), split in K/F, and each residue degree agrees with that of the prime below in F. Thus K/F is unramified at every prime above 2 under our residual assumptions.

We exclude d=1,2,...,7 for the norm-one case by complete exact finite enumeration. This tests group orders only 3,5,9,17,33,65,129, even though the ambient finite field size reaches 16384.

## 2. Residue model and complete finite enumeration

Use the exact full-square five-root menus: three core roots and two outsiders, all crosses except outsider pair, all triples available as selected paths except the core triangle. The nine oriented paths (middle first) are
    (0,3,4),(1,3,4),(2,3,4),(0,1,3),(1,2,3),(2,0,3),
    (0,2,4),(2,1,4),(1,0,4).
See verify-rank-eight-seven-square-nine-paths-triangle.js. Other selector components extend by previous lemmas.

In characteristic 2 write a_i=x_i+x_i^-1 (nonzero). The exact reduced chord trace is
    z_ij+z_ij^-1 = a_i a_j + a_i/a_j + a_j/a_i.
Enumerate all nonidentity inverse classes of x in the norm-one subgroup, with representative g^k for 1<=k<=(N−1)/2 and primitive g. This fixes the self step exponent 2k modulo N up to sign and the unique trace a_i. For each pair of classes, including equality, compute the right side in the ambient field and test whether it equals the trace of some norm-one element g^p, 0<=p<=(N−1)/2. Any such p is unique up to sign. This enumerates every possible physical residue cross; allowing repetitions of classes deliberately overapproximates realizability of distinct physical radii.

The binary field implementations use exact carryless polynomial multiplication with reduction by the following monic polynomials (bitmask integer), and verify that X generates ALL nonzero residues, proving irreducibility as well as the primitive table:
    d 1..7 polynomials: 7,19,67,285,1033,4179,16427.
The norm-one generator is X^((2^(2d)−1)/N), with exact group order verified.

Enumerate sorted triples of core labels for which all core pair types compatible, then ordered outsiders drawn from common compatible classes of all three cores. Sorting the cores loses no orientation case, since a reversal of core ordering is accompanied by exchange of the two outsiders, whose labels are ordered in the enumeration.

Eliminate each complete assignment by one of three sufficient exact coloring rules, identical to the F128 residue checker:
- Repeated inverse class at least three times: take a selector on those roots. Their full self residues are U^±1 for one nonidentity U. In the cross trace the two ratios cancel in char2 and a²=U+U^-1, so cross residues also U^±1. Color the finite cyclic U-step cycles properly with three colors. This works for triangle or path.
- Winding mask triangle: use character n/N times residue exponent, n=1,...,N−1, self phases in [1/3,2/3]. Cross phases in I=[1/3,2/3] allow equal shifts, J=[0,1/6]∪[5/6,1] allow half-turn shifts. For a triangle require even number of J edges, or if all three cross residues identity use distinct thirds shifts. All endpoint comparisons integer exact.
- Winding mask path: both self/cross masks on one of the nine available paths, using union I|J for each cross; its two leaf offsets independent.

Every remaining assignment gets an explicit 3-color array in the finite residue graph of an available path, three cyclic layers of N vertices with the exact self shifts and both signs of cross shifts. The verifier checks the arrays edge by edge; no solver result is trusted.

## 3. Exact replay

The self-contained script verify-square-normone-residue2-through14.js consumes square-normone-residue2-through14-certificates.json. For each d, the counts below are independent exact assertions in the checker. "Same/triangle/path" denote the three sufficient filters; "arrays" verified residual assignments.

    d | N   | compat pairs | core triples | complete | same  | triangle | path   | arrays
    1 | 3   | 1            | 1            | 1        | 1     | 0        | 0      | 0
    2 | 5   | 3            | 4            | 16       | 16    | 0        | 0      | 0
    3 | 9   | 7            | 11           | 91       | 67    | 24       | 0      | 0
    4 | 17  | 24           | 48           | 680      | 456   | 48       | 176    | 0
    5 | 33  | 76           | 196          | 4936     | 2556  | 1490     | 890    | 0
    6 | 65  | 288          | 1196         | 88104    | 21220 | 41238    | 25586  | 60
    7 | 129 | 1072         | 7232         | 1268898  |153504 |767368    |347977  | 49

Native frozen replay PASS all seven panels, and exact arrays check 27300 edge constraints at d=6 plus 44247 at d=7. Every assignment is eliminated, every certificate consumed, no UNKNOWN and no unverified color.

Each residue coloring pulls back to a proper physical selected-ring component by labeling angles in each common angular-group coset, reducing its group rotation to the norm-one residue subgroup, and using the phase/cyclic/array coloring. All actual angular steps are local units and both signs are included. Other selector components extend as before. Hence no c-fixed prime over2 can have f=2d<=14.

## 4. Degree corollary combining generic and norm-one exclusions

The independent generic residue fields F_{2^f} for f=1,...,6 are eliminated in square-rank-one-residue-sieve-through81.md (including α=0 impossibility at F2); f=7 is eliminated in square-rank-one-residue128.md with exact checker and arrays. Thus if a prime of F above2 splits in K/F, its residue degree must be >=8, since each prime of K above it has the same residue field. If it is nonsplit (fixed prime), its residue degree also must be >=8 because K/F is unramified with relative residue degree two and d<=7 was excluded here.

Therefore **every prime of the real fixed field F=K^c above2 has residue degree at least 8**, and K/F is unramified above2. In particular [F:Q]>=8 and **[K:Q]>=16**. This degree assertion applies to the actual angular number field containing t and its needed angular roots, without needing to artificially enlarge it for the local proof. It is stronger than simply [K:Q]>=8 from generic residue exclusion. No bound in the opposite direction or closure of all larger degree fields is claimed. The entire statement assumes an algebraic-unit free generator and all exact prior geometric/local input.
