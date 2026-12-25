# Free weak hues from nondegenerate support components, and high-center trace tangent narrowing

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Measure/geometric companion to maximal-open residual-core lamination. These results give unrestricted weak-density constraints and a sharper remaining high-center structure. They do NOT eliminate the residual set, give an ordinary six-coloring, or prove seven necessary.

## 1. Results and dependencies

Assume a finite individually maximal OPEN overlapping family U_i of unit-independent open sets with dense union in the plane, H_i=cl U_i, uncovered X, support palette I(x). For six hues (or general k for the construction), use the independently verified overlapping exact weak support transfer: there is a measurable weak proper partition A_i with precisely the H_i as essential supports, and a conull T_0 on which every exact unit pair has different assigned hue; assigned i lies in H_i after discarding a null set. Ordinary-color equivalence uses the earlier project weak transfer, not a new claim here.

**Free nondegenerate-component theorem.** There is a common conull measurable T, and measurable sets B_i⊂H_i∩T covering T, such that each B_i has NO unit pair on T and contains A_i∩T plus EVERY point of T belonging to a nondegenerate whole H_i component. Thus all these component incidences are freely usable weak hues, simultaneously: arbitrary measurable selection of one available B_i hue at points of T is weak proper, and arbitrary measurable fuzzy mixing on the B_i support has zero angular same-hue energy. We preserve the original H_i as precise essential supports if considering the enlarged support family, or a fuzzy mixture giving positive weight on every B_i. Arbitrary single selections can of course lose some original support.

**At most three in six colors, almost everywhere (prior theorem and new application).** In any conull measurable multi-hue family of pairwise-unit-independent B_1,...,B_6 covering T, at most three hue memberships occur almost everywhere. This does not assume periodicity, positive global spatial density, entropy maximization, or a density rate; the proof uses two center points in an arbitrary positive-measure set and a fixed finite odd walk on two unit circles. Consequently in our maximal-open setting, for almost every x, at most three of its supported H_i components are nondegenerate. A.e residual point with t≥4 supports must have at least t−3 singleton support components.

**Ordinary density-palette extension.** Write D_i for the planar Lebesgue density-one points of B_i. There exists an ordinary set-valued finite-color assignment P(x) of nonempty hue subsets to ALL plane points, with disjoint assigned sets across every exact unit edge, respecting H support, assigning all D_i memberships at each point where any present (and a singleton otherwise). In the six-hue case each actual density-palette has size≤3 everywhere. Complementary density triple sets have strict cross distance>2; more generally sets with union of palettes all six have this exclusion. If union of two density palettes is exactly five, their center distance cannot be √3. These are true density-based pointwise restrictions, not solely interior-support restrictions. We do not infer the earlier OPEN-neighborhood three-color [1,2] theorem for discrete exact circles with density palettes.

**Rectifiable high-center trace narrowing.** Let E be any center-parameter subset of a Lipschitz graph chart, contained in X (in particular the high shared-arc center charts in the previous theorem). At arclength-a.e y of E, let
\[
C(y)=\{i\in I(y): H_i\text{ contains a nondegenerate unit arc centered }y\}.
\]
Every support H_i for i∈C(y) has its ENTIRE limiting approach-direction cone at y contained in the ONE tangent line of the trace graph (possibly just one ray or no approach); in particular each such H_i has planar density zero at y. No relative interior of any such centered arc can include a direction perpendicular to that tangent. At least TWO hues of I(y) lie outside C(y). This allows arc hues occupying completely unrelated angular arcs; common or antipodal angular overlap not required at such a trace-density point. For almost every y of an exact-four shared h,k center trace, C(y) is EXACTLY {h,k}: neither outside support is also a unit-arc center hue. This is a tighter structural target, still compatible with fat zero-dimensional center sets of positive length.

A final explicit one-hue example shows why the free-hue conclusion cannot be casually extended to all singleton-support points: an open independent U can have closure H with strictly positive angular unit-pair energy on ghost singleton components, even after arbitrary open independent maximalization. This is a calibration of the unresolved branch, not a full-cover counterexample.

Main dependencies (previous checked papers): supported unit-circle component countability and reflected-contact planar-null lemma from [residual-core lamination](maximal-open-residual-core-lamination.md); center graph cone charts from [high circular-center pressure](high-circular-center-charts-antipodal-pressure.md); maximal-open connected weak sign and shadow identity; prior [exact two-unit-circle bipartite classification](two-unit-circles-exact-bipartite.md) (any positive center distance≤1+√3 gives a finite odd unit walk); standard Lebesgue density and finite graph compactness. The free-hue construction does not need residual-core normalization or full-plane local finiteness. The tangent theorem does not need weak color transfer.

