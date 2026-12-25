# Complementary triangle common-exclusion cycles cannot share a center, and their cut-circle incidences are sparse

These are structural and geometric restrictions on hypothetical six-colorings possessing the specified triangle exclusion continua. They do not derive all such cycles from an arbitrary six-coloring, do not prove that complementary triangle cycle types must occur, and are not a proof chi(R^2)>=7.

## 1. Source, definitions, and hypotheses

The common-exclusion continuum mechanism is from OpenAI, *The Euclidean plane is not five-colorable*, September 23, 2026, sections interfaces.tex and angular.tex, https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections ; in particular their Proposition interface-cycle and Lemma angular-strips. Their geometric precursor is Sokolov–Voronov, *On the chromatic number of the plane for map-type colorings*, arXiv:2502.01958, DOI 10.1016/j.disc.2026.115321, especially the constructions of complementary three-color strips near a unit circle (Propositions 9–10); their §6 Corollary 3 already excludes any complementary trichromatic junction pair at distance below two under the regular-map and no-unit-circle-arc hypotheses. The present results permit arbitrary compact connected exclusion witnesses, including literal unit-circle continua, by treating true cuts explicitly. OpenAI's extraction argument is a five-color theorem; this note only assumes the corresponding specified three-continuum witnesses in six colors. No claim that the Sokolov map-type lemma automatically applies to unrestricted measurable colorings.

Let A_i, i in a six-element hue set, be a weak measurable proper coloring's classes with closed essential spatial supports H_i={p: every open ball about p meets A_i in positive area}. We only use that the classes partition the plane up to null sets and that H_i^c is open and contains no positive-area part of A_i (by countable subcover of zero-area neighborhoods).

A triangle exclusion witness of hue triple A at center x means three nontrivial compact connected sets K_e, one indexed by each of the three unordered pairs e={i,j} of A, each containing x, and each with
    H_i intersection Delta(K_e) = H_j intersection Delta(K_e) = empty,
    Delta(K)={z:min_{q in K}|z-q|<1<max_{q in K}|z-q|}.
Nontrivial means more than one point; no ray regularity or arc hypothesis assumed. In particular each K_e may be a limit continuum. Write S(x)={z:|z-x|=1} and D(z)={q:|q-z|<=1}.

For a fixed triangle witness at x and z in S(x), define
    n_+(z)=# {e: some q in K_e has |z-q|<1},
    n_-(z)=# {e: some q in K_e has |z-q|>1}.
Call z a cut for this witness exactly when both n_+,n_-<=1; denote the cut set T_x (it depends on the chosen witness). Thus T_x means the elementary forced-side rule below supplies no complement-three strip, not that no such strip can exist by other causes.

If n_+(z)>=2, there is an open polar product strip near z, approaching S(x) from the outside, which uses only the three hues outside A up to a planar null set. Indeed choose two distinct edges and their respective strict inside points q. By continuity all targets sufficiently near z have distance <1 to both q's. For those targets strictly outside S(x) the distance from x is >1, putting them in both straddling regions. The two edge label pairs cover all A. The same argument for n_-(z)>=2 gives the inside strip. These forced-side properties are open in the angular coordinate on S(x), since witnessed by strict inequalities. Strip widths may depend on z; no uniform positive width is needed. Every noncut supplies at least one such side.

## 2. True cuts are at most three and never antipodal

Lemma. For every triangle witness |T_x|<=3, and no antipodal pair of S(x) belongs to T_x.

Proof. At a cut z each of the two strict signs is realized by at most one of the three edge continua. Thus at least one entire K_e realizes neither sign, so K_e subset S(z). A nontrivial connected continuum contains more than two points: the continuous distance from x to its points has a nontrivial interval as image. Two distinct unit circles intersect at most twice. Consequently any one K_e can be contained in at most one unit circle. Each cut can be assigned such a continuum, different cuts must use different continua, and |T_x|<=3.

