# Exact unit four-point chains force a positive local blank in the symmetric T–cap split map

Author manuscript, 29 December 2026 Beijing. Companion lower bound for the explicit upper construction `flower-symmetric-tripatch-split.md`. This is **not** a universal obstruction to a larger six-coloured disk: it forbids a seamless repair with the exterior of the fifteen small marked-end neighbourhoods frozen in that specific moving map. Inside those balls, arbitrary recolourings and even nonmeasurable proper partial assignments are allowed. The proof uses actual length-one edges and a continuous, nonzero-area family of four-point chains, not the false implication “distance exceeding one is a colouring conflict”.

This author proof and the applicable exact reproduction checks passed two independent AI-assisted mathematical reviews. See the [consolidated result and review index](flower-symmetric-small-blank-construction.md). The result is scoped to the specified moving map and frozen exterior; these are working manuscripts, not external peer review.

## 1. Statement and notation

Use exactly the symmetric moving map of the upper companion, in particular U_i,L_i keep their vertical-in-petal coordinates ±1/2 while moving radially in x, P_i,T_i are fixed, and the only ten released bars are T–cap. Let c=cos18°, s=sin18°, τ=(1+√5)/2, X=r+τc, f=c/(2X)=ℓ'(0)>0, and

    k=s+c/(2X)>0.

Fix the original assigned colours of that moving map outside the union of the fifteen balls B(U_i(t),100t), B(L_i(t),100t), B(T_i,100t). Any proper partial six-colouring preserving those exterior colours must have missing outer area satisfying

    liminf_(t↓0)  μ*(missing)/t² ≥ 5 f²/[c(k+2)],

equivalently

    liminf_(Δ↓0) μ*(missing)/Δ² ≥ 20 R0² f²/[c(k+2)]
                = 1.982475005964745... .

The coefficient is rigorously between 1.98 and 1.99. Together with the upper construction this bounds the optimal leading local blank in this particular moving map between the stated lower constant and 5.464158255..., not necessarily equal to either.

## 2. Exterior palettes and the strict one-colour T wedges

At the reference U0, four nonred hues 1,2,3,5 have actual interior unit neighbours in V0,E0,G4,G0 respectively: the exact verifier supplies each cell's nearer-than-one and farther-than-one points (segment sample or vertex with strict margins). These boundary witnesses may be approximated by fixed interior positions with the same strict inequalities, and connected by a compact path within the relevant old interior. Such a path avoids all fifteen marked endpoints, since each is a boundary/meeting point of cells. It persists inside the moving interior for small t. Thus any point near the moved U0 remains blocked by those four retained exterior hues, irrespective of how the fifteen balls are recoloured. The only choices at U0-near points are red 0, hue 4 of F0, or blank. At L0 the same argument and reflection give red, hue 3 of G4, or blank, with strict blockers V0,F4,F0,E4.

At T0 three hues 0,1,3 already have such strict exterior blockers in O0 (or O1), V0, V1. We restrict the perturbation direction at T0 to the strictly open angular wedge

    −72° < arg u < −36°.

Hue 2 of E0 is then genuinely blocked by the fixed old P1 contact: the T0→P1 unit direction is at angle −162°, and its dot product with any such u is strictly negative. Hence for p=T0+t u+o(t), |p−P1|>1. Approximate P1 by E0-interior points exhibiting this strict farther distance. On the other hand E0 has points near P1 whose distance from T0 is strictly less than one: any interior point there has strict <1 since the old entire E0 closure had distance≤1 to T0 and a distance-one point of an open interior cannot be a maximum of distance. Choose such an old fixed interior point and a local interior path to points approaching P1. This provides a retained actual unit neighbour of hue 2 by continuity. A small fixed neighbourhood of P1 is disjoint from all fifteen shrinking balls.

Hue 5 of E4 is blocked by its opposite minimum contact at the fixed P0: the T0→P0 unit direction is at angle −126°, with strictly positive dot product on that same wedge. Consequently |p−P0|<1. The old closed E4 has minimum distance at least one from T0 (as the distinct same-hue cell of G0 containing T0), with P0 as a vertex at equality. Its nearby interior points have strictly greater distance than one by the same open-interior extremum argument, and interior points approach P0. Use the local interior path in a fixed neighbourhood of P0, outside the fifteen balls, to obtain an actual hue-5 unit neighbour of p. These two arguments persist uniformly on any compact subregion of the strict wedge, even though the nearer/farther witnesses chosen close to P may depend on t. The P vertices remain exactly fixed, and the local regular edge/interior neighbourhoods persist.