## 2. Free hues on a common conull domain

For each h let F_h={x∈H_h: its WHOLE H_h connected component is nondegenerate}. This is Borel: same-whole-component relation is closed (components compact diameter≤1, any bounded converging pairs have Hausdorff limiting connected components containing their limits) and component diameter is upper semicontinuous on H_h by compactness, as proved in the earlier residual-core manuscript. Positive diameter is a Borel condition.

For any x∈U_h, open-to-closure exclusion forbids every same-hue unit contact in H_h. For almost every x∈F_h\U_h, the preceding area-lamination theorem says its component is a supported-center circular arc with x an interior arc point and its ONLY same-hue support unit contact the arc center y∈H_h. The proof of that part of the preceding theorem was actually for boundary points generally, not just uncovered X: any x∈F_h\U_h lies on ∂C_h(x); countably many exceptional nondegenerate components had null boundaries, circular endpoints null by center-chart Fubini, reflected unit contacts null by radius-one/radius-two bi-Lipschitz change of area and density-one connected-contact sector. No X assumption was used until concluding the unique center uncovered in residual-core normal form. Thus the same null exceptional set argument applies even when x covered by another hue.

For each h, all centers y∈H_h carrying nondegenerate unit arcs of H_h lie in countably many Lipschitz graph charts, hence form a planar-null set (earlier center-cone theorem). Remove these centers globally, together with all finite-hue null exceptions just described and the original weak typical-set null complement. Use measurable (Borel if desired) null supersets to form conull T⊂T_0. Then
\[
x\in F_h\cap T,\quad y\in H_h\cap T \quad\Longrightarrow\quad |x-y|\ne1.
\]
This is an exact pointwise statement on ONE common conull domain, not an a.e assertion used on arbitrary fixed exceptional circles.

Define
\[
B_h=(A_h\cap T)\cup(F_h\cap T).
\]
Each is measurable, contained in H_h∩T, and the family covers T (original partition does). If two points of B_h are unit-distance, either one is in F_h∩T, contradicting the displayed statement, or both original A_h typical, also impossible. Hence B_h independent on T. Enlarged support family still has exact essential support H_h by original A_h mass and containment in H_h (removing null T complement changes no essential support). For any measurable choices of hues at each T point drawn from B_h membership, every unit pair on T proper; arbitrary null complement assignment yields weak proper coloring. Similarly probabilities supported on these memberships have zero angular energy (for a.e x,θ both endpoints in T; each product same-hue weight zero exactly). Equal mixing across all B memberships preserves the essential supports. This establishes genuine simultaneous freedom, not merely H_h closure membership or density in a local ball.

## 3. Four freely available hues impossible on positive measure

