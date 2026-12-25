# Density arc palettes, global anchor packing, and length-null wholly uncovered circle centers

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Supporting geometry/measure companion to the maximal-open residual-core and free-hue rectifiable-trace manuscripts. The most useful new consequence is that the centers of wholly uncovered unit circumferences have ZERO one-dimensional Hausdorff measure in the jointly prepared cover. Exact full-60° whole-component packing also gives a local finiteness conclusion for that maximal-length class only. No general high-locus null assertion, no full-plane six-coloring or impossibility proof.

## 1. Assumptions and main results

Use individually maximal open overlapping six-hue unit-independent sets U_i with dense union O, H_i=cl U_i, X=R²\O, I(y)={i:y∈H_i}. Use previous exact closure-respecting weak transfer and free nondegenerate-component theorem to obtain conull T and measurable unit-independent B_i⊂H_i covering T, containing on T all points belonging to a nondegenerate whole H_i component, and density-one sets D_i. The previous ordinary density-palette extension assigns every D_i hue simultaneously wherever present, with disjoint assigned sets across exact unit edges.

1. **Actual and density arc transfer along any Lipschitz graph trace.** On arclength-a.e center y in any measurable subset of a Lipschitz graph, for every hue i, every nondegenerate angular support arc on S(y,1) whose center y is NOT in H_i is angular-a.e actual U_i on that arc. Also at every relative interior angular support point (of any hue) on S(y,1) except the two directions perpendicular to the trace tangent, that hue is genuinely in D_i (a density-one free hue). Thus generic angular support palettes on such circles are ordinary pointwise density multicols, not just relative-category support data. If y∈X, there are at most FOUR distinct hues which have any nondegenerate angular support arc on its circumference, by earlier rectifiable tangent trace pressure (at least two I(y) hues not arc-centered) and the number 6−|I(y)| of missing hues. Missing-center arc hues actually appear on circle.

2. **Global length-zero circle-center theorem.** The closed set
\[
F=\{y\in X:S(y,1)\subset X\}
\]
has H¹(F)=0. In particular uncovered full-six-support locus H_1∩...∩H_6∩X is length-null. In the jointly normalized cover also satisfying global curvature quantization's covered-center integer-circle property, any wholly uncovered unit circumference has its center in X. Hence the ENTIRE set of centers of wholly uncovered unit circles is length-null in that prepared cover, and so is its entire full-six-support locus L_6. Do not infer L_6 empty or other high-support loci null. For H¹-a.e exact-two fat-sheet high center trace from preceding theorem, at least one unit neighbor is ACTUALLY covered, necessarily by a missing-at-center hue; such a source is not full-six. This does not eliminate exact-four/five traces or require covered contacts in the same hue.

3. **Global same-anchor packing across density charts.** Fix hue h and anchor interval of unit directions e_n(t), |t|≤β, 0<β≤π/6, about n. Consider any family of small center charts in which y∈H_h and the entire shifted anchor arc is contained in H_h. On H¹-a.e center of each chart, ALL interior anchor points are h density-free (D_h). For any two such generic centers, even from different charts, put d=z−y, τ=Jn, L=2sinβ. If distinct, |d|≠1; moreover
\[
\begin{array}{ll}
|d|<1:& (d\cdot n)^2+(|d\cdot\tau|+L)^2\le1,\\
|d|>1:& (d\cdot n)^2+\max(0,|d\cdot\tau|-L)^2\ge1.
\end{array}
\]
Thus all near pairs have gap ≤ρ_0=√(1−L²)<1. If β>arcsin(√3/4), then ρ_0<1/2, and near relation is an equivalence, giving locally finite center clusters of diameter≤ρ_0, distinct clusters with every cross distance>1 (closure gap≥1). Exactly at β=π/6 these generic full-anchor centers are one-separated strictly. This is a global pair restriction, not a claim that all possible supported arcs are long.

4. **Exact maximal-length component packing without any measure qualification.** For fixed hue h, distinct WHOLE H_h components which are unit-circle arcs of angular length EXACTLY π/3 and have their respective centers in H_h cannot have center distance<1/2 and oriented arc-midpoint direction angular difference≤π/6. Hence such maximal-length components form a locally finite (center,orientation) family globally, e.g. at most 12(ceil(8R)+2)^2 with centers in a disk of radius R. This does not bound the count of shorter circular components; our earlier fat trace models exploit genuinely short arcs.

