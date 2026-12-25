# A witnessed balanced-only local model for the exceptional isolated full rim

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

A proper partial six-hue coloring of open regions on a neighborhood of {0}∪S(0,1), not of an entire disk and not of the plane. This is a sharp local escape example for the regular-map full-rim structure theorem.

## 0. Result and scope

Use the same notions as the independently checked saturated-full-rim-refinement and full/five-support star-pressure manuscripts. For a union U_i of open hue-i regions, write F_i=closure(U_i), L(x)={i:x∈F_i}, t(x)=|L(x)|. A proper open-region coloring means no two actual interior points of one hue are unit apart; boundary points themselves are unassigned. A genuine interface separates two distinct adjacent hues. A unit-circle interface is balanced if its center supports both adjoining hues. A high point is witnessed if every hue in its closure-support has a closure witness of that hue at distance one.

There exists a bounded open domain D containing a neighborhood of {p}∪S(p,1), with p=0, and six pairwise disjoint semialgebraic open hue sets U_0,...,U_5 in D whose union is dense in D and proper. The genuine boundaries in D are finite semialgebraic arc pieces. Moreover:
* p is full (six supports), with six distinct local sectors, three positive-opening sectors each of limiting width 120 degrees and three zero-opening cusp sectors.
* On the entire S(p,1), the only genuine true vertices are the six regular hexagon points q_j at angles jπ/3. Each q_j has exactly five distinct closure supports and five local hue sectors; all other points of the circle have exactly two supports and are ordinary two-sided interfaces.
* There is exactly one genuine unit-circle boundary half-arc centered at each q_j incident at p. Both adjoining hues are supported at q_j. Thus these are six distinct balanced incoming germs, and p has no full unit neighbor.
* Every nontrivial genuine unit-circle interface in D is balanced, and every high point in D is witnessed. The only high points in D are p and the six q_j.

This realizes exactly the isolated exception in the saturated full rim theorem's local classification. Even the simultaneous witnessing and balanced-only properties do not eliminate that exception locally. No claim is made that this partial domain can be extended to a neighborhood of the entire closed unit disk, much less to the Euclidean plane. The central omitted annulus is genuine; the proof is for open-region properness, not a new assignment of all boundary points.

Credit and context: prior full-site pressure, saturated-full-rim and binary-rim results (as well as the prior regular-map restrictions of Sokolov–Voronov, arXiv:2502.01958) identify the structural escapes; this manuscript supplies an explicit continuous local realization of one such escape. It differs from the earlier locally realizable full degree-zero model whose rim has a lower-support point: here the entire rim has no true vertex of support ≤4 and all six are exact-five.

## 1. Coordinates and exact local sign cells

Use six hues numbered 0 through 5. Subscripts on q are mod 6. Put
                         p=0,    q_j=(cos(jπ/3),sin(jπ/3)).
For any point x near a source vertex v and another center w with |w−v|=1, the strict inside sign is |x−w|<1, the strict outside is |x−w|>1. On a small circle of radius r>0 about v, write x=v+r e with |e|=1. The inward condition is (w−v)·e>r/2. Its cap on the angle circle has length 2 arccos(r/2)<π and tends to the semicircle cap. All of the following exact sign-cell descriptions hold for sufficiently small positive r and hence throughout a sufficiently small punctured disk, using continuous nonintersecting germs.

At p use the sign circles centered at all six q_j. With angles in degrees (only to ease reading), their limiting tangent rays are 30+60k. For small positive r, at each such ray there are two distinct crossings, first a leaving cap and then an entering cap, since the cap length is slightly less than 180 degrees. The following twelve cells are ordered cyclically. The listed crossing is the entrance to the cell in increasing angular order, and the near set consists of all centers whose open disks contain that cell.

