# Repair of the simple six-five rim disk by a threshold gap split: radius 8/5

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a pointwise proper six-coloring of the ENTIRE closed disk of radius 8/5, with the same isolated full center and six exact-five unit rim vertices as the earlier radius-3/2 model. It changes earlier outer regions to escape the exact six-hue exterior pin of that fixed model. All its true high points are witnessed; every unit-circle interface is balanced. This is NOT a disk-radius record, nor a whole-plane construction.

## 0. Relation to the earlier simple disk

Use the hue labels and unit centers q_j of simple-sixfive-rim-disk.md, j mod 6. Its inner spiral and outer main/gap construction on radii ≤3/2 was proved proper. Its exact exterior pin, X=(25,9)/17, is documented in simple-disk-exterior-pin.md: no extension retaining that entire fixed disk can contain X. The present construction deliberately changes the gap regions for radii >4/3, so it is not such an extension. It retains the same genuine isolated six-five rim, the exact entire inner disk and an exterior collar up to radius 4/3, then crosses the old pin with new topology.

Write
     R_0=4/3, R=8/5, A(r)=asin(r/2), g(r)=A(r)−π/6, w(r)=π/3−A(r).
On 1<r≤R all gap half-widths g satisfy 0<g<π/6, and w>0, since R<√3. Angles measured modulo 2π; each stated interval is half-open [lower,upper).

For 0<r<1 use the old inner spiral, hue h on
                    [hπ/3−π/6+A(r), hπ/3+π/6+A(r)).
For 1<r≤R use the old MAIN intervals of hue j+3:
                    [jπ/3+g(r),(j+1)π/3−g(r)).
For the gap around jπ/3, use the old hue j+4 on the entire gap
                    [jπ/3−g(r),jπ/3+g(r))
if 1<r≤R_0. For R_0<r≤R SPLIT it:
                    [jπ/3−g(r),jπ/3)       new hue j+1,
                    [jπ/3,jπ/3+g(r))       old hue j+4.
The remaining half retains old hue j+4; the new left half formerly had that hue in the fixed disk.

At r=1 use the same ring labels f=(3,1,2,3,4,5) on successive half-open 60-degree intervals; at p=0 choose hue0. This assigns every boundary point of the entire closed disk, including the threshold circle r=R_0. The threshold itself belongs to the old full-gap assignment.

## 1. Which same-hue components are present

For a fixed hue h, inner cluster and outer main remain as in the original construction. In addition:
* Its OLD gap cluster is centered at angular direction 60(h−4) (i.e. 60h+120 modulo360), with full interval of half-width g(r) before and at R_0, and only the RIGHT half after R_0. This is a single connected open region when its same-hue threshold overlap is included.
* Its NEW gap cluster, present only after R_0, is centered at direction 60(h−1), opposite the old gap center, and uses only the LEFT half. It is a distinct open region of this hue.
The center of its main is 90 degrees from each of these gap centers (the two gaps are on opposite sides of the main). This geometry will make every same-hue cross-cluster pair explicit.

We use the chord angle function of the previous manuscript:
             G(r,s)=acos((r²+s²−1)/(2rs)), if |r−s|<1<r+s.
When defined, angle smaller than G means distance <1, greater means distance >1. Its earlier checked derivative identity is
        ∂_r G=−k/(r sqrt(4r²−k²)), k=r²+1−s²,
so |∂_r G|≤A'(r)=1/sqrt(4−r²) whenever |k|≤r², with strictness if |k|<r². For r,s∈[1,R] the latter bound holds since R²=64/25<3; indeed k≤r² and k≥−r² from s²≤3≤2r²+1. For fixed s>1 both are strict. All such r,s have |r−s|<1<r+s. For fixed s∈(1,R], r∈(s−1,1], also G(r,s)+A(r) is strictly increasing: if k≤0 both derivative contributions give >0, otherwise 0<k<r² and ∂_r G>−A'. These derivative facts are exactly those verified for the old radius-3/2 proof and remain valid for R=8/5.

## 2. Old pair types that still work at the larger radius

We briefly replay the relevant inequalities so no assumption of properness outside the previous disk is made.

Inner-inner is unchanged: for 0<r≤s<1 its same-hue angular separation is strictly less than π/3+A(s)−A(r)≤π/2−A(r)=G(r,1) whenever G defined. The earlier elementary monotonicity gives G(r,s)≥G(r,1), hence distance <1; the r+s≤1 case is strict because the angular interval width is ≤π/2. At the rim when included with an inner label the original half-open argument remains valid.

Main-main: for r,s>1 it has angular separation ≤w(r)+w(s). At r=1 this sum equals G(1,s). The derivative in Section 1 shows G(r,s)+A(r) strictly increases for r≥1 at fixed s>1, giving G(r,s)>w(r)+w(s), hence distance <1.

Main versus EITHER old or new gap of the same hue: the centers are 90 degrees apart and the actual gap angles are a subset of the interval of half-width g(s). Minimum angular separation is at least
                       π/2−w(r)−g(s)=π/3+A(r)−A(s)