Dependencies: [free-hue rectifiable-trace theorem](measure-free-hues-and-rectifiable-center-trace.md), [residual-core lamination](maximal-open-residual-core-lamination.md), [high circular-center charts](high-circular-center-charts-antipodal-pressure.md); previous rectifiable-boundary and nondegenerate Hausdorff accumulation theorem (countably many exceptional nondegenerate components, null uncovered/nonactual boundary exceptions), free-hue and high-center tangent trace theorem, closed support center graph charts, Baire irrational-circle/full-support-center theorem (at least five supported arc hues on any wholly uncovered unit circumference), and global curvature normal form if using prepared-cover enhancement. We give exact new mapping, length-null and endpoint algebra below.

## 2. Angular support transfer along measurable graph traces

Write graph parametrization y(a)=a n_0+b(a)Jn_0 on a bounded interval with b Lipschitz (extend from compact chart projection by ordinary Lipschitz extension). Restrict parameter to any measurable subset E in that interval. This parametrization is bi-Lipschitz, so Lebesgue-a.e parameter equals H¹-a.e graph center. At a.e a, V(a)=n_0+b'(a)Jn_0 exists and is nonzero. Write
\[
G(a,t)=y(a)+e(t)
\]
for angular t in a bounded interval, modulo 2π as needed. G Lipschitz; at differentiability parameters a its planar derivative has columns V(a),Je(t), so Jacobian magnitude |V(a)·e(t)|. At a.e (a,t) this is nonzero because each nonzero V has just two perpendicular angular directions. The area formula for a Lipschitz map from planar parameter domain thus gives: for any planar-null measurable N, its preimage under G is parameter-null after ignoring the Jacobian-zero locus. Indeed ∫_{G^{-1}(N)} |Jac G|=∫_N multiplicity=0. Consequently for a.e a, angular-a.e t avoids that N. This DOES NOT require any global bi-Lipschitz inverse for this arbitrary graph and angular range; tangency may make G noninjective.

For each hue i, the previous macroscopic component/countability theorem yields a countable family of exceptional nondegenerate whole H_i components, outside of which every nondegenerate component is a compact unit-circle arc with its center in H_i. Those exceptional components have finite H¹ boundary from the maximal-open rectifiable-boundary theorem, so their boundary union N_i is planar-null. If an actual support subarc on S(y,1) belongs to H_i with y∉H_i, its containing whole component nondegenerate cannot be a nonexceptional supported-center circular component: its own circle would have to coincide with S(y,1), since two circles share at most two points unless equal, making y∈H_i. Thus the component is exceptional. Each nonactual point of that arc lies on the component boundary (an interior point would belong to int H_i=U_i), hence in N_i.

Apply preceding area-formula preimage to these finitely many N_i and Fubini. At a.e graph center a and for every such missing-center hue arc, angular-a.e point of it lies in U_i. We have removed null sets simultaneously in all angles and all finitely many hues; not an uncountable union over candidate arcs. In fact actual points are relatively dense open in that arc, since actual membership is open and angular complement null. This does not assert all points actual, including endpoints.

We next strengthen to density-free membership on interiors of ALL support arcs, missing-center or not.

## 3. Density-one image lemma, without injectivity

Let G be Lipschitz near p∈R² and differentiable at p with invertible derivative A. If measurable Q has planar density one at p, then G(Q) has outer-density one at G(p) (and hence ordinary density one for any measurable superset). We include proof because local bi-Lipschitzness need not hold for a general graph derivative.

Uniform differentiability means G(p+h)=G(p)+Ah+o(r) uniformly for |h|≤r. Write μ>0 for the least singular value of A. For sufficiently small r, every point z with |z−G(p)|≤μ r/2 belongs to G(cl B(p,r)): use the continuous self map on cl B(0,r)
\[
h\longmapsto A^{-1}\big(z-G(p)-[G(p+h)-G(p)-Ah]\big).
\]
Its norm≤r/2+o(r)<r, so Brouwer fixed-point theorem gives h with G(p+h)=z. (Only the elementary local surjectivity consequence of differentiability with invertible derivative is used.) The image of cl B(p,r)\Q has outer area at most a constant times Lipschitz constant squared times its area, which is o(r²) by density one. Every point in B(G(p),μr/2) not in G(Q) lies in that excluded image. Thus the missing area is o(r²), proving asserted density in all sufficiently small radii. One can use Borel sets throughout; outer area avoids any subtle image measurability issue.