| Cell | limiting crossing angle | crossing center and type | near centers | hue |
|---:|---:|:---|:---|---:|
|0|30|5 leaves|0,1|5|
|1|30|2 enters|0,1,2|5|
|2|90|0 leaves|1,2|0|
|3|90|3 enters|1,2,3|1|
|4|150|1 leaves|2,3|1|
|5|150|4 enters|2,3,4|1|
|6|210|2 leaves|3,4|2|
|7|210|5 enters|3,4,5|3|
|8|270|3 leaves|4,5|3|
|9|270|0 enters|0,4,5|3|
|10|330|4 leaves|0,5|4|
|11|330|1 enters|0,1,5|5|

The even cells are the thin cusps between the nearby tangent directions (the region outside both antipodal disks near their tangency); the odd cells have positive limiting width 60 degrees. The table is obtained directly from the inward cap endpoints θ_j±arccos(r/2), where θ_j=jπ/3. In particular no linearized substitution is made for a cusp: every thin cell consists of actual strict disk signs and is nonempty at every small positive r. Adjacent cells of the same hue are merged across their common interface, including the redundant arc itself in the open set. Thus p has the six hue sectors
    hue 5: cells 11,0,1; hue 0: cell 2; hue 1: cells 3,4,5;
    hue 2: cell 6; hue 3: cells 7,8,9; hue 4: cell 10.
The three singleton even sectors have zero opening, and the three merged triple-cell sectors have limiting angular width 120 degrees. At each q center exactly one of its two crossings is internal to a merged sector; its other crossing is a retained genuine interface germ.

At q_j use the three sign circles centered at p, q_(j+1), q_(j−1). Relative to radial direction θ_j, these three center directions are 180,120,240 degrees respectively. They have distinct projective axes, and the six crossings have distinct limiting rays. Thus there are six exact sign cells q-cell k (k mod 6), each with limiting center direction 60k and angular endpoints 60k±30, and their signs relative to (p,next,prev) in order k=0,...,5 are
                       000,010,110,111,101,001,             (1.1)
where 1 means strictly inside. Assign their hues by the following table:

| q site | k=0 | k=1 | k=2 | k=3 | k=4 | k=5 | omitted hue |
|:---|---:|---:|---:|---:|---:|---:|---:|
|q0|0|2|5|5|4|1|3|
|q1|4|3|0|5|5|2|1|
|q2|2|4|1|1|0|3|5|
|q3|0|5|2|1|1|4|3|
|q4|4|0|3|3|2|5|1|
|q5|2|1|4|3|3|0|5|

Again merge adjacent identical hue cells, leaving five distinct sectors at each q_j. These local exact sign assignments define the open hue sets in punctured disks about the respective vertices. Formally, for each hue take the relative interior in the disk of the union of relative closures of that hue's strict sign cells. This adds just the redundant interfaces between its same-hue cells, not the center or genuine interfaces of distinct hues. An incident hue that has a given strict sign on its cells retains that strict sign on its open union, because the union of closures lies in the corresponding closed disk side.

Every table entry is semialgebraic: all sign conditions use the exact Euclidean unit disks, not only the angular limits. The geometry near p and each q_j has the indicated finite arcs and no additional crossing vertices in sufficiently small disks. This follows also directly from finite circle intersections and the distinct-as-germs circle crossings on small circles.

## 2. Matching signs and tangent compatibility, including cusps

We first give a sufficient local properness lemma.

Let v,w be unit-separated, n=w−v. Suppose local same-hue open sets at v and w satisfy a synchronized strict sign: both are inside the unit disk centered at the opposite vertex, or both outside it. Suppose also their limiting unit directions at v and w obey these two restrictions (directions compared in the SAME fixed global frame):
* For a near/near hue no opposite pair of tangent directions perpendicular to n occurs at the two vertices.
* For a far/far hue no equal pair of tangent directions perpendicular to n occurs at the two vertices.

Then after shrinking both neighborhoods sufficiently, their common hue has no monochromatic unit edge between the two neighborhoods. In fact all mutual distances have their synchronized strict sign.

Proof by contradiction with sequences shrinking to v,w. Write the two actual points v+u,w+z. Put
 A=|u−n|²−1=|u|²−2 n·u,
 B=|n+z|²−1=|z|²+2 n·z.
