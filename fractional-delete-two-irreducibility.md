# Deletion of two labels is irreducible for a fractional Sobolev palette union

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. This is a measurable
counterpart of the [saturated BV deletion-two theorem](bv-two-deletion-connectivity.md),
but does not assume BV, Jordan carriers, open phase sets, or a perimeter
minimum. The regularity hypothesis concerns just the union of the retained
labels, not all the original labels or the cut sets. It is not a transfer
to arbitrary weak measurable colorings with no regularity hypothesis.

**Theorem.** Let \(A_1,\ldots,A_k\) be a finite weak proper Lebesgue
partition of the plane: each label has zero monochromatic pair measure
under \(dx\,d\sigma(v)\) for pairs \((x,x+v)\), with \(\sigma\) normalized
angular measure on the Euclidean unit circle. Retain a set \(S\) of labels
and suppose its complement \(T\) has at most two labels. Let
\(u=\mathbf1_{A_S}\), \(A_S=\bigcup_{i\in S}A_i\). Assume
\(u\in H^{1/4}_{\rm loc}(\mathbb R^2)\). Then no measurable split
\(A_S=E\sqcup F\) a.e. with both parts of positive planar measure satisfies
\[
    \mathbf1_E(x)\mathbf1_F(x+v)=0
                  \qquad dx\,d\sigma(v)\text{-a.e.}                      \tag{1}
\]
Here \(H^s_{\rm loc}\) means each product with a smooth compactly supported
cutoff belongs to the inhomogeneous space with squared Fourier norm
\(\int(1+|\xi|^2)^s|\widehat f(\xi)|^2d\xi\). The conclusion is
irreducibility modulo null sets for the measurable unit-adjacency
relation on the retained phases; it does not make a statement about an
arbitrary nonmeasurable graph cut or a null exceptional vertex.

## 1. Direct changes have only locally finite possible first-order loci

Write \(e=\mathbf1_E\), \(f=\mathbf1_F\) and
\[
  D(B,h)=\int_B \bigl(e(x)f(x+h)+f(x)e(x+h)\bigr)\,dx .
\]
Let \(L\) consist of points \(x\) such that for every open ball
\(B(x,r)\), \(r>0\),
\[
                   \limsup_{h\to0,\,h\ne0}D(B(x,r),h)/|h|>0.              \tag{2}
\]
The limsup is over all vector directions; \(+\infty\) is permitted.
The set \(L\) is closed by monotonicity in the ball and using smaller
balls at nearby centers.

We apply the primary [avoiding-trace argument and binary center
separation](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex)
with a swap of roles: these two groups \(E,F\) forbid **cross** unit
pairs, not pairs within each group. The only consequence needed from
the primary [palette section](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex)
is that a center having a typical weak-* trace supported on a fixed
pair of labels is binary for that pair, and these centers are uniformly
separated. If \(|T|<2\), one may pad its palette with empty labels.

Here are the details of the adapted estimate. For \(\mathcal S a=\sigma*a\)
and any fixed bounded ball \(B\),
\[
 \|\mathcal S(a-a(\cdot+h))\|_{L^2(B)}=o(\sqrt{|h|}), \qquad a=e,f.        \tag{3}
\]
Cut off \(a\) in a larger bounded ball containing all unit translates
of \(B\) and their sufficiently small shifts. The Fourier multiplier
of \(\mathcal S\) is \(O((1+|\xi|)^{-1/2})\) by the standard circle
stationary-phase estimate also proved in the primary avoiding-trace
lemma. After Plancherel, the squared multiplier divided by \(|h|\) is
bounded by a constant times
\[
        \frac{\min\{|h|^2|\xi|^2,1\}}{|h|(1+|\xi|)}.
\]
Split at \(|\xi|=1/|h|\) to see it is uniformly bounded, and use its
pointwise convergence to zero for the fixed cutoff. This gives (3).

For each fixed \(h\), at almost every transition root \(q\) from \(E\)
to \(F\), the exact shell at \(q\) has no \(F\) and the shell at \(q+h\)
has no \(E\), by (1), symmetry of \(\sigma\), and Fubini. Hence the
\(E\cup F\) mass on the first shell is
\(\mathcal S(e-e(\cdot+h))(q)\); in the reverse transition use \(f\)
instead of \(e\). These shells are also typical samplings of the
original coloring at almost every \(q\), by spatial-angular Fubini on
its plane-null atypical set. Replacing the \(E\cup F\) mass by the
original \(S\)-mass holds on that same conull set, since \(e+f=u\) a.e.
in the plane. If \(q\in B\) is drawn from a transition set with area
at least \(c_B|h|\), its mean first-shell \(S\)-mass is \(o(1)\) by
(3) and Cauchy--Schwarz. At \(x\in L\), choose balls shrinking to \(x\).
For each chosen ball first fix its positive \(c_B\) allowed by (2),
then pick \(h\) small enough with that transition area and a typical
root in it with first-shell \(S\)-mass arbitrarily small. The resulting
typical samplings of radius exactly one have centers tending to \(x\);
a weak-* subsequential limit of the original label indicators on
the circle gives a trace at \(x\) supported on \(T\), because their
total \(S\)-mass tends to zero. Thus \(x\) is binary for the
same fixed pair, and \(L\) is locally finite.