For every hue i and every rational angular closed interval J inside a full angular period (countably many charts cover the wrap), consider the measurable parameter subset
\[
E_{i,J}=\{a\in E:G(a,t)\in H_i\ \text{for all }t\in J\}.
\]
Closed support condition is a countable dense-angle intersection, hence Borel relative to E (Lebesgue measurable suffices). Discard parameter-null failures of one-dimensional density theorem for membership in any such countable subset, and nondifferentiability parameters. For any remaining a and any point x=G(a,t) in relative interior of a supported angular subarc, choose J with t interior lying wholly in subarc. The parameter (a,t) is planar density-one of E_{i,J}×J. If V(a)·e(t)≠0, the image lemma gives density one at x of its sheet. Every point in the sheet belongs to a nondegenerate H_i whole component because its entire connected nondegenerate anchor arc supported. The free-hue theorem gives B_i covering that nondegenerate-component set except a planar-null complement of T; hence x is density-one of B_i, i.e. in D_i. This is true for EVERY such t at generic a except the two perpendicular directions, because density conditions were imposed on countably many J, not a new null set per angle. The ordinary density-palette extension therefore assigns all these supported arc labels simultaneously at x.

For an uncovered generic trace center y with t=|I(y)|, its arc-support hue set comprises those C(y) supported at center and some of the at most 6−t missing labels. Previous rectifiable trace pressure gives |C(y)|≤t−2. Thus total number of hues with any nondegenerate angular support arc is≤4, and every missing-center one among them actually occurs on at least that arc (angular-a.e as above). This is a global angular restriction at generic trace centers, not only a fixed local polar patch. The nowhere-dense angular exceptions need not be angular-null; the statement counts arc-support hues, not every isolated angular support label.

## 4. Length-null centers of wholly uncovered unit circles

The set F of y∈X with their entirety S(y,1)⊂X is closed: X closed and circle containment equivalent to y+e(t)∈X for every t in a fixed countable dense angular set, all closed conditions.

For every y∈F, the earlier Baire irrational-circle theorem says at least FIVE hues have a nondegenerate support subarc on S(y,1) (proved for six-hue regular-open dense cover and wholly uncovered circumference, not restricted to full centers). No point in X can have only one support hue, because finite closed supports cover plane and a unique support would fill a neighborhood via regular openness. Thus t=|I(y)|≥2. Among the ≥5 arc-support hues at most 6−t are missing from the center; hence at least t−1≥1 ARC-centered hue actually belongs I(y). In particular each y∈F lies in at least one of the countably many Lipschitz center graph charts from the anchor-center theorem (supported center with a nondegenerate supported unit arc). Restrict each compact chart to F, a measurable subset.

At H¹-a.e point of that trace the earlier tangent-pressure theorem gives at most t−2 ARC-centered hues, contradiction to t−1. Equivalently Section 3 gives at most four total arc-support hues at generic uncovered trace points, contradicting ≥5. Thus F has zero H¹ measure on each chart; countably many cover all F, so H¹(F)=0. This is stronger than a planar-null set or merely purely unrectifiable: it is here covered by countably rectifiable center charts and has zero length on each.

An uncovered full-six-support point y necessarily belongs to F: any point of its unit circumference cannot lie in any U_i, because y∈H_i for EVERY hue and open-to-closure unit pairs forbidden. Hence uncovered L_6 length-null in any individually maximal dense-cover family. If the stronger simultaneously prepared cover of earlier global curvature quantization is used, every covered center has unit circumference meeting O relatively densely (its radius-one case of integer circle property). Thus no wholly uncovered S(y,1) can have a covered center at all. Its entire full-six-support locus is then uncovered and length-null, and entire set of centers of wholly uncovered unit circles equals F and is length-null. This applies to that particular existence normal form, not every maximal cover.

Consequently on H¹-a.e high trace source centers of the exact-two residual lamination, some actual open hue occurs at at least one unit neighbor (indeed a small angular interval), necessarily missing from I(y). Full-six source centers contribute zero H¹ there. The fat local exact-four fixture is consistent: its vertical/apex neighborhoods supply actual missing-hue points on the unit circle. No conclusion that every supported hue at a high trace center has an actual/covered contact (the residual-core condition only planar-a.e), nor that these length-null centers are countable or absent.

## 5. Global same-anchor density packing

