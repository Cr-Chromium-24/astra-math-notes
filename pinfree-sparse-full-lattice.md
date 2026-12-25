# Sparse periodic equal-angle full sites with no open forbidden pins

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. A genuine positive periodic proper open-region partial coloring with an infinite network of isolated full-six-support centers. Outside its unavoidable full-center unit rings, every point's unit circle misses at least one hue closure with a strictly positive gap, so an individual new disk can be added at each point outside the prescribed closed disks and those rings. Yet the whole pattern cannot extend to a proper locally finite regular map, by the companion equal-angle rim switch/distance theorem. This gives a concrete distinction between one-step local availability and global extendability. The construction is sparse, not a dense plane coloring or probabilistic upper-bound improvement.

## 1. Exact network, hue labels and local propriety

Put L=9/5 and ε=1/10000. Use the triangular lattice
       v_(m,n)=L (m+n/2, sqrt(3)n/2),     m,n∈Z.
The six nearest-neighbor directions have unoriented axes φ_i=i·60°, i=0,1,2, and length L. The next larger intersite distance is sqrt(3)L. These facts follow from squared lattice distance L²(m²+mn+n²): its smallest nonzero integer value is1, and 2 is impossible since the expression is 0 or1 modulo3. The directions at value1 are the standard six (±1,0),(0,±1),(-1,1),(1,-1).

At each v color the six STRICT open angular sectors in its disk 0<|x−v|<ε, each of width60°, centered at the six directions φ_i+90° and their opposites. Label hues by pairs (i,σ) with i∈{0,1,2}, σ∈{0,1}. At v_(m,n), set bits
                 (b_0,b_1,b_2)=(0,n,m+n) mod2.
The sector centered φ_i+90° has hue (i,b_i); its opposite sector has (i,1−b_i). Exclude all angular rays and disk boundaries from the open hue regions (these are used via their closures). Thus every disk center has all six closure supports, simple equal openings60, and outside the centers individual disk points have at most2 supports. The colored disk family is locally finite, with no other full sites. Its pattern has periods corresponding to even m,n.

Points of one disk have mutual distances <2ε<1. Points in two different disks have distances ≥L−2ε>1 (strict with open disks). Hence the entire union of these open hue sectors is proper. No full sites are unit-separated; each prescribed full site has full degree zero. The domain covered by these open regions is only the disjoint punctured sector disks, not dense in the plane.

Let F_h be the plane closure of the union of actual open hue-h sectors across the lattice. Local finiteness guarantees this equals the union of those sectors' individual closed disk wedges. In particular the only point of each disk at which more than two closures meet is its full center.

## 2. At most two disks can meet one unit circle

Fix any unit circle S(x,1) of an arbitrary real center x. If it meets a closed ε-disk with center v, the reverse triangle inequality gives |x−v|∈[1−ε,1+ε]. If there were three distinct such lattice centers, their pairwise distances would all be at most 2+2ε<sqrt(3)L (e.g. sqrt(3)>17/10 gives sqrt(3)L>3.06). Hence each pair must have distance L, making an equilateral triangle of side L. For the centroid c of such a triple, the average of the three squared distances from any x equals |x−c|²+L²/3≥L²/3=27/25. (Expand the squares about the centroid; the three centered vectors sum to zero.) Thus at least one distance exceeds 1+ε, since (1+ε)²<27/25. Contradiction. So the circle meets at most two closed disks; if two, their centers are nearest neighbors.

## 3. Exact angular bounds for a circle through or close to a disk

For any disk center v and S(x,1) meeting its closure, write d=|x−v|∈[1−ε,1+ε] and n=(x−v)/d. Suppose x is not unit from v (d≠1), so v itself does not lie on that circle. Any intersection point v+a, 0<r=|a|≤ε, with direction e=a/r satisfies
                  n·e = (r²+d²−1)/(2dr)
