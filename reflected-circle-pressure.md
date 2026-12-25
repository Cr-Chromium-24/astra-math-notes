# Reflected-circle five-hue pressure and the strengthened 120-site packing bound

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Companion to `full-site-apex-pressure.md` and `full-site-apex-cusp-extension.md`. This uses the same locally finite Jordan semialgebraic map/full-support setting and the earlier full-neighbor star theorem. It does not assert a whole-plane 6-coloring or exclusion.

New results.
(A) Let v be full of degree three, including cusp type, and let z=v+n be a full unit neighbor whose opposite x=v−n is NOT another full neighbor (so its axis is nonduplicated). There is a specified hue h such that the unit circle centered x contains no point of F_h except possibly v and its antipode 2x−v. In particular it cannot contain any other full site w with 0<|w−v|<2. This eliminates reflected-neighbor centers as common transverse unit-circle centers of a cubic and another full site.
(B) On any full unit edge with both endpoints cubic, a nongeneric equilateral apex (direction parallel to a full-neighbor axis at either endpoint) must be an ACTUAL full neighbor, i.e. a triangle apex. Hence no reflected resonance can avoid the paired-apex table. At a cubic site, two distinct non-antipodal full-neighbor directions cannot be 120° apart.
(C) Any two full cubic degree-three sites of the same dihedral six-sector hue order at distinct distance <2 must share exactly TWO common unit full neighbors. An incidence-only bound thus improves the previous 600 to 240 sites per open unit disk. Using the paired-apex table on three such same-order sites improves it further to **120 full degree-three sites (including cusp sites) per open unit disk**. No minimal separation hypothesis.

## 1. Geometry at a nonduplicated neighbor axis

Let U_i be the open proper hue regions, union dense in the plane, and F_i their closures. At full cubic v use the prior exact six-sector structure from its three full unit neighbors. In the nonantipodal case all six sectors have positive opening. In the antipodal case there are two cusp sectors with exact central radial rays and four positive sectors, as verified in the cusp-extension companion.

Fix neighbor z=v+n, |n|=1, with the opposite direction −n not among v's full neighbor directions. Thus n's tangent rays are distinct from every other tangent axis, including in the cusp case (where n is the third, nonduplicated axis). Put x=v−n, q=x−v=−n. The reflected center x cannot be full, since then it would be a fourth full neighbor.

The three hues NEAR to z are the three sectors in the n-positive half-plane in the tangent limit; the other three are FAR. This is the prior near-set size=3 for a nonduplicated edge axis, or directly follows from the six cyclic sectors and the two distinct tangent rays of n. The near block has a fixed radial direction d strictly in each hue and satisfying n·d>0. For positive sectors choose a direction in their limiting angular interior. If a near hue is a cusp, use its central tangent ray as in the cusp extension; the n-direction is not perpendicular to that ray (different axes), so n·d retains the required strict sign. For each of the two tangent rays to n, there is one far positive-opening sector adjacent on its far side. These far endpoint hues are distinct, leaving exactly one other, middle far hue h. Let H be the set of five hues consisting of the three near hues and the two far endpoint hues, omitting h.

For a displacement a from v set
             D_x(a)=|a−q|²−1=|a|²+2n·a,
             D_z(a)=|a−n|²−1=|a|²−2n·a.
Then
                   D_x(a)+D_z(a)=2|a|².             (1)

## 2. Five prescribed actual hues on perturbed reflected circles

We prove the following precise asymptotic statement: for any sequence t>0 tending to zero and perturbations δ=t eta+o(t) with q·eta<0, the unit circle centered X=x+δ meets actual open regions of all five hues in H, with witness points tending to v, for sufficiently small t along the sequence. No perturbation uniformity beyond a fixed limiting eta is needed.

First, for each of the three near hues take its fixed radial unit direction d as in Section 1, so q·d=−n·d<0. Consider
                   f(r,δ)=|r d−q−δ|²−1.