Fix hue h, radial n, τ=Jn, and anchor half-width 0<β≤π/6. Let E_* be any union of countably many of the small Lipschitz graph center sets for this fixed anchor, every center y supported h and full closed anchored unit arc in H_h. Retain generic H¹-a.e centers in each chart giving Section 3 density-free points. For these density centers, the trace tangent V cannot be perpendicular to ANY direction in the relative INTERIOR of their anchor, by the earlier tangent-narrowing theorem's cone argument (choose a smaller anchor around that direction, or use the same fixed anchor subset and neighboring density centers). Indeed nearby center differences approach V; if perpendicular to an interior direction, its surrounding anchor cone would exclude the other anchor centers. No assumption that center y is uncovered needed for this cone argument. Hence every interior anchor point y+e_n(t), |t|<β, is in D_h, by Section 3; alternatively near-angular charts give inverse-Lipschitz density transfer wherever their cone applies.

Take ANY two such generic centers y,z, even across distant/different chart pieces, and d=z−y. Every pair of their interior anchor points avoids exact unit distance because D_h independent. For same-angle points the displacement is d, so |d|≠1. Using opposite angles t,−t gives difference vector
\[
d+e_n(t)-e_n(-t)=d+2\sin t\,\tau,
\]
sweeping d+λτ, |λ|<L=2sinβ. Norm cannot equal one on this connected interval of λ. If |d|<1, all these norms<1; taking endpoint limits, maximum on closed interval gives
\[
(d\cdot n)^2+(|d\cdot\tau|+L)^2\le1.
\]
Thus |d|²≤1−L², the gap cap ρ_0=√(1−L²). If |d|>1, all norms>1; their closed-interval minimum gives
\[
(d\cdot n)^2+\max(0,|d\cdot\tau|-L)^2\ge1.
\]
Non-strict endpoints intentional since endpoint anchor density membership not assumed.

If β>arcsin(√3/4), then ρ_0<1/2. The relation |y−z|≤ρ_0 is reflexive symmetric and transitive among retained centers: two near links imply third distance≤2ρ_0<1, thus≤ρ_0 by gap (or zero). Every cluster diameter≤ρ_0; distinct clusters have every cross distance>1, closure gap≥1. Local finiteness of clusters follows by choosing one representative within bounded window from each cluster meeting it, representatives pairwise >1-separated. For β=π/6, ρ_0=0 so retained centers pairwise >1-separated. This theorem only concerns centers with specified common LONG anchor, not arbitrary arcs whose widths can be arbitrarily small. No packing estimate on all high centers follows.

## 6. Full-length whole arcs: exact measure-independent geometric packing

Fix hue h in any such maximal open cover; use the connected weak cross-sign lemma: for two connected subsets C,D of H_h, all cross distances are weak ≤1 or all weak ≥1. For completeness if strict opposite cross pairs exist, define relative open disjoint subsets of C of points having some distance<1 to D and some distance>1 to D (disjoint by connected weak sign for D). Connectedness of C gives x_0 with all its distances to D equal one. Choose x_-,x_+ with strict lower and upper contact respectively. For every z∈D we have |x_-−z|≤1, |x_+−z|≥1, and cannot both be strict by weak sign for C. Hence D⊂S(x_0,1)∩(S(x_-,1)∪S(x_+,1)), finite since x_±≠x_0. This contradicts nondegenerate connected D; for singleton D original sign directly. This is the previously proved general sign argument.

Let C_0,C_1 be distinct WHOLE H_h components that are compact unit-circle arcs of angular length exactly π/3, with centers y,z∈H_h (supported centers). Denote by their orientation the unit radial midpoint direction of each arc, unique because width<π, measured modulo 2π. Suppose center distance |d|=|z−y|<1/2 and orientation angular difference≤π/6 (shortest modulo 2π). Their direction intervals have a common subinterval of width≥π/6. Thus at matching common directions the cross pair of arc points has distance |d|<1. Connected weak cross sign forces ALL cross distances between C_0,C_1≤1. If d=0, common direction arcs intersect and are same component, contradiction; so d≠0.

By connected weak sign applied to z vs C_0 and y vs C_1, each center's distances to the other's entire arc are either all near (≤1) or all far (≥1). They cannot both be far: for each common direction u, far gives |d−u|≥1 and |d+u|≥1, hence |d·u|≤|d|²/2. Choose two common directions separated π/6; for any nonzero d the maximum of its absolute projections onto these directions is at least |d|sin(π/12) (elementary two-direction/bisector computation, minimum attained transverse bisector). This would imply |d|≥2sin(π/12)>1/2, contradiction. So at least one center near the other's arc. Reorder to make z near C_0. Reflect if necessary to make signed orientation change α from C_0 to C_1 nonnegative, 0≤α≤π/6. Both reorder and reflection preserve the cross-diameter and near statements.

