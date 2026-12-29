# Independent Cold2 audit: five-column uniform rank-three torus covering and density-one even reserve (30 December Beijing)

AI-assisted independent mathematical review (GPT-6.2 Astra Ultra), 30 December 2026 (Beijing). Not peer reviewed.

## 0. Verdict and scope

**PASS**, independently reconstructed before opening Cold1. The general-position integer-matrix theorem in `uniform-five-column-rank-three-cover-density-one-complete.md` is valid with its explicitly named external high-width flatness input. The complete elementary width-3/4 cases, in particular the hard planar triangle and both four-positive profiles, have exact closed-endpoint proofs. All table formulas and width thresholds checked by hand; no numerical sample needed or used. The application is through the genuine actual even-row reserve, not through an invented saturated relation system. In the scoped minimum non-P/non-W genuine density-four actual-index-one residual, it rules out density-one inclusion-maximal mixed-deficient cores, which with the old density-two result means that in the no-full-span-binary-basis branch every such surviving core has density ≤0, surplus ≥4 and binary torsion rank ≥5. It does not resolve all density-four menus or the plane.

## 1. External input and exact lattice/target setup

I checked the primary source Averkov–Langfeld, *Homometry and direct-sum decompositions of lattice-convex sets*, arXiv:1412.7676v2 (12 May 2016), https://arxiv.org/html/1412.7676, §4 HTML lines 388–394. The definition takes the supremum of width over full-dimensional compact convex sets whose interiors avoid the full-rank lattice. Theorem 4.3, credited to Hurkens (1990), gives the exact planar value 1+2/√3. The required strict bound is exact: 2/√3<7/6 since 4/3<49/36. Thus 1+2/√3<13/6. A failed translate-cover gives a translate missing the CLOSED lattice and hence the interior condition. No symmetry required of planar slices and no conversion from covering-density rather than width. A primitive integer covector can be chosen by division of any nonprimitive covector, and completed to a unimodular basis. Every direction argument in the planar reductions takes place relative to the full Z² target lattice; the generating sublattice of the available columns is irrelevant.

I also independently checked Wang–Xue, *The flatness and subspace flatness conjectures*, arXiv:2612.28987v1 (17 December 2026), https://arxiv.org/html/2612.28987v1, Theorem 1.1 and §6.2, lines 102–108, 842–860. The symmetric hollow-body bound is n, and their proof states μ(K,Λ)≤nR_1=n/w(K,Λ) in the symmetric case. I verify the exact cited statement and implication only, not the correctness of that recent preprint's entire proof. For Z=sum_i [-1/2,1/2]c_i with full rank, (2/3)Z has width (2/3)w(Z); if w(Z)≥5 in dimension three, its width ≥10/3>3. An uncovered target yields a hollow symmetric translate, impossible by this input. Thus this branch has precisely the author's explicitly conditional status. No appeal to Wang–Xue is needed in the new width 3/4 arguments.

For ANY full rank integer A, exact target Ay=t in the torus with y_i in the real interval I=[−1/3,1/3] is equivalent to (2/3)Z+Z³=R³. Translation and point reflection preserve covering. An arbitrary three columns on pairwise different rational lines in Z² cover with their I variables: integer rank-two map of the three-torus onto the two-torus is surjective by real rank; a primitive integer kernel generator k has every coordinate nonzero (any pair independent). On the translated circle path y⁰+sk (mod 1) each forbidden set is open, nonempty, Haar measure 1/3. If the union were the entire circle, any pairwise intersection must have measure zero, hence be empty since open. This would be a disconnected open partition, impossible. Thus exact inclusive endpoint solutions exist even when no interior solution exists. No primitive column/subgroup generation restriction, no shifted-runner theorem.

## 2. Three-dimensional width and reduction to the correct cases

All 3-subsets independent means every nonzero integral linear functional kills at most two columns. Each other integer value has magnitude≥1, so w(Z)≥3. Width is the sum of the absolute column functional values and is an attained positive integer minimum. With w=3 or 4 pick a primitive minimizing functional and complete to a unimodular coordinate system; change signs of columns via negating the corresponding I variable. The possibilities for last-coordinate pattern are precisely:

- w=3: (0,0,1,1,1);
- w=4: (0,0,1,1,2) or (0,1,1,1,1).

