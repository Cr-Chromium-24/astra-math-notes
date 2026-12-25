# Binary phase trace separation and length-null uncovered five-or-more-support locus

AI-assisted working manuscript, independently cross-checked on 26 December 2026 (Beijing time); not peer reviewed. This is a substantial global restriction on arbitrary dense-open overlap normal forms, not a full planar six-colorability proof. It removes the entire five-or-more-support UNCOVERED locus at H¹ level, not just the full-six case. Exact-four residual traces and singleton dust branches remain. In the prepared core normal form, almost every residual same-hue contact must now lie at an uncovered exact-three or exact-four point with singleton component in that hue.

## 1. Setup and precise results

Use a hypothetical six-hue individually maximal OPEN overlapping family U_i of unit-independent sets with dense union O. Put H_i=cl U_i, X=R²\O, I(y)={i:y∈H_i}. Connected-support weak sign, regular-open identity U_i=int H_i, diameter bound≤1 on connected H_i subsets, and exact open-to-closure unit exclusion are the previous checked facts. Let C(y) be the arc-center palette: those i∈I(y) for which H_i contains a nondegenerate unit arc centered y. Distinct from angular palettes on the circumference.

Use previous exact-support measurable weak transfer and [free-hue theorem](measure-free-hues-and-rectifiable-center-trace.md), yielding a common conull multi-membership family of independent B_i with density-one sets D_i. Each D_i pointwise unit-independent. The previous free-hue theorem and [density arc packing](density-arc-packing-and-uncovered-circle-center-null.md) supply these trace properties for H¹-a.e center y on ANY measurable Lipschitz graph trace inside X:
(a) |I(y)\C(y)|≥2 (common tangent narrowing of all arc-centered support hues);
(b) every relative-interior angular support point on S(y,1), except the two perpendicular-to-trace directions, is a density-one free D_i member for each of its arc-support hues (precise area/invertible-derivative transfer);
(c) if i missing at center, EVERY nondegenerate unit support arc of i on S(y,1) is angular-a.e actual U_i along that arc. No supposition of angular-null relative support boundaries.
The earlier category-circle theorem says every wholly uncovered unit circumference has at least FIVE distinct hue support arcs, and last theorem made all its uncovered centers H¹-null.

Here we prove:
1. **Absolute binary phase separation.** Fix one hue c and a set C of at most three other hues. Consider centers whose unit circumferences admit dense relatively open good angular sets on which points split into two locally constant phases: positive points actual c; negative points uncovered and carrying at least two D_i hues from C. Then any two distinct such centers with SAME (c,C) have distance bounded below by an absolute δ_*>0. The proof works despite possibly fat nowhere-dense exceptional angles; no fixed odd-cycle argument through them. We adapt the OpenAI binary-center diffeomorphism dynamics from angular null to generic category setting on the two genuine circles.
2. Consequently at H¹-a.e point y of ANY measurable Lipschitz graph trace in X, there are at least TWO DISTINCT missing-at-center hues which actually occur on S(y,1) (i.e. points of that circle in their open sets). In particular |I(y)|≤4 at these generic trace points. On an exact-four shared h,k arc-center trace, BOTH missing hues must actually occur on the unit circumference.
3. **Global length-zero uncovered high locus.** The closed set Y=X∩{y:|I(y)|≥5} has H¹(Y)=0. This follows from all rank-at-least-five sites lying in countably many arc-center Lipschitz charts, a fact reproved for overlapping open cover (no disjointness or regular-map requirement). Does NOT assert length-nullness of covered exact-five sites.
4. Its unit shadow Y+S¹ is planar-null. In the jointly residual-core-normalized cover, for a.e x∈X and every h∈I(x), there is a unit contact y∈X∩H_h with EXACTLY THREE or FOUR support hues and with singleton whole H_h component at y. In fact every uncovered same-hue unit contact of such generic x has those properties. This includes the singleton-only branch of x, not just circular component points.
5. The set of uncovered points lying in nondegenerate common-support continua of THREE hues is planar-null. At almost every uncovered x in a nondegenerate common-support continuum of TWO hues, the generic shared circular center given by previous theorem is EXACT-FOUR uncovered, both common arc-hue components at that center singleton, and both missing center hues actually occur on its circumference. In particular this sharpens all generic exact-two residual lamination centers to exact-four, not five/six.

All these are scoped measure/topology constraints. Exact-three and exact-four uncovered contact centers may remain; the verified local fat exact-four trace fixture is compatible with the new two-actual-missing-hue requirement (its two apex patches). No unrestricted six-color solution claimed.

