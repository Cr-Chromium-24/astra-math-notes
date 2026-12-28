# Extending the exact chain obstruction to all twenty core-vertex balls using four P leaves

Author manuscript, 29 December 2026 Beijing. Companion to the symmetric T–cap upper construction and the four-point exact chain lower bound. It strengthens the latter's locality range: preserving the old exterior colours of **all twenty** shrinking core-vertex balls (five P, five T, ten U/L) still prevents a seamless repair, even if absolutely every interior point of each ball can change hue. It is not a universal six-colour obstruction. It focuses the next constructive step on changing actual colour fields along unit-arc interiors or other macroscopic-distance regions, not adding more edited core vertices.

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Setup and result

Use exactly the symmetric moving map, notation and prerequisites of `flower-symmetric-tripatch-split.md` and `flower-symmetric-tripatch-chain-lower.md`. In particular P_i,T_i stay fixed, t=R(t)²−R0², and the prior chain proof provides actual P-free parameterised four-point unit chains p_F–p_U–p_L–p_G near T0,U0,L0,T4.

**Theorem.** For all sufficiently small t>0, no proper full colouring of D_R(t) can preserve all original assigned colours outside the union of the twenty balls B(P_i,100t), B(T_i,100t), B(U_i(t),100t), B(L_i(t),100t). More strongly, some constant η>0 exists such that every such proper partial colouring has missing outer area at least η t² for all sufficiently small t (even if it is nonmeasurable). No optimized value of η is claimed. This is proved by one actual eight-point obstruction with a two-parameter thickening, not an alleged graph of chromatic number seven independent of its retained exterior.

## 2. Forced P-sector colours from real interior-arc neighbours

At P0 let the local scaled displacement direction lie strictly in the lower sector

    −108° < arg u < −72°.

We claim that the only possible hue at p=P0+t u+o(t) is E4's hue 5, or blank, even if all twenty balls can be recoloured. The assertion is uniform on compact subregions of the strict direction sector excluding the origin.

- Hue 0: the fixed central C has its genuine opposing unit arc centred at P0, with directions from 162° through 180° to 198°. For any strict u in the lower sector, u·n162<0, so an actual direction strictly inside this arc, sufficiently near 162°, has negative dot product as well. Crucially choose that direction in the open arc, not its endpoint P2. Its point y=P0+n is at fixed positive distance from every one of the twenty reference core vertices. As p approaches P0 at the specified direction, |p−y|>1. Choose interior C points arbitrarily close to y with this strict farther distance and a fixed nearby interior C point whose distance from P0 is strictly smaller than one. They have a connected interior path within a fixed small neighbourhood of y, away from all twenty shrinking balls, giving an actual retained red unit neighbour.
- Hue 1: the old V0/O0 unit arc about P0 has directions [−18°,18°]. For strict u in the lower sector, u·n18<0; choose a strictly interior arc direction close to 18°. This direction remains inside the continued unit arc for all sufficiently small t despite the inward √t endpoints, and its physical point stays at positive distance from all twenty core vertices. Use an interior V0 collar near that point, with the same farther/nearer distance argument, to obtain a retained actual hue-1 unit neighbour.
- Hue 2: the upper E0/G0 unit arc about P0 runs from directions 54° to 72°, with uniformly negative dot product against directions in the lower sector. Choose a strictly interior arc point, away from T0 and all other core vertices. An interior E0 collar around it gives a true retained hue-2 unit neighbour.
- Hue 3 and 4: strict near/far point pairs in the fixed old G4/F0 interiors already block those hues for every point sufficiently near P0. As in the chain companion, choose compact interior connecting paths avoiding the finite set of all twenty old marked core vertices; their continued interiors still contain these paths for small t.