from exact squared-distance equality. If d>1 this value is positive. All these directions therefore lie in the inward semicircle n·e≥0. If d<1, then
                  n·e ≤ r/(2d) ≤ ε/(2(1−ε)) < ε
so they lie in the outward semicircle n·e≤0 enlarged by at most arcsin ε on each tangent side. This bound includes disk/sector boundaries and all radial regimes; it does not assume that v lies outside S(x,1).

A closed circular angular interval of length strictly less than240° cannot meet all six CLOSED 60-degree sectors of a single disk: to meet six consecutive sectors in cyclic order it must span the four intervening complete sectors of total length240° (even allowing the first and last contacts to be exactly at boundaries). A circle meeting exactly one disk, away from its full center, has directions contained in such an interval by the preceding half-plane bound since π+2 arcsin ε<4π/3. It can therefore meet at most five different hue closures there.

When two disks meet the unit circle, we need finer localization of the tangent directions relative to their common category axes. Write the centers as v=0, w=L n_0, with n_0 one nearest lattice direction; rotate coordinates so n_0 is horizontal, and write x=(u,z). The two squared-distance constraints with these centers give
  |u−L/2|=||x−v|²−|x−w|²|/(2L) ≤ 4ε/(2L) <2ε.
Put h=sqrt(1−L²/4)=sqrt(19)/10 (>2/5). Then
  |z²−h²| ≤ ||x−v|²−1| + |u²−L²/4|
           < 3ε + (2ε)(L+2ε) <7ε.
Since h²=19/100>7ε, z≠0, and
       ||z|−h| <7ε/h <18ε.
Thus x is within 20ε of the exact common unit-circle center x_*=(L/2,sign(z)h), using the sum of the absolute coordinate bounds. The unit direction (x−v)/|x−v| differs from x_* (already unit) by at most 21ε: first normalize x−v, changing length by at most ε, then compare x−v to x_*. Identical estimate at w with exact direction x_*−w. The smaller angular discrepancy between the two unit vectors is ≤(π/2) times their chord distance (since sin t≥2t/π on [0,π/2]), hence <42ε using π<4.

Let δ=acos(L/2)=acos(9/10). It is <π/6 and its margin from30° is >1/40 in radians: the cosine function is 1-Lipschitz, so
 π/6−δ ≥ cos δ−cos(π/6) = 9/10−sqrt(3)/2 >9/10−7/8=1/40.
For the exact common center x_* at either endpoint, its two tangent directions are within angle δ of the two antipodal sector centers of category i, where the edge's unoriented axis is φ_i. This is just the unit-circle intersection geometry x_* at angles ±δ from n_0, similarly at w with opposite normal. For the actual x, tangent direction perturbation is <42ε and the half-plane enlargement in the preceding direction bound is ≤arcsin ε<2ε. Their sum is <44ε=.0044<1/40. Thus the two tangent endpoints, even enlarged by this amount, remain strictly INSIDE those same two opposite category-i sectors at both disk centers. No adjacent sector boundary enters the endpoint neighborhoods.

Consequently at either disk the directions of ALL possible unit-circle intersection points are contained in one of the two angular portions corresponding to a semicircle whose limiting endpoints are in the opposite category-i sectors, with at most the just-bounded enlargement. This portion intersects at most FOUR of the six closed sectors: the two endpoint sectors and the two intermediate sectors on one of the two cyclic sides. The other two sectors are omitted. There are exactly two possible omitted pairs corresponding to the two choices of semicircle. The underlying partition of the four non-category-i sectors into these two pairs is the SAME unordered partition in the common global sector-index frame at both disks (the physical tangent ray directions may reverse, which only exchanges the two parts). The strict endpoint margins ensure no fifth sector is acquired by a curvature or normalization perturbation.

## 4. Why the parity labels prevent all six sightings from two disks

For a site v define the complementary parities
             π_i(v)= XOR of its two bits b_j,b_k with j,k≠i.
