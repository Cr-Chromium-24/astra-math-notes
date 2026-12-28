# What a near-critical finite obstruction must contain

This note concerns obstructions to six-colouring inside disks whose radius shrinks TO the colourable Gibbs–Parts radius. It does not assert the existence of such obstructions. Section 1 uses the [single prescribed hole construction](flower-one-prescribed-hole.md). The remaining sections rely on the detailed one-sided estimates in [a single hole of linear size](flower-one-hole-linear-size.md), not merely the existence of a colouring off an arbitrary hole.

Let r=1/(2 cos 18°), R0=√((25+9√5)/10), p*=(r,0). Let Δ_n→0 through positive values. Let W_n be the vertices of a finite non-six-colourable graph geometrically realized inside the closed origin-centred D_(R0+Δ_n), all its edges of true length 1. Edges in the argument can be chosen as genuine edges of the given graph; it need not be induced. A subsequence of W_n can have Hausdorff limit W⊂D_R0.

### 1. Qualitative single-hole theorem alone forces the whole circle

For any fixed ε>0 the punctured larger disk result gives δ(ε)>0. Its rotations give proper six-colourings of D_(R0+δ) outside B(x,ε) for EVERY x∈C_r centred at the origin, with the same δ. For Δ_n≤δ each open ball must meet W_n, else restriction to W_n colours the whole graph. Hence sup_{x∈C_r}dist(x,W_n)→0. In particular C_r⊂W for every Hausdorff limit. This does not put any whole arc into a single finite graph.

### 2. Outward true unit edges under the quantified E0-owner construction

Use the single chiral nominal owner colouring of the entire enlarged disk in the 28Δ construction. Its restriction outside the small E0-owner sector is proper; on the full disk only pairs inside the same E0 closed cell can actually be monochromatic at true distance 1. More precisely, for every sufficiently small Δ and every such bad edge, an endpoint w lies in B(p*,28Δ) within E0. It is not P(t), which has V0 owner. Uniformly as Δ→0 its partner y tends to the compact unit reference arc
     
     p* + {exp(iα): 54°≤α≤72°}.

This follows from the proof's complete P0 one-point equality inventory, not just from the hole's radius. Uniformity over every bad edge follows by compactness: any countersequence has a converging subsequence, and its limit was just classified. Thus its φ=arg(y−P(t)) is within o(1) of [54°,72°]. Here P(t)=(r_t,0), t=2R0Δ+Δ², r_t→r. Moreover for all sufficiently small Δ its distance satisfies
     
     1 ≤ |y−P(t)| ≤ ℓ(t),     ℓ(t)=1+(5√5/3)t+o(t).

The upper bound is the proved maximum of |y−P(t)| over closed E0. The lower follows from the proved directional monotonicity: along P(t)w the distance to y decreases strictly (uniform dot bound 29/50), so |y−P(t)|≥|y−w|=1. The exact ℓ derivative was computed by separate exact quartic linear algebra in [the exact symbolic core-velocity checker](verify-flower-one-hole-linear-independent.js); using the previously certified strict upper 15/4 instead only weakens the numerical constant slightly.

Fix θ. Applying the nominal whole-disk colouring, rotated by θ, to W_n gives at least one genuine monochromatic edge of the uncolourable graph. Choose w_n,y_n as above. Then w_n→x=r exp(iθ), and after taking a subsequence y_n→y+∈W with |y+−x|=1 and arg(y+−x)∈θ+[54°,72°]. Reflection across the radial line through x gives a second true limit pair x,y− with arg(y−−x)∈θ−[54°,72°]. The compact sectors are disjoint, so y−≠y+. This proves the assertion for EVERY x (different x may use different subsequences, all in the same given Hausdorff limit). In particular each x has two genuine outward unit neighbours, beyond its two pentagon-diagonal neighbours already on C_r. No inference that one finite w is incident with both chiral edges is made.

### 3. Two disjoint vertex-count lower bounds (optional refinement)

