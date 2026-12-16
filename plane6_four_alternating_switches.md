# Four alternating switches force a third neighboring hue

Let six pairwise disjoint open sets in the plane, indexed by \(i,h,c,d,j,g\), have dense union. Each avoids distance one. A label is **supported** at a point if that point lies in the closure of its open set. Write \(S(p)\) for the supported labels and \(\Gamma_p=p+S^1\). A label is **through** on an arc if supported everywhere on it; this does not preclude extra supports.

A **contact edge** at \(p\) is a pair of labels whose common closed support contains a nondegenerate compact connected subset in every neighborhood of \(p\). An **active pair** at p consists of two labels in \(S(p)\) which form the entire list on some nonempty open arc of \(\Gamma_p\).

## Statement

Write \(e_t=(\cos t,\sin t)\), in degrees, and \(a_k=A+e_{\theta+60k}\). Suppose c,d are both supported at A. On the unit circle about A suppose that near each of \(a_0,a_1,a_2,a_3\) the following labels are through immediately below and above that bearing:
\[
 \begin{array}{c|cccc}
           &a_0&a_1&a_2&a_3\\\hline
 \text{below}&h&i&h&i\\
 \text{above}&i&h&i&h .
 \end{array}
\]
At \(P=a_1,\ Q=a_2\) assume each active label has at least two contact neighbors there. Then at least one of P,Q supports j or g.

Only the eight short one-sided arcs, not a global alternation, are assumed. Equivalently, if both middle lists lie in ihcd under these arc hypotheses, some active label has at most one contact neighbor at a middle site.

## Elementary tests

A genuine open point cannot be unit from a closed point of its hue, by translating after approximation. The same holds at a singleton list since its hue is the only one available nearby and genuine points are dense. A connected subset of one closed support cannot strictly straddle unit distance from a point of that support: approximate the latter by a genuine point preserving both inequalities and apply connectedness. In particular, a through arc prohibits its hue at every transverse unit witness of an interior point, and an arm leaving a site strictly toward (away from) a unit neighbor confines the same support near that neighbor to the closed interior (exterior) of the unit circle about the site.

An active pair is not a contact edge. Take a ball at an interior point of the exact pair arc, too small for any other labels. Two distinct points of a sufficiently near common continuum have distinct unit circles meeting this ball. Take a point in the ball on one circle but off the other and perturb to get a strict straddle. Both labels would be excluded there, impossible. Thus at P,Q no pair can activate with a list of size at most three, and activations with a four-label list must be disjoint if distinct.

On any open arc the list is locally constant on a dense open subset, by the relative boundaries of finitely many closed sets. On an arc about a center, all labels of its list cannot be through together: a sufficiently short punctured ray from the center perpendicular to an interior radius strictly straddles against the arc, excluding all labels. At a center with four labels, a through triple of them is also impossible if the fourth label has a unit witness. Indeed at an interior arc point X, the circle about X near the center, except at that center, lacks the three labels by transversality to the given arc. Thus the fourth is through there. Choose X so the new arc is transverse to the fixed witness, a contradiction.

## Proof

Set \(A=0,\ \theta=0\) by an isometry. Suppose P,Q lack j,g. Each supports i,h by closedness and also at least one of c,d. For P, take \(e_{-\epsilon}+e_{120+\epsilon}\) for small positive \(\epsilon\). It tends to P, and is unit and transverse to both summands on their respective through arcs, so lacks h and i. Near P it also lacks j,g. The same argument with the angles increased by 60 gives the assertion at Q.

Both lists must therefore be exactly ihcd. For instance, if Q has only ihc, then d must be through on \(\Gamma_Q\) near P. Otherwise a subarc has only central labels of Q and would force an active pair by the elementary tests. But d through here contradicts d at A, since \(Q,P,A\) form a unit equilateral triangle. Exchange c,d or P,Q as necessary.

On \(\Gamma_Q\) near P the two tangent directions are 90 and 270. The arm toward 90 lacks i: it points away from \(a_0\), where the upper i arm points toward P. The arm toward 270 lacks h by the lower h arm at \(a_0\) pointing away from P. The identical exclusions apply on \(\Gamma_P\) near Q, now using \(a_3\) with its lower i arm toward Q and its upper h arm away from Q.

At each center every label has the other center as a witness. Thus on each displayed arm a dense open set of subarcs gives active pairs. If cd occurred as an active pair on any of these subarcs at one center, disjointness and the i or h exclusion on each side would force cd through on both sides there. This again conflicts with A. Therefore the 270 arms both have i through, by closedness.

Both arms leave their sites in the same perpendicular direction. Any two sufficiently near punctured points, one on each, are strictly less than one apart: in coordinates \(0,(1,0)\) with common direction upwards they have the form \((1-\cos v,\sin v)\), \((\cos w,\sin w)\). The squared distance minus one is
\[
       2\big((1-\cos v)(1-\cos w)-\sin v\sin w\big)<0
\]
for small positive v,w. On the other hand the given lower i arm at P on \(\Gamma_A\) has tangent 330, pointing strictly away from Q. Fix one punctured point on that arm. Its distance from any sufficiently close point of the 270 arm at Q is greater than one. The two i arms joined at P now strictly straddle against such a closed i point near Q. This is impossible, proving the claim.

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent and independently checked; not peer reviewed.
