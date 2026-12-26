# Complete exclusion of the radial full-square bin (2,3,4)

December 2026. Developed with GPT-6.2 Astra Ultra; exact computation and two independent internal reviews passed; not externally peer reviewed.


Prior reduction: [the exact five-root full-square structure](radial-rank-eight-seven-full-square-five-roots.md), [nine-path selector replay](verify-rank-eight-seven-square-nine-paths-triangle.js), and [the thirteen-bin census](low-bin-complete-census-13.md).
## Theorem and prior reduction

In the radial rank-eight, (h=8,d=7) full-square residual, the five distinct rooted radii cannot occupy the sorted bin pattern (i=2,j=3,k=4).

We use the previously established full-square selector classification: five roots form a core triple and two outsiders, with all nine cross types except the outsider pair. For each choice of the two outsiders and one of the two opposite core-cycle directions there are nine selected rooted paths (one for every non-core triple), and the core triangle itself is available. Proper three-coloring of any one of these selected components extends to six-coloring of the original graph. This is the specific imported radial selector reduction, not a characterization of arbitrary plane colorings.

Define (L_1=1/2), (L_n=(2\sin(2\pi/(3n)))^{-1}) for (n\ge2), and (U_1=L_2, U_2=1, U_3=L_6, U_n=\tfrac12\cot(2\pi/(3n))+\sqrt3/2) for (n\ge4). The earlier equal-winding safe-band argument gives a common proper 3-coloring for rings in ([L_n,U_n]). If any band contains three roots its selector closes the residual. Otherwise, sort (r_0<\cdots<r_4). Pattern (2,3,4) requires
\[
 L_2\le r_0<L_3,\quad L_3\le r_1<1,\quad 1\le r_2<L_5,\quad
 r_3>L_6,\quad r_4>\sqrt3.
\]
There is only one absent cross type, so (r_3-r_0\le1) and (r_4-r_1\le1) (failure of either yields two distinct absent types). Enclose the whole domain by the following closed outward integer boxes at scale (10^{12}):
```
lo=[577350269189,777861913430,1000000000000,1461902200081,1732050807568]
hi=[777861913431,1000000000000,1229296667788,1777861913431,2000000000000]
```
Exact rounding inequalities are checked using the trigonometric bounds described in [the method companion](plane6-radius-phase-certificate-method.md).

If (r_4-r_0>1), the missing extreme pair must be the outsider pair. The two legal orientations are masks 64 and 128 (ordered outsiders (0,4) and (4,0), sorted core 1,2,3). Their selected paths, listed as leaf,middle,leaf, are:
```
64:  [0,1,2] [0,1,4] [3,1,4] [0,2,3] [0,2,4] [1,2,4] [0,3,1] [0,3,4] [2,3,4]
128: [4,1,0] [2,1,4] [3,1,0] [4,2,0] [3,2,4] [1,2,0] [4,3,0] [1,3,4] [2,3,0]
```
The endpoint covers safely use the non-strict clipping inequality (r_4-r_0\ge1), omitting the absent extreme pair. If (r_4-r_0\le1), all geometric crosses exist and all twenty choices of outsider pair and cycle orientation are covered. That branch includes equality. These three covers exhaust the domain.

## Exact proof data and replay

All accepted leaves are constructive positive three-color witnesses: ordinary winding paths/triangles, or the forced-leaf extension proved in the method companion. In the all-orientation branch, exact leaf witnesses jointly cover every required orientation. The proof uses exact signed rational bounds, conservative interval clipping, and both closed subintervals of each binary split. No failed heuristic search is used as a contradiction.

Run the following Node programs from the same directory as their companion files. They unpack the compressed proof data and replay all mathematical checks:
```sh
node plane6-i234-endpoint64-replay.js
node plane6-i234-span-le-one-replay.js
node plane6-i234-endpoint128-replay.js
```
| Branch | Visited nodes | Positive leaves | Empty leaves | Depth | Max winding | Open frontier |
|---|---:|---:|---:|---:|---:|---:|
| Endpoint mask64 | 225627 | 53468 | 59346 | 46 | 512 | 0 |
| Span ≤1 (all twenty) | 109301 | 45839 | 8812 | 54 | 2279 | 0 |
| Endpoint mask128 | 622511 | 254314 | 56942 | 60 | 5157 | 0 |
| Total | 957439 | 353621 | 125100 | | | 0 |

