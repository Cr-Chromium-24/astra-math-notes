# A two-slot order obstruction for closed supports on a unit circle

> **Required:** Apply the [geometric correction in §3](plane6_two_slot_order_erratum.md) when reading this proof.

Working mathematical manuscript prepared with GPT-6.3 Astra Persistent; not peer reviewed. For broader context on local geometry in the Hadwiger–Nelson problem, see [Sokolov and Voronov on map-type colorings](https://arxiv.org/abs/2502.01958). Their hypotheses are different. The result below does not exclude six-coloring of the plane.

The statement is local. It does not require a finite partition, smooth boundaries, or a bound on the number of changes on a circle. A contact need not be attached to the center.

Let six pairwise disjoint open sets indexed by i,j,h,g,c,d have dense union in the plane, with each open set avoiding unit distance. Use their closures as supports, and call the set of labels supported at a point its list. Put \(e_s=(\cos s,\sin s)\) in degrees and \(\Gamma_p=p+S^1\). Two labels have a **contact edge at p** if every neighborhood of p contains a nondegenerate compact connected subset of their common support. A label is **active at p** if it belongs to the list at p and to an exact two-label list on an open arc of \(\Gamma_p\), with both labels supported at p. We also call this an active pair. A true direction \(\ell:s\) at p is a limiting secant direction \(e_s\) of the connected component of the closed \(\ell\) support containing p.

## Statement

Let \(C=0,\ f=e_{300}\) and let J be an open subinterval of \((0,60)\). Use the adjacent slots
\[
             w=e_s,\qquad T=e_{300+s}\qquad(s\in J).
\]
Assume the following:

1. At C there are true directions \(i:30,330\) and \(j:150,210\). On some nonempty open arc of \(\Gamma_C\), c,d are both present throughout.
2. For every \(s\in J\), the lists at \(w,T,w+f,T+f\) are contained in ijhg. Near each of \(w+f,T+f\) the closed g support lies on or inside \(\Gamma_f\).
3. At each of w,T, every active label has at least two contact neighbors there.

Then it is impossible for ij to be a contact edge at w for some parameter in J and a contact edge at T for another (or the same) parameter in J. Equivalently, if both such parameters exist under 1 and 2, some active label at one of the two slots has at most one contact neighbor there.

No condition on the angular order of the two parameters is imposed. A through ij arc on a slot supplies the requested contact edge at any of its interior parameters.

## 1. Basic tests

A genuine open point cannot be unit from a closed point of the same hue. The same rule holds at a singleton list: a neighborhood has only that hue and its original open points are dense there, so a unit pair with the closed hue would yield an original open unit pair by approximation and translation. Distances from a closed point of one hue to a connected subset of that hue cannot straddle one strictly, by genuine approximation of the point. In particular, a true direction at p strictly toward a unit neighbor q confines that hue near q on or inside \(\Gamma_p\); an away direction confines it on or outside. A hue through an open arc forbids that hue at any transverse unit neighbor of an interior point, by the same strict straddle. Through means present on the entire indicated arc, without excluding other labels.

An active pair at p cannot be a contact edge there. Indeed, in a small ball at an interior point of the exact two-label arc no other labels occur. A nondegenerate common continuum sufficiently close to p has two points whose unit circles pass through this ball. The circles are distinct; take a point of one circle in the ball off the other circle and perturb to get a strict straddle. This excludes both colors, a contradiction. Thus by hypothesis 3 the two slots have no active pair when their list has size at most three, and any two distinct active pairs at a four-slot are disjoint.

On any open arc the list is locally constant on a dense open subset, by finiteness and closedness. On an arc about p with lists contained in the list at p, no interval can carry all the central labels: a small punctured ray from p perpendicular to an interior radius strictly straddles against the arc, excluding every label. If p has four labels, a constant central triple on an open arc is also impossible whenever the omitted fourth label has a unit witness (a unit neighbor retaining it). Indeed for an interior arc point v the circle \(\Gamma_v\) near p, except at p, has none of those three labels by transverse incidence. Thus the fourth label is through there, including at p. Choose v so that this short arc is transverse to the given witness, a contradiction.

## 2. The two full lists cannot be adjacent here

Fix a parameter and name the two slots A,B in either order. At B one side of \(\Gamma_A\) near B is interior to C's disk and so lacks j; the other is exterior and lacks i. Here and below these exclusions are on short punctured arms, by hypothesis 1. On \(\Gamma_A\) near \(A+f\) toward 30, g is absent: this arm leaves f's disk since \(e_{30}\cdot A>0\). Thus this last arm has only i,j,h.

Suppose both A and B have list ijhg. All four labels have unit witnesses at both. The tests of §1 therefore give an active pair at A among ij,ih,jh from the arm at \(A+f\). On each punctured arm near B, generically there is also an active pair at A. If the first pair is ij, both arms here must carry hg by disjointness and the i or j exclusion. If it is ih, the interior arm must carry ih and the exterior arm jg; if jh, the interior arm must carry ig and the exterior arm jh. In all three cases A has two active pairs partitioning ijhg. Applying the same reasoning to B gives a partition there too.

The two partitions must agree. Indeed translate A and B simultaneously by unit vectors v in the cd arc at C. Avoid the finite parallel directions, and choose v generic for the two translated rim lists. Neither translated slot admits c,d since its unit neighbor v is transverse to the cd arc. Hence each translated list is an active pair of the respective original slot, by §1. The two pairs must be disjoint, since the two translated points are transverse unit neighbors on the respective open arcs. Two different partitions of four labels into pairs admit no such disjoint choices.

But at least one active pair of A occurs on an arc on \(\Gamma_A\) accumulating at B, so is a contact edge at B, incompatible with the same partition there. This proves the assertion.

## 3. Neither slot can carry all four labels

Suppose the list at A is ijhg. If either h or g were absent at B, the two tests at B would force two overlapping active pairs: the remaining one of h,g together with i on the interior arm and j on the exterior arm. If both were absent even a singleton-or-empty arm would be impossible. Thus B has h,g. By §2 it lacks i or j, so one of the arms admits only h,g, activating hg at A.

On \(\Gamma_A\) at B, **both** punctured arms must now carry hg: on each, at least one of i,j is forbidden by C, and a constant triple of central labels there would omit i or j, witnessed at C. Thus h,g are through at B. They are absent at \(B+f\) by transverse incidence, since \(B-A=\pm e_{300+s}\) is not parallel to f. Meanwhile on the arm at \(A+f\) toward 30, a constant triple ijh is impossible by the g witness B. Consequently ij must activate by disjointness. More precisely both i,j are through on this arm by density and closedness.

This leaves only i,j near \(B+f\), whereas the actual directions \(i,j:30\) at \(A+f\) have the same strict sign toward \(B+f\):
\[
                  e_{30}\cdot(B-A)=\pm\sin s\ne0 .
\]
Both hues are therefore confined to the same closed side of \(\Gamma_{A+f}\), leaving the opposite side uncovered. This contradicts the full list at A.

Two consequences follow:
* An ij contact edge at A excludes h at A. Otherwise A has list ijh and the entire test at \(A+f\) toward 30 uses only these central labels, impossible by §1.
* A and B cannot both retain h,g. Otherwise B lacks i or j and the corresponding arm of \(\Gamma_A\) near B has only h,g, activating hg at A despite its list having size at most three.

## 4. A closed partition of the interval

Consider the following two relatively closed sets in J:
\[
\begin{array}{ll}
 U:& ij\text{ is a contact edge at }T\quad\text{or}\quad h\text{ occurs at }w,\ g\text{ at }T;\\
 V:& ij\text{ is a contact edge at }w\quad\text{or}\quad g\text{ occurs at }w,\ h\text{ at }T.
\end{array}
\]
Contact-edge loci are closed directly by their definition, and the other tests use closed supports. These sets cover J: on the dense open set of locally constant lists at both slots, the two lists are disjoint by transverse incidence. If either lacks both h,g, it has both i,j, since a singleton is impossible against C, and supplies the contact edge. Otherwise the two lists use opposite choices of h,g.

They are disjoint. The cross cases and the simultaneous h,g case are excluded by §3. If ij were an edge at both slots, both would lack h by §3. One list would be a subset of the other (both contain ij and lie in ijg). On the unit circle about the site with the larger list, near the other site, only central labels could occur, impossible at size at most three by §1.

Connectedness now proves the assertion.