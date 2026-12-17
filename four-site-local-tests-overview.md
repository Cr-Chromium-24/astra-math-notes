# Four triple sites on one circle: what the local tests give

Use six disjoint open hues dense in union, each avoiding distance one. A list consists of the closures containing the point, not chosen point colors. Write \(e_\theta\) for unit vectors in degrees, \(\Gamma_x\) for the unit circle about x, and **through** for membership in a closed hue on the indicated entire arc. A *cover* by a set of hues requires just one or more of them in the list at each point. A *witness* for a hue at x is a unit neighbor carrying that hue in its list.

The central arrangement is
\[
 q=e_\alpha,\quad q'=e_\beta,\quad p=e_A,\quad p'=e_B,
 \qquad \alpha<\beta<A<B<\alpha+180.
\]
The origin has exact list ijcd; the q-type points have exact list cdh and the p-type points exact list ijg. All six letters differ. A local complementary cover at an outer point refers to its unit circle near the origin and near the two corners formed by adding an outer point of the other type. In particular this does not require covers at arbitrary distances.

## 1. The ordered obstruction

If all four local complementary covers hold, these local one-sided arms are impossible:
\[
\begin{array}{c|cccc}
 &q&q'&p&p'\\ \hline
 \text{before}&cd&h&ij&g\\
 \text{after}&h&cd&g&ij .
\end{array}
\]
Here before and after use increasing angle; both indicated hues are through for a pair. The [semicircle calculation](semicircle-triple-switches.md) uses the [signed](signed-four-circle-intersection.md) and [opposite-sign](opposite-four-circle-intersection.md) intersection tests. Read it with the [degree-free supplement](semicircle-no-degree.md). The [radial-sign supplement](semicircle-no-radial.md) removes the remaining radial hypotheses and explains why the local covers suffice. This ordered obstruction requires neither a contact-degree rule nor an order bound at additional intersections.

## 2. Witnesses instead of prescribed switches

Assume the same exact lists and local covers. If each q-type point has an h witness and each p-type point a g witness, each of the four points is a genuine switch of the indicated two choices, **with orientation not yet specified**. The two q-type points have the same inward binary and the same outward binary; the analogous assertion holds for the two p-type points.

For the proof use [witnessed crossings](witnessed-cross-switches.md), §1, four times. Its one-sided result already forces three robust pair contacts at one junction from two transverse crossing circles and a single witness. For §2 use the [local switch proof](witnessed-cross-local.md) **in place of** the appeal to circular splitting. Retain §2's last comparison for uniformity. This is a local tool: it does not supply witnesses or the relative ordering of the sites.

With these assumptions and just the three orientations \(q:cd\to h\), \(p:ij\to g\), \(p':g\to ij\), the fourth switch must be \(q':cd\to h\). Moreover the [same-orientation gap](same-orientation-gap.md) gives
\[
                   |p+p'+q'-q|\ge2,\qquad
                   |q'-q|\ge2-2\cos((B-A)/2).
\]
The first inequality is the additional restriction, beyond excluding the alternating order. It also holds if the four switches and common radial signs are given directly in place of the witness assumption. A wider gap is not excluded by this statement.

## 3. A different hypothesis: a shifted arc

The [shifted-arc test](shifted-arc-fourth-test.md) is independent of the witness-to-switch reduction. Use **only** Q, P, R at \(\alpha,A,B\) with \(B-180<\alpha<A<B,\ B-A<60\) and exact lists cdh, ijg, ijg. Assume cd before Q, ij before P and after R, and g on the entire intervening open arc from P to R. Assume the local radial roles c inward/d outward at Q and j inward/i outward at P,R. Require cdh coverage on \(\Gamma_P,\Gamma_R\) near \(Q+P,Q+R\) respectively. For every \(A<\phi<B\) require ijg coverage at \(Q+e_\phi,Q+e_{\phi-60}\), and g through at \(Q+e_{\phi-120}\).

Then for either sign, at \(T=\pm e_\beta\) with \(B-180<\beta<A,\ \beta\ne\alpha\), \(\Gamma_T\) cannot have ijg coverage near both \(T+P\) and \(T+R\). This excludes even a fourth *local cover test* with no switch, witness, or radial hypothesis on T. The additional translated g arc, unlike the original unshifted arms, is essential to the stated proof.

These are local consequences for prescribed configurations. They do not establish that every dense-open sample must contain such configurations, or rule out six colors for the plane.

---

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