## 2. Binary phase eligibility and dense good angular sets

A center is called eligible for a fixed type (c,C), |C|≤3, c∉C, if there is a dense relatively open angular set G⊂R/(2πZ) and a locally constant sign s:G→{+1,−1}, with the following exact properties:
- if s(t)=+1, center+e(t) belongs to actual U_c;
- if s(t)=−1, center+e(t) belongs to D_i for at least two distinct labels i∈C, and is uncovered.
The density sets D_i are pointwise independent as verified in preceding free-hue theorem. For binary separation itself only the pointwise phase incompatibility below matters; uncovered assumption records intended application.

For any exact unit edge between two good angular points, on same circle or on two eligible circles of SAME type, the two signs are different. Both plus would be actual U_c unit neighbors. Both minus have two labels each from at most three labels C, hence share some i by pigeonhole. They would be unit neighbors in D_i, forbidden. This includes cross relations at arbitrary geometric orientations (no tangent exclusion required in this argument after D membership established).

Put κ=π/3. On each circle, whenever t,t+κ both in G, chord is unit, so s(t+κ)=−s(t). In particular both phases occur on G: G∩(G−κ) dense open nonempty, pick any one point. Since phase locally constant there are nonempty open intervals of each sign.

## 3. Absolute separation by cross-diffeomorphism dynamics (category form)

Let two distinct eligible centers of same type be 0 and d>0 on real axis after rigid motion, with their own dense open good angular sets G_0,G_d and signs s_0,s_d. Use complex plane; angles modulo 2π. For sufficiently small d (say d<1/2 for formulas), for a point q=d+e^(it) on the second unit circle, the two directions from first center of its unit neighbors on first circle are
\[
\Theta_d(t)=t+\operatorname{Im}\log(1+d e^{-it}),\qquad
\alpha_\pm(t)=\Theta_d(t)\pm\arccos(|d+e^{it}|/2).
\]
These real degree-one lifts are smooth, since log branch near 1, argument away from zero, and arccos on a fixed interior domain. Their exact sum representation
\[
d+e^{it}=e^{i\alpha_+(t)}+e^{i\alpha_-(t)}
\]
shows both e^(iα_±(t)) unit-distance from q. At d=0, α_±=t±κ; their derivatives tend uniformly to one. Therefore for all sufficiently small positive d, α_± induce orientation-preserving circle diffeomorphisms.

On the dense open set \(J=G_d\cap\alpha_+^{-1}(G_0)\cap\alpha_-^{-1}(G_0)\) all endpoints good, so exact binary incompatibility gives
\[
s_0(\alpha_+(t))=s_0(\alpha_-(t))=-s_d(t),\quad t\in J.
\]
Thus writing H=α_+∘α_-^{-1}, s_0 is invariant under H on the dense open set α_-(J)⊂G_0. At the κ rotation R, s_0 toggles on G_0∩R^{-1}G_0. To ensure every future composition valid, intersect these dense open domains to get E_0. Let \(\mathcal G=\langle H,R\rangle\) be the countable group of all finite words in H,R and inverses, acting by circle homeomorphisms. Put
\[
Z=\bigcap_{g\in\mathcal G}g^{-1}(E_0).
\]
By Baire, Z is dense comeagre Gδ; it is invariant under all the maps by group closure, and contained in G_0. On Z, s_0 toggles exactly at R, is invariant exactly at H, and hence also at R² and at
\[
F=R^{-2}H,\qquad F_j=R^j F R^{-j},\quad 0\le j\le5.
\]
Indeed the conjugating parity flips cancel. No assertion on exceptional angles. We now work on periodic lifts of Z and signs to real line, where these exact identities are legitimate.

