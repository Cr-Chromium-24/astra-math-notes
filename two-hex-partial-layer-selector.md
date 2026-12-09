# Directed selection between two exact partial hexagonal colorings

AI-assisted research note, independently checked; not peer reviewed. A possible route to a measurable six-coloring is to overlay two exact proper colorings of partial domains, each using the same six names, and choose either available label pointwise. The layered selector has a sharp directed reachability criterion. For the standard period-seven regular hexagonal colorings with one class deleted, even the **cover** condition forces equal scales and an exact common hole-center lattice. For every affine hue correspondence between unreflected translates at maximal scale, **every** translation either overlaps holes or has an explicit directed unit walk of length at most twelve that forbids an arbitrary selector. This includes exact seam phases as well as generic slides. Independently permuting the six labels is ruled out at and near aligned slides; distant nonaffine independent matchings and the opposite-chirality case are not covered.

**Companion result:** [The exact arrangement certificate](two-hex-all-hue-matchings.md) treats every hue bijection in the same-chirality maximal-scale family, with the same local margin.

## 1. Exact universal selector criterion

For a different two-list architecture, see the [rational Parts double-cover reduction](parts-rational-bridge-reduction.md). The implication below uses the extra hypothesis that each partial layer is already proper.

Suppose each of two layers has six open labeled regions (unions allowed), each independently proper for unit edges, and an open hole region. In each layer these seven disjoint open regions partition the plane up to a null set. Discard the null boundaries of the two layers and work in the conull open common strict domain \(D\), where both layer statuses are defined. Let \(f_0,f_1:D\to\{0,1,\dots,6\}\), with zero signifying "no label." If there is a joint hole in \(D\), this architecture already fails to cover an open set.

Otherwise let \(F_0=\{f_1=0\}\) be the set required to pick layer 0 and \(F_1=\{f_0=0\}\) the set required to pick layer 1. Put a directed arc \(x\to y\) if
\[
 |x-y|=1,\qquad f_0(x)=f_1(y)\ne0 .
\]
For a selector, picking layer 0 at \(x\) forces layer 0 at \(y\). Conversely these are all constraints: two choices in the same layer never conflict, and a cross-layer monochromatic edge is exactly a violated implication (with the appropriate orientation). Thus an independent arbitrary pointwise choice on \(D\) exists **iff no finite directed path goes from \(F_0\) to \(F_1\)**. For sufficiency take layer 0 on the forward reachability set of \(F_0\) and layer 1 elsewhere. The reachability set is open: around any finite witness, translate its entire vertex sequence by the same sufficiently small vector, keeping all its layer statuses strict. This moreover gives a Borel selector, without assuming any regular selector boundary or period. As an ordinary plane coloring result, a proper selector on \(D\) would suffice: any finite unit-distance graph can be simultaneously translated into the conull \(D\), and compactness extends finite six-colorability. This latter completion need not preserve layer lists on the discarded seams.

Each real finite strict path obstructs also a weak measurable selector. A common small translation of its vertices still gives the same forced contradiction, with positive translation measure. A proper-weak measurable choice on \(D\) has a.e. no monochromatic edge for every fixed unit direction, because the integral over a bounded source window against its translate is a continuous function of the direction by local \(L^1\) translation continuity. It would therefore have almost every translate of all the witness edges simultaneously proper, impossible. This argument uses the actual edge directions of a strict finite walk, not a polygon-adjacency surrogate. One can also perturb each edge angle independently in an open neighborhood, rebuilding the path by successive unit steps from its root; the strict status margins persist and unit-angle product Fubini gives the same conclusion.

## 2. Rigid common hole lattice is necessary, even at unequal scales

