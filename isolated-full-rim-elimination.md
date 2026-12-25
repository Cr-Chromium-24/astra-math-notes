# Elimination of the isolated six-five full rim by inner wedge rigidity

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Scope correction: the all-mask local obstruction is for the OPEN radius-√3 disk, with the two ambiguous-mask pins achieved by inward perturbations of their radius-√3 apex. The normalized four surviving masks have the sharper radius-1697/1000 obstruction. The whole-plane conclusion is unchanged. This closes the isolated exception of the checked saturated full-rim theorem within locally finite regular maps, without prescribing the whole inner spiral or forbidding disconnected interior islands. Not a proof of unrestricted plane non-six-colorability.

## 0. Setting and result

Use the locally finite semialgebraic Jordan-map class of the earlier full-star and saturated-full-rim theorems. Six disjoint actual open hue interiors U_i are dense in the open domain and proper. Every genuine map edge separates distinct hue labels; near each point only finitely many connected open map regions occur. Write F_i=closure(U_i), L(x)={i:x∈F_i}, t(x)=|L(x)|. True vertices are branching vertices; artificial two-sided joining points are not true vertices. Full means t=6. Witnessed means each supported hue has a closure witness of that hue at unit distance.

The checked preparation in saturated-full-rim-defect.md keeps this class, deletes selected original high vertices with no new ones, and makes every surviving high point (t≥4) witnessed. In a witnessed map each full p either has a true vertex of support ≤4 on S(p,1), or has the isolated exception:
* Its entire unit circumference is boundary, with exactly six equally spaced true vertices q_j, all exact-five.
* At p the twelve strict sign cells from the unit circles centered at q_j are partitioned into six contiguous hue blocks, one hue each. For each q_j exactly one crossing is internal to the block of its missing hue; its other crossing is retained as a genuine balanced interface between two distinct supported hues. No other local hue sector occurs at p, including the cusp case.
* No full unit neighbor exists.

These exact exceptional data are from the prior witnessed classification, not additional unproved properties of all maps.

**Theorem.** This exception is impossible in a proper stated regular map covering the OPEN disk of radius √3 around p. In particular a whole-plane witnessed regular map has no such exceptional site. More sharply, the four normalized rim assignments isolated in Section 2 cannot occur already on the open disk of radius 1697/1000 around p. No condition that all unit arcs be balanced elsewhere is needed. Consequently every full site has a true rim vertex of support ≤4, and for closed disk counts relative to any origin
                   H_R ≤ 2 V_{≤4,R+1}.
Indeed one can assign a low true rim vertex to each full site; each nonfull vertex is unit from at most two full sites, by the checked full-star closure rule (three imply full).

This supersedes the extra V5/3 isolated-exception term of the previous witnessed count. It is NOT an obstruction to all locally finite maps (they may have no full sites or all may have low true rim vertices), and not a theorem on arbitrary measurable or nonmeasurable proper colorings. The complete local radius-3/2 simple and alternating examples and radius-8/5 gap-split repair are consistent with the normalized assignments' forbidden radius. No fixed interior labeling is assumed here.

## 1. The three exact contact rules

Use the checked full-star pressure lemmas, summarized for clarity.

(a) An actual interior hue-i point cannot be unit distance from any x∈F_i: approximate x by actual hue-i point x', translate the former by x'−x within its open hue, contradiction.

(b) If p∈F_i then each connected open hue-i region lies strictly inside or strictly outside S(p,1), by (a) and connectedness. If x,p∈F_i are unit-separated, no two hue-i regions incident at x can have opposite signs relative to p. Indeed choose a strict near and far witness in the two hypothetical regions. Actual hue-i points sufficiently near p have the same respective strict signs to those witnesses, hence by connectedness to every point of the corresponding regions. Taking their common closure point x forces every such interior point near p to be unit from x, impossible for a nonempty open set. This also proves uniqueness if multiple regions of one hue meet x. Local finiteness guarantees any actual hue points approaching x have a subsequence in ONE incident connected region, and one can shrink a neighborhood of x excluding every nonincident local region.

(c) For two unit-separated supports p,x, the near/far signs of a common hue at the two sites synchronize. Any pair of respective incident same-hue open connected regions has connected product and distance image avoiding one, hence all cross distances strictly <1 or all >1. Passing to the opposite closure points gives the same signs at both, by (a).

