# Complete closed-disk realization of a simple isolated full rim with six exact-five vertices

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is an exact positive local construction for the simple constant-mask branch of the saturated full-rim exception. It fills the interior gap between the full center and its rim, and a genuine exterior annulus of width 1/2. Unlike a separated vertex/collar neighborhood, it is a pointwise proper Borel six-coloring of the ENTIRE closed disk of radius 3/2, with closure-respecting boundaries. All high-support points of its open-region map are witnessed, and every genuine unit-circle interface inside the disk is balanced. No full-plane claim and no disk-radius-record claim.

The earlier `exceptional-full-rim-local-model.md` supplies the alternating-mask three-broad-sector/three-cusp model on a separated neighborhood. This manuscript realizes the OTHER, simple constant-mask branch, with six positive-opening central sectors. The exact constant-mask cell rows supplied by the companion agree after adding one modulo six to its labels; see Section 6 below. The previous radius-√3 degree-zero example has no five-support rim site and does not realize this exceptional six-five rim.

## 1. Angles, regions and all pointwise assignments

Measure angles in radians in the formulas, using degree notation in descriptions of fixed multiples. Write π/3=60°, π/6=30°. The six hue labels are j∈Z/6. Put p=0 and q_j=(cos(jπ/3),sin(jπ/3)). Let R=3/2 and set
                  A(r)=asin(r/2)       for 0≤r≤R.
Thus A(1)=π/6. All angular intervals below are HALF-OPEN modulo 2π (lower endpoint in, upper out).

For 0<r<1, hue j has the spiral wedge
          [jπ/3−π/6+A(r), jπ/3+π/6+A(r)).
These intervals tile each radius. As r→0 the phase A(r) tends to zero, so p has six distinct limiting sectors centered on the directions jπ/3, each with opening π/3. As r→1− the inner hue j arc tends to [jπ/3,(j+1)π/3).

For 1<s≤R, set
          w(s)=π/3−A(s)=acos(s/2)−π/6,
          g(s)=A(s)−π/6.
Both w(s)>0 and g(s)>0 for the stated open inner side (also w+g=π/6). Here w is a main-cluster half-width and g a gap-cluster half-width. Color the MAIN interval
                [jπ/3+g(s),(j+1)π/3−g(s))
by hue j+3, and the GAP interval
                [jπ/3−g(s), jπ/3+g(s))
by hue j+4. These tile every outer radius with no gaps or overlap by the half-open convention.

Equivalently for a fixed hue h, its two outer angular clusters have centers
     main center   60h+210° modulo360°  (half-width w(s)),
     gap center    60h+120° modulo360°  (half-width g(s)).
Their center directions are separated by 90°. These explicit centers follow from the preceding j-index formulas.

At r=1, for angle in [jπ/3,(j+1)π/3), assign hue j unless j=0, in which case assign hue 3 (the main outer hue there). At p assign hue 0. This completely specifies the Borel coloring even at the outer circle r=R, every angular boundary, the unit rim and the origin. All these pointwise boundary labels are supported in their incident open regions, so they do not introduce a new closure support beyond the open-region map described below.

## 2. Chord angle derivative lemma

For positive r,s with |r−s|<1<r+s, let
            G(r,s)=acos((r²+s²−1)/(2rs))∈(0,π).
It is the smaller angular separation giving unit distance. The squared distance for separation θ∈[0,π] is r²+s²−2rs cos θ, strictly increasing with θ on (0,π). Thus separation less than G gives distance <1, and greater than G gives distance >1. At r+s≤1 all distances are ≤1, strictly <1 if r+s<1 or the angle is <π. At |r−s|≥1 all distances are ≥1, strictly >1 if |r−s|>1 or the angle is positive (r,s>0).

For fixed s, whenever G is in (0,π) and 0<r<2, differentiating gives
  ∂_r G = −k / (r sqrt(4r²−k²)),       k=r²+1−s².      (2.1)
Indeed sin²G=[4r²s²−(r²+s²−1)²]/(4r²s²)
          =[4r²−(r²+1−s²)²]/(4r²s²).
Also A'(r)=1/sqrt(4−r²). If |k|≤r², then
                    |∂_r G|≤ A'(r),                 (2.2)
strict when |k|<r². Squaring the positive denominators reduces the claimed inequality to k²≤r⁴. All formulas are used only in the nondegenerate interior triangle range.

