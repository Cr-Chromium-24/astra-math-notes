# A doubled-period obstruction for the rational Parts-type double cover

**Abstract.** An exact two-layer hexagonal cover obtained from the Parts 11:2 template does not admit a proper six-colour selector if the output colours of the physical tiles are equivariant under translations by $A$ and $2B$. The pointwise choices between parents are unrestricted. We classify the 12,701 equivariant tile assignments up to output renaming and give exact finite list obstructions for all of them. This extends the $A,B$-equivariant exclusion to patterns whose odd and even rows may be different, but does not exclude arbitrary periodic tile assignments or decide the chromatic number of the plane.

## 1. Reference cover and claim

All coordinate values in this paragraph are in units of $10^{-6}$. Let $H$ be the closed hexagon with cyclic vertices
$$
(-390206,-312632),\ (158915,-474073),\ (390206,-312632),\
(390206,312632),\ (-158915,474073),\ (-390206,312632).
$$
Put $A=(780412,0)$, $B=(231291,786705)$, and $s=(5A-B)/2=(1835384.5,-393352.5)$. The two layers consist of the physical tiles
$$H_{i,j,l}=H+iA+jB+ls,\qquad (i,j)\in\mathbb Z^2,\quad l\in\{0,1\}.$$
This is an exact rational variant of the double-cover geometry in [Jaan Parts, *On upper bounds for the multi-fold chromatic numbers of the plane*, Figure 1 and Table 1, row $m=2$](https://arxiv.org/pdf/2206.12630), using the six-decimal table values for horizontal dimensions and inward-rounded ordinates. We make no assumption about unknown higher-precision optimizer coordinates. The polygon is centrally symmetric, has area $|\det(A,B)|$, and lies strictly within the radius-$1/2$ disk in Euclidean units. An interior overlap of two same-layer translates would require the center displacement to have norm $<1$, which bounds $|i|,|j|$ by 1 for its difference $iA+jB$. All eight nonzero shifts in these ranges lie outside the interior of the doubled hexagon, by exact edge determinants. Thus the interiors are disjoint; equality with the lattice covolume implies full measure coverage modulo the lattice. The union of closed translates is closed by local finiteness, so it covers the plane. The verifier also checks the original $i+5j\bmod11$ same-label clearance; the theorem itself uses physical tile indices, not those original labels.

Assign an output from a common set of at most six colours to each physical tile. A selector at a point chooses the output of one of its two parent tiles. No continuity, measurability or periodicity of the selector is assumed; only unit-distance propriety. The witnesses lie strictly inside both parent tiles, so any convention on boundaries gives the same conclusion.

**Theorem.** No proper selector on this cover exists if each of the translations by $A$ and by $2B$ acts by a permutation on the output colours of the physical tiles.

Equivalently, in any successful assignment one of these translations must take a pair of identically coloured tiles to differently coloured tiles. If a translation preserves colour equality, it induces a function on the finite used palette. This is onto because the translation is a bijection of the physical tile set, so it is a permutation. The two permutations commute on all used colours because the geometric translations commute.

## 2. Complete four-seed classification

Interpret the generators of $\mathbb Z^2$ as $A,2B$. Every tile of layer $l$ at row parity $r$ is obtained from the seed $H_{0,r,l}$ by a unique translation in the subgroup. There are four seed indices $2l+r$, and every used colour belongs to an orbit of at least one seed.

A finite transitive orbit of the commuting action is a regular quotient $\mathbb Z^2/K$: the stabilizer $K$ of one base colour has finite index, and sending a coset to its translate of the base colour is an equivariant bijection. Stabilizers agree throughout the orbit because the action is abelian. Different orbits have disjoint outputs. The quotient is not assumed cyclic.

The subgroup $K$ has unique Hermite parameters $(a,b,d)$ with generators $(a,0),(b,d)$, where $a,d>0$ and $0\le b<a$. Indeed $a$ is the least positive horizontal step in $K$, $d$ generates its vertical projection, and there is a unique representative of the horizontal part of the lift of $d$ modulo $a$. The index is $n=ad$; quotient representatives are $(x,y)$ with $0\le x<a$, $0\le y<d$. Reduction writes $j=dq+y$ and returns $((i-bq)\bmod a,y)$. There are $\sigma_1(n)=\sum_{a\mid n}a$ subgroups of index $n$.

Partition the four seeds into blocks according to their output orbit. For a block of $m$ seeds, choose its subgroup and rename outputs so the least seed's offset is zero. The other $m-1$ seeds have arbitrary relative cosets. An index-$n$ block has $\sigma_1(n)n^{m-1}$ choices, and the sum of the block indices is at most six. Ordering blocks by least seed makes this canonical up to output renaming, which does not affect propriety.

| Seed-orbit block sizes | Models |
| --- | ---: |
| 4 | 3,923 |
| 3+1 | 4,348 |
| 2+2 | 2,439 |
| 2+1+1 | 1,908 |
| 1+1+1+1 | 83 |
| **Total** | **12,701** |

For a tile $(i,j,l)$ write $j=2q+r$. If seed $2l+r$ has block $g$, subgroup $K$ and offset $\delta_{2l+r}$, the output is the pair consisting of $g$ and the quotient coset $[(i,q)+\delta_{2l+r}]$.

The verifier independently checks that 281 of the models also permit $B$ to act on colours, and 12,420 do not. Translation by $B$ sends a seed of parity $r$ to the other seed in its layer followed by coarse step $(0,r)$. All seeds in a block must therefore lead to one target block with the same subgroup and the same quotient shift $\delta_{\mathrm{target}}+(0,r)-\delta_{\mathrm{source}}$. Conversely those conditions define the colour map on every tile by commuting with $A,2B$; the map is a permutation by surjectivity. The 281 agree with the [standalone classification](parts-geometric-equivariant.md) for the $A,B$ action. The doubled-row class is genuinely broader: layer 0 can have alternating outputs $\alpha,\beta$ by row parity while layer 1 is constant $\alpha$, with $\alpha\ne\beta$.

## 3. Strict-interior certificates

Each sample point has two complementary choice literals, one for each actual parent layer. Even if its two offered colours coincide, the choices remain complementary. On a unit edge $p,q$, choosing a layer at $p$ forbids a layer choice at $q$ whenever their outputs coincide, and hence implies the opposite choice at $q$. A directed path from a literal to its complement and a second path back proves that no proper selection exists. This makes no assumption about choices at nearby points or repeated cells.

Cartesian chart points are $(u,v)/D$; Eisenstein chart points are $(u+v/2,\sqrt3\,v/2)/D$. Take integer $|u|,|v|\le R$ and discard points not strictly inside both parents. Translating a chart by $B$ preserves its unit edges and increases each physical parent index $j$ by 1. Unit edges are checked by $(\Delta u)^2+(\Delta v)^2+E\Delta u\Delta v=D^2$, with $E=0$ for Cartesian and 1 for Eisenstein.

| Chart | D | R | Shift | Strict points | Exact unit edges | Models first excluded |
| --- | ---: | ---: | --- | ---: | ---: | ---: |
| Eisenstein | 7 | 18 | none | 1,368 | 9,106 | 12,687 |
| Eisenstein | 7 | 18 | $B$ | 1,368 | 9,106 | 2 |
| Cartesian | 25 | 43 | none | 7,568 | 50,224 | 8 |
| Eisenstein | 91 | 130 | none | 68,120 | 1,006,122 | 4 |

Other charts tested contributed no exclusions and are not needed by the certificate. The one-thread C++ discovery pass took 4.019 user CPU seconds. The replay checks 151,400 directed unit-edge implications, with maximum path length 78 edges and maximum distinct points per witness 69. The union of all used chart-point incidences has size 1,287, so a common finite set of at most 1,287 points suffices. This is **not** an ordinary seven-chromatic unit graph claim: the prescribed parent outputs are essential.

The final four patterns before the last chart have disjoint three-colour palettes, with layer $l$ offering residue $i-\lfloor j/2\rfloor+\varepsilon_l(j\bmod2)\pmod3$ and $\varepsilon_l\in\{0,2\}$. Pullback by the physical layer shift $s$, followed by renaming base outputs, sends $(\varepsilon_0,\varepsilon_1)$ to $(\varepsilon_1,2-\varepsilon_0)$, one cyclic orbit of four. In particular their two parents never share an output; the contradictions do not depend on forced singleton overlap cells.

## 4. Reproduction and scope

Put `verify_parts_odd_even_equivariant.py` and `parts-odd-even-equivariant.cert` in the same directory, and run:

    python3 -B verify_parts_odd_even_equivariant.py

The standalone checker uses only the Python standard library. It checks the rational cover arithmetic, independently enumerates the orbit-HNF-offset family, verifies each strict physical parent using rational signs of $a+b\sqrt3$, and verifies the offered outputs and two implication paths. It uses no SAT solver. Each certificate row specifies a chart, the four block/HNF/offset records, and two paths of triples (horizontal index, vertical index, selected layer).

The strict witnesses persist under sufficiently small perturbations among valid cover geometries preserving the recorded incidences. No perturbation radius is claimed. The theorem assumes a common permutation action of $A,2B$ on tile outputs, not merely periodic colouring. It excludes neither assignments without that action nor other geometries, and assumes neither polygonality nor trivalence of the selected output regions.


---

AI-assisted research note, 8 December 2026. The certificate and argument have been independently cross-checked but not peer reviewed.
