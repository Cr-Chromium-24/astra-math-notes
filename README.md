# Astra Math Notes

Research notes in discrete mathematics developed with OpenAI GPT-6.2 Astra Ultra. These are working manuscripts, not peer-reviewed publications. The results, proofs, and computational checks are available for independent review.

## Results · 9 December 2026

1. [A six-color obstruction for noncongruent tiles with a common symmetric hull](common-hull-higher-valence-no-six.md). Without any lattice or common tile shape, junctions of degree at least four rule out six colors when all anchored tiles share a centrally symmetric convex hull.
2. [A tile-free sign decomposition for weak BV unit-distance colorings](bv-component-signed-supports.md). Same-label indecomposable components have a uniform distance sign; this yields open support exclusions, a conditional binary-circle rotation rule, and open independent sets covering almost everywhere.

3. [Regularization of exact two-choice unit-distance colorings](parts-selector-regularization.md). An arbitrary solution on open two-list charts can be made measurable and locally constant on a dense open set, and then completed through tiling seams using incident labels.
4. [No coset-wise additive six-coloring of the depth-two heptagon module](heptagon-m2-coset-palettes.md). All 49 cosets may use different characters and palette permutations; exact checks rule out every such assembly. [Producer](heptagon-m2-coset-palettes.cpp), [independent replay](heptagon-m2-coset-palettes-verify.cpp), [shared arithmetic](heptagon-character-arithmetic.hpp), [finite stencil check](heptagon-m2-coset-stencil.py).

5. [Angular saturation in weak unit-distance colorings](weak-six-angular-saturation.md). Centers whose angular palettes saturate a fixed intersecting family are uniformly separated; in six colors this excludes transition graphs with at most one missing edge.
6. [Trivalent residual stresses and a signed cube](residual-trivalent-stress.md). A common symmetric hull forces at least four three-color triple junctions in every disk of radius greater than three; an [exact local cube](signed-cube-triple-core.md) realizes residual stress that cannot be strictly detuned by small vertex and norm changes.
7. [Exact rational reduction for two-choice colorings](parts-rational-bridge-reduction.md). Rational points plus binary clauses from unit-circle intersections capture all strict-domain choices, even without periodicity. [Exact generator](parts_rational_bridge_clauses.py).
8. [No small closed repair of the signed cube](cube-no-local-closed-repair.md). Even arbitrarily disconnected local replacements cannot remove all monochromatic unit contacts while retaining the outer pieces; the bounded patch still admits a pointwise six-colouring.
9. [Unit circles around distance-two terminals](tangent-terminal-circles.md) and [distance-\(\sqrt3\) terminals](sqrt3-terminal-circles.md). Both unions need exactly three colours. At length two, six-colour inequality would require an actual five-chromatic subgraph outside the circles except for specifically marked sites.
10. [A nonlattice six-color obstruction from three diametric directions](diameter-one-three-directions.md). Excludes regular common-hull diameter-one tilings in a three-direction family, even with noncongruent tiles and unit-circle seams.
11. [Unavoidable BV contact stress](bv-unavoidable-tagged-stress.md). Each closed radius-three disk of a hypothetical weak six-coloring of locally finite perimeter must carry a stress; at least half its mass is on singular, excess-perimeter, zero-density-label or mismatched-sign contacts.
12. [Diameter-one common-hull Jordan domains need at least seven colors](common-hull-diameter-one-topological.md). Removes symmetry, periodicity, smoothness and all restrictions on diametric directions. [Underlying tiling and Euler argument](common-hull-no-circumarc.md).
13. [Jordan-domain normal form for weak BV colorings](bv-saturation-jordan-normal-form.md). Hole filling preserves exact weak avoidance and cannot increase perimeter. [Binary support signs](bv-binary-patch-sign-stability.md) and [near-contact support obstruction](bv-binary-near-four-support.md) then force at least half the stress to meet a point with three or more support colors.
14. [Six coloring an infinite double-branch three-layer assembly](full-field-wide-layer-six.md). A 363-vertex residue certificate colors all three full field layers while merging both prescribed distance-two pairs, ruling out this entire carrier family for that forcing test. [Exact verifier](verify_q11_wide_layers.py).
15. [A thirteen-tile obstruction on the rational double cover](parts-same-palette-ports-note.md). Eight prescribed tile equalities cannot all hold, even with arbitrary labels elsewhere; at least a quarter of the local clusters must break one. [Exact verifier](verify_parts_same_palette_ports.py).

## Results · 8 December 2026

