# Actual private arms on the finite wall

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the finite wall](two-shared-single-wall.md), including its assumptions (T),(R),(S). Write O for its origin. Denote the two wall labels by c,d. Fix a private vertex \(w\in D\), naming its other two labels i,j, so that \(S(w)=cdij\) and the sole activation at w is ij. Denote its neighbors in D by \(z_r=w+n_r\), with unit vectors \(n_r\). All of them have the same list cdhg and sole activation cd. Write J for positive quarter-turn and \(R_\theta\) for rotation through \(\theta\) degrees.

**Theorem.** The directions \(n_r\) are distinct even projectively, lying modulo 180 degrees in an interval of length strictly below 60 degrees. On each \(\Gamma_{z_r}\) at w there is one of i,j through on one short punctured side and the other through on the other. In particular all four labels at w have true components, and either pair has strict opposite radial roles near any common unit witness of its two members.

## 1. Projective directions

The two sites \(w+R_{\pm60}n_r\) carry ij and are approached by exact ij arcs on \(\Gamma_w\), by [the single-edge rule](two-shared-single-reduction.md). At any interior radius of such an arc the opposite tangent sectors at w are pure c and d in some order, since cd is nonrobust and the [active-pair deletion rule](active-pair-deletion.md) holds.

Thus one label of c,d has true directions \(R_{30}n_r,R_{-30}n_r\), and the other their negatives. Indeed use the two cofinal families of exact arcs, taking the tangent toward \(z_r\) in each case. The hue must be the same for both families by nonstraddling against \(z_r\), since the two opposite choices are present at every interior radius. A limit of these directions is a limiting secant of the same component through w.

Toward any \(z_s\) the projections of the two displayed directions have a common weak sign, so the projective separation of \(n_s,n_r\) is at most 60. Equality at ordinary separation 60 is impossible by [the triangle test](two-shared-triangle-entry.md). At separation 120, a rotation by 60 from one radius gives the negative of the other. The cofinal ij arcs there translate by [private translation](two-shared-private-pairs.md) to cd arcs on the other neighbor's circle approaching w, contrary to (R). At separation 180 the same translation gives cd at a common unit neighbor already carrying ij, impossible since that neighbor is low. Thus all projective directions are different and pairwise closer than 60. Lifting them within 60 on either side of one such direction puts them in a single interval of length below 60: any larger span below 120 would contradict the pairwise bound.

Write \(n_r=\epsilon_r e_{\phi_r}\), with \(\epsilon_r=\pm1\) and the bearings \(\phi_r\) in this interval. The signs \(\epsilon_r\) are constant on each open side of the radial line Ow. To see this, let \(\rho=|w-O|\in[1,2]\). The unsigned angle \(\eta\in(0,180)\) of any direction \(n_r\) off that line from the outward radial direction satisfies
\[
    -\rho/2 \ \le\ \cos\eta\ \le\ (3-\rho^2)/(2\rho)
\]
by the annular bounds on \(z_r\). On either one open side two such angles differ by strictly less than 120 degrees. For example if \(\rho>1\), the angle bound on the far side is \(180-\arccos(\rho/2)\), and the near-side bound is the angle in the triangle of sides \(\rho,1,2\) between the outward ray and the step of length one. Explicitly the smaller lower bound needed is
\[
  \arccos((3-\rho^2)/(2\rho)) > 60-\arccos(\rho/2).
\]
For \(1<\rho\le2\) this follows by taking cosines: with \(x=\rho/2\), the required inequality is
\(3/(4x)-x<x/2+\sqrt{3}\sqrt{1-x^2}/2\).
For \(x\ge1/\sqrt2\) it is immediate; for \(1/2<x<1/\sqrt2\), squaring the positive sides after rearranging gives \(3(1-2x^2)^2<4x^2(1-x^2)\), equivalent to \((4x^2-1)(4x^2-3)<0\). At \(\rho=1\) use the open side. Thus the claimed common sign on either side follows from the projective span.

## 2. Two signed restrictions on each side

On **each** open side of Ow there is a neighbor of w forcing nearby cd doubles at w to lie on or inside its unit circle; and a neighbor forcing them on or outside its circle. These two assertions may use the same neighbor.

Indeed take the wall crossing in that closed half-plane. Its ends are strictly nearer than one and farther than one from w, respectively. Cut to a compact connected crossing of a sufficiently thin closed distance band about one using the band argument of the finite wall. By finiteness of D the band contains no doubles except those unit from w, all off the radial line. Choose the near end of this band crossing. It belongs to one wall label, say c. Its component in the intersection of the crossing with \(F_c\) meets \(F_d\). Otherwise a relatively clopen neighborhood of that component in the compact c part, avoiding the d part, would disconnect the crossing; the far end cannot belong to the same component by nonstraddling against w. In applying this clopen separation also keep the far end out if necessary. We have found a c continuum from the near end to a neighbor \(z_r\). Comparing a nearby c point at w against the two ends forces it on or inside the circle of \(z_r\). This applies in particular to every nearby cd double. The far end gives the opposite restriction.

## 3. The two tangent signs

Choose an interior ij activation radius a at w such that
\[
                          a\cdot J e_{\phi_r}
\]
has one strict sign for all r. For instance choose it sufficiently close to \(R_{60}n_1\), using the strict projective span in §1.

At w any true i directions have one strict sign of projection on a. Vanishing is impossible by strict bracketing against the arc through a, and opposite signs would straddle against its point at a. A true i direction forces **all** j secants to have the opposite strict sign by the one-component comparison: near the exact ij point the radial side barred to i by the true i comparison is pure j. Translating nearby genuine j points by the activation radius excludes their projections of the wrong sign; approximate all secants by genuine ones. The same statements hold interchanging the labels.

Suppose one of i,j lacks a nontrivial component through w. Choose \(\sigma=\pm1\) so the rays \(\sigma J e_{\phi_r}\) all have the sign opposite that of the other label's true directions if it has any; otherwise either sign will do. On \(\Gamma_{z_r}\) near w, i,j cover by (R). On the indicated punctured tangent side there must be points retaining **both** i,j arbitrarily close to w, or one fixed through hue on that side would have an impossible true direction by connectedness and the sign choice. Each double in i,j sufficiently close to w is high by persistence of activation and the prepared triple rule, hence has the same four labels as w. In particular both c,d occur at these points.

For any inward-restricting neighbor \(z_s\) from §2 this gives, for every r,
\[
                \sigma\epsilon_s\sin(\phi_s-\phi_r)\ \ge\ 0
\]
by the limiting secants of these cd doubles. An outward-restricting neighbor gives the reversed inequalities. As \(\epsilon_s\) is constant on each open radial side, each side must contain both an index of maximum \(\phi\) and one of minimum \(\phi\). This contradicts distinctness.

Thus both private labels have true components at w. By the strict projection signs, in a punctured neighborhood they cannot coexist. The covers on the circles of all neighbors now give constant private labels on each side, different by the same signs. For any unit witness of both i,j choose a neighbor circle whose tangent is transverse to that witness, possible by projective distinctness and degree at least two. These actual private arms impose opposite closed radial sides at the witness. For c,d use opposite tangent sectors of an interior private activation radius not parallel to the witness. This proves the theorem.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