The mutual squared-distance minus one is
                        A+B−2 u·z.                        (2.1)
In the near/near case A,B<0. If (2.1) is nonnegative, u·z<0 and |A|,|B|≤2|u||z|. Consequently as u,z→0,
 |n·u|/|u|≤|u|/2+|z|→0, and |n·z|/|z|≤|z|/2+|u|→0.
The normalized directions have a subsequential limit, each precisely perpendicular to n. Since their scalar product was negative, their limiting directions must be opposite (the only possible tangent-direction scalar products are ±1). This is the forbidden pair. In the far/far case A,B>0, a nonpositive value of (2.1) forces u·z>0 and the identical absolute estimates, hence equal limiting tangent directions, also forbidden. This argument is strict and does not require any lower opening angle or uniform linear margin at a cusp. It works also when a hue has several incident cells. The conditions on limiting direction sets are inclusive of their endpoints.

We verify both sign synchronization and tangent restrictions for the exact tables. Rotating the entire configuration by 120 degrees and adding 2 mod 6 to all hue labels leaves both tables invariant. It suffices to check the edges p–q0, p–q1, q0–q1, q1–q2; their rotated copies are all unit-separated pairs among the seven vertices. Every other pair of q sites has distance √3 or 2. The near and far sets of common hues for these four types, obtained from the first table and (1.1), are listed below. For an edge oriented v→w, use tangent plus direction n rotated by +90 and minus its negative, and write P+,P− for the limiting hue palettes at v along these two tangent directions; Q+,Q− for the analogous palettes at w. When v=p the tangent palette includes the even cusp cell AND the two adjacent positive cells, not just the boundary arc labels.

| edge | near common | far common | P+ | P− | Q+ | Q− |
|:---|:---|:---|:---|:---|:---|:---|
|p–q0|4,5|0,1,2|0,1,5|3|2,5|1,4|
|p–q1|0,5|2,3,4|1|3,4,5|0,3|2,5|
|q0–q1|2,5|0,4|4,5|0,2|0,5|2,4|
|q1–q2|0,3|2,4|5|3,4|1|2,3|

For example at p along the tangent direction +90 for p–q0, the limiting incident hue list is hues of cells 1,2,3 = {5,0,1}. At direction −90, cells 7,8,9 all have hue 3. At q0 the same +90 and −90 tangent rays touch cells {1,2} and {4,5} respectively. For the edge q_j→q_(j+1), tangent plus has local direction 210 at q_j and 150 at q_(j+1); tangent minus has direction 30 at q_j and 330 at q_(j+1). These touch cell pairs {3,4}, {2,3}, {0,1}, {5,0} respectively. Taking the set of hues at those pairs gives the table exactly.

To verify sign equality directly: for p–q0 all p cells of hue 4 or 5 lie strictly in q0's disk, all p cells of common hues 0,1,2 strictly outside it. At q0 the two near hues are exactly those in q-cells 2,3,4, with the same signs relative to p. For p–q1 the two near common hues are 0,5. For q0–q1, near common hues 2,5 occur only in q0 cells with next sign 1 and q1 cells with prev sign 1; the remaining common hues 0,4 have both signs 0. In q1–q2 the analogous lists are 0,3 and 2,4. These verify the synchronized signs and also which common hues must not enter the opposite side. The other hues on a given edge are omitted at one endpoint and hence create no local same-hue pair near both endpoints.

For every row of the displayed table, the intersections of its near common set with P+∩Q− and P−∩Q+ are empty, and the intersections of its far common set with P+∩Q+ and P−∩Q− are empty. This elementary direct check verifies the hypotheses of the lemma. Thus for all unit-related vertex pairs simultaneously, the seven locally prescribed small vertex disks can be chosen proper. No sign-based assumption alone substitutes for the second-order tangent test.

## 3. Exact taper collar and welding to the seven disks

