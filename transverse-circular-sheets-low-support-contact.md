# Transverse circular sheets constrain exact-three contacts

AI-assisted working manuscript, independently cross-checked on 26 December 2026 (Beijing time); not peer reviewed. This is a restriction on the maximal-open overlap model of hypothetical six-colorability. It does not prove that the uncovered set is null, that all residual components are arcs, or that six colors fail.

## 1. Precise statements

Let U_1,...,U_6 be open, individually maximal unit-independent sets with dense union O in the plane. Overlaps are allowed. Write H_i=cl U_i, X=R²\O, I(x)={i:x∈H_i}. The earlier circular-component theorem says that, for almost every x∈X simultaneously for all supported hues i, its whole H_i component C_i(x) is either singleton or a nondegenerate compact unit-circle arc with center y_i∈H_i, x in its relative interior, and y_i its unique same-hue unit contact. These assertions require no residual-core normalization. When core-normalized, those centers are uncovered and singleton in their corresponding hue. All components have diameter≤1.

**Transverse contact theorem.** Except for a fixed planar-null subset of X_3={x∈X:|I(x)|=3}, the following holds simultaneously for every labeling I(x)={i,j,l}. If C_i(x),C_j(x) are nondegenerate and have distinct centers y_i≠y_j, then every w∈H_l with |w−x|=1 satisfies
\[
                  w-x\ \parallel\ y_i-x
      \quad\text{or}\quad
                  w-x\ \parallel\ y_j-x.                    \tag{1}
\]
Here parallel includes antiparallel. Thus the third hue has at most four unit support contacts at x, all among y_i,2x−y_i,y_j,2x−y_j. In particular if the first two circle normals are nonparallel, every third-hue contact is on one of the two radial axes. The conclusion concerns all closed-support contacts of the third hue, even when it is singleton; it is not just a statement about an a.e selected available contact.

**Opposite-center degeneracy is null.** For any two distinct hues i,j, the set of points of X at which both whole components are nondegenerate supported-center circular arcs, x is interior to both, and y_j=2x−y_i, is planar-null. This does not exclude a single such tangent contact.

**Three-nondegenerate consequence.** At almost every exact-three uncovered point where all three whole components are nondegenerate, precisely two of their centers coincide, and the third circle is transverse to their common one, provided the cover is residual-core-normalized. Their common center y is a generic uncovered exact-four shared-arc source from the preceding rank-four theorem, and does NOT support the third hue. The latter follows already from unique third-hue contact and the distinct centers. We use the previous nullness of common three-hue continua for the “precisely two” conclusion. Without core normalization the following unconditional weaker conclusion holds: among the three centers at least two coincide a.e, with all distinct impossible.

Proof dependencies: [residual-core lamination](maximal-open-residual-core-lamination.md), [binary phase high-null theorem](binary-phase-trace-separation-and-uncovered-high-length-null.md), [rank-four rectifiability](rankfour-rectifiability-binary-trace-sheet-equivalence.md), and maximal-open regularity U_i=int H_i=R²\(H_i+S¹), open-to-closure unit avoidance, weak connected sign, exact-two common-arc lemma, curvature/accumulation-derived a.e circular-component theorem and radial Lipschitz center charts in the project's residual-core normal form. The core contact property, high-five length-null, and rank-four chart theorem are used only for the last generic source conclusion; Sections 2–5 need neither high-support dimension estimates nor regular map assumptions.

## 2. Borel whole-arc center charts and their full parameter extensions

For a fixed hue i abbreviate H=H_i. The same-component relation R on H×H is closed: related convergent pairs have whole components of uniformly bounded diameter≤1 in a bounded window; a Hausdorff convergent subfamily tends to a compact connected subset of H containing both limits, which remain related. Thus
\[
 (y,z)\mapsto \max_{v\in C_i(z)} \big||v-y|-1\big|
\]
is upper semicontinuous for z∈H (maximizers remain locally bounded and every limit related to z). In particular the whole circular-component condition C_i(z)⊂S(y,1) is Borel. The relation between (y,z) where an angular subarc is contained in one component is also Borel: membership of a fixed closed arc in H is closed in y, verified at a countable dense set of angles; if it contains z, connectedness gives all its points in C_i(z). These statements work with variable angles by continuity and closed component relation.

