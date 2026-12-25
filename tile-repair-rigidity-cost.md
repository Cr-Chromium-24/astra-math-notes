# Exact whole-tile rigidity and positive-density repair cost for the Pritikin heptagon scaffold

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a strong obstacle to a specific repair approach, NOT a proof that the plane needs seven colors. It establishes both a combinatorial rigidity (changing entire old tiles' hues is insufficient) and a quantitative necessity of nonnegligible changes inside the old colored stencil if one wants an actual six-coloring, even allowing irregular dense-open recoding. It identifies the need to substantially change tile interiors/topology instead of just filling the existing small holes or performing zero-area/vanishing-density repairs. No new feasible global redesign is claimed.

Credit: Pritikin's heptagon-with-holes tiling (D. Pritikin, *All unit-distance graphs of order 6197 are 6-colorable*, JCTB 73 (1998), 159–163, DOI 10.1006/jctb.1998.1819). Precisely the numerical stencil below is the project variant already used in https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/five-arbitrary-concentric-circles.md and the previous small-radii constructions. Prior regular polygon/map-type six-color obstructions (Sokolov–Voronov etc.) apply in more general map-like settings but do not give this concrete quotient uniqueness or positive-area repair cost against arbitrary measurable or dense-open recodings; no comprehensive priority claim is made. The underlying tiling itself is not new.

## 1. Old stencil and the two main conclusions

Work in physical units; integer coordinates below divide by U=100000. Take X=.922, Y=.50002, Z=.049, R=.014. Define closed convex heptagon
    P = ((R,0),(X-Z,0),(X+Z,Y/2),(X-Z,Y),(R,Y),(0,Y-R),(0,R)).
Let Q be reflection in x=X followed by translation (0,Y/2). In slab k use copies P_{k,j}=P+(2kX,(j+k/2)Y) and Q_{k,j}=Q+(2kX,(j+k/2)Y), with integers j,k. Their interiors are disjoint; uncut pentagons give a complete complementary two-stack tiling, and the cut corners leave small holes at the lattice L={(2kX,(j+k/2)Y):j,k integers}. Old labels are 0,1,2 on P and 3,4,5 on Q, by (j-k) modulo 3 in each palette. All old same-tile distances <1 and distinct same-label tile distances >1 as in the earlier manuscript (also replayed in the companion here); assign boundary points one incident label if not missing. We refer only to interiors for repair costs, so boundary conventions are irrelevant there.

**Rigidity.** In any proper six-coloring of the union of the OLD TILE INTERIORS that makes each whole tile interior monochromatic, those hues have exactly the old (j-k) pattern up to ONE global permutation. This also holds if each interior merely contains a dense open set of its designated hue, with the prescribed labels pairwise proper across all such dense portions. In either case no point (in the fully monochromatic case), or no nonempty open colored ball (in the dense-portions case), can be added within the explicit open defect disk B(0,1/200) at the zero lattice hole. Thus no whole-tile recoloring, color permutation of tile components, or keeping original tile-hue supports dense in every tile while merely coloring holes suffices.

**Repair cost.** Let M be the points IN OLD TILE INTERIORS where any proposed global weak measurable proper six-coloring differs from the old template hue at that point, using measurable representatives. This can be any arbitrary six-coloring's density-core representative after the weak transfer, or any closure-respecting weak extension of a dense-open recoding. Then the lower uniform area density of M in disks satisfies
    liminf_{T->infinity} inf_c |M intersect B(c,T)|/(pi*T²)
       >= pi*(1/200)²/(2XY) = (pi/40000)/.92203688 > 8.5e-5.
The strict decimal comparison follows from pi>333/106 (not needed for the exact bound). Thus every genuinely complete repair changes original-colored points on a fixed positive proportion of plane area, even before considering whether six-colorability is actually possible. For an arbitrary dense-open proper recoding V_0,...,V_5 (pairwise disjoint open unit-independent sets with dense union), count as removed/recolored each old-tile interior point not lying in its original V_i. The same lower bound holds for this set M_V. The dense-open union need not itself have full area; to infer the bound use its checked closure-respecting weak measurable extension retaining V_i a.e., so the actual missing-color set of that selected extension is a subset of M_V a.e. This is a design obstruction, not a universal density bound on all possible constructions relative to an arbitrary stencil.

All assertions hold also after a global permutation of the old labels or a rigid motion of the stencil. Exact checker: verify-tile-repair-rigidity.js.

## 2. Exact tile unit-adjacency panels and forced hues

Construct an abstract quotient graph whose vertices are the old open tile interiors, with edge whenever two interiors contain some pair at exact Euclidean distance one. We need only certain positive adjacency panels, not a complete list of nonedges. To certify an edge for two tiles A,B, check there is a pair of their closed polygon vertices at squared distance <1 and another pair at squared distance >1. Perturb the two witness pairs to interior points retaining strictness, possible for full-dimensional convex polygons. Their Cartesian product of interiors is connected (indeed convex); the continuous squared-distance function along a straight segment between the two witness pairs attains 1 at some interior-interior pair. Thus these are genuine unit adjacency edges of interiors, not approximations from a sampling grid.

All panels below reduce by translation to source tile row 0 slab 0 and the stated relative slab/row indices for the other tile:
- P to P and Q to Q within same slab with row differences +1,+2 (reverse edges give negative).
- P to Q in same slab with row differences -3,-2,-1,0,1,2.
- P to Q in preceding slab (relative slab -1) with row differences -2,-1,0,1,2.
- P to P and Q to Q in next slab (relative slab +1) with row differences -1,0.
The companion tests every required panel by exact vertex-pair integer squared-distance witnesses with both strict sides of U², 19 panels total. P and Q's half-row shift is already part of their reference coordinates; the slab translation adds kY/2 exactly. No unverified edge included.

In slab k, the three consecutive tiles P_{k,j},P_{k,j+1},P_{k,j+2} are pairwise adjacent, as are Q_{k,j},Q_{k,j+1},Q_{k,j+2}. All nine cross edges occur since row differences lie in [-2,2]. Together they form K6 in the **tile adjacency graph** (not six unit-distance planar sites!). Hence all six tile hues differ. Replace P_{k,j} in this K6 by P_{k,j+3}, leaving its other five tiles the same. The cross differences now lie in [-3,1], still all required edges, P triple consecutive. Thus another K6 shares five vertices and the replacement P_{k,j+3} must have exactly the former hue of P_{k,j}. Next replace Q_{k,j} by Q_{k,j+3} in that second K6; both triples are now shifted j+1,...,j+3, all cross edges. This forces Q_{k,j+3}=Q_{k,j}. Applying at every integer j proves both stacks periodic in hue modulo 3, with exactly three distinct hues each, disjoint between P and Q. Denote their palettes in slab k by A_k and B_k=complement A_k.

Use the cross panels between P in slab k and Q in slab k-1: their two consecutive triples with the same row index range form K6 (relative differences [-2,2]). Thus A_k disjoint from B_{k-1}, and both have size 3 with total6; A_k=complement B_{k-1}=A_{k-1}. Hence all P use one common palette and all Q its complement. Adjacent-slab same-type edges from row j in slab k to rows j-1,j in slab k+1 force its hue to equal that of row j+1 in slab k+1: the latter three consecutive target rows exhaust the common three hues, two of which are forbidden by these adjacencies. Consequently for each type its hue depends only on j-k modulo3, exactly the old labeling up to a single global permutation of six labels (the two initial ordered three palettes determine it). This proves quotient rigidity.

For the dense-open designated portions version: if two adjacent open tile interiors both have a dense open subset of the same intended hue, fix an actual unit pair x,y in their interiors and choose a sufficiently small open translation neighborhood preserving both interiors. The translations placing x in its dense-open intended subset form a dense open set of translations there, as do those placing y in its intended subset. Their intersection nonempty, so an exact same-hue translated unit pair would violate properness. Thus the intended labels also satisfy all quotient edges and are forced as above.

## 3. Exact hole disk and six rational unit witnesses

Take rho=1/200=.005. The full open B(0,rho) lies in the missing corner hole: near the origin the uncut tiling consists of four adjacent flat corners in the four quadrants, each cut along legs R from the origin. Precisely P in slab0 rows0 and -1 and Q in slab-1 rows0 and -1 meet at these corners before cut; the reflected Q vertical shift cancels the slab stagger. Each missing triangular corner includes its quadrant with |x|+|y|<R. Since 2*rho=.01<R=.014, the disk is in their diamond union and no surviving tile covers any of its points.

For each of the six old hues i, we supply an exact rational unit vector u_i such that the CLOSED disk of radius rho centered at u_i lies strictly inside one old tile interior of old hue i. The data use the rational parametrization t=num/den,
    u(t)=((den²-num²)/(den²+num²), 2*num*den/(den²+num²)).
The reference tile type a=0 means P, a=1 Q. Rows (hue,type,slab,row,num,den):
    0,0, 0, 0,   41,155
    1,0, 0,-2,  -65,144
    2,0, 0,-1,  -41,155
    3,1,-1,-1, -155, 41
    4,1,-1, 0,  155, 41
    5,1,-1,-2, -144, 65

The rational checker verifies squared radius exactly one for each u_i by integer equality. It checks the old tile hue from j-k residue. For each directed side of the counterclockwise convex polygon it requires the oriented cross product of the side vector with the rational center-minus-side-start vector to be positive and its square strictly exceed (rho*side-length) squared, using denominator clearing. This is precisely a distance more than rho from every bounding supporting line, on its interior side. Hence the full radius-rho closed disk around u_i is inside that tile's open interior. No approximate circle sampling or numerical closest-point search enters the verification.

Consequently for every x∈B(0,rho), the six points x+u_i are genuinely at distance exactly one from x and belong to interiors of six tiles having the six distinct old hues. By quotient rigidity this persists for any proper whole-tile six-coloring up to the common permutation. No hue is available at x. For the dense-portions version, suppose some open colored ball C⊂B(0,rho) were added in hue c. Take witness i whose intended tile hue is c. The translate C+u_i lies in the intended tile interior; its dense open set of hue c intersects C+u_i, giving a genuine unit pair back to C. Thus no dense-open extension can be accomplished while keeping each tile's designated hue dense in its interior.

## 4. Translation and exact repair-area charge

For any p∈L, the entire stencil translated by p has the same geometry, and all P/Q labels are permuted by cyclic row/slab residue shifts (translation by (2kX,(j+k/2)Y) changes old residue by j-k). Thus each translated hole disk B_p=B(p,rho) and the shifted witness disks
    W_{p,i}=B(p+u_i,rho), i=0,...,5
retain the properties above, with the six old labels on the six W_{p,i} still all distinct (possibly permuted).

Consider any full weak measurable proper six-coloring c. Recall its density-core property: there is a conull set T whose color classes are strictly unit-independent. In particular for any FIXED unit displacement u_i, almost every x has both x and x+u_i in T, by translation and finite union of null sets. This avoids an unjustified assertion that a.e angular properness holds for every exact direction without upgrading to density cores. For a.e. x∈B_p, let i be the unique index whose witness disk's OLD hue equals c(x). Its x+u_i cannot carry c(x), because both are typical unit neighbors. Thus x+u_i lies in M (inside old tile interior but different actual hue). Pointwise almost everywhere,
    sum_i 1_M(x+u_i) >= 1.
Integrating on B_p and translating each term gives the necessary repair charge
    sum_i |M intersect W_{p,i}| >= |B_p|=pi rho².                    (4)
This does not require preserving other tile hues or knowing the actual c(x), nor any locality of repair, regularity of boundaries, or common hue assignments near holes.

All witness disks W_{p,i} for DIFFERENT (p,i) are in fact disjoint even as closed disks. The companion checks this with rational arithmetic: compare u_i-u_j with every lattice shift (2kX,(l+k/2)Y). For |k|>=2 the horizontal gap alone is >=4X-2>2rho since unit vectors have horizontal difference <=2. For |k|<=1, |l|>=6 the vertical gap alone >=(11/2)Y-2>2rho. For the finitely many remaining k=-1,0,1 and l=-5,...,5 compare the exact squared distances using common denominators, excluding i=j,k=l=0. It checks strict distance >2rho in all 1182 comparisons. This includes different holes of one witness type and all pairs of types. Thus we can add the charges (4) with NO factor loss.

For any test disk B(c,T), each hole center p∈L∩B(c,T-2) has all W_{p,i}⊂B(c,T), since |u_i|=1 and rho<1. Consequently
    |M intersect B(c,T)| >= (# L intersect B(c,T-2)) pi rho².
The lattice L has bounded fundamental parallelogram of area 2XY=.92203688. Covering a disk of radius T-2 minus its fixed cell diameter by lattice cells gives the standard asymptotic counting lower bound uniformly in c: #L∩B(c,T-2) >= pi*(T-O(1))²/(2XY). Divide by pi T² and take T->infinity. This proves the uniform lower density charge.

For arbitrary dense open classes V_i, invoke the independently cross-checked prescribed closure-respecting extension result https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/prescribed-closure-respecting-transfer.md : they admit a weak measurable proper extension agreeing with each V_i a.e. (with supports equal to old V_i closures; not assumed that dense-open omission itself is null). Apply (4) to that selected full weak extension. At old-tile points in their matching V_i, no change occurs a.e.; so M is contained a.e. in M_V of absent/recolored matching hue in old tile interiors. Hence M_V has the same repair density lower bound, even if the proposed dense-open recoding leaves fat nowhere-dense holes.

## 5. Relevance and limits

This goes beyond the fixed or variable-slit width constraints: even permitting arbitrary choice of hue per whole heptagon, rather than a prescribed cyclic residue, the old adjacency forces the same pattern. Any repair keeping all old tile intended hues dense (e.g. changing only their boundaries) fails on an explicit open defect ball. General repairs must alter old hue on positive area with lower Banach density at least pi/(40000*2XY), about 0.0085% of plane area. This is a cost lower bound, not proof that paying this cost is impossible, nor a universal bound for other tilings. If pursuing the old stencil one must really recode parts of tile interiors or change their topology, not merely swap palettes, move a finite number of boundaries, or fill holes with zero-area changes.

The exact replay geometry checks original same-hue separation as before, 19 positive tile-adjacency panels, six unit witness disks radius 1/200, and all 1182 pair/lattice comparisons of disk disjointness. Verified output:
    requiredTileAdjacencyPanels=19, unitWitnessDisks=6,
    disjointnessComparisons=1182, radius=1/200,
    cellAreaNumerator=9220368800, cellAreaDenominator=10000000000.
Source geometry and repair cost are explicit; no future solver run, approximate screen, or assumption of full-plane six-colorability is used in the conditional necessity proof. No positive six-redesign beyond the prior stencil was obtained.
