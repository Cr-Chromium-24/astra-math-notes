# Full-base clean-chain obstruction with arbitrary row lengths

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

27 December 2026 Beijing time. Final strengthened version of full-base-chain-pointwise-concavity.md. It removes the common positive lower row-length condition while retaining locally finite row grids, positive row lengths, a cyclic three-hue order per family, fixed disjoint palettes across slabs, full base rows, horizontal interval interiors to complementary fronts, and W_i>1. Arbitrary variable heights of individual rows are allowed. The number of consecutive such full-base slabs is uniformly finite (explicit huge bound 3.2×10^13). This is only a restricted architecture obstruction; it does NOT rule out the staggered partial-cut constructions or arbitrary plane colorings.

## 1. Pointwise geometric inequalities

Use v3 §1–2 unchanged. Each family tile is connected with full base segment in interior closure and front horizontally accessible; the two widths sum to W_i. Row lengths L≤1 by own diameter, and g_{F,i}(y)=sqrt(1−max(v,L−v)^2) in its local row. Own-width bound gives
    d_i(y):=g_{A,i}(y)+g_{B,i}(y)−W_i≥0
almost everywhere. In a neighboring full matching-palette base, other two hues occupy the immediately neighboring rows, so for any first hue nearest matching base vertical distance r≤max(v',L'−v'). The same-hue constraint gives width f_A≤W_i−g_{A,i+1}(y), f_B≤W_i−g_{B,i−1}(y). Both proofs use strict <1 and >1 distances followed by interior approximation and connectedness, so all boundary ownership choices covered. Therefore across N consecutive slabs,
    Σ_{i=1}^N d_i(y)≤g_{A,1}−g_{A,N+1}+g_{B,N}−g_{B,0}≤2
almost everywhere. Whenever both g functions in one slab use fixed farthest row endpoints c_A,c_B on an open interval (a,b), their second derivatives are each ≤−1. Consequently d_i''≤−2, and because one-sided endpoint deficits are nonnegative,
    d_i(y)≥(y−a)(b−y),   ∫_a^b d_i≥(b−a)^3/6.
This previous segment inequality needs no lower row-length condition.

## 2. Large rows have positive number density

Fix ε=1/100. Call a row large if its length≥ε. For almost every y in any slab, consider the interval I=(y+1−3ε,y+1). If every row of both families that intersects I has length<ε, each family has at least four successive rows intersecting I (three such lengths could not span 3ε), and thus all three hues occur on full base segments at ordinates in I. For each family find a base point with the same hue as the tile at y, at vertical distance r∈(1−3ε,1) along the family's own base line. This point may even belong to the same tile; the argument still holds. Width f(y)>sqrt(1−r²) would make a front-near point of distance>1 to this base point and a first-base-near point of distance<1. Approximate the matching base point by its own tile's interior, preserving the two strict signs; continuity along the connected first-tile interior forces a prohibited unit edge. Thus both widths≤sqrt(1−(1−3ε)^2)<sqrt(6ε). Their sum<2sqrt(.06)<1, contradiction to W_i>1.

Consequently for every z=y+1 outside a null set, some large row in A or B intersects (z−3ε,z). Equivalently almost every z lies in one of the large row intervals R extended to the right by 3ε. On z∈[0,T], the relevant large rows all intersect [−3ε,T], hence are wholly in [−3ε−1,T+1] because L≤1. Their extended intervals have lengths L+3ε≤4L≤4. They cover [0,T] up to a null set, so there are at least T/4 relevant large rows (counting A and B separately). Local finiteness ensures only finitely many intersect this compact range.

## 3. Each large row forces a fixed integral deficit

Set η=ε/16 and c0=ε³/(2,000,000). We show that over each large row R=[a,a+L] of either family, ∫_R d_i≥c0, independent of the other family's arbitrary row lengths and phase.

By symmetry let its family be A. Work strictly in the first half of R. There g_A(y)=sqrt(1−(a+L−y)^2) with derivative at least L/2; it is smooth away from endpoint. Let
    I=[a+L/8,a+3L/8],
    J=[a+3L/16,a+5L/16].
The smaller J has length L/8 and is inside I with margin L/16≥η.

Case 1. Some B row of length K≥η intersects J. Pick one intersection point. Since that B row has K≥η, at least one of its two portions to either side of the point has length≥η/2; since the point's margin to the ends of I is at least η, the B row's overlap with I has length≥η/2. Splitting this overlap by the single B row center leaves a subinterval of length≥η/4 on which both g functions have fixed farthest endpoints. Apply §1 integral deficit bound: ∫_R d_i≥(η/4)^3/6=ε³/(4096×384)>c0. The argument includes a point at a row or J endpoint by taking the interval on its nondegenerate side.

Case 2. All B rows intersecting the interior of J have length<η. Then throughout J except boundaries, g_B∈[sqrt(1−η²),1], oscillation at most 1−sqrt(1−η²)≤η². Take the first and last quarters J_lo,J_hi of J, each length L/32; any x∈J_lo and y∈J_hi have y−x≥L/16, so g_A(y)−g_A(x)≥L²/32. Hence
    d_i(y)−d_i(x)≥L²/32−η²≥7L²/256≥7ε²/256.
Take any regular x in J_lo with d_i(x)≥0. Thus d_i≥7ε²/256 almost everywhere on J_hi, and ∫_R d_i≥7ε³/8192>c0. This proves both cases.

## 4. Integrate and telescope

For each slab, there are at least T/4 large rows wholly inside [−3ε−1,T+1], by §2. Integrating d_i over these rows yields total at least c0 T/4 by §3, but any ordinate belongs to at most one A row and one B row (boundary sets measure zero), so their summed integral is at most twice the integral over the extended interval. Thus
    ∫_[−3ε−1,T+1] d_i ≥ c0 T/8.
Apply this to the finite N slabs and sum, then use the upper pointwise telescope from §1:
    N c0 T/8 ≤ 2(T+3ε+2).
Divide by T and let T→∞: N≤16/c0=32,000,000/ε³=3.2×10^13.

No row-length lower bound, periodic height, or equal phase/width assumptions were used. Cyclic order of three hues in each family's rows (so immediate neighbors cover other two hues), full bases both within and between slabs, local finiteness, interval-connected tile geometry/complementary fronts, fixed palette groups, and W_i>1 remain essential. Arbitrarily irregular topology, base cuts, broken cyclic order, varying palette groups, or disconnected tile structures remain possible directions. the earlier actual staggered construction has positive cuts on two thirds of corners and is wholly outside the full-base assumption. No contradiction with its genuine partial-chain construction or any general Hadwiger–Nelson result. Credit Pritikin's original stencil and the earlier clean-seam/staggered modules.


**End slabs.** The numerical bound counts internal slabs with both neighboring full-base charts supplied. For a maximal finite chain without supplied exterior bases, discard the two end slabs before applying the estimate; the total is at most 3.2×10^13+2. All hypotheses of the supporting [pointwise-concavity lemma](full-base-chain-pointwise-concavity.md) remain in force.