Uniformity makes two zeros independent. With equal last coordinates 1, three such columns are independent iff their horizontal vertices are noncollinear; a pair of them and a zero (a,0) independent iff the horizontal difference is nonparallel to a. These are actual implications of every three independent; no claim arbitrary projected configurations have stricter position. The w=4 two-zero case is immediate: fix the last-2 column's variable to reach any vertical circle target (length of 2I is 4/3), pair the two last-1 variables s and −s; a,b and their horizontal difference form three distinct lines, so the established rank-two lemma solves the shifted horizontal target.

## 3. Width three: exact horizontal triangle-slice lemma

Use real last-coordinate r in [−1/2,1/2], negate entire target if needed to take r≥0. For r≤1/3 fix one last-1 variable=r, pair the other two as s and −s. Again use three distinct horizontal lines. At r∈[1/3,1/2], variables z_i=1/3−y_i≥0 sum to 1−r=s∈[1/2,2/3]. Their individual upper bound 2/3 is automatic. Their image is s conv(v_1,v_2,v_3), with original positive contribution shifted and reflected. Thus after point reflection/translation, zero-column symmetric parallelogram P=aI+bI and scaled triangle sT. Translate T to contain 0; sT⊃(1/2)T. It suffices that K=P+(1/2)T covers. All three horizontal vertices noncollinear and pair differences nonparallel to a,b.

If K fails, planar width <13/6 along some primitive f. Its exact directional width is (2/3)(|f(a)|+|f(b)|)+(max f(v_i)−min f(v_i))/2. Put Δ=max−min∈Z_{>0}. If f kills a, f(b)≠0 and all three f(v_i) distinct because ker f=span a; Δ≥2. If |f(b)|≥2 width at least 7/3, if Δ≥3 width at least 13/6. Thus |f(b)|=1 and three consecutive levels. The symmetric alternative kills b and is identical. If neither killed, sum≥2; sum≥3 would give ≥5/2, sum2 with Δ≥2 gives ≥7/3. Thus both absolute values1 and Δ1. Both forced types exhaust all possibilities.

### 3.1 One zero generator parallel to horizontal axis

Unimodular f vertical, orient b=(B,1), a=(A,0) with nonzero integer A. If |A|≥2, aI covers the horizontal circle, while bI+T/2 vertical projection is the full interval of length 2/3+1, permitting any vertical circle. Else orient a=(1,0) and shear b to (0,1); same integer lattice, all pair difference nonparallel restrictions invariant. Order triangle vertices by consecutive heights 0,1,2 after translation. In T/2 heights 0,1/2,1, original x integers pairwise distinct because differences nonparallel b. Along each edge between successive levels the horizontal/vertical slope absolute value≥1.

For any target vertical circle, b repairs the vertical difference exactly at allowed y in a periodic closed arc length 2/3. In [0,1], at least one of the two halves contains a connected allowed interval of length≥1/3: the forbidden open arc length1/3 cannot contain or cross both distinct half-boundary points at distance1/2. If confined to one half the other is fully available; if crossing one boundary, each half has a single allowed closed interval with lengths summing2/3. Endpoint cases obey these same inequalities with zero-length endpoints allowed. Along the corresponding successive-level edge the real x interval has length≥1/3, plus aI length2/3 gives a full horizontal circle. Because b=(0,1) the vertical repair does not change x. Contradicts failure.

### 3.2 Both zero generators have vertical coordinate one

Change signs to positive vertical ones, shear and order to a=(0,1), b=(k,1), k≥1 integer. Triangle has two vertices at one level and one at the other, range1. Reflect vertical axis if necessary, reorient generators and shear again; may put two bottom vertices at level0, top level1. Translate horizontally and order bottom pair, T=conv((0,0),(m,0),(n,1)), m≥1 integer. Actual pair-difference restrictions give n,n−m not in {0,k}. T/2 at height t∈[0,1/2] has horizontal slice [nt,nt+m(1/2−t)]. P at vertical v∈[−2/3,2/3] has exact horizontal interval k*[max(−1/3,v−1/3),min(1/3,v+1/3)] of width k(2/3−|v|). This uses b's variable and a's variable summing v.

If m≥2 the triangle bottom alone gives horizontal length≥1; P's vertical projection spans full circle. If m=1,k≥3 choose bottom t=0, representative R∈[−1/2,1/2], total width at least1/2+k/6≥1. If m=1,k=2 bottom gives width≥1 for |R|≤5/12; for R>5/12 take t=R and v=0, width of P 4/3. For R<−5/12 use R'=R+1∈[1/2,7/12), t=1/2, v∈[0,1/12), width P≥7/6. All actual variables feasible and intervals closed.

