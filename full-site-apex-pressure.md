# Full-site port realizability, transverse external-circle pressure, and a uniform packing bound

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This concerns full-closure-support sites of a hypothetical six-hue locally finite map, not unrestricted arbitrary six-colorings. It also constructs actual proper dense-open partial hue regions in selected disks, but does not construct a whole-plane six-coloring.

## Scope and prior results

Use the setting of companion `full-five-support-star-pressure.md`: disjoint open hue unions U_i (six hues) dense in the plane, proper for all actual unit pairs, with locally finite Jordan semialgebraic map boundaries or the equivalent finite local incident connected-region hypothesis of that companion. Set F_i=cl U_i, and call v full when v belongs to all six F_i. The full-site unit-edge graph has degree at most three: every unit circle contains at most three full sites, and if exactly three, its center is full. At a full site with three unit full neighbors in distinct projective (unoriented) axes, the six local open regions are exactly the six sign sectors of the three unit circles centered at those neighbors, each with a different hue. These are independently audited prior results, essential to the applications.

The companion `full-regular-prism-ports.md` established the necessary synchronized directed-edge port conditions, equilateral triangle parity, and regular polygon-prism exclusion for n≠4. The new contributions here are:

(A) In the uniformly separated finite or periodic geometric network setting, the exact port conditions are also SUFFICIENT for proper coloring of sufficiently small open disks with six distinct sector hues near every prescribed site (omitting circle arcs and centers).

(B) For two such full sites at distinct distance <2, a common unit-circle center with generic tangent directions at both sites forces all four omitted-pair cross-intersections. Violation forces an open forbidden region, not a merely isolated point. This is a new global availability condition beyond pairwise full-site ports.

(C) Exact 324-case compiler for BOTH equilateral apexes of a unit edge, yielding five survivors. Consequence: no distinct eight vertices of a translated unit rhombus (any three unit generators) can all be full. This closes the formerly exceptional square prism and, with the earlier regular polygon-prism theorem, excludes all distinct regular polygon prisms.

(D) At most 600 full degree-three nonantipodal sites can lie in any open disk of radius one, with no uniform minimum separation assumed. This gives uniform quadratic growth for that subset even in nonperiodic locally finite maps, and materially strengthens global graph-counting arguments.

(E) A concrete square prism has a legal port assignment and actual proper six-hue local disk regions of radius 1/20 at all eight full-support centers. It has no extraneous unit edges or additional common unit-circle center of any three of its sites. As (C) shows, these regions cannot extend unchanged to a dense-open proper whole-plane six-coloring. This separates local port realizability from global availability.

The prior geometric connected-region sign exclusions also build on Sokolov–Voronov, arXiv:2502.01958, DOI 10.1016/j.disc.2026.115321. No unrestricted plane conclusion follows here; a proper six-coloring might not have such a locally finite map, or might not have any degree-three full sites.

## 1. Notation and local ports

At full site v with three prescribed nonantipodal unit neighbors, let n_j=w_j-v. The exact signs near v for a displacement a are determined by
             D_j(a)=|a-n_j|²-1=|a|²-2 n_j·a.
Call negative NEAR and positive FAR. In every sufficiently small centered circle of radius r>0, the two boundary directions associated to n_j have n_j·(a/r)=r/2. Their angular displacement from the two tangent rays (the directions perpendicular to n_j) is arcsin(r/2), tending to zero with r. Since the six tangent rays are distinct, their cyclic order persists uniformly at small r. Each of the six actual open sign sectors is connected: on each radius the direction ranges between two continuous successive boundary angles, so the region is parameterized by radius and a parameter in (0,1). All six different hues have v in their closures.

For edge vw, define n=w-v and e the +90° rotation of n. Use the SAME e direction at both endpoints to name physical tangent sides + and −. For each hue h record the near/far sign relative to the other site at each endpoint, and a tangent side τ∈{+,−,0}: τ is + or − if the corresponding sector borders that physical tangent ray in the limiting cyclic order, and 0 otherwise. No sector borders both ± rays because each angular sector has length strictly less than π.

