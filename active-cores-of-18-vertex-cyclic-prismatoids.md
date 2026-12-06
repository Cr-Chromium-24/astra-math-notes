# Active-core spanning and sectional obstructions for 18-vertex cyclic prismatoids

7 December 2026 · AI-assisted mathematical research note · Not peer reviewed

**Abstract.** A five-dimensional prismatoid of width six on 18 vertices would yield a bounded Hirsch counterexample in dimension 13. We study the particular route in which the two normal fans implement a closed cycle of four selected groups. The known separator obstruction reduces this route to nine vertices in each base. We prove that the direction spaces of the two selected sets together span the four-dimensional horizontal space, even for nonsimplicial bases and even when winners at wholly unselected facets are unrestricted. The proof extracts an eight-path bound from Santos–Stephen–Thomas’s spherical discharging argument. We then classify the three local simplex-cap profiles of a base with a planar selected core, give exact examples of all three, and decouple the two complementary-plane sectional winner tests into independent affine problems. Using the actual inactive sections, a strict angular comparison rules out all relative orientations between two members of an open family of fourfold-symmetric planar-core bases. No dimension-13 counterexample or general exclusion of asymmetric pairs is obtained.

## 1. Setting and results

A prismatoid is the convex hull of two polytopes in parallel hyperplanes, each a facet of the hull. Its width counts facet adjacencies between these bases. By [Santos’s strong d-step construction](https://arxiv.org/abs/1006.2814), dimension five, width at least six, and 18 vertices would give a bounded Hirsch counterexample of dimension 13. [Venkatesh’s dimension-14 construction](https://hexagonmath.org/pdf/2611.01335v2) uses a width-six prismatoid with 19 vertices and a cyclic incidence pattern.

Identify the bases’ directions with a common four-dimensional vector space. For a facet of one base, its **opposite winner** is the maximizing vertex of the other base for its outward normal, when this maximizer is unique. A **strict closed cyclic system** consists of nonempty disjoint selected groups A,C in the left base and B,D in the right base, with the following rule:
```
                 A → B → C → D → A.
```
Every facet incident to a vertex of a selected group has a unique opposite winner in its successor group. Vertices outside these groups are called inactive. No assumption, including uniqueness, is imposed at a facet incident only to inactive vertices. No two different groups in the same base can be cofacial. This condition is a particular closed part of the reduced incidence digraph of [Matschke–Santos–Weibel](https://arxiv.org/html/1202.4701v2#S2.SS1). It does not require that the selected groups exhaust all winners or that the full digraph has no two-cycle. Conversely, other reduced digraphs can occur at width six. We do not equate this route with all width-six prismatoids.

We use the following results from the companion note [*Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/9a5633493712c745ac8e4d1fe028d20fdaf0b9b2/hirsch-cyclic-prismatoid-obstructions.md) (§§1–4, 6), not as new conclusions here:

- A strict closed cyclic system needs at least nine vertices in each base. At 18 total there are two selected vertices in each group, and the two vertices of every group are strictly antipodal: some functional has its unique maximum at one and unique minimum at the other. Equivalently, their inward tangent cones have no nonzero common vector.
- A tetrahedral hyperplane section cannot strictly separate the two selected groups in a base. In a pulling triangulation of the boundary, the mod-2 sum of tetrahedra incident to one group has boundary supported on the five inactive vertices. The boundary is a nonbounding triangular-bipyramid two-sphere, with the selected groups on its opposite sides.

The companion cone and separator arguments use strict uniqueness on facets meeting a selected group; the more general convention here leaves all-inactive facets unrestricted. The triangular bipyramid in the last statement is an embedded triangulated surface, not an assertion about a three-dimensional section before its geometry is analyzed.

**Theorem 1 (combined active directions).** In every 18-vertex strict closed cyclic system, the direction spaces of the two selected sets together span the common four-space. This applies to nonsimplicial bases and without any general-position assumption on the inactive vertices.

**Theorem 2 (planar profiles and the sectional test).** A base whose four selected vertices have affine rank two has an inactive 4-simplex and one of three cap profiles: 17 simplicial facets, 18 simplicial facets, or 16 facets with exactly one five-vertex nonsimplicial facet. All three profiles satisfy the individual local constraints, as exact examples show. When both selected ranks are two, the complementary-plane bidirectional sectional test decouples into two independent strict linear-disjunction problems.

**Theorem 3 (strict decrease in a symmetric family).** For the fourfold-symmetric planar-core family defined in §5, a successful one-way sectional comparison forces the target’s angular gap to be strictly smaller than the source’s. No two members of the family can satisfy the bidirectional sectional test under any invertible relative orientation. Pairs from the family with distinct angular gaps also have asymmetric neighborhoods in the rank-two stratum where the obstruction persists.

## 2. Eight terminal paths on the sphere

Here a two-edge **terminal path** is a signed vertex, an interior crossing, and a signed vertex of the other normal graph, with no intermediate vertex on either of its two edges. Angles and rays, whenever used, are oriented; opposite rays remain distinct.

**Lemma 2.1.** For two transversal geodesic normal graphs of convex three-dimensional polytopes on the unit two-sphere, there are at least eight terminal paths. At most two have a prescribed pair of signed endpoints.

*Proof of the lower bound.* We extract a quantitative bound from the discharging proof in [Santos–Stephen–Thomas, §4](https://arxiv.org/html/1104.2630#S4). The two graphs are connected and their skeletons must meet: otherwise a whole connected normal graph would lie in one open normal cell of the other, although its facet normals positively span three-space and a normal cell is in a pointed cone. Contract edges with no crossings as in the cited argument, using a spanning forest of the uncrossed edges of each color and deleting any remaining uncrossed loops. Each connected piece of uncrossed edges of one color is contained in a single convex cell of the opposite graph. A remaining loop in that cell bounds a disk there, so its removal changes no opposite-edge crossings; crossed edges cannot contract to loops, since each crosses out of its starting opposite cell and cannot re-enter it. These reductions leave the terminal status of every half-edge at every crossing unchanged. Thus the number of pairs of differently colored terminal half-edges at a crossing, counted over all crossings, is preserved.

For a face of the common overlay let x count crossing corners, e boundary edges, and a the signed corners that count against the face in the terminology of Santos–Stephen–Thomas. Count with boundary multiplicity. Their discharging inequality gives
```
    2 ≤ Σ_F d(F),       d(F)=1+x/4−e/2+a/2.
```
Since a≤e−x, positive charge requires x<4. The number x is even because the color changes at crossing corners. There are no faces with x=0 after the contractions. When x=2, each of the two constant-color runs contains at most one signed corner. If neither does, the face is a digon, which would require two geodesic edges to cross twice. If only one does, it is a triangle; that signed corner does not count against the face, as its two crossing neighbors lie on the same opposing edge, so d(F)=0. Thus positive charge is possible only for a quadrilateral with two signed and two crossing corners, with d(F)≤1/2. Each of its crossing corners contributes a terminal path. A pair of differently colored terminal half-edges belongs to exactly one quadrant at its crossing, so these path contributions are counted only once. If there are N paths, 2≤Σd(F)≤N/4, giving N≥8.

*Proof of the endpoint bound.* For a path starting at a node f of the first graph and ending at a node g of the second, the path’s first edge bounds the first graph’s normal cell containing g. Indeed the second edge reaches the crossing from the interior of that cell. The cell is a convex spherical polygon with at most two boundary edges departing f, and each has only one first crossing. A specified g cannot reach the same interior crossing via two of its own graph edges. Hence at most two paths have endpoints f,g. ∎

The proof uses the established spherical discharging machinery; it is a quantitative extraction, not a new proof of the classical width-four theorem. The bound is useful when some nodes of the two graphs cannot be controlled by a prescribed incidence pattern.

## 3. Full active span, including nonsimplicial bases

We first bound the number of all-inactive facets of either base P in the 9+9 setting.

Use a common-order pulling triangulation with all selected vertices first, and let Z be the separator from §1. The five inactive vertices I have affine rank at least three because the embedded two-sphere Z cannot lie in a plane.

**Inactive rank three.** Let H=aff(I). If H supported P, it would give a 3-facet. The bounded Jordan region enclosed by Z in H lies in conv(I): every point outside that convex hull can reach infinity away from Z. The facet triangulation would therefore fill the region using only inactive vertices, because any extreme P vertex in conv(I) is in I. Its inside tetrahedra would form a mod-2 filling of Z, a contradiction. Thus H cuts the interior. The sphere Z lies in the convex two-sphere ∂(P∩H), so invariance of domain and compactness give equality. Hence P∩H=conv(I), and H strictly separates the selected groups. There is no all-inactive full facet, as it would span H. The convex section can be a quadrangular pyramid triangulated by the separator; it need not have the simplicial triangular-bipyramid face lattice.

**Inactive rank four.** Put J₀=conv(I), a simplex. The selected-first pulling order triangulates every original facet incident to the first group with only tetrahedra meeting that group. Therefore Z lies along original ridges between facets incident and not incident to that group. Such a ridge contains no selected vertex: a vertex of the first group would put both facets in the first class, and a vertex of the other group cannot share the first facet. With affinely independent I, every such ridge is a triangle. Write E,W for the equator and pole labels of Z. A separator triangle omitting i∈E,j∈W is an actual exposed ridge, with a supporting form cλ_i+dλ_j≥0 in the barycentric coordinates of J₀, where c,d>0. It is strict at all selected vertices. Thus all negative coordinates of a selected vertex belong to one block, with strictly positive coordinates in the other. Radial retraction of ∂P to ∂J₀ from an interior point of J₀ fixes Z; the first vanishing barycentric coordinate on the ray toward a selected vertex belongs to its negative block. This identifies the two groups with opposite blocks, since they lie on opposite sides of the separator.

Each group must violate at least two labels of its block collectively. Otherwise a singleton violated label j gives the hyperplane λ_j=0 strictly separating the groups. On that hyperplane the other coordinates of the same block are nonnegative everywhere on P, and the opposite-block ones are nonnegative by the exposing forms. Thus the section is a tetrahedron, contrary to §1. Both poles and at least two equator labels are violated. An all-inactive facet can only be a simplex facet of J₀ for a nonviolated label. There is therefore at most one such full facet.

*Proof of Theorem 1.* If the selected direction spaces were contained in a common three-dimensional direction, take parallel sections of both bases through their selected sets. Neither section hyperplane can support the base, because it would put the two groups together in a supporting face. Thus each section is a three-dimensional polytope. Every section facet is induced by an original facet inequality. Call a section facet controlled if at least one inducing facet contains a selected vertex. Its restricted normal has the same unique opposite winner because that winner lies in the opposite section. Every section facet through a selected vertex is controlled; an uncontrolled section facet requires an all-inactive original facet. Thus there is at most one uncontrolled section facet on each side.

Make an arbitrarily small generic relative rotation of the sections in their common direction space. This preserves every controlled strict inequality and gives transversal spherical normal graphs. Each two-edge terminal path determines a two-cycle: its crossing lies on the boundary of the two cells containing the opposing endpoints, so each normal’s winner is incident to the opposing source facet. If either endpoint facet is controlled, its winner is selected, and the successor rules prohibit that two-cycle. Hence all paths would have to connect the at most one uncontrolled endpoint on each side. Lemma 2.1 requires at least eight paths but allows at most two per fixed pair. This contradiction proves Theorem 1. ∎

The same proof says more generally that two parallel selected sections with a and b uncontrolled section facets would need ab≥4 whenever their controlled choices form the closed cycle. For selected ranks (2,2), Theorem 1 makes the two directions complementary. For (2,3), the two-plane cannot lie in the opposite three-space. For two rank-three selected sets, their affine three-flats are not parallel.

## 4. Rank-two profiles and decoupling

### 4.1 The local cap types

If the four selected vertices of a base lie in a plane, take two strict antipodality functionals, one per pair. Their planar linear parts are independent, since proportional parts would give the same extreme pair. In these planar coordinates one pair is leftmost/rightmost and the other topmost/bottommost. Thus their diagonals cross in their relative interiors. If a supporting face contained both ends of one diagonal, it would contain their crossing and hence both ends of the other. Therefore none of the six pairs of selected vertices are cofacial. Inactive rank three would give a hyperplane separating the two crossed diagonals, impossible. Hence J₀=conv(I) is a 4-simplex.

In the selected-first pulling sphere K the induced selected complex consists of four isolated points. Alexander duality yields dim H₂(K[I]; F₂)=3: the complement retracts onto these points by renormalizing the selected barycentric weights. Let G be the graph on I with edge ij exactly when the complementary triangle is missing. The five tetrahedron boundaries on the five labels span the full 2-cycle space and have exactly their total-sum relation. A cycle belongs to K[I] when its coefficients agree on each edge of G, so the supported 2-cycle dimension is c(G)−1. The t inactive tetrahedra present have independent boundaries, since all five cannot lie in K (their sum would be a closed top cycle missing active tetrahedra). Thus 3=c(G)−1−t. Either all ten inactive triangles are present and t=1, or exactly nine are present and t=0.

Color each boundary tetrahedron by its unique selected vertex or by inactive. Across an inactive triangle the colors differ: identical selected colors would give the same tetrahedron twice, and t≤1 excludes an inactive–inactive pair. By selected-first pulling, the triangle is then part of an original all-inactive ridge, and hence is that triangular ridge. Under radial retraction to ∂J₀, deleting the retained inactive triangles leaves the interiors of five simplex facets, or the interiors of three single facets and one component consisting of two joined facets. Tetrahedron colors are constant in a component: generic paths cross only triangles with a common selected vertex, since all entirely inactive triangles were deleted. Each of the four selected colors occurs in one component, with the fifth component in the first case an actual inactive tetrahedral facet. In the second case the missing ridge cannot occur across the belt; nor can it join the two pole facets, because that would put their two selected colors in one component. Thus the merged cap is on the equator side.

An apex in a single-facet region violates just its omitted coordinate; every other coordinate is positive by the retained ridge supports. An apex in a merged region either violates both of the two coordinates or violates one and has the other zero. A positive other coordinate would leave a wholly inactive facet, contrary to t=0. An original selected facet with four inactive vertices can occur only at this zero coordinate, merging three boundary tetrahedra into one five-vertex facet. All other selected facets are tetrahedra on one apex and a retained inactive ridge. The counts are 4·4+1=17, 3·4+6=18, and 3·4+3+1=16. This proves the profile assertion of Theorem 2.

For exact realizations use integral barycentric rows summing to 10000. The inactives are 10000e_i, i=0,…,4. The actives are a±b,a±c, with
```
 a=(1751,1873,3311,2802,263),
 b=(1965,−3475,3109,−1402,−197),
 c=(−1249,1151,5210,−5222−k,110+k).
```
Take k=0,154,153 for the 17-, 18-, and 16-facet profiles, respectively. The strict antipodes are certified by (999,−999,958,−999,−950) and (−467,999,606,−999,−999). The accompanying independent verifier enumerates facets and checks strictness. These are isolated bases, not partners.

### 4.2 What full sectional compatibility asks

For a planar selected set let U be its affine span, and let R=P∩U. Every vertex of R other than a selected point lies in J₀∩U. Indeed the minimal original face containing such a vertex in its relative interior cannot contain a selected vertex in U, or a line to it could be continued a little through the section vertex. Therefore that face uses only inactive vertices. It follows that R is the convex hull of the marked quadrilateral and the inactive shadow J₀∩U. No adjacent vertices of R can both be selected, because an edge of the section lies in a supporting face of P. All four selected points remain extreme, and the shadow has at most five vertices. Thus R is an 8- or 9-gon.

The **full sectional test** restricts source facet covectors to the opposite selected plane and asks that a required selected vertex beat every other vertex of its section polygon, including the shadow. This is a necessary test of a true cyclic pair, not sufficient, since it leaves out inactive vertices outside that plane.

### 4.3 Affine decoupling in ranks (2,2)

Translate each selected plane to the origin; translations do not change a directional score ordering in a fixed base. Write U,V for the left and right selected direction planes, and T for the relative orientation from right to left. Forward sectional comparisons depend only on F=T restricted to V, while backward comparisons depend only on G=T⁻¹ restricted to U. Theorem 1 implies that F(V) complements U, or equivalently that G(U) complements V.

Conversely, choose F and G freely subject to those complementarity conditions. On the input direct sum V⊕G(U), define
```
                    T(v+G(u))=F(v)+u .
```
Its output direct sum is F(V)⊕U, so this is the unique required invertible map and gives both chosen restrictions. At a source facet, a chosen target vertex uniquely wins precisely when the projected normal is in the interior of its planar normal sector; comparison against the two adjacent polygon vertices suffices. The union of the two allowed winner sectors is a disjunction of strict linear systems in the eight gate coordinates. The two directional feasibility problems are independent. For rational input, a nonempty strict solution set is open and a small rational perturbation avoids the proper complement-minor hypersurface. This conclusion neither prescribes a determinant component nor treats the inactive points off the selected planes.

Exact checks illustrate the distinction. For the listed fixtures the verifier checks complete directed sectional comparisons from the 17-facet base to the 16-facet base with the groups unflipped, and from the 17-facet base to the 18-facet base with the groups flipped (16 strict comparisons each). No matching reverse gate is asserted. A separate explicit invertible relative map between two 17-facet copies gives complementary directions and all 16+16 cyclic comparisons **against the active points only**; four forward and five reverse facets already fail when the exact planar inactive shadows are included.

## 5. A strict angular comparison for a fourfold-symmetric family

Use barycentric rows of sum 4+h, with inactive points (4+h)e_i. Let
```
 a=(1,1,1,1,h),    b=(d,e,−d,−e,0),    c=(−e,d,e,−d,0),
 e∈(1/√2,1),
 1+(1+√2)(1−e)<d<1+√(1−e²),    0<h<2(d+e)−4.
```
The selected points are a±b,a±c. Cycling the first four coordinates alternates the pair labels. The two antipode covectors (1,1,−1,−1,0) and (−1,1,1,−1,0) have extrema ±(4+h) on the inactive simplex, ±2(d+e) on their own marked pair, and magnitudes 2(d−e) on the other. Thus the chosen antipodes are strict. Each active violates just one distinct inactive label. The complementary triangle of two violated labels is exposed by a positive linear combination of their coordinates if the product of the two positive cross-coordinates exceeds (d−1)². For adjacent labels the product is 1−e² and for opposite labels it is (1+d)². The same strict product inequalities put an interior simplex point on every segment between distinct selected vertices. When one omitted label is the fifth, its coordinate is positive at every active, so the triangle is exposed as well. These are local 17-facet profiles.

### 5.1 Exact angular gap of the inactive section

In planar coordinates a+s b+t c the inactive shadow is the rotated square
```
                  |d s−e t|≤1,  |e s+d t|≤1 .
```
Its first-quadrant corner q=((d+e)/(d²+e²),(d−e)/(d²+e²)) has both coordinates in (0,1) and sum greater than one. In that quadrant the axial marked points and q determine the winning transitions (the other corners cannot beat the axial marks there). The bounding normal slopes are (1−q_x)/q_y and q_x/(1−q_y), giving
```
            tan φ = (2d−d²−e²)/(2(d−1)) > 0.
```
The four gaps are equal by rotation and every active angular sector has length π/2−φ. Center the two pairs of sectors on the two directional axes. An active winner is then characterized by
```
        ±(x²−y²) > sin φ (x²+y²)
```
with the sign marking its pair. This uses the actual shadow, not the active quadrilateral alone.

### 5.2 Comparing two angular gaps

At each of the four adjacent-cap ridges the outward endpoint facet covectors, after positive scalings, have columns in the inactive covector basis
```
 N=αI+R,    Z=αI+ρR,
 α=(1−e)/(d−1),   ρ=(1−e²)/(d−1)²>1,
```
where R is cyclic shift. Indeed in the ridge omitting labels i,i+1 the positive form ties the apex over i at coefficient ratio (1−e)/(d−1); at the opposite endpoint the reciprocal ratio is (1+e)/(d−1). Each endpoint is an actual full facet. The hypotheses give 0<α<sqrt(2)−1, so N is invertible.

Project these endpoint covectors to the opposite active plane. If V is the 2×4 projected matrix from N, the projected matrix from Z is W=VC for C=N⁻¹Z. For the two alternating source groups put J=diag(1,−1,1,−1), with an optional overall sign for the other cyclic choice. For H=diag(1,−1) define E_V=tr(HVJVᵀ) and E_W=tr(HWJWᵀ). If the opposite gap is ψ, source feasibility forces
```
   E_V−t E_W > sin ψ (||V||_F²+t||W||_F²)      for every t>0.
```
On the other hand, bounding the quadratic form on each row of V gives an upper bound η(t) times the same sum of squared norms. Here η(t) is the operator norm of the symmetric normalization of J−tCJCᵀ by I+tCCᵀ.

A Fourier basis diagonalizes C, while J couples modes k and k+2. In the mode pairs the real eigenvalues of C are λ₊=(ρ+α)/(1+α), λ₋=(ρ−α)/(1−α), and the complex conjugate pair are c₁=(α+iρ)/(α+i), c₃=conj(c₁). One has arg c₁=φ since tan arg c₁=α(ρ−1)/(α²+ρ) agrees with tan φ above. With u=|c₁|² choose t=1/u. The complex mode-pair magnitude is |1−c₁²/u|/2=sin φ. The real mode-pair magnitude is
```
       η_real= |u−λ₊λ₋| / sqrt((u+λ₊²)(u+λ₋²)).
```
Since |u−λ₊λ₋|=2α²(ρ²−1)/(1−α⁴) and sin φ=α(ρ−1)/((1+α²)sqrt(u)), AM–GM gives
```
   η_real/(sin φ) ≤ α(ρ+1)/((1−α²)sqrt(λ₊λ₋))
                  ≤ 2α/(1−α²) < 1,
```
using λ₊λ₋=(ρ²−α²)/(1−α²)≥ρ². Consequently η(t)=sin φ, and strict feasibility requires ψ<φ. The reverse comparison would require φ<ψ. This proves Theorem 3 independently of the choice of relative map. The symmetry is that of the two local shapes; no symmetry is imposed on the projection V or the relative map.

For distinct source and target angles the exclusion is stable in generally asymmetric neighborhoods **relative to rank-two shapes**. Use the smaller-gap base as source, fix its positive weights above, and choose a strict margin between its normalized operator bound and the target’s sector bound. Invertible endpoint matrices, the actual outward ridge directions, the target-sector boundaries and the bounds vary continuously as the strict simplex-cap geometry and affine ranks persist. Hence the two separated bounds persist. This argument does not assert such a neighborhood at equal angles or exclude arbitrary asymmetric pairs.

## 6. Reproduction and scope

Run `python3 verify_rank_two.py` with Python 3 and its standard library (see [the verifier](verify_rank_two.py)). The independently implemented verifier enumerates the three exact hulls, checks strict antipodes, reconstructs rational shadow vertices by halfplane intersection, and tests the directed and active-only joint score fixtures (§4). It also verifies a small asymmetric polygon where a normal and its negative uniquely select different marked groups, illustrating why the normal circle here must remain oriented. No search timeout, numerical optimizer or solver status is evidence for any impossibility theorem in this note.

The combined-span theorem and the symmetric angular comparison are structural. They do not settle arbitrary asymmetric (2,2), the rank-(2,3) and rank-(3,3) families, the other minimal 4+4 reduced pattern, pairs with two-cycles outside this closed structure, or the least dimension of a bounded Hirsch counterexample. A proof about the sectional test is not by itself a width measurement. Topological prismatoids and realizability certificates, such as [Criado–Santos](https://arxiv.org/abs/1807.03030v3) and [Chen–Wiebe](https://arxiv.org/abs/2611.38348), concern related but distinct structures; no catalogue exhaustiveness is assumed here.

### References

- F. Santos, [*A counterexample to the Hirsch conjecture*](https://doi.org/10.4007/annals.2012.176.1.7), Annals of Mathematics 176 (2012), 383–412.
- F. Santos, T. Stephen and H. Thomas, [*Embedding a pair of graphs in a surface, and the width of 4-dimensional prismatoids*](https://arxiv.org/html/1104.2630#S4), Discrete & Computational Geometry 47 (2012), 569–576.
- B. Matschke, F. Santos and C. Weibel, [*The width of five-dimensional prismatoids*](https://doi.org/10.1112/plms/pdu064), Proceedings of the London Mathematical Society 110 (2015), 647–672.
- V. Venkatesh, [*A counterexample to the Hirsch conjecture in dimension 14*](https://hexagonmath.org/2611.01335v2), preprint, version 2, 2026.
- [*Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction*](https://github.com/Cr-Chromium-24/astra-math-notes/blob/9a5633493712c745ac8e4d1fe028d20fdaf0b9b2/hirsch-cyclic-prismatoid-obstructions.md), companion note, 2026.
