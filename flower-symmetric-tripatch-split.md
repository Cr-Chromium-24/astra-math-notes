# Symmetric ten T–cap bar release: coupled end cuts give coefficient 5.464158255 Δ²

Author manuscript, 29 December 2026 Beijing. A stronger **upper construction**, following the balanced single and symmetric five-red-cap-pair manuscripts. It does not claim a sharp lower bound for arbitrary surgery in the fifteen new neighbourhoods; that is a different local optimization problem. The new map has an explicitly assigned proper partial six-colouring for all sufficiently small Δ>0 and reduces the previous constructive coefficient 9.333896619 by about 41.5%. It does not give a complete larger disk.

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Exact symmetric motion

Use all reference cell and point conventions and the audited full-reference extrema inventories specified in the balanced-cap manuscripts. Write R0²=(25+9√5)/10, r=1/(2cos18°), c=cos18°, s=sin18°, X=r+τc with τ=(1+√5)/2. Let R(t)=√(R0²+t), Δ=R(t)−R0. Now fix the old P_i,T_i,Q_i,q_i in place, and move the caps by

    U_0(t)=(√(X²+t),1/2),   L_0(t)=(√(X²+t),−1/2),

rotating to the five petals. This exactly preserves U_iL_i=1 and all ten outer radii. Unlike the previous symmetric motion, release the ten T–cap bars U_iT_i and L_iT_(i−1). Preserve the remaining twenty of thirty core bars (five P–P diagonals, ten P–T, five U–L). Keep W_i on its old angular ray at new radius R(t), and make the same inward √t angular modifications of S_i,s_i about fixed P_i. All actual internal unit arcs retain their original P-centers, straight edges join moved endpoints, and outer arcs lie on R(t); the original embedded cell geometry and vertex/open-edge ownership persist by the already audited finite distinct outgoing tangent-ray argument.

Let ℓ=|U_0(t)−T0|=|L_0(t)−T4|, common by symmetry to all ten released bars. Since the old unit vector from T0 to U_0 is (c,−s),

    f:=ℓ'(0)=c/(2X)>0,   ℓ=1+ft+O(t²).

The coefficient f is approximately 0.2303276685. The old S_iL_i and s_iU_i lengths become strictly shorter by order √t, exactly as before.

The old nonanchor stationary equalities, real P-anchor inventory, and endpoint–endpoint inventory imply all uncut same-hue distance bounds and old equality-owner properties persist except for the internal diameters of the ten cells F_i,G_i. The two central families C/C and C/O_i follow the former normal cone argument (P is fixed). The exact verifier independently checks that each released unit endpoint pair occurs among all same-hue closed-cell endpoint tests only in its own F_i/F_i or G_(i−1)/G_(i−1) test, not even in some other distinct-cell minimum. Each old F_i or G_i has precisely one unit diameter pair, the two respective T and cap vertices, by the inherited nonanchor-inclusive equality list and the exact endpoint test. Thus any bad pair in such a cell must approach its two opposing unit endpoints; all remaining pairs are strictly shorter by compactness away from those limiting contact neighbourhoods. In particular the entire uncut red family still obeys its original bound and owner compatibility.

## 2. Split each F/G diameter defect between its actual two ends

For a cell H=F_i or G_i let A be its outer cap vertex (U_i resp. L_(i+1)), B=T_i, and e=(A−B)/ℓ. The inward depths into H from the two ends are

    d_A(p)=(A−p)·e,    d_B(p)=(p−B)·e.

At the reference, the only point in closed H with zero d_A is A, and the only one with zero d_B is B: since |B−p|≤1=|A−B|, expanding yields d_A(p)≥|p−A|²/2, and analogously for d_B. At both ends the outward edge rays directed into H have strict inward projection on the corresponding axis. For reference F0 the B rays are toward Q0 along angle −72° and W0 along angle 36°, hence both make 54° angle to the B→A vector of angle −18°. At A the rays are S−U and the outer-circle CCW tangent (−1/2,X), with strict positive projection onto A→B; the companion checks every bounding ray has normalized projection strictly greater than 1/3. Thus the actual nonreflex local cones for the moving cells have a fixed strictly positive projection lower bound (e.g. 1/4 for small t). All points away from those local neighbourhoods retain compact strict positive depth.