For all sufficiently small Δ set I_Δ={w∈W_n: ||w|−r|≤28Δ}, where Δ=Δ_n. The E0 cell at its moved vertex P(t) has its two outgoing directions strictly in the upper half-plane, delimiting the smaller nonreflex sector [α,108°] with α>36°. Straight/circular boundaries have bounded curvature, so every E0 point sufficiently near P(t) other than P(t) has strictly positive y-coordinate in the original chart for small t; note P_y(t)=0 exactly. Thus w on a rotated positive-chiral bad edge has arg w−θ∈(0,π/2) modulo 2π (the upper-quadrant angle follows from |w−r exp(iθ)|<28Δ<r). Perpendicular distance from r exp(iθ) to the line through 0 and w is r sin(arg w−θ)<28Δ. For each fixed vertex w the rotations it can serve have angular measure at most arcsin(28Δ/r), not twice this value. The union of all such intervals covers 2π, therefore

   #I_Δ ≥ ceil(2π/arcsin(28Δ/r)),  liminf Δ #I_Δ ≥ 2πr/28.

The far endpoints must also be quantitatively numerous. Put ρ_β=√(r²+1+2r cos β), and fix η>0 small enough that J_η=[ρ_72°−η,ρ_54°+η] is disjoint from a neighborhood of r. For all small Δ every far endpoint has radius in J_η (uniform limit arc as above). Fix a candidate Y in that annulus. For every rotation θ it can serve, set
     
     g_Y(θ)=|Y−r_t exp(iθ)|,    α_Y(θ)=arg(exp(−iθ)Y−r_t).

These satisfy 1≤g_Y≤ℓ(t), with α_Y∈[54°−u,72°+u] for each fixed u>0 small once Δ is small enough. This is a measurable geometric SUPERSET of the rotations actually served. Here Im(exp(−iθ)Y)>0, i.e. θ lies in the single half-circle (arg Y−π,arg Y). On this entire half-circle g_Y is strictly decreasing, its derivative being −r_t sin α_Y. On the possible serving set the magnitude is at least r_t sin(54°−u), using u small enough that 72°+u<90°. By the one-to-one substitution dg=g'_Y dθ on this half-circle (the allowed subset need not be an interval), the angular measure it can cover is at most (ℓ(t)−1)/(r_t sin(54°−u)). Taking the union over all W_n in the annulus covers all rotations, and sending n→∞ then u↓0 gives

   liminf Δ_n # {Y∈W_n:|Y|∈J_η}
      ≥ π r sin54°/(R0 ℓ′(0)),     ℓ′(0)=5√5/3.

Since the bands are disjoint, their bounds ADD:
   
   liminf Δ_n |W_n| ≥ 2π r/28 + 3π r sin54°/(5√5 R0) 
                       ≈ 0.28675756.

The two summands are about 0.11797379 and 0.16878378; ρ_72°≈1.26543, ρ_54°≈1.37638. Count distinct vertices, not rotations or distinct pairs per witness. Nothing implies either annular band is already pointwise filled by one finite realization. No numerical rate for the Hausdorff limit's far arc directions is needed and no exact edge at any prescribed finite point of C_r is assumed.

Equivalently define R7(n) as the infimum of the minimum enclosing radii of non-six-colourable unit-distance realizations on at most n vertices (set it to infinity for an empty family). Then liminf as n→∞ of n[R7(n)−R0] is at least the same constant. To see this, pass to any bounded-cost subsequence, choose realizations within 1/n² of the infimum and translate their enclosing centers to 0. Their radius excess tends to zero, and their order is at most n, so the two-band estimate applies. Cases of infinite cost assert nothing additional.

### 4. One-dimensional measure of the outer part of the limit
Let A be the closed annulus [ρ_72°,ρ_54°] and write, on it, F_+(Y) for the unique positive-branch intersection x∈C_r of |Y−x|=1. This map is smooth on a slightly larger open annulus (transverse circle-circle intersections) and takes W∩A onto C_r by §2. Its local operator norm there is 1/|sin α| at the actual intersection, because differentiating |Y−r exp(iθ)|=1 gives r sin α dθ=(Y−x)·dY; |dF_+|=r|dθ|. On A the supremum is 1/sin54°. On a slightly larger annulus it is at most (1/sin54°)+u for any fixed u>0 when the neighborhood is small enough. Restrict to sufficiently small convex balls therein, apply local Hausdorff-measure contraction and take a countable disjoint Borel partition; then let u↓0. Thus H¹(W∩A)≥2πr sin54°. In particular uncountably many far positions are required, with positive one-dimensional measure, but this does not force that W∩A contains a particular full circular arc or is connected.