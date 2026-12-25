# A radius-transfer obstruction to simultaneous binary palettes in six colors

Conditional structural restriction on any hypothetical weak measurable six-coloring, not a proof that such a coloring cannot exist. In particular it excludes one specific type of extracted six-cycle common-exclusion geometry described below, not arbitrary six-cycle geometry or the general extraction problem.

## 1. Provenance and setup

Use the spatial density-core notion, maximal circle palettes and smooth transport proof from OpenAI, *The Euclidean plane is not five-colorable*, September 23, 2026, sections palettes.tex and angular.tex at https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections. Specifically their Lemma 5.2 (palette-transfer) has a source sampling radius 1, defines traces by typical samples with centers and radii approaching the fixed center and radius, and proves density exclusion and smooth pullback transport; their Corollary palettes-sixty-degree gives disjointness under 60 degrees at radius 1. The following extension uses precisely the same proof for arbitrary positive source/target radii. Its new application concerns consecutive union of four hues in six colors and target radius sqrt(3) with irrational angular self-step.

Assume a weak measurable proper k-coloring of the plane with Borel representatives A_i, k finite. A point is typical if it has density one of its actual hue; typical points are conull. Unit-distance pairs of typical points have different hues, by the density-core lemma in OpenAI. Fix center x and radius a>0. Define W_x^a to be the set of vector weak-* trace limits on the unit direction circle S:
    b = w*-lim (1_{A_i}(y_n+a_n e))_{i=1}^k ,
    y_n->x, a_n->a,
where each sampling (y_n,a_n) is typical at almost every angular point. Such samplings exist by Fubini and the trace family is nonempty by weak-* compactness and metrizability of the bounded ball (L^1(S) separable). The maximal radius-a palette P_x^a(e) is the set of hues i for which e belongs to the essential union of {b_i>0} over these traces. As in OpenAI, a countable generating union suffices for each hue, and every palette is nonempty almost everywhere by any one trace's nonnegative sum-one property. All assertions concern fixed centers and radii; no joint measurability of this family in the center/radius is presumed.

## 2. Generalized radius transport

For any a>0, if e is an angular density-one point of D_i={e:i in P_x^a(e)} and v is a unit direction not parallel to e, then spatial density of A_i at x+a e+v is zero.

Here are the details ensuring no change of radius assumption is hidden. For any trace b realized as above, the map G_n(e,v)=y_n+a_n e+v from two angular variables to the plane has Jacobian of absolute value a_n |sin(angle(v)-angle(e))|. It is nonsingular except on a product-null set. Almost every sampled first endpoint is typical, and the second endpoint is typical for almost every pair, using local change of variables on countably many inverse branches. Thus the product of actual hue-i indicators at these unit-separated endpoints is zero a.e. The second indicator converges in L^1(SxS) to 1_{A_i}(x+a e+v): discard a small angular neighborhood of the parallel configurations, use inverse-Jacobian and finite local branch bounds on the remaining compact patches, approximate the planar indicator on a bounded neighborhood by continuous functions, then use uniform convergence of G_n. These inverse bounds are uniform for a_n close to fixed a>0. Weak-* convergence of the first factor then implies
    b_i(e) 1_{A_i}(x+a e+v)=0 a.e.(e,v).
The countably generated essential union yields the same exclusion for D_i in place of the positive-trace support. Around a fixed nonparallel pair (e,v), the map G=(e,v)->x+a e+v is a smooth local diffeomorphism. A spatial ball of radius h around its image pulls back to an angular rectangle of both side lengths O(h), with bounded inverse and forward Jacobians. If e is density-one of D_i, the area of points in that ball having hue i is therefore at most O(h) times o(h), i.e. o(h²). This proves the density-zero assertion.

For any other fixed center z and target radius b>0, suppose on an angular arc the target point has a smooth representation
    z+b f = x+a s(f)+t(f)
with s,t unit, nonparallel, and s a local angular diffeomorphism. Then
    P_z^b(f) intersection P_x^a(s(f)) = empty a.e.                  (T)
Indeed take an arbitrary typical realizing sequence of target traces. Restrict to compact subarcs where the inverse branch of the source sum map is available. The perturbed target circles yield endpoint maps s_n,t_n tending in C^1 to s,t, with inverse derivative of s_n uniformly bounded there. For each i, 1_{D_i}(s_n(f))->1_{D_i}(s(f)) strongly in angular L^1 by continuous approximation in angular L^1 and the bounded inverse derivatives. Almost every f whose s_n lies in D_i lies at an angular density point (nonsingular map). Density exclusion just proved implies A_i spatial density zero at the target sample; its typicality then excludes actual hue i. Pass to the weak-* limit against the strongly converging indicator. All trace supports at the target are disjoint from that source hue; use countable generating trace families and a countable cover of subarcs. This proves (T), including when t is constant as long as nonparallelness and the s-map hypothesis hold.

