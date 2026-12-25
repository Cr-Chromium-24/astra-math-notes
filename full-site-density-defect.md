# A strict full-site density bound and finite mesh defects in locally finite six-color maps

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a genuinely global counting theorem in the locally finite map models; not a proof against arbitrary six-colorings. It depends on the independently checked full-support unit-circle incidence theorem in full-five-support-star-pressure.md (especially Section 3): at most three full-support sites occur on ANY unit circle; if exactly three occur, its center is full too.

## Statement and assumptions

Let the whole plane have a locally finite Jordan map, with compact semialgebraic boundary edges, finite degree true vertices, different hues in adjoining connected open regions, and a proper unit-distance partial coloring of the dense union of the open regions by six hues. The proof also works in any locally finite embedded finite-edge-per-compact Jordan map with the same local edge/region interpretation for which the companion full-site incidence theorem holds. No positive angular opening, convexity, periodicity, common hull, separation between different regions of one hue, circular-radius bound, or all-points boundary coloring is assumed.

For i∈[6], let U_i be the open hue union, F_i=cl U_i. Define H to be the set of full sites (points in all six F_i); these are automatically true map vertices in this class, since any interior region point has only one support and an interior edge point only two adjoining-region supports. Let W be the set of all true map vertices that are not full. Degree-two artificial subdivisions of an edge are not counted.

For any center z and R≥0, write H_R=|H∩B̄(z,R)| and W_R=|W∩B̄(z,R)|. Then the following uniform bound holds:
                         W_(R+2) >= (12/7) H_R.      (1)
In particular one cannot have a nonempty map vertex set entirely consisting of full sites. For finite-intensity periodic maps, or any situation where the asymptotic vertex counts per area have limits (or a common subsequence with negligible fixed radial buffers), the densities satisfy |W| density≥(12/7)|H| density; if total vertex density is positive and finite, the full-site fraction is at most 7/19. The finite-window (1) is the primary theorem and needs NO density or boundary-negligibility assumption.

In addition we prove an exact local graph structure. The full-site unit graph has degree ≤3. Define a full vertex p GOOD when its full degree is exactly three and its unit circle contains exactly six true map vertices. All other full vertices are BAD. The induced good-site unit graph is a matching plus isolated vertices. Every isolated good site has three bad full neighbors. Every matched good pair lies in a unit rhombus (two equilateral triangles sharing the pair edge), and its two other common full neighbors are bad. Those two bad neighbors cannot be used by another matched good pair. These claims produce the strict ratio in (1).

## 1. Each full site's circle contains at least six TRUE vertices

Fix p∈H. By the basic closure-to-open contact rule (if p∈F_i and y∈U_i, |p-y|=1 is impossible by translating y along with a sufficiently close actual hue-i point near p), the entire unit circle S(p,1) is contained in the boundary network; there is no interior-region point anywhere on it.

A connected open monochromatic region C has diameter at most one, as does its closure. Indeed the continuous distance map on connected C×C contains zero and avoids one, so every distance therein is <1, then pass to the closure. No relation between distinct regions of the same hue is needed.

The circle meets finitely many true map vertices by local finiteness. Between consecutive true vertices on this circle, its open circular arc belongs to a single actual Jordan edge, with the same two adjoining regions. To justify this even when an edge has arbitrary local semialgebraic pieces or cusps, use local embeddedness: at any nonvertex circle point, a sufficiently small neighborhood meets just the interior of its one edge and no nonincident edges. The small circle subarc there lies in that embedded Jordan arc, and occupies its local neighborhood in the edge. Thus the edge identity is locally constant along the connected open interval between true vertices, and cannot change to another edge without meeting a true vertex. Artificial degree-two piece cuts on the same edge do not alter its adjoining regions. Along the whole open interval at least one fixed adjoining connected region has its closure containing the arc.

Consequently the interval's angular length cannot exceed π/3: if an angular interval on a unit circle has larger length, choose two of its interior points separated by a minor angle strictly between π/3 and π, which are at distance >1, contradicting the diameter bound of the one adjoining region's closure. If the circle had no true vertices at all, the same local edge argument would put it entirely along one boundary component with a fixed adjoining region (a closed loop, if vertex-free loops are permitted at all), whose closure then has diameter ≥2, impossible. In the strictly compact-Jordan-edge definition an entire circle cannot be an embedded interval anyway.

Write ν(p) for the finite number of TRUE vertices on S(p,1). Its circular gaps sum 2π and each has length ≤π/3. Thus
                  ν(p) ≥ 6,                         (2)