The actual points v+r d on the desired circle solve f=0. At (r,δ)=(0,0) the derivative in r is −2q·d≠0. The real implicit function theorem with vector parameter δ gives a smooth function r(δ) near zero with
            r(δ)= (q·δ)/(q·d)+o(|δ|).
For the specified perturbations, r(δ)/t→(q·eta)/(q·d)>0. Thus for sufficiently small t the witness v+r(δ)d lies at positive radius tending to zero, in the selected actual near hue (including the exact cusp ray where needed) and on the unit circle of X. This gives all three near hues simultaneously.

For the two far endpoint hues we use a larger tangent scale. Let J denote counterclockwise rotation by 90°, and R_s rotation by angle s. Set s=t^(1/3) and choose the two exact points
             Y_±=X+R_{±s}(−q).
Both have distance one from X. Their displacements from v are a_±=δ+q−R_{±s}q, so
       a_±/s→∓Jq,   |a_±|/s→1,   |δ|=O(t)=o(s²).
These limits follow from differentiability of rotation at zero and t/s→0. The unit-circle equality gives
       D_x(a_±)=2δ·(a_±−q)−|δ|²,
so |D_x(a_±)|=O(t) (since a_±→0, |q|=1). By (1),
       D_z(a_±)/s²=2|a_±|²/s²−D_x(a_±)/s²→2.
Thus both D_z(a_±)>0 for small t. Each point tends directionally to its respective tangent ray to n. These two rays are nonduplicated and separated by positive angles from all the other limiting rays. In a sufficiently small angular neighborhood of either one, only its two incident actual sectors can occur, separated by the actual unit circle around z; the positive margin places Y_± in the far one exactly (Section 2 of the parent disk theorem gives the same angular-neighborhood observation). The other sector boundaries cannot enter that neighborhood for small radius. Hence these are actual witnesses of the two far tangent-side hues, both distinct and not among the three near hues.

Combining finitely many actual witnesses gives all five hues H. The argument does not assign or require any specific hue at X itself.

## 3. Reflected-center exclusion of the omitted closure hue

Let w∈F_h∩S(x,1) with 0<|w−v|<2. The unit vectors q=x−v and p=x−w are linearly independent: distinct nonantipodal points v,w on the same unit circle correspond to distinct nonopposite directions. Therefore there is a sign σ∈{−1,+1} such that q·(σ Jp)<0.

Since w∈F_h=cl U_h, choose distinct-from-w points y_j∈U_h with y_j→w. (If w is itself in the open region, just take nearby other points; otherwise use the closure property.) Put a_j=y_j−w, t_j=sqrt(|a_j|)>0, and define the exact unit-circle centers
                   X_j=y_j+R_{σ t_j}p .
They satisfy |X_j−y_j|=1. Their perturbations δ_j=X_j−x equal a_j+(R_{σ t_j}−I)p. As |a_j|/t_j=t_j→0, we have
                δ_j/t_j→σ Jp=eta,     q·eta<0.
Section 2 now gives witnesses of all five hues in H at distance one from X_j for all sufficiently large j. The point y_j is an actual witness of the sixth hue h on that same circle. Hence X_j sees all six hues in their actual open regions. Translate these six particular witness points by any sufficiently small common vector Δ; openness retains all hues, while the unit distances are preserved exactly with center X_j+Δ. A nonempty open disk about X_j therefore sees all six, so contains no point of any U_i; this contradicts density.

Thus S(x,1)∩F_h⊂{v,2x−v}: those are the two exceptional nontransverse sites not covered by the argument, since every other point of the unit circumference has distance strictly between 0 and 2 from v. This proves (A). In particular every other full site at distance <2 from v is excluded from that circle. We do not assert exclusion of the antipode 2x−v, although its membership may be further constrained by other geometry.

## 4. Immediate resonance consequences