This is a reproof of the measurable membership bound in §6 of [Exact bipartiteness threshold for two unit circles](two-unit-circles-exact-bipartite.md), which also credits OpenAI, [*The Euclidean plane is not five-colorable* (September 23, 2026), Lemma 5.5](https://wcook04.github.io/plectis-atlas/papers/The-Euclidean-plane-is-not-five-colorable-September-23-2026.html#separation-of-binary-centers). The new application is to the simultaneous free hues of §2, yielding a bound on nondegenerate whole support components and a singleton-component count. This elementary argument applies to ANY conull T and measurable sets B_1,...,B_6⊂T covering T, each with no unit pair.

Suppose a fixed four-set of hues J had R=∩_{h∈J}B_h of positive planar measure. Replace R by its intersection with a bounded disk of positive measure, so finite measure. By L¹ translation continuity of its indicator,
\[
|R\cap(R-v)|=|R|-\tfrac12\|1_R(\cdot+v)-1_R\|_1>0
\]
for all sufficiently small vectors v. Choose a nonzero such v with |v|<1 (any sufficiently small positive distance suffices).

Use the independently checked exact two-unit-circle theorem: union S(0,1)∪S(v,1) of distinct unit circles at such distance is not bipartite, in fact contains a FINITE odd unit closed walk (classification extends through distance 1+√3, only small-distance branch needed). Fix its finitely many vertices w_1,...,w_n. Every w_j is unit distance from at least one of 0,v by construction. Choose y∈R∩(R−v) such that all y+w_j∈T. Existence: the set of translations violating some one vertex is the translate of the planar-null complement of T, finite union null; it cannot exhaust positive-measure overlap R∩(R−v). Centers y,y+v are already in R⊂T. No assumption that a fixed circle avoids all exceptional points.

Each translated vertex is a unit neighbor to a center that belongs to ALL four B_h with h∈J. Since each B_h independent on T, that vertex cannot belong to any of those four. Thus it is covered by one or both of the other two B hues only. Choose one at each of finitely many vertices; every unit edge has different chosen hue by independence. This would two-color the fixed odd walk, contradiction.

There are finitely many four-sets, so almost everywhere the total number of B_i memberships is≤3. In particular the simultaneous free-component theorem yields at most three nondegenerate supporting whole components a.e in ANY individually maximal six-hue dense-open cover. If |I(x)|=t≥4 at such a generic point, at least t−3 of its supporting components are singleton. No stationarity, ground-state minimization or quantitative lower bound needed; arbitrarily small positive area R suffices via translation overlap, circumventing a density-rate-vs-odd-cycle-length issue. The earlier quantitative entropy/four-support pressure used different global bounds; this exact zero-energy statement is local in measure and yields the structural singleton restriction.

## 4. Density-palette ordinary extension and distance restrictions

Let D_i be the ordinary Lebesgue density-one points of measurable B_i. As B_i contained in closed H_i, D_i⊂H_i. Define D(x)={i:x∈D_i}. For every x, if |D(x)|≥4, the intersection of those four B_i has density one at x (finite union of vanishing deficits), hence positive measure, contradicting Section 3. Thus |D(x)|≤3 at ALL x. Standard Lebesgue density theorem also gives D nonempty a.e since B cover conull T.

Construct an ordinary assignment P(x) with nonempty subsets of I(x), fixing P(x)=D(x) when that set nonempty, otherwise a singleton chosen from I(x), such that unit adjacent P sets are disjoint. For every finite set of plane points impose their pairwise unit constraints. Choose a small translation t so all fixed density memberships are satisfied by translated points in B_i: each required (x,i) condition fails on o(ε²) of B(0,ε) as x density one of B_i, so a finite union of such failures leaves positive measure for sufficiently small ε. Also require every translated point in T (avoid finitely many null translates). By closedness of H and finite hues, sufficiently small translations cannot introduce at any chosen point a support hue outside its I(x). Thus for each prescribed-density point assign its fixed D(x); at all others choose one of the B_i covering the translated point. Each assigned hue is indeed allowed by I(x). If any unit adjacent chosen points shared a label, their translates would both lie in that B_i, contradiction. This proves every finite set of constraints satisfiable. Standard compactness for finite discrete state spaces over the plane gives an ordinary global set-valued assignment P with the asserted fixed density memberships and support respecting. No measurability of this all-point extension claimed or needed for the following finite constraints.

If A⊂D(x), B⊂D(y) and A∪B=[6], then |x−y|>2. Otherwise (including coincidence and tangency) the unit circles about x,y have a common point z; P(z) must avoid all of A∪B, impossible. In particular complementary free density triple sets have this strict cross gap (earlier result had open INTERIOR-support triples, a distinct situation).

If A∪B=[6]\{j} with five hues, then |x−y|≠√3: at that center distance the two unit circles meet in two distinct points separated by exactly one (chord length 2√(1−3/4)=1). Each of their P palettes must be singleton {j}, contradiction. This provides a distance restriction even for overlapping density triples whose union five. For a single fixed density palette its shared-hue points also avoid distance one directly. We do NOT apply the prior continuous-circle-map [1,2] three-hue theorem to arbitrary discrete exact circles; deriving stronger same-triple restrictions on these genuine density sets remains a separate problem.

## 5. Rectifiable arc-center traces: narrowing to one tangent line

This section only requires maximal open overlap geometry. Let a Lipschitz graph y(a)=a n_0+b(a)τ_0 (translation of origin immaterial), with b defined on a bounded parameter domain and extended Lipschitz to a closed bounded interval. Work with E_0, the Borel set of parameters of the extended graph whose images belong to X. The exceptional parameter sets constructed on this entire graph are null, hence the conclusion applies also to any subset of its uncovered trace, without a measurability requirement on that subset. The graph map is bi-Lipschitz, so one-dimensional parameter null sets map to H¹-null sets. At a.e parameter, the extension b differentiable, and the displayed graph derivative V=n_0+b'(a)τ_0 is nonzero.

For each hue h and each fixed angular anchor menu choice (radial unit n, half-width 0<β≤π/6), define the subset of E_0 on which y(a)∈H_h and the complete anchor arc y(a)+e_n([-β,β]) lies in H_h. These are closed relative parameter conditions (countable dense angle tests suffice). A countable menu of rational directions and positive widths covers all points y(a) that are supported centers of any nondegenerate unit arc, and can select anchors within any desired interior portion of such an arc. Remove parameter-null exceptions so that at any remaining point belonging to any such menu subset, it is a one-dimensional density-one point of that subset (countably many Lebesgue density applications) and graph derivative exists.

Fix remaining a=a_0 and one such hue/anchor. First record the same strict cone exclusion around EVERY selected anchor center y': no z∈H_h sufficiently close to y' may have displacement d=z−y' with
\[
0<|d|<\sin\beta/2,\qquad |d\cdot n|\le (\tan\beta/2)|d\cdot Jn|.
\tag{4}
\]
Indeed the two anchor endpoint dot products with d have opposite strict signs of magnitudes≥sinβ|d|/4. Their squared distances to z minus one, |d|²−2u_±·d, strictly straddle by radius condition, contradict connected weak sign on that anchor arc. This uses every support z, not merely other centers.

The tangent vector V satisfies V·n≠0. Otherwise nearby distinct center parameters in the same anchor subset (available by density-one) give difference directions approaching ±V, perpendicular to n, violating (4). Now suppose z_m∈H_h, z_m≠y=y(a_0), z_m→y, set r_m=|z_m−y|→0, and after subsequence normalized directions converge to unit u. If u not parallel V, put λ=(u·n)/(V·n). Density-one of the fixed anchor parameter subset ensures points a_m' in that subset with
\[
a'_m=a_0+\lambda r_m+o(r_m).
\]
Justification: for any fixed λ and ε>0, a missing interval of radius ε r_m about a_0+λ r_m would be a missing fraction bounded below in the interval of radius (|λ|+ε+1)r_m about a_0, contrary density one. Hence distance to subset is o(r_m); choose near-minimizers. By differentiability,
\[
y(a'_m)=y+\lambda r_m V+o(r_m),\qquad
z_m-y(a'_m)=r_m(u-\lambda V)+o(r_m).
\]
The leading difference is nonzero (u not parallel V) and perpendicular to n, so for large m (4) excludes z_m from H_h around this other anchor center, contradiction. Thus every approach direction u lies on the line span(V). Compactness of the direction circle implies for every angular aperture ε>0, all sufficiently close H_h points different from y lie within ε of the two tangent rays: otherwise a violating sequence has a direction limit off them. Consequently the planar density of H_h at y is zero, bounded by arbitrarily small angular fraction of shrinking disks. This is stronger than saying the center set itself is area-null.

The argument was for any hue with any supported anchor at the generic parameter, so holds simultaneously for every hue in C(y). In addition no centered arc of one of these hues can have direction perpendicular to V in its interior. If it did, choose a menu anchor n arbitrarily close to that perpendicular direction and with fixed positive small half-width fully within the arc. As above nearby density center differences tend to ±V; for sufficiently close n perpendicular to V they fall inside the strict cone (4), contradiction. More explicitly choose first a small interior angular interval about the perpendicular direction, then a smaller β>0 and rational n with |V·n|/|V·Jn|<tanβ/2. The countable menu permits such selection.

## 6. At least two outside arc-center hues on such traces

At a generic uncovered y as in Section 5, all H_i with i∈C(y) avoid two fixed positive-width open opposite sectors about ±normal to the ONE trace tangent line for sufficiently small radii (finite set of hues, take common aperture and radius). Hues outside I(y) absent on a neighborhood by finite closedness. If no hue remains outside C(y) but in I(y), dense union contradicted in those sectors. If exactly one hue l remains, dense union and regular-open identity force BOTH sectors wholly actual U_l. Their closures of smaller closed subsectors joined at vertex y form one connected subset C⊂H_l. If y not actual l, maximal shadow identity gives a unit support contact z∈H_l. Choose opposite rays in the subsectors not perpendicular to z−y; nearby opposite points y±ru strictly straddle distances to z by squared-distance formula r²∓2r(z−y)·u. This contradicts connected weak sign on C. Thus y actual l, contrary uncovered. Therefore
\[
|I(y)\setminus C(y)|\ge2
\]
at a.e trace point. This extends the earlier common-arc/antipodal-arc pressure along such center-density traces to unrelated angular arc families, because all the corresponding support approach cones narrow to the same trace tangent.

In particular if E is a high trace of exact-four points with common h,k unit arc and centers supporting both, then C(y) contains h,k. The two-outside bound forces C(y)={h,k} at H¹-a.e trace point. A third arc-centered support hue cannot occur on any positive-H¹ subset of this exact-four trace; density analysis would apply there. Furthermore H_h and H_k density zero at each such generic center, with all approach directions tangent. This explains the thin radial cusps in the explicit local positive-area fat-sheet fixture. It does not force E null; other two support hues can occupy the remaining local directions, as that fixture precisely realizes.

## 7. Calibration: positive angular ghost energy of singleton components is genuinely possible in one hue

We record why extending the free-hue theorem to every H support component is invalid outright. This is not a six-hue dense-cover model.

Pick two small open disks D_0=B(0,r), D_1=B((1,0),r) with r=1/100, each diameter<1. Use normalized circle direction measure σ. Their initial directed pair energy
\[
e_0=\int_{D_0}\int 1_{D_1}(x+u)\,d\sigma(u)\,dx
\]
is strictly positive; for |x|<r/4 and u=e^{iθ} with |θ|<r/4, x+u lies in D_1 by triangle inequality and |u−(1,0)|≤|θ|. Thus e_0≥area(B(0,r/4)) times normalized angle length r/2, namely r³/64.

Enumerate all rational open balls W whose closures lie in one of the two patches, each basis ball once. At its finite stage, consider the finitely many closed disks previously added in the opposite patch, of centers q_j and positive radii ε_j<1. Their closed unit shadows are the closed annuli
\[
L_j=\{p:||p-q_j|-1|\le\epsilon_j\}
\]
of area exactly 4π ε_j. If W has nonempty open part outside their finite union, add an open disk whose CLOSURE is contained in that part; choose its radius as small as needed, positive, so total sum of 4π ε_j over all stages is <e_0/4 (e.g. stage-index summable caps). If no such part, skip that stage. Let U be union of all added open disks. Within either patch diameter<1; across patches, the later disk was chosen with closure outside the opposite earlier closed-shadow annulus, so no pair between disks can have distance exactly one by reverse triangle inequality. Hence U is genuinely open independent globally.

Let R_0 be D_0 minus the union of all closed annuli from opposite-patch added disks, and R_1 symmetrically. Both measurable, and each lies in H=cl U: for x in R_i and any rational basis neighborhood W about x with closure inside D_i, at its enumerated stage x outside all previous opposite closed annuli, so open safe part nonempty and a disk was added inside W. Thus every such neighborhood hits U. This argument needs no choice of a density point or convergence rate; using CLOSED annuli ensures each finite safe part open.

The total planar measure discarded from the two disks at most the total sum of shadow areas, <e_0/4. Their directed unit energy satisfies
\[
\int_{R_0}\int 1_{R_1}(x+u)d\sigma(u)dx
\ge e_0-|D_0\setminus R_0|-|D_1\setminus R_1|>3e_0/4>0.
\]
First error bounded by removed root area, second by removed target area via Fubini and translation invariance, with σ probability. Since R_0,R_1⊂H, closed H has positive actual angular same-hue pair energy. No actual U-to-H unit pairs, so these are ghost contacts.

For almost every pair counted in this positive energy, both endpoints are Lebesgue density-one points of H (non-density subset of H null, fixed-direction translations and Fubini remove exceptional pairs). The connected-contact sector lemma from previous residual-core paper then forces BOTH whole H components at endpoints to be singleton: a nondegenerate component containing one endpoint would give a positive-area open sector excluding H near the other, contrary density one. Thus singleton-to-singleton ghost energy can be positive, unlike the nondegenerate-arc free-hue branch. The same obstruction persists after ANY independently maximal open enlargement of U: H enlarges, positive energy remains, and density-one H points remain density-one in the larger closure, forcing singleton contacts and no actual membership there. This is an exact obstruction to declaring all closed support ghost points freely available solely from individual open independence or maximality. It does not show such energy compatible with a globally dense six-hue family.

## 8. Remaining gap

The positive-area exact-two ghost sheet from the companion local fixture necessarily has two genuine free weak hues; their sole generic center contacts lie on a null trace. This is fully compatible with the at-most-three theorem. Five- and six-support residual loci must, a.e, have at least two/three singleton components respectively, and at H¹-a.e high-center trace points the arc-centered hues approach only along trace tangent, with at least two non-arc-center support hues. These are concrete new constraints, but neither rules out the local fat trace nor forces a global contradiction. To close the plane problem we still need a global density interaction beyond these palette and component constraints, or a wholly different construction/proof. No inference of open three-hue regression from density-only near-circle conditions has been made.
