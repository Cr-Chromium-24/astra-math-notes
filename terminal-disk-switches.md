# Terminal triples: the closed unit disk

Working mathematical manuscript. Hand proof; not peer reviewed. We continue under the hypotheses of [the triple trace](terminal-triple-traces.md), including the order bound three and the transverse-witness rule there. We use its no-swap, lift, winding and proximity-class conclusions. This argument uses the actual circle and the disk it bounds; it does not require a finiteness assumption on the supports or their components.

**Conclusion.** At every p∈Z of type A the following two restrictions hold in the closed unit disk D centered at p.

* **No fork.** There do not exist two types occurring in Z∩D which, with A, are three distinct triples from four labels.
* **Private pair.** Some pair in A is retained only by type A among the sites of Z∩D.

Write p=0 by translation, rₜ=eₜ, B for the complementary type. Angles are in degrees.

## 1. Boundary steps and disk meshes

Select any B labels at generic bearings of a fine subdivision of the boundary. On every sufficiently short subarc whose endpoint choices i,j differ, some site of the subarc has robust edge ij. Indeed by compactness and the absence of the full B list on the rim, only i,j among B are then available on the subarc. An interval with both labels suffices. Otherwise, by local constancy at the endpoints and density of locally constant positions elsewhere, there is an interior meeting x of the closures of the sole-i and sole-j B traces. If the list is just i,j there, use robust connectedness. Otherwise there is one more label a∈A.

In the latter case take arbitrarily small polar rectangles about x, admitting only a,i,j. The two angular ends can be chosen at the two sorts of sole positions; by shrinking radial thickness, one end misses j and the other misses i. There is no connected subset of Fₐ spanning the radial levels 1−δ,1+δ since p carries a. Hence there is a path between the angular ends avoiding Fₐ. It meets a site with exactly i,j by connectedness. Such sites have robust edge ij, and closedness proves the assertion at x.

Here is the rectangle detail. On a fine triangulated grid color each vertex bad if its closed star meets Fₐ, good otherwise. Either a good edge-path joins the angular ends or a bad edge-path joins the radial levels. To see the alternative, add four exterior vertices joined in cyclic order, cone each side to its own vertex, fill the corner triangles and give the exterior vertices the colors of the desired respective crossings. The mixed-edge midpoint curves in this triangulated disk pair the four mixed outer edges without crossing. A curve between consecutive outer edges has a connected chain of vertices of the color opposite their common endpoint on the corresponding side of the curve, joining the two opposite outer vertices of that color. Removing those exterior vertices gives the desired interior grid path including its endpoints on the sides. If only bad crossings were available on arbitrarily fine grids, a Hausdorff limit would give the forbidden connected crossing in Fₐ.

We describe a general mesh convention, also for later use on larger closed disks. Component means connected component. For each hue i in a closed disk D use the components of the relative open ε-neighborhood of Fᵢ∩D as its **clusters**. There are finitely many: each contains a point of the compact set and distinct clusters must have such points at separation at least ε. Every point of Fᵢ∩D in the closure of a cluster belongs to that cluster by local connectedness of the open neighborhood. As ε decreases to zero, subsequential Hausdorff limits of cluster closures for a fixed hue are compact connected subsets of Fᵢ∩D. Each has diameter at most one by nonstraddling against any of its own points, so at fixed D all cluster diameters are below two for sufficiently small ε.

Cover D by small relative balls centered in D where all lists and robust graphs are contained in those of the center, using the finite closed vertex and edge loci. Take radii below ε/4 and tending uniformly to zero as the triangulations are refined. Use arbitrarily fine triangulations subordinate to these covers, with curved boundary edges and with all nonboundary edges in the interior except possibly their endpoints. Boundary vertices can be taken generic and avoiding any prescribed finite list of bearings, by a slight adjustment or rotation at sufficiently fine scale. Choose a containing chart and its center for each triangle.

Assign each vertex an available label, using B at the boundary of our unit disk. Join the choices on each internal edge by a word following robust edges in the union of the robust graphs along that edge. This union is connected: each graph is connected and a separation of the union would separate the edge by the closed support sets. At a boundary edge of the unit disk use the direct step of the first paragraph or a constant word. For any disk on which no special boundary choices are needed, use the ordinary graph words also on its boundary. Reverse the same word for reversed traversal.