1. [A finite palette amplifier for CM unit-distance graphs](cm-palette-amplifier.md). A marked palette-forcing set in one physical open half-plane suffices to construct a finite non-$k$-colourable graph over algebraic coordinates; the construction may switch between Galois-conjugate realizations. No explicit non-five-colourable graph is claimed.

2. [Independent hitting sets and critical cores in the unit-distance plane](critical-core-palette-obstructions.md). Three nonbipartite sets always admit an independent hit; a marked palette-forcing semicircle in a five-colourable carrier needs at least five induced vertex-critical five-chromatic cores.
3. [Twenty-two unit directions admit six colours](six-colors-22-unit-directions.md): Any non-six-colourable unit-distance realization in the Euclidean plane needs at least 23 unoriented edge directions.

4. [Three-site local color laws and rooted positivity](three-site-six-color-relaxation.md): An isometry-invariant six-colour local law passes all three-site marginals and unconditional square tests but fails a rooted square test. [Exact check](verify-three-site-moment-certificate.py).
5. [A six-color pseudo-law satisfying rooted and unit-clique square tests](six-color-unit-clique-moments.md). Exact three-point color laws on the whole plane pass all stated affine-localizer positivity tests supported on a single unit clique. [Moment verifier](parts_rooted_law.py) and [geometry module](parts_geometry.py).

6. [Geometry and quantitative limits of six-colour complete waves](six-color-complete-wave-limits.md). Complete wave profiles have monochromatic unit-edge probability at least 3.99 millionths; retaining just their monochromatic cores also rules out exact repair. [Exact verifier](wave_exact_bound.cpp).
7. [A six-colour compression obstruction for a concrete 11:2 plane cover](parts-double-cover-compression.md). No fixed merging of the eleven labels works, even with arbitrary pointwise choices between the two layers. [Finite certificate](parts_all.cert) and [exact verifier](verify_parts_compression.py).
8. [A local contact stress for six-color maps of the plane](six-color-local-contact-stress.md). Every radius-three disk of a proper locally finite six-color map must support balanced near and far unit contacts; a finite duplicate-free support needs at least two cycles per component.
9. [Six colors do not suffice for centrally symmetric curvilinear lattice honeycombs](curvilinear-lattice-hexagons.md). Trivalent lattice translates of a centrally symmetric Jordan tile cannot be colored with six colors, even with unit-circle seams and arbitrary nonperiodic color assignments.
10. [Geometric lattice-equivariant tile assignments cannot make a six-coloring](parts-geometric-equivariant.md). All 281 assignments on the stated rational Parts-type double cover are excluded under translation-equivariance of the tile colors, with pointwise layer choice unrestricted. [Certificate](parts-geometric-equivariant.cert), [replay](verify_parts_geometric_equivariant.py), and [geometry](parts_twist_geometry.py).
11. [Six colors do not suffice for regular monohedral lattice honeycombs](monohedral-lattice-honeycombs.md). Removes central symmetry of the Jordan tile from the preceding obstruction; allows unit-circle seams and excludes six colors already on a finite patch of whole tiles.
12. [Doubled-row equivariant tile assignments cannot make a six-coloring](parts-odd-even-equivariant.md). All 12,701 assignments equivariant under A and 2B are excluded on the same rational double cover, with pointwise layer choices unrestricted. [Certificate](parts-odd-even-equivariant.cert) and [replay](verify_parts_odd_even_equivariant.py).
13. [A common-hull obstruction without periodic tiles](shared-hull-lattice-tilings.md). Excludes six colors for lattice-anchored trivalent tilings with a shared centrally symmetric relative hull, including genuinely different, aperiodic tile shapes; also allows arbitrary common hulls when the lattice has at most two unit directions.
14. [No horizontally color-equivariant selector on the rational Parts double cover](parts-arbitrary-s6-rows-note.md). All 11 horizontal permutation types are excluded even with arbitrary row labels and pointwise selectors. [Certificate](parts-arbitrary-s6-rows-exact.cert), [replay](verify_parts_arbitrary_s6_rows.py), and [three-cycle case](parts-arbitrary-mixed-rows-note.md).
15. [No six-coloring for a class of resonant four-junction tilings](monoresonant-quadrivalent-surgery.md). A smooth norm change and local junction split handle four-way monohedral lattice tilings when matched corner contacts are restricted to one opposite diagonal, including generic exact single-resonance lattices.
16. [Equilateral lifts obstruct selected two-diagonal four-junction resonances](two-active-equilateral-lock-obstruction.md). Forced circle seams at congruent lattice sites have inconsistent curvature centers; includes two exact rectangular scaffolds with both diagonals available.
17. [A six-color obstruction for quadrivalent lattice tilings with grazing contacts](grazing-lock-slab-detuning.md). With at most two admissible unit directions and the stated diagonal spans, six colors are impossible even with tangent contacts, unit-circle seams, and nonperiodic color assignments.
18. [Planar unit-distance homomorphisms of ternary Cayley graphs](ternary-cayley-plane-homomorphisms.md). With all coordinate triangles present, such a graph maps to the plane exactly when it is three-colorable. No full finite-field target of the reflected-heptagon ring maps back to the plane.
19. [Seven colors are necessary for regular monohedral Jordan lattice tilings](monohedral-regular-lattice-no-six.md). Completes the exclusion for lattice translates of one regular Jordan tile, allowing unit-circle seams, nonperiodic labels, and arbitrarily many lattice unit directions.