For each arc case, the near witness exists because P0-to-cell maximum distance is at most one at t=0 in that particular closed cell; an open interior position cannot achieve its positive maximal distance. The chosen arc interiors have regular collars before and after the small deformations. Thus all witnesses are actual unit neighbours in retained exterior interiors, not merely limiting closure contacts. All three arcs have exact fixed radius one and exactly P0 as centre in the current symmetric motion. The strict negativity choices can be made uniformly on compact lower sectors.

Reflection gives that in the upper sector (72°,108°), only hue 2 of E0 or blank is possible. Rotation gives these two forced sectors at every P_i (with their permuted hues). The exact verifier checks the two cone-boundary vectors (−s,−c) and (s,−c), the endpoint dot signs (central endpoint 162°, V0 endpoint 18°, E0 endpoint 54°), the presence of the actual arcs centred at P0, and the strict point witnesses for the other two hues. In particular the strict interior-arc blocking property is not lost by allowing arbitrary recolouring of P_i, T_i, U_i or L_i themselves.

## 3. Four P leaves and the actual eight-point obstruction

In the earlier four-point chain proof p_F was restricted to the T0 displacement wedge (−72°,−36°), where the sole allowed colour when only fifteen balls could change was 4. Now the two old point blockers at P1,P0 may be recoloured, so we cannot assume their original colours. Instead attach two actual unit-distance leaves a_1,a_0 near those respective points, in the forced E0 and E4 sectors from §2.

The old n_1=T0−P1 is unit of angle 18°, while n_0=T0−P0 is unit of angle 54°. For every strict direction u of the T0 wedge, n_1·u>0 and n_0·u<0. Choose the unit leaf-ray directions v_1=Rot72(0,−1)=(c,−s) and v_0=(0,−1). These lie strictly in the lower forced sectors at their respective P points, with n_1·v_1>0, n_0·v_0<0, both nonzero. If p_F=T0+t u_t with u_t→u, the equation

    |p_F−(P_j+t λ_t v_j)|=1

is, upon subtracting the old exact unit squared length and dividing by t,

    2 n_j·(u_t−λ_t v_j)+t |u_t−λ_t v_j|²=0.

At t=0 it has the positive solution λ=(n_j·u)/(n_j·v_j), with nonzero derivative −2 n_j·v_j. The scalar IFT (or direct quadratic solution near λ) gives a positive continued solution for small t. Thus a_j=P_j+tλ_t v_j is an **actual** unit-distance leaf of p_F, strictly in the forced sector and inside the corresponding P_j ball (the bounded chain parameters are small, with |n_j·v_j|>1/2). Its only allowable hue when coloured is 2 for a_1 (rotated lower E0 sector at P1) and 5 for a_0 (lower E4 sector at P0).

The remaining three blocked hues at p_F (0,1,3) are still blocked by the strict actual interior-neighbour paths of the chain companion, chosen away from all twenty marked core vertices. Thus if both a_j are coloured, and p_F is also coloured, p_F must have hue 4. The same argument reflected across the horizontal axis gives two leaves near P4 and the upper sector of P0 attached to p_G near T4, forcing hue 3 at p_G if those three are coloured. The two P0 leaves are in strictly opposite angular sectors and distinct. All eight points are in the disk: the four chain points by the prior explicit construction, and the four new leaves O(t) from the strictly interior P vertices. They are distinct for small t, as the reference marks are distinct except those two P0 leaves with opposite sectors. All seven chain/leaf edges are exactly unit, including the three original exact square-root-corrected chain edges.

If all eight points are coloured, propagate along the chain: p_F is hue 4, p_U (palette red or 4) is then red, p_L (palette red or 3) is then hue 3, in conflict with p_G forced hue 3. Here p_U/p_L retain their strict exterior blockers as they were already based on fixed old interior paths, not on the now released vertex colours. This contradiction proves the nonexistence of a full repair inside the twenty balls alone.

## 4. Positive-area thickening (arbitrary missing sets)