The earlier port necessity states:
 (i) each hue's near/far sign agrees at the two ends;
 (ii) if a hue borders a tangent ray at both ends, its two physical tangent sides agree in the near case and are opposite in the far case.
Equivalently, if s=+1 for near and −1 for far, then τ_v τ_w=s whenever both nonzero (using physical tangent sides). The directed port convention at each endpoint instead uses +90° from the vector toward its neighbor; these directed sides differ by reversal across an edge, so the test is `−tau_v*tau_w===s` when both nonzero.

For completeness, sign synchronization follows by connectedness: if hue h near v is inside the circle around w, points of that hue sufficiently close to w must have distance <1 to some fixed point of its v-sector. Unit-freeness and connected product give that sign throughout the pair of sectors. A contrary sign relative v in the w-sector gives a pair at distance >1 by taking v-sector points near v. The tangent condition follows by approaching points on the corresponding circle arcs from the sectors. In coordinates v=0,w=(1,0), write actual points as v+a,w+b. Then
 |w+b-(v+a)|²−1=D_v(a)+D_w(b)−2a·b,                 (1)
where D_v(a)=|a|²−2n·a, D_w(b)=|b|²+2n·b. Along the two respective circle arcs D_v=D_w=0. For nonzero sufficiently small a,b on these arcs, their signed tangent components dominate their normal components. If the near tangent sides are opposite, then a·b<0, giving distance >1; approach these arc points from the hue sectors while keeping the strict inequality, contradicting the already fixed near pair sign. If the far tangent sides agree, a·b>0 gives distance <1 and the analogous contradiction. This is the companion's port restriction, not a new necessity claim.

## 2. Exact local sufficiency of the port conditions

Let X be a finite or uniformly discrete infinite set of distinct sites equipped with its *actual* unit-edge graph, each degree exactly three and all three neighbor axes distinct. For the infinite assertion require (a) a uniform positive separation between distinct sites, (b) a uniform positive gap of nonunit intersite distances from one, and (c) a uniform positive angular separation between the six tangent rays at every site. A periodic locally finite configuration with finitely many site orbits satisfies these automatically when all the actual degree and axis assumptions hold. Assign each site's six limiting sectors bijective hues, with ports compatible on every actual unit edge.

Then there exists a common epsilon>0 such that the actual six sign sectors in each open epsilon-disk, using the three exact circles rather than straight tangent lines, form proper dense-open hue regions on the union of the disks. All prescribed centers have full closure support *in this partial coloring*.

Proof. Choose a common tangent-ray separation lower bound delta>0, and a fixed 0<kappa<1 with arctan(kappa)<delta/4. Choose epsilon small so that arcsin(epsilon/2)<delta/4 and the actual six crossings remain in the same cyclic order. A displacement direction within arctan(kappa) of a particular tangent ray then belongs, away from actual circle boundaries, to one of the two sectors indexed immediately adjacent to that ray: no other actual boundary direction can enter this angular neighborhood, by the separation and shift bounds. Thus its hue's prescribed tangent-side record at that edge is the particular side. Also choose 2 epsilon<1, below the minimum distinct-site separation, and below the nonunit gap of intersite distances from one. Finally put c=kappa/sqrt(1+kappa²), and ensure 3 epsilon<2c.

The construction excludes each site's center and the three actual circle boundaries inside its disk. Every remaining point belongs to exactly one of the actual six sectors, and the union of those sectors is open dense in the disk. Two points of one hue in the same disk have distance <2 epsilon<1. Two in different nonunit-separated disks cannot have distance one by the triangle inequality and uniform gap. Consider only a unit edge vw and two same-hue points v+a,w+b. Set n=w-v, e perpendicular as in Section 1. Decompose a=(x,y), b=(x',y') in the common orthonormal (n,e) frame. Their two signed disk margins D_v,D_w are nonzero and have the same sign by port synchronization. There are two cases.