with r the main radius. At r=1 this is G(1,s), and its derivative minus ∂_rG is strictly positive on [1,R] at fixed s>1. Thus the angle exceeds G when r>1 and distance >1. This inequality is independent of which half of the gap we keep and which side of the main its center lies on.

Inner-main: angular ranges remain separated by at least 90 degrees, because the inner offsets from hue direction 60h are within [−30°,60°], while main is within [180°,240°]. For positive inner radius and main radius >1 distance >1.

Inner versus OLD gap: old gap angles still lie within its full interval. Their minimum separation is at least 2π/3−A(r)−A(s) for inner radius r and old gap radius s. If s−r≥1 radial inequality is strict because the angular separation is positive; otherwise Section 1 yields
                 G(r,s)+A(r)<G(1,s)+A(1)=2π/3−A(s).
Hence distance >1. This includes the remaining right half at all newer radii.

At radius≤R_0 the OLD full gap pairs are unchanged, already strictly proper in the checked old radius-3/2 disk. The new gap-specific pair types are next.

## 3. New pair types and the threshold split

### 3a. Inner versus reassigned gap

The NEW hue j+1 on an outer left half around direction θ_j=jπ/3 is safe relative to its entire old inner spiral. Every inner hue j+1 point lies in the closed unit disk centered at q_(j+2), since its lower angular boundary is the entering crossing of that unit circle and its angular width is 60 degrees. The cap half-width for r<1 is >60 degrees and hence the stated inner interval lies inside that cap (including endpoints as needed).

For any new gap point y of radius s>R_0 and angle θ∈[θ_j−g(s),θ_j), its separation from direction q_(j+2) is between 120° and 150°. Thus
                      |y−q_(j+2)|²≥s²+s+1
                                       >R_0²+R_0+1
                                        =37/9>4.
By triangle inequality its distance from every point of that closed unit disk is >1. This verifies all same-hue inner/new-gap pairs, including the actual boundary choices in the inner spiral. There is a uniform margin at the threshold; no asymptotic or linear approximation.

### 3b. Pairs within the OLD gap across the threshold

The only new old-gap pair not yet covered is between a full-gap point radius r∈(1,R_0] and a right-half point radius s∈(R_0,R]. Its angular separation is at most
                             g(R_0)+g(R).
Put c=cos(g(R_0)+g(R)). This satisfies c>4/5 exactly. Indeed
 c = [3√5−8 + √3(6+4√5)]/30,
obtained by addition formulas from A(R_0)=asin(2/3) and A(R)=asin(4/5). Substituting the strict rational lower bounds √5>223/100, √3>173/100 gives numerator
 greater than 3(223/100)−8 +(173/100)(6+4(223/100))
 = 24.5016 >24.
(The bounds themselves follow by squaring integers; the decimal here is just a terminating representation of the exact rational 30627/1250.)

Consequently the squared distance of the pair is strictly below
                        r²+s²−(8/5)rs.
This quadratic is separately convex in r,s, so its maximum on the rectangle [1,4/3]×[4/3,8/5] is at a corner. The four exact corner values are
       (1,4/3):29/45,   (1,8/5):1,
       (4/3,4/3):32/45, (4/3,8/5):208/225.
All are ≤1; the strict c>4/5 implies the actual distance squared <1 even at the largest possible corner. No boundary endpoint exclusion needed for this inequality.

### 3c. Pairs within one newer half gap

Both NEW left halves of a hue at its new center, or both OLD right halves at its old center, at radii r,s>R_0 have angular separation ≤g(R)<π/6. Since cos(π/6)=√3/2>6/7, we have
  distance² = (r−s)²+2rs(1−cos θ)
             < (R−R_0)²+2R²/7
              = (4/15)² +128/175
              = 1264/1575 <1.
Thus all such same-hue pairs are proper, including angular endpoints and outer radius.

### 3d. OLD gap versus NEW gap of the same hue

Their center directions are antipodal. The two full half-width bounds are <π/6, so their angular separation exceeds 2π/3. Both radii exceed one, so their squared distance exceeds r²+s²+rs>1. In particular there is no interaction between the two same-hue gap clusters.

This completes all same-hue pair types away from the unit ring and p: inner, main, old gap, new gap.

## 4. Unit rim, origin and endpoints

The radius-one assignment is still f=(3,1,2,3,4,5), so no rim hue0 and neighboring cyclic indices have different hues. Radius-one unit pairs differ in angle by ±π/3, hence this assignment remains proper, and all origin unit pairs are proper. The old arguments proving the rim's interactions with inner, main and old gap apply up to R because the exact angle identities G(1,s)=π/2−A(s)=π/3−g(s) still hold. To make the endpoint checks explicit:

