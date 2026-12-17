# Eligible private sites from a sourced binary wall

Working mathematical manuscript. Hand proof, not peer reviewed.

Assume (T3),(R) and the ordinary sample of [radial reflection](three-shared-radial-reflection.md). A four-site \(W\) is **eligible** if, naming \(S(W)=ijcd\) with sole activation \(ij\),

* \(cd\) is nonrobust at \(W\);
* \(W\) has two distinct incoming neighbors: these are sites with list \(cdhg\) and sole activation \(cd\), where \(h,g\) are the two exterior labels of \(W\);
* both \(i,j\) have nontrivial closed components through \(W\).

Here incoming refers to the direction from a site activating the shared pair of an edge to one activating its private pair. Use \(J\) for positive quarter-turn, \(R_\theta\) for rotation by \(\theta\) degrees and \(e_\theta\) for the corresponding unit vector.

A **sourced wall** for the present result is a compact set \(B\subset F_c\cup F_d\) with origin \(O\) as follows.

* \(D=B\cap F_c\cap F_d\) meets all three hypotheses of radial reflection §2, including nonemptiness.
* At any \(w\in D\), each of the closed half-planes bounded by the line \(Ow\) contains a continuum of \(B\) with points at distances strictly below and above one from \(w\), meeting \(\Gamma_w\) only off the line.

**Claim.** Given such a wall, an eligible site exists. More precisely every private site \(w\) of \(D\) is eligible. Every eligible site, whether obtained from a wall or not, has only four-site high neighbors sharing exactly two labels with it.

The existence of a wall itself is **not** assumed as a sample property or proved here.

## 1. Pairs of incoming neighbors

At a four-site \(w\) with sole activation \(ij\) and nonrobust \(cd\), take any finite collection of distinct incoming neighbors \(z_r=w+n_r\), with at least two. The directions have distinct projective bearings in an interval of length strictly below 60 degrees. We verify the substitutions for [the private-arm argument, §1](two-shared-wall-arms.md).

The two common unit neighbors on each edge are low by [the triangle exclusions](three-shared-five-triangle.md), so [the local pure test](three-shared-local-pure.md) applies. The tips \(w+R_{\pm60}n_r\) carry \(ij\) and are approached by exact \(ij\) intervals on \(\Gamma_w\). At interior radii of these intervals opposite tangent sectors carry opposite letters \(c,d\) by [signed band, §1](binary-wall-signed-band.md). Thus one of \(c,d\) has both limiting component directions \(R_{30}n_r,R_{-30}n_r\), and the other has both negatives. Indeed at all sufficiently close choices of the two radii the tangents pointing toward \(z_r\) must give the same label: if not, one of the labels has actual arms both toward and away from its witness \(z_r\). Pass to limits in the components through \(w\). Toward each \(z_s\) those two limiting directions therefore have a common weak sign, giving projective distance at most 60 degrees.

Actual separations of 60 are excluded by the triangle test. At separation 120, a rotation of \(n_r\) by 60 or \(-60\) gives \(-n_s\). The \(ij\) intervals at that limit radius translate to \(cd\) intervals on \(\Gamma_{z_s}\) approaching \(w\) by the local pure test §1, contrary to (R). At separation 180, the same translation from \(R_{60}n_r\) gives \(cd\) at a common neighbor of \(w,z_s\) already carrying \(ij\), impossible by low order. Thus the projective bearings are distinct and pairwise closer than 60. Lift them within 60 on either side of one of them. The span, being below 120, must then be below 60. Write \(n_r=\epsilon_r e_{\phi_r}\) for these lifts with \(\epsilon_r=\pm1\).

All four labels already have multiple witnesses at \(w\): use the incoming neighbors for \(cd\), and the activation for \(ij\). This excludes every high neighbor sharing three labels by radial reflection §1, proving the last assertion of the claim.

## 2. A finite selection suffices

By radial reflection §2 a private \(w\) exists and all its neighbors in \(D\) are incoming. At \(w\) renamed as above, on each open side of \(Ow\) select an inward-restricting neighbor and an outward-restricting neighbor by [signed band, §2](binary-wall-signed-band.md), with either selection allowed to coincide on the same side. Indeed §1 there pins all nearby planar doubles at every unit double of either crossing. For every planar double sufficiently near \(w\), its distance to an inward-restricting neighbor is at most one and to an outward-restricting one at least one. Apply §1 above to just this finite collection.

On either open side, all selected \(\epsilon_r\) are the same. This is the annular calculation in [the private-arm argument, §1](two-shared-wall-arms.md), using only the radii in \([1,2]\) about the **same** \(O\): two unit steps from radius \(\rho\) to this annulus on the same open side make angles to the outward radial direction with cosines in
\[
                  [-\rho/2,(3-\rho^2)/(2\rho)] .
\]
As calculated there, these angles in \((0,180)\) differ by less than 120 degrees; unequal signs would give separation above 120.

Choose an interior \(ij\) activation radius \(a\) sufficiently near \(R_{60}n_1\) that \(a\cdot Je_{\phi_r}\) has one strict sign throughout the collection. No limiting direction of \(i\) or \(j\) at \(w\) has zero projection on \(a\), by strict bracketing with two nearby points of the activation interval. All directions coming from one component through \(w\) have the same strict sign by nonstraddling. If both labels have nontrivial components, their signs are opposite: near \(w+a\) each label is confined to the corresponding closed radial side of \(\Gamma_w\) by the strict comparison, and together they cover a planar neighborhood.

Suppose at least one of the private labels lacks such a component. Choose \(\sigma=\pm1\) so that \(\sigma Je_{\phi_r}\) has projection on \(a\) opposite to the sign of the other label's component, or choose either sign if neither has such a component. On \(\Gamma_{z_r}\) near \(w\), \(i,j\) cover by (R) and the [four-site local tools](three-shared-active-entry.md). On the indicated tangent side there are \(ij\) doubles approaching \(w\); otherwise a single label would cover the whole short punctured side, contradicting the direction choice. These \(ij\) doubles are high by persistence of the activation and the local tools, so have list exactly \(ijcd\).

Testing those \(cd\) doubles near \(w\) against the selected restrictions gives, for every \(r\),
\[
      \sigma\epsilon_s\sin(\phi_s-\phi_r)\ge0
            \quad\text{for an inward-restricting }z_s,
\]
and the reversed inequalities for an outward-restricting one. Thus **each** open side contains indices attaining the maximum and minimum lifted bearings. This contradicts projective distinctness. Both private components therefore exist, proving eligibility.

## 3. Consequences at any eligible site

On any interior activation radius \(a\) as above, the opposite signs of the components of \(i,j\) in fact hold for **all** respective limiting support directions. For example, if \(i\) has the positive sign, near \(w+a\) it is confined to the closed disk about \(w\), hence the open exterior there has singleton \(j\). A \(j\) secant with positive projection, translated by \(a\), would reach that open exterior, impossible by the singleton test. Interchange labels and reverse signs for the other case. In particular no punctured-near point of \(w\) carries both labels.

On each incoming neighbor's circle near \(w\) the two private labels cover; thus one occurs on each short punctured side, different on the two sides by these signs. For **every** common unit witness of \(ij\) one such circle has transverse tangent, so near the witness the two labels lie on opposite closed radial sides relative to \(w\). For \(cd\) the same radial conclusion follows from the opposite sectors of signed band §1. These statements concern the same site, not a preserved site under a change of sample.