**Uniform map estimates, credited to OpenAI's binary-center proof.** The following calculation is restated to specify the precise maps and absolute constants. In the displayed formulas all O_{C²}(d²) remainders have values and derivatives in t through order two uniformly bounded by constant d²; the log, square root, arccos arguments stay in fixed smooth domains for sufficiently small d, and inverse α_- depends smoothly on d with uniformly nonzero derivative. Taylor expansion gives
\[
\operatorname{Im}\log(1+d e^{-it})=-d\sin t+O_{C^2}(d²),\quad
|d+e^{it}|=1+d\cos t+O_{C^2}(d²),
\]
\[
\alpha_\pm(t)=t\pm\kappa-d\sin t\mp(d/\sqrt3)\cos t+O_{C^2}(d²).
\]
Inverting the minus branch and composing yields
\[
F(t)=t-(2d/\sqrt3)\cos(t+\kappa)+O_{C^2}(d²)
=t+(2d/\sqrt3)\sin(t-\pi/6)+O_{C^2}(d²),
\]
using real lift H−2κ. Hence
\[
F_j(t)=t+(2d/\sqrt3)\sin(t-j\kappa-\pi/6)+O_{C^2}(d²).
\]
The six sine phases and six cosine phases are equally spaced; each maximum at least √3/2. Absorb uniform quadratic remainders: there exist absolute c_0,C_0,d_1>0 with, for 0<d<d_1,
\[
\max_j(F_j(t)-t)\ge c_0d,\quad
\max_j F'_j(t)\ge1+c_0d,
\]
\[
|F_j(t)-t|,\ |F'_j(t)-1|,\ |F''_j(t)|\le C_0d.
\tag{1}
\]
For example one can take c_0=1/2 with sufficiently small d_1 and large C_0; no numerical approximation of the maps needed. The maximizing j for the two inequalities may differ. Choose fixed L>0 small, L≤min(c_0/C_0,π/4), and restrict d further to absolute δ_*≤min(d_1, L/(2C_0),1/(2C_0)), ensuring all maps strictly increasing lifts, C_0d<L, etc.

**Category interval expansion, no measure comparison.** By Section 2, some nonempty ordinary open interval I_0⊂G_0 has s_0 plus throughout; since Z⊂G_0 it is plus on Z∩I_0. Shrink to length ℓ_0<L. Given an interval I_r of length ℓ_r<L on whose Z points sign plus, choose map F_j with derivative at midpoint≥1+c_0d. By second derivative bound in (1), over I_r derivative is ≥1+c_0d−C_0d ℓ_r/2≥1+c_0d/2. Its open image I_{r+1} has length at least (1+c_0d/2)ℓ_r. Sign plus on every Z point of image because map preserves sign on invariant Z and inverse maps Z to itself. Iteration reaches length≥L after finitely many steps. This is simpler than OpenAI's Lebesgue-density/bounded-distortion interval expansion because our phase includes an actual nonempty open interval to start; we make NO assumption that Z conull angularly.

**Overlap extension.** Suppose sign plus on Z∩(a,b) with b−a≥L. Choose j with F_j(b)≥b+c_0d from (1). F_j(a)≤a+C_0d<a+L≤b, so image open interval overlaps the old one and reaches farther right. Its Z points also plus. Union includes (a,F_j(b)), thus extend sign-plus interval keeping left endpoint a and advancing ≥c_0d each time. In finitely many steps length>2π, so by periodicity sign plus on entire nonempty Z. But R preserves Z and flips signs, contradiction. We have shown 0<d<δ_* impossible for two eligible centers of the same type. This is an absolute separation, not dependent on a lower bound for initial angular interval width.

**Prior credit and exact scope.** The α maps, six conjugates, uniform expansions and expanding-action strategy are from OpenAI, The Euclidean plane is not five-colorable, Section 5.3, Lemma 5.5 (binary-center separation), primary source https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex. For the expanding-action method, see also the Sullivan antecedent discussed in the primary source and Deroin–Kleptsyn–Navas, §2.1, as cited there. Their binary objects are a.e maximal measurable trace palette choices of two fixed actual labels, and their proof uses density measure/bounded distortion. Here the binary symbols are NOT two fixed actual hue labels: negative symbol may be any supported pair/triple in C of size≤3; actual c is positive. Density-free ordinary membership makes them incompatible across true unit edges. We adapt the dynamics to dense open angular good domains via common comeagre invariant set, and the new geometric application is the high uncovered trace condition below. No claim of new underlying cross-map mechanism. The earlier exact finite odd-walk theorem alone cannot handle fat angular exceptions and is not used in this proof.

Since there are finitely many (c,C) types, all eligible centers together form a locally finite set (each type uniformly separated); in particular countable and H¹-null. Distinct types may be arbitrarily close, but finitely many separated families still locally finite.

## 4. Generic uncovered-trace center with only one actual rim hue becomes eligible

Let E be a measurable subset of a Lipschitz graph lying in X. Use all generic properties from Section 1 (earlier independently checked manuscripts) on H¹-a.e y∈E. Thus t=|I(y)|≥2 (unique support impossible at uncovered point), |C(y)|≤t−2, missing-center supported angular arcs actual a.e, and every relative-interior angular support label except perpendicular trace directions belongs to its density-free set D_i.