and equality forces the six vertices to lie in exactly equally spaced 60-degree directions about p. Every unit neighbor of p in the full-site graph is one of these true vertices, since every full site is a true vertex. The full-site incidence theorem gives
                  d(p) ≤ 3,
where d(p) is the full degree. In particular the number of nonfull true vertices on this circle is exactly ν(p)-d(p), and is at least 3. If p is BAD (d(p)≤2 or ν(p)≥7), it is at least 4:
                  ν(p)-d(p) ≥ 3 + 1_{BAD}(p).        (3)

## 2. Local exact geometry of the good-site graph

The full-site incidence theorem also supplies the closure rule: any three DISTINCT full sites on any one unit circle force that circle's center to be full. We use it below even for centers not initially known as map vertices.

### 2.1 Good sites have no antipodal full neighbors

If a good p has an antipodal full-neighbor pair, rotate/translate to p=(0,0), the pair a=(1,0), b=(-1,0). Its degree-three condition gives a third full neighbor r. By equality in (2), r must have direction ±60° or ±120° relative to a. By reflection it suffices to consider r=(1/2,√3/2). Set s=(-1/2,√3/2). Then s is at unit distance from the three distinct full points p,b,r. By the closure rule s is full. But s is also a fourth distinct full unit neighbor of p, impossible. The other three directions give the same contradiction by reflecting axes. Hence all three good-neighbor directions occupy different projective axes.

Among six equally spaced rays, a choice of three distinct rays with no antipodal pair has exactly two forms: ALTERNATING (three directions 120° apart), or CONSECUTIVE (three successive angular slots of 60° spacing). Verify by choosing one ray from each of the three antipodal pairs: the eight possible choices split into two alternating and six consecutive ones. In the alternating form no pair of the three neighbor points is unit-separated; in the consecutive form, the middle neighbor is unit-separated from both outer neighbors, while the two outer neighbors are at distance √3.

### 2.2 Alternating good sites have no good neighbor

Suppose p is alternating good and q a full unit neighbor that is also good. Because both good circles have the same evenly spaced ray system containing the shared edge (opposite directions), their unoriented hex ray axes agree. At q the three full-neighbor directions are either alternating or consecutive. If consecutive and one is directed toward p, there is another of its three directions differing from the edge back to p by exactly 60° (whether p is the outer or middle neighbor). The corresponding full point r forms an equilateral unit triangle with p,q. But at p this would produce a full neighbor r with direction at ±60° from q, contrary to p's complete alternating three-neighbor list. Thus q must be alternating.

Rotate/translate to p=(0,0), q=(1,0) with e horizontal. Their alternating lists then contain respectively r=(-1/2,√3/2) and s=(3/2,√3/2). The four distinct full points p,q,r,s all lie on the unit circle centered (1/2,√3/2): the first two are at squared distance 1/4+3/4=1, and r,s at horizontal distance 1. This contradicts the full-incidence bound of at most three. Therefore an alternating good p has no good full neighbor.

### 2.3 The outer neighbors of a consecutive good site are bad

Let p be consecutive good. Rotate/translate to
 p=(0,0), a=(1,0), b=(1/2,√3/2), c=(-1/2,√3/2)
for its full neighbors in order, b middle. The point b has the three full unit neighbors p,a,c, since |b-a|=|b-c|=1; by degree bound these are its entire full list.

Suppose the outer neighbor a is good. It already has two full neighbors p,b forming an equilateral triangle pab. Its good directions are evenly spaced and nonantipodal, so it must be consecutive, not alternating, because p and b are at 60° angular separation as seen from a. The third neighbor of a must be in a direction immediately before or after these two neighboring slots, to remain a consecutive nonantipodal triple. Thus this third full neighbor d forms either a second equilateral triangle on edge ap, or one on edge ab, using the OTHER equilateral third point across that edge (not the existing b or p).

In the first case d=(1/2,-√3/2), the reflection of b across ap. It is a fourth distinct full unit neighbor of p, impossible. In the second case d=(3/2,√3/2), the reflection of p across ab. It is a fourth distinct full unit neighbor of b (different from p,a,c), impossible. Reflect to treat outer neighbor c. Thus both a,c must be bad.

The only possible good neighbor of a consecutive good p is its middle neighbor b. If b is good, its full neighbor list p,a,c is consecutive with p its middle (directions at b are 180°,240°,300°, in the displayed coordinates). Hence p,b are mutually middle neighbors, forming a good-good pair in the diamond p,a,b,c; the two common outer neighbors a,c are distinct bad sites. The good-induced graph has degree at most one, as claimed.