Suppose z,z' were antipodal cuts relative to x. Then |z-z'|=2 and two different continua K_e subset S(z), K_f subset S(z'). The closed unit disks D(z),D(z') are externally tangent with intersection {x}. Since K_f is nontrivial, it has a point outside D(z), accounting for the one allowed outside edge at z. Likewise K_e has some point outside D(z'). Let K_g be the third continuum. The cut conditions force all its points inside or on both disks (otherwise a second outside edge at the corresponding cut). Thus K_g subset {x}, contrary to nontriviality. QED.

## 3. Complementary triangle witnesses cannot share a center

Theorem A. No center x can possess both a triangle exclusion witness on hue triple A and a triangle exclusion witness on its complementary triple B.

Proof. For each triangle define its open outer-forced and inner-forced subsets of S(x), given by n_+>=2 and n_->=2 respectively. Their union is the complement of its finite cut set. A and B cannot both force the same side at any direction: strict inequalities give open strips of positive angular and radial width near that point on the same side. Their intersection contains a nonempty open polar strip, yet one excludes A and the other B, hence excludes all six hues up to null sets, impossible.

The outer- and inner-forced sets of the A witness are themselves disjoint under the simultaneous-witness hypothesis. If they overlapped, their intersection would be an open arc, so it would contain a noncut of the B witness (its cuts finite); B forces at least one side there, giving the preceding contradiction. Likewise for B. Thus whenever A forces a side it is unique.

For each of the three nontrivial connected continua of A, choose approach points q_{e,n}=x+r_{e,n}w_{e,n} with positive r_{e,n}->0 and w_{e,n}->v_e unit after a subsequence; existence follows from the interval of distances attained from x and compactness of the unit circle. For generic angle e on the unit direction circle (exclude the finitely many perpendicular directions to the v_j), the sign of e dot v_j gives a strict inside/outside point of the corresponding continuum relative to z=x+e. Indeed
    |z-q_{j,n}|^2=1+r_{j,n}^2-2r_{j,n}(e dot w_{j,n}).
For large n, positive projection gives <1, negative gives >1. Among three signs at least two agree. Therefore the majority sign gives a forced side, which is the unique one by the preceding paragraph.

This majority function of finitely many elementary hemispherical signs is constant on each open interval complementary to the finite set of perpendicular angles; simultaneous multiple-ray crossings are allowed. It reverses sign upon taking the antipode of any generic direction. Hence it is nonconstant, and there is at least one true switch at a perpendicular angle: neighboring generic intervals have opposite majority signs there. At any such switch angle, the associated point of S(x) must be a cut of the A witness. If a side were forced at that point, the strict inequalities would persist on an open angular neighborhood containing portions of both adjacent intervals, contradicting uniqueness of the forced side on the interval with the opposite majority. The antipodal angle is also a switch, because the generic majority reverses under antipodes. Thus T_x for A contains an antipodal pair, contradicting Section 2. QED.

**Reach-conditioned separation.** Fix positive rho<=R and a fixed triple A. Let L_A(rho,R) be the set of centers admitting a triangle witness whose continua lie in the closed radius-R ball about their common center and each has some point of distance at least rho from that center. This locus is closed. If x_n->x in it, all continua lie in a common compact ball; Hausdorff compactness of nonempty compact subsets and finitely many simultaneous subsequences give compact limits K_e. The limits are connected (if disconnected into two separated compact parts, small disjoint neighborhoods would separate every sufficiently close K_{e,n} meeting both), contain x, remain in radius R and reach at least rho. The reach assertion follows by taking subsequential limits of witnessing points. For every z in Delta(K_e), strict inequalities persist in Delta(K_{e,n}) for sufficiently large n because distance extrema vary continuously under Hausdorff convergence. Thus the exact H-support exclusions pass to the limits. The resulting witness is nontrivial by rho>0. This proves closedness. The same proof applies if the two complementary loci use different positive reach/bound pairs. By Theorem A the complementary closed loci are disjoint, so their restrictions to any common compact window have positive mutual distance when both are nonempty. This positive separation depends on the particular coloring, window and macroscopic bounds; it is not claimed uniform over all colorings. No unproved truncation theorem for unbounded or arbitrarily shrinking continua is invoked.

## 4. Distinct centers and compulsory true cuts

Lemma. If x and y carry complementary A/B triangle witnesses and 0<|x-y|<2, then each of the two intersections z of S(x) and S(y) belongs to at least one of T_x,T_y.

Proof. If z is a noncut of both, each witness forces a three-hue strip on some side of its own unit circle near z. The two circles meet transversely (their normals nonparallel precisely because center separation lies strictly between 0 and 2). In a neighborhood of z the map p->(|p-x|-1,|p-y|-1) is a local diffeomorphism. For any choice of the two side signs, sufficiently small nonzero offsets with those signs lie inside the two respective open strip neighborhoods. Their intersection thus contains a nonempty open set. It excludes all six colors as the forced complementary hue sets are disjoint. Contradiction. No strip uniformity is needed: fix the two neighborhoods at this intersection first. This argument excludes neither coincident centers nor tangent circles; the former was treated separately by Theorem A.

For sets X,Y of distinct centers with complementary witnesses, write x->y if y lies on a unit circle centered at any z in T_x, equivalently one of the intersections S(x)∩S(y) is a cut at x when 0<|x-y|<2. If x does not point to y and this distance condition holds, both intersections must be cuts at y. For each fixed y at most C(3,2)=3 such distinct x can occur: for each pair of distinct cuts z,z' in T_y, the two unit circles S(z),S(z') meet at y and at most one other point. This counting uses only |T_y|<=3 and circle intersection uniqueness.