The explicit bit assignment gives (π_0,π_1,π_2)=(m,m+n,n) mod2. Along any nearest-neighbor edge of axis φ_i, π_i toggles: respectively changing m, changing n, or changing both m,n does this for i=0,1,2.

Suppose a unit circle meets two disks on an edge of axis i and is not through either center. By Section 3 each disk meets at most a four-hue set containing both category-i endpoint hues and one label from each other category j,k. Its complement is one of the two pairs partitioning the four non-category-i labels. In the common physical sector-index frame these two omitted-sector pairs are identical between v,w. However the labels within categories j,k are determined by bits b_j,b_k. The parity toggle π_i means an odd number of the two category bits change between v,w, hence exactly ONE of those two label pairs flips. Flipping one category between the two physical omitted pairs makes the label partitions transverse: each of the two label pairs at v meets each of the two label pairs at w in exactly one hue. Flipping both would merely exchange the two parts, which is why the odd parity condition is essential.

Thus for ANY choices of the two four-hue upper bounds at the two disks, their omitted hue pairs intersect. Their union therefore omits at least one of the six labels. If the actual circle intersects fewer sectors than the bound at either disk, the same conclusion only improves.

Combine with the one-disk case and the at-most-two-disk theorem. For every x with |x−v|≠1 for all lattice centers v, there is a hue h such that S(x,1) meets none of F_h. This is a statement about CLOSED hue supports, not just actual interiors, valid also at disk angular boundaries. At a center x on one of the mandatory unit rings S(v,1), the circle S(x,1) passes through v and hence of course meets all six closures there; such x are the exact deliberately excluded kind of point. The union of these mandatory rings is closed and nowhere dense, by local finiteness of the lattice. Thus no nonempty open neighborhood of the plane consists entirely of closure-forbidden centers. In particular no open pin of the type arising in the fixed wheel constructions exists for this sparse network.

## 5. Individual local extension, not simultaneous coverage

The hue closure F_h is closed, and S(x,1) is compact. Their disjointness from Section 4 gives a strictly positive distance gap. If x is also outside the union of all the prescribed CLOSED disks (a closed locally finite union), choose a positive radius ρ<1/2 less than its distance from those disks and less than the distance from S(x,1) to F_h. Then the new open ball B(x,ρ) can be colored hue h consistently with all prescribed open hue regions. It is disjoint from the existing disks, and its diameter<1. If any y in it and actual earlier hue-h z were unit-separated, the reverse triangle inequality would give
             dist(z,S(x,1))=||z−x|−1|≤|y−x|<ρ,
contradicting the gap. This proves actual individual extension, not just a choice of six abstract labels. In every open region of the uncolored exterior one can find such an eligible center away from the mandatory rings.

This does NOT guarantee simultaneous extension at many centers: they may produce new pairwise conflicts or new open forbidden regions once added. In fact the companion `equal-angle-full-rim-switch-distance.md` PROVES that no proper locally finite regular full-plane map can extend even two neighboring prescribed disk sectors unchanged. Those two centers are full with exact equal limiting openings60 and separation L=9/5∈(sqrt(3),2), neither of the required values 1 or sqrt(3). Any such extension would need to fully color the narrow unit-rim neighborhoods, and the exact paired crossing/switch argument gives the obstruction. This contrast is the significance of the construction: individual spare hue with a positive closure gap at every generic uncolored location is too weak as a global extension invariant. It does not prove impossibility of arbitrary extensions that need not have the regular-map structure, or any violation of ordinary full-plane six-colorability.

The colored disks' positive area density is pi ε²/(L² sqrt(3)/2), deliberately very small. We make no near-full coverage or p-improvement claim. All geometry and constants in the no-pin and individual-extension proof are exact; no numerical sampling is used.

**Related work.** The basic map-contact and complementary-rim methods originate in Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The claims here have the narrower stated hypotheses and should not be read as a solution for unrestricted colorings.