## 2. Exact exceptional wheel reduction to common rim labels

Translate/rotate p=0, q_j at angle jπ/3, indices mod6. The p sign-cell crossing order on small circles is
      (5 leave,2 enter,0 leave,3 enter,1 leave,4 enter,
       2 leave,5 enter,3 leave,0 enter,4 leave,1 enter).
Its twelve subsequent inside-center sets are
      01,012,12,123,23,234,34,345,45,045,05,015.
The limiting angle pairs are 30+60k degrees, leaving then entering, since cap endpoints are jπ/3±acos(r/2). The even cells are the true thin cusp intervals. For each center choose whether its entering crossing is internal to a hue block (bit1) or its leaving crossing is internal (bit0). This gives 64 masks. Assign the six block hue names 0,..,5 cyclically starting just after the first retained crossing in the fixed order. The hue spanning the internal crossing of a q center is its unique missing hue there. Every other hue must have consistent sign on its p block. Reject any candidate in which a hue's supporting q family spans fewer than two projective axes (already excluded in the prior exceptional proof).

At q_j use the actual sign cells from unit centers p,q_(j+1),q_(j−1), with local directions 180,120,240 degrees relative to the outward radial direction. Their six positive-opening cells k=0,...,5 have limiting central directions 60k and sign triples (p,next,prev)
                         000,010,110,111,101,001.      (2.1)
Every actual hue in each cell must be supported at q_j and respect its signs relative to all those centers supporting that hue. Every cell needs at least one candidate hue by density; every hue of the supported list must admit some cell since an actual open incident region cannot be confined to a finite union of circles. Multi-hue candidate lists are permitted (we do not assume no islands in a q cell).

For each neighboring rim edge q_j,q_(j+1), enumerate all subsets N of common supported hues representing synchronized near signs along the edge, and far sign for all other common hues. The signs on p–q_j are already fixed by p's mask and rule (c).

The entire open rim arc A_j=(jπ/3,(j+1)π/3) has constant side labels a_j (inside) and b_j (outside): there is no true vertex along it, and at a two-sided joining the same adjacent connected regions continue. Both labels are common supports of its endpoints, a_j near to p at both and b_j far. Both must have near sign on their rim edge: actual side witnesses near an endpoint and hugging the open rim arc toward the other have distance strictly less than one to the latter, and both labels are supported at it. Fixed signs and (c) give this necessity. The positive rim tangent at q_j (+90° relative local radial frame) lies strictly inside next disk and outside prev by first-order signs. Its local half-arc separates cells 2,1 of (2.1) (inside/outside p). The negative tangent separates cells 4,5. Hence a_j,b_j must occur in the candidate lists of cells 2,1 at q_j, and a_(j−1),b_(j−1) in cells 4,5. Thus the same rim label pair is checked consistently at both ends of every edge. These are necessary constraints even if additional boundaries occur inside any strict cell.

Exact code verify-isolated-full-rim-compiler.js enumerates the 64 masks, missing lists, fixed signs, every subset N and compatible pair a,b at an edge, and the cyclic legal left/right edge state combinations at all six vertices (ordinary finite exhaustive integer set calculation). It leaves exactly SIX assignments with masks
                                0,0,21,42,63,63.
No assumption of a unique hue per cell is made. We next exclude one ambiguous assignment from each constant mask by an actual exterior pin. This step matters because the common normalized rim palette is not automatic in those two assignments.

### Exterior-apex witnesses

For a unit rim edge q_j,q_(j+1), put X_0=q_j+q_(j+1), its other equilateral apex besides p, of radius exactly √3. The local unit witnesses used below lie near q_j, q_(j+1) or the unit rim, hence inside the open √3 disk. We will explicitly choose the perturbed X strictly inward of that disk; the apex itself need not be in the domain. Let F_L=|X−q_j|²−1, F_R=|X−q_(j+1)|²−1 for X close to X_0. Their signs can be prescribed independently on arbitrarily small nonempty open perturbation sectors, since the gradients have independent directions q_(j+1),q_j at X_0 (inverse function theorem).

