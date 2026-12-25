# A pointwise six-colored closed disk of radius √3 with an isolated full-support center

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a concrete positive local example for the low-degree full-site escape, and an exact nonextension result for its fixed open regions. It does NOT assert six-colorability of the whole plane or a record disk radius. Its novelty relative to the earlier fourfold balanced disk/periodic cusp row is the genuine full-six support center with zero full unit neighbors, on a closed disk of radius √3. The latter is a locally feasible degree-zero full site, even with simple sector topology.

## 1. Exact coloring

Angles below are modulo 360 degrees. Every angular interval is HALF-OPEN, including its listed lower endpoint and excluding its listed upper endpoint. Write j∈Z/6 for the six hue labels.

For 0<r<1, give hue j to the inner angular wedge
                  I_j=[60j−30,60j+30).
For 1<r≤√3, give hue j to TWO angular clusters
                  O_j^−=[60j+120,60j+150),
                  O_j^+=[60j+210,60j+240).
These are relative to the opposite center direction 60j+180, at offsets [−60,−30) and [30,60). Each pair of clusters has width 30 each, separated by a minimum circular angular gap 60. As j varies, the two intervals' 60-degree shifts partition the angle circle: the first family covers the first 30 degrees in each 60-degree period, the second family the last 30 degrees.

At r=1, let j be the inner-wedge hue at the same angle, uniquely defined by the half-open convention. If j≠0, assign j. If j=0, instead assign the outer-cluster hue at that angle. At the origin assign hue 0.

This is a pointwise-defined Borel six-coloring of the entire closed disk 0≤r≤√3, including all radial/angular boundaries and the center. To see the ring rule precisely, the angle in I_j belongs to the outer hue j+2 if it lies in [60j−30,60j), and to j+4 if it lies in [60j,60j+30), modulo6. These identities hold at all endpoints under the same half-open convention. Thus the inner and outer options always have the same parity as j, are distinct, and the ring assignment never uses 0.

## 2. Proof of properness with all boundaries

For two points of radii r,s and smaller circular angular separation θ∈[0°,180°], the squared distance is
                     r²+s²−2rs cos θ.                (1)

**Two inner points of one hue.** Their angular separation is <60° by the half-open width-60 wedge and their radii lie in (0,1). Consequently their squared distance is strictly less than r²+s²−rs≤1 (the upper bound on [0,1]² follows by separate convexity and the four corner values 0,1,1,1). In particular neither distance one nor greater occurs.

**Inner vs outer of one hue.** The two outer clusters are opposite the inner wedge: every circular angular separation between a point of I_j and one of O_j^± is at least 90°. This follows directly from the interval endpoints, e.g. the closest separation between [−30,30) and [120,150) is at least 90, and between [−30,30) and [210,240) similarly after wrapping. Hence (1) is at least r²+s²>1 since the outer radius is >1.

**Two outer points in the same angular cluster of one hue.** Their angular separation is strictly less than 30° because the cluster is half-open. For 1<r,s≤√3,
 (1) < r²+s²−√3 rs ≤ 1.
The latter maximum over [1,√3]² is attained at a corner by separate convexity: the values are 2−√3<1, 4−3=1, 1, and 6−3√3<1 (the last since 3√3>5, equivalent to 27>25). Strictness follows from cos θ>√3/2 and positive r,s even if one or both radii are the closed outer-boundary value.

**Two outer points from different clusters of one hue.** Their smaller angular separation is at least 60° (indeed between 60 and 120 for these intervals). Thus (1)≥r²+s²−rs=(r−s)²+rs>1, both radii >1.

**Unit-ring point using its inner option hue j.** Its angle is in I_j, necessarily j≠0 by the special ring rule. A same-hue positive-radius inner point has angular separation <60°, radius 0<s<1, and distance squared <1+s²−s<1. A same-hue outer point has separation ≥90°, so distance squared ≥1+s²>1. The ring hue is not that of the origin.

**Unit-ring point using its outer option hue h.** Here its inner wedge hue is 0 and h∈{2,4}; its angle belongs to one of O_h^±. A same-hue inner point has separation ≥90°, and for 0<s<1 yields distance squared ≥1+s²>1. A same-hue outer point in its own cluster has angular separation <30° and radius 1<s≤√3, giving squared distance <1+s²−√3 s≤1. In the other cluster the angular separation ≥60° yields squared distance ≥1+s²−s>1. The center again has a different hue.

**Two unit-ring points.** Two points on the unit circle are unit-separated exactly when their angular coordinates differ by ±60° modulo360. The half-open inner-wedge index j then increases/decreases by one modulo6, so its parity flips (also at wrap from 5 to0). BOTH possible assigned ring hues have the parity of that point's own j, even at the half-open endpoints. Thus any two such unit-separated ring points have different hue, whether both take inner option, both outer option, or one of each.

**Origin.** It is assigned 0 and every unit-distance point from it lies on the unit ring, where 0 is specifically absent. All pairs involving it are proper.