Translate y to 0; take bisector orthonormal frame (m,Jm) of the two radial midpoint directions. Write s=sin(α/2), c=cos(α/2), c_0=√3/2. Then n_0=c m−s Jm, n_1=c m+s Jm. The endpoint chord of each full length-60° unit arc has length EXACTLY one, chord midpoint y+c_0 n_0 or z+c_0 n_1, half-chord directions ±J n_0/2 or ±J n_1/2. Put
\[
d=Dm+T Jm,\quad w=d+c_0(n_1-n_0)=Dm+W Jm,\quad W=T+\sqrt3 s.
\]
The two opposite-endpoint cross displacements are w±c Jm (because (J n_1+J n_0)/2=c Jm). Both have norm≤1 by previously established full cross sign. Taking larger square gives
\[
D^2+W^2+2c|W|\le s^2. \tag{5}
\]
If α=0, then s=0 and W=T, so d=0, already contradiction. Suppose α>0, so s>0.

The upper first-arc endpoint B=c_0 n_0+J n_0/2 in this frame has coordinates k m+l Jm where
\[
k=c_0 c+s/2,\qquad l=c/2-c_0s.
\]
Because z=d is near the whole C_0, |d−B|≤1. Squaring with |B|=1 gives
\[
L_0:=kD+lT-(D^2+T^2)/2\ge0. \tag{6}
\]
(We use just this one endpoint consequence, not an unproved relation for both.) Substitute T=W−√3s. At the particular (D,W)=(s,0), the expression L_0 equals zero: k s−√3 l s=2s² and (s²+3s²)/2=2s². Subtract its value there to obtain the exact identity
\[
L_0=-(s-D)\big(k-(D+s)/2\big)+m_0W-W^2/2,
\quad m_0=c/2+c_0 s. \tag{7}
\]
From (5), |D|≤s. If W≠0 then D+s>0 and
\[
(s-D)(s+D)\ge 2c|W|+W^2,
\quad s-D\ge(c/s)|W|.
\]
Also k−(D+s)/2≥k−s=c_0 c−s/2>0. Since α≤π/6<π/3, one has strictly
\[
(k-s)c/s>m_0
\]
by direct algebra: difference positivity is equivalent to c_0(c²−s²)>cs, i.e. √3 cosα>sinα. Use W≤|W| in (7) to get
\[
L_0\le -[(k-s)c/s-m_0]|W|-W^2/2<0,
\]
contradicting (6). Hence W=0. Then (7) and positivity of k−(D+s)/2 force D=s exactly.

In this equality case the arcs SHARE THEIR UPPER ENDPOINT. Indeed their upper endpoints differ by w+(J n_1−J n_0)/2, with w=s m and J(n_1−n_0)/2=−s m, so difference zero. Distinct whole connected components of the same closed H_h cannot intersect. This final contradiction proves the claimed exclusion. All equalities were allowed in weak near/cross distances; no hidden strict endpoint margin needed, and the extremal equality itself eliminated precisely by component shared endpoint.

For quantitative local finiteness, cover the center disk of radius R by square grid cells of side1/4 (diameter √2/4<1/2), at most (ceil(8R)+2)^2 cells in its bounding square. Partition orientation circle into twelve half-open intervals of widthπ/6. At most one such whole full-length component per pair of spatial and angular cells by proved exclusion, giving bound. In particular countably many globally. No density-center assumption, though center support required; an isolated geometric unit arc whose center not in H_h is outside the lemma. Shorter components, or lengths tending to π/3 from below, are not eliminated by this exact equality argument. The angular length of any circular component is at most π/3 by diameter≤1, so this is specifically the sharp maximal-length class.

## 7. Scope and remaining gap

The new H¹-null F result is a global restriction on prepared full-six and other wholly-uncovered-circle centers, following from distinct category and trace-measure mechanisms. Generic fat exact-two source traces must not be wholly surrounded by uncovered unit circle; their missing hues can occur actually, as our exact local fat fixture demonstrates. No argument yet prevents positive-length exact4/5 traces carrying small shared arcs and some missing-color actual rim patches.

The density-anchor and full-length packing results show global cross-chart restrictions and genuine local finiteness for maximal angular components, but the original a.e residual circular-component theorem allows arbitrarily short components and fat center chart parameter sets. Consequently neither longer-anchor clusters nor full-length discreteness converts the entire residual into a countable/null set or a locally finite map. Prior support/density and curvature results remain necessary. No numerical or unproved same-triple density-to-open transfer used here.
