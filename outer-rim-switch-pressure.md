# Outer-rim switch pressure at full vertices

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This extends the earlier `full-site-density-defect.md` and binary-rim balanced-arc incidence with a weighted strict constraint on the inner/outer hue runs of the unit circle around a full vertex, including low-degree full sites. No existence of full vertices or whole-plane six-color impossibility is proved.

## 1. Setup and connected support diameter

Use the locally finite Jordan map with compact semialgebraic boundary edges, true vertices, distinct hues in adjoining connected open map regions, dense open proper six-hue union U_i and F_i=cl U_i. Let p be full. The closure-to-open unit contact rule says if a∈F_i, y∈U_i, then |a−y|≠1: otherwise translate y by a small displacement taking a to an actual point of U_i, retaining y in U_i. A useful consequence is that any connected subset K⊂F_i has diameter≤1. For x,z∈K, take actual y∈U_i arbitrarily close to x; the continuous distance-to-y function on connected K avoids one and takes a value <1 at x, hence all its values are <1. Letting y→x gives |z−x|≤1. This needs no relay-free or separation assumption. We use only connected circular subarcs in F_i.

As p supports all six, every point of S(p,1) lies in the boundary network. Between successive true map vertices on that circle there is one actual Jordan edge, with two distinct adjacent open hue regions, one on the inside of the circle and one outside. There are finitely many such arcs and vertices; the local embedded-edge argument is precisely that in the earlier full-site density theorem. At each generic angular point record the INSIDE hue and the OUTSIDE hue. These are two piecewise constant circular hue functions on the finitely many edge arcs. Artificial degree-two subdivisions are ignored.

Define an inside (respectively outside) RUN to be a maximal circular interval of consecutive open edge arcs carrying the same inside (respectively outside) hue, ignoring the finitely many intervening true vertices. The entire closed corresponding circle arc belongs to that hue's closure F_i, by taking limits from the open side and by closedness at the endpoints. It is connected. Consequently its angular length is at most π/3: any longer arc contains two points at a minor angular separation strictly greater than π/3 but no greater than π, hence at distance >1, contradicting the preceding diameter lemma. The case of one run around the entire circle is likewise impossible. Thus the inside/outside run counts I,O both satisfy
                       I≥6,     O≥6.                 (1)
Their endpoints are true rim vertices, and each run contributes exactly one switch (its endpoint in the chosen circular orientation). If a hue repeats in adjacent regions across a vertex this does not artificially count as a switch; the run diameter argument handles the resulting connected closure arc even if the regions themselves are different components.

At any true point q∈S(p,1), no hue can have both incident inside and incident outside open regions. This is the earlier connected-incident sign exclusion, since p supports every hue. Thus the hue sets of all inside and outside incident regions are disjoint. Local finiteness ensures all open regions in a sufficiently small neighborhood of a rim vertex are incident at that vertex.

Write ν(p) for the number of true rim vertices; h₄(p) for their number with |L(q)|≥4; h₅(p) for those with |L(q)|≥5 (the counts are nested and include full vertices). If a rim vertex is simultaneously an inside and an outside switch, it supports the two different inside labels and the two different outside labels, all four distinct. Consequently the number s of simultaneous switches satisfies s≤h₄(p), and
                     ν(p) ≥ I+O−s.                  (2)
Other rim vertices without switches may exist and only improve this inequality.

## 2. Saturated outside rim forces a third exterior hue at every switch

Suppose two consecutive OUTSIDE runs meeting at q both have angular length exactly π/3. Their hue labels A,B are distinct by maximality, and the respective far endpoints q_−,q_+ of the runs are the angular neighbors of q at ±60°. Rotate and translate so p=(0,0), q=(1,0), q_±=(1/2,±√3/2). The two closed run arcs lie in F_A and F_B respectively; q belongs to both.

For any actual y∈U_A sufficiently close to q, its distance to q is <1. Distance to y on the connected closed A-run arc cannot equal one by closure-to-open exclusion; by connectedness its sign relative one is uniformly <1, so |y−q_−|<1. Similarly any actual y∈U_B close to q has |y−q_+|<1. This argument requires neither the same connected open region throughout a run nor a convex hue component.

But the outward radial displacement y=q+ε(1,0), ε>0, satisfies |y−p|>1 and
                  |y−q_±|²=(1/2+ε)²+3/4>1.
For every sufficiently small ε a tiny open neighborhood of this y satisfies the same three strict inequalities, and lies close enough to q that both A,B are forbidden as above. The dense-open union must supply some actual hue other than A,B in these exterior neighborhoods. Taking ε→0 and using the finite set of hues (and, if needed, local finitely many incident regions), some THIRD exterior hue C is supported at q in an exterior incident region. Both A,B likewise occur exterior at q by the two outside runs. There is at least one interior hue at q, different from all exterior incident hues by the sign exclusion relative full p. Thus |L(q)|≥4. If q is also an inside switch, two distinct interior hues are present, so |L(q)|≥5.