For a rim point assigned its INNER option h (h≠0), its angle lies in [hπ/3,(h+1)π/3). With an inner same hue at radius r<1, their limiting maximal angle is G(r,1) and the half-open endpoints give strict <. With the main same hue angular separation is ≥90 degrees. With an old gap same hue its closest angular distance is at least π/3−g(s) but equality would require the rim's upper endpoint, excluded. Thus distance >1. These are exactly the original strictly correct checks for these three types.

For the new gap of hue h, centered at direction (h−1)π/3 and restricted to its LEFT half, the angular separation from the rim inner interval is ≥π/3 (indeed the gap's right endpoint is excluded). Since s>1, squared distance≥1+s²−s>1.

For rim j=0 assigned its MAIN option hue3, the angle belongs to [0,π/3). Its interaction with inner hue3 has separation ≥90 degrees; with main hue3 it is strictly less than G(1,s) by the half-open endpoints. The old hue3 gap is centered at −60 degrees; its right angular endpoint −π/3+g(s) is excluded, giving separation strictly greater than π/3−g(s). The NEW hue3 gap is centered at 120 degrees and occupies angles [120°−g(s),120°); its closest direction to rim interval is the left endpoint (included), but would need the rim's upper endpoint at 60° (excluded) for equality, so angular separation is again strictly greater than π/3−g(s)=G(1,s). There is no wraparound alternative closer (these intervals lie within the pertinent angular semicircle). Thus all rim interactions of the one exceptional label are strictly proper.

The threshold circle itself is assigned its earlier old-gap color on the whole gap. All estimates in Section 3 explicitly included r=R_0 for the old full gap and required s>R_0 for the new halves, so no uncolored or unchecked transition point remains. The six main and split gap angular intervals tile each outer radius by the half-open convention. All boundary types, p and r=R included, are now covered by actual pointwise proper inequalities.

## 5. Exact balanced and witnessed closure-support structure

The inner spiral, unit rim, and annulus up to radius R_0 are unchanged. Thus p has six distinct positive-opening sectors, only q_j are true vertices on its unit circle, all q_j have support {j−1,j,j+2,j+3,j+4} (missing j+1), and p has no full unit neighbor. They are witnessed exactly as before: every q_j sees full p, and p sees all hues among the rim lists.

Apart from the old finite collection of genuine circular interfaces, the only additional boundary segments are:
* At radius R_0 over the LEFT half of each gap, the circle segment separating old hue j+4 from new hue j+1. This circle has radius 4/3, not one.
* Beyond R_0, the radial line at angle jπ/3 separating the two gap halves. It is straight.
These pieces meet at the threshold centerline point of the gap, where there are only TWO distinct incident hues, old j+4 and new j+1. It is a two-sided curvature/corner joining point, not a true branching vertex. Their other threshold endpoint occurs at
                     w_j=R_0 e^{i(jπ/3−g(R_0))}.
This is a genuine triple vertex with precisely hues j+4 (old gap below threshold), j+1 (new above) and j+2 (previous main), all distinct. No additional high points occur: the six outer gap/main intervals retain positive widths for all r≤R<√3, the new split line lies strictly inside each gap at r>R_0, and intersections just described are the only new threshold/radial ones. At outer-domain edge r=R no additional high support appears. The full, exact-five and exact-three points are thus p, six q_j and six w_j respectively, with no new point of support ≥4.

Recall from the old arc geometry that the LEFT boundary of each whole gap is a unit-circle arc centered at q_(j−1). The new split does not alter that carrying circle. Below threshold this left boundary separates j+4 and previous main j+2; above threshold it separates j+1 and j+2. The center q_(j−1) omits hue j and supports all three other listed labels. Thus the arc remains balanced on both sides of the threshold vertex, and the new triple vertex w_j is witnessed by q_(j−1) in every hue of its list, since |w_j−q_(j−1)|=1. In particular even if the convention calls every ≥3 support point high (rather than ≥4), all high points are witnessed.

The right gap boundary is still the same unit circle centered q_(j+1), separating j+4 and main j+3; that center omits j+2 and supports both. The whole inner spiral and rim circular interfaces are balanced as previously checked. There are no other genuine unit-circle interfaces: the newly introduced radial segments are straight, threshold circle pieces have radius 4/3, and two distinct circles cannot share a nontrivial common arc. All pieces are finite semialgebraic portions of actual circles/lines; all artificial outer-domain edges are not genuine interfaces. Closure-support labels do not change when the half-open pointwise choices are added since at every boundary the assigned hue is supported there, including the threshold where the old hue occurs immediately below.

## 6. Scope

The old exact pin X=(25,9)/17 has squared radius 706/289<64/25, so is contained in the present proper closed disk. The change of colors at radius greater than 4/3 is essential because the old radius-3/2 disk cannot be retained at X. This is a genuine topology-changing local continuation, with only six extra triple vertices, no extra full or exact-five sites, and preservation of both witnessing and balanced-only conditions.

No ordinary full-plane six-coloring is obtained and no radius-record claim is made. The broader challenge is to continue beyond this redesigned disk while preserving some version of the local rim and ultimately covering the plane. The current theorem only provides a rigorously larger local model of the isolated full exception.