We now color a complete two-sided neighborhood of the unit circle about p. The open arc A_j on S(p,1) runs between q_j and q_(j+1) counterclockwise (60 degrees); assign its inside and outside collar colors a_j,b_j as follows:

| j | inside a_j | outside b_j |
|---:|---:|---:|
|0|5|2|
|1|0|3|
|2|1|4|
|3|2|5|
|4|3|0|
|5|4|1|

Two properties are immediate and will be used below.
(1) The arc pair sets {a_j,b_j} and {a_(j+1),b_(j+1)} are disjoint for consecutive j, including the cyclic wrap. In fact the unordered pairs cycle through {2,5},{0,3},{1,4} twice.
(2) The chosen a_j is supported and near at p relative to BOTH q_j and q_(j+1); the b_j is supported and far at p relative to BOTH centers. This is checked from the synchronized near/far table under the 120-degree rotation: q0 has near {4,5}, q1 {0,5}, q2 {0,1}; common inside choices for A0,A1 are 5,0, both near. The outside choices 2,3 belong to the respective common far sets. All cyclic shifts by two follow by hue shift +2. The table of all six q signs makes the same check explicit if desired.

Let ε>0 be a parameter sufficiently small. At each of the seven vertices take the open disk of radius ε using its exact local sign-cell coloring. In addition for u∈A_j let
                       g_j(u)=min(|u−q_j|, |u−q_(j+1)|).
Define an open taper collar for this arc, including its midline in the domain, by
            W_j = { t u : u∈A_j, |t−1|< ε g_j(u) } .
Here t is positive (choose ε<1/4; g_j≤1). For t<1 assign hue a_j, for t>1 hue b_j. The midline t=1 is the genuine boundary between the two hues. The coloring sets on the two open sides of W_j are open and semialgebraic: u=y/|y|, t=|y|, the arc and the norm comparisons are semialgebraic. Define D_ε as the union of all seven open disks and all six W_j. This is bounded, open, and contains p and every point of S(p,1). In particular by compactness it contains some uniform positive width neighborhood of that compact set, though the width can depend on ε. It need not and does not contain a whole unit disk for small ε. The seven vertex disks are pairwise disjoint for ε<1/4.

We justify that this collar assigns identical open hues on any overlap with a vertex disk (and also gives the corresponding local sign cell whenever its points approach a rim vertex beyond the disk radius). The only possible rim vertex disk overlaps for small ε are near the appropriate endpoints of the arc. A collar point y=t u approaching q_j along A_j has displacement
                 y−q_j = (u−q_j) + (t−1)u,
                 |t−1| < ε |u−q_j|.
As ε→0 and u→q_j on A_j, the normalized direction of y−q_j tends to the positive tangent at q_j. Approaching q_(j+1) gives the negative tangent there by the identical estimate. These tangent directions are strictly inside the q_(next) disk and strictly outside the q_(prev) disk to first order on the positive tangent, with reversed signs on the negative tangent. More explicitly, relative to q_j radial angle they are +90 and −90; next and previous center normals are 120 and 240, so both dot products are nonzero with exactly the stated near/far signs. The squared-distance sign formula |y−w|²−1=|y−q_j|²−2(w−q_j)·(y−q_j) gives those strict signs whenever y is sufficiently close, independently of its slight radial offset. The remaining sign relative to p is exactly t<1 or t>1. Therefore the positive tangent collar portions land in q-cells 2 (inner) and 1 (outer), the negative tangent portions in cells 4 (inner) and 5 (outer) of (1.1).

These are precisely the assigned labels in the collar table, at BOTH endpoints: at q_j the labels in cells 2,1 are a_j,b_j; at q_(j+1) those in cells 4,5 are also a_j,b_j. The full table verifies six equalities of each type. Thus all overlaps with the local disk have consistent labels for sufficiently small ε. For a formal uniformity argument, if overlaps failed along a sequence ε→0, y in that overlap would tend to an endpoint and the preceding strict sign and tangent argument would hold eventually, contradiction. There are finitely many possible arc-endpoint pairs. No collar with non-endpoint vertex disks overlaps for sufficiently small ε, since the unit circle arc limits omit a fixed neighborhood of any such vertex.