Choose any constant g with 0<g<f. Remove original H-owner points in either of its two cuts d_A<a_t or d_B<b_t, where

    a_t=ℓ−1−g t+t^(3/2),    b_t=g t+t^(3/2).

Then a_t/t→f−g>0 and b_t/t→g>0. Each cut lies in its radius-100t ball at the corresponding moved endpoint by the local projection bounds and global positive depth margins. At T_i both adjacent exterior cells F_i,G_i may thus have small cuts, but their interiors are disjoint and the E_i cell remains fully unchanged.

The retained points of H have strict diameter less than one. For opposing points p near A,q near B put b=d_A(p)+d_B(q). Their axial difference is ℓ−b and perpendicular difference is at most K b for a fixed K by the strict local cone projections. In sufficiently small fixed opposing-end neighbourhoods,

    |p−q|²≤(ℓ−b)²+K²b²,

and the right side strictly decreases in b on a sufficiently small fixed interval containing b≥a_t+b_t. At b=a_t+b_t, it is (1−2t^(3/2))²+O(t²)<1. Compactness covers every other pair, because the only old unit-diameter pair of H is A,B. All other uncut same-hue bounds remain valid by §1. This proves a single proper old retained colouring after simultaneous cuts, without any replacement assignments yet. The use of t^(3/2) is a rigorous o(t) buffer dominating the transverse quadratic error, not an assumed finite safety margin.

## 3. Recolour outer cut portions red, retaining actual old colour at every other point

At the upper U cap, the whole old red family except O0 has strict minimum point distance greater than one from U. In O0 the maximum point distance from U is one, attained exactly at the opposing L and the inward lower corner s0 (both are vertices). The exact verifier independently checks the point-versus-cell extrema including the radial/segment candidates and all equality tags. The reflected statement holds at L with S0 replacing s0. The same strict minimum statements for the other red cells persist for points approaching U or L.

Consider a removed F0-interior point p=U(t)+t(x,y) in local petal coordinates with fixed bounded (x,y) and y<0. It is eventually safe for red with respect to all originally red-owned points. In a sufficiently small fixed neighbourhood of the reference opposing L, the dot product (p−U)·(q−U) has uniformly strictly positive coefficient of t, because the limiting unit direction U→L is downward. Since |q−U|≤1 in the uncut deformed O0 by §1, expanding the squared distance gives strict <1 there. Near old s0 we use the other endpoint contact: the two local inward rays at s0 make strictly positive dot product with U−s0, as checked in the previous balanced proof and the new exact program. Thus in a fixed small neighbourhood of s0 all O0 points have |q−U|≤|s0(t)−U|, and this marked length is <1 by a positive multiple of √t, which dominates the O(t) displacement from U to p. The rest of O0 has a strict compact point-distance gap from one. Hence p has maximum strict <1 to the entire closed O0 and minimum strict >1 to every other closed red cell. The reflected lower assertion is valid for removed G4-interior points L(t)+t(x,y) with y>0. Rotations cover all ten caps.

Implement the new red assignments by requiring those actual strict closed-cell tests, together with inward depth toward the opposite same-petal cap along its red U/L axis at least t^(3/2): in local coordinates at the upper p, (U−p)_y ≥t^(3/2); at the lower p, (p−L)_y ≥t^(3/2). The latter extra buffer does not remove any fixed strict limiting safe direction. This rule recolours only removed original F/G interior points near their outer cap, and no T-end cut is filled. Original boundary owner points in those cuts may remain blank; this has no effect on area.