In particular if O=6, every outside run has length exactly π/3 by total circumference and the run cap. The six outside switch points are equally spaced angles. EVERY one has at least three exterior supported hues, hence is at least four-supported. Every one which is simultaneously an inside switch is at least five-supported. Therefore
                 h₄(p)≥6 and s≤h₅(p) when O=6.       (3)
This is local exterior geometry; it is not an inference from angle counting alone.

## 3. Weighted full-rim bound and low-degree alternatives

There are two cases.

If O≥7, then I+O≥13 by (1). From (2) and s≤h₄(p) we get
                         ν(p)+h₄(p)≥13.              (4)
If O=6, then (1)–(3) give
             ν(p)+h₅(p)≥I+O≥12,     h₄(p)≥6,
hence
                         ν(p)+h₄(p)+h₅(p)≥18.       (5)

Combining these proves the uniform weighted bound
                 **ν(p)+h₄(p)+h₅(p)≥13**             (6)
for EVERY full vertex. The stronger alternative (5) holds in the saturated outer case.

For example if a full vertex has no four-plus supported rim vertices then O cannot be six, and its inside/outside switches must be disjoint, so ν(p)≥13 (instead of the elementary ν≥6). More generally, if its outside run count is six, there must be six regularly spaced unit-distance four-plus sites with a third exterior hue, and any coincident inside switch is five-plus. For a degree-zero full site all six of those sites are nonfull; for a site of full degree at most two, at least four of them are nonfull. Thus low full degree does not remove the compulsory rim structure: it imposes either many hue switches or this explicit high-support hexagonal family. The statements allow zero-opening sectors at the high vertices.

## 4. Buffered weighted incidence inequality

Let H_R count full vertices in a closed radius-R disk centered arbitrarily. Let W_{≤3}, W_4, W_5 count NONFULL true vertices of respectively at most three, exactly four, exactly five supported hues in the indicated disk. Counts are finite by local finiteness. Each full p contributes the rim weight ν+h₄+h₅, where a vertex q of support ≤3 has weight 1, exact4 weight 2, and five-plus weight 3. Its full rim neighbors each contribute weight3. Let d(p) denote its full unit-neighbor degree, ≤3 by the previous full-site star theorem. Thus (6) implies the total weight of its nonfull rim vertices is at least
                             13−3d(p).
In the O=6 case, 18−3d(p) is valid instead by (5).

Each nonfull true vertex q lies on the unit circles of at most TWO full sites: if it lay on three, the independently checked full-site circle closure rule would force q itself full. Hence summing the lower contributions over p∈H in the R-disk gives the buffered inequality
  2( W_{≤3} + 2 W_4 + 3 W_5 )_(R+1)
          ≥ 13 H_R − 3 Σ_{p full in R-disk} d(p).    (7)
If S_R is the number of full vertices in that disk whose outside run count is six, the right side can be improved by +5 S_R, from the stronger case (5). In particular a full site with no full neighbors contributes weight at least13, and one with at most two contributes weight at least7. The result also applies to any compact observation window with its one-unit Minkowski buffer on the left, rather than a disk.

For periodic finite-intensity maps, dividing by area and passing to densities (bounded buffer negligible) gives the corresponding weighted density inequality. If L_R counts degree≤2 full sites, then 3Σd(p)≤9H_R−3L_R, so the right side is at least 4H_R+3L_R (optionally +5 S_R). The earlier full-site low-degree proximity/density bound can be inserted only in the stationary/periodic scope established there; it is not needed for this finite-window bound. The present inequality is weighted in support types and not a replacement for the earlier stronger unweighted count; it can help a future argument that separately controls the four/five-support populations.

## 5. Limits and relation to the local disk example

The radius-√3 degree-zero example in the companion `degreezero-full-disk.md` has outer and inner hue runs of lengths 30° and 60° respectively around its unit ring. In fact its outer hue switches occur at every 30°, so O=12; six coincide with inner switches to give four-support rim points, with the other six yielding three-support points. It satisfies all the derived bounds, and demonstrates why the saturated-outer case need not hold. Neither this rim pressure nor the local example excludes an arbitrary global low-degree full site; the weighted inequality needs further links to the nonfull high-support geometry.

The proof uses only elementary unit-circle geometry, properness and connected closure support, not numerical computation. It uses the earlier full-site star theorem for the incidence multiplicity cap and sign exclusion, and the same local map definition. It is not a statement about arbitrary weak colorings without a boundary network.