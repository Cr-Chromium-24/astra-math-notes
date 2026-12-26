# Exact winding cover of low-bin i=2,j=4,k=5

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

**Frozen 26 December 2026; exact BigInt rational replay PASS; independently checked twice.** Case-specific companion to `full-square-radius-bound-L3.md`; covers only the listed sorted-bin pattern of the exact five-root full-square residual.

## 1. Region and selector reduction

Use L_n=1/(2sin(2π/(3n))), U_n=.5cot(2π/(3n))+√3/2 for n≥3. At n=2 the clipped common safe band is [L_2,1]: at φ=π/3 all corner squared chord lengths are ≤1 (mixed corner 1+1/3−1/√3<1, diagonal corners 1/3 and 1), and the same v4 upper-angle estimate applies. Sort the five roots r₁<...<r₅. If no safe band contains three roots, let i,j,k be the largest lower-bin indices with L_i≤r₁<L_(i+1), etc. Then r₄−r₁≤1, r₅−r₂≤1, with r₄>U_j,r₅>U_k.

In this companion assume (i,j,k)=(2,4,5). Thus

    U_4−1 < r₁ < L_3,
    1 ≤ r₂ < L_5,
    L_5 ≤ r₃ < L_6,
    U_4 < r₄ < L_3+1,
    U_5 < r₅ < L_5+1.

The r₁ lower bound follows from r₄>U₄ and r₄≤r₁+1; bounds for r₄,r₅ follow the two endpoint-gap constraints. In particular r₅−r₁>1 so the only absent-pair outsiders are r₁,r₅; cores r₂,r₃,r₄. The two opposite core-cycle orientations both checked.

Closed rational outward superset in units 10⁻⁹:
    lo = [732050807,1000000000,1229296667,1732050807,1989043790]
    hi = [777861914,1229296668,1461902201,1777861914,2229296668].
Every rounding inequality is exactly trig-checked in the companion, and outsider identification follows lo₅−hi₁>10⁹. At every subdivision retain only the order constraints r_i≤r_(i+1) and gap constraints r₄≤r₁+1, r₅≤r₂+1.

## 2. Exact acceptance

Each leaf of a finite binary radius tree certifies one of the nine exact rooted-path selectors. Index r₁..r₅ by 0..4; both explicit path lists are in checker, with entries first leaf/middle/second leaf. Winding n and five phase bands recorded (three selfs, two crosses). For self, require nδ/(2π)∈[k+1/3,k+2/3]; for cross either same band (equal shift) or [k−1/6,k+1/6] (leaf shift1/2). Both angular signs proper, all endpoints valid under half-open thirds.

For an actual unit chord f(r,s)=sin²(δ/2)=(1−(r−s)²)/(4rs). In a positive rectangle its partial derivative signs are s²−r²−1 and r²−s²−1; no interior stationary point. Each edge has at most one interior maximum at other coordinate √(fixed²−1), never a minimum. Hence min at corners (clamp lower to zero for actual chords), max at corners or a boundary stationary point. Stationary value for fixed r is (1−√(1−1/r²))/2; inclusion checked by exact squared comparisons and upper value bounded by exact lower rational square-root isqrt. Self intervals exact from 1/(4r²).

Use also exact **symbolic self phase** before winding =arcsin(1/(2r))/π. From L_i≤r<L_(i+1) it lies in [2/(3(i+1)),2/(3i)]. For r₁,r₂,r₃ these are [2/9,1/3], [2/15,1/6], [1/9,2/15]. If this true bin bound proves a band endpoint, use it directly rather than artificially widen the self phase by outward rounding.

Otherwise convert the target phase-band endpoints to half-angle π*(phase)/n; compare exact f interval with rational lower/upper bounds on endpoint sin², using monotonicity up to π/2. The exact trig routines from v5 use Machin π bracket (alternating arctan series), rational Taylor sin/cos brackets, and integer square roots. Endpoint physical clipping allowed. All BigInt rational acceptance; no approximate acceptance or negative solver claim.

The tree clips order/gap constraints at every node, then splits one integer coordinate at floor midpoint, taking both closed subintervals. Leaves verify positive certificates. Compressed representation: dictionary of witness arrays, preorder byte stream token0=empty, 1..5=split axis, 6 followed by unsigned varint=witness ID; base64 transport. Decoder checks bounds, exact parsing, no trailing bytes. The raw tree was found by approximate adaptive search, irrelevant to proof.

## 3. Exact replay and scope

Standalone checker `verify-square-radius-i245.js` replayed both orientations:
    hard: 75,707 nodes / 37,854 positive leaves, depth40
    easy: 1 node / 1 positive leaf (n=5)
    no empty/discard leaves
    3,115 exact cached sine-squared thresholds
    shared 846 distinct positive witness arrays
    maximum winding used 262.

Every actual configuration in this bin pattern therefore has a valid selected three-color path, with other selector components extending by prior lemmas; no non-six-colorable square residual survives i2,j4,k5.

Other low bins (including i2,j4,k4) remain outside this note. No overall radius improvement beyond v5 is asserted solely from this case. No general plane or rank-eight closure.

Credit v4 safe bands, v5 exact winding-cover method, Global's symbolic-bin clipping suggestion, and the previous exact square selector geometry.

**Replay packaging.** The verifier JavaScript is accompanied by five plain base64 text chunks `plane6_radius_i2j4k5_tree1_0.b64` through `plane6_radius_i2j4k5_tree1_4.b64`, all in the same folder. Run `node verify-square-radius-i245.js` with those files alongside. It concatenates exactly 185,560 base64 characters for the hard tree. The easy tree and 846 witness dictionary are embedded. I also decoded the packed streams and verified byte-for-byte equality of the reconstructed JSON trees with the exact-replayed originals.