For k=m=1, n∉{0,1,2}, hence n≥3 or n≤−1. Choose any target representative R in [−1/6,5/6] (length one). Feasible t ranges [s,1/2], s=max(0,R−2/3), since R+2/3≥1/2. In that horizontal slice the exact endpoints can be written
    L(t)=nt−1/3+max(0,R−t),
    U(t)=(n−1)t+5/6+min(0,R−t).
These match author's formulas. Convexity gives every point between any attained endpoints at fixed R.

For n≥3 both endpoints increase (slopes n,n−1 and n−1,n−2). Minimum is L(s) and maximum U(1/2). Recomputed by substituting s=0 on R≤2/3, s=R−2/3 otherwise:
    R range                 U(1/2)−L(s)
    [−1/6,0]                n/2 + R + 1/6
    [0,1/2]                 n/2 + 1/6
    [1/2,2/3]               n/2 + 2/3−R
    [2/3,5/6]               n(7/6−R).
The first three are ≥n/2≥3/2 or stronger; the last ≥n/3≥1. Each adjacent expression agrees at the junction.

For n≤−1 both endpoints decrease. Recomputed maximum U(s), minimum L(1/2):
    R range                 U(s)−L(1/2)
    [−1/6,0]                R + 7/6−n/2
    [0,1/2]                 7/6−n/2
    [1/2,2/3]               5/3−R−n/2
    [2/3,5/6]               (2−n)(7/6−R).
First range minimum 1−n/2, middle ≥1−n/2, last ≥(2−n)/3≥1. Again endpoints agree, closed. At worst n=3 or −1 and endpoint R=5/6 width exactly1, still covers circle. These extremal calculations verify all author entries, not approximate sampled widths. The exact planar triangle lemma follows, finishing width three.

## 4. Width four with one zero and four ones

The full horizontal slice
    K_R=aI+{Σ v_i y_i : y_i∈I, Σ y_i=R}
for R∈[0,1/2] is compact convex and full-dimensional. Relative interior of constrained coefficient box includes y_i=R/4, and variations of zero sum have horizontal rank2 by any three noncollinear. If it fails covering, apply genuine planar flatness as above. Order k_i=f(v_i). For t_i=y_i+1/3, t_i∈[0,2/3], sum 4/3+R. Maximize weighted sum greedily by assigning 2/3 to each of two largest k_i, then R to third largest. Minimize by two smallest then R to third smallest. Exchange argument valid even for repeated k_i, R≤1/2. Difference of extrema:
    (2/3)(k_4+k_3−k_2−k_1)+R(k_2−k_3)
 = (2/3)Δ+(2/3−R)g,
where Δ=k_4−k_1≥1, g=k_3−k_2≥0. Total adds (2/3)|f(a)|. Since no three v_i collinear, no level can contain ≥3.

If f(a)=0, all f(v_i) distinct by nonparallel differences, Δ≥3,g≥1 gives ≥2+1/6=13/6. If |f(a)|≥2 and Δ≥2 gives ≥8/3; if Δ1 then each level exactly two, g1 giving ≥4/3+2/3+1/6=13/6. Both excluded. Thus |f(a)|=1. Then Δ≥3 gives ≥8/3, Δ2,g≥1 gives ≥13/6. Only Δ1 pattern 0011 or Δ2,g0 pattern 0112 remain after level translation. The latter cannot be 0002 or 0222 by no three collinear. Translation of all v_i adds R times translation vector to K_R, a fixed shift so no effect. Make f vertical within horizontal plane, orient and shear to a=(0,1); all x coordinates distinct integers by uniformity with a. The two remaining profiles are genuine and the subsequent proof uses exactly their remaining geometry.

### 4.1 Profile 0011: allowed group-sum interval, distinct x-pair endpoint sweeps

Group bottom sum u and top sum v, u+v=R. Group contributes vertical v; a repairs with allowed v in periodic closed arc length2/3. A group of x-gap d≥1 and sum s has horizontal width d(2/3−|s|) for |s|≤2/3 by the interval I∩(s−I); center is average of the group's two x-coordinates times s.

