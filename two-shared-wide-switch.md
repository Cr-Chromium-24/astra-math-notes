# A repeated translated diagonal forces a switching interval and partners

Working mathematical manuscript. Hand proof, not peer reviewed.

Use the setting of [the translated tip table](two-shared-mixed-order.md), in particular (T), not a prohibition of approaching shared arcs. In degrees set
\[
 C=0,\quad X=e_0,\quad E=e_{60},\quad F=e_{300},\qquad
 B=X+E,\quad D=X+F.
\]
The dual sites C and X activate ij,cd and ih,jg respectively. Suppose the translates B,D carry **the same diagonal of X**, called \(I=ih\), with \(J=jg\) the other. We use [opposed primary states](two-shared-primary-boundary.md) on \(\Gamma_X\), and exterior labels c,d.

**Theorem.** No primary on \(\Gamma_X\) is high. Some nondegenerate I interval has two low ends with **different** exterior letters. Every J boundary point is therefore partnered on this circle, and there are at most four J boundary points. Partners mean complementary exact robust triples at distance strictly between zero and two.

## 1. Directions and switches

Both tips are bare cd, and B,D are bare I by the translated tip table. In particular I holds on open neighborhoods of the two corresponding angles 60 and 300. Choose the reflection so that at X the true common ij arm on \(\Gamma_C\) goes upward if i is inner relative to C and downward if i is outer. Such an arm exists: the [edge classification](two-shared-edge-types.md) gives approaching exact ij intervals, and the true ij cross continuum at X lies on \(\Gamma_C\) by the opposite closed sides of i,j supplied by duality at C. Denote by \(\sigma=1\) the upward case and \(-1\) the downward case.

For upper representatives \(a,b\in(0,180)\) modulo 180 of interior exact I and J radii at X, the signs of i toward \(e_a\) and of j toward \(e_b\) are \(\sigma\) by their common vertical. The i tangent sector perpendicular to \(e_b\) has direction \(\sigma R e_b\), with R the positive quarter-turn: the opposite sector lies strictly on the wrong radial side relative to C. Thus
\[
                          0<b<a<180 .
\]
Neither exact type can have a horizontal interior radius, by the vertical secants. The same weak upper bound for J follows for **all** its primary points: at any nonhorizontal such bearing b in upper representation, the role of j is fixed by the vertical, that of g opposite. The j tangent sector perpendicular to an interior exact I radius a has direction \(-\sigma R e_a\) by its role relative to C. Its projection on \(e_b\) must have weak sign \(\sigma\). Hence \(b\le a\). Since I has exact radii just below 60, the J projection lies in a closed interval \([0,\beta]\) of length \(\beta<60\) modulo 180. In particular no I primary is high: by [the translation test](two-shared-primary-boundary.md), its 60-neighbors would both be J, with projected separation 60.

Near C on \(\Gamma_X\) the exterior letters c,d cover: an ij-only gap would activate ij at X. Their strict signs at C on an interior cd radius nonparallel to CX select one on each punctured side; name c the upper, d the lower. At E,F the c,d roles relative to C follow from these vertical limiting secants at C; no other letters are present locally. Thus for small positive s the three positions of bearings \(120+s,180+s,240+s\) from X have respectively exterior c,d,c, and for small negative s they have d,c,d. Each specified exterior is unique there: at C this follows from the strict signs and at E,F from the two closed radial sides.

## 2. Repeated exterior doubles

If two positions 60 apart on \(\Gamma_X\) both have c,d, one is a high site Y, the other low. Indeed both low is impossible by the [low-double comparison](equal-four-2-entry.md), and both high would give a high triangle through a dual site, contrary to the edge classification.

The pair cd must activate at Y. Near the low position on \(\Gamma_Y\) only cd and at most one other letter are possible; that extra belongs to X so cannot pass through. On gaps without it both c,d are mandatory. The edge classification therefore forces Y pure dual and X mixed: a private activation at Y across a pure–pure edge would force X to activate the shared pair and Y to have both activations (X also activates its private pair), which is excluded. Hence Y shares a cross of X, and the true continuum of that cross through X lies on \(\Gamma_Y\) by the opposite closed sides supplied by Y, just as in §1. A given cross admits at most one such Y by uniqueness of the circle containing the fixed nondegenerate continuum near X.

