# Triple-palette recoding cannot repair a Pritikin hole, even at one point

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. A rigorous obstacle found while pursuing an arbitrary topology-changing six-color construction. This is **not** a proof of a lower bound of seven for the plane. It shows that one cannot fix the classical almost-coloring by recoding only inside small groups of old hues, even using nonperiodic, nonmeasurable recodings with arbitrarily many split tiles.

## Theorem (strong pointwise palette obstruction)

Use the original Pritikin partial six-coloring, specified in §1. Let \(U_i\) be the union of the OPEN old tile interiors of hue i, \(1\le i\le6\). For EVERY triple \(T\subset\{1,\ldots,6\}\) and EVERY point \(p\in B(0,4\cdot10^{-7})\) in the missing diamond at the origin,
\[
                 \chi\left(\{p\}\cup\bigcup_{i\in T} U_i\right)\ge4.
\]
Only Euclidean distance exactly 1 is forbidden, and chromatic number is **ordinary**, with no measurable/regularity assumption. The extra point p is an actual singleton: no open ball about it is required colored in a triple palette, and no monochromatic-ball witness uses p as a vertex of its supporting triangle.

Consequently any attempted repair which partitions the six old hues into groups of size at most three, and recodes all old points arbitrarily but keeps each within its group's allotted colors, cannot color even one point in this hole subdisk. In particular arbitrary internal recoding of two triples, or three pairs, fails, even if every other hole may be modified and a large area of old tile interiors recolored. To fill these points, some mixing among at least four old hues (or abandonment of such a palette-partition constraint) is necessary. This is not a claim that mixing four or more hues is impossible.