For any strict sign cell at either endpoint whose candidate list is singleton, its whole small strict cell interior is actual hue of that label: a genuine boundary inside it would separate two distinct hues, contradicting the candidate list and local density. A ray e from v in such a cell supplies an exact unit witness v+t e for X when a=(X−v)·e and F=|X−v|²−1 have the same nonzero sign. Solve t²−2at+F=0. The positive small root is a−sqrt(a²−F) for positive signs, a+sqrt(a²−F) for negative signs, tending to zero as X→X_0. Use the six central cell directions in (2.1). At q_j the X_0 direction is local 60°, so F_L<0 sees cells 3,4,5, F_L>0 sees 0,1,2, using only singleton lists. At q_(j+1) the direction is local −60°, so F_R<0 sees cells 1,2,3, F_R>0 sees 0,4,5.

Additionally at q_j the center q_(j−1) is the antipode of X_0 about v=q_j. For X sufficiently close but distinct from X_0, put t=|X−X_0|^(1/3). The two intersection points z of S(X,1) with the radius-t circle about v have directions tending to the two perpendiculars to X_0−v, by equation (X−v)·e=(t²+F_L)/(2t)→0. The identity
             (|z−q_(j−1)|²−1)+(|z−X_0|²−1)=2t²
has its second term O(|X−X_0|), so the sign at q_(j−1) is strictly outside. The other two local signs are strictly determined by their limiting nonparallel tangent rays. Therefore these points lie in cells 0,2 at q_j; if singleton they supply their hue witnesses for BOTH F_L signs. Similarly at q_(j+1) use opposite center q_(j+2) to obtain cells 0,4 for BOTH F_R signs.

Finally S(X,1) intersects the p rim transversely near q_j and q_(j+1). The angular derivative of |u−X_0|²−1 at those endpoints is −√3,+√3 respectively. Hence its local root moves to the right arc if F_L>0, left if F_L<0 at q_j; at q_(j+1) to left if F_R>0, right if F_R<0. This sign assertion follows from strict local monotonicity at X near X_0. At an intersection with relative interior of that arc the unit circle sees BOTH actual side labels by transversality in the two-sided open map neighborhoods. Include them among the unit witnesses.

The verifier unions exactly these guaranteed hues for each sign pair (not arbitrary picks from a multi-hue cell). If the union covers all six, the entire sufficiently small open perturbation sector has no available actual hue, contradicting density. This happens for one mask0 assignment and one mask63 assignment: at the edge j=0 their bad sign pairs are respectively (F_L>0,F_R<0) and (F_L<0,F_R>0), as the integer replay shows. These pins can be realized strictly inside the OPEN radius-√3 disk, despite X_0 itself being on its boundary. By the local inverse function theorem choose (F_L,F_R)=(ε,−2ε) in the first bad case or (−2ε,ε) in the second, for arbitrarily small ε>0. The exact identity |X_0|²=3 and q_j+q_(j+1)=X_0 gives |X|²−3=F_L+F_R−|X−X_0|²<0. This inequality and the prescribed nonzero signs persist on a nonempty open neighborhood of the chosen X. Thus all six witness hues are realized there while X and all witnesses are inside the open √3 disk, contradiction to density. The ambiguous constants are therefore impossible in that open disk. The sharper radius-1697/1000 assertion below is only for the four normalized survivors, not for these two exterior-apex tests. The remaining four assignments, after adding one modulo6 to hue labels in masks0 and21, and retaining hue labels in masks42,63, have the following verified properties:
* Every CLOSED rim arc [jπ/3,(j+1)π/3] lies in F_j∩F_(j+3); its inside label is j, outside j+3.
* The thin cell after crossing index 2j at p has hue j.
* Missing hue lists at q0,..,q5:
          mask0   (1,2,3,4,5,0)
          mask21  (4,2,0,4,2,0)
          mask42  (1,5,3,1,5,3)
          mask63  (4,5,0,1,2,3).
These exact normalization statements are asserted by the code. For masks0,21,42 take respectively j=0,1,0; then q_(j+2) SUPPORTS hue j. For mask63 reflect θ→−θ and relabel h→−h−1 modulo6: the rim pairs and thin-cell normalization remain identical, and its missing list becomes (1,2,3,4,5,0). In all surviving cases there exists j such that q_(j+2) supports j. This is the only extra property needed from the detailed local compiler.

## 3. Inner wedge rigidity even with disconnected islands

