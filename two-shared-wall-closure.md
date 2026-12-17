# The mixed-component cut on the finite wall

Working mathematical manuscript. Hand proof, not peer reviewed.

Use [the finite wall](two-shared-single-wall.md) under (T),(R),(S), with center O and wall labels c,d. We prove that **no mixed component of its unit-distance graph of doubles can occur if all its components are mixed**. Thus the choice of origin in [the outer drift argument](two-shared-outer-drift.md) gives a contradiction if a high edge exists.

The proof uses the two angular source coordinates; no transversality of a neighboring circle to either coordinate line is needed.

## 1. A sign in a rectangle

Let \(p_0=x+y\), with x,y distinct nonantipodal unit vectors. Use local coordinates
\[
                        p(s,t)=R_s x+R_t y
\]
near \(p_0=p(0,0)\), with R rotation in degrees. This is a local homeomorphism by the two independent derivatives. Suppose an arc of \(\Gamma_w\) near \(p_0\) is covered by j,g (at least one at each point), with \(w\ne x,y\), and \(p_0\) carries both. Let B near \(p_0\) lie in the product of the closed conditions
\[
                      R_s x\in F_j,\qquad R_t y\in F_g .
\]
Then there is one strict side of \(\Gamma_w\) containing all points other than \(p_0\) of every sufficiently small connected subset of B through \(p_0\). If no such nondegenerate connected subset exists this statement is vacuous.

In each coordinate call a side available if its indicated condition holds on a whole one-sided interval from zero of positive length. At most one side is available per coordinate: otherwise the hue through on that whole arc would exclude \(p_0\) by transversality. Shrink the coordinate box so each available side extends past its boundary. A connected set through \(p_0\) in this box has interval projections through zero, so can use only available sides and zero.

On each available open half-axis in the box the sign of
\[
                        |p(s,t)-w|^2-1
\]
is constant and strict after further shrinking. Indeed the coordinate line is an arc of \(\Gamma_x\) or \(\Gamma_y\), a distinct circle from \(\Gamma_w\). If both coordinates have available sides, there is no zero in the corresponding open quadrant of the box. At such a zero neither j nor g is possible, since the two through-arcs at the two rotating sources exclude both by transversality (the two unit summands stay nonparallel). Thus the sign is constant there and agrees with the strict half-axis signs by continuity. This proves the assertion, including a possible tangency on an axis.

## 2. Applying the rectangle

Assume all components are mixed as in [the source alternatives](two-shared-wall-sources.md). Fix any private vertex \(w\in D\). Name the letters so that \(S(w)=cdih\). Each unit neighbor z in D has \(S(z)=cdjg\), sole activation cd, and a representation
\[
                 z=x+y,\qquad S(x)=ijh,\qquad hg\subseteq S(y)
\]
by distinct low sources on \(\Gamma_O\), x an actual P source. Near z the circle \(\Gamma_w\) is j,g-covered by (R).

Every sufficiently close wall point has the product property of §1. Indeed its two sources are near x and y, up to exchange: the unordered pair of unit summands of any nonzero sum of length below two is unique, and here varies continuously. Both sources remain low by closedness, so neither can arise from a limiting detour. In the jointly supplied three states P,H,G of the finite wall, G cannot come from the first source (g absent near x) and P cannot come from the second (the low y carrying hg lacks i or j). Hence the first source retains j and the second g. The conditions \(w\ne x,y\) follow from low order, and x,y are nonantipodal because z lies in the annulus. The single strict side assertion follows at every such z.

## 3. Finite closed overlap

Take a compact connected wall crossing from a point strictly nearer to w than one to a point strictly farther than one, as in the finite wall. Trim it to a compact connected crossing K of a thin closed distance band about one. By finiteness, its doubles all have distance exactly one to w. The two closed pieces
\[
                          K\cap F_c,\qquad K\cap F_d
\]
cover K. Neither can contain a connected component with points on both strict sides, by nonstraddling against w. Thus neither contains all of K. Each component of either piece meets the other piece: otherwise the compact component–quasicomponent argument gives a relatively clopen neighborhood in the piece avoiding the other and separating K. There are therefore only finitely many components, since their overlap lies in D. One may discard singleton components, each contained in an opposite component, as a point singleton in both would be isolated in the finite decomposition of K.

A remaining component through a double z has a nondegenerate compact connected subset through z in any sufficiently small neighborhood. Indeed intersect with a small closed ball about z omitting some other point of the component; the component through z of this intersection reaches the boundary by compact clopen separation. Hence by §2 each remaining component has points strictly on one side, and all components meeting at z use the **same** side. But the finite intersection graph of the remaining closed components is connected because K is connected, and an intersection of different components can occur only at a double. Therefore every component has the same strict-side sign, impossible at the two ends of K.

Combining with [the single-activation reduction](two-shared-single-reduction.md), the finite wall, private arms, source alternatives and outer drift proves the following conclusion. In one simultaneously prepared sample with a high edge and (T), **either** some high edge has exact shared-pair arcs approaching the other high endpoint, **or** some high edge has the shared pair activated at both ends. The second alternative is an abstract activation condition, not a statement that its two arcs meet or lie near the original edge.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