For a full cubic vs full cubic unit edge vw, a nongeneric equilateral apex x has x−v parallel to some full-neighbor direction at v, or the analogous at w. If it lies in the positive neighbor direction, x is already a full neighbor (and is also a full neighbor of the other endpoint because both distances are one). If it is in the negative direction of a neighbor and that opposite point is not itself full, Section 3 applies with the other full endpoint as w, since |v−w|=1<2, contradiction. If the opposing direction is also a full neighbor (the antipodal pair), it is again the actual-neighbor case. Therefore every nongeneric apex is a genuine all-full triangle apex; reflected resonances cannot occur.

Also, at a full cubic site v, suppose two actual neighbor directions n,m have angle exactly 120°. Then |n+m|=1, so w=v+m is full and at unit distance from x=v−n, with |v−w|=1. If x is not full, Section 3 directly contradicts this. If x IS full (antipodal pair n,−n among v's three neighbors), then x and w are full unit neighbors of each other, but we do not obtain a contradiction from reflection. Thus the conclusion we need is carefully scoped: **at a full cubic site with nonantipodal neighbor axes, no two actual neighbor directions can be 120° apart**. More generally the same exclusion applies to a pair with at least one nonduplicated axis chosen as n. In the cusp situation m's axis is nonduplicated whenever n is one of an antipodal pair and m is not, so the 120° angle is still excluded by reflecting m instead of n; the antipodal pair itself has 180° not 120°. Hence in fact no cubic full site (including cusp) can have a 120° pair. The proof's choice of a nonduplicated axis is essential.

## 5. Same-order pairs share two actual full neighbors

Use the dihedral six-label cyclic order type of each full cubic site, well-defined for cusp and nonantipodal sites by the previous two manuscripts. Let v,w be distinct sites of the same type with d(v,w)<2. The external-circle pressure of the two earlier manuscripts says that at each of their two common unit-circle centers x, fully generic tangents at both endpoints are impossible (same cyclic order would force identical, not transverse, omitted partitions when opposite endpoint hue pair matches). Thus at least one endpoint has x in the ± direction of a full-neighbor axis. By Section 3 the reflected nonfull case is impossible for this transverse pair, since the other site is full. Hence x is full. It is therefore an actual unit full neighbor of BOTH endpoints. This holds for both distinct common centers, proving that v,w share exactly two full unit neighbors (unit circles of distinct centers have only those two intersections).

For an incidence-only bound, per site v there are only its three actual full-neighbor centers x, each with at most two further full sites w on S(x,1) by the prior star cap. There are at most six directed incidences (v,x,w). Each unordered same-order pair in an open unit disk contributes four directed incidences (the two common centers and both endpoints). Therefore an N-site subset satisfies 4 binom(N,2)≤6N, giving N≤4. Summing over 60 dihedral types gives ≤240. This bound is superseded by the next section, but follows independently of the paired-apex table.

## 6. Three same-order sites at pairwise distance <2 are impossible

Suppose v,w1,w2 are three distinct full cubic sites of one dihedral hue order type, all pairwise distances <2. Translate v to zero. By Section 5, each pair (v,w_i) shares two actual full neighbors of v. Distinct w1,w2 cannot share the same pair of v-neighbors: two distinct unit circles centered at those neighbors have at most two intersection points, one of them v, so the other is uniquely determined. Since v has exactly three full neighbors, the two distinct neighbor pairs share exactly one common neighbor. Denote the three neighbor vectors n1,n2,n3, with the respective pairs {n1,n2} for w1 and {n1,n3} for w2. Each pair consists of nonantipodal unit vectors, because antipodal unit-circle centers have unique intersection v. The other intersection in each case is their sum:
              w1=n1+n2,      w2=n1+n3.               (2)
Indeed those sums are distinct from zero and have distance one from both relevant centers, verifying the formula uniquely.

If v were cusp type with an antipodal pair, the pair cannot involve n1 by the preceding nonantipodal pair restrictions, so n2=−n3. Equation (2) then gives |w1−w2|=2, contradiction. Thus v is nonantipodal. By Section 4 no pair of its three actual neighbor directions is at 120°. In particular neither w1 nor w2 has norm one (since |n_i+n_j|²=2+2 n_i·n_j equals one exactly when their angle is 120°). Neither equals zero by the nonantipodal pairs, so both are distinct from v and all three n_i.

Since w1,w2 too are a same-order pair at distance <2, both of their common unit-circle centers are full by Section 5. One is n1. The other is
                   T=n1+n2+n3,
since its distances to w1,w2 are |n3|,|n2|=1, and T≠n1 by n2+n3≠0 at nonantipodal v. All seven sites 0,n1,n2,n3,w1,w2,T are distinct: T cannot equal w1 or w2 because a remaining unit generator is nonzero; T=n2 or n3 would give an antipodal generator pair; T=0 would give w1=−n3 of norm one, already excluded. The other distinctness statements were just checked.

Now n1 has three distinct full unit neighbors 0,w1,w2, so its degree is exactly three by the prior cap. The four sites v=0,n1,w1,w2 have the following three actual unit full-neighbor directions (all distinct axes):
       v:    n1, n2, n3;
       n1:  −n1, n2, n3;
       w1:  −n2, −n1, n3;
       w2:  −n3, −n1, n2.
For w1 the full neighbors listed are n1,n2,T, for w2 they are n1,n3,T. They are exactly the full-neighbor sets since their degrees are three. Thus all four sites are nonantipodal and have the exact same three generator projective axes.

These axes have no projective separation 60°: actual 120° angles at v were ruled out above; if n1 and n2 (or n1 and n3) had actual angle 60°, their sign-flipped pair at n1 would have angle 120°, impossible by Section 4. If n2 and n3 had actual angle 60°, the pair −n2,n3 at w1 would have angle 120° and again be impossible. These exhaust the three unordered generator pairs. Therefore the paired-equilateral-apex table of the parent manuscript applies to each of the three full cubic-cubic edges (v,n1) along n1, (n1,w1) along n2, and (n1,w2) along n3. Both endpoints of each edge have IDENTICAL projective axis types relative to that edge, since they have the same common three axes; the two apex directions are generic because projective separation60° is absent.

The only surviving equal-type pair in that exact table is (02,02). Hence for each generator axis a, one of the other two axes lies in the projective forward interval (0°,60°) from a and the other in (120°,180°) from it. This implies the two cyclically adjacent projective gaps at a are both strictly less than 60°. Applying to all three axes forces all three gaps <60°, although their sum is 180°. Contradiction.

Thus no three full cubic sites of a fixed dihedral hue order type can be pairwise at distances <2. In particular at most two of each of the 60 types lie in any open disk of radius one. We obtain **at most 120 full degree-three sites, including cusp sites, in any open radius-one disk**. As before this implies uniform O(R²+1) bounds on their number in arbitrary bounded-radius disks, without assuming minimum separation. Section 5's 240 bound is an independent intermediate consequence if one does not use the paired-apex table.

## 7. Scope

The reflected-circle lemma derives five actual hue sightings and excludes the omitted hue's *closure* from a reflected unit circle except two antipodal exceptions. It relies on degree-three exact sector geometry at v, including the stable radial cusp rays if applicable. The other site w in the exclusion may have arbitrary full degree or simply be a closure point of the omitted hue; only transversality 0<|w−v|<2 is required. This is not an assertion about all nonfull degree≤2 sites, arbitrary disconnected island accumulation, or unconstrained nonmeasurable six-colorings.

The new cubic-site packing is in the same locally finite map scope, now with antipodals included. The exact paired-apex table used for the 120 improvement remains for nonantipodal cubic-cubic edges only; the proof explicitly reduces to that case. No new independent numerical computation is needed in this companion. The main verifier in `verify-full-site-apex-pressure.js` supplies the exact table. All four perturbed-hue and triple-packing deductions above are analytic.