Use the now guaranteed normalized rim closures, not a prescribed entire inner disk.

For any actual interior hue h point y with 0<r=|y|<1, distance to each of the two closed arcs A_h,A_(h+3) has a strict constant sign by connectedness and (a). The two arcs are antipodal. Both near signs are impossible because antipodal unit disks have disjoint interiors. Both far signs are impossible too: the angular inward cap of S(p,1) belonging to B(y,1) is connected of length 2acos(r/2)>120°, while the complement of these two closed antipodal 60-degree arcs consists of two open gaps of length120°. The cap cannot avoid both. So precisely one of these two arcs has the near sign. In particular both of its endpoints are strictly near y.

At any 0<r<1 set α=asin(r/2). The cap half-width 90°−α makes the exact twelve sign-interval ordering of Section 2 valid throughout the punctured inner disk: its alternating interval widths are 2α and 60°−2α, both strictly positive. The region with exactly q_j,q_(j+1) near is the connected open narrow wedge
          N_j = {0<r<1 : |θ−(jπ/3+π/6)|<α(r)}.
Any actual hue there must be one of {j,j+3} by the near-arc necessity. The antipodal wedge N_(j+3) has the same candidate pair. Each wedge is connected (radial and normalized angle-offset coordinates give an open rectangle), and actual hue interiors are dense there. We prove they are uniform, even allowing disconnected components and boundary omissions.

### Even-walk lemma and forced-neighborhood propagation