An ACTUAL hue at any point of S(y,1) cannot belong to I(y), by open-to-closure exclusion with center y in that H_i. Suppose its unit circle has exactly ONE actual hue c anywhere (nonempty actual occurrence). Necessarily c missing at y, so t≤5, C(y) has size≤3. If any other missing hue i≠c supported a nondegenerate angular subarc, the earlier missing-center arc transfer at this generic y forces U_i actually along almost every point of that subarc, contradiction to only actual c. Thus every hue with a nondegenerate supported angular arc is either c or in C(y). For a hue i∈I(y)\C(y), this is true by definition of C; for missing hues other than c just proved.

Construct dense relative open G of good angles by deleting:
- relative boundaries of the finitely many closed sets H_i∩S(y,1), each closed nowhere dense on circle;
- relative boundary of the relatively OPEN U_c∩S(y,1), also closed nowhere dense;
- the two directions perpendicular to trace tangent.
Finiteness of labels means on a sufficiently small angular neighborhood of each t∈G, complete support palette is constant and actual c membership is constant (all other actual hues absent anywhere on circle). In particular every support hue there supplies a genuine relative-interior arc, so belongs to D_i at the point by density transfer (perpendicular directions removed). Its hue is c or in C(y) by preceding paragraph. If c supports such a point, its supported angular neighborhood is actual c a.e (center missing c). Since t outside actual-boundary exception, either actual c or some whole angular neighborhood contains none of U_c; latter contradicts actual a.e there. Hence on G, presence of c in support is equivalent to actual c.

At every other point of G, it is uncovered and its entire palette is contained in C(y); at least two supports, since one support at an uncovered point would imply neighborhood in that sole H and actual by regular-open identity. All are D_i. The sign + for actual c, − otherwise is locally constant on G by actual U_c boundary removal. Therefore y is eligible for type (c,C(y)), with C size≤3. This proves every generic such one-actual-hue trace point belongs to the locally finite union of Section 3, hence such trace points are H¹-null. No assumptions about angular exceptional boundaries having zero length; they can be fat.

The zero-actual-hue case is precisely the previously proved H¹-null set F={y∈X:S(y,1) wholly uncovered}. Thus for H¹-a.e y of ANY such uncovered trace, S(y,1) has at least two distinct actual hues, both necessarily missing at y. In particular t≤4. On exact-four trace, both missing hues actually occur (not merely one, as obtained previously). If exact-four trace carries shared h,k unit arc, previous pressure C(y)={h,k} a.e remains in force; both missing hue occurrences are additional necessary conditions. The local exact-four fat fixture with upper/lower missing-color apex regions is consistent, not excluded.

## 5. Why all rank≥5 sites have countable arc-center charts even for overlap

We reprove the earlier rank-five cone-rectifiability fact directly under current assumptions, rather than importing a regular-map or disjoint-cover condition. For any y with t=|I(y)|≥5, there is at most one missing hue. If one is missing (q), its H_q cannot contain the whole S(y,1): a connected subset of H_q has diameter≤1, while a whole unit circle diameter2. So some nonempty relative open angular interval avoids H_q (closed). If no missing hue, take any such interval. Since all H_i cover the plane, that interval is covered by the finitely many CENTRAL supports H_i with i∈I(y). Baire (finite relatively closed cover of a nonempty open arc) yields a nondegenerate angular subarc in one of these central H_i. Thus y is indeed an ARC-center hue i with y in H_i.

The fixed-anchor cone chart argument already established for any individual open independent hue applies: countably choose rational direction anchors and positive widths wholly inside its support arc and small center windows. If distinct supported centers of same anchor have displacement in a cone close to angular tangent, the two endpoint distances strictly straddle, contrad connected sign. So radial projection injective with Lipschitz inverse transverse graph. For each bounded chart window, its center set defined by closed support and anchor membership is compact, covered by graph; countably many such graphs cover ALL sites t≥5. This uses only dense union for the closed cover, finiteness of hues, and hue-individual independence. Earlier public high-locus-cone-rectifiability-v1.md stated for disjoint opens; the argument here explicitly does not need disjointness.

