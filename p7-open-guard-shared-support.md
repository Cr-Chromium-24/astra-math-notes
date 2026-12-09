# Open P7 guards have totally disconnected common support

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. Assume the [P7 guard-opening theorem](p7-open-guard-phases.md): fine phases \(3,4\) have disjoint open representatives \(O_3,O_4\). Write \(H_i=\overline{O_i}\), their essential supports. Then \(H_3\cap H_4\) is totally disconnected. More generally a connected Borel subset \(C\) of either guard support meets the other in zero \(\mathcal H^1\) measure. No BV, boundary length, direct-transition or priority hypothesis is used. This does not force a critical locus or exclude P7.

## 1. Guard-free arcs about open roots

Consider any weak measurable palette coloring with a bipartite link at label \(a\) after deleting \(b\). If an open ball about \(y\) is a.e. phase \(a\), no open neighborhood of a shell arc of width \(>2\pi/3\) about \(y\) can be a.e. free of \(b\). (The older density-one-root version has threshold \(>\pi\) and a different proof.)

Indeed take an open angular interval \(I\) of the asserted width in the guard-free neighborhood. With \(\kappa=\pi/3\), every \(t\in I\) has a neighbor \(t+\kappa\) or \(t-\kappa\) in \(I\). Let \(p,q\) be the two shell sites, and \(e=q-p\). Choose small guard-free balls around \(p,q\). For a forward chord near \(p,q\), one fixed choice of equilateral apex is close to \(y\), hence within the pure root ball if the perturbation is small enough. Reverse chords take the other orientation. Choose two distinct nonparallel unit vectors \(e_1,e_2\) sufficiently close to \(e\). The four-step return template \(e_1,-e_1,e_2,-e_2\) has its peripheral sites in the selected balls and its apices in the pure ball. This persists in an open pose neighborhood.

Let \(P\) be the start and let the four independent angles give step vectors \(u(\theta_1),-u(\theta_2),u(\theta_3),-u(\theta_4)\). The derivatives of endpoint displacement in \(\theta_2,\theta_4\) at the template are \(-Je_1,-Je_2\), independent. Thus \((P,\theta_1,\theta_2,\theta_3,\theta_4)\mapsto(P,P_{\rm end},\theta_1,\theta_3)\) is a local diffeomorphism. Its image contains a product of two equal small balls around \(p\) and two nonempty angular intervals. For each edge, holding the other three angles fixed gives nonsingular pose coordinates: its anchor is a translate of \(P\) at fixed \(\theta_j\), with orientation \(\theta_j\) up to a constant. The weak pose and local phase conditions therefore hold on product-a.e. parameter choice. Each peripheral edge connects opposite sides of the pruned link and four steps give same-side start and endpoint. Change variables and apply Fubini in the product above. A.e. independent pair of endpoints in the common ball is same-side, so one side fills that ball a.e.

Each shell site in \(I\) has such a ball. The selected side is locally constant along \(I\): nearby sites inside a previous ball have new balls intersecting it in positive area. Hence the entire arc has the same locally selected side. Two slots \(t,t+\kappa\) inside \(I\) form a unit chord; sufficiently small common translations and rotations keep the peripheral sites in their assigned balls and keep their apex in the pure root ball. A generic such pose is a forbidden same-side edge, contradiction.

## 2. Exact support shadows and guard-ball buffer

For an open representative \(O_b\), a site of \(O_b\) and a site of \(H_b=\overline{O_b}\) cannot be at unit distance. Weak exclusion is valid for each fixed unit direction: the integral of pair overlap on any bounded ball is continuous in that direction by local \(L^1\) translation continuity, and zero for almost every direction. A translate of a sufficiently small neighborhood of the support endpoint into the open endpoint would violate this, since each neighborhood of the support point has positive \(b\)-area.

For a connected \(C\subseteq H_b\), the open strict straddle set
\[
 \Delta(C)=\{z:\exists p,q\in C,\ |z-p|<1<|z-q|\}
\]
does not meet \(O_b\). The continuous distance image of \(C\) gives a source at unit distance from every \(z\in\Delta(C)\), even if \(C\) has infinite length. Thus the open set \(\Delta(C)\) is a.e. guard-free.

Moreover assume §1 and that \(A_a\) also has an open representative. For any \(B(p,r)\subseteq O_b\) with \(0<r\le1/40\), its closed dilation \(\overline B(p,11r/10)\) misses \(H_a\). At \(y\) in that dilation with \(d=|y-p|\), take one compact arc where \(|u\cdot(y-p)|\le (7/8)d\), using any axis for \(d=0\). Its width is \(2\arcsin(7/8)>2\pi/3\). Throughout the arc,
\[
 \big|\,|y+u-p|^2-1\,\big|\le (77/40)r+(121/100)r^2<2r-r^2.
\]
Thus \(1-r<|y+u-p|<1+r\), so each shell point is in the open unit shadow of \(B(p,r)\), which misses \(O_b\). The strict inequalities persist on this whole compact arc when \(y\) is slightly moved. By §1 no open \(a\) root occurs nearby, proving the closed dilation bound.

## 3. Connected guard supports meet in zero length

Assume the bipartite hypothesis and both phases open. Let \(C\subseteq H_b\) be connected and Borel and let \(D=C\cap H_a\). For each \(x\in D\), choose any unit approach direction \(v_x\) of a sequence \(y_n\in O_a\) tending to \(x\). Such points cannot equal \(x\), since the two open representatives are disjoint and \(x\in H_b\). Then for all \(q\in C\setminus\{x\}\),
\[
 \angle(v_x,q-x)\ge\pi/3.
\]
Otherwise the halfcircles \(u\cdot v_x<0,\ u\cdot(q-x)<0\) intersect in an open arc of width \(>2\pi/3\). Choose a compact subarc still that wide. On it \(x\) is strictly near to \(y_n+u\) for large \(n\), by expanding \(1+2u\cdot(y_n-x)+|y_n-x|^2\). And \(q\) is strictly far, already with a uniform margin at \(x+u\). Therefore this compact arc about \(y_n\) is in the open guard-free \(\Delta(C)\), contradicting §1.