When 0≤R≤1/3, take v in interval [(R−1/3)/2,(R+1/3)/2], length1/3; then both sums feasible and |u|+|v|≤1/3 (equivalently max(R,|2v−R|)≤1/3). Any closed real length-1/3 interval meets the allowed mod-one closed arc of length2/3: cannot be wholly inside its open complement of equal length. At a hit, combined width≥4/3−|u|−|v|≥1. No need interior intersection.

For R∈[1/3,1/2], v∈[0,R] intersects the allowed set by same argument. u,v nonnegative ≤1/2 give base width4/3−R≥5/6. If either x-gap≥2, extra width≥2/3−1/2=1/6 makes ≥1. If both gaps1, translate bottom x to 0,1; top x=m,m+1; all distinct integers implies m≤−2 or m≥2. Horizontal center=R/2+mv, constant width4/3−R. In interval [0,R] length≤1/2, at most one forbidden open interval copy can intersect (copies separated by closed gap2/3). Thus allowed subset at most two connected compact intervals, total length≥R−1/3. One interval has length≥(R−1/3)/2. Center varies linearly over length≥|m|(R−1/3)/2≥R−1/3. The union of horizontal intervals along this single allowed component is a real interval (centers continuous and constant width), width≥(4/3−R)+(R−1/3)=1. Every v remains permitted, so a repairs its vertical coordinate with no horizontal effect; no combination of incompatible vertical choices treated as a fixed unwrapped target. At R=1/3 base width exactly1 even an isolated allowed endpoint suffices. This excludes 0011 completely.

### 4.2 Profile 0112: exact extreme/middle slice and actual continuous path

Translate middle x pair to 0,k (integer k≥1), bottom/top x p,q distinct and neither 0 nor k by actual uniformity. Every triple noncollinear requires p+q≠0,2k, since the midpoint of bottom/top has height1; each middle point must avoid their common line. Bottom/top variables (u−t)/2,(u+t)/2 with sum u, difference t. Their bounds exactly |u|+|t|≤2/3 (max |u±t|=|u|+|t|). Middle sum v=R−u must satisfy |v|≤2/3. Vertical contribution is v+u+t=R+t; a repairs precisely if t belongs to shifted periodic closed arc length2/3. Fixed feasible t,u yield horizontal interval center
    (p+q)u/2+(q−p)t/2+kv/2
  = A u+kR/2+D t,
with A=(p+q−k)/2,D=(q−p)/2, width k(2/3−|v|). This verifies the exact formulas including all signs.

There is an allowed t with |t|≤1/6, by the closed arc argument. For such t any |u|≤1/2 obeys the extreme bounds. If k≥2 choose u=R, v=0, width≥4/3. For k=1, forbidden collinearities imply A≠±1/2; if A≠0 then |A|≥1. Keep this fixed allowed t. With R≥1/6, choose u=R and R−2/3, both in [−1/2,1/2]; v respectively 0,2/3, widths2/3 and0. Their centers differ at least2/3. Actual feasible set at fixed t convex in the variables and all intermediate u valid, so available horizontal interval contains both, spanning at least2/3+1/3=1. For R≤1/6 choose u=R±1/3, both in range; v=∓1/3, widths1/3 each, center separation≥2/3. Again entire interval of length≥1 by convexity. Endpoint R=1/6 included and no gap.

For last A=0 (k=1), p+q=1 and neither 0 nor1; distinct integers imply |q−p|≥3, so |D|≥3/2. Need a SINGLE connected allowed t interval of length1/2 within [−2/3,2/3]. Its container has length4/3 and allowed periodic components length2/3 with intervening gaps length1/3. Either a full allowed component is inside; or neither endpoint can lie in forbidden interior, since starting there the following full allowed arc ends within distance≤1 (or preceding analog at right endpoint). The endpoints then lie in different adjacent allowed components (same component length2/3 cannot span; nonadjacent would include one full intervening). Between them one full forbidden gap length1/3; remaining allowed lengths sum1, one ≥1/2. Closed conventions ensure a subinterval [a,b] with b−a=1/2 exists, even at exact equal split. This is stronger than a bound on total allowed measure and needed for continuity.

For t in this same chosen subinterval select u(t)=min(R,2/3−|t|)≥0, v(t)=R−u(t)∈[0,R]. Exact extreme constraint and middle constraint hold. Width
    w(t)=2/3−max(0,R−2/3+|t|) ≥1/6,