It follows that the union of the vertex-disk open hues and the same-label collar open portions gives six disjoint open subsets of D_ε, dense in D_ε. The rest of D_ε is made up of the finite genuine interface germs and the rim arcs plus the seven vertices: in overlap regions styles agree, so no new boundary is created along artificial disk or collar domain seams. In particular any sequence of actual collar hue points tending to a rim vertex as ε→0 is eventually in the local sign cells of that same hue in the fixed, parameter-independent germ description, even if it falls outside the corresponding radius-ε disk. This last observation is useful in the properness proof.

## 4. Properness of the whole partial domain by compactness

We prove that for all sufficiently small positive ε this open-region coloring is proper, not only the seven disks. Suppose otherwise. There would be a sequence ε_n→0 such that each corresponding open domain has an actual monochromatic unit pair x_n,y_n. The label set is finite, so choose a subsequence with one common hue i, and by compactness and the explicit domain shrinkage choose limits x,y∈{p}∪S(p,1) satisfying |x−y|=1. We distinguish all possible limit pairs.

Case A: both limits belong to the seven vertices. Since the limits are unit-separated they are one of the incident edges checked in Section 2. Actual disk hue points and actual collar hue points approaching such a rim vertex both agree eventually with the local exact sign-cell prescription, by Section 3. At p only the vertex disk can approach p. Thus the two sequences have the synchronized strict signs and the limiting tangent-direction restrictions of Section 2 for their common hue. If the hue were absent at a vertex, the corresponding local prescription would not admit the sequence at all. Applying the second-order lemma to the actual points (not just their radial directions) contradicts a unit pair. No positive opening was assumed at the three p cusp sectors.

Case B: one limit is p and the other is a point u in the relative interior of one open rim arc A_j. Eventually the point tending to p is in its exact vertex-disk hue i, and the rim point is a collar point t_n u_n with u_n∈A_j and t_n≠1. If i=a_j then the p point z_n has |z_n−q_j|<1 and |z_n−q_(j+1)|<1; if i=b_j then both distances are >1. This is the sign property (2) of the collar labels.

We need this same strict sign relative to every point u_n of A_j, even though the p disk and rim collar both shrink. For any sufficiently small actual z≠0, the angular subset of the unit circle where |z−u|<1 is the open cap centered in direction z of length 2 arccos(|z|/2), strictly less than π and strictly greater than π/3 for small |z|. If both q_j,q_(j+1) lie in this cap, the shorter 60-degree arc between them lies entirely in it, since the cap is an interval of length less than π. If both endpoints are strictly outside the cap and its closed endpoints, then the open 60-degree arc cannot enter the cap: otherwise the connected cap would have a whole component trapped strictly between the endpoints of that arc and would be contained in the arc, contradicting its length >π/3. In this second case it also cannot touch a cap endpoint in the interior of A_j without entering, because the cap endpoints are genuine ordinary endpoints of a nonempty open interval. This proves the desired strict inequality for every u∈A_j in either case.

Finally, for a fixed such z and u, the squared distance |t u−z|² is strictly increasing in t on [1/2,3/2], since its derivative is 2(t−u·z)>0 for |z|<1/2. The inside color a_j has t_n<1, so its already <1 distance at t=1 decreases; the outside color b_j has t_n>1, so its >1 distance increases. Either way the pair cannot be unit. This argument uses exact cap geometry including very narrow cusp sectors, and does not require a comparison between ε_n and angular distance to q_j.

Case C: one limit is a rim vertex q_j and the other an interior point of an open rim arc. This cannot be a unit pair. On the unit circle of p the only points at unit distance from q_j are q_(j−1),q_(j+1), both vertices.