## 5. Uniform complete bipartite obstructions K_{25,25} and K_{373,4}

In the following the word "K_{p,q}" is shorthand for a family of p centers in X and q in Y with ALL cross distances strictly between 0 and 2. It is not a unit-distance graph or an assertion about same-side distances. No such family of K_{25,25} exists.

Proof. With 25 of each, for every y at most 3 x fail x->y. Total arrows at least 25*22, so some x points to at least 22 Y. One of its at most three cut circles, say S(z), contains s>=8 of Y. For any x' outside S(z), its cut centers differ from z (x' must be unit from each of its cuts); its at most three cut circles each meet S(z) at most twice, so it points to at most six of those s Y. Counting missing arrows into these Y yields
    (s-6) # {x' in X outside S(z)} <=3s.
For s>=8 the right quotient is <=12, so a>=13 of X lie on S(z). Fix these a X and s Y on the same circle. Every cross pair x,y has common unit-circle intersection z and one other z'=x+y-z (indeed |z'-x|=|y-z|=1 and vice versa, and z'!=z since the cross distance is <2). The second intersection must be a cut at one endpoint. For fixed x, z' varies injectively with y and vice versa, so at most three such y can have z' cut at x, and at most three such x for a fixed y. Hence as<=3(a+s). This fails for a>=13,s>=8 (equivalently (a-3)(s-3)<=9 would be necessary). Contradiction.

**A fixed small side suffices.** No K_{373,4} of complementary triangle witnesses exists. In particular if infinitely many centers of one triple all lie within distance <2 of every center of a complementary family (with no coincident centers), that family has at most three centers.

Proof. Fix four Y and 373 X with all cross distances in (0,2). Remove every x for which x does not point to some y in Y. By the lemma at most 12 x are removed. Each remaining x points to all four y via at most three cut circles, so at least one cut circle contains two distinct y. There are at most 2*C(4,2)=12 possible such circle centers z, by exact circle intersection counting. Assign one such z to each remaining x. Pigeonhole finds some z whose S(z) contains at least ceil(361/12)=31 of these X; denote their set by X'. Write s=|Y intersection S(z)|>=2.

We discard a finite number of X' with either of the following exceptional coincidences:
1. A cut circle S(w), w in T_y and w!=z, passes through x in X', for some y in Y. If y lies on S(z), then y itself is one of the at most two intersections S(w)∩S(z), and y is not in X. Thus at most one x per such cut w. If y is off S(z), at most two. There are at most three cuts per y, so at most 3s+6(4-s)=24-3s<=18 discarded.
2. There exists a non-z unit center w of two distinct y,y' in Y for which x lies in S(w). For any pair both on S(z), a non-z common center w has S(w)∩S(z) containing both points y,y'; neither belongs to X, so no exception. For a pair with exactly one on S(z), there are at most two such w, and each contributes at most one x (the on-circle y occupies one intersection). For a pair both off, at most two w with at most two x each. Hence at most 2s(4-s)+4*C(4-s,2)<=12 exceptions for s>=2.

Total discarded <=30, leaving some x in X'. For every on-circle y, the second unit-circle intersection z'=x+y-z is non-z (cross distance <2) and not a cut at y by nonexception 1, hence must be a cut at x. For every off-circle y, both unit-circle intersections are non-z, neither can be a cut at y, and thus both must be cuts at x. The required non-z cut points for different y are all distinct: any coincidence would provide a non-z common unit center of y,y' whose unit circle contains x, which nonexception 2 removed. Required cuts at x number s+2(4-s)>=4, impossible. QED.

Both bounds are elementary and intentionally not optimized.

## 6. Uniform reach and close-center obstruction K_{73,4}

For a triangle witness all of whose K_e reach distance at least rho from x, where 0<rho<=2, any two distinct cuts z,z' satisfy
    |z-z'| <= sqrt(4-rho^2).                                     (L)