Let n be a fixed unit direction and J its quarter-turn. Write e(t)=cos(t)n+sin(t)J n. Fix 0<β≤π/6, a small compact center window W of diameter<sin β/2, and a narrower target angle width 0<β'<β with L tanβ'<1, where L=2 cotβ. Consider centers y∈H∩W with their full anchor y+e([-β,β])⊂H, and with the WHOLE comp containing y+e(0) subset of S(y,1). This is Borel by the preceding paragraph, and each selected anchor lies in an actual whole nondegenerate circular arc. The earlier center chart argument, recalled here, uses only anchor and support of center. Distinct y,z of this type, with d=z−y=a n+b Jn, cannot satisfy |a|≤(tanβ/2)|b|. Otherwise d has endpoint dots of opposite signs of magnitudes≥sinβ|d|/4 with e(±β). For |d|<sinβ/2 the two squared distances from z to y+e(±β), minus1, are |d|²−2e(±β)·d of opposite strict signs. This contradicts connected weak sign since z and the entire anchor arc belong H. Thus center radial coordinate a=n·y is injective and y=a n+b(a)Jn has Lipschitz b with constant L.

The full set requiring only anchor support and center window/H is compact, hence its projection compact and inverse continuous. The subset additionally requiring whole-component containment is Borel in that compact set; its projection E to radial line is Borel by homeomorphism. The real function b on that projected set is L-Lipschitz. Extend it L-Lipschitz to the real line (e.g. scalar McShane infimum extension); the extension is only auxiliary and places no new support centers in H. Let
\[
                   F(a,t)=a n+b(a)Jn+e(t),
               \qquad a\in\mathbb R,\quad |t|<β'.             \tag{2}
\]
This map is Lipschitz on the indicated strip, injective and has Lipschitz inverse onto its image. In fact for two pairs with differences Δa, Δt, put vector ΔF components P=Δa+cos t−cos s and Q=Δb+sin t−sin s. Then, if |s|,|t|<β',
\[
 |Δa|\le |P|+\tanβ'\,|\sin t-\sin s|
       \le |P|+\tanβ'(|Q|+L|Δa|).
\]
As L tanβ'<1, this bounds |Δa| by a fixed multiple of |ΔF|. Also |t−s|≤|\sin t−\sin s|/cosβ' gives a similar bound for angle from Q and Δb. This proves inverse Lipschitz, hence injectivity. Its image is open by invariance of domain for this continuous injective map of an open plane strip into the plane. (One can also use the strictly monotone scalar relation below.) For a∈E every target point F(a,t) is on the specified whole component. Countably many rational angular choices, rational β,β' and small compact windows cover every point interior to every supported-center whole nondegenerate circular component: choose the anchor inside that component, with n sufficiently close to the target radial angle so that the target is in the narrower interval. No merely supported-center arbitrary arc is substituted for a whole component.

By Lebesgue differentiation on the real line, all but a null set of a∈E are density-one points of E. Via the Lipschitz forward map (2), the points F(a,t) whose parameter a is not density-one in E form a planar outer-null set, since their parameter product with (-β',β') is two-dimensional null. Taking the countable union over all charts/hues gives a fixed null exception, outside which every covered whole circular component can be represented at x by a chart with a density-one center parameter. In fact each chart representing such x has its own parameter density property.

## 3. A deterministic exact-two coincidence observation

In a maximal-open dense family let p have exactly two support hues i,j, and suppose p is interior to both of their whole nondegenerate circular arcs. Then they have the same circle center. This is deterministic, not an a.e theorem applied to a curve.

Indeed a neighborhood of p has only supports i,j (the other closed supports miss p). A short i-arc through p consists entirely of nonactual i-points, because an open i-neighborhood at any arc point would insert a disk into its whole component, contradicting its containment in a circle. Each such point must nevertheless belong H_j: otherwise in a small neighborhood only H_i is present, hence H_i covers that neighborhood and the point lies in int H_i=U_i. Thus the nondegenerate short i-arc belongs H_j, and by connectedness sits in the whole H_j component at p. This component lies on a circle, so the two circles contain a common nondegenerate arc and have identical centers. No property of weak color samples on a measure-zero curve used.

## 4. Proof of the transverse contact theorem

Discard the generic planar-null exceptions in the earlier circular theorem and Section 2. Fix x∈X_3 and nondegenerate components of two hues i,j with distinct centers. Choose their two density charts F_i,F_j containing x with parameters (a_i,t_i),(a_j,t_j) in the open target strips. Shrink a physical neighborhood of x inside both open chart images so all inverse angular coordinates stay strictly in the target intervals. Also shrink so only the three H_i,H_j,H_l supports can occur there, and so the two auxiliary center values near their corresponding a_i,a_j lie in disjoint neighborhoods of y_i,y_j (positive distance between the actual distinct centers). This is possible by chart continuity.