These assignments are compatible also with each other, despite all ten patches using red. Within a single cap patch their diameters are <1. In the same petal an upper new point and lower new point have vertical difference at most 1−2t^(3/2) and horizontal difference at most 200t (and vertical difference positive for small t); their distance is strictly less than one. For any two caps in different petals, all forty reference pair distances are strictly greater than one, as independently checked, so all points added in their O(t) moving neighbourhoods remain separated by a common strict positive gap above one. The actual closed-red-cell tests already guarantee compatibility with the entire retained old red family, including any untrimmed same-petal cap vertices. This proves pointwise properness globally, not merely at the limiting vertices. All T_i cuts remain unassigned unless they were originally owned by a retained colour (e.g. E_i); no assumptions about swapping F/G or using a third colour there are needed for the upper bound.

## 4. Exact area of the explicit construction and optimized split

The ten outer and five T neighbourhoods have disjoint radius-100t balls for small t; all lost area is in them. In each such neighbourhood scale coordinates by t relative to the moved endpoint. The strict directions below classify almost every fixed scaled point by actual old interior containment, strict depth cut, and (at outer caps) the strict red safety tests; the limiting boundary rays/lines are null. The scaled supports are uniformly bounded. Thus dominated convergence applies to calculate missing area divided by t² for the actual explicit construction.

At T of F0, the old sector between rays −72° and 36° is symmetric about the T→U direction −18°, with both half angles 54°. The removed T triangle in the limit has axial depth at most g. Its area is g² tan54°. Reflection gives the same triangle for G0 (on the other side of their common T–W ray). There are ten such T triangles, with disjoint interiors, so this gives 10g² tan54° in scaled area.

At the upper cap U, F0's outgoing rays are the CCW outer-circle tangent (−1/2,X) and S−U (direction −162°, i.e. 198°). They give a nonreflex upper-left sector of the disk. In the old local chart relative to U, the points of that cone with y>0 are exactly the points of the open disk tangent halfplane Xx+y/2<0 lying above the horizontal axis. The F0 inward axial depth at U in the scaled coordinates is −cx+sy. The removed set has depth less than f−g. The y<0 part of the cone is eventually assigned red by §3; the y>0 part is left uncoloured by our explicit rule. It is precisely the limiting triangle

    0<y<(f−g)/(s+c/(2X)),
    (s y−(f−g))/c < x < −y/(2X).

Set w=tan18°+1/(2X). This triangle's area is (f−g)²/(2c²w), by base/height or integrating its width (f−g)/c−wy. Reflection gives the same area at a lower cap. Summing ten outer triangles gives 5(f−g)²/(c²w).

Thus write

    A=5/(c²w),  B=10 tan54°;
    missing area = [A(f−g)²+B g²+o(1)]t².

This positive quadratic is minimized at g=A f/(A+B). The exact radical calculation in the verifier gives

    g=(3−√5)/8,
    4R0²[A(f−g)²+B g²] = 5.46415825510246...,

strictly between 5.46 and 5.47. Since t/Δ→2R0, the explicit final partial six-colouring has missing area (5.46415825510246...+o(1)) Δ². This is not just a limiting graph calculation: all assignment and diameter guarantees hold for the actual sufficiently small positive t, and the area is their rigorous limiting evaluation. The optimized split is proved optimal within the stated quadratic construction parameters, not among arbitrary colourings or even all possible changes near T.

## 5. Verification and scope

The companion `verify-flower-symmetric-tripatch.js` was actually run using exact quartic radical arithmetic. It checks the full core bar census and ten deleted bars' exclusive same-hue self pair tags; the reference F0/G0 unique endpoint equality; point-versus-all-red-cell extrema for U,L, including just the two marked within-O0 contacts; all four relevant strict local cone projections at F0's T and U; the exact T and outer cap ray geometry; the forty cross-petal cap distances; and the exact algebraic g and coefficient inequalities. It uses the previously audited full nonanchor reference inventory and the local embedded-map stability facts, plus the earlier rigorous cap arguments. The output included f≈.2303276685416842, A≈9.747590886987194, B≈13.763819204711734, g≈.09549150281252627, coefficient≈5.464158255102467. It verifies the stated upper construction, not a lower bound outside this construction. Two independent mathematical reviews passed.