The last proof includes 73 tag3 leaves, 65 of which use the forced-leaf condition (44 one leaf, 21 two leaves; eight ordinary modes). The largest forcing-witness winding is 156. For each panel the corresponding *-proof.json.gz, *-codec.js, *-exact.js and *-replay.js are the complete inputs and driver. The endpoint128 compressed archive is the original exact reviewed data. The endpoint64 final data is a lossless re-encoding of the completed reviewed tree, and the span-at-most-one data uses its original packed tree and witness dictionary. All replayers require the exact expected census and zero frontier.

## Appendix: an exact obstruction to strict-thirds-only certificates

A genuine point of this bin illustrates the need for a stronger robust coloring criterion. Put (t>1), (u=\sqrt{t^2-1/4}), (c=\sqrt3/2), and
\[
 r_2=t,\quad r_0=t^2/(2u),\quad r_4=u+c,\quad
 v=\sqrt{r_4^2-1/4},\quad r_1=v-c,\quad
 r_3=\sqrt{2r_1^2+r_1\sqrt{4r_1^2-1}}.
\]
Let (F(t)=r_0^2+r_3^2-2r_0r_3v/r_4-1). The independent integer interval program
```sh
python3 plane6-i234-strict-locus-exact.py
```
has directed scale (10^{50}) and verifies opposite strict signs at (t=1.0209937546,1.0209937547), respectively; it encloses the radii for the entire parameter interval in
```
[.585512540,.585512542], [.817504469,.817504472],
[1.020993754,1.020993756], [1.547289415,1.547289418],
[1.756209792,1.756209795].
```
These satisfy the stated bin, order, gaps and extreme span. Continuity gives a genuine (F(t)=0).

Write (a_i=\arcsin(1/(2r_i))/\pi) for self phases and (	heta_{ij}) for cross phases in turns. Then (a_0=2a_2), (a_1=2a_3), (2\theta_{24}=a_2), (2\theta_{14}=2\theta_{03}=a_4). The doubling identities follow from the positive double-angle formula; the cross identities are the unit-cosine law with (r_4=u+c), (r_1=v-c), and (F=0). All required angles lie in the physical monotonic range.

For orientation128, three strictly interior self-good phases in ((1/3,2/3)) modulo one must select root4 and one from each doubled pair ({0,2},{1,3}), since (x,2x) cannot both be strictly good. The four triples ({0,1,4},{0,3,4},{1,2,4},{2,3,4}) have in their genuine selected path, respectively, doubled cross (a_4,a_4,a_4,a_2). The cross norm of the corresponding doubled phase is itself strictly good, greater than (1/3), so ordinary independent leaf offsets cannot work. This also blocks a stronger ordinary triangle witness on that triple. This proves failure of the **strictly interior** thirds criterion at the point, not failure of every possible boundary-valued winding or of three-colorability.

Indeed the forced-leaf condition closes a whole rational cylinder containing the point: (r_1\in[.815,.820]), (r_3\in[1.544,1.550]), (r_4\in[1.753,1.759]), with other radii irrelevant to selected path [1,3,4]. Use (n=13,\beta_1=1/4,\beta_2=37/200). The exact ten endpoint comparisons are independently reproducible with
```sh
node plane6-i234-forced-locus-exact.js
```
This appendix does not assert that every forced leaf of the final proof is individually necessary.

## Conclusion

Every configuration of the specified radial bin admits a three-colorable genuine selector, so it cannot be a non-six-colorable full-square residual under the prior selector theorem. This excludes the full bin (2,3,4), independent of angular rank or arithmetic restrictions. Other radius bins and the unrestricted Hadwiger–Nelson problem remain open. Credit the earlier radial selector/safe-band reductions and the forced-leaf refinement developed for these exact certificates.
