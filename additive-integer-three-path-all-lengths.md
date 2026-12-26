# Every additive integer three-root path is three-colorable; nonunit square closure

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. Independently checked twice. We establish a general graph-coloring theorem on an integer three-layer path. Combined with existing frozen physical/arithmetic reductions it closes the full nonunit rank-one branch of the exact h8,d7 full-square residual. It also strengthens the rank-independent nonarchimedean test. The algebraic-unit generator branch and full Hadwiger–Nelson question remain unresolved. Companion exact checker verify-additive-integer-three-path.js, author replay PASS 30 small panels / 3,528 edge inequalities. No empirical extrapolation or solver cutoff.

## 1. Statement and previously obtained cases

The additive integer three-root path has a middle layer 0 and two leaves 1,2, each a copy of Z. Let lengths n_i be positive integers. Edges within layer i join t and t±n_i. Edges from middle index t to leaf j indices t+n_0 and t−n_j, j=1,2. There are no leaf-to-leaf edges. The choice of middle length is arbitrary.

**Theorem.** Every such graph has a proper 3-coloring.

If lengths are not all distinct, the distance graph on Z with at most two positive distances is 3-colorable (Zhu's known theorem); one proper integer coloring g can be used on all layers, because every selected edge's index displacement is one of the lengths or its negative. Divide common gcd if needed, separately on each invariant residue coset. For three distinct lengths use Zhu's exact classification of three-distance graphs (X. Zhu, *Circular chromatic number of distance graphs with distance sets of cardinality 3*, J. Graph Theory 41 (2002), DOI 10.1002/jgt.10062; author manuscript https://www.math.nsysu.edu.tw/~zhu/papers/distance/diophantine.pdf). Its only possible 4-chromatic distance triples have, up to common scaling, form {a,b,a+b} or {a,2a,3ka} with k≥1 (additional congruence restrictions are immaterial here). All remaining triples use a common integer coloring g as above.

The doubling-exception path theorem was frozen in square-nonunit-doubling-interval-path.md with exact checker verify-nonunit-doubling-integer-three-path.js. Briefly when c=3k=3, all three middle orientations directly color on period4; if c≥6, choose even period c−2 for even c or c−1 for odd c, reducing c to duplicate length 2 or1. The two-root length1/2 pair on every even period≥4 colors by the certified four- and six-block words, duplicating the equal-residue leaf directly. Thus only the additive exception {a,b,a+b} remains.

## 2. Power-of-two reduction for additive exception

Normalize gcd(a,b)=1 without changing graph colorability. Exactly two of the three integers a,b,a+b are odd and one even, say e=2^s k where s≥1 and k odd. Put E=2^s and modulus N=2E. The even length reduces to E modulo N. Choose one odd length among a,b and multiply every index in the quotient by its modular inverse. This sends it to 1, retains the even length E (multiplication by odd unit), and sends the other odd length to E+d with d=+1 or−1:
- if e belongs to {a,b}, the other odd length a+b is congruent to E+1;
- if e=a+b, the other odd base length is congruent to E−1.

This operation is an exact isomorphism of the finite periodic quotient: all self shifts and both directed cross formulas are multiplied by the same unit. Root orientation remains arbitrary. Thus it suffices to color period 2E for arbitrary middle choice m among ordered lengths [1,E,E+d], d=±1, and E=2,4,8,16,.... We actually construct all E multiples4≥8. Distinct original lengths may have coincident residues; this causes no self collapse because 1,E,E±1 are all nonzero mod2E.

## 3. Explicit finite words and unbounded local-column insertion

The complete table of words for E=2 and E=4, both signs and all middle choices, is hardcoded in the checker under small. Word row order always middle first, then leaves in increasing index order in [1,E,E+d]. As concrete examples for E=2,d=+1 the length triples (1,2,3), (2,1,3), (3,1,2) use respective words (0102,1122,0101), (0110,0212,2120), (0102,0101,2112). All twelve small panels are verified without search.

For E=8+4k,k≥0, split every period word into two half words of length E. The six rows are ordered: middle first half, middle second half, first leaf first/second half, then second leaf first/second half. Each base row below has length8, each inserted block row has length4. Insert k copies of the block row immediately after the FIRST character of its corresponding base row, and concatenate each half pair to form the period 2E. This specifies every vertex hue.

d=−1,m=0:
    base  01010101 02020202 11212121 22121212 01010101 01010101
    block 1010     2020     1212     2121     1010     1010
d=−1,m=1:
    base  01100121 10011002 02120120 12021202 02120211 12021200
    block 1100     0011     2120     2021     2120     2021
d=−1,m=2:
    base  02020201 01010102 01010101 01010101 22222211 11111122
    block 2020     1010     1010     1010     2222     1111
d=+1,m=0:
    base  01010101 02020202 11212121 22121212 01010101 01010101
    block 1010     2020     1212     2121     1010     1010
d=+1,m=1:
    base  01100121 10011002 02120120 12021202 21202111 20212000
    block 1100     0011     2120     2021     1202     0212
d=+1,m=2:
    base  02020201 01010102 01010101 01010101 22222221 11111112
    block 2020     1010     1010     1010     2222     1111

The exact checker verifies 18 template panels, for each (d,m) and k=0,1,2 (E=8,12,16), using the raw edge formulas from section 1. This proves all k≥0 via the following local reasoning, not a conjecture based on finite samples.

Write index t=hE+j,h∈{0,1},0≤j<E. Every edge shift is one of ±1,±E,±(E+d). Thus its column change j is 0 or ±1 mod E. Which half flips is determined only by the shift type and whether a column wrap occurs. On ordinary interior neighboring columns (no wrap), the local edge constraints are identical regardless of j,E. On the wrap last→first, the half-switch is also fixed by shift type, regardless of E. Consequently the validity of all edges depends solely on (a) each six-entry column, (b) the pairs of adjacent interior columns, and (c) the wrap pair of last and first columns, with appropriate half flips.

For k≥1 the ordered columns are base first, k copies of one four-column block, base remaining seven. Every column and interior adjacent pair is already in k=1 or k=2: base prefix→block, block interiors, repeated-block seam (k=2), block→base suffix, base suffix interiors. The wrap pair last→first is unchanged and checked. The k=0 base is separately checked. Therefore no new local edge pattern appears for any larger k, proving the unbounded construction. All required E (including powers 2^s≥8) are covered.

Author replay table: 12 small panels, 6 templates×3 exact panels =18, 30 panels total, 3,528 inequality checks PASS. Combined with §1, this proves every additive integer three-root path 3-colorable.

## 4. Physical finite-place implication, rank independent

Let three rooted positive circles have algebraic self half-angle units x_i and algebraic actual cross units z_ij on a selected rooted path. Let v be a nonarchimedean valuation of a number field containing these finitely many angular units. Suppose v(x_i)≠0 for each of the three self roots. Orient their half-step units to have negative valuation, harmlessly adjusting cross trace sign as needed (actual cross inversion and valuation magnitude invariant). The chord identity

    z+z⁻¹ = (x−x⁻¹)/(y−y⁻¹) + (y−y⁻¹)/(x−x⁻¹) + (x−x⁻¹)(y−y⁻¹)

then has a unique lowest valuation term, the product, since both sine differences have strictly negative valuation. Thus every selected cross satisfies |v(z_ij)|=|v(x_i)|+|v(x_j)|. Normalize the value group to integers, put n_i=|v(x_i)|>0. The finitely generated group of the selected angular units acts on angle parameters; on each coset choose a base point and apply the integer valuation homomorphism to relative units. Self shifts in that coordinate are ±2n_i and cross shifts ±(n_i+n_j). Map each site at angular exponent k to interval left endpoint k−n_i, and divide by two on each parity coset. The resulting edges are exactly among those of the integer path in §1: self shift ±n_i and middle→leaf shifts n_0,−n_j. Lifting the theorem's coloring gives proper 3-coloring of the selected actual circles, including finite imposed marked subsets. This argument works in any angular rank, provided the relevant units are algebraic. It makes no rank-one, torsion-group, or common free-generator hypothesis.

In the exact h8,d7 square residual, every triple except the three core roots has a genuine fully rooted path selector (nine-path theorem), so any three nonunit selfs at a common place whose triple includes an outsider exclude the original candidate. This strengthens the earlier four-nonunit sufficient criterion. A triple of only core roots gives a triangle selector instead, not a path, and remains subject to separate constraints.

## 5. Combining the verified-scope reductions for rank-one nonunit generator

Use the prior complete radial exact square classification (radial-rank-eight-seven-full-square-five-roots.md) and the nine-path selector theorem, then full angular rank-one reduction (square-full-angular-rank-one.md). The common angular group has rank one, finite cyclic torsion, and a free generator t. It has at least two infinite self roots, since with at most one infinite self there is a selectable all-torsion-self path (the earlier all-torsion path theorem). The generator is algebraic, by the earlier nonzero Laurent chord equation or torsion-cross field argument, and if nonunit there is some finite place v(t)≠0. At that place exactly the infinite self units have nonzero valuation.

Exhaust cases:
- exactly two infinite selfs: the frozen direct torsion-core theorem square-rank-one-nonunit-torsion-core.md and exact 82-panel finite-field checker exclude this branch;
- at least three infinite selfs including an outsider and forming a non-core triple: §4 immediately gives a genuine selected three-color path. This covers exactly three with one or two infinite outsiders, and all cases with four or five infinite selfs;
- exactly three infinite selfs all core: separate frozen square-nonunit-three-infinite-core.md proves the branch impossible, using exact pair valuation rigidity and mixed-even outsider cyclic criterion (square-mixed-even-torsion-circulants.md), with orientation-free character lemma dependency.

These are all nonunit rank-one square layouts. The named frozen dependencies and this combination have each been independently checked twice; the nonunit branch is fully excluded within this exact square family. The remaining angular free generator in the exact square candidate must be an algebraic unit (all finite valuations zero). The earlier square reductions already exclude self rank 0 or 2+, and full angular rank>1 after at least two infinite selfs. This manuscript makes no claim to finish that unit branch, the full rank-eight problem, or unrestricted six-colorability.
