# Horizontal two-version patch obstruction: an exact directed unit-path pump in the Pritikin heptagon scaffold

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is an obstruction for a continuum of actual geometric two-version patching attempts, not for arbitrary six-colorings. With the specific partial six-coloring below, no proper six-coloring of even a dense open subset of the plane can be obtained by pointwise selecting one of the available colors from that partial coloring and its same-label horizontal translate by t, for 0 < |t| ≤ 0.866. In fact, when |t| ≥ 0.028 the failure has an explicit finite directed unit-step witness, whose number of steps is at most 212. The witness can be longer than shallow search than a shallow overlay graph search suggests. This excludes a substantial natural continuous family of binary repairs, not nonhorizontal translates, relative hue permutations, >0.866 residual translations, a third version, or unrestricted recoding.

Credit the old heptagon-with-holes scaffold to Pritikin (D. Pritikin, *All unit-distance graphs of order 6197 are 6-colorable*, JCTB 73 (1998), 159–163, DOI 10.1006/jctb.1998.1819). The particular rational variant, previously used in this project's finite-circle results, appears in five-arbitrary-concentric-circles.md and the whole-tile rigidity/repair-cost manuscript. The binary implication principle is elementary; the new contribution of this note is the exact geometric pump over an entire nontrivial continuous translation interval.

## 1. Binary selection and witnesses

Let c0 and c1 be proper partial k-colorings of a unit-distance graph, with domains V0,V1. For a desired domain D within their union, one chooses Boolean state s(p)=0 or 1 for each p∈D, subject to availability (the selection c_s(p)(p) must exist). When both versions give the same color either choice is harmless. Points of D outside V0 are forced to state 1; those outside V1 are forced to state 0. Define a directed arc p→q whenever p,q∈D, the versions c1(p),c0(q) both exist, |p−q|=1 and c1(p)=c0(q). Every such arc forces s(p)=1 ⇒ s(q)=1. Same-version edges are already proper, so these implications plus availability are exactly the constraints for a pointwise binary patch. Consequently the patch exists iff there is no directed path from a forced-1 point to a forced-0 point. To prove sufficiency, assign state 1 to all vertices reachable by a finite directed path from the forced-1 set, and state 0 to the others. This works for infinite graphs too, without a finite closure assumption.

For exclusion, it suffices to give a finite unit-step path whose source lies strictly inside an open hole of c0 and inside a tile interior of c1, whose end lies strictly inside an open hole of c1 and inside a tile interior of c0, and whose successive arc equalities hold in tile interiors. Such a witness rules out any proper binary selection on a dense OPEN D ⊂ R², as well as on the full plane: translate the entire finite path simultaneously by a sufficiently small vector (all the strict memberships persist), choosing the vector in the finite intersection of the translated copies of D. This intersection is dense open and meets the small ball. The unit distances persist. The same robustness rules out weak measurable binary selections on a full-measure D. Explicitly, for a weak proper coloring with measurable color classes A_i and zero angular unit-conflict energy, the Lebesgue density-one core of each A_i has no two points at unit distance: this is the project's density-core upgrade (equivalently, every fixed unit displacement has a null conflict set by continuity of translated-measure correlations and the almost-everywhere angular hypothesis). Remove all non-density-one points, a null set, to obtain a pointwise proper coloring on a full-measure domain; the common small translation of the finite path may be chosen to meet that domain at every vertex. In the alternate definition of weak proper coloring already requiring every fixed unit displacement to have a null conflict set, directly avoid the finitely many translated null exceptions. No assertion for arbitrary dense nonopen subsets is necessary.

A finite polygonal overlay graph using an arc whenever some pair of points in the two cells realizes unit distance is a safe overapproximation for proving existence by no-path, but a path in that graph alone is not a witness: two arcs incident with an intermediate cell may use incompatible points. The construction below avoids that problem by giving actual coordinates.

## 2. Rational stencil and phase

All decimal constants in this manuscript are exact rationals. Set X=.922, Y=.50002, Z=.049, R=.014 and W=2X=1.844. Start with the closed convex polygon P having vertices

 (R,0), (X−Z,0), (X+Z,Y/2), (X−Z,Y), (R,Y), (0,Y−R), (0,R).