In two open domains A,B with only two possible actual hue interiors a,b, dense union, suppose a neighborhood of x in A has only hue a among interiors. Its whole neighborhood belongs to F_a, by density. If y∈B is unit from x, then in a sufficiently small neighborhood of y every point y' has a unit witness x'=x+(y'−y) within that former neighborhood, hence in F_a. Rule (a) excludes actual hue a there, and the entire neighborhood of y is forced hue b among its interiors. This propagates alternating forced neighborhoods along any finite unit walk through the two domains, regardless of whether the walk vertices themselves are actual interior points. An initial actual hue-a point provides the first homogeneous neighborhood.

For every x∈N_j there is an open arc of unit partners in the opposite open wedge. To see existence, points along the central radial ray of the opposite wedge tend to p (distance to x tends to |x|<1) and to the opposite rim midpoint at radius1 (angular separation from x >120°, distance tends to >1). Continuity along the ray gives a unit point inside that OPEN wedge. Its open neighborhood intersects the unit circle of x in an arc containing two unit partners with nonparallel directions.

For any x choose such y1,y2, set u_i=x−y_i, and write R_t for rotation by a small angle t. First move x_t=y1+R_t u1 inside N_j, via two unit steps x→y1→x_t. Then y2(t)=y2+(x_t−x) remains in the opposite open wedge for small t. Move x_(t,s)=y2(t)+R_s u2 via two more unit steps. All vertices lie in their specified open wedges for small t,s. The map (t,s)↦x_(t,s) has derivative columns Ju1,Ju2 at (0,0), linearly independent (J rotates 90°). The inverse function theorem gives an open neighborhood of x in its even-walk equivalence class. Every class is thus open in the connected N_j; classes partition it, so there is one. This same argument gives the opposite wedge's class.

The normalized local thin-cell hue at p is j in N_j, providing an actual hue-j seed there. Even-walk propagation proves every actual point of N_j has hue j, and every actual point of N_(j+3) has hue j+3. In particular their whole open sets belong to the corresponding closed supports. No claim that an arbitrary boundary point is actually colored was required.

### Excluding opposite-family islands outside narrow wedges

If any actual inner point y has A_j as its unique near arc, then its angle lies in the inward-cap overlap
             jπ/3−π/6+α(r) < θ < jπ/3+π/2−α(r).
Along the central radial ray of the forced opposite N_(j+3), distances to y again tend to |y|<1 near p and to >1 near the unit rim: the smaller angular separation from that opposite midpoint is >120°. Thus by continuity y has a unit witness in N_(j+3), which is entirely in F_(j+3). Rule (a) forbids actual hue j+3 at y. Hence its near arc A_j determines its label j, not its opposite family member.

In particular any strict cell with exactly q_j,q_(j+1),q_(j+2) near now has only the TWO possible actual hues j,j+1 (the near arc must have both endpoints among these three, and opposite-family choices are forbidden). An arbitrary cell may still have islands of the other adjacent family; the proof does not assert a complete canonical spiral fill. This local two-label reduction will suffice.

## 4. The connected forced arc, with all same-hue approaching components handled

Rotate/relabel so the selected j at the end of Section 2 is zero: q2 supports hue0. This preserves the normalized rim and wedge labels.

The exact entering q2 circle arc inside the unit disk is
                    Γ={ r e^{i(π/6+α(r))} : 0<r<1 }.
It runs from p to q1. It is the crossing between forced N_0 on the OUTSIDE of q2's disk and the 3-near overlap {q0,q1,q2} on the INSIDE. For every z∈Γ, all other sign-circle crossings are separated locally because 0<r<1. Hence near z there are just these two strict sign cells.

By Section 3 actual points on the N_0 side have hue0 only, and density gives z∈F_0. By local finiteness some one connected hue0 region on that outside side is incident at z. If actual hue0 points of the INSIDE overlap could approach arbitrarily close to z, passing to one of finitely many incident local regions would provide another connected hue0 region with z in closure and strict INSIDE sign relative to q2 (rule (b)). This would be opposite signs of same-hue incident regions at z, with z,q2∈F_0 unit apart, forbidden by rule (b). This excludes arbitrary approaching disconnected hue0 regions, not merely the p-incident one. Therefore a neighborhood of each z on the overlap side has no actual hue0. The overlap region only admitted hues0,1, so its actual interiors near z all have hue1. In particular z∈F_1 by density.

This already proves Γ⊂F_1, and p∈F_1 by closure of the arc. Moreover in the regular map a sufficiently small connected inside-side region near each z has actual hue1 everywhere: any genuine local boundary strictly in that side would separate two distinct actual hues, contradicting the single possible hue1. Choosing these small disks along Γ, their inside-side pieces overlap locally, so their adjacent connected hue1 components have a locally constant identity along the connected arc. Thus one actual connected component C of hue1 has all of Γ and p in closure. This is a stronger conclusion than needed below; the connected CLOSED arc Γ∪{p}⊂F_1 suffices by rule (a). No uniform strip width or absence of true vertices away from Γ is needed.

This is the key replacement for the earlier assumption of a fixed entire inner spiral. The same-hue incident sign uniqueness plus local finiteness is essential at this step, and we do not extend it to arbitrary islands accumulating at a point of a nonregular coloring.

## 5. Exterior contradiction with only the rigid rim and single arc

We replay the simple geometric forced-strip obstruction with its closure-only rim hypothesis. For exterior y=s e^{iθ}, let 1<s<√3 and g(s)=asin(s/2)−π/6. In the open central gap G given by −g(s)<θ<g(s), S(y,1) meets S(p,1) at θ±acos(s/2), strictly interior points of A_0 and A_5 respectively (acos(s/2)=π/3−g(s), 2g(s)<π/3). Those intersections belong to closure palettes {0,3} and {5,2} by Section 2, so rule (a) forbids every one of these four labels at any actual open point y in G. Only 1,4 remain. No actual exterior collar beyond these rim closures is used.

In the open forced substrip F={y∈G: |y−q2|<2}, hue1 is also impossible. Write v=y−q2, q2=(−1/2,√3/2). Since |θ|<g(s)<π/6 and 1<s<√3, v_x>√3/2+1/2>1 and −√3<v_y<0. Hence arg(v)∈(−π/3,0). The closest point z=q2+v/|v| on S(q2,1) then belongs to Γ itself, not an extraneous arc: with α=asin(r/2) one has
       r e^{i(π/6+α)} = q2+e^{i(2α−π/3)},   0<r<1.
This identity follows from 2sin(α)e^{iα}=(e^{2iα}−1)/i. Its relative circular direction spans −60 to0 degrees. As 1<|v|<2, |y−z|<1; at the other end p, |y−p|=s>1. Since Γ∪{p} is connected and in F_1, continuity of distance supplies a closed hue1 unit witness. Equivalently the actual component C from Section 4 has near-z and near-p actual witnesses of strict opposite distance signs and by connectedness an actual unit witness. Thus hue1 is forbidden, leaving ONLY hue4 for any actual interior point of F.

At fixed radius 1<s<√3, F's section is the interval
      max(−g(s),b(s)) < θ < g(s),
      b(s)=2π/3−acos((s²−3)/(2s)).
This comes from |y−q2|<2 and separation 120°−θ; b,g are continuous. It is nonempty: at θ=g(s), y lies on S(q1,1), hence |y−q2|≤2, strictly except y=q1+(q1−q2)=(3/2,√3/2), whose radius is √3, excluded. So b(s)<g(s). The strip is path-connected between every two of its points by moving angularly at each endpoint radius to its interval midpoint, following the continuous radial midpoint curve, then moving to the other endpoint. The path never exceeds their maximum radius.

Use the exact rational forced points
                  P=(1213,−164)/1000,
                  Q=(1498,796)/1000.
Both radii are strictly between one and R=1697/1000<√3. They lie strictly inside q0's disk and outside q1,q5 (exact central gap description), and |point−q2|<2. Certificate for a point (a,b)/d let S=a²+b², C_0=S−ad, D_0=bd, E_0=S−3d²+ad; here d=1000:
| point | S | 1697²−S | S−2ad | C_0 | D_0 | E_0 |
|---|---:|---:|---:|---:|---:|---:|
|P|1498265|1381544|−927735|285265|−164000|−288735|
|Q|2877620|2189|−118380|1379620|796000|1375620|

The numerators of squared-distance minus1 to q0,q1,q5 and minus4 to q2 are S−2ad,C_0−D_0√3,C_0+D_0√3,E_0−D_0√3. Exact squaring gives respective signs −,+,+,− in both rows. Their mutual squared distance is (285²+960²)/10^6=1002825/10^6>1. The connected-strip path from P to Q stays below R and has some point T exactly unit from P by the intermediate value theorem. Both P,T lie STRICTLY inside F and the domain.

For a dense-open proper map we must not assume actual labels at these points. Choose an actual hue point P' sufficiently close to P inside F, necessarily hue4 by the forbidden hue tests. Put T'=T+(P'−P), remaining inside F and the domain for P' sufficiently close. Since P' has an open hue4 ball, choose any actual point Y in a sufficiently small ball around T' within F, no larger than the first ball. It too necessarily has hue4. Then X=P'+(Y−T') is actual hue4 and |X−Y|=|P'−T'|=1, a true monochromatic unit pair. This contradiction proves the normalized four-assignment exception impossible on the open radius-1697/1000 disk. The all-mask conclusion on the OPEN radius-√3 disk follows by the inward apex tests in Section 2. This scope distinction is essential. The argument is valid with arbitrary exterior additional islands and no complete fixed inner spiral.

## 6. Consequences, scope and attribution

Apply the earlier witnessed preparation to a hypothetical whole-plane regular map, then the earlier full-rim classification and the present elimination. Every full p necessarily has a true ≤4-supported unit neighbor. In a finite disk assign any such vertex to each full p; it is in radius R+1, and the checked full-star theorem says a nonfull vertex cannot be unit from three full sites. Hence H_R≤2V_{≤4,R+1} as stated. This eliminates the special isolated full exception regardless of full-site graph degrees; it does not eliminate full degree-zero sites that DO have low-support rim vertices.

The repeated-hue and connected-sign ingredients were developed in the prior full-star and witnessing manuscripts (basic region-distance facts trace to Sokolov–Voronov, arXiv:2502.01958). The finite rim compiler and closed forced-strip proof refine the earlier positive local examples and fixed-inner/rim obstructions. The new essential step is the two-hue forced-wedge rigidity and incident-sign exclusion along the one required arc, which bypass arbitrary disconnected islands. The preceding fixed-inner obstructions alone did not establish this.

No arbitrary regularization of a hypothetical dense-open or pointwise plane coloring has been shown. Locally finite maps can still have true low-support vertices and unrelated high-valence/cusp structures; the present result and counting bound do not rule them all out. The unrestricted plane question remains open.

**Source attribution.** The common-hue near/far sign principle builds directly on Sokolov–Voronov, [Proposition 4, arXiv:2502.01958](https://arxiv.org/pdf/2502.01958). The finite normalized wheel classification, wedge even-walk rigidity and forced retained arc/strip deduction are the additional results here. See [the independent angular corroboration](isolated-rim-forced-arcs-angular-companion.md) for another final step with the same wedge argument.