If |x|≤kappa|y| and |x'|≤kappa|y'|, then y,y' are nonzero and each point's sector borders the tangent side given by the sign of that component as just proved. The physical tangent-side compatibility says y y'>0 for near-near and y y'<0 for far-far. Also |xx'|≤kappa²|yy'|<|yy'|. Hence the dot product a·b=xx'+yy' is strictly positive in the near case and strictly negative in the far case. Identity (1) gives the correct strict sign (<0 in near, >0 in far).

Otherwise at least one point, say a, has |x|>kappa|y|, and therefore |x|>c|a|. Its margin satisfies
       |D_v(a)|≥2|x|−|a|²>(2c−epsilon)|a|>2epsilon|a|≥2|a·b|.
The other margin has the same sign. Consequently (1) again has that strict sign. The case in which just b is away from a tangent is symmetric. All potential unit pairs have been checked.

This is a constructive sufficiency for the precise *local disks*. In particular no additional intersite conditions besides actual unit edges and uniform gaps are needed for this restricted domain. For any finite unit-distance graph entirely contained in the union of the open disks, a sufficiently small common translation keeps its vertices inside that union and avoids the finitely/locally-finitely many omitted curves (or just use the dense open domain and a finite intersection of translated open dense sets). Thus the graph is 6-colorable. Compactness gives an ordinary pointwise proper six-coloring of the union of open disks. That consequence does not assert that the specific sector labels extend to every omitted boundary point, nor that the disk union is dense in the plane.

## 3. External circle centers: independent signed offsets and four-hue sightings

Now return to the hypothetical locally finite whole-plane map. Let v,w be two distinct full degree-three sites with nonantipodal neighbor axes and 0<|v−w|<2. Their two distinct common unit-circle centers x satisfy |x−v|=|x−w|=1. Fix either such x. Call it generic for the pair if neither vector x−v nor x−w is parallel to any of the three full-neighbor axes at the corresponding site. The proof need not assume x is uncolored or not itself full.

At v, write n=x−v, and take a directed tangent ray e perpendicular to n. By genericity e and −e fall strictly inside two limiting sectors, opposite in the six-cycle (the set of six tangent rays is antipodally paired). Write their cyclic labels, starting at e, as h_0,h_1,h_2,h_3,h_4,h_5. The two open half-planes separated by the tangent line have directions meeting exactly the four sector labels
             {h_0,h_1,h_2,h_3} and {h_3,h_4,h_5,h_0}.
Their omitted pairs are {h_4,h_5} and {h_1,h_2}. The same statement at w gives two omitted pairs there.

We prove that all four choices (one half-plane at each site) can be simultaneously realized as actual hue sightings on a unit circle with center arbitrarily close to x. Put n_v=x−v and n_w=x−w. These two unit vectors are linearly independent because the distinct centers v,w have separation strictly between zero and two. Given any desired signs σ_v,σ_w∈{−1,+1}, solve the exact two real linear equations
                 n_v·eta=σ_v,    n_w·eta=σ_w.
This is possible by invertibility. For t>0 sufficiently small, set X_t=x+t eta. At v choose, for each of the four hue sectors intersecting the desired open half-plane σ_v n_v·d>0, a fixed unit direction d strictly inside that limiting sector and this half-plane. In particular both endpoint hues are available by choosing directions slightly into the half-plane from their interior tangent directions. For each selected d consider
      f(t,r)=|v+r d−X_t|²−1
             =−2r n_v·d+2t n_v·eta+|r d−t eta|².
Then f(0,0)=0 and ∂_r f(0,0)=−2 n_v·d≠0. The real implicit function theorem gives a solution r(t) with r(0)=0,
                     r'(0)=(n_v·eta)/(n_v·d)>0.