Two different good-good pairs cannot share a bad outer neighbor: such a point would be unit-separated from the two distinct good vertices of each pair, giving four distinct full unit neighbors (matching pairs are disjoint), contradicting the degree bound. Thus the two distinct bad sites attached to each pair cannot also be attached to another pair.

Notice neither 2.2 nor 2.3 assumes that all neighbors of a good site are good. This is a uniform local defect statement, not an argument requiring an infinite saturated component.

## 3. Exact finite-window counting, no boundary-density assumptions

Fix any center z and radius R≥0. Let G_R,B_R count good and bad full vertices in its closed R-disk, respectively, so H_R=G_R+B_R. Let M_R count good vertices in this disk that have a good partner anywhere in the full graph (the partner itself need NOT lie in the disk). Every other good vertex in the disk is isolated in the good-induced graph and has three bad full neighbors. Every paired good vertex has exactly two bad full neighbors.

All bad neighbors counted here lie in the closed (R+1)-disk. At least M_R/2 distinct good-good pairs meet the R-disk, and each has two distinct bad outer neighbors that are not shared by another pair. Both such bad neighbors lie within unit distance of either paired endpoint in the R-disk. Therefore
                 B_(R+1) >= M_R.                     (4)
The number of good-to-bad unit edges with good endpoint in the R-disk is 2M_R+3(G_R-M_R)=3G_R-M_R. Each bad endpoint has full degree at most three, so
                 3 B_(R+1) >= 3G_R-M_R.               (5)
Together (4),(5) imply
                 B_(R+1) >= (3/4)G_R:                 (6)
if M_R≥3G_R/4 use (4), otherwise (5) gives strictly more. Also B_(R+1)≥B_R. Since G_R=H_R-B_R, minimizing max(B_R,(3/4)(H_R-B_R)) over 0≤B_R≤H_R gives
                 B_(R+1) >= (3/7) H_R.                (7)
This does not assume that paired endpoints or edges are contained within one window.

Next count incidences (p,x) with p a FULL vertex in the closed R-disk and x a NONFULL true map vertex on S(p,1). By (3), each full p contributes ≥3, with one extra for every bad p. Each counted nonfull x lies in the (R+1)-disk and can be on the unit circles of at most TWO distinct full sites: if it were on three, the full-site incidence closure rule would make x itself full. Thus
                 2 W_(R+1) >= 3H_R+B_R.               (8)
Apply (8) with radius R+1, use H_(R+1)≥H_R and (7), to obtain
                 2 W_(R+2) >= 3H_(R+1)+B_(R+1)
                            >= 3H_R+(3/7)H_R
                             = (24/7)H_R.
This is exactly (1).

All counts are finite because the map is locally finite. The same argument applies to any compact observation set K with K+B̄(0,2) on the left (using nested one-unit Minkowski buffers instead of disks). Since the statement is in buffered windows, it is valid even if local vertex counts have arbitrarily high growth or the map is nonperiodic. The periodic density consequence follows by dividing by area and observing that fixed radial buffers change limiting periodic counts only by lower-order boundary terms. No claim is made of an absolute uniform area-density lower bound on W or H.

## 4. Comparison and remaining gap

Without using the equality-at-six network geometry, the bare incidence count (2),(8) gives W_(R+1)≥(3/2)H_R. The actual local hex geometry and disjoint diamond-pair defects improve this to the explicit strict 12/7 bound in a two-unit buffer, and limit the full-site fraction to 7/19 in stationary/periodic finite-density interpretations where radius buffers are negligible.

The previous periodic width-two cusp row has full centers with degree two, so they are BAD in this terminology; it is not a counterexample. The new density law does not require positive-angle assumptions and holds even if all the escape from cubic surgery uses cusps. However it does not force existence of full sites, or rule out configurations with a sufficiently abundant supply of nonfull vertices. The density assumptions must not be imported into arbitrary weak measurable colorings with infinite local interface complexity.

Prior credit: the diameter/connected-region sign foundations are classical map-type contact facts (Sokolov–Voronov arXiv:2502.01958, DOI 10.1016/j.disc.2026.115321); full-site incidence and closure are in the earlier independently checked companion. The new contribution is the exact six-vertex equality geometry, good-site matching/diamond condition and its uniform buffered counting improvement.
