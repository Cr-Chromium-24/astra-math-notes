# Closed-support continua in a hypothetical six-coloring: zero-dimensional high junctions and triple separation

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

No assertion of a solution of Hadwiger–Nelson. The main input is the previously independently audited dense-open / closure-respecting reduction. Actual assumptions are stated explicitly below, and most statements use only an open dense partial coloring, not measurable color indicators.

## 1. Setup, pointwise exclusion and scope

Let (V_1,\ldots,V_6\subset\mathbb R^2) be pairwise disjoint open unit-distance independent sets whose union is dense. Put (H_i=\overline{V_i}), a closed set; (\bigcup_iH_i=\mathbb R^2). If desired, each (V_i) may be replaced by (\operatorname{int}H_i), which is still independent and disjoint from the other regular open sets, with the same closure. Indeed two open dense subsets of a common open patch intersect; likewise an exact same-hue unit pair in the regular open interiors could be translated by a common sufficiently small vector into (V_i).

A hypothetical arbitrary proper six-coloring admits this setup by the preceding dense-open reduction (circle richness and Baire selection, with OpenAI's ordinary-to-weak measurable transfer as an input). The preceding closure-respecting transfer also realizes these (H_i) as the exact essential supports of a weak measurable extension. Neither input is being reproved here. The geometry below holds for any dense-open proper partial six-coloring as above.

**Open-to-closure exclusion.** There are no (x\in V_i,y\in H_i) with (|x-y|=1). Otherwise take (y_n\in V_i\to y); for large (n), (x_n=x+(y_n-y)\in V_i) by openness and (|x_n-y_n|=1).

For any nonempty connected subset (C\subset H_i), its diameter is at most one: if (a,b\in C) had (|a-b|>1), choose (a_n\in V_i\to a). Distances from (a_n) to (a,b) strictly straddle one for large (n). The continuous distance function on the connected set (C) has connected image, so has value one somewhere, contradicting open-to-closure exclusion. No compactness, positive area, or path-connectedness of (C) is needed here. In particular every connected component of (H_i), and of any nonempty intersection of such sets, is closed and bounded hence compact.

For a nonempty connected (C\subset\mathbb R^2), define the open straddling set
$$
W(C)=\{x:\exists a,b\in C, |x-a|<1<|x-b|\}.
$$
Openness follows from the two strict inequalities at fixed witnesses. By connectedness each point of (W(C)) is unit distance from some point of (C). If (C\subset H_A:=\bigcap_{i\in A}H_i), then (W(C)\cap V_i=\varnothing) for every (i\in A), by open-to-closure exclusion. Since (W(C)) is open, in fact (W(C)\cap H_i=\varnothing). Thus (W(C)) has a dense-open proper partial coloring with only the other (6-|A|) hues. It also has an ordinary such coloring: for any finite unit-distance graph whose points lie in (W(C)), a sufficiently small common translation puts all vertices in the dense-open union of the (V_i) while remaining in (W(C)). The allowable translations for each vertex are dense open inside a common sufficiently small ball; their finite intersection is nonempty. This gives a proper coloring of every finite subgraph, and graph compactness yields an ordinary coloring of (W(C)). This use of density never requires a fixed curve to intersect the open color classes.

## 2. An open long unit-circle arc is not bipartite

Let (U\subset\mathbb R^2) be open and admit an ordinary proper two-coloring (c). Define the visible set (E(U)=\{x\in U:\exists y\in U, |x-y|=1\}). The color is locally constant at every point of (E(U)), in the full ambient neighborhood in (U).

For (x\in E(U)), openness gives two distinct nonparallel unit vectors (u_1,u_2) with (x+u_j\in U) (choose both near one visible neighbor). For small real (s,t), the four successive unit steps
$$
u_1,quad -R_su_1,quad u_2,quad -R_tu_2
$$
stay in (U), where (R_s) is rotation by angle (s). At (s=t=0) the visited points alternate (x,x+u_1,x,x+u_2,x); openness and continuity ensure the assertion for all small (s,t). The endpoint map
$$
F(s,t)=x+u_1-R_su_1+u_2-R_tu_2
$$
has invertible differential at ((0,0)), columns (-Ju_1,-Ju_2) for the quarter-turn (J). The inverse-function theorem gives a neighborhood of (x) of such endpoints. Along a four-edge walk of a proper two-coloring the endpoint hue equals the starting hue, even if some vertices of the walk repeat. This proves local constancy.

Consequently an open domain containing an open unit-circle arc of angular length strictly greater than (2\pi/3) cannot admit a proper two-coloring. It suffices to use a connected subarc parameterized by (|t|<\alpha), with (\pi/3<\alpha<\pi). Each point of that arc has a unit partner on the same arc: for (t\ge0) take (t-\pi/3), and for (t<0) take (t+\pi/3). Both remain in the arc since (\alpha>\pi/3). The color would be locally constant along the connected arc and hence constant, contradicting a unit edge. This proves the strict arc threshold for open neighborhoods without assumptions of connectedness of the entire domain, measurability, or a positive minimum strip width.

## 3. Main theorem: the closed locus of four or more supports is zero-dimensional

For each (A\subset[6]) with (|A|\ge4), the intersection (H_A) is totally disconnected. Suppose a connected subset (C\subset H_A) contained distinct (a,b). The diameter bound gives (0<d=|a-b|\le1). Let (m=(a+b)/2), and take the unit-circle point (z=m+u), measuring the angle (t) of (u) from the vector (b-a). Its squared distances from (a,b) are
$$
1+d^2/4+d\cos t,qquad 1+d^2/4-d\cos t.
$$
They strictly straddle one whenever (\cos t>d/4). Hence (W(C)) contains the open arc (|t|<\arccos(d/4)). Since (d\le1), its half-width is at least (\arccos(1/4)>\pi/3). The previous lemma rules out a proper two-coloring of (W(C)), whereas the four-hue exclusion in Section 1 supplies one. Contradiction.

Furthermore the *whole* high-multiplicity set
$$
L_4=\bigcup_{|A|=4}H_A
=\{p:|\{i:p\in H_i\}|\ge4\}
$$
is closed and totally disconnected, not just each fixed intersection. For precision, the finite-union step follows from the elementary compact continuum fact that every nonempty relatively open subset of a nondegenerate compact metric continuum contains a nondegenerate subcontinuum. Here is a proof. In a compact metric space, components equal intersections of clopen neighborhoods of a point (quasi-components). To see this, let (Q) be the intersection for (x). If (Q=A\sqcup B) were a disconnection into nonempty compact sets, (x\in A), choose disjoint relative open neighborhoods of (A,B). The compact complement of their union is covered by complements of clopen neighborhoods of (x), so finitely many suffice. Their intersection (D) is clopen, contains (Q), and lies in that union. The part of (D) in the neighborhood of (A) is then clopen in the whole space, contains (x), and misses (B), a contradiction. Thus (Q) is connected, proving the component assertion. Now let (O) be a nonempty relatively open subset of a nondegenerate compact continuum (K). If (O=K) there is nothing to show. Otherwise choose (x\in O) and (r>0) so that (F=K\cap\overline B(x,r)\subset O) and (K\setminus F\ne\varnothing). The component of (x) in the compact space (F) meets (K\cap\partial B(x,r)): if not, the component assertion and compactness of the sphere intersection would give a clopen neighborhood (D\subset F) of (x) avoiding that sphere. Then (D) is also clopen in (K), since (D\subset B(x,r)), contradicting connectedness of (K). This is the familiar boundary-bumping argument. The resulting component is a nondegenerate compact connected subset of (O).

If (L_4) contained any nondegenerate connected set, its containing connected component (K) would be closed in the plane. If bounded, (K) itself is a nondegenerate continuum; if unbounded, (K\cup\{\infty\}) is a nondegenerate compact continuum in the one-point compactification, and the preceding fact applied away from infinity gives such a compact continuum (K_0\subset K). In either case we get a nondegenerate compact continuum (K_0\subset L_4), covered by the finitely many relatively closed sets (H_A\cap K_0). The Baire theorem gives one having nonempty relative interior in (K_0), which by the fact just proved contains a nondegenerate subcontinuum. This contradicts the fixed-(A) result. Thus (L_4) is totally disconnected.

Finally, a closed totally disconnected subset of the plane is zero-dimensional in the precise sense of a basis of relatively clopen neighborhoods. This usual locally compact Hausdorff theorem also follows from the component assertion above: given (x\in L_4) and a relative neighborhood (O), choose a compact neighborhood (F=L_4\cap\overline B(x,r)\subset O). The component of (x) in (F) is a singleton. By compactness of its sphere intersection, a clopen neighborhood of (x) in (F) can be chosen to avoid that sphere, and hence is relatively clopen in (L_4). Such neighborhoods form a basis.

In particular no nontrivial arc or continuum is carried by the four-or-more-support locus. This is stronger than empty interior or nowhere density of that locus. It does not imply countability, local finiteness, null area, or any regularity of the lower multiplicity interfaces. For example zero-dimensional compact plane sets can have positive area. This theorem concerns the closure-respecting regularization above, not the essential supports of every conceivable weak coloring.

## 4. Genuine cuts of a single common-support continuum

Let (C) be any nondegenerate connected subset of a common-support intersection (H_A) and (p\in C). For (z=p+u), (|u|=1), consider its unit circle (S(z)=\{w:|w-z|=1\}).

If (C\not\subset S(z)), choose (c\in C) with (|z-c|\ne1). Continuity preserves the strict sign of (|p+ru'-c|-1) for (u') on a sufficiently small open angular neighborhood of (u) and (|r-1|) sufficiently small. The distance to (p) itself is (r). On the radial side opposite that strict sign, the two witnesses straddle one, giving an entire one-sided open polar strip in (W(C)) abutting (S(p)) there. Thus the only possible failure of existence of either strip is at a unit-circle center (z) for which (C\subset S(z)). (If both sides are forced from two witnesses, the circle points themselves are in (W(C)), by those witnesses' strict opposite signs.) A nondegenerate connected (C) has infinitely many points, while two distinct Euclidean unit circles have at most two common points, so there is at most one such center globally for (C). This is simpler and stronger than a local limiting-tangent cutoff for general unrelated edge-interface continua; here the *single* continuum carries all hues in (A).

For nondegenerate complementary common-support continua (C\subset H_A,D\subset H_B), with (A\cup B=[6]), we have (W(C)\cap W(D)=\varnothing). Indeed the intersection would be open and disjoint from every (V_i), contradicting density.

## 5. Main theorem: complementary common-support continua are separated by at least two

Let (A,B\subset[6]) with (A\cup B=[6]) (in particular complementary triples). If (C\subset H_A,D\subset H_B) are nondegenerate connected sets, then
$$
|p-q|\ge2\quad(p\in C,q\in D).
$$

Suppose first (0<d=|p-q|<2). The two unit circles centered at (p,q) intersect at two distinct points (z_1,z_2), transversely. For either intersection (z_j), if (C\not\subset S(z_j)) and (D\not\subset S(z_j)), Section 4 supplies one-sided open strips of (W(C)) and (W(D)) abutting the corresponding circles near (z_j). The signed distance functions ((|x-p|-1,|x-q|-1)) have linearly independent gradients at (z_j), since the circles are transverse. The inverse-function theorem yields all sufficiently small sign combinations in a neighborhood of that point. In particular the two required strip signs occur simultaneously, with angular coordinates in the strip neighborhoods, so (W(C)\cap W(D)\ne\varnothing), a contradiction. Consequently each (z_j) must be the center of a unit circle containing all of (C) or all of (D).

Each of (C,D) has at most one such center globally. Since the two intersections are distinct, both centers must exist and be distinct, one assigned to (C), one to (D); write them (z_C,z_D). The point (p) is not isolated in the nondegenerate connected set (C). Vary (p'\in C\to p) over infinitely many distinct nearby points. For all sufficiently close (p'), (0<|p'-q|<2). The same argument implies both (z_C,z_D) must be the two intersections of the unit circles centered at (p',q), because these are the unique global centers containing (C,D). Thus every such (p') lies in (S(z_C)\cap S(z_D)), a set of at most two points. Contradiction. This excludes all strictly positive distances less than two.

If (p=q\in C\cap D), choose a distinct point (p'\in C) sufficiently near (p); this is possible by connectedness and nondegeneracy, and gives forbidden positive distance less than two. All pairs therefore have distance at least two, as claimed. No assertion is made excluding distance exactly two or separating isolated triple-support points. In the six-color setting the Section 3 theorem means the case of two disjoint triples is the important possible nontrivial complementary case.

This result is independent of a triangle-star extraction or local smooth interfaces. In particular it applies to arbitrary arcs or boundary-only continua contained in all three support closures.

## 6. Consequence on every fixed unit circle

Fix any center (p), and identify its unit circle with (t\in\mathbb R/(2\pi\mathbb Z)) via (q(t)=p+e^{it}). For each (i), the angular set (F_i=\{t:q(t)\in H_i\}) is closed. Let (G) be the complement of the finite union of their angular relative boundaries. Each such boundary is closed nowhere dense in the circle, so (G) is dense open. For (t\in G) the actual closed-support palette (P(t)=\{i:t\in F_i\}) is locally constant on the circle. These palettes are nonempty and have size at most three, since four common hues on any angular open interval would give a nondegenerate continuum in (L_4).

First, neighboring good angles (t,t+\kappa\in G), (\kappa=\pi/3), have disjoint palettes. If (i) were common, take a small closed arc of (S(p)) about (q(t+\kappa)) all in (H_i). The squared distance from (q(t)) along that arc is (2-2\cos(s-t)), whose derivative at (s=t+\kappa) is (2\sin\kappa\ne0). Thus distances to two fixed arc points strictly straddle one. Since (q(t)\in H_i), points of (V_i) arbitrarily near (q(t)) preserve those inequalities and hence have distance one to some point of that connected arc, contradicting open-to-closure exclusion.

Second, no two complementary three-hue palettes occur anywhere on (G), not merely at neighboring angles. Each such palette would give a nontrivial closed subarc in its triple-support intersection. Choose a pair of points of the two subarcs that are distinct and not antipodal, hence at distance strictly between zero and two. Section 5 forbids this. Consequently the set of generic three-hue palette types on any fixed unit circle has at most ten members (one from each of the ten complementary unordered pairs of three-subsets of six).

In particular let (G_* = \bigcap_{j=0}^5(G-j\kappa)), still dense open. For (t\in G_*), the six palettes (P(t+j\kappa)) are nonempty, of sizes at most three, consecutive ones disjoint cyclically, and no two are complementary triples. Thus at most three of the six can have size three (no consecutive two do), and
$$
\sum_{j=0}^5|P(t+j\kappa)|\le15.
$$
These are finite constraints at an arbitrary fixed center. They involve the closed supports on the circle, not the distinct earlier measurable angular palette or equilateral triangle palette definitions. No finite number of transitions is implied: the exceptional angles, a closed nowhere dense set, may be infinite, accumulate, and even have positive angular measure. We do not assert an angular Lebesgue-average bound from this category argument.

## 7. Further same-triple consequence using previous robust three-hue theorem

This optional companion uses one previously proved geometric theorem: for fixed (1<d<2), there is a C¹ neighborhood of two parametrized unit circumferences centered distance (d) apart such that no open domain containing both perturbed loops is weakly or ordinarily three-colorable. The proof uses the continuous circle-valued map on finite rectifiable paths in open three-color domains and connected cross-unit correspondence, as proved in same-triple-interval-cross-relation.md, independently cross-checked. Here we only invoke its strict interior gap with its perturbation claim, not endpoint perturbation at (d=1,2).

For a nondegenerate connected (C\subset H_A), (|A|=3), assume (C) is not contained in any unit circle. Section 4 supplies a one-sided open radial strip of (W(C)) near every angle about each (p\in C). Select a finite open angular subcover with assigned signs (s_j\in\{-1,+1\}) and positive radial widths (h_j). Choose a smooth nonnegative partition of unity (\psi_j) on the circle with supports subordinate to the open subcover. Put (f(t)=\sum_js_j\psi_j(t)). For small (\epsilon>0), the smooth loop (p+(1+\epsilon f(t))e^{it}) lies in (W(C)): if (f(t)>0) or (<0), an active partition member of that sign gives the required side and width (take (\epsilon<\min_j h_j)). If (f(t)=0), both signs have active members whose strict opposite witnesses at the circle itself show the circle point belongs to (W(C)). This verifies every angle including transitions. The loop converges in C¹ to the unit circle as (\epsilon\downarrow0).

Now let (C,D\subset H_A) be two such nondegenerate connected sets neither contained in a unit circle. If there were (p\in C,q\in D) with (1<|p-q|<2), their perturbed loops above could be chosen sufficiently C¹-close for the robust theorem. But the open union (W(C)\cup W(D)) uses only the other three hues, and by dense-open finite-translation compactness is ordinarily three-colorable. Contradiction. Thus the union (N_A) of all nondegenerate connected components of (H_A) not contained in a unit circle avoids all pair distances strictly between one and two (each single component already has diameter at most one).

On (N_A), the relation (|p-q|\le1) is transitive. If (|p-q|\le 1,|q-r|\le1) then (|p-r|\le2); if it exceeds one, it must equal two by the distance gap, and the triangle inequality forces (q) the midpoint and both preceding distances exactly one. Let (C_p\subset N_A) be the nondegenerate connected component containing (p). The distance image to (q) is connected, includes one, and avoids ((1,2)), so all its points have distance at most one to (q). Likewise all have distance at least two to (r) (image includes two). The only point simultaneously at distance at most one from (q) and at least two from (r), where (|q-r|=1), is (p), by equality in the triangle inequality. This contradicts nondegeneracy of (C_p). Hence the relation is an equivalence. Each cluster has diameter at most one and distinct clusters gap at least two. Their closures have the same diameter and gap properties. There are only finitely many clusters meeting any bounded set, by choosing a point from each and two-separation. This is a locally finite block reduction for the *non-unit-circular nondegenerate common triple continua*, not for all individual hue components. Unit-circular components and isolated triple points are not excluded. Correcting for those exceptions and establishing a global map reduction remain open.

## 8. Prior art and limitations

Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958, DOI 10.1016/j.disc.2026.115321, Propositions 1–2 and regular-map higher-chromaticity restrictions, supply precedent for straddling along actual monochromatic and shared boundary arcs. OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), Section interfaces.tex, Proposition on common exclusion continua, uses the continuous distance on a connected set and a limiting disk-average mechanism. Those mechanisms are credited; the above application uses actual shared support closures of a dense-open regularization to obtain the exclusion from any connected subset directly, and adds the zero-dimensional high-junction conclusion, complementary continuum separation, generic angular consequence, and same-triple cluster reduction (with circular exceptions). The general topological component/quasi-component and boundary-bumping arguments in Section 3 are standard continuum theory; proofs above keep the finite closed-union step explicit.

The full plane still may or may not be six-colorable. The high-junction set is zero-dimensional but can be very large and need not be discrete. Existence of the particular nontrivial common triple components in Sections 5 and 7 is not established; a usual cubic junction could have only an isolated triple point. The angular conclusions are relative-category results, not a measure statement or a finite transition count. No polygonal refinement, short-relay elimination for individual hue supports, or conversion to the full Sokolov–Voronov map hypotheses is asserted.


**Historical context.** The two-color annular obstruction is a classical mechanism: S. P. Townsend, *Every 5-Coloured Map in the Plane Contains a Monochrome Unit*, JCTA 30 (1981), 114–115, [correcting Woodall's endpoint case](https://www.jennysteve.net/MapColouring/1981note.pdf), treated finitely disconnected annuli in map-type settings. Here the open-neighborhood long-arc argument and the zero-dimensionality conclusion concern arbitrary dense-open support closures. Sokolov–Voronov's Appendix already counts ten complementary triple categories in the regular-map setting; the angular statement here has different hypotheses. The elementary clopen/quasicomponent argument is standard and also appears in the five-color obstruction's interface analysis.