Thus r(t)>0 for all sufficiently small t>0 and r(t)→0. The fixed direction d is strictly interior to its limiting sector, and the actual boundaries converge to their tangent rays, so v+r(t)d belongs to that actual open hue sector for small t. Its distance to X_t equals one exactly. Apply the same argument at w with the independently prescribed sign σ_w. Only eight fixed directions are needed, so all witnesses exist simultaneously for all sufficiently small t>0.

If a pair of omitted sets at v,w is disjoint, the union of their two four-hue sets is all six hues. The corresponding X_t sees all six on its unit circle, by actual open hue witnesses. Moreover, translating all those witnesses by a sufficiently small common vector Δ keeps every witness in its open hue and gives the same sighting at X_t+Δ. Hence a nonempty open disk of centers sees all six hues on their unit circles. No point of that disk can belong to any U_i, contradicting that their union is dense. This is why the limiting common center x need not itself be an interior point, and the argument works even if x belongs to a boundary or is itself a full site. (If x were full, it would in fact be among the full neighbors of v and w, so the stipulated genericity could not occur.)

We conclude the **external-center cross-intersection rule**: at each generic common unit-circle center, both omitted pairs at v intersect both omitted pairs at w.

Equivalently, the two endpoint hues {h_0,h_3} at v and at w must be the same unordered pair, and the two omitted 2+2 partitions of the remaining four hues must be transverse, i.e. each part at one site meets each part at the other. Proof: within each site the two omitted pairs are disjoint. Each of the two pairs at the second site must meet both disjoint pairs of the first; its two elements must be one from each. They therefore both lie in the same four-element union. Since the second pairs are disjoint the two unions agree, so the endpoint complements agree, and transversality is exactly the four intersections. Conversely this condition gives all four intersections.

Notice that this proof uses the local open sector geometry at the two full degree-three sites, not just their six-label closure lists. It does not claim any such conclusion for disconnected islands accumulating at a point in an arbitrary dense-open sample.

## 4. Exact 324-case paired-apex table for a full unit edge