Let Q be its reflection in x=X followed by the translation (0,Y/2). For k,j∈Z, place P_(k,j)=P+(kW,(j+k/2)Y) and Q_(k,j)=Q+(kW,(j+k/2)Y). The two uncut pentagon stacks cover their slab and complementary-cut corners leave open diamond holes centered on the lattice L={(kW,(j+k/2)Y)}. A hole centered at l contains every point l+(x,y) with |x|+|y|<R; none lies in a tile. (The boundary of each hole may be omitted.) Use P-label (j−k) mod 3 and Q-label 3+((j−k) mod 3), with labels 0 to 5. The stencil is proper on tile interiors: each single tile has diameter <1, and distinct tiles of the same hue have separation >1. These strict inequalities are proved/replayed in the previous stencil and tile-rigidity manuscripts. Here only strict interior membership of the witness points matters; arbitrary consistent boundary treatment is allowed.

Write c0 for the old coloring; c1(p)=c0(p−(t,0)) on the corresponding translated domain. Relative label permutation is the IDENTITY throughout. Each lattice translation by (kW,(j+k/2)Y) shifts BOTH P and Q label indices by j−k modulo 3. Therefore it applies the same permutation to the labels of c0 and c1, preserving every directed implication. In particular the vector l=(-W,Y/2) is a lattice vector with k=-1,j=1; the shifts of the two palette indices are both +2 modulo 3. This covariance is used below; no pointwise color periodicity of a single fundamental cell is assumed.

For coordinates in slab k=-1, set x'=x+W and y'=y+Y/2. For 0<y'<Y the complementary uncut boundary between P and Q is the broken line x'=g(y')=X−Z+(4Z/Y)·min(y',Y−y'). The row P_(-1,0) is the portion to the left of this line, with the two small corner cuts at x'=0, y'=0,Y. The row Q_(-1,-1) lies to its right for 0<y'<Y/2, and extends in y' from −Y/2 to Y/2; its outer edge near x'=W is cut only at the top/bottom row corners. In particular, for 0<y'<Y/2, we may prove Q_(-1,-1) interior membership by g(y')<x'<W together with strict avoidance of the corresponding two corner cuts. Its label is 3; P_(-1,0) has label 1.

## 3. The exact two-unit-step displacement

Set δ=.008, η=.001 and define d=(-W+δ,Y/2)=(-1.836,.25001). Let

 λ = sqrt(1/|d|²−1/4), v = d/2 + λ(-d_y,d_x).

Since 0<|d|<2, λ is real and positive. The two vectors v and d−v have exact length 1 by orthogonality of the perpendicular vector and d:

 |v|² = |d|²/4 + λ²|d|² = 1,
 |d−v|² = |d|²/4 + λ²|d|² = 1.

The only nonrational coordinates in the proof have the following strict rational enclosure:

  −.969 < v_x < −.968,   −.248 < v_y < −.247.                     (1)

For an exact check, write U=100000 and S=183600²+25001²=34334010001. Then λ²=(4U²−S)/(4S). Its strict positive bounds .2031 < λ < .20315 follow by cross multiplication; the integer differences
 (4U²−S)·10000² − 4S·2031² = 93190989060156 > 0,
 4S·20315² − (4U²−S)·100000² = 18577284219796900 > 0
 verify both signs. Substitution v_x=−.918−.25001λ and v_y=.125005−1.836λ proves (1); in particular v_y>.125005−1.836·.20315=−.2479784>−.248. Hence W+v_x∈(.875,.876).

## 4. The pump, with every membership checked

By symmetry it suffices to take positive t. For any .028 ≤ t ≤ .866, choose a so that

 .005 < a,    t−a > .013.                                      (2)

In the actual path a will start in (.005,.007). Conditions (2) imply a<t−.013≤.853. Define p=(a,−η), q=p+v, r=p+d. The goal is p→q→r, a directed unit path.

(i) c1(p)=3. Indeed p−(t,0)=(a−t,−.001) lies in Q_(-1,-1). In slab local coordinates those are x'=W+a−t, y'=Y/2−.001=.24901. By (2) and t≤.866,
 x'>1.844+.005−.866=.983 > X+Z=.971≥g(y'),
 and x'<W−.013<W. Its y' lies strictly within the Q row, near the top endpoint y'=Y/2. The cut corner at that right endpoint is avoided because W−x'>.013 and Y/2−y'=.001, whose sum is >.014=R. The opposite Q corner is far away. Thus the membership is strict.

