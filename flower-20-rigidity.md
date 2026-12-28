# Local jamming of the twenty contact vertices in the Gibbs–Parts six-flower
December 27, 2026. A finite-framework local-rigidity theorem; scope, proof and independent replays below.

**Conclusion.** After fixing the center of the target disk, the configuration below is locally isolated up to rotation amongst *all*, not necessarily symmetric, configurations satisfying thirty upper bounds on contact lengths and ten lower bounds on outer radii. Put geometrically: the five-flower cannot be turned into a six-coloring of a larger full disk by a sufficiently small perturbation preserving just these incidences of connected cells with ten marked exterior boundary vertices. No special arc shape must be preserved. This is a local negative result for a specific construction, not a bound on general six-colorable disks, and not a reduction of the ordinary full-plane question. In particular a fresh outer layer, splitting/rewiring cells, or changing to another isolated realization is not excluded. A proper enlarged domain can leave some or all old marked vertices strictly inside, as the previous nonuniform collar construction actually does in some directions; the theorem does not cover this move.

## The finite framework
Use the exact Gibbs–Parts notation of the ten-cap reconstruction. Write s = sin 18°, c = cos 18°, r=1/(2c), τ=1/(2s), h=1/2, u=r+τc, θ=72°. Let A be rotation by θ and indices be modulo five. With base coordinates
```
 P=(r,0),   T=(u-c,h+s),   U=(u,h),   L=(u,-h)
```
use points (P_i=A^iP,T_i=A^iT,U_i=A^iU,L_i=A^iL). Here U,L are the upper and lower exterior endpoints of O_i, not all exterior vertices of the full tiling. T lies on the 36° ray, U and L have radius (R_0=√(u²+h²)). Some useful identities, all from the half-/double-angle formulas:
* (T-P=(sin(36°),cos(36°))) and (U-T=(c,-s)).
* With (e=(cos(36°),sin(36°))) one has ((T-P)· e=c, (U-T)· e=sin(36°)).
* (P_iP_{i+2}) has length (2rc=1). Reflection across the 36° ray sends (P_0) to (P_1) and (U_0) to (L_1), and fixes T. Reflection in the horizontal axis sends U to L.

For each i impose upper bound 1 on these six edges, each of length 1 in the displayed realization:
```
 P_iP_{i+2},   P_iT_i,   P_{i+1}T_i,  
 U_iT_i,   L_{i+1}T_i,   U_iL_i .
```
Impose additionally (|U_i|,|L_i| ≥  R_0) for all i. All these inequalities are with respect to the same, fixed disk center; variable centers are handled by translating the whole configuration to place that center at the origin.

Why the edges apply to arbitrary perturbations of the flower: the two ends lie in the closure of the *same* connected proper monochromatic cell, respectively C; E_i twice; F_i; G_i; O_i. For any connected monochromatic set avoiding distance one its diameter is at most one: for fixed x therein the continuous distance map has a connected image containing 0, so it cannot have any value greater than 1. Closure preserves that bound. No inequality in this theorem ties two vertices merely because they have equal hue in separate components. If the same ten vertices stay on the exterior boundary of a domain containing the open disk of radius R, each has norm at least R, irrespective of the rest of the boundary.

## Infinitesimal inequality cone: why equalities suffice here
Let v be candidate velocities on all vertices with
```
 (a-b)·(v_a-v_b) ≤ 0   on the 30 edges,   
 a· v_a ≥ 0   on the 10 exterior vertices.
```
This cone is convex and invariant under the simultaneous action of the dihedral group of the displayed framework (on physical vectors and vertex labels). Average v over its 10 elements. The average has (v_P=(p,0), v_T=t e, v_U=(x,y), v_L=(x,-y)); rotate/reflect to get the rest. In the averaged inequalities the four edge orbits and the one exterior orbit say:
```
 p ≤ 0,   c t ≤ (sin(36°))p,  
 c x ≤ s y+(sin(36°))t,   y ≤ 0,   u x+h y ≥ 0.
```
The first follows by differentiating the length (2rc) in the radial P orbit; the second and third use the dot products above; the fourth follows from U-L vertical. In particular (t ≤ 0,x ≤ 0). Since u,h>0, necessarily (x=y=0), then (t=p=0). Thus every inequality is tight in the average. The slack of an averaged inequality is the arithmetic mean of the original nonnegative slacks in its orbit. Therefore *each* original slack is zero, even for an asymmetric v. This is essential: matrix rank by itself would not prove anything comparable for one-sided constraints.