Case D: both limits are interior points of open rim arcs. Their angular separation is ±60 degrees (the exact unit chord), so they lie in consecutive distinct open arcs. For a point strictly inside one arc, eventually its approximating points are collar points belonging to that arc (vertex disks shrink to their centers). Their two possible hue pairs are disjoint by property (1) of the arc labels. Hence the approximating actual points cannot have the same hue.

These four cases are exhaustive. They contradict the assumed sequence and therefore establish properness for some, indeed all sufficiently small, positive ε. This is an existence proof of a positive geometric scale; no numerical lower bound on ε is needed. It is not a test of finitely many pairs or a first-order approximation.

## 5. Exact support, witnessing, and balanced interfaces in the model

Choose an ε sufficiently small for all preceding strict conditions. At p the six cell blocks in Section 1 show precisely all six hues occur in arbitrarily small interior neighborhoods. It has the stated six sectors and the six genuine retained unit circle half-arcs. Each q_j has five distinct local hue sectors. In the collar overlap their labels agree exactly with its q-disk germs, so nothing additional approaches p or any q_j and no support is lost. At every other point of S(p,1) the two side labels are exactly the pair {a_j,b_j} and the circle is a two-sided genuine interface. In particular the only true rim vertices are q_j and all have exactly five support. No full site is unit from p.

In D_ε, the only high points are p and q_j: away from these, the strict circle cells have genuine interfaces without branching, or the same-label crossing is merged. Choose the disks sufficiently small so there are no other intersections of their finite sign circles inside the disks except the source point itself. Distinct disks do not overlap and the collar gluing introduces no further branching. Thus every high point is witnessed: every q_j sees the full point p at unit distance, and p sees all six hues in the union of the q_j support lists (or in the six collar arc pairs).

It remains to check the balanced-only assertion. Every genuine unit-circle interface in D_ε is a piece either of S(p,1) or of a sign circle centered at one of the q_j. This includes any retained arc that is continued into a collar overlap but no artificial domain boundary, because those are not interfaces between colored regions in D_ε. There can be no nontrivial circular interface subarc with a different center contained in these finite arcs. At p each center q_j has one removed crossing inside the block of its omitted hue, and its other crossing is between two hues different from that omitted hue; this is read directly from the first cell table and missing-hue list. For completeness, for q0 (omitted 3) the retained crossing is 0 leaves, between hues 5,0; for q1 (omitted 1) the retained crossing is 1 enters, between hues 4,5, and their 120-degree rotated copies add 2 to hues. Thus each retained incoming half-arc at p is balanced.

At each q site the p-centered two crossings are retained and balanced since p is full. The only other possible sign arcs are centered at q_next/q_prev. At q0 the previous center q5 omits hue 5, and the q_prev crossing between cells 2,3 is merged with hue 5; its other crossing between cells 5,0 retains hues 1,0, both supported at q5. The next center q1 omits hue 1; its two retained crossings between cells 0,1 and 3,4 have hues 0,2 and 5,4, both supported there. At q1 the next center q2 omits hue 5, so its crossing between cells 3,4 is merged and its other retained crossing between 0,1 has hues 4,3, both supported. The previous center q0 omits hue 3; both its retained crossings between cells 2,3 and 5,0 have supported hues 0,5 and 2,4. Rotations of these two parity cases by 120 degrees with hue shift +2 verify all q rows. Finally all rim arcs of S(p,1) are balanced because p supports all six. This proves the local balanced-only claim and all listed scope properties.

## 6. Interpretation

The exception is not an artifact of loose cap capacities, linearized sign patterns, or a discrete lattice assignment: the exact open-region hue sets just constructed are actual Euclidean proper sets in a neighborhood of p and its full unit rim. All local witnessing and balanced-interface conditions used to derive the isolated exception can hold. A proof eliminating such sites from a whole-plane map must use additional spatial reach away from this neighborhood or a genuine global argument. The construction gives no coloring of the intervening open area between the p disk and outer collar and no extension of the colored domain beyond its local neighborhoods; it does not advance the ordinary chromatic upper bound of the plane.