In each triangle all steps lie in the center graph. Lift each label in the words to its cluster: all occurrences in that chart, including the center, use the same cluster by convexity of the disk and the small chart radius, and the lifts on common edges agree since every used label occurs on the edge. The oriented triangle word is closed. Its edge chain is zero unless the center lies in Z, in which case it is an integral multiple of the triangle on the three lifted labels, by flow balance. Call a nonzero multiple a charge. Summing cancels all interior edge words. For our unit disk the literal boundary chain after forgetting clusters is d times the oriented label triangle boundary on B, by [the lift, §2](terminal-triple-traces.md). Indeed the lifted integers at the boundary choices change by 0 or ±1 on each sufficiently short edge by the local inclusion property. The full increment is 3d and the signed flow on each of the three label edges is d.

## 2. A terminal veto, including the boundary

Type B never occurs in Z∩D by complementary separation. Let U={a,i,j} with a∈A and i,j∈B. Call U admissible if its complementary type V does not occur in Z∩D. In the mesh just described **no charge of an inadmissible U occurs**, for sufficiently small charts, with a finite set of exceptional rim bearings avoided as vertices.

Indeed, if both U and V occur they must be at antipodes s and q=−s, respectively, by complementary separation. These are the only possible sites of these two types in Z∩D. Near p the circle Γ_q is covered by U, hence has an a through-arc there since p carries only A. No point of Γₚ except perhaps s carries a: all other directions are transverse to that arc or give q itself. A point on the arc other than p is strictly farther than one from s, so nonstraddling against the arc including p forbids a at points of the strict interior of D sufficiently close to s. Thus near s, D except for s misses a. Avoid these finitely many s as vertices. No triangle with center s can use a on any internal edge, and boundary words use only B, proving the veto.

## 3. Where an oriented edge can contribute

Fix a pair i,j in B and write the remaining label as k. Orient and number B so d>0 and i,j,k have residues 0,1,2 in that order, interchanging the names i,j if needed. By the triple trace d≥3. Let W consist of bearings with i,j both present; it is closed and has no two bearings 60 apart. Define the following subsets of the angular circle:

* T consists of t∈W for which rₜ and some z∈Z∩D of admissible type {a,i,j} are in the same component of Fᵢ∩D and also in the same component of Fⱼ∩D.
* M is W together with the shorter closed arcs between distinct t,u∈W for which rₜ,rᵤ share both respective components as above.

All such shorter arcs have length strictly less than 60 by component diameter and the forbidden spacing. Sharing a component in a compact space is a closed relation by Hausdorff limits of continua. Thus T and M are compact; the shorter arcs vary continuously, allowing also a point arc.

At a bearing in the interior of such a joining arc the two shifts by ±60 both miss i,j. Indeed each shifted point has distances to the endpoints strictly on opposite sides of one, while those endpoints are connected within each of the two hues. At a generic bearing of W the same conclusion follows from the two through-arcs. Consequently at generic bearings of M both shifts carry just k among B. Every generic point in M is interior to a nondegenerate interval in M: this follows from the joining arcs or local constancy at a point of W. Each nondegenerate component I of M is a closed interval of length strictly below 60. In fact the shifts carry k on its entirety by closedness and density; length greater than 60, including the whole circle, is impossible by transverse unit chords within such an arc. The endpoints belong to W, excluding equality. On I itself k is absent by the shifted through-arcs in the interior and the W lists at the endpoints.

For an integer level h put

                             N(h)=floor((h+2)/3).

In a walk by steps of 0 or ±1 this function counts net i-to-j crossings. At any bearing outside M it is independent of the member of H(t) used since W is avoided. Work on the real angular line with periodic sets lifted from the circle, H(t+360)=H(t)+3d.

**Cut assertion.** Between generic bearings a<b outside M with b−a<360 and [a,b] missing T the two values of N are equal.

Otherwise, on arbitrarily fine meshes as ε tends to zero, take boundary vertices approaching the cuts. The N values there are unchanged by local constancy. Thus some ordered pair of i,j clusters has nonzero net i-to-j count in that boundary segment. Choose such a cluster pair on each mesh, and one of its crossing steps inside the segment. After passage to subsequences the steps limit to a point rₜ with t∈W strictly between the cuts. The cluster closures limit to connected sets in the respective closed hues containing rₜ.

If the net count for this cluster pair on the whole circle is nonzero, some charged triangle uses it, by interior cancellation. Its center is of an admissible type {a′,i,j} by §2 and absence of B. Passing to a fixed type and a convergent subsequence of centers gives a common point of the two limiting connected sets and that type locus in Z. Thus t∈T, impossible. If the whole count is zero there must be a compensating step outside the segment with the same clusters. Its limit is another point of W, strictly on the other side of the cuts and sharing both respective components. Their shorter joining arc contains one of the cuts, impossible by avoidance of M. Taking one of these alternatives on a subsequence proves the assertion.