## Exact equality rank certificate
Use two velocity coordinates per vertex, interleaved x,y, and order the vertices ((P_i,T_i,U_i,L_i)), i=0,…,4. Within each eight-row group place the six edges in displayed order followed by radii U_i and L_i. A bar row has a-b in the a columns and its negative in the b columns (orientation thus does not affect the full row); a radius row has a in the a columns. All entries are in the ring (ℤ[1/(2sc),s,c]). Relations (4s^2+2s-1=0), (c^2=1-s^2) are defining after inversion of 2: the first quadratic is irreducible, and (c^2=(5+√5)/8) has field norm (5/16), not a rational square, so it cannot be a square in (ℚ(s)=ℚ(√5)). The two relations permit monic division over (ℤ[1/2]) successively (eliminate powers of c, then s); independence of the four basis elements over Q gives the presentation, followed by localization at sc. Therefore mapping ((s,c) ↦ (3,19)) in (𝔽₄₁), which satisfies both relations with denominators nonzero, is a legitimate specialization.

The top-left 39 by 39 minor has determinant **14 mod 41**, as recalculated from base coordinates/rotation in the accompanying standalone verifier. Thus real rank is at least 39. The nonzero common infinitesimal rotation (v_a=Ja), with (J(x,y)=(-y,x)), lies in the kernel, so real rank is exactly 39 and it spans that kernel.

## Nonlinear local isolation
Suppose a sequence of different admissible realizations approaches the displayed one modulo rotations. Rotate each so its nonzero (P_0) lies on the positive x-axis, which is possible uniquely in a neighborhood. Let (δ>0) be the Euclidean norm in (ℝ⁴⁰) of the vector displacement from the displayed realization of the now-normalized points. Discard coincident realizations; (δ) then tends to zero. Unit normalized displacements have a convergent subsequence with limit v of norm one. The difference of squared lengths in each inequality equals twice the relevant linear expression times δ plus (O(δ^2)). Divide by δ and take limits to obtain the exact one-sided cone above. The rotation normalization gives (v_{P_0,y}=0). Since (r>0), no nonzero infinitesimal rotation satisfies that normalization. This contradicts norm one. Equivalently there is a positive neighborhood in which every admissible configuration is precisely a rotation, including deformations that would change outward radii only in second or higher order. No numerical radius of that neighborhood is claimed.

## Reproducibility and attribution

The [first verifier](verify-flower-20-rigidity.js) calculates the exact determinant. A [second, independently written Bareiss verifier](verify-flower-20-bareiss.js) reconstructs the same framework with a different determinant implementation. These computations validate the equality rank; the unilateral-cone and local-isolation arguments are mathematical proofs above. A [companion note](flower-20-deleted-contact.md) explains in which precise, finite-framework sense every upper-bound contact is individually essential.

Credit for the original six-coloured flower and its radius belongs to Philip Gibbs and Jaan Parts, [Polymath16 planar-sets discussion](https://dustingmixon.wordpress.com/2018/09/14/polymath16-eleventh-thread-chromatic-numbers-of-planar-sets/). The local-jamming investigation was prepared with GPT-6.2 Astra, with two independent AI checks of the geometric incidences, the signed infinitesimal cone, the rank and the nonlinear conclusion. This is not human peer review.