Use the standard seven-class regular hexagonal tiling. The triangular center lattice has basis \(a,b\) of norm \(s>0\) at angle \(60^\circ\), the Voronoi hexagon \(P_s\) at zero has inradius \(s/2\) and circumradius \(s/\sqrt3\), and
\[
 \ell(i a+j b)=i+3j\bmod 7,\qquad \Lambda_7=\ker\ell.
\]
A basis of \(\Lambda_7\) is \((1,2),(-2,3)\) in axial coordinates. Each basis vector has length \(\sqrt7s\) for the norm \(s^2(i^2+ij+j^2)\), and their mutual angle is \(60^\circ\); their determinant is seven. The zero class is the deleted hole class (any initial deletion is reduced to this by translation and relabeling). At \(s=\sqrt3/2\), all open-tile interiors have diameter at most one, strictly less on any realized pair; different tiles of the same class are separated by at least \(\sqrt7s-1>1\). This is the familiar regular-hexagon seven-color construction, for instance [Coulson, *On the Chromatic Number of Plane Tilings*](https://doi.org/10.1017/S1446788700013574).

If the strict layer is proper, necessarily
\[
 \frac1{\sqrt7-1}\ \le s\ \le \frac{\sqrt3}{2}.
\]
The upper bound follows from the single-tile diameter. For the lower bound, inscribed open disks in two translates separated by a same-color center vector of norm \(D\) attain every distance in \((D-s,D+s)\) when \(D>s\). In any one retained color, the norms
\[
 s\sqrt 7\,k,\quad s\sqrt 7\sqrt{k^2+k+1}\quad(k=1,2,\ldots)
\]
occur, by taking multiples of one shortest vector and those multiples plus a second shortest vector at angle \(60^\circ\). Their successive gaps are strictly smaller than \(2s\). Indeed
\[
 \sqrt{k^2+k+1}-k \le \sqrt3-1<2/\sqrt7,
 \qquad (k+1)-\sqrt{k^2+k+1}<1/2<2/\sqrt7.
\]
For the first bound the derivative of \(\sqrt{x^2+x+1}-x\) is negative on \([1,\infty)\), since \((2x+1)^2<4(x^2+x+1)\); the strict numerical comparison follows by squaring. Therefore these open intervals cover \(((\sqrt7-1)s,\infty)\), so the unit distance violates propriety if strictly in that interval.

Consider two possibly unequally scaled/rotated standard templates; translate their deleted-hole centers to \(\Lambda_7^{(0)}\) and \(t+\Lambda_7^{(1)}\). Their sum \(\Gamma=\Lambda_7^{(0)}+\Lambda_7^{(1)}\) is invariant under \(60^\circ\) rotation. If \(\Gamma\) is nondiscrete, its closure contains an entire line, by taking integer multiples of small group elements tending to zero with convergent directions. The rotated line also belongs to the closure; it follows that the closure is the whole plane. Since both holes contain open positive-radius incircles, every offset \(t\) then produces strict hole overlap.

If \(\Gamma\) is discrete, choose a nonzero shortest vector \(g\). The lattice it generates with its \(60^\circ\) rotation has covering radius \(|g|/\sqrt3<|g|\). Subtracting a nearest such lattice element from any point of \(\Gamma\) leaves a group element shorter than \(g\), hence zero. Thus \(\Gamma\) is itself triangular, spacing \(h=|g|\). If \(m_i=[\Gamma:\Lambda_7^{(i)}]\), comparing equilateral lattice cell areas gives
\[
 m_i=7s_i^2/h^2.
\]
Since a shortest hole-lattice vector belongs to \(\Gamma\), \(m_i\) is a norm \(u^2+uv+v^2\) of some integer axial pair. It is either one or at least three, as these norms are \(0\) or \(1\bmod3\). If both \(m_i\ge3\), the sum of the two hole inradii is at least \(h\sqrt{3/7}>h/\sqrt3\), and a nearest lattice point to \(t\) again witnesses open hole overlap. If only one is one, the ratio of the larger \(s_i\) to the smaller is at least \(\sqrt3\); this is impossible from the bounds just proved, since the ratio is at most \((\sqrt3/2)(\sqrt7-1)<\sqrt3\). The only remaining case is \(m_0=m_1=1\): equal scale and the same hole-center lattice modulo offset.

For two copies with the same chirality obtained by an orientation-preserving pose change, this means a relative rotation by a multiple of \(60^\circ\). Such a rotation preserves the underlying base grid and permutes the six retained names. The possible reflected template with opposite chirality and coincident hole-center lattice is **not** identified with an unreflected translate here.

## 3. Aligned slide fails for every independent matching

Normalize now to maximal scale \(s=\sqrt3/2\). Suppose a translation \(t=d+w\), where \(d\) is an old-base lattice vector of nonzero residue \(k\), and first take \(w=0\). Each whole tile has two offered statuses constant on its interior. The layer cross-label matching is a bijection from the old residues other than \(0\) to the old residues other than \(k\). Its unique chain beginning at \(k\) terminates at \(0\) after \(m\le6\) steps. Indeed no repeated residues can lie on this chain, because \(k\) has no preimage and the matching is injective. Each residue difference is nonzero and is realized by exactly one of the six nearest center vectors \(s u\), with \(|u|=1\).

For every step substitute the exact unit vector \(u\) for the intended center step \(s u\). The accumulated relative error lives on a polygonal path of length \(m(1-s)\); every vertex of that path lies within distance \(m(1-s)/2\) of its arc-length midpoint. Translate the entire vertex sequence relative to the centers so this midpoint matches \(w/2\). Its positions are strictly inside both applicable hexagons at each step if
\[
 |w|+m(1-s)<s .
\]
This uses their containing incircles centered at relative positions \(0,w\). Therefore the directed path of §1 rules out the selector for every slide within \(|w|<7s-6>0.062\) of an aligned nonzero residue, uniformly over bijections of labels. At alignment to zero residue there are joint open holes instead. Small rotations at fixed finite witnesses cannot invalidate strict membership, but the covering test already excludes any nontrivial rotations of the same chiral pair.

## 4. All slides fail for identical matching at maximal scale

Give the two unreflected layers the identical six names in their own axial residues, so layer 0 old cell center \(\lambda\) has status \(\ell(\lambda)\) and layer 1 cell center \(\mu+t\) has status \(\ell(\mu)\). We now prove exclusion for **every** \(t\) in this subfamily. This is stronger than checking uniform overlap-cell selectors: the paths obstruct arbitrary choices within a cell.

In axial coordinates the strict hexagon is described by \(|2u+v|,|u+2v|,|v-u|<1\), and squared norm is \(\tfrac34(u^2+uv+v^2)\). For any old-base offset \(d\), set \(w=t-d\) and put \(Q_d=P_s^\circ\cap(P_s^\circ+w)\). A point of the form \(\lambda+p,\ p\in Q_d\) has layer-0 and -1 statuses \(\ell(\lambda)\), \(\ell(\lambda-d)\), respectively. In what follows we first allow arrows between equal statuses **including zero**. To convert any finite walk from a second-layer hole to a first-layer hole into a true obstruction, take its prefix ending at the first first-layer hole, then cut off everything before the last second-layer hole in that prefix. If the two holes are not disjoint coverage already fails; otherwise all remaining successive matches are nonzero (each source is outside first-layer holes and each target outside second-layer holes).

### A. Generic slides

Choose a nearest old-base center \(d\) to \(t\), so \(w=t-d\in P_s\). If the holes do not already overlap, \(k=\ell(d)\ne0\): otherwise the first and second hole centers differ by \(w\), and \(w\in P_s\subset\operatorname{int}(2P_s)\). Let \(\delta=s u\) be the unique nearest vector of residue \(k\). If \(w\) is in the **interior** of \(P_s\), we have
\[
 p_\pm=w/2\pm \tfrac14 J u\ \in Q_d
\]
where \(J\) is a quarter-turn. In fact \(P_s\) has side normals \(n\) along the three unoriented nearest center directions, and the simultaneous strict inequalities for both original hexagons reduce to
\[
 |w\mathbin{\cdot} n|+\tfrac12|Ju\mathbin{\cdot} n|<s .
\]
For the normal parallel to \(u\) the second term is zero, and for each other normal the second term is \(\sqrt3/4=s/2\), strictly below the complementary allowance. The same test still holds if \(w\) is on only one side of \(P_s\) and that side's normal is parallel to \(u\).

Start in an old center of residue \(k\), so an initial \(p_+\in Q_d\) is a strict second-layer hole. At every step advance the center by \(\delta\) and alternate relative positions \(p_+,p_-\). Physical steps \(\delta\pm\tfrac12 Ju\) are exactly unit. By the formula for \(Q_d\), the new layer-1 status equals the preceding layer-0 status (because the center step has residue \(k\)). After six steps the old center residue is zero, furnishing the directed contradiction.

### B. Slides on an old-base side

By a \(60^\circ\) rotation about the origin, take the nearest side normal along \(a\), so
\[
 t=d+w(\tau), \qquad w(\tau)=((1+\tau)/3,(1-2\tau)/3),\qquad 0\le \tau\le1 .
\]
Write \(o=\ell(d)\). For \(0<\tau<1\), the four offsets \(d,d+a,d+b,d+a-b\) all have \(t-\text{offset}\in\operatorname{int}(2P_s)\), by substitution into the three absolute-value tests above with right-hand side \(2\). Thus if any of their residues \(o,o+1,o+3,o-2\) is zero, there are open overlapped holes. Only \(o=1,3,5\) can survive. For \(o=1\) use \(Q_d\) since \(\delta=a\) is its nearest residue vector. For \(o=5\) use \(Q_{d+a}\) since \(\delta=-a\) is that chart's nearest residue vector. In both cases the sole tight normal is parallel to \(u\); the bounce from A applies.

For \(o=3\), first assume \(0\le\tau\le1/2\). Define \(\rho=(\sqrt{13}-3)/6\), so \(\rho^2+\rho=1/9\) and \(.100<\rho<.101\). Take an exact two-step relative return:
* start at chart \(Q_d\) and relative \(p\);
* make center step \(-a\), arriving at chart \(Q_{d+b}\) and relative \(p-(\rho,\rho)\);
* make center step \(b\), returning to chart \(Q_d\) and relative \(p\).

The two physical steps in axial coordinates are \((-1-\rho,-\rho)\) and \((\rho,1+\rho)\). They are unit because \(\tfrac34(1+3\rho+3\rho^2)=1\). The first step's center residue is \(6=\ell(d+b)\), the second's \(3=\ell(d)\), so the equal-status directed arcs hold. At \(\tau=0\) take \(p=(2/5,-1/6)\), and at \(\tau=1/2\) take \(p=(3/8,-3/8)\). In each case the four strict tests of belonging to \(P_s^\circ\) are for \(p,p-w,p-(\rho,\rho),p-(\rho,\rho)-w+b\). Substitution gives maximum absolute normal evaluations \(<.941\) for the first pose and \(<.881\) for the second using the displayed rational bounds on \(\rho\). In particular all memberships are strict. Interpolate \(p\) linearly for intermediate \(\tau\); every normal evaluation is affine in \(\tau\), hence the same requirements hold. The net center residue of the return is \(2\), nonzero. Start in residue \(3=\ell(d)\), and repeat the return until the old center residue first becomes zero after at most six returns. This is the desired path. For \(1/2\le\tau\le1\), invert the entire plane about zero: \(w(1-\tau)=a-w(\tau)\), and the new \(d'=-d-a\) still has residue \(3\). The inversion preserves the natural matching under a common sign change of the names.

### C. Slides at an old-base vertex

By rotation or inversion write \(t=d+(a+b)/3\), the \(\tau=0\) endpoint used above. The three offsets \(d,d+a,d+b\) give \(t-\text{offset}\in\operatorname{int}(2P_s)\), so coverage requires \(o\in\{1,2,3,5\}\). A \(120^\circ\) rotation sends \((a+b)/3\) to \((a+b)/3-a\) and acts on old residues by multiplication by two (its action on \(a,b\) is \(b-a,-a\)). It therefore transforms \(o\) to \(2o-1\), permuting \(2,3,5\) in one orbit. Those three are handled by B. For \(o=1\), use exactly the same chart pair \(Q_d,Q_{d+b}\), relative points \(p,p-(\rho,\rho)\) at \(\tau=0\), but take center increments \(-b,a\). The squared norms are unchanged, and the two increments have residues \(4=\ell(d+b)\), \(1=\ell(d)\) as required. The net residue is \(5\ne0\), furnishing the same finite-return proof. This covers every vertex phase.

The original interpretation is a fixed continuum selection problem, not an obstruction to unrestricted six colors or to arbitrary pairs of proper six partial layers. By strict finite witnesses and compactness of the offset torus, the all-slides natural-matching exclusion holds also for some per-template neighborhood of scales immediately below \(s=\sqrt3/2\), with the natural phases fixed in normalized axial coordinates. At offsets where overlap rather than a path witnesses failure, open hole overlap is itself stable. No explicit lower endpoint for that scale interval is asserted. Distant arbitrary independent matchings, the opposite chirality with coincident hole-center lattices, and nonhexagonal exact partial layers remain concrete alternatives. In any such route it is enough to find absence of *actual* forbidden directed paths, or to find a subset forward-invariant under all exact unit arcs and separating the two hole sets, not to solve a general mixed-clause geometry.



## 5. Every affine hue correspondence also fails

For the same unreflected grids at \(s=\sqrt3/2\), this all-slide exclusion holds for all six affine correspondences of the cyclic hues that preserve the deleted hue (after reducing both deletions to zero). For a nonidentity affine match write \(r\mapsto m r\bmod 7\), \(m\in\{2,3,4,5,6\}\), meaning the layer-0 status \(r\) matches the layer-1 original status \(m r\). Choose a nearest old center \(d\) to \(t\), so \(k=\ell(d)\ne0\) unless holes overlap; its offset \(w=t-d\) satisfies \(|w|\le1/2\), including on all exact base seams. A directed step within the common chart \(Q_d\) must take old residue \(r\) to \(T(r)=m r+k\). Start at \(k=T(0)\) and continue around the cycle of \(0\) up to its first return (at most six steps). Consecutive residue differences are \(m^j k\) for successive \(j=1,2,\ldots\).

Multiplication by \(3\) on residues corresponds to rotating the six nearest representative vectors by \(60^\circ\): the ordered vectors \(a,b,b-a,-a,-b,a-b\) have residues \(1,3,2,6,4,5\). Thus multiplication by \(m\ne1\) makes those center-step directions turn by one fixed nonzero multiple \(\theta\) of \(60^\circ\). Replace every center step \(s u\) by the exact unit step \(u\) as in §3. By summing the geometric progression of relative error vectors, all accumulated relative positions lie on a circle of radius
\[
 \frac{1-s}{|1-e^{i\theta}|}\le1-s.
\]
Translate the initial point within its cell to make this circle's center \(w/2\). Both incircle tests are then satisfied strictly since \((1-s)+|w|/2\le(1-s)+1/4<s/2\). We obtain a finite genuine unit walk from a strict second-layer hole to a strict first-layer hole. Thus every affine correspondence is excluded, including the identity handled in §4. Compactness over phases and over these finitely many matches implies there is also some common interval of slightly smaller scales with no selectors from them. Arbitrary nonaffine permutations of the six names are still not excluded for all offsets.

## 6. No hidden nonperiodic seven-tile labeling near this scale

The standard templates in §2 include **every** proper uniform-interior seven-color labeling of the regular hexagonal tiling at any scale \(1/2<s\le\sqrt3/2\), up to relabeling and the two chiralities. To see this, in the triangular graph of center-nearest-neighbor edges take the center and its six nearest neighbors. Any distinct pair of these seven centers has distance \(d_c\in[s,2s]\). Their open inscribed disks admit distance one: \(d_c-s\le s<1<2s\le d_c+s\). The seven tiles therefore use all seven labels, in every such neighborhood. Each class of centers is a 1-perfect code of the infinite triangular graph, namely every closed radius-one graph neighborhood meets it exactly once.

[Dejter, *Quasiperfect domination in triangular lattices*, Theorem 1 and Corollary 2](https://arxiv.org/abs/0903.3685) classify those codes: the two enantiomorphic translates of the standard triangular index-seven code partition. They are the cosets of \(\ker(i+3j)\) and its reflection \(\ker(i+5j)\) modulo \(7\) in our basis (both kernels give one representative in every closed triangular neighborhood, which also directly identifies their two patterns). Cosets from the two different chiralities necessarily meet, by solving the two independent linear equations modulo \(7\) for an axial pair. Thus all seven classes in one labeling are from the same chirality. In particular, in this scale range the §2 covering rigidity applies even when no periodicity or canonical tile coloring was assumed for the original full seven maps. A partial six grid not known to come from deleting a class of a proper uniform seven grid is a different problem.



## 7. Uniform local margin, nonperiodic perturbations, and unavoidable edits

Throughout this section the two unreflected templates have the same chirality, the same hole-center lattice modulo offset, maximal scale, and one of the six affine correspondences. They are translates in a common normalized hue basis. No uniform radius is asserted here for the mismatched holing lattices ruled out only by §2. The preceding affine-match exclusion gives one **uniform** placement statement in this family. For every \(t\) there is either a point in both holes or a strict forbidden directed path of at most twelve units, with every witness site at distance at least \(1/2000\) from the boundaries of its two designated tiles. Here are elementary explicit margins.

* On a base Voronoi side, take \(\tau\in[.01,.99]\) in the parameterization of §4B. For residues 1 and 5 the two nonaligned normals of \(w\) or \(w-a\) have absolute axial evaluations \(\tau,1-\tau\), each \(\le.99\). After taking the bounce positions, the margin in each relevant normalized normal inequality is at least \(.005\), or physical distance \(.005s/2> .002\). For \(o=0,6\) there is a translated hole with relative displacement in \(P_s\). For \(o=2,4\) the relevant displacement is \(w-a+b\) or \(w-b\), whose three absolute normal values are \(0,2-\tau,2-\tau\) or \(0,1+\tau,1+\tau\). In either case the midpoint of the two hole centers is inside both by normalized margin at least \(.005\), so again physical distance \(>.002\). For residue 3 the return proof gives normalized margin \(>.059\), hence physical distance \(>.025\).
* Within \(.01\) in \(\tau\) of a side endpoint, the physical shift from that endpoint has norm at most \(.005\) because the side length is \(1/2\). The endpoint witnesses in §4C either overlap open holes at a midpoint with original physical margin at least \(s/4\), or have the strict return margins \(>.025\); the same physical sites therefore retain margin \(>.020\). Thus every side offset has a witness with physical margin \(>.002\).
* Any slide within physical distance \(.001\) of a Voronoi seam inherits these witnesses with margin \(>.001\). At any other slide, the nearest offset \(w\) is at distance at least \(.001\) inside \(P_s\). For nonzero residue the two bounce points in §4A have margin at least half the inset, i.e. \(.0005\); for zero residue the two-hole midpoint has margin at least \(s/4\). For nonidentity affine correspondences, §5 already gives margin at least \(3s/2-5/4>.049\) whenever there is no two-hole witness.

By shifting the complete witness by the common hole-center lattice, its initial point can be brought within its covering radius \(\sqrt7/2<1.33\) of any prescribed site. All subsequent points on a walk stay within twelve of that initial point. Thus the certificate exists **in every radius-14 disk**, with room for unit-edge perturbations below. This applies to either layer independently perturbed by any homeomorphism whose displacement has sup norm less than \(\varepsilon=1/4000\), carrying labeled tiles and holes with it. Every original witness point, and every point of its open \(\varepsilon\)-neighborhood, stays in the indicated perturbed tile (apply the inverse homeomorphism). The unit witnesses themselves do not move. Thus purely nonperiodic or curvilinear changes are allowed; no assumptions on their new seams are needed. The same local conclusion holds if the perturbed statuses merely agree on the indicated inset parts of the original tiles; it does not require either perturbed layer to remain proper.

There is an explicit, albeit small, unavoidable edit-or-defect bound in each such disk \(B\). Let \(M\) be the area in \(B\) at which an arbitrary measurable six-coloring uses neither offered label, so that a joint hole necessarily contributes to \(M\). Let \(D=\int_B\int_{\{u\in S^1:x+u\in B\}}\mathbf 1_{\{c(x)=c(x+u)\}}\,d\sigma(u)\,dx\), where angular measure \(\sigma\) is normalized. Then
\[
 1\ \le\ \frac{208}{\pi\varepsilon^2}\,M+\frac{9216}{\varepsilon^3}\,D.
\]
If the witness is a joint hole, a ball of radius \(\varepsilon/4\) is listless, so already the first term exceeds one. Otherwise take a witness of \(1\le m\le12\) steps. Translate its root uniformly in a disk of radius \(\varepsilon/4\), and independently vary the angle of each unit step uniformly within \(\varepsilon/(4m)\) of its original angle. All new points remain within \(\varepsilon/2\) of the original sites and in \(B\), preserving all required statuses. Every resulting labeled walk has either a list violation or a monochromatic edge. The location of each randomized site has density bounded by \(16/(\pi\varepsilon^2)\), by conditioning on its step angles and using the root shift. A randomized edge's location-and-angle density relative to \(dx\,d\sigma\) is at most \(64m/\varepsilon^3\): its angle is independent of the preceding angles and of the root shift, has normalized density \(4\pi m/\varepsilon\), and the same location bound applies. A union bound over \(m+1\) sites and \(m\) edges gives the displayed inequality. In particular any proper weak six-coloring has \(M\ge\pi\varepsilon^2/208\) in **each** radius-14 disk in this architecture; a selector with no edits, if one attempted a noisy version, has \(D\ge\varepsilon^3/9216\). This is a statement about the specific partial layer geometry, not a lower bound on defect for general six maps.