In particular, on each compact \(K\subset\mathbb R^2\setminus L\),
\[
        \int_K [e(x)f(x+h)+f(x)e(x+h)]\,dx=o(|h|).                       \tag{4}
\]
For each \(x\) outside \(L\) a ball witnessing failure of (2) has
nonnegative limsup equal to zero, which gives its uniform-in-direction
little-oh. A finite subcover of \(K\) gives (4). No uniform constant
over all balls approaching \(L\) is asserted.

## 2. The cross-edge two-point shift is little-oh to first order

Put \(Q=\mathbb R^2\setminus L\). For a.e. \(x\), for each fixed \(h\),
the partition identity gives
\[
 |\Delta_h e(x)|+|\Delta_h f(x)|
     =|\Delta_h u(x)|+2[e(x)f(x+h)+f(x)e(x+h)] .                         \tag{5}
\]
Since these are indicators, the absolute differences equal their
squares. The fractional difference characterization of \(H^{1/4}\)
now implies \(e,f\in H^{1/4}_{\rm loc}(Q)\). Explicitly, for any smooth
compactly supported \(\chi\) in \(Q\), expand \(\Delta_h(\chi e)\);
its squared \(L^2\) norm is bounded by a constant times
\[
      |h|^2 + \int_K |\Delta_h e(x)|\,dx
\]
on some compact \(K\subset Q\) for sufficiently small \(h\).
Use (5), and on \(K\) identify the \(u\)-difference with the
corresponding difference of a larger cutoff to \(u\) that is one
on a neighborhood of \(K\). Its weighted difference integral with
weight \(|h|^{-2-2s}\) is finite for \(s=1/4\) by hypothesis.
The direct-transition term \(o(|h|)\) from (4) is integrable with
that weight in dimension two for all \(s<1/2\). Shifts bounded
away from zero use the finite \(L^2\) norm. The same applies to
\(\chi f\). This inheriting step is only away from the removed
discrete set.

Fix a nonnegative \(\chi\in C_c^\infty(Q)\) and abbreviate
\(e_\chi=\chi e,\ f_\chi=\chi f\). For each fixed \(h\), the two
no-cross conditions at \((x,x+v)\) and \((x+h,x+h+v)\) hold
\(dx\,d\sigma(v)\)-a.e.; the latter is just a translate of the
exceptional set for the former. Thus
\[
 \begin{aligned}
  -\Delta_h e_\chi(x)\Delta_h f_\chi(x+v)
   ={}& e_\chi(x)f_\chi(x+h+v)+e_\chi(x+h)f_\chi(x+v)\ \ge 0 .
 \end{aligned}                                                         \tag{6}
\]
The full integral \(J_\chi(h)\) of either side of (6) over
\(dx\,d\sigma(v)\) is \(o(|h|)\). Plancherel applied to
\(-\langle\Delta_h e_\chi,\mathcal S\Delta_h f_\chi\rangle\)
uses the Fourier product
\(\widehat e_\chi\overline{\widehat f_\chi}\) and multiplier
\(-|e^{i\xi\cdot h}-1|^2\widehat\sigma(\xi)\), using the
Fourier convention with angular frequency \(\xi\). Let
\(w(\xi)=(1+|\xi|^2)^{1/4}\). The product
\(w|\widehat e_\chi\widehat f_\chi|\) is \(L^1\) by Cauchy--Schwarz
and the two \(H^{1/4}\) bounds. After dividing by \(|h|\), the
remaining absolute multiplier is at most
\[
     C\,\frac{\min\{|h|^2|\xi|^2,1\}}{|h|(1+|\xi|)},
\]
as \(|\widehat\sigma|/w\lesssim (1+|\xi|)^{-1}\). This is uniformly
bounded and tends to zero pointwise, so dominated convergence
proves the claim. The sign in (6) is important: it bounds the
nonnegative cross terms on any smaller integration domain, even
though the Fourier proof is for the global cut-off pairing.

## 3. Translate the exact triangle

