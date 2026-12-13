# Equal-type degree comparisons on nonclear circles

Retain the hypothesis that no two robust cycle sites at unit distance share two labels. Let \(p,q\in Z\) have the same type \(A\), and orient the complementary triple \(B\) once. At each center take a [switched trace](switched-torus-trace.md), allowing also the whole-disk cluster implementation of [degree transport](switched-degree-transport.md). Let \(d_p,d_q\) be the literal degrees of their monotone selections. They are three modulo six by [the switched degree theorem](switched-three-hue-degree.md).

**Theorem.** For distinct centers and arbitrary choices of the two traces,
\[
 \begin{array}{ll}
       |p-q|<1 &\Longrightarrow\ d_p=d_q,\\
       1<|p-q|<2 &\Longrightarrow\ d_p=-d_q .
 \end{array}
\]
At distance two, if the **midpoint belongs to \(Z\)**, the degrees have opposite signs. Consequently distance strictly below one is an equivalence relation on sites of one type, and a **closed unit disk centered at a site of \(Z\)** meets at most two such classes of any fixed type.

Use degrees for angles and put \(p=0,q=(D,0)\), \(P_t=e_t,Q_s=q-e_s\) with \(e_t=(\cos t,\sin t)\). Both parameters are positively oriented. The distance \(D=1\) is already excluded. The proof uses the geometry of [the equal-type outer gap, §§2–3](equal-triple-outer-gap.md) and [the sign theorem, §§1–2](equal-triple-degree-sign.md), but not their clearance hypotheses or generic perturbations of centers.

## 1. A cross-contact chamber

Call a bearing \(t\) strictly good when \(|q-e_t|<\sqrt3\), and likewise for \(s\). We use regular branches of contacts \(|P_t-Q_s|=1\), with both bearings strictly good, on which the two parameters vary strictly monotonically and the contact is transverse on both circles. For \(D<1\) we use any such branch. For \(1<D\le2\) we use only \(0<t,s<\beta\), where \(\cos\beta=(D^2-2)/(2D)\).

If the same label occurs in both angular fibers at a contact on the branch, both occurrences are endpoints of every representing horizontal interval, and hence are actual closed-support positions. To see this, the two intervals have length at most \(60^\circ\), with weakly near or weakly far endpoint comparisons throughout by the component sign lemma. In the near case the circular sublevel sets for distances at most one, with one argument fixed, are arcs shorter than a semicircle since \(D\ne1\) and neither center lies on the other's circle. Thus the interior of either interval has strict comparison against either endpoint of the other. Applying this on both sides gives the claim.

In the far case, with one **strictly good** bearing fixed, the opposite open arc of strict near comparisons has length
\[
                    2\arccos(|q-e_t|/2)>60^\circ .
\]
An interval of length at most \(60^\circ\) with endpoints weakly far therefore cannot meet this open nearer arc. If both endpoints of either interval are strictly good, this observation first gives weakly far comparisons for those endpoints against the whole other interval. Apply it to the strictly good tested bearing there. The equality contact must be at the endpoint of the first interval by transversality; applying the same test at the other strictly good bearing gives the other endpoint.

Otherwise both intervals have a non-strictly-good endpoint. For \(D<1\) each such endpoint \(v\) is strictly between \(120^\circ\) and \(240^\circ\) modulo a turn, and neither interval contains zero. The nearer arc for that endpoint contains zero since
\[
                |e_v-q+e_0|^2=1+(1-D)^2+2(1-D)\cos v<1 .
\]
A weakly far-ended interval missing zero therefore cannot enter that arc. For \(1<D\le2\) both intervals are in \([0,180^\circ)\) and each non-strictly-good endpoint \(v\) is positive. Indeed \(\beta\in[60,120)\) and the intervals contain a positive bearing below \(\beta\); the possibility of starting at zero when \(\beta=60\) is harmless. The nearer arc if present is centered at a negative argument between \(-90^\circ\) and zero, and misses zero since
\[
                    |e_v-q+e_0|^2-1=(D-1)(D-1-2\cos v)>0.
\]
It cannot reach \(-180^\circ\) either. Thus all endpoint-against-interval comparisons are weakly far. Apply the strict-good test at the two given bearings to finish.