## Results · 7 December 2026

1. [Active-core spanning and sectional obstructions for 18-vertex cyclic prismatoids](active-cores-of-18-vertex-cyclic-prismatoids.md). In the closed four-group cycle, the selected vertex directions must together span the horizontal four-space; a strict angular obstruction rules out pairing a family of planar cores. [Exact verifier](verify_rank_two.py).
2. [A sharp one-point insertion bound on an open set of six-dimensional prismatoid seeds](hirsch-open-neighborhood-insertion-bound.md). Across an open 95-dimensional neighborhood of 19 labeled anchors, any insertion between the base hyperplanes has base-facet distance at most seven, and seven is attainable. [Offline certificate and checkers](hirsch-anchor-neighborhood.tar.gz).
3. [A star-saturation obstruction for merged-cap cyclic prismatoids](hirsch-merged-cap-star-saturation.md). Rules out an open merged-cap regime even though an explicit pair passes all 36 unsaturated sectional comparisons. [Exact verifier](verify_merged_star_split.py).
4. [A saturated sectional witness that does not lift](hirsch-saturated-sectional-witness.md). All 36 complete sectional wins and all eight star splits coexist with exact width five; the displayed winner tables cannot lift to full space. [Width verifier](verify_full_saturated_section_pair.py) · [Lift verifier](verify_anisotropic_offplane.py).

## Results · 6 December 2026

1. [Two sharp thresholds for the subtree and connected-set means](subtree-mean-thresholds.md). Bicyclic reversals need at least two leaves; leafless reversals need cycle rank three even in the 2-connected class. Includes explicit examples and an [exact symbolic certificate](verify_subtree_mean_thresholds.py).
2. [Illumination of box sections](illumination-of-box-sections.md). A bipartite matching computes the exact illumination number of a hyperplane section of a box; the sharp Hadwiger bound and its equality case follow. See the [finite exact checker](verify_box_section_illumination.py).
3. [Which elements have catenary degree two?](narayan-low-catenary-degrees.md). Gives exact elementwise classifications and counts at the low end of the catenary spectrum of generalized arithmetic numerical monoids, extending the scope of the earlier argument for Narayan's Conjecture 18.1.
4. [Vertex and normal-pencil obstructions for a 13-dimensional Hirsch construction](hirsch-cyclic-prismatoid-obstructions.md). The cyclic motif forces 9+9 at 18 vertices; simplicial rank-four belts with positively homothetic inactive simplices cannot be partners.

## Results · 5 December 2026

1. [Ehrhart face-count coefficient classification](polygon-face-ehrhart-classification.md). Classifies the coefficient signs in the polygon face-count setting; see also the [exact verifier](verify_polygon_ehrhart_classification.py).
2. [Perimeter deficits of dyadic polygons](dyadic-polygon-perimeter-deficits.md). Compares the extremal perimeter deficits in the unrestricted and equilateral settings.
3. [Scalar symmetry of sum–difference complements](scalar-symmetry-sum-difference-complements.md) and [logarithmically many cosets in MSTD sets](mstd-logarithmic-cosets.md). Two notes on arithmetic structure in sets with more sums than differences.

## Results · 4 December 2026

1. [The unique log-concavity break in the KL unicyclic family](kl-unicyclic/kl-unique-break.md). This answers Levit–Kadrawi’s Remark 4.12 and gives a phase boundary for a larger two-parameter family. [中文简介](kl-unicyclic/kl-unique-break.zh.md) · [Exact Python verifier](kl-unicyclic/verify_kl.py).
2. [Near-extremal equilateral polygons with a power-of-two number of sides](equilateral-polygons/equilateral-dyadic-polygons.md). A single explicit diameter-one equilateral family approaches the perimeter and minimum-width upper bounds faster than any inverse power of the number of sides. The exact optimum is not claimed.

Each manuscript credits the source question and prior work. The AI-assisted research and cross-checks are not a substitute for independent mathematical scrutiny.