Thus every sufficiently near point in this strict T0 wedge is either hue 4 or blank, with all other hues blocked by retained exterior actual unit neighbours. The horizontal reflection at petal 0 gives a strict corresponding wedge at T4 where points may only have hue 3 (of G4) or blank. The five rotations give both F-only and G-only wedges at each T_i, in disjoint strict angular sectors (at T0, −72°..−36° and 108°..144°). This fact allows all five subsequent chain packings to be used simultaneously.

Let e_F=(c,−s) be the reference T0→U0 direction, e_G=(0,1) the reference T0→L1 direction. Their mutual dot is −s and cross is c. In coordinates q=e_F·u, r=e_G·u, the strict F-only sector just described is equivalently

    q>0,    −τ q < r < −q/τ.

Indeed the ratios of r/q on its two bounding rays −72°,−36° are −τ and −1/τ respectively, and τ−1/τ=1. These angle/sign relations, endpoint contacts, and strict exterior blocker witnesses are independently exact-checked by the accompanying verifier. The reflected G-only wedge uses the reflected coordinates.

## 3. A two-dimensional family of simultaneous exact chains

We now build four actual points p_U,p_L,p_F,p_G (near U0,L0,T0,T4 respectively) joined in the chain p_F—p_U—p_L—p_G by three exact unit edges. Let the open parameter region be

    H = { (q,y): 0<q<f, |y|<min(q/2,(f−q)/k) }.

It is open and convex. Work first on any compact convex subregion K strictly inside H. Define a=f−q and

    x_U=(s y−a)/c,    x_L=(−s y−a)/c.

These are the intended first-order upper and lower cap horizontal displacements. Set, for small t,

    p_U = U0(t)+t(x_U,y),
    δ = 1−√(1−t²(x_U−x_L)²),
    p_L = L0(t)+(t x_L,t y+δ).

Since U0(t)−L0(t)=(0,1), the horizontal difference of p_U,p_L is t(x_U−x_L) and their vertical difference is 1−δ, so their distance is exactly one. Moreover δ=O(t²) uniformly with its first parameter derivatives on bounded domains. The upper disk tangent halfplane test at U is Xx_U+y/2<0, equivalent to k y<a; the lower test at L is Xx_L−y/2<0, equivalent to −k y<a. Both have strict margins on K. Thus the exact moving points p_U,p_L are strictly inside the disk for sufficiently small t by the disk-circle expansion. Their rescaled displacement magnitudes are bounded well below 100 (indeed below 2, using 0<f<1 and c>1/2), so lie in the two marked cap balls.

To construct p_F, use the actual moving unit axis e_t=(U0(t)−T0)/ℓ(t) and h_t=Rot90(e_t). Put

    r_F=−(τ+1/τ)q/2 + y,
    z_F=(r_F+s q)/c,
    A=(p_U−T0)·e_t,     B=(p_U−T0)·h_t,
    p_F=T0 + [ A−√(1−(B−t z_F)²) ] e_t + t z_F h_t.

This is well-defined for small t. Its axial/transverse differences from p_U have squared sum one, hence the edge p_F p_U is exactly unit. In scaled coordinates at T0,

    (p_F−T0)/t = (q+O(t)) e_t + z_F h_t,

uniformly with first parameter derivatives on K. Indeed ℓ(t)=1+ft+O(t²), B=O(t), and
f+c x_U−s y=q. At the limit the F-projection of this vector equals q, and the G-projection equals (−s)q+c z_F=r_F, strictly between −τ q and −q/τ because |y|<q/2. Thus p_F lies in the strict one-colour T0 wedge and within the radius-100t ball there. It is in the disk since T0 is strictly interior.

For the lower end, reflect p_L horizontally, replacing the old L0 by U0 and T4 by T0. Its scaled displacement in that chart is (x_L,−y+O(t)). Use the identical formula for p_F in the reflected chart, replacing the upper input point by this reflected p_L and taking

    r_G=−(τ+1/τ)q/2 − y,     z_G=(r_G+s q)/c.

Reflect the resulting point back to obtain p_G near T4. The edge p_L p_G is exactly unit by preservation under reflection, and its limiting reflected axial coordinate is q since f+c x_L+s y=q. Its reflected G-projection equals r_G, again strictly in the same wedge. Consequently p_G is in the strict hue-3-only wedge at T4, also inside the correct cap ball and the disk.