The chamber argument of [the switched degree proof, §§1–3](switched-three-hue-degree.md) now applies along the branch. We spell out the adjustments.

* Give the branch a running parameter. On actual common labels the comparison rule corresponding to (2) there uses the sign of the distance change when moving one bearing with the other fixed. These changes on the two circles have opposite signs for the same sense of parameter change, by differentiation of the contact identity and transversality. For a virtual-interval approach the other endpoint in its limiting interval has that same strict sign, since the distance sublevel and superlevel arcs at the contact both have length greater than \(60^\circ\). Thus the proof of that rule still applies.
* Simultaneous common labels are absent on a dense open set of the branch, since an interval of one common label would give transverse actual contact throughout. If a common edge occurs, the strict point on a nondegenerate witness for the other position gives absence of both labels on one short side, both in the fiber levels and in actual closed supports. The actual complementary triple \(B\) covers both circles by [the six-switch proof, §1](six-complementary-switches.md). Thus the common-edge proof applies unchanged: both positions are outside \(Z\), with the two absent sides opposite, and no second common edge. The argument uses only the two actual contact positions and the shared triple \(B\).
* Upper semicontinuity and the same list of bad integer increments then give one chamber for the cross difference \(H_q(s)-H_p(t)\) at every pair with disjoint fiber vertex lists. The increments are read with respect to the branch parameter, even if one bearing decreases.

For use at prescribed **interior** parameter values, the chamber inequalities also hold for the following scalar lifts. Take the minimum integer level of each \(H\) on the dense open set where the fiber is locally constant, then take its lower limit through that set at every angle. Such locally constant angles are dense since there are only finitely many possible interval values on a compact window, with closed membership loci for integer levels. These scalar lifts \(F,G\) preserve their periods. On any branch the lower limits may be taken on a common dense open set where both functions are locally constant on their respective circles and the lists are disjoint; pulling back by the local parameter homeomorphisms preserves density. The inequalities pass to lower limits since each has the form \(f+c\le g\). The same reasoning applies to the intrinsic shifts:
\[
             |F(t+60)-F(t)-d_p/2|\le1/2,\qquad
             |G(s+60)-G(s)-d_q/2|\le1/2 .                       \tag{1}
\]

## 2. The strict distance ranges

When \(0<D<1\), let \(A_*(t)\) be the next counterclockwise bearing among the three unit summands
\[
                       e_t+e_a+e_b=q .
\]
As in [the outer gap, §3](equal-triple-outer-gap.md), all cyclic gaps are strictly between zero and \(180^\circ\), since a coincidence or opposition would require \(D\ge1\), and the order continues from \(D=0\). The map \(A_*\) is increasing, with third iterate one full turn; both contact derivatives are nonzero by the distinct, nonopposite summands. Choose \(b_0\in(30,60)\) with \(2\cos b_0=(\sqrt3D+\sqrt{4-D^2})/2\). Put \(t_0=-30-b_0,\ s_0=-30+b_0\). Then
\[
                  A_*(t_0)=s_0,\qquad A_*(t_0+60)=s_0+60
\]
by the two vector sums in the cited proof. Throughout a neighborhood of this interval both bearings are strictly good, since they lie between \(-90^\circ\) and \(90^\circ\). Comparing \(G(A_*(t))-F(t)\) at the two ends and using (1) gives \(|d_p-d_q|/2\le2\). The degrees are congruent modulo six, hence equal.