In particular:
(i) For r,s∈[1,R], G is positive and at most π/3 (since r²+s²−rs≥1), and |k|≤r². The upper k≤r² follows from s≥1; the lower k≥−r² follows from s²≤9/4<3≤2r²+1. For s>1 both inequalities are strict. Thus (2.2) is strict for fixed s>1 and all r∈[1,R].
(ii) For fixed 1<s≤R and r∈(s−1,1], we need only the monotonicity of G(r,s)+A(r). If k≤0, then ∂_r G≥0 and A'>0, so it is strictly increasing. If k>0, then k<r² (s>1), hence ∂_r G>−A'(r) by (2.2), again strictly increasing. This also covers the limiting k=0.

For any 0<r≤s≤1 with r+s>1, G(r,s) is nonincreasing in s for fixed r: the derivative of its cosine is (s²+1−r²)/(2r s²)>0. Comparing with s=1 gives G(r,s)≥G(r,1)=acos(r/2)=π/2−A(r).

## 3. Properness on positive radii away from the unit ring

We check every same-hue type. Distances involving r=1 and the origin are addressed separately.

**Inner-inner.** Let 0<r≤s<1. Same hue spiral wedges have smaller angular separation strictly less than π/3+A(s)−A(r) (half-open interval endpoints cannot attain that full width; the bound is ≤π/2). If r+s≤1, distance is strictly less than one by the elementary radial case above. Otherwise
 π/3+A(s)−A(r) ≤ π/2−A(r)=G(r,1)≤G(r,s),
so the same strict conclusion follows. This validates the full inner spiral area, not only a neighborhood of p.

**Main-main outer.** For 1<r,s≤R, their same-hue angular separation is at most w(r)+w(s). Fix s>1. At r=1,
 G(1,s)=π/2−A(s)=w(1)+w(s).
By (2.2) with s>1, the derivative of G(r,s)−w(r)=G(r,s)+A(r)−π/3 is strictly positive on [1,R]. Thus for r>1 we obtain
                      G(r,s)>w(r)+w(s).
This gives strict distance <1 throughout the main cluster at different radii, including the outer radius R.

**Gap-gap outer.** The largest angular separation in the same gap cluster, over both radii 1<r,s≤R, is at most 2g(R). Let c=cos(2g(R)). Calculate
       sin(g(R)) = sin(asin(3/4)−π/6) = (3√3−√7)/8.
It is strictly less than 1/3: indeed √3<7/4 and √7>21/8 imply 3(3√3−√7)/8 < 3(21/4−21/8)/8=63/64<1. Thus c=1−2sin²(g(R))>7/9>3/4=R/2. The squared distance is at most r²+s²−2c rs. This expression is separately convex, so the maximum over [1,R]² is at a corner. At (R,R) it is 4R² sin²(g(R))=9sin²(g(R))<1. At (1,R) or (R,1) it is 1+R²−2cR<1 since c>R/2, and at (1,1) it is 2−2c<1. All gap-gap distances are strictly less than one.

**Main-gap of the same hue.** Write r for the main radius, s for the gap radius, both >1. Their smaller angular separation is at least
   π/2−w(r)−g(s) = π/3+A(r)−A(s).
Their center separation is π/2 and their combined half-widths are at most π/3, so this lower bound follows from the angular triangle inequality (no wraparound difficulty). At r=1 the expression equals π/2−A(s)=G(1,s). Its difference from G(r,s) has derivative A'(r)−∂_r G>0 by (2.2). Thus the angular separation is >G(r,s), proving distance >1.

**Inner-main of same hue.** The inner angular range relative to direction 60h lies in [−30°,60°], while the main range lies in [180°,240°]. Their smaller angular separation is at least 90° (in particular check the circular wrap from the last main endpoint back to the first inner direction). Hence squared distance ≥r²+s²>1 for positive inner radius r<1 and outer main radius s>1.

**Inner-gap of same hue.** Let 0<r<1, 1<s≤R. The inner angular interval center is 60h+A(r) with half-width π/6, and the gap center is 60h+120° with half-width g(s). Their smaller angular separation is at least
  2π/3−A(r)−π/6−g(s) = 2π/3−A(r)−A(s).