Let \(a_j(p,t)=p+R_t v_j\) for a reference unit equilateral triangle
\(v_1,v_2,v_3\), and let \(\mathcal M=\mathbb R^2\times S^1\) carry
\(dp\,dt/(2\pi)\). For almost every pose the three samples are a
proper original list and there is no \(E/F\) pairing on a chord.
Indeed each chord direction is a rotated fixed unit vector and,
using \((a_i,t)\) as coordinates, these are exactly the product
tests on original labels and on (1). Hence some vertex belongs to
\(E\) or \(F\) (the two deleted labels cannot color a triangle),
and only one of these two groups occurs. Write \(G(p,t)=1\) if
any vertex is in \(E\), zero otherwise. Thus at almost every pose
the value 0 requires an actual \(F\) witness. The same conull
statement holds for the translated poses for each fixed \(h\).

Consider the open set
\[
    \mathcal M^*=\{(p,t):a_j(p,t)\notin L\text{ for all }j\}.
\]
Fix a compact \(K_0\subset\mathcal M^*\) and choose \(\chi\) as
above, equal to one on a neighborhood of the compact
\(\bigcup_j a_j(K_0)\) in \(Q\). A change of \(G\) from \((p,t)\)
to \((p+h,t)\) has an old \(E\) and a new \(F\) witness, or vice
versa. If both witnesses occupy the same indexed vertex, the
change event is bounded by (4): in coordinates \((a_j,t)\) the
Jacobian is one, and the \(x\)-domain lies in a fixed compact
subset of \(Q\). If the indexed vertices \(i,j\) are distinct,
use \(x=a_i(p,t)\) and \(v=R_t(v_j-v_i)\), a unit angular
coordinate with uniform \(d\sigma(v)\). For small \(h\) the
cutoff is one at the sampled arguments, and the old \(E\)/new
\(F\) event is contained in the first term on the right of (6).
The reverse change is likewise bounded by the second term,
choosing \(i\) as the new \(E\) site. Thus the integral of these
events over \(K_0\) is at most a finite sum of \(J_\chi(h)\)'s.
Consequently
\[
       \int_{K_0}|G(p+h,t)-G(p,t)|\,dp\,\frac{dt}{2\pi}
                                    =o(|h|).                           \tag{7}
\]
All exceptional assertions here concern each fixed shift and
the finitely many sampled vertices, not one exceptional set
claimed to work pointwise simultaneously for all shifts.

Test (7) with smooth compactly supported functions in
\(\mathcal M^*\), taking \(h\) along each coordinate axis, to
get \(D_{p_1}G=D_{p_2}G=0\) in distributions there. No angular
derivative is needed. For a.e. \(t\), the two planar
derivatives of \(G(\cdot,t)\) vanish on the whole fiber
\[
      Q_t=\mathbb R^2\setminus \bigcup_{j=1}^3(L-R_t v_j).
\]
For detail, cover \(\mathcal M^*\) by a countable base of
product boxes \(B\times I\) with closures in \(\mathcal M^*\).
Testing on products, Fubini followed by a countable dense
family of compact spatial tests on \(B\) gives the two
distributional equalities there for a.e. \(t\in I\). Remove
the countable union of these exceptional angle sets. Every
\(Q_t\) is the plane minus a locally finite discrete set, hence
connected (polygonal paths with a generic intermediate point
avoid the countably many punctures). Therefore \(G(\cdot,t)\)
is constant a.e. in \(p\) for such \(t\), including on the plane
since its omitted punctures have area zero.

But for a.e. such \(t\), placements with \(a_1(p,t)\in E\)
have positive planar measure and \(G=1\); placements with
\(a_1(p,t)\in F\) have positive measure and \(G=0\) by the
absence of any \(E/F\) chord at a.e. pose. This is a
contradiction and proves the theorem.

## Scope and exact missing step

The proof needs neither BV nor finite actual carrier perimeters.
For example, finite local fractional perimeter of order \(1/2\)
for the aggregate \(A_S\) is enough; on indicators this is
exactly the local \(H^{1/4}\) difference condition. In saturated
BV the given graph splitting induces a measurable unit cut
between unions of actual carriers, so the theorem recovers the
qualitative two-deletion connectivity by a different argument.
It makes no BV or fractional assumption on each deleted phase,
and the individual cut sets acquire regularity away from \(L\)
rather than being assumed regular.

For arbitrary weak partitions the direct-transition and
discrete-root arguments still hold. The missing statement is
the first-order \(o(|h|)\) bound for the two-site mixed terms
in (6) without the fractional assumption. The one-function
circle estimate (3) gives only \(o(\sqrt{|h|})\) against a
general bounded-volume test; it does not by itself supply (7).
The result neither gives a six-color contradiction nor
asserts that ordinary weak avoidance supplies the required
fractional regularity.