## 4. Two short arcs cannot cover T

There are exterior generic points outside M by §3. If T were empty the cut assertion would give zero net change of N in a full turn, using an intermediate exterior generic cut, contrary to d>0. On each open gap of the lifted T, therefore, N has one value on all generic points outside M in that gap, if any.

We may select **numerical** levels H′(t) at generic points, allowed to change a choice inside M, so that N(H′) is constant on the generic points of each gap. This is not a claim of support after modification. Use the least lifted level on T and outside M. On a nondegenerate M component I the allowed numerical choices for modification are the same two consecutive levels of residues i,j throughout I, since k is absent and the lifted pair cannot change along a connected interval. If a gap is wholly in M choose a constant level of the pair on it. Otherwise, for each I meeting the gap one can approach an endpoint of I in the gap from exterior generic points of the gap: travel from I toward a point outside M in that gap, and use maximality of the connected component and openness of the exterior. The exterior N value is attained by one of the two levels, by local inclusion at that endpoint. Use such a level for the generic points of I in the gap. Make the choices periodic up to increment 3d.

At generic positions the original chamber remains valid:

                       |H′(t+60)−H′(t)−d/2|≤1/2.

Indeed a modified slot has neighbors with just k among B, hence not themselves in M. Replacing one of the consecutive i,j levels by the other keeps each difference in its original chamber, since neither difference can be divisible by three.

Suppose T covered by two closed arcs of length at most 60. Shrink each on its compact part of T to length strictly below 60 since no pair in W is spaced by 60. Enlarge slightly, still below 60, to intervals with generic endpoints and with their union covering T in its interior. We can use disjoint intervals or two intervals with a common generic endpoint: split an overlap at such a point, or discard a redundant interval. Across the complementary gaps the net changes of N(H′) vanish. Hence across one interval of length l<60 its increase is at least two, since over a full turn it is d≥3. The level H′ itself increases there by at least four. On each translated interval at offsets ±60 the level therefore increases by at least three by the chamber bound. Their N values increase, so each meets T. Both translates miss the chosen interval, and their mutual circular distance is at least 120−l>60. A single remaining covering interval cannot meet both. This contradiction proves the assertion.

## 5. Counting the types

Recall the component sign comparison. For connected subsets C,C′ of one closed hue, either all cross distances are at most one or all at least one. Indeed if strict signs of both sorts occur then in C the sets with a strictly nearer and a strictly farther witness in C′ are disjoint relatively open and nonempty. Thus some x₀∈C is unit from every point of C′; likewise some y₀∈C′ is unit from all of C. Take y₀=0, x₀=e₀. Write x=eₛ in C, y=e₀−eₜ in C′. The diameter bound gives |s|,|t|≤60, and

              |x−y|²−1=8 sin(s/2) sin(t/2) cos((s−t)/2).

The last factor is positive. Fixing a nonzero s shows all t have a common weak sign by nonstraddling, and conversely. This precludes both strict signs.

By [the same-type comparison, §4](terminal-triple-traces.md) each type meets D in at most two proximity classes. Within one class any two terminals z,z′ in §3 are strictly within one. By the component sign comparison the rim points assigned to them are therefore at distance at most one from each other. Such points lie on a single arc of length at most 60: take one bearing and lift all others within 60 of it; the extreme separation is at most 60. By §4 it follows that T requires **at least two admissible types** {a,i,j} for each B pair i,j.

Index A by a₁,a₂,a₃ and B by b₁,b₂,b₃. Put

                 U_{jz}={aⱼ}∪(B∖{b_z}),   V_{jz}={b_z}∪(A∖{aⱼ}).

At least two U types per column z are admissible, so at most one V type per column occurs anywhere on Z∩D. This is no fork.

If no pair of A were private then the occurring V types would occupy all three rows, hence after reordering be exactly diagonal. Use the mesh sums modulo two, writing L for the charge coefficient of A and U,V also for the matrices of charge coefficients. There is no B charge, and the diagonal U entries vanish by §2. The boundary after forgetting clusters is the triangle B with odd coefficient. The A-pair equations give V_{jj}=L. For j≠x the mixed edge aⱼ,bₓ has zero boundary coefficient; it receives the diagonal V_{xx} and the off-diagonal U_{jz} with z the third index (the diagonal U and all other V vanish). Thus every off-diagonal U equals L. But each B-pair coefficient is the sum of one U column and is now even. This contradiction proves the private pair.