Suppose w∈H_l, |w−x|=1, with w−x nonparallel to BOTH y_i−x,y_j−x. Let u=x−w and parameterize a unit arc through x by
\[
                         \gamma(s)=w+R_s u,\quad s\text{ near }0,
\]
where R_s rotates by angle s. Its tangent at 0 is the quarter-turn of x−w and is nonorthogonal to each radial direction x−y_i,x−y_j; this is exactly the nonparallel premise. Choose w'∈U_l arbitrarily close to w (closure). Put γ'(s) here for the translated arc \(\gamma_{w'}(s)=w'+R_s u\), NOT a derivative. It lies on S(w',1) and converges in position/tangent to γ as w'→w. All sufficiently short arcs and sufficiently close w' lie inside the physical neighborhood.

For each of the two charts, let A_i(s) be the radial parameter of the inverse image of γ_{w'}(s). These are Lipschitz in s with a uniform upper bound by the inverse Lipschitz constants and |dγ_{w'}/ds|=1. They satisfy
\[
                    |\gamma_{w'}(s)-Y_i(A_i(s))|^2=1,
                    \qquad Y_i(a)=a n_i+b_i(a)J n_i.
\]
The auxiliary center function Y_i is uniformly Lipschitz. For every small s and ALL a close to a_i, the derivative of \(|\gamma_{w'}(s)-Y_i(a)|^2\) in s has a fixed sign and magnitude at least c_i>0, by continuity in s,w',a of
\[
        2(\gamma_{w'}(s)-Y_i(a))\cdot (J R_s u)
\]
and its nonzero value at s=0,w'=w,a=a_i. This does not differentiate the possibly nondifferentiable center graph. Choose a common fixed sufficiently small physical/parameter window so the estimate holds for each chart. For s1,s2 within it, compare squared distances first at fixed center \(Y_i(A_i(s_1))\), then change that center at the second point to \(Y_i(A_i(s_2))\). The first change has absolute value≥c_i|s2−s1| by integration of the fixed-sign derivative; the second change has absolute value≤C_i|A_i(s2)−A_i(s1)|, uniformly by bounded local distances and Lipschitz Y_i. Their sum is zero. Hence
\[
                 |A_i(s_2)-A_i(s_1)|
                          \ge(c_i/C_i)|s_2-s_1|.              \tag{3}
\]
The same estimates hold for j. Therefore each A_i on a short interval is continuous injective, strictly monotone and bi-Lipschitz onto its own image, with constants uniform in all sufficiently close w'. This is the required uniform transversality in parameter coordinates, including at nondifferentiable graph parameters.

Let s∈[-δ,δ] and choose |w'−w|<δ. The inverse chart Lipschitz bound gives \(|A_i(s)-a_i|\le C'_i δ\), uniformly in w'. Since a_i is a density point of E_i, the length of \([a_i-C'_iδ,a_i+C'_iδ]\setminus E_i\) is o(δ). Its preimage under A_i has length o(δ) by the uniform inverse Lipschitz estimate (3), independent of w' chosen with |w'−w|<δ in the fixed small window. The same holds for j. Choose δ sufficiently small that the sum of the two bad lengths is less than 2δ, then select w'∈U_l with |w'−w|<δ, also satisfying the fixed window restrictions. There exists s∈(-δ,δ) whose two chart parameters belong to E_i and E_j. Thus p=γ_{w'}(s) is interior to both of the actual whole circular components specified in those charts. Their centers remain in disjoint center neighborhoods and so are distinct.

But p∉H_l because it is at unit distance from the actual point w'∈U_l; open-to-closure independence gives exact exclusion. All other supports absent by the chosen physical neighborhood. Thus p supports exactly i,j (neither actual, being whole circle components). Section 3 forces their centers equal, contradiction. This proves (1) simultaneously for every w, using only x outside the fixed chart/theorem exceptions. It is essential to approximate a SUPPORT contact by an ACTUAL w', and to select a point on the resulting translated circle using density-one chart parameters, not by a planar-a.e claim on that circle.

## 5. Opposite centers almost never occur

Fix two distinct hues i,j. Work in one countable chart (2) for i, restricted to y=Y_i(a) with a∈E_i; target angles t in a bounded interval. For each fixed center y, consider all t for which x=y+e(t) is interior to a whole nondegenerate j arc centered z=2x−y. Such angles are countable. For each integer m choose the subclass where the j arc contains both angular sides of x about z through angular distance at least 1/m (restrict to m large so this is small). It suffices to show this subclass uniformly separated in circle angle for a fixed m.

Two distinct close angles can by rotation/translation be taken ±φ about one radial direction, y=0 and midpoint angle 0, 0<φ small. Then x_±=(cosφ,±sinφ), z_±=2x_±. Their centers distinct; the unit circles about z_± intersect, with their intersection nearer the origin at
\[
                    p_\phi=(2\cosφ-\sqrt{1-4\sin^2φ},0)
\]
for |sinφ|<1/2. As φ→0 its radial directions from both z_± converge to the radial direction from z_± to x_± (namely −x_±). More exactly the angular differences are continuous and tend to zero, independent of midpoint by rotational symmetry. Hence for all sufficiently small φ depending only on m, this intersection is in both prescribed j subarcs. Since both subarcs lie in whole H_j components, those components intersect and are therefore equal. A single nondegenerate circular component cannot have two distinct unit-circle centers. Contradiction. Thus fixed-m angles are positively separated in the compact circle, finitely many; union m countable.

The relevant parameter set (a,t) is Borel, not merely having countable vertical sections. With x=F_i(a,t), z=2x−Y_i(a), require z∈H_j, x∈H_j, C_j(x)⊂S(z,1), and both \(z+R_{\pm 1/m}(x-z)\) related to x for some sufficiently large m. These conditions are Borel by Section 2; on a connected whole arc the pair of endpoint tests implies interior, since diameter≤1 excludes a long complementary arc. Alternatively require the entire corresponding closed subarc in H_j by countable angle tests. The section above fixed a is countable. Fubini gives parameter-area zero, and the Lipschitz forward F_i maps it to planar outer-null. Taking all i-charts covers the set in the statement, hence opposite-center degeneracy is planar-null. This is a per-center arc-separation proof, not a supposition of countably many components.

## 6. Three nondegenerate supports and source palettes

Discard the section 5 null exceptions too. If all three support components at an exact-three uncovered point are nondegenerate, and their centers are pairwise distinct, their three radial axes are pairwise nonparallel: equality of axes of distinct unit centers means opposite centers, excluded. The actual center y_l of the third nondegenerate component belongs H_l, |y_l−x|=1, and is transverse to both other radial axes, forbidden by (1). Thus at least two centers coincide.

In the core-normalized family all such component centers are uncovered and are singleton components in the corresponding hue by the earlier generic circular theorem. If all three coincide at y, a short common nondegenerate unit arc carries all three supports, with y supporting them. The earlier multi-hue center pressure forces at least two additional support hues at y, thus y∈X∩L5. Its entire unit shadow is planar-null since H¹(X∩L5)=0 by the previous binary phase theorem. (Cover by balls with arbitrarily small sum radii; each unit shadow is in an annulus with area≤4πr for r<1.) Consequently this triple-common branch occurs only in a planar-null set in that normalization.

For the remaining generic three-nondegenerate x, precisely two centers coincide at y, the third z≠y; their normals are transverse outside opposite-center exceptions. The prior circular component theorem's unique unit contact for the third hue excludes y from its support: |y−x|=1 and y≠z. The common pair contributes a nondegenerate shared arc in their whole components, so the center y supports those two hues plus at least two others by previous uncovered center pressure. Removing the unit shadows of the length-null high5 and exceptional exact4 traces gives the generic exact-four shared-arc source structure of the preceding rank-four theorem (same cover with preceding core normalization). At y the two source hues are singleton, and it has genuine open angular exact2 common subarcs and both missing hues actual somewhere on its circle. We do not claim that x itself lies on an exact2 open angular subarc: it has a third support, absent from y, whose transverse sheet can a priori intersect the shared pair.

## 7. Scope and remaining obstacle

The transverse argument turns a two-dimensional density condition on whole-circle chart parameters into a deterministic exact-two obstruction on a freely translated circle. It rules out three pairwise transverse nondegenerate supports at a.e residual exact3, and provides a finite directional contact menu for a remaining singleton hue in the two-distinct-sheet case. It uses actual closed support of all involved hues, not just an abstract transition graph. The two nondegenerate common-center case is not ruled out for exact3; one or zero nondegenerate components are also not ruled out. In particular no deduction that all exact-three residue is area-null. The prior rank-four nullness does not by itself remove these lower-support residual branches. No full plane six-color conclusion or regular-map conversion.

This proof is an application of elementary chart transversality and density to the project's earlier whole-component lamination theorem; it is distinct from earlier single-circle angular palette pressure. The density theorem, invariance of domain, and Lipschitz null-set preservation are classical. No external novelty assertion beyond the specified manuscript.
