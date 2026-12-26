# Exact winding cover of low-bin i=2,j=4,k=4

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026; exact BigInt replay PASS; independently checked twice. This is the second i2j4 companion to the geometric full-square radius bound v5. It covers the listed sorted-bin pattern only, with arbitrary compatible labeling of the five rooted radii.

## 1. Exact geometric region

Use the safe winding bands of radius v4/v5: L_n=1/(2sin(2π/(3n))), U_n=.5cot(2π/(3n))+√3/2 for n≥3, and the clipped safe n=2 band [L_2,1]. Sort the five distinct rooted radii r₁<...<r₅. If no safe band contains three roots, we have r₄−r₁≤1, r₅−r₂≤1 (at most one absent pair), and r₄>U_j, r₅>U_k for the lower-bin indices L_i≤r₁<L_(i+1), L_j≤r₂<L_(j+1), L_k≤r₃<L_(k+1).

In the present pattern (i,j,k)=(2,4,4), hence

    U_4−1 < r₁ < L_3,
    1 ≤ r₂,r₃ < L_5,
    U_4 < r₄ < L_3+1,
    U_4 < r₅ < L_5+1.

Here U_4=√3; the lower bound on r₁ follows from r₄≤r₁+1 and r₄>U_4. Unlike (2,4,5), the absent outsider pair need not be the extreme pair. All twenty assignments (ten unordered outsider pairs, two cyclic core orientations) are explicitly checked.

The closed rational outward box in units 10⁻⁹ is

    lo = [732050807,1000000000,1000000000,1732050807,1732050807]
    hi = [777861914,1229296668,1229296668,1777861914,2229296668].

The exact checker verifies each rounding inequality with rational elementary trigonometric bounds. Repeated or degenerate equality at the box boundary is retained as a harmless enlargement. At every subdivision the checker clips using the necessary weak ordering and two endpoint-gap inequalities. If two pair types are forced absent by a lower gap>1, no actual square exists. If one pair type is forced absent, it must be the outsider pair. Any candidate core whose lower radius is at least 2 is also impossible by the independently verified radius v4 core<2 result. These are the only assignment exclusions.

## 2. Selector coverage

By the exact full-square selector classification in the rank-eight, h=8,d=7, q2 residual, the three core roots (cyclic order c0,c1,c2) and the two ordered outsiders o0,o1 admit the nine selected rooted paths

    o0−ci−o1,
    c_(i+1)−ci−o0,
    c_(i+2)−ci−o1       for i=0,1,2,

with indices modulo 3, together with a selected triangle on the three core roots. Each rooted ring has its self unit chord, and the actual selected inter-ring edges carry the opposed angular steps. For any triple, a proper coloring of all its existing self and cross chord types colors its selector; if one pair is absent, the connected path selector suffices.

The checker enumerates all 30 oriented three-root paths (unoriented leaves, distinguished middle) and all 10 triangles. For each path it forms a bitmask of the twenty assignments for which that path is one of the nine selected. A positive leaf can carry several witness paths, covering the union of their masks, and/or a full three-ring witness which covers every compatible assignment. To accept a leaf, their union must contain all compatible masks. This directly checks orientation coverage; it does not rely on a geometric heuristic choosing one favorable assignment.

## 3. Winding certificates and exact arithmetic

For integer winding n, write colors as half-open thirds of the phase circle nθ/(2π), with ring-specific phase shifts. For a self chord require nδ/(2π) in [k+1/3,k+2/3]. For a cross chord either this same band can use no relative shift, or [k−1/6,k+1/6] can use relative shift 1/2. Both signs of every unit chord are covered including exact endpoints. A path allows its two shifts independently. A full triangle requires an even number of half-shift edges, ensuring consistent vertex shifts around the cycle. A cross marked impossible is permitted only in a full-triple witness, and its absence must follow from the exact box gap>1; then the remaining graph of cross edges is a forest, so parity is unnecessary.

For actual unit chords set f(r,s)=sin²(δ/2)=(1−(r−s)²)/(4rs). On the full positive rectangle the derivative signs are s²−r²−1 and r²−s²−1, so there is no interior stationary point. The boundary stationary values are maxima only, at other coordinate √(fixed²−1), and the value is (1−√(1−1/r²))/2. Therefore exact corner comparisons give the minimum (clamp lower to zero for actual chords) and corners plus valid edge stationary values give an upper bound. Inclusion is checked by integer squared tests; the stationary value is safely rounded upward by an exact rational lower square root from integer isqrt. Self chord sin² ranges are exact.

In addition, the symbolic self phase bounds before winding are [2/9,1/3] for r₁ and [2/15,1/6] for both r₂,r₃, derived directly from the true lower bins; these avoid fake failures caused by outward rounding at a rational phase endpoint. Otherwise all target phase inequalities are checked by exact BigInt rational comparison with sin² bounds, using monotonicity on [0,π/2]. The π interval comes from Machin's formula and alternating arctan series, Taylor brackets give exact rational sine/cosine bounds, and the elementary exact sin² values at 1/6,1/4,1/3 turns of π are recognized explicitly (1/4,1/2,3/4). This latter step correctly handles true boundary equality at r₂=r₃=1 in the closed enlargement.

The certificate is a finite binary box tree. Each internal node specifies one integer coordinate to split at its floor midpoint; both children use closed intervals. Each leaf records positive witness arrays and is checked as above. No floating-point result, solver timeout, or missing candidate is evidence. The C++ generator uses approximate arithmetic solely to find proposed certificates.

## 4. Exact replay, artifacts and scope

Standalone verifier replay:

    nodes = 261407
    positive leaves = 130704
    discarded leaves = 0
    maximum depth = 45
    positive witness instances = 195033
    exact cached sine-squared thresholds = 4141
    maximum winding used = 256
    distinct windings used = 217.

The certificate is gzipped JSON; the verifier uses only Node's standard fs/zlib modules and exact BigInt code. Run `node verify-square-radius-i244.js` with `plane6_radius_i2j4k4_tree_v1.json.gz` in the same folder, or pass its path explicitly.

Artifact SHA-256:
- raw JSON: c9b6d802072adcbbcd71f40598c7cd91fa3645870e3201a018bc8eff49c385fb
- gzipped JSON: 540220e5261a658cfff2ebca779eecb2dee89ad4548253d33e7ae31b43bb9960
- verifier: af4ffe7368b8e77d3344721b0c58ecf006418ddf74484ff4c554409778dcc2db
- optional approximate search source: 3e1435beb73e3cd2de5c5465d376214d9d9f5aa7e5f5634f8740420d2487d1df.

Consequently every actual configuration in this bin has a proper selected three-color subgraph, and the other selector components extend using the previously verified lemmas. Thus the five-root full-square residual cannot survive i2,j4,k4. Together with the separate i2,j4,k5 result this removes the entire i2,j4 branch (given the earlier bin restrictions).

This does not exclude the other low-bin branches or solve all rank eight, much less the unrestricted plane. The proof depends on the prior exact square-selector and safe-band geometry, with credit to the Global lane's symbolic bin clipping and the Modular lane's v4/v5 safe-band framework.