(ii) c0(q)=3. In slab k=-1, q has local x'=a+W+v_x∈(a+.875,a+.876), and y'=−.001+v_y+Y/2∈(.00101,.00201). Consequently g(y')<.873+(.196/.50002)·.00201<.874. The local x' lies strictly between .880 and .853+.876=1.729, and therefore between g(y') and W−R. It is interior to Q_(-1,-1), away from its outer corner cuts. This is the same hue 3 as c1(p).

(iii) c1(q)=1. The translated-back point q−(t,0) is in the same slab k=-1, with the same local y'∈(.00101,.00201). Its local horizontal coordinate is strictly between .005+.875−.866=.014 and .876−.013=.863. In particular it is strictly right of x'=R and left of the minimum P right boundary X−Z=.873, hence is interior to P_(-1,0), with hue 1.

(iv) c0(r)=1. The point r has x=-W+(a+δ), y=Y/2−η. In slab k=-1 its local coordinates are x'=a+.008, y'=Y−.001. Here .013<x'<.861<X−Z=.873, all inequalities strict by (2) and t≤.866. The upper corner cut of P_(-1,0) is avoided since x'+.001>.014. The point is interior to P_(-1,0), with hue 1.

By Section 3 these two steps have exactly unit length, and (i)–(iv) prove p→q→r. Note that no assumption about c0(p) is needed for the outgoing implication and no assumption about c1(r) is needed for the incoming implication. Finally r=(a+δ,−η)+l with l=(-W,Y/2). By lattice covariance, the identical implications can be repeated with a replaced by a+δ after translating the entire next pump by l. Successive copies continue along a single exact geometric directed path.

## 5. Termination in the translated hole

For .028 ≤ t ≤ .866, choose a_0∈(.005,.007) avoiding t−.013−mδ for all nonnegative integers m. (Only finitely many excluded numbers intersect this interval.) The initial p_0=(a_0,−.001) is strictly interior to the old open diamond hole, since a_0+.001<.008<R. Also t−a_0>.021>.013, so (i) proves that the source belongs to the translated Q interior and is forced state 1.

Let a_i=a_0+iδ. Choose m≥1 minimal with t−a_m<.013. All previous differences t−a_i are strictly >.013 (no equality by the choice of a_0); thus every pump through i=m−1 is valid by Section 4, including its strict old tile endpoint. The final difference satisfies .005<t−a_m<.013, because one pump subtracts exactly .008 from the preceding difference >.013. The final point p_m=(a_m,−.001)+m l lies strictly interior to the translated hole centered at (t,0)+m l:
 |a_m−t|+η < .013+.001=R.
 It is also in a strict old tile interior by part (iv) of the last pump. It is therefore forced state 0. The directed path from p_0 to p_m is a contradiction.

This covers the endpoints t=.028 and t=.866 without relying on any hole/tile boundary memberships. For the maximum t, t−a_0−.013<.848=106δ, so m≤106 and the witness has at most 212 unit edges. The strict memberships are preserved by simultaneous sufficiently small translations of its finitely many points, proving the dense-open and full-measure weak variants stated in Section 1 without any assumptions on the geometry of the selected patches.

For 0<t<.028=2R, the two open diamond holes centered at (0,0) and (t,0) intersect in a nonempty open set, so neither of the two versions is available there. No patch can have dense domain. Finally, if a patch existed for a negative t, shifting it horizontally by −t and interchanging the two version names would give a patch for positive −t with the same original labels (the two translated partial-coloring domains are exactly the same pair after this change). Thus all 0<|t|≤.866 are excluded.

## 6. Scope

A binary geometric repair had been attractive because all cross-version constraints are just directed implications; a no-path certificate would have produced a global six-coloring, not merely a patch of one hole. The present exact pump explains why the extremely natural strategy of translating a second identically labeled scaffold a short horizontal distance is doomed, even with completely irregular pointwise choices. In exploratory finite overlay graphs very short abstract paths were ubiquitous but not sound impossibility certificates; here every edge is realized by the explicitly given unit vectors, with strict margins. No result is claimed for relative label permutations, oblique or rotated copies, more than two versions, redesigned tiles or topology, or general six-colorings. The entire plane six-versus-seven problem remains open.