(The latter algebra follows from g=A−π/6.) This bound is strictly positive because A(r)≤π/6 and A(s)≤asin(3/4)<π/2. For s−r≥1, distance is therefore strictly >1 by the radial case. Otherwise s−r<1 and r+s>1, so G is defined. By part (ii) of the derivative lemma, for r<1
               G(r,s)+A(r) < G(1,s)+A(1)
                           = 2π/3−A(s).
Thus the angular separation is strictly greater than G, and the distance >1. This is the key cross-band check: the inner spiral fills the entire gap without spoiling the expanding exterior gap clusters.

All positive-radius same-hue pairs not on r=1 have now been checked.

## 4. Unit ring and every endpoint

At r=1 assign hue f(j) for the half-open angular interval [jπ/3,(j+1)π/3), where f(0)=3 and f(j)=j otherwise. No rim point has hue 0, so the origin's unit pairs are proper.

Two unit-ring points are unit-separated exactly when their angles differ by ±π/3. Their half-open indices differ by ±1 modulo6, including at angular endpoints. The mapping f has array (3,1,2,3,4,5), in which neighboring cyclic values differ. Hence these pairs are proper despite the deliberate non-rotational boundary assignment at j=0.

For a rim point assigned its INNER option j (j≠0), its angle lies in the limiting inner hue-j spiral wedge at radius1. With another positive-radius inner hue-j point of radius r<1 the angular difference is strictly less than π/3+A(1)−A(r)=G(r,1), by the half-open endpoints, so the distance <1. With an outer main hue-j point the angular difference is at least90° as in Section 3. With an outer gap hue-j point of radius s, the closest angular directions are the rim upper endpoint jπ/3+π/3 (excluded for this hue) and the gap lower endpoint 60j+120°−g(s). Thus their separation is strictly greater than π/3−g(s)=π/2−A(s)=G(1,s), and distance >1. The other circular direction cannot be closer (the intervals are in the stated half-circle). Since this rim option never uses 0, it has a different hue from the origin.

For a rim point at j=0 using hue 3, its angular interval [0,π/3) is exactly the limiting MAIN cluster of hue3 (center π/6, half-width π/6 at radius1). Its inner same-hue spiral points have angular separation at least90°, giving distance >1. With a main hue3 point at radius s>1, the angular separation is strictly less than w(1)+w(s)=G(1,s) by half-open endpoints; distance <1. With a gap hue3 point at radius s>1, the gap is centered at −60°, and its closest angular endpoint to the rim interval is −60°+g(s), excluded as the half-open upper endpoint. The nearest rim angle 0 is included. Hence separation is strictly greater than π/3−g(s)=G(1,s), and distance >1. This hue3 at the rim differs from the origin's hue0.

These verifications exhaust all same-hue pair types, including outer radius R, angular switches at every radius and the origin. Thus this is a pointwise proper coloring of the entire closed disk, not just a partial coloring or compactness extension.

## 5. Closure supports, high vertices, witnesses and arc geometry

For the open-region map, omit from the interior disk only the actual boundary curves described by the strict interval endpoints, the unit rim itself, and p. The resulting six disjoint open hue sets are dense and proper by the preceding pointwise proof. Radii strictly on one side of1 and angularly strictly inside a hue interval give the corresponding region. The piecewise half-open boundary assignments of Sections 1 and 4 always belong to a hue whose incident open region approaches that boundary point, so closure supports are unchanged. All open regions and boundaries are semialgebraic (the curves will be identified below as actual unit-circle arcs).

At p the six inner wedges have limiting angular opening π/3 and distinct hues, giving full support 6. Away from p and the unit rim, the common angular phase of the six inner wedges ensures their boundary arcs never meet inside the punctured disk. The positive inner/outer widths w and g for 1<s≤R ensure all main/gap boundaries remain separated in the exterior annulus. Thus interior points away from p and the rim have at most two closure hues (one at regular region points, two at an interface). At r=R only the outer annulus incident labels occur, at most two.

For generic θ in the open rim interval (jπ/3,(j+1)π/3), the only incident inner hue is j and the only incident outer hue is j+3: the shrinking g(s)→0 as s→1 ensures the gap cannot approach such an interior angular point. Thus these are ordinary binary interfaces on S(p,1).

At q_j on the rim, the inner spiral switches from j−1 to j as its boundary curve ends there. Both hues approach q_j (and no other inner label does). The outer main intervals ending/starting there have hues j+2 and j+3, and the positive-width gap hue j+4 with g(s)→0 approaches along the radial direction to q_j from outside. Thus exactly the FIVE distinct labels
                      {j−1, j, j+2, j+3, j+4}