At any a>1/2 define gamma_a=2 arcsin(1/(2a)), lying in (0,pi). The chord of angle gamma_a on radius a has length 1. Writing
    x+a e^{i theta}=x+a e^{i(theta+gamma_a)} + [a e^{i theta}-a e^{i(theta+gamma_a)}],
the bracket is a unit vector not parallel to e^{i(theta+gamma_a)} (since gamma_a strictly between 0 and pi). Equation (T) gives
    P_x^a(theta) intersection P_x^a(theta+gamma_a)=empty a.e.     (S)
All palettes in this display are the maximal traces, not just one pair of sampled colorings; weak-* oscillations cannot defeat disjointness because (T) followed from spatial density exclusion rather than weak limits of products of two trace sequences.

In particular if all palettes on radius a are supported in a fixed two-element hue set and gamma_a/pi is irrational, (S) is impossible. Nonemptiness and disjointness force each palette to be a singleton alternating under gamma_a. A measurable binary sign function would be invariant under the irrational rotation 2 gamma_a, hence constant a.e. by Fourier coefficients, contradicting alternation. This argument does not assume typicality of the fixed geometric circle itself.

## 3. Four-hue consecutive-union obstruction

Theorem. In a weak measurable proper six-coloring, at any center x it is impossible that some fixed four-hue set M is contained in
    P_x^1(e) union P_x^1(R e)
for almost every e, where R is rotation by 60 degrees.

Proof. For f on the unit direction circle, the radius sqrt(3) point has the exact two-branch representation
    x+sqrt(3) f=x+R_{-pi/6}f+R_{pi/6}f.
The two source unit directions are nonparallel and both maps are angular rotations, so apply (T) with a=1,b=sqrt(3) separately using each source direction as s. The maximal palette P_x^{sqrt(3)}(f) must avoid both source palettes almost everywhere. Their union contains M by hypothesis. Thus the target maximal palette is supported in the remaining two hues. Its self-step gamma=2 arcsin(1/(2sqrt(3))) has cos gamma=1-1/(2*3)=5/6. If gamma/pi were rational then 2 cos gamma=5/3 would be a rational algebraic integer (sum of a root of unity and inverse), hence an integer, contradiction. So gamma/pi is irrational, and (S) and the binary observation just above give a contradiction. QED.

Corollary (no simultaneous disjoint binary groups). For any fixed center x and two disjoint hue pairs A,B, it is impossible that the unit-radius palette meets each pair almost everywhere. The R-step disjointness (S) at radius one means each pair contributes exactly one member at each direction and its other member at the next R direction. Their union therefore contains the fixed four-hue set A union B, forbidden by the theorem.

The theorem works also if P has additional transient hues or many different states; only the fixed four-hue union condition is assumed. It is not just a statement about alternating two exact pair states.

## 4. Application to a restricted six-cycle of common-exclusion continua

Suppose at x a hypothetical proper weak measurable six-coloring has extracted six connected exclusion continua K_j indexed cyclically by the six distinct hues (j,j+1 mod6), all containing x. Assume each has a nonzero limiting direction v_j along its approach to x, and both endpoint hues are absent in its open straddling region Delta(K_j)={z:min_{q in K_j}|z-q|<1<max_{q in K_j}|z-q|}. These are exactly the geometric hypotheses used in the OpenAI angular-strip argument, but their existing extraction theorem is for five colors; we do not assert general six-color extraction or local finiteness here.

For any direction e avoiding the finitely many perpendicular directions, each edge j receives sign sign(e dot v_j). Exactly as in OpenAI's angular-strips lemma, a small open strip approaching radius 1 from outside excludes both labels on each positive edge, and an inside strip excludes both labels on each negative edge. Indeed for q close to x along a positive limiting ray, |x+e-q|<1; vary the target slightly outside radius1 to enter Delta(K_j). Negative signs give the corresponding inside strip. Intersect the finitely many open neighborhoods. Typical radial traces approaching one on each side give a nonempty allowed hue in the unit palette from each strip, by polar Fubini and weak-* trace definition.

In particular consider the geometry where all six selected rays are collinear, and exactly three consecutive edge positions have one direction and the other three consecutive positions the opposite direction. For either generic side of the perpendicular boundary the signs form runs of length3 and3, reversed on the opposite side. The outer allowed labels are precisely the two internal vertices of the negative run, the inner allowed labels the two internal vertices of the positive run. The two disjoint pairs A,B of internal vertices are fixed up to swapping; the other two hues at run boundaries are not allowed on either side strip. Consequently P_x^1(e) meets each of the fixed pairs A,B for almost every e. The simultaneous-binary corollary contradicts this configuration.

The same conclusion holds for any other six-cycle ray geometry in which the strip restrictions or further proved relations force the palette to meet two fixed disjoint hue pairs almost everywhere. It is not proved that arbitrary six-cycle ray configurations have this property.

No full-plane sixth-to-seventh color conclusion, exclusion of every transition cycle, or finite seven-color witness is claimed.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
