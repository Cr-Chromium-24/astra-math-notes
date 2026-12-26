# Complete exclusion of the radial full-square bin (1,2,4)

December 2026. Developed with GPT-6.2 Astra Ultra; exact computation and two independent internal reviews passed; not externally peer reviewed.


Prior reduction: [the exact five-root full-square structure](radial-rank-eight-seven-full-square-five-roots.md), [nine-path selector replay](verify-rank-eight-seven-square-nine-paths-triangle.js), and [the thirteen-bin census](low-bin-complete-census-13.md).
## Theorem and geometric exhaustion

In the same radial rank-eight, (h=8,d=7) five-root full-square residual used by the prior exact square selector classification, the sorted bin pattern (i=1,j=2,k=4) is impossible for a graph requiring seven colors. The imported classification provides nine selected rooted paths (one for every non-core triple) and a genuine core triangle; three-coloring one selected component extends to a six-coloring. The only absent cross type is the outsider pair.

Use (L_1=1/2, L_n=(2\sin(2\pi/(3n)))^{-1}) for (n\ge2), (U_1=L_2,U_2=1,U_3=L_6), and (U_n=\frac12\cot(2\pi/(3n))+\sqrt3/2) for (n\ge4). The established safe-band argument applies to (n\ge3). For (n=1), (r,s\in[1/2,L_2]) implies unsigned unit chord angle at least (2\pi/3) because the maximum of (r^2+s^2+rs) is (3L_2^2=1), and the angle is at most π. For (n=2), on ([L_2,1]^2) the maximum of (r^2+s^2-rs) is (1), while (r^2+s^2+rs\ge3L_2^2=1); hence unit angle is in ([\pi/3,2\pi/3]). Both bands permit proper standard thirds winding. In particular if any band contains at least three of the five rooted radii an appropriate selector is 3-colorable.

Otherwise sort the five radii (r_0<\cdots<r_4). Pattern (1,2,4) requires
\[
 1/2\le r_0<L_2,\quad L_2\le r_1<L_3,\quad
 1\le r_2<L_5,\quad r_3>1,\quad r_4>\sqrt3.
\]
As only one cross type is absent, (r_3-r_0\le1, r_4-r_1\le1). Thus (r_1>\sqrt3-1, r_3<L_2+1, r_4<L_3+1). Consequently (r_4-r_0>\sqrt3-L_2=2/\sqrt3>1). The absent pair is necessarily the extreme pair, and there is **no** span-at-most-one case. Only the two opposite orientations of the core 1,2,3 remain.

The following integer intervals at scale (10^{12}) are closed outward supersets of the true radii:
```
lo=[500000000000,732050807568,1000000000000,1000000000000,1732050807568]
hi=[577350269190,777861913431,1229296667788,1577350269190,1777861913431]
```
The exact checker verifies each rounding inequality and the strict extreme separation of this outward box. It retains both radius gaps, sorted order, and closed self-phase bounds implied by these bins. The orientation masks and their selected paths are:
```
64:  [0,1,2] [0,1,4] [3,1,4] [0,2,3] [0,2,4] [1,2,4] [0,3,1] [0,3,4] [2,3,4]
128: [4,1,0] [2,1,4] [3,1,0] [4,2,0] [3,2,4] [1,2,0] [4,3,0] [1,3,4] [2,3,0]
```
Both are exhaustively covered below. No proof leaf uses the missing extreme cross.

## Exact binary certificates

The [phase-certificate method](plane6-radius-phase-certificate-method.md) gives the full rigorous clipping algorithm, exact angle comparisons, ordinary winding bands, and pointwise forced-leaf coloring. The two proof trees use the same method: exact angular interval cuts and integer midpoint radius cuts, outward rational enclosures, and positive selected-path certificates. Initial exact self-phase constraints include (	heta_{00}\in[1/3,1/2]), (	heta_{11}\in[2/9,1/3]), (	heta_{22}\in[2/15,1/6]), and (	heta_{33}\in[0,1/6]). Every positive leaf is a tag3 path witness; its two leaves independently use an ordinary or forced band. The finite proof is not based on the absence of a heuristic counterexample.

One useful analytic seed is (	heta_{22}\le7/46), in which winding 4 uniformly permits path [2,3,4] for mask64 and [3,2,4] for mask128. On the complementary branch with (	heta_{33}\ge1/9), winding 3 with a forced outer leaf gives the corresponding path. The remaining parts are covered by the exact finite trees.

Run
```sh
node plane6-i124-replay.js
```
with plane6-i124-exact.js and plane6-i124-proof.json.gz in the same directory. The archive contains both complete literal proof trees. Expected replay:
| Orientation | Nodes | Positive leaves | Empty leaves | Depth | Max winding | Open frontier |
|---|---:|---:|---:|---:|---:|---:|
| 64 | 9 | 5 | 0 | 4 | 4 | 0 |
| 128 | 891 | 445 | 1 | 22 | 115 | 0 |
| Total | 900 | 450 | 1 | | | 0 |

The 128 tree has 414 midpoint radius cuts and 31 exact phase cuts, and 85 positive leaves use the forced extension (360 ordinary). The 64 tree has four phase cuts, two forced witnesses, and three ordinary. All positive leaf phase comparisons are exact and all inactive branches have mathematical inconsistency certificates. The small complete replay requires no heuristic search.

## Conclusion

Both endpoint orientations of the whole bin (1,2,4) are excluded, with no additional all-label span-at-most-one case. The conclusion depends only on the earlier exact full-square selector theorem and the geometric certificates, not on angular rank or arithmetic restrictions. This is a specific residual-bin exclusion, not a general plane six-coloring or a proof that all radial rank-eight cases fail. Other bins remain unresolved. Credit the prior exact safe-band and square selector reductions and the pointwise forced-leaf extension.