center D t+R/2. Endpoint centers separate by at least3/4. For endpoint same signs, closer-to-zero absolute t≤1/6, hence its width2/3, other at least1/6; sum≥5/6. For opposite signs, absolute values sum1/2 and each loss ≤|t| so sum≥4/3−1/2=5/6. (At t=0 either bound valid.) Endpoint intervals therefore span length≥3/4+5/12=7/6. All intermediate horizontal values really attainable: both interval endpoints continuous functions of t on connected [a,b], each fiber nonempty, and union is connected because continuous midpoint path and the full vertical-in-horizontal-coordinate intervals connect to it. Alternatively explicitly interpolate continuous midpoint/extreme choice since u and feasible middle intervals continuous. Vertical repair on the same component can use a fixed wrap and its unique required a-variable, which is in closed I throughout; vertical has no coupling to horizontal coordinate since a=(0,1). No reliance on connecting different components or ignoring mod-one jumps. Thus horizontal circle full, each target attained with real coefficient constraints. Solves 0112 (including equality endpoints) and completes all width-four cases.

## 5. Actual maximal mixed even reserve: verify the inherited interfaces

I read the reviewed corrected public dependencies, not just the new theorem's summary:
- https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/HEAD/maximal-mixed-even-reserve-density-two-core.md (v2 scope correction, especially §§1–4).
- https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/HEAD/even-rank-three-reserve-uniform-quotient-reduction.md (especially §§1–4).
These are the actual rank-selection, even-row and previous exact quotient reduction proofs. Their hypotheses matter.

Let D genuine menu, G actual group, r free rank, δ_D=|D|−2r=4. For F proper, H=<F>_Z, r_F rational rank, b_F rank of its residues in G/2G, μ_F=|F|−r_F−b_F, δ_F=|F|−2r_F. Choose F inclusion-maximal with μ_F>4, not numerical maximum. E=D\F, Q=G/H actual, q=r−r_F, t=r_F−b_F (true binary torsion rank), l=4−δ_F. Then |E|=2q+l, μ_F−4=t−l>0, and actual rational quotient matroid ρ and actual binary residue matroid β have for nonempty X⊂E
    ρ(X)+β(X)−|X|=μ_F−μ_{F∪X}≥t−l.
Singleton left ≤1 forces strict slack exactly1, t=l+1, and both singleton ranks one (no rational quotient loops). For δ_F=1 indeed l=3,t=4. No weak-cut loop conclusion used. In the actual no-full-span index-one residual, F nonspanning per separately established full-span index-one bound; hereditary δ≤3 of all proper cores and nonspanning δ3 exclusion are P/W-specific separate inputs, not deductions from ordinary coloring.

The corrected prior selection applies here: α true free quotient residue matroid, β spans actual Q/2Q with t-dimensional torsion kernel over α. Generic quotient by t−l-dimensional kernel subspace over a rational-function extension of F2 yields auxiliary rank λ(X)=min(β(X),α(X)+l). This loses at most t−l, so ρ+λ≥|X| for every X; matroid union partitions E into J,W with |J|=q, J rationally independent, |W|=q+l, λ(W)=q+l. Consequently β(W)=q+l and α(W)=q, so W also spans true rational quotient. Every actual integer relation Σ a_w w∈H on W reduces modulo Q/2Q to independent residues, hence all a_w even. R_W={a∈Z^W:Σ a_w w∈H} rank l=3 since rational relations cleared into ACTUAL H by finite integer multiplication. Not claiming R_W=2 times saturated kernel, primitive halved rows, or t=l+1 implies exponent2. All outside directions are genuine rational nonloops by the strict cut already shown. Actual index-one hypothesis stays separate.