There is no such Y at bearing with upper representative \(60<q<120\). Its tangent directions \(\pm R e_q\) have opposite strict projections at the two interior I radii 60,120 in upper representation, whereas i has sign \(\sigma\) at both and h has the opposite at both. For \(120<q<180\) every cross pinned this way is **hg**. Indeed \(R e_q\) projects negatively on the I radius 60 and every interior J radius b, so the only choices are hg or ij. The latter cross is already pinned at C. Thus at most one such Y exists across both lifts of \((120,180)\).

## 3. Four ranks

Assume every maximal nondegenerate I interval has the same exterior letter at its two ends. These ends are low by §1. Color each such interval by that letter, and take the closures of the two interval unions, denoted \(I_c,I_d\). They are disjoint. Indeed inside a maximal interval its color is fixed; at any other limit of intervals of one color, their endpoints approach too, so that letter is present. A meeting of the two closures would thus give a high I primary.

In open sectors with no J primary use four states in this order:
\[
                              I_c<c<d<I_d .
\]
The exterior states are the closures of their traces **outside** the primary states. The states cover. Intersections occur only at consecutive ranks: an exterior at an I boundary agrees with that boundary's color. At two positions separated by 60 there is no repetition of an I/exterior intersection, since this would give identical exact triples at unit distance, contrary to complementary coverage. A repeated c,d intersection requires a site Y of §2.

Write slot n for bearing \(60n+s\) at X, for \(0<s<60\). On pairs of slots 1,2 and 4,5 all four ranks apply. Their shift comparison between generic positions is strict by transversality: take parameters with locally constant memberships, where a common state would give a shared through hue. The comparison sign cannot reverse except at a repeated intersection. Indeed two opposite strict rank comparisons approaching the same parameter require both limiting lists of ranks to contain the same two consecutive ranks. This is the ordered comparison of [the shift proof](equal-four-2-entry.md), with four rather than three states.

The comparison of slots 4,5 **must** reverse. Initially the slots are c and the I interval through D, while terminally they are that same I interval and an exterior, since slot 4 then has I through. The I interval has an extreme rank. By §2 the reversal requires a high Y in slot 5, at some \(s=t\), \(0<t<60\). Consequently no reversal is possible for 1,2: it would need the same unique hg cross, now pinned in slot 2 rather than 5. Terminally slots 1,2 carry d,c, so slot 1 always ranks above slot 2 at generic parameters. Initially they carry the I interval through B and c, so the interval through B is \(I_d\).

The pinned hg cross at Y has tangent direction \(\sigma R e_{120+t}\) at X, by its sign on the I radius 60. No I primary has upper representative \(q\in(120+t,180)\). In fact i has the role supplied by the vertical ij arm, with sign \(\sigma\) on \(e_q\) in upper representation; h must have the opposite role, but that tangent has projection of sign \(\sigma\). Thus for \(t<s<60\) slot 2 can have only exterior states. By the rank comparison, slot 1 admits only d and \(I_d\) generically there.

## 4. A missing left endpoint

Near \(s=t\) slot 0 has no I primary. Indeed it is 60 beyond Y and hence a low common tip of X and Y carrying both c,d, by the common-tip result applied with Y as emitting center. It cannot also carry the diagonal I.

Near \(s=60\) from below, slot 0 is in the I interval through B. Take the left endpoint \(s_0\in(t,60)\) of this interval in slot 0. It has exactly the triple ihd by its color. Immediately to the right of \(s_0\), slot 1 must have d: the I arc at slot 0 bars I there transversely. At \(s_0\) slot 1 cannot be an I primary with d, since the identical triple is impossible at spacing 60. Thus d holds on an entire neighborhood in slot 1 by closedness, absence of I and the generic restriction of §3. This excludes d at slot 0 at \(s_0\), a contradiction.

Thus not all I intervals are homogeneous. By [the translation test](two-shared-primary-boundary.md) no J primary can be high either. All J boundaries are low robust triples by that same note. Each partners one end of the switching I interval, since the primary types cannot be antipodal. A fixed robust triple with a partial pole has at most three poles in total by the [partner tools §2](equal-four-1-contacts.md); one is X and each distinct partner here gives a different second pole. Hence each J exterior class has at most two members, proving the bound.

*Independently checked AI-assisted working proof; not peer reviewed.*