Indeed they correspond to distinct K_e subset S(z), K_f subset S(z'). The lens D(z)∩D(z') lies in the disk centered at (z+z')/2 of radius sqrt(1-|z-z'|²/4), by averaging the two squared-distance inequalities. Its diameter is at most sqrt(4-|z-z'|²). If this bound were <rho, no K from the witness could be contained in the lens (it contains x and reaches rho). In particular K_e has a point outside D(z') and K_f a point outside D(z), since each lies in its own closed disk. Then the cut conditions force the third K inside both disks, a contradiction. This proves (L). If rho>2 no K reaching rho can lie on a unit circle containing x, so there are no cuts at all; we need only rho<=2.

Now for complementary centers x,y each with reach at least rho and with 0<d=|x-y|<rho<=2, their two unit-circle intersections are at mutual distance sqrt(4-d²)>sqrt(4-rho²). Thus (L) prevents either endpoint from having both as cuts, while Section 4 requires both to be covered. Consequently each has exactly one of the two cuts, and they are different. In particular every such pair points both ways.

No K_{73,4} of such close complementary centers, all with reach at least rho, exists.

Proof. Every x points to all four Y, so one of its at most three cut circles contains two Y. Again there are at most twelve candidates z for such a circle. For any candidate, let X_z=X intersection S(z). If some y in Y is off S(z), it must point to each x in X_z. Its at most three cut circles all differ from S(z), each with at most two intersections, so |X_z|<=6. If all four Y lie on S(z), every cross pair within X_z,Y has common intersection z and its other intersection x+y-z, distinct. Exactly one endpoint cuts z because each endpoint cuts exactly one intersection and both must be covered. If X_z nonempty, the Boolean function "cuts z" is therefore constant on X_z, with all Y the opposite value. The side which does not cut z must cut x+y-z for every counterpart on the other side; injection as previous forces the other side to have at most three centers. Since |Y|=4, this implies |X_z|<=3 (if X_z all avoid z, impossible; otherwise each y must cut distinct other points for all x). Thus each candidate contains at most six X in every case. The at most twelve candidates cover all X, total <=72, contradiction. QED.

## 7. Scope and remaining bottleneck

The same-center result requires two actual complementary triangle exclusion witnesses and uses no finite-ray genericity beyond the automatically available approach directions. The incidence results permit different continuum shapes at all centers; no uniform strip width, tangent uniqueness or joint palette exceptional set is assumed. They yield strong restrictions on coexistence of complementary triangle *cycle* loci: for instance in any disk of radius <1, if one triple locus has infinitely many distinct centers the complementary locus in the disk has at most three centers. Reach-conditioned compact loci are disjoint and separated.

However there is currently no theorem that any hypothetical arbitrary six-coloring must possess a pair of complementary triangle exclusion cycles, or possess sufficiently many nearby centers of both complementary types. The earlier necessity of all twenty unordered equilateral triangle palettes (a distinct notion) is NOT such a theorem. A single six-cycle or another transition geometry remains possible under the proven restrictions. No full six-color obstruction, no finite seven-chromatic graph, and no construction is claimed.

## 8. Sharper close-center bound

This sharpens Section 6 above. All hypotheses, cut definitions, lens bound and compulsory distinct-cut allocation remain as there.

If every triangle continuum reaches distance at least rho from its center (0<rho<=2) and every cross pair of complementary centers has 0<|x-y|<rho, the stronger **K_{19,4}** is impossible (supersedes K_{73,4} in this close-center regime).

Proof. By the lens lemma and transverse intersection rule, each cross pair has exactly one of its two unit-circle intersections cut at x and the other cut at y; in particular all arrows exist both ways. Fix any y_0 in the four-element set Y. Its at most three cut circles cover all of X, by y_0->x. For any such circle S(z), if some y in Y is off S(z), then y->x for every x in X intersection S(z). That y's at most three cut circles are distinct from S(z), each meeting it in at most two points. Thus at most six of X lie on S(z). If all four Y are on S(z), then for each x in X intersection S(z) the cross-circle intersections with each y are z and x+y-z, distinct by cross distance<2. Exactly one endpoint cuts z, and one cuts the other point. Complete bipartite adjacency forces all x to have the same Boolean membership z in T_x, and all four y the opposite membership. If x's avoid z, each must cut four distinct x+y-z, impossible; otherwise each y must cut as many distinct x+y-z as there are x in this circle, giving at most three x. In either case the circle contains at most six X. The at most three circles from y_0 therefore cover at most eighteen centers, proving K19,4 impossible.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