Remove relatively rational quotient coloops U of W, leaving true relation-support subset C of rank q0 and |C|=q0+3, q0≥1. Membership in actual relation-support equals rational relation-support by clearing denominators. Relative coloop phases can be central freely AFTER solving C, since no actual relations involving them. Any proper dependent flat S⊊C has surplus s=|S|−ρ(S) in {1,2}: if s=3 all actual rows supported on S so every omitted element coloop, contradiction. R_S true even rank s; after extending H to H+<S>, true relation lattice on C\S is exactly literal projection of R_C (subtract actual integer S combination in H' to check converse). Evenness retained, rank 3−s, nonloops retained by flatness. The reviewed rank-one/two arbitrary-target lemmas apply successively, preserving original core character and all central choices. These lemmas use true no-loop condition, not merely generic residue ranks.

If no proper dependent flat, C uniform U_{q0,q0+3} by taking closure of any dependent set size≤q0. Dual column matroid U_{3,q0+3} of a true relation row basis; explicit proof: deleting any three marked directions leaves q0 independent quotient vectors, so no rational relation supported entirely among them; restriction of three-dimensional row space to those deleted three coordinates injective, thus 3×3 column rank3. Divide all rows by2 keeps integer entries and true rational column dependencies. For q0≥4 width≥q0+1≥5 and external Wang–Xue applies; for q0=3, six columns, minimal width4 gives two zero columns and four ones. Take two of the ones fixed to sum any r∈[−1/2,1/2] (r/2 each), pair remaining ones at s,−s and apply rank-two distinct-line lemma with zero columns; width≥5 already solved. This verifies prior dispatch and no missing q0≥3 branch.

q0=1 would have four relative rank1 directions. q≥2 in present actual-index-one residual: actual Q/2Q dimension q+t=q+4; every outside deleted direction is a true noncoloop since both disjoint J and W span rational quotient, so by actual index1 remaining E generates Q; then q+4≤|E|−1=2q+2. Since q≥2, F∪C is proper nonspanning (q0=1<q), with δ_{F∪C}=δ_F+4−2=3 contradicting established nonspanning δ3 exclusion for minimum non-P/non-W. This is an exact density reduction, not a general q0=1 solvability claim.

Thus remaining support is precisely q0=2 uniform U_{2,5}, genuine five outside directions, row rank3 and every three divided columns independent. This is exactly today's theorem; if width≥5 external input, otherwise today's explicit elementary cases. Original core rank and number of removed relatively free quotient coloops unrestricted. No total direction count bound.

## 6. Actual targets and P/W parity glue

For actual chosen circle character ψ_H on core H take original integral basis rows a^(j) of R_C. Targets t_j=ψ_H(h_j), h_j=Σ a^(j)_w w∈H, from the UNDIVIDED original rows. Put divided integer matrix A=(a^(j)_w/2). Today's theorem supplies y_w∈I for any t. Choose x_w=(1+y_w)/2∈[1/3,2/3] as central half-root, so 2x_w=y_w mod1. Then original row equations Σ a^(j)_w x_w=t_j hold. All true projected integer rows are integral combinations of basis and hence satisfied, defining genuine character on H+<C> (kernel check in H⊕Z^C: any relation is kernel projected row with H term determined). Dividing rows merely substitutes doubled unknowns, never asserts half-row is actual relation or halves the target. Add free quotient coloops independently central and extend by circle divisibility to G. Original ψ_H unchanged; all W central.

For P, choose ψ_H admitting intrinsic parity of bad subgroup, which lies in H. J independent in quotient rationally, so its any subset freely generates and intersects H trivially. On actual noncentral J assign intrinsic parity1 and glue by direct sum to original bad subgroup. For W, original noncentral signed lifted generators in H⊕R stay fixed because core phase unchanged. The actual new lifted noncentral J generate freely and intersect old lifted bad subgroup trivially by projection into rational quotient of physical directions. Assign parity1 and glue likewise. W reserve directions themselves central, so no new bad lift there. Therefore true full P or full W certificate preserved, respectively; no ambient parity assumption, no claim all W classes ordinary equivalences. In a minimum failed P/W D, this is a contradiction.

Consequence under stated prior mixed/no-full-span/index-one assumptions: every inclusion-maximal mixed-deficient proper core previously already density≤2, and density2 ruled out by old even-rank2 reserve. Today's theorem eliminates density1; hence δ_F≤0, l=4−δ_F≥4, t=l+1≥5. No inference this closes higher surplus, full-span actual index-one branch, all δ4 or plane. The strict-cut proof above shows why no weak-cut quotient loops sneak in.

## 7. Comparison after independent outcome and final recommendation

Only after reconstructing all proof cases and sending initial PASS to parent, I read `uniform-five-column-rank-three-cover-cold1.md`. Cold1 independently agrees on exact theorem scope, all table/arc endpoint widths and the true projected group application. Its supplementary finite stress check is not needed for proof and I did not use it. No material mathematical correction identified. Minor editorial typos "UNDIDVIDED" and "assertion" harmless and may be corrected. Keep the explicit conditional dependency on Wang–Xue for high widths, and all minimality/index-one/strict maximal-cut qualifications. All new width3/4 work is exact hand proof; no finite approximation or numerical sample. **Final PASS** at exact stated scope. No extra agents or publication.