For \(1<D<2\) take the branch
\[
 \ell=2\cos v,\quad m(v)=\arccos\frac{D^2+\ell^2-1}{2D\ell},
 \quad (t,s)=(m(v)-v,m(v)+v),\quad -30\le v\le30 .
\]
It lies strictly in \(0<t,s<\beta\) by [the sign theorem, §1](equal-triple-degree-sign.md). It is regular: the third summand \(q-e_t-e_s\) has negative vertical coordinate, whereas both other summands have positive vertical coordinate. Thus no coincidence with it occurs, and opposition would give \(D=1\). In particular neither contact derivative vanishes; the two bearings vary monotonically in opposite senses. At the endpoints the ordered pairs are \((a+60,a),(a,a+60)\) for one \(a>0\). Comparing \(G(s)-F(t)\) and using (1) gives \(|d_p+d_q|/2\le2\), hence \(d_p=-d_q\).

## 3. The antipodal case with midpoint in \(Z\)

Let \(D=2\) and \(P_0=Q_0\in Z\). The same branch is regular in its open interval with endpoint pairs \((60,0),(0,60)\), by the same argument (or continuity and strict monotonicity). At each endpoint use *one-sided* choices of integer levels on a sequence of branch parameters tending to that endpoint from the interior. Require the intrinsic inequalities also on the shifts by \(60^\circ\) forward from the near-zero arguments and backward from the near-\(60^\circ\) arguments. These are simultaneous dense open requirements by the local homeomorphisms. Pass to subsequences on which all the chosen levels are fixed. Denote the two endpoint limits by \(f_0,f_{60},g_0,g_{60}\); these are integers in the respective closed limiting fibers, not necessarily values of the scalar lower limits. They obey
\[
                       |(f_{60}-f_0)+(g_{60}-g_0)|\le1          \tag{2}
\]
by the common cross chamber.

Suppose the degrees have the same sign and orient the triangle so both are positive. Each intrinsic forward step is at least one. At zero each fiber has length at most one: a path of length two would require all three labels of \(B\) as actual ones at the midpoint, impossible since this midpoint is a cycle site at unit distance from \(p\) and so has only two \(B\) labels. Comparing the shift backward from near \(60^\circ\) to its value in the limiting zero fiber gives \(f_{60}-f_0\ge0\) and \(g_{60}-g_0\ge0\). Thus one difference is zero; say \(f_{60}=f_0\).

The same backward comparison forces a step in the zero fiber from \(f_0-1\) to \(f_0\), so these are precisely the two actual \(B\) labels at the midpoint. The forward comparison from near zero forces a step in the \(60^\circ\) fiber from \(f_0\) to \(f_0+1\), putting that third \(B\) label in the actual support at \(P_{60}\).

If also \(g_{60}=g_0\), then the two zero fibers each step to their selected value from the preceding one, on the same pair and in the same orientation. Thus \(f_0\equiv g_0\bmod3\), contradicting the cross chamber for \(g_0-f_{60}\). Therefore \(g_{60}-g_0=1\). The two differences \(g_0-f_{60},g_{60}-f_0\) lie in a common chamber, so \(g_0-f_{60}\equiv1\bmod3\). This is the label at \(P_{60}\) just shown to be the third one, absent at \(Q_0\).

It cannot occur even virtually at \(Q_0\). Indeed the horizontal interval representing it there would have zero strictly in its interior, since every endpoint is actual support. Its two endpoints would have strictly opposite comparisons to \(P_{60}\): the contacts on the \(Q\) circle are exactly at \(0,60^\circ\) or \(0,-60^\circ\) modulo a turn, and the interval length is at most \(60^\circ\). This violates nonstraddling since both endpoints belong to one actual component and \(P_{60}\) supports that label. This contradiction proves the opposite-sign assertion.

## 4. Classes

Choose any one trace at each site of each fixed type. Two successive distances below one between sites of that type keep the same degree, so by the triangle inequality and §2 the endpoints have distance below one as well (distance one is excluded by hypothesis). Thus this is an equivalence relation. Its classes are bounded, closed and hence compact: a limit of sites of one class still supports its triple and is in \(Z\), and cannot be exactly one from a member. For distinct classes meeting a common closed unit disk centered at a site of \(Z\), the chosen members there have opposite degree signs, using §3 if they are antipodes. At most two classes can therefore meet that disk.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