Let Y=X∩{t≥5}, closed by finite closed supports. Restrict each such chart to its measurable Y subset. At H¹-a.e point of that trace Section 4 requires t≤4, contradiction. Hence H¹(Y)=0, countable union of length-null trace pieces. This is GLOBAL nullness of the entire UNCOVERED rank≥5 locus, including all its possibly nonrectifiable-looking parts because we just showed it belongs to countably rectifiable charts. Covered rank-five sites are not addressed by this conclusion. In simultaneous curvature-prepared cover, full-six sites cannot be actual (entire unit circle uncovered due full support, prior covered-center radius1 theorem forbids), so that entire L6 also null as obtained previously.

## 6. Unit shadow null and residual contact consequences

If Z⊂R² has H¹(Z)=0, then Z+S¹ has planar outer measure zero. Cover Z by countably balls of radii r_j<1 with arbitrarily small sum of radii (definition of Hausdorff zero measure, rescale covering constants). The unit shadow of each ball lies in annulus centered same point between radii 1−r_j and 1+r_j, of area 4πr_j. Sum and let total→0. This works also unbounded sets via countable covering. Applying to closed Y yields Y+S¹ planar-null (closed here because Y closed and S compact).

Use additionally the globally coordinated residual-core normal form of previous theorem, and if desired simultaneous curvature preparation (not needed for current generic contact conclusion). For every generic x outside its planar-null exception set, if x∈X and h∈I(x), some unit contact lies in H_h∩X. Also remove the finite union of non-density-one points OF each closed H_h (null by Lebesgue density theorem, i.e. those x∈H_h which are not density one), and remove Y+S¹ (null). Thus for almost every x∈X, simultaneously for each h in its support, there is at least one same-hue uncovered unit contact y; and ANY such uncovered same-hue contact has the following:
- y cannot be in Y because x outside Y+S¹;
- whole H_h component at y must be singleton, else the preceding connected-contact sector lemma would make x not density-one H_h, contradict typical x;
- y has no unique support palette (impossible residual); it cannot have exactly two supports, since the preceding exact-two singleton exclusion proved NO uncovered exact-two point has a singleton component in either of its supported hues, using isolated-clopen-neighborhood and Jordan-hole filling.
Hence y∈X with EXACTLY 3 or 4 supports, singleton in the contacting hue. This is a direct all-residual generic reduction, not confined to circular sheet points or high source traces. It does not say those contact sets finite or every residual point typical, nor that y itself is an area-typical point.

For the common-continuum application, previous area-lamination theorem says for almost every uncovered x lying on a nondegenerate connected subset common to a fixed t'≥2 hue supports, every respective whole component is a supported-center circular arc with x interior, unique same-hue unit contact center y uncovered, and all these arc centers coincide (same continuum has infinitely many points) giving common angular subarc. In addition y singleton in each of those hues by density-one at x. Circular-center pressure gives y at least t'+2 support labels because uncovered center and common arc. If t'≥3, y∈Y. Then x∈Y+S¹, a planar-null set. Thus modulo a fixed planar-null exceptional set, NO residual point belongs to a nondegenerate common three-hue support continuum. This is not a claim triple-support locus totally disconnected in all points; isolated triple points, null continua, and all-singleton regions remain possible.

If t'=2, generic common-circular-arc center y has at least4 supports; x outside Y+S¹ makes exactly4. This applies in particular to almost-everywhere exact-two residual sheet centers. To transfer the additional both-missing-hues-actually-occur trace conclusion to a.e such x, cover their shared arc centers by the countably Lipschitz radial anchor charts as in previous theorem, restricting center set to X and exact4 common arc. The exceptional center parameters where Section 4 fails are H¹-null, hence radial-coordinate Lebesgue-null; product with bounded angular interval planar-null, and Lipschitz sheet map sends to planar-null. Remove their union. Thus genuine typical shared-arc centers now EXACT4 with both missing hues actual somewhere on own unit circumference.

## 7. Remaining obstruction

The exact-four local fat trace example already has both missing hues actual (at upper/lower equilateral apices), and so remains compatible. The new theorem sharply excludes exact-five/fuller fat source traces and pushes generic residual contacts into singleton components of uncovered exact-three/four centers. It does not derive a contradiction for these remaining two types. With two missing actual hues an exact-four trace circle has at least a ternary phase system (uncovered pair vs either missing actual hue), so the binary transport maps cannot be applied to it simply by reusing the two-phase proof. No implicit assertion that unions of two exact unit circles cannot be three-colored, or that density-only domains supply an open three-color neighborhood. A qualitatively new global relation would be required for that final branch or a full construction.