Let v=(0,0), w=(1,0) be full of degree three with distinct axes. The common unit-circle centers are the equilateral apexes x_+=(1/2,sqrt(3)/2), x_-=(1/2,-sqrt(3)/2). Their normal directions from v have angles 60°,300°, from w 120°,240°. Assume both generic for the pair. Therefore the two other projective axes at each vertex avoid the 60°,120° axes (as well as the edge's 0° axis). In the SAME global direction frame at both vertices, classify the two remaining axes in ascending projective order in [0°,180°) by membership in
 I_0=(0°,60°), I_1=(60°,120°), I_2=(120°,180°).
The six ordered type pairs are 00,01,02,11,12,22. Their cyclic ray/port/sighting combinatorics do not vary within the type: moving a non-edge axis within its interval, without exchanging the ordered axes, cannot cross another tangent ray or either apex tangent direction. Reversing a non-edge directed vector does not change the six boundary-ray positions or the edge's near set. The relative orientations of non-edge signs are irrelevant for the two-site test; they only impose extra restrictions elsewhere.

For integer representatives choose other axes 60i+20,60i+40 in type ii and 60i+30,60j+30 in type ij (i<j), with edge axis 0°. Sort the resulting six tangent-ray angles modulo 360°. Their cyclic sector labels may be any bijection. Normalize the first site's permutation to identity in increasing ray order, valid by a global hue relabeling. At the second site enumerate all 720 permutations; first check the exact port condition, with directed normal angle 180° there and 0° at the first. Every type pair leaves precisely nine port-compatible permutations. Next check the cross-intersection rule at both equilateral apexes. The omitted pairs for each apex are obtained by finding the unique sector j containing its +90° tangent direction strictly, then taking sector labels (j+1,j+2) and (j+4,j+5), with indices modulo6.

The exact standalone integer-angle verifier is `verify-full-site-apex-pressure.js`. It computes signs via doubled midpoint angles, not floating trig, and all comparisons and subsets exactly. Its both-apex survival count matrix, in type order (00,01,02,11,12,22), is:
                00 01 02 11 12 22
           00    0  0  1  0  0  0
           01    0  0  0  0  0  0
           02    1  0  1  0  0  1
           11    0  0  0  0  0  0
           12    0  0  0  0  0  0
           22    0  0  1  0  0  0
There are 36 type pairs × 9 compatible permutations = 324 cases before the additional test, exactly five after. The normalized surviving second-site permutations in increasing-ray sector order are:
  (00,02): (1,4,5,3,0,2);
  (02,00): (0,4,5,1,3,2);
  (02,02): (3,0,5,4,1,2);
  (02,22): (1,3,5,0,4,2);
  (22,02): (4,1,5,0,3,2).
These are *necessary* local compatibility patterns; unlike the port-only local disk theorem, they do not assert extension to the surrounding whole plane.

## 5. No translated unit rhombus prism of full sites

Let a,b,c be unit vectors in the plane. Suppose the following eight sites are all distinct:
         P={i a+j b+k c:i,j,k∈{0,1}}.
Assume all eight are full in a locally finite hypothetical six-hue proper map. Every cube edge (changing one index) has length one, giving three distinct full neighbors at each site. By the prior full-site degree cap these are the ONLY full neighbors, so there can be no additional unit edge between any pair of the eight sites.

The three generator axes are distinct: if two unit vectors agree or are opposites, some two of the eight binary sums coincide. Nor can the projective separation of two distinct generator axes be 60°: their actual angle would be 60° or 120°, so their difference or sum respectively is another unit vector. In the first case the two single-generator binary sums have distance one; in the second the zero sum and the two-generator sum do. Both are non-cube edges (their binary indices differ in two places), a fourth full neighbor contradiction.

Therefore both equilateral apexes of every edge are generic: the direction from either endpoint to either apex is at projective separation 60° from the edge axis, which is none of its three generator axes. At any particular cube edge along a given generator, the two other projective axes at both endpoints are IDENTICAL (the actual orientations may reverse, which does not affect the type). The table of Section 4 shows the only surviving equal-type pair is (02,02). Relative to this edge axis, one of the other two axes is in the forward interval (0°,60°), the other in (120°,180°), in the common projective frame.

Order the three distinct axes cyclically on the projective angle circle of circumference 180°. Applying this equal-type conclusion to each of the three generator-axis edge directions implies both projectively adjacent gaps at that axis (one clockwise, one counterclockwise) are strictly <60°. Hence all three cyclic gaps are strictly <60°. Their sum must be 180°, contradiction.

Thus no such distinct eight-site unit rhombus prism can be all full. This includes all translated regular unit squares, closes the n=4 exception of `full-regular-prism-ports.md`, and actually covers arbitrary unit rhombi. It does not claim exclusion of every irregular quadrilateral prism (the equal-axis property above uses the parallelogram generator geometry). In combination with that companion's previous n≠4 result, every translated regular unit-edge n-gon with disjoint original and translate, n≥3, is excluded as an all-full configuration.

## 6. A uniform 600-site packing bound

Let X consist of full sites of degree exactly three and with nonantipodal neighbors in the hypothetical whole-plane map. Each v∈X has a cyclic ordering of all six hue labels in its six positive-opening local sectors. Identify orderings under rotation and reversal of the cycle. There are 6!/(6·2)=60 types: every cycle of six distinct labels has trivial stabilizer in these 12 dihedral operations. Importantly, two sites of the same type have the same three possible unordered opposite-label pairs. For each such pair E, the remaining four labels are partitioned into the same two unordered omitted adjacent pairs, independent of which member of E is the first endpoint or which circular orientation is used. Indeed, for cycle (h_0,...,h_5) with E={h_0,h_3}, the two omitted pairs are exactly {h_1,h_2} and {h_4,h_5}; reversing or rotating the cycle while keeping the same E only exchanges them.

Consider distinct v,w∈X of the same type with |v−w|<2. For either of their two common unit-circle centers x, genericity at both endpoints is impossible. Otherwise Section 3 requires the same opposite endpoint pair and transverse omitted partitions at both. But same cyclic type and same endpoint pair give identical two-part partitions, with one part disjoint from the other, contradicting cross-intersection. Thus for EACH of those two distinct x, at least one endpoint, say v, has the direction x−v parallel to a full-neighbor axis. Since |x−v|=1, this means x is precisely one of the six centers v±n_j for its three unit neighbor vectors n_j. Such a statement remains true if x itself is full; genericity would already be absent, because x would be a full neighbor.

We count directed incidences (v,x,w) where v,w are distinct full sites in X of the chosen cyclic type, |x−v|=|x−w|=1, and x=v±n_j. For each v there are six distinct candidates x (nonantipodal and distinct axes).
- The three actual neighbors x=v+n_j are full. The prior unit-circle cap says S(x,1) has at most three full sites, one of which is v. There can be at most two choices of w for each of these three x.
- The three reflected centers x=v−n_j cannot be full. Each is a unit distance from v, distinct from all three existing neighbors by the nonantipodal condition, and would be a fourth full neighbor. If S(x,1) contained three full sites, the prior three-full-neighbor theorem would make x itself full. Thus S(x,1) contains at most two full sites, including v. There is at most one choice of w for each of these three x.

Consequently every v gives at most 3·2+3·1=9 directed incidences, even counting all full sites w rather than only its own type. Now take any finite N-site subset of the same type in any open radius-one disk. Every unordered pair has positive separation <2, and has two distinct common unit-circle centers; each such pair and each center must be accounted by at least one directed incidence, as just proved. These are distinct triples when the pair or center changes. Therefore
                  N(N−1)=2 binom(N,2) ≤ 9N.
So N≤10 (also trivial for N=0). Every finite subset obeys this bound, hence the whole chosen type contains at most 10 sites in that disk. Summing the 60 dihedral types gives at most **600 full degree-three nonantipodal sites in an arbitrary open disk of radius one**.

In particular any bounded-radius region contains only uniformly O(R²+1) such sites, independent of its location. For example cover a closed disk of radius R by the unit squares of a fixed square grid that meet it; each closed unit square lies in an open disk of radius one about its center, and at most (2R+3)² squares are needed (an integer ceiling may also be used conservatively). This establishes polynomial growth without assuming a uniform positive separation of X. The restriction to these full cubic nonantipodal sites is essential; no analogous bound for arbitrary lower-degree sites or all dense-open closure supports was proved.

This packing bound can be combined with the new paired-apex table to constrain entire cubic components. The subsequent companion full-site-low-degree-radius22.md develops a counting argument; the present proof does not rely on it.

## 7. Exact positive local example, and its limit

Take the square prism with scaled integer coordinates (multiply actual coordinates by 5):
       0=(0,0), 1=(5,0), 2=(5,5), 3=(0,5),
       4=(3,4), 5=(8,4), 6=(8,9), 7=(3,9).
The translation vector is (3/5,4/5), of unit length. The verifier computes every pair's squared scaled distance: exactly 12 are 25 (the cube edges), each vertex degree three. The minimum nonzero squared scaled distance is 5, the maximum nonunit distance squared below 25 is 20, and the minimum above 25 is 50. Thus a common disk radius epsilon=1/20 has separated disks, with nonunit intersite distance gaps >2 epsilon=1/10: indeed sqrt(20)/5<9/10 since 4·20<81, and sqrt(50)/5>11/10 since 4·50>121. Also sqrt(5)/5>1/10.

At every site, the six limiting tangent-ray vectors in counterclockwise order are the common scaled vectors
        (5,0), (0,5), (-4,3), (-5,0), (0,-5), (4,-3).
Index sector j between ray j and the next ray, modulo 6, using its corresponding actual boundary arcs at each positive small radius. Use the six labels in each site's row:
       0:  0 1 2 3 4 5
       1:  2 5 0 4 1 3
       2:  4 3 1 0 5 2
       3:  3 5 4 2 0 1
       4:  4 3 1 0 5 2
       5:  1 4 2 5 3 0
       6:  5 0 3 4 2 1
       7:  0 2 5 1 3 4
All geometry and port checks here are exactly verified by the same standalone JS. The sum of the two bounding tangent vectors is an interior ray for each sector (both lengths equal, angle gap <π). Its dot product with the directed edge vector gives the near (+) or far (−) sign. A bounding ray perpendicular to the edge has directed tangent sign given by the sign of the cross product. The verifier checks all 12 edges and all six hues by the port predicate. Thus the assignment passes Section 2.

For the explicit radius 1/20 we use kappa=1/4. The minimum positive angular gap between consecutive rays is delta=arcsin(3/5); every actual boundary moves by at most arcsin(1/40). This gap bound follows from the displayed ray vectors (cross product at least 15 and length product 25), with the consecutive angles all ≤π/2 by their nonnegative dot products. The ray order remains unchanged since twice the angular shift is <delta (2 arcsin(1/40)<π/2 and its sine is <1/20<3/5). More importantly, atan(1/4)+arcsin(1/40)<delta: both sums are <π/2, and the sine of the left side is at most 1/4+1/40=11/40<3/5. Thus a direction within atan(kappa) of a given ray can meet only the two actual sectors adjacent to that ray, exactly the property used in Section 2's proof. Finally c=1/sqrt(17)>1/5, and 3 epsilon=3/20<2c. All quantitative requirements of that proof (with the explicitly verified angular-neighborhood property in place of the conservative delta/4 margins) hold. Hence these actual open sectors, in radius-1/20 disks, are a proper local six-hue coloring having all eight centers in the closures of all six hues.

The verifier also checks every one of the 56 triples among these eight sites for a common unit-circle center, using exact integer rational circumcenter formulas in scaled coordinates. A collinear triple cannot lie on a circle. Each noncollinear triple's rational circumcenter is determined uniquely by two linear equations; the radius test uses squared integer differences. Exactly eight triples have radius-one circumcenters, and each such center is one of the eight prescribed sites with precisely its three cube neighbors. There is no exterior circle with three or more such full sites. Thus the positive local example does not already violate the earlier three-full-site circle incidence law.

One may periodically repeat this eight-site local module by translations of 4 Z² with identical hues, since different modules' closest centers are separated by more than 2 (coordinate ranges [0,8/5] and [0,9/5]), so all their disk interdistances exceed one. This provides a periodic, disconnected, noncollinear network of actual local full-support disk patches. It is not a dense plane coloring. Indeed Section 5 rules out extension of even a single module's full supports to the stated class of locally finite whole-plane maps. In any such extension the exact positive-sector structure and paired-apex condition would apply, contradicting the table. The obstruction also says why a locally legal circular port arrangement is not by itself sufficient for global patching.

## 8. Replay

The companion exact JS reports:
- 324 port-compatible type pair assignments, exactly 5 both-apex survivors, matching the matrix and five permutations of Section 4.
- 8 example sites, exactly 12 unit edges, all six hue ports verified at every edge.
- 56 triples, exactly 8 unit-radius circumcenters, all at prescribed degree-three sites.

All finite calculations use exact small integer arithmetic (well inside the safe integer range), no numerical optimization, no sampled distance tests. Analytic arguments in Sections 2–3 and 5–6 supply the continuous geometry and global counting, independently of any numerical approximation.

## 9. Limits and next step

The external-center condition depends on a real transverse circle intersection and strict tangent genericity at both full sites. Resonant cases (a common-circle-center direction parallel to one of the full-neighbor axes), antipodal neighbor axes, and full sites of degree below three require different local analysis. No full nonresonant component theorem is claimed without the additional graph counting. Above all, nothing here forces an arbitrary hypothetical plane six-coloring to admit a locally finite map or any full cubic sites. The constructive disk theorem and explicit example show exactly where local realization is possible, while the external availability test and uniform packing constrain extensions.