These cases exhaust all points of the closed disk and verify all possible same-hue distances. No compactness argument or boundary assignment left implicit is needed.

## 3. Simple full support at the center, and no other full sites

Use the open hue regions of the explicit map in the interior of the disk: the inner open sectors 0<r<1 with strict angular inequalities, and the outer open annular clusters 1<r<√3 with strict angular inequalities. They are disjoint open independent sets, their union dense in the disk interior. The pointwise boundary assignments above always choose a hue whose open region approaches the point; no new closure support is introduced by the assignments.

At the origin all six inner hue wedges approach the center; it has six distinct positive-opening local sectors, and belongs to all six closures. At a point 0<r<1 away from an angular edge there is a single closure hue, and on an inner radial edge there are exactly two; in the outer open annulus the analogous support counts are one or two. For r=1:
- At angles not multiples of 30°, there is exactly one inner wedge hue and one outer cluster hue approaching; they are distinct (the outer hue option differs from the inner by 2 or 4).
- At angles 60j, the inner wedge hue is locally unique, while the two adjacent outer clusters give the two hues j+2 and j+4. These three are distinct.
- At angles 60j+30 (inner radial boundaries), the two inner hues are j and j+1. The outer option on the immediately lower-angle side is j+4, and the option on the higher-angle side from the new inner sector j+1 is (j+1)+2=j+3. These four labels are all distinct modulo6.
Thus every point on the unit ring has exactly two, three, or four closure hues, never all six. The closed outer boundary r=√3 has only one or two incident outer hue closures. The origin is the ONLY full-six-support site in this disk (so its full unit-neighbor degree within this map is zero). This degree-zero example is actual proper, not just a finite star assignment. A hypothetical global extension would retain that center and its absence of full unit neighbors because all unit-ring neighborhoods are already fixed within the disk interior.

## 4. Exact obstruction to extending these prescribed open regions beyond √3

Despite the positive local example, this specific open-region pattern cannot be retained unchanged in ANY proper dense-open six-coloring of an open disk of radius R>√3 (nor of the whole plane). We show a continuum of explicit pins.

Take a point Y at polar angle 30° and radius r with √3<r<2. We prove its unit circle meets an actual open region of every hue of the above prescribed pattern. For each hue we exhibit two limiting points in the closure of ONE of its connected open components, one strictly nearer than one to Y and the other strictly farther. Approximating each by actual interior points of that component preserves the corresponding strict inequality. Connectedness and continuity of distance then give an actual point of that hue at distance exactly one.

Hue 0 and hue 1: their inner wedge closures meet the radial ray of angle 30°, and extend to radius 1 and to the origin. The limiting distance along that ray at radius 1 is r−1<1, while at the origin it is r>1. Both strict limits can be approached inside each of those inner open wedge components.

Hue 3 and hue 4: the adjacent outer open clusters have angular intervals (30,60) (hue 3) and (0,30) (hue 4), respectively, with radii 1<s<√3. At the common limiting angle 30° and s=√3, distance is r−√3<2−√3<1. At the other angular endpoint (60 or 0, as appropriate) and s=1, the squared distance is 1+r²−√3 r>1 because r>√3. Both strict limits can be approached within the respective connected open cluster.

Hue 2 and hue 5: use the outer open cluster (330,360) (hue 2) and (60,90) (hue 5). For both, the nearer angular endpoint is at separation 30° from Y (0 or 60 respectively); the farther endpoint is at separation 60°. At the nearer angular endpoint and s=√3, the squared distance is
                r²+3−3r = 1+(r−1)(r−2)<1
for 1<r<2. At the farther angular endpoint and s=1 it is r²+1−r>1. These limits again give actual opposite-sign witnesses in the respective single connected open cluster.

All six exact unit witnesses are therefore in the prescribed open regions, not merely on their closures. Translate them by any sufficiently small common vector Delta to keep each in its own open hue (each has a positive local interior radius); they remain unit from Y+Delta. Hence a nonempty open disk of centers about Y sees all six hues and cannot contain any point of any open hue in a proper extension. For any proposed radius R>√3 choose r strictly between √3 and min(R,2); shrink that forbidden open disk to lie within the extension domain if needed. Density of the proposed open hue cover is contradicted.

This rules out extension with the displayed interior regions fixed, even if new regions are allowed arbitrary topology and all colors. It does not rule out rearranging the existing inner/outer regions, other full-support degree-zero constructions at larger scales, or other six-colorings of larger disks.

## 5. Scope and significance

The construction demonstrates why simply proving that all cubic full components have a lower-degree site cannot alone give impossibility: a degree-zero full simple vertex with balanced unit-circle arcs is already realizable in a comparatively large proper local disk. The explicit obstruction beyond √3 also shows that its naive circular two-cluster surrounding pattern cannot be iterated unchanged. A global argument must constrain different low-degree geometric patterns or force a nonlocal interaction beyond this local example. All statements follow from the elementary exact angle and distance calculations above, with no numerical computation.