All strict wedge and palette assertions are uniform on K. If all four chain points are coloured, the point p_F must have hue 4. Its actual unit neighbour p_U can then only be red. The point p_L being at unit distance from p_U can only have hue 3. But its unit neighbour p_G can only have hue 3, a contradiction. Thus **at least one of the four actual points in every chain is blank**. This argument treats every allowed recolouring inside all fifteen balls, not just assignments of an old colour or one of the specific upper-construction patches.

## 4. Area of chain packing and arbitrary outer measure

Consider the four parameter-to-point maps on K. After recentring and dividing by t, each is C¹-close on bounded domains to an invertible affine map of (q,y) with absolute area Jacobian 1/c. For the cap maps this is immediate from (x_U,y), (x_L,y+δ/t), since the partial derivative of x_U or x_L with respect to q is 1/c and δ/t with its derivatives is O(t). For the T maps the above expansions in the moving orthonormal axial/transverse basis have limiting coordinates (q,z_F) or (q,z_G), whose second-coordinate y derivatives are 1/c or −1/c; reflection does not change the absolute determinant. The axial square root expansions and their first derivatives are uniform on a fixed bounded open rectangle containing K, with square root arguments bounded away from zero for small t. Consequently each actual map is injective and locally invertible on K (indeed on its convex bounded rectangle for small t): the affine linear part has positive minimum singular value, and the derivative of the nonlinear remainder tends uniformly to zero, so the straight segment estimate gives a strictly positive lower Lipschitz bound between distinct inputs. The physical Jacobians are at least (1/c−o(1))t² uniformly.

For any (possibly nonmeasurable) missing point set M_t, the four inverse images on K of its intersections with the four distinct map images cover K. By subadditivity of outer area and the Jacobian lower bound,
    
    sum over four images μ*(M_t intersect image) ≥ (1/c−o(1)) t² area(K).

This change-of-variables inequality also holds for arbitrary subsets: apply the ordinary measurable change-of-variables theorem to a measurable hull within the open map image, using the continuous inverse diffeomorphism and its uniform inverse Jacobian upper bound, and take outer measure infima; one may use a bounded open neighbourhood of K where the same Jacobian and injectivity hold. The images of K are compact and distinct in the four physical balls.

Rotate this entire construction to each of the other four petals with the same K. All U_i/L_i cap images are distinct; the only shared T-neighbourhood between two chains has one F-only and one G-only image. The latter lie in disjoint strict angular sectors, uniformly away from their boundaries on K, so the compact images are disjoint with positive separation for every sufficiently small t. All twenty chain images are therefore pairwise disjoint with positive separation. Lebesgue outer measure is additive over finitely many positively separated subsets. Summing the five lower estimates gives

    μ*(missing) ≥ 5(1/c−o(1)) t² area(K).

Finally exhaust H by compact convex K; each fixed K works for all sufficiently small t and every allowed partial colouring. Its area is

    area(H)=∫_0^f min(q,2(f−q)/k) dq
           = f²/(k+2),

since the two linear widths cross at q=2f/(k+2). This proves the stated liminf lower bound. Multiplication by (t/Δ)²→4R0² gives the coefficient 20R0²f²/[c(k+2)]. No assumption of measurability or periodicity of the actual assignments was needed, and all three edges of every matched chain have length exactly one (the O(t) directional corrections were incorporated rather than dropped).

## 5. Exact verification and conclusion

The accompanying `verify-flower-symmetric-tripatch-chain-lower.js` replays the upper companion's exact contact/bar/geometry checks, then checks the strict retained unit-neighbour certificate cells at all three reference sites, true T0–P0/P1 unit contacts in E0/E4, angular blocker signs and the two exact −τ,−1/τ wedge boundary projection ratios, and the lower coefficient inequality 1.98<20R0²f²/[c(k+2)]<1.99. The actual run output gave k≈.5393446629166316 and lower coefficient≈1.9824750059647454. The chain proof itself is symbolic and independent of finite numerical map sampling.

This establishes a new multi-ended local obstruction with continuum exact unit matchings. In particular the 5.464... blank of the stronger symmetric upper construction cannot be eliminated solely by changing any colours in the fifteen shrinking endpoint balls; some changes at macroscopic distances from the marked defects, or a genuinely different map, would be necessary. It says nothing about a colouring not preserving the exterior.