are supported at q_j, with unique missing hue j+1 modulo6. In particular none of the six q_j is full, and no other unit-ring point is full. The only high points (support at least3) anywhere in this open-region map are p and the six q_j. Each is witnessed: q_j sees the full p at distance one for every hue in its own list; p sees all six hue closure labels in the union of the q_j lists. The explicit pointwise coloring does not rely on a pointwise boundary label equaling every support hue; witnessing concerns F_i as in the earlier high-site theorem.

Every genuine interface inside the disk is a circular arc of radius exactly one and is BALANCED at its own center. Check each type:
* The inner boundary between labels j−1,j has angular equation θ=jπ/3−π/6+A(r). Equivalently r=2 sin(θ−jπ/3+π/6)=2 cos(θ−(j+1)π/3), the polar equation of the unit circle centered at q_(j+1). (For q unit, |r e−q|=1 reduces for r>0 to r=2 e·q.) It departs p and meets q_j at r=1. Its center q_(j+1) omits hue j+2 and supports BOTH adjoining hues j−1,j.
* The right boundary of the outer gap centered on direction jπ/3 has θ=jπ/3+g(s)=jπ/3−π/6+A(s). It is the continuation on the unit circle centered q_(j+1), now separating hue j+4 from main hue j+3. The same center, omitting j+2, supports these two.
* The left boundary of that gap has θ=jπ/3−g(s)=jπ/3+π/6−A(s), hence s=2 cos(θ−(j−1)π/3), the unit circle centered q_(j−1). It separates gap hue j+4 from previous main hue j+2. Center q_(j−1) omits hue j and supports these two.
* Each binary rim arc between q_j,q_(j+1) is on S(p,1) and separates j and j+3, both supported at the full p.

There are no other genuine interfaces in the disk interior. All arcs are compact subarcs when restricted to their indicated closed endpoint ranges, and the open-region boundaries are finite semialgebraic curve pieces. The finite distinct arcs through q_j have the expected five local hue sectors; if one regards coinciding forward/backward arcs as portions of one carrying circle, the rim vertex q_j is still a genuine vertex with distinct adjacent labels on its five germs. No artificial outer-domain edge counts as an interface between two regions.

Therefore the construction gives precisely a witnessed balanced-only local model of an isolated full simple center with SIX exact-five rim sites, filling all of the interior disk and an exterior collar of width 1/2. It shows that local existence is not restricted to disconnected neighborhoods or zero-opening central cusps.

## 6. Matching the simple constant-mask survivor of the local rim compiler

In the earlier companion's simple constant-mask0 fixture, p's cyclic 12 sign cells (in the order of leaving then entering crossings at 30+60k) have hues
                  (5,0,0,1,1,2,2,3,3,4,4,5)
with entering crossings retained. Its local q0 six sign cells for (p,next,prev) signs (000,010,110,111,101,001) carry hues
                  (3,2,5,5,4,1).
Its q_j rows add j modulo6 and its collar arc colors are a_j=j−1, b_j=j+2. Adding one to every hue name gives the normalization used in this manuscript. Indeed the inner spiral boundaries retain exactly the entering crossings (at angle 30+60k+A(r)); after the global +1 relabeling p's successive paired cells become hues (0,1,1,2,2,3,3,4,4,5,5,0). At q0 our local sign-cell labels are (4,3,0,0,5,2): the outward radial gap, next main, next inner, inside-both inner, previous inner, previous main respectively. The rotated rows add j. The rim labels after shifting are precisely j and j+3. Thus this realizes the actual simple constant-mask branch of that finite local rim classification, not merely another unrelated five-support example. The alternating-mask cusp fixture is a different branch and is not claimed to be filled by this construction.

The distance proof in Sections 2–4 verifies properness globally across the disk model, including all second-order contact issues that a local sign table alone would not settle.

## 7. Limits

This is a full closed-disk six-coloring with the exceptional balanced/witnessed structure realized continuously, including a full degree-zero vertex and all six exact-five neighbors. It is deliberately not claimed to be an optimal disk construction, to extend the earlier radius-√3 *different* degree-zero template, or to solve the alternating cusp branch. It provides a counterexample to any proposed elimination of the simple isolated six-five rim using only local full-center, rim and bounded-collar conditions. Extension beyond this disk or a general global six-coloring would require further geometry.