Cover directions by finitely many angular caps of radius \(\eta<\pi/6\) with axes \(v_j\). On the points of \(D\) with a selected \(v_x\) in the same cap, apply the exclusion to a pair in both orders. Thus its displacement and negative make angle \(\ge\pi/3-\eta\) with \(v_j\). Projection onto \(v_j^\perp\) is injective there and the other coordinate is a Lipschitz function with constant \(\cot(\pi/3-\eta)\). Extend each partial graph to a full Lipschitz graph. The classes need not be measurable: the finitely many full closed graphs cover Borel \(D\).

If \(D\) has positive length, one graph has a nonzero-speed differentiability point \(x\in D\) at a density parameter of its preimage of \(D\). Then \(D\) has sequences approaching \(x\) in the two opposite tangent directions. Every nonnormal direction \(u\) has near and far witnesses in these sequences, by the quadratic distance expansion with nonzero linear term. A compact angular arc of width strictly between \(2\pi/3\) and \(\pi\) in a nonnormal semicircle thus lies in \(\Delta(C)\) at \(x\), and remains there when the center is moved sufficiently little. Since \(x\in H_a\), some such nearby center is open phase \(a\), contradicting §1. Hence \(\mathcal H^1(D)=0\).

In P7 the two pruned links are the bipartite cycles
\[
 L_3\setminus4=\{12,16,25,56\},\qquad
 L_4\setminus3=\{12,15,26,56\}.
\]
The proof applies in both orders. If the closed intersection \(H_3\cap H_4\) contained a nonsingleton connected set, its planar closure would be a closed connected subset of both supports of positive length (distance from one point projects it onto a nontrivial interval). This contradicts the length result. In particular this excludes any actual shared support arc even if it contains no direct-transition or two-density points. The angular-cone rectification in this section was independently suggested by the Boundary lane.

## 4. All-support opposing contact coverage

For any \(x\in H_a\), the closed angular set \(D_b(x)=\{u\in S^1:x+u\in H_b\}\) meets every arc of width \(>2\pi/3\). Otherwise take a slightly smaller compact arc. It and all nearby translates lie outside \(H_b\); a nearby open \(a\)-root contradicts §1. Thus every direction is within angle at most \(\pi/3\) of an opposite-support contact. Equivalently the convex hull of the opposite-label unit support neighbors contains \(\overline B(x,1/2)\). This is about support, not positive angular area or actual labels at exceptional roots.

In P7 it holds in both orders, and both guard supports are consequently 1-dense. From any nonempty guard support, steer toward a target \(z\) by alternating these contacts. If current distance to \(z\) is \(d>1\), one may take the next distance \(d'\) with \(d'^2\le d^2-d+1\). For \(0\le d\le1\), the same estimate stays at most 1 (at zero take any contact). Thus after reaching the closed unit ball one more step obtains the other support inside it. Otherwise distances decrease to 1 and subsequences of each parity have support limits within 1 of \(z\). No lower bound on the angular mass or on the radius of open-pure root neighborhoods is asserted.

The abstract contact conclusion alone cannot give a universal covering radius strictly below 1. In a honeycomb vertex lattice, put congruent open disks of sufficiently small radius \(r>0\) at each of the two alternating triangular sublattices. Each of three exact unit translation directions at angles \(2\pi/3\) apart maps the disks of one class into disks of the other, including closed supports. Same-class distances between distinct disks are at least \(\sqrt3-2r>1\), and within a disk at most \(2r<1\). The two supports are disjoint and each has covering radius exactly \(1-r\), since its triangular lattice has side \(\sqrt3\). These are abstract support sets, not a six-coloring or a P7 fixture.

## 5. Residual support is mandatory at every common-support point

Take the maximal open representatives \(O_i\), the union of all balls
a.e. filled by phase \(i\); they still agree with their phase up to
null sets by a countable-cover argument. In P7, \(H_3\cap H_4\) is
contained in the essential support of the other four phases. For if a
ball \(U\) about such a point \(x\) were a.e. filled by phases \(3,4\),
then \(O_3\cap U=U\setminus H_4\). The reverse inclusion follows by
taking a small ball that excludes \(A_4\) and lies in \(U\); the
forward inclusion follows from disjoint open representatives. Pick
\(p\in O_3\) arbitrarily close to \(x\), so \(0<d=\operatorname{dist}
(p,H_4)\le|p-x|\) is at most \(1/40\) and the closed \(11d/10\)-ball
about \(p\) lies in \(U\). Then \(B(p,d)\subset O_3\); its enlarged
closed ball must miss \(H_4\) by §2, but contains a nearest \(H_4\)
point, contradiction. In particular any connected open set a.e.
filled by guards uses only one of the two guards: it is a union of
their disjoint open interiors by the just-proved conclusion and
full guard-union support. This does not quantitatively lower-bound
the residual fraction at a common-support point.

A second limit is explicit: each support has only countably many
connected components meeting its open phase (each contains a distinct
maximal connected component of that open phase, which is an open
subset of the plane). Sections of \(H_3\cap H_4\) along these
countably many closed components have zero length by §3. A
positive-length remainder, if present, would thus lie in components
of both supports which contain no open points of their respective
phase. The theorem does not exclude such accumulation components.