The leaf argument is not restricted to a single fine-tuned ray. We give for each leaf a smoothly invertible two-dimensional thickening with a genuine unit edge, so the above contradiction forces a positive area rather than only a finite set of omissions.

Fix any nonempty compact convex subregion K with positive area strictly inside the earlier chain parameter region H (a sufficiently small closed rectangle about (f/2,0) works). In the proof of the chain companion, the scaled p_F displacement from T0 converges in C¹ on a neighbourhood of K to an invertible affine map u=u(q,y), and its directions are uniformly strictly inside the F-only wedge. For a leaf j, let n=n_j and h=Rot90(n), write α=n·u, β_T=h·u, with α bounded away from zero on K. Set

    b=(h·v_j)/(n·v_j),  β=b α+ε β_T,

where ε>0 is a sufficiently small fixed constant. At ε=0, the intended scaled leaf vector α n+β h is exactly a positive multiple of v_j, with norm bounded above and strictly bounded away from zero on K. Therefore by compactness one may choose ε>0 small enough for all four leaves (after reflection as needed) so these vectors remain strictly inside their forced P sectors, nonzero and bounded by 100, uniformly on K. The limiting map from u's axial coordinates (α,β_T) to (α,β) has determinant ε, strictly positive.

For the actual p_F(t), put A=(p_F−P_j)·n, B=(p_F−P_j)·h. Define the modified leaf exactly by

    a_j=P_j + [ A−√(1−(B−t β)²) ] n + t β h.

For small t it is well-defined and at exact unit distance from p_F. Its scaled axial coordinate tends to α, since A=1+tα+o(t), B=O(t); the transverse coordinate is β. These convergences are C¹ on a bounded neighbourhood of K, using the earlier explicit analytic chain formulas (and square roots bounded away from zero), so the limiting scaled leaf map has absolute Jacobian ε/c. It is invertible affine, hence the actual leaf map is injective on a possibly smaller fixed open convex neighbourhood of K for small t by the same C¹ near-affine lower-Lipschitz argument as in the chain companion. The reflected lower leaves have the same property. Thus every one of the eight physical point maps has a uniform positive lower Jacobian bound times t², at least ε/(2c) t² after choosing ε≤1 and t small.

For this one petal the eight images of compact K are pairwise disjoint with positive separation: all reference mark centres are distinct except the two opposite P0 forced sectors, whose scaled images are strictly separated on K, since their norms have a positive minimum and their angular sectors are disjoint. The formula yields exact chains with leaves for every parameter in K, and at least one blank in every chain-with-leaves. Use the inverse-image outer-measure argument of the chain companion: the eight preimage missing subsets cover K, and the Jacobian/injectivity gives total missing outer measure at least (ε/(2c))t² area(K). Positive separation assures additivity of outer measure across the eight image intersections. Thus η=ε area(K)/(2c)>0 works uniformly for sufficiently small t. We use just one petal, so no assumption of disjoint images across rotated P leaves or other shared vertices is necessary. In particular, arbitrary nonmeasurable assignments inside all twenty balls cannot remove the last blank.

## 5. Verification and scope

The exact script `verify-flower-symmetric-tripatch-core-leaves.js` replays the prior exact upper, chain palette, and wedge checks, then verifies the P-sector endpoint dot signs and true reference arc centres for the three actual blocking arcs, the strict old hue 3/4 blocker paths by point witnesses, and the nonzero correct-sign leaf-ray directions. The actual run succeeded. The exact unit leaf equations, finite propagation and positive-area thickening are symbolic. The assertion strictly concerns preservation of the specific symmetric moving map's entire exterior outside twenty shrinking core vertices, not arbitrary planar six-colourings. It shows that enlarging the old local surgery to include every core mark still cannot close the disk, because the forced P-sector colours are imposed by actual **interior points along remote unit arcs** (or strict interior cell witnesses), not by a fixed colour at a marked core vertex. These are the actual fields a nonlocal surgery or different map must address.