The statement follows from six finite algebraic/monochromatic-ball certificates representing all twenty 3-hue masks under exact reflections. The certificate checker uses pure integer/rational interval arithmetic and proves the strict geometry, ball contact tests and coloring deductions. Counts are given below. Primary geometry: D. Pritikin, *All Unit-Distance Graphs of Order 6197 Are 6-Colorable*, JCTB 73 (1998), 159–163, [DOI](https://doi.org/10.1006/jctb.1998.1819), Fig. 2–3. **Essential old theorem:** Clyde P. Kruskal, *The chromatic number of the plane: the bounded case*, [primary PDF](https://www.cs.umd.edu/users/kruskal/papers/color.pdf), Lemmas 4.3–4.4 (local monochromatic neighborhoods of a unit equilateral triangle in a 3-colored open domain, and the continuous tri-rod consequence). That theorem is not ours. The concrete all-triples obstruction and exact certificates are the new step. No comprehensive priority claim.

## 1. Exact original Pritikin stencil

Put \(m=249557/100000,\ b=6811/500000,\ M=\sqrt{m^2+1}\), \(H=1/2\), \(x_0=(M-H-b)/m,\ x_1=x_0+1/(4m),\ W=x_0+x_1\). The closed polygon P has vertices in clockwise order
\[
 (b/m,0),(0,b),(0,H-b),(b/m,H),(x_0,H),(x_1,H/2),(x_0,0).
\]
Retain only tile interiors. In integer slab i put A row j as the translate of P by \((iW,3i/4+jH)\), hue \(1+(j\bmod3)\). B row j is the horizontal reflection \(x\mapsto W-x\) of P translated by \((iW,3i/4+jH-1/4)\), hue \(4+(j\bmod3)\). This is the usual two-stack stencil, with the labels fixed for our certificates. Before left-corner cuts, the A and reflected shifted B pentagons fit exactly along their complementary zigzag fronts; afterward every missing point off null seams lies in a small diamond at some \((iW,3i/4+jH)\). At origin the full open diamond \(m|x|+|y|<b\) is missed, and contains the claimed radius-\(4\cdot10^{-7}\) disk by \(r^2(m^2+1)<b^2\).

For clarity, the partial coloring itself is proper. The verifier tests all 21 vertex-pair squared distances of P strictly below 1. Convexity extends this to all interior points. For two same-hue A tiles in one column, a nonzero multiple of three rows gives open vertical separation >1. Columns differing by at least two have horizontal gap at least \(2W-x_1>1\). Nearest matching copies across adjacent columns have displacements \((W,\pm3/4)\); farther vertical shifts give vertical gap ≥7/4. For the positive shift use the linear functional \(mx+y\) whose support extrema on P are b and \(M-b\), and \(mW+3/4=2M-2b\). Thus the minimum of this functional on the shifted tile minus the maximum on P equals M. The two interior tiles have strict separation >1 by dividing by the functional's normal length M. For negative shift use the reflection of P about \(y=H/2\). B tiles are its reflected isometric counterpart, with disjoint palettes between types. None of the new argument relies on colors chosen for tile boundaries.

## 2. A monochromatic-ball deduction in ordinary three-coloring

Use Kruskal's Lemma 4.3 on any actual unit equilateral triangle whose three vertex neighborhoods belong to a 3-colored open domain D. In particular the colors of its tracked vertices are locally constant in the space of triangles strictly inside D. Lemma 4.4 gives constancy along a continuous path of such triangles. No regularity of the coloring is required.

Here is the precise special case used in the finite replay. If the radius-s OPEN disks about the three vertices a,b,c of an actual unit equilateral triangle are all contained in D, then each of those radius-s disks is monochromatic, with the three hues distinct. For any vector v of length <s, translate the triangle by tv for \(0\le t\le1\). Each pose remains strictly within D. The three colors remain constant along the path, so the hue of a+v is the hue of a, and likewise for the other vertices. This requires no knowledge of the numerical inner-disk radius in Kruskal's lemma. Each pose has some positive available neighborhood radius; local constancy along a connected parameter interval suffices. If D is a union of separate open regions, the particular triangle's disks still meet precisely the hypotheses of that local lemma.

We apply this to the open domain \(D_T=\bigcup_{i\in T}U_i\). If a 3-coloring existed on \(D_T\cup\{p\}\), its restriction to D_T would make all certified balls monochromatic. Ball witnesses use ONLY old open-tile vertices, never p. Thus the ordinary singleton problem is addressed, not just a locally open filling of the hole.

Represent an unadorned vertex as its singleton (radius zero), and a certified vertex of radius r>0 as the corresponding open monochromatic ball. Two such objects with centers distance d and radii r,s must use the same hue if \(d<r+s\) (their sets have a common point). Here one radius may be zero and then its point lies strictly inside the other. They must use different hues if a UNIT pair is certified. This holds when the center pair is already exactly unit (centers belong to their objects), or when \(r+s>0\) and
\[
       \max(0,1-r-s)<d<1+r+s .
\]
Indeed the distance between the two sets has infimum \(\max(0,d-r-s)\) and supremum \(d+r+s\). Their product is connected; the displayed strict bounds straddle one. The formula also holds with one singleton. No equality-at-boundary convention is used.

A final purely graph-theoretic deduction: a unit edge's two endpoints in a proper 3-coloring have different colors. Two other objects each constrained to differ in color from BOTH endpoints must have the same third hue. This is the usual diamond equality, but the edges are constraints between monochromatic objects, and previous forced equalities allow their representatives to differ. Each recorded general diamond action therefore consists of representatives p,q,u,v, and five actual certified edges between representatives already known equal to the named roles: (u,v),(u,p),(v,p),(u,q),(v,q). All five must be verified in the prior equality state. Then union the p,q equivalence classes. Intersecting certified balls give the other type of equality action. The final certified unit/contact edge has endpoints already forced equal, contradiction.

## 3. Finite exact certificates and independent replay

The certificate is **triple-palette-hole-cert.json**. The independent arithmetic/logic checker is **verify-triple-palette-hole.js**. Each of the six entries specifies full integer coordinates, exact original palette indices, tile membership indices, ball radii and supporting triangle indices; all equality actions and final conflict are explicitly listed. No enumeration/search is needed at verification.

A field vertex represented by quadruple \((a,b,c,d)\) has unrotated coordinates
\[
   X=(a+b\sqrt{33})/D,\qquad Y=(c\sqrt3+d\sqrt{11})/D,
   \qquad D=12.
\]
Rotate using \(\cos t=399/401,\ \sin t=40/401\) (exact, by the Pythagorean identity). For difference quadruple \((a,b,c,d)\), squared norm has rational numerator \(a^2+33b^2+3c^2+11d^2\) and irrational numerator \(2(ab+cd)\sqrt{33}\), denominator \(D^2\). An exact unit edge thus has rational numerator exactly \(D^2\) and irrational coefficient zero. Rotation does not change distances. All ball-contact and ball-overlap inequalities are checked by directed fixed-point intervals for that same algebraic expression.

The checker uses scale \(10^{36}\), integer square-root enclosures and outward rounded rational interval operations. It encloses rotated coordinates and the original Pritikin radicals, then verifies for every occupied old vertex its actual (i,j) tile hue, and distance strictly greater than the required radius plus \(4\cdot10^{-7}\) from each of the seven supporting lines of its own tile. For each ball radius r, its supporting unit triangle is checked by the three exact norm identities, and every vertex of that triangle is checked with at least radius r, even if its own ball in the certificate were smaller or absent. The common extra translation reserve is used on ALL old points, including these triangle witnesses. Thus every membership, supporting disk, and edge survives a common translation by any p of norm <\(4\cdot10^{-7}\). The origin vertex's own radius is zero; its membership requires exactly the zero quadruple, and it is never a supporting triangle vertex. There is precisely one such vertex per certificate.

Every equality action verifies all premises in the current union-find state, and final contact plus equality. The checker does not rely on the exploratory field-ball generation, orientation optimization, numerical margin estimates, or a solver result. Six compact representatives:

| triple mask (bit i for hue i) | vertices | equality actions | triangle balls | overlap actions | checked edges |
|---|---:|---:|---:|---:|---:|
| 14 | 191 | 112 | 107 | 34 | 391 |
| 22 | 42 | 14 | 13 | 11 | 16 |
| 26 | 31 | 10 | 10 | 9 | 6 |
| 38 | 233 | 82 | 81 | 67 | 76 |
| 42 | 190 | 74 | 72 | 56 | 91 |
| 44 | 126 | 43 | 41 | 35 | 41 |
| total | 813 | 335 | 324 | 212 | 621 |

In Node, set CERT from the JSON and run the checker, e.g. in one directory:
    node -e 'const fs=require("fs");const CERT=JSON.parse(fs.readFileSync("triple-palette-hole-cert.json","utf8"));eval(fs.readFileSync("verify-triple-palette-hole.js","utf8"));'
The checker also works by evaluating it with the JSON array bound as CERT; author replay entirely hosted. Expected final line: diameterTests=21, paletteTriples=20, translationReserve="4e-7", status="PASS".

## 4. Coverage of every triple, and palette partition corollary

Reflection X in the y-axis maps slab i to -i-1 and A row j to B row \(j+3i+2\), B row j to A row \(j+3i+1\). Thus on the six 1-based hues X is given by
\[
  (1,2,3,4,5,6)\mapsto(6,4,5,2,3,1).
\]
Reflection Y in the x-axis uses P's symmetry about local y=H/2: A row j goes to A row \(-3i-j-1\), B row j to B row \(-3i-j\). Its hue mapping is
\[
  (1,2,3,4,5,6)\mapsto(3,2,1,4,6,5).
\]
Both preserve origin and the physical hole disk. The six mask orbits under the Klein four group generated by X,Y are
- 14,112;
- 22,84,28,52;
- 26,100;
- 38,88,76,50;
- 42,104,74,98;
- 44,56,70,82.
Checker independently applies both permutations and verifies exactly twenty distinct size-three masks. Thus every triple is covered. Translating the reflected certificate by p (equivalently reflect p first) stays inside the certified margin. This proves the pointwise assertion for the full subdisk.

The hole lattice is \((iW,3i/4+jH)\). Translation by its generators \((W,3/4),(0,H)\) preserves the stencil up to a permutation of old labels, so the all-triples result holds at every translated hole disk with the same reserve. For any palette partition into groups of size ≤3, a new point of hue in a group G could only be colored if the old union for G together with that point were |G|-colorable. If |G|<3, enlarge G to an arbitrary old triple T, and color the extra old hue regions with the missing distinct colors, separate from G's colors. This would give a proper 3-coloring of old U_T plus that point, impossible. The proof allows arbitrary coloring choices on all other holes, and arbitrary internal splits or nonmeasurable recodings within each group. Consequently the missing lower uniform density under this particular repair architecture is at least \(\pi(4\cdot10^{-7})^2/(WH)>0\), since one such subdisk per lattice cell remains unavailable.

The conclusion is a structural design obstacle only. It does not prevent arbitrary full six-color repairs that mix old palettes more broadly. In particular no result here forbids groups of four, five, or all six hues, or changing the group assignment of old points. It does not assume any finite unit-distance graph already requiring seven hues.

## 5. Exploratory derivation, not premises

The initial intended construction was a Kempe swap in the union of two old hue regions, then arbitrary recoding of a full triple while leaving other groups fixed. Strict sampled unit-path searches suggested 3-, 5-, or 7-cycles through the hole for all pairs, while rotations of a Moser spindle in the same domain blocked only some triples. The six certificates above arose from a field-word ball of radius four steps with the 30 exact norm-one directions at D=12, restricted in physical radius, then clipped to old hue unions. Equilateral triangles in this finite algebraic cloud supplied robust open monochromatic balls via the old tri-rod lemma. Overlap edges and unit-contact constraints between balls made generalized diamond closure much stronger than a discrete lattice alone. All six representative contradictions were found in the same rational orientation. Dependency paths in the union forest shrink the original large exploration to the compact certificate listed here. These computations are not needed once the exact certificate is replayed.

This diagnoses why a repair must permit substantially more palette mixing than a two-hue Kempe exchange or a pair of independent three-color recodings. The next positive route is four-plus-hue or overlapping group recoding, potentially with nonperiodic tile-splitting; no such feasible redesign has yet been established.
