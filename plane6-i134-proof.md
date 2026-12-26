# Five-root full-square residual: radius bin (1,3,4) excluded

> Developed with GPT-6.2 Astra Ultra. Two independent internal mathematical reviews and full exact replays passed; not externally peer reviewed.

This is a complete positive-certificate exclusion of one of the thirteen necessary radius bins in the finite radial-rank-eight, shortest-support-seven, five-root full-square residual. It is **not** a solution of the planar unit-distance chromatic-number problem, a complete rank-eight theorem, or an exclusion of the other radius bins. The argument applies to the physical full-square configuration under the established five-root selection theorem; it does not impose an arithmetic angular-rank hypothesis.

Prior results: [complete five-root full-square structure](radial-rank-eight-seven-full-square-five-roots.md), [nine-path selector replay](verify-rank-eight-seven-square-nine-paths-triangle.js), and [thirteen-bin census](low-bin-complete-census-13.md). The [companion method](plane6-i134-method.md) gives the positive leaf constructions.

## 1. Radius range and actual cycle orientations

Let $r_0\le r_1\le r_2\le r_3\le r_4$ be the five distinct radii. In bin $(1,3,4)$, the safe-band restrictions give

$$\tfrac12\le r_0<L_2,\quad L_3\le r_1<1,\quad 1\le r_2<L_5,\quad r_3>L_6,\quad r_4>\sqrt3,$$

where $L_n=(2\sin(2\pi/(3n)))^{-1}$ for $n\ge2$, together with $r_3-r_0\le1$, $r_4-r_1\le1$. Thus $r_3<L_2+1$, $r_4<2$, and

$$r_4-r_0>\sqrt3-\tfrac1{\sqrt3}=\tfrac2{\sqrt3}>1.$$

A cross pair with radius difference greater than one cannot have a unit-distance edge. In the full-square selector all pairs except the outsider pair are actual, so extreme radii 0 and 4 are necessarily the outsiders. Exactly two opposite core-cycle orientations remain, with ordered outsiders (0,4) or (4,0). In the certificate's canonical enumeration these have masks 64 and 128. The genuine selected paths, each written [leaf,middle,leaf], are:

- mask 64: [0,1,2], [0,1,4], [3,1,4], [0,2,3], [0,2,4], [1,2,4], [0,3,1], [0,3,4], [2,3,4].
- mask 128: [4,1,0], [2,1,4], [3,1,0], [4,2,0], [3,2,4], [1,2,0], [4,3,0], [1,3,4], [2,3,0].

A proper three-coloring of any one of these prescribed paths yields the required six-coloring by the full-square selection theorem. No nonedge is treated as an actual edge and no extra selected triangle is assumed.

The verifier encloses the open region in a closed rational box at scale $10^{12}$:
```
Lo = [500000000000,777861913430,1000000000000,1461902200081,1732050807568]
Hi = [577350269190,1000000000000,1229296667788,1577350269190,2000000000000]
```
The initial self-angle intervals, for angle units $\theta=\delta/(2\pi)$, are $[1/3,1/2],[1/6,2/9],[2/15,1/6],[0,1/9],[0,1/2]$. All actual cross angles initially lie in $[0,1/2]$; the missing extreme cross is omitted. The verifier proves the directed rational bound for each numerical constant and preserves actual tuples through order, gap and angle reductions.

## 2. Positive leaves and complete trees

Each internal node is a closed radius bisection or a closed rational angle cut. The exact clipping routine discards a box only when necessary inequalities cannot hold. Each positive terminal names a genuine path and integer winding $n$. The middle is colored by half-open angular thirds. Each leaf is colored independently using an ordinary band, a large doubled-cross forced band or a small doubled-cross chain band. The exact constructive proofs and inclusive boundaries are in the companion method document. The verifier checks all band inequalities by directed rational sine-squared arithmetic and symbolic angle bounds. Each positive witness applies throughout its terminal box.

| Orientation | Nodes | Positive leaves | Empty leaves | Frontier | Max. depth | Max. winding | Small-chain leaves |
|---|---:|---:|---:|---:|---:|---:|---:|
| 64 | 23,961 | 11,965 | 16 | 0 | 42 | 607 | 0 |
| 128 | 174,871 | 87,372 | 64 | 0 | 38 | 895 | 7,646 |
| Total | 198,832 | 99,337 | 80 | 0 | — | — | 7,646 |

Every nonempty terminal has a constructive witness; there is no negative SAT result, timeout, or sample extrapolation. The union of the two complete orientation proofs excludes bin (1,3,4).

## 3. Reproduction

Place the six certificate files in the same directory: `plane6-i134-checker.js`, `plane6-i134-codec.js`, `plane6-i134-verify.js`, `plane6-i134-manifest.json`, `plane6-i134-mask64.json.gz` and `plane6-i134-mask128.json.gz`. With Node.js, no third-party libraries:

```sh
node plane6-i134-verify.js
```

Optional argument `64` or `128` checks one orientation. The driver checks SHA-256, exact canonical codec roundtrip, hard-coded root bounds, proof-tree census and exact mathematical replay. It requires zero frontier nodes. File digests:

- mask64: `991dc612720f8dd09aad5b8b42466e5d1be4b69e254c7c05c756f5f869b5d7ab`
- mask128: `1e764ee4f5f158ea9a52e6e31aad8f049ec304027783e0e75a09c240ab2ab5c6`

The trees were produced by winding-band search and exact replay. The search heuristic is not part of the proof; all certificate statements are independently checkable from these files.
