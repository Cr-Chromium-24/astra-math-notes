# An active path at every five-site without high-to-high pair entry

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use a sample terminal for [ordinary preparation, §2](nonfull-edge-preparation.md). The list \(S(x)\) records the closed hues at \(x\); a site is high if its list has at least four letters. The unit circle about \(x\) is \(\Gamma_x\), and a pair of labels from \(S(x)\) is active if it is the exact list on some open subarc of that circle. Assume:

* No high edge (high sites at distance one) has more than three common labels.
* There is no entry: no high site has exact active-pair intervals on its circle arbitrarily near a high neighbor.

**Theorem.** At every order-five site \(O\) the active graph on its five letters contains a path on four distinct vertices. More precisely it is either such a three-edge path and an isolated vertex, a path on five vertices, or a five-cycle.

This replaces the assumption of no high neighbors in the active-graph argument of [the five-pole incidence proof, §§2–3](edgeless-five-ends.md) by the two conditions above. The new issue is a rank reversal at a high neighbor with a central triple on one side. We make no assumptions of isolated switches, finitely many arcs, or stronger preparation at order two.

## 1. Three ranks

Put \(O=0\) and let \(q\) be the missing label. The other five are called central. Use the [local tools, §1](three-shared-active-entry.md), the [four–five common-neighbor rule](three-shared-five-poles.md), and [list deletion](active-pair-list-deletion.md). In particular a high neighbor is a four-site with \(q\) and three central labels; its adjacent slots on \(\Gamma_O\) are low. On its own circle the two letters outside its list cover a neighborhood of \(O\), by no entry and the four-site central-only interval test.

The active graph \(E\) at \(O\) has maximum degree two, since active letters have robust degree at least two and active pairs are nonrobust. Suppose the five letters split into a triple \(D\) and a pair \(L\) with no active edge across. We will contradict this assumption.

Use angular slots spaced by 60 degrees on \(\Gamma_O\). Generic parameters have locally constant lists in all six slots; these form a dense open set by the finite closed cover. Adjacent generic lists are disjoint by transversality. **Opposite generic slots together use at most three central letters.** Otherwise at \(O\) small opposite open tangent sectors miss at least four central letters by bracketing on the two opposite arcs. The only possible remaining label would then straddle its unit witness at \(O\), using two opposite directions with nonzero projection, contrary to nonstraddling. Generic slots are low: on any putative open interval of four-label lists, each four-site would have all its pairs robust, contrary to [four-site activation](three-shared-active-entry.md).

Give each generic slot one of three ordered ranks \(D>K>L\):
\(K\) if \(q\) occurs, and otherwise the part containing at least two members of its list. Indeed no central singleton is possible, a central pair must be active, and a central triple has a majority. Take the closures of these traces. The extreme ranks cannot meet, by the three-central-letter limit at **all** slots from the high-edge hypothesis. At generic adjacent slots the ranks differ, since two pairs within either part intersect.

There must be two adjacent slots lying in the same two rank closures. Otherwise the comparison of ranks from an angle to the one 60 degrees ahead has constant sign on generic parameters. Indeed at a common limit of opposite comparisons, the sets of limiting ranks in each slot are singletons or consecutive pairs, so a strict reversal requires the same consecutive pair in both. Absent this, connectedness gives constancy, impossible around a generic six-slot orbit.

Two such slots cannot both be low. They would have \(q\) and a common central letter \(h\), each with just one further central letter. At one of them, say \(P\), consider the circle of the other \(R\) near \(P\). If \(qh\) is nonrobust at \(P\) or robust at \(R\), a list confined to \(qh\) there is impossible. Indeed singletons fail against \(R\); the pair would be robust at its location and would give a ball using just these two hues at a point of \(\Gamma_R\). Thus the remaining letter would pass through \(P\) against \(O\), impossible. Hence \(qh\) must be robust at \(P\) and nonrobust at \(R\), contradicted by reversal. Two high slots are impossible by [triangle entry](three-shared-five-triangle.md).

## 2. A forced hexagon

Name the high slot \(X\). Near it the generic non-\(K\) slots must have the exact central triple \(T=S(X)\setminus\{q\}\) by no entry. So \(q\) fails to pass through \(X\) on \(\Gamma_O\). By the four–five rule its low neighbor retaining \(q\) has exactly \(qxy\) with \(x\in T,\ y\notin T\), and \(qx\) activates at \(X\), \(xy\) at \(O\). The common extreme cannot be \(L\), as this would give \(L\subset T\) yet \(y\in L\). Consequently after naming
\[
        D=\{i,j,d\},\quad L=\{\ell,e\},\qquad
        T=ij\ell,\quad x=i,\quad y=d.
\]
The other adjacent slot also has \(qid\): its alternatives would activate \(ie\) or \(de\) at \(O\), both across the partition.

Write \(e_\theta\) for the unit vector at angle \(\theta\) in degrees. Normalize the hexagon in cyclic order as
\[
 X=e_0,\quad Y=e_{60},\quad A=e_{120},\quad C=e_{180},\quad
 B=e_{240},\quad Z=e_{300}.
\]
Subscripts \(s\) denote simultaneous angular shifts by \(s\). For all sufficiently small generic shifts, by closedness and no entry at \(X\) from \(O\), there are two phases:

* \(X_s=ij\ell\), with \(Y_s,Z_s\) carrying \(q\) and \(A_s,B_s\) central only;
* \(X_s\) carries \(q\), with \(Y_s,Z_s\) exact \(id\) and \(A_s,B_s\) carrying \(q\).

Here and below a slot equated to a word denotes its list. In the first phase \(Y_s,Z_s\) cannot be central only since they could only use \(d\). In the second, if \(A_s\) were central only it would need two letters outside \(id\) by adjacency to \(Y_s\), contradicting the opposite bound with \(Z_s\); similarly for \(B_s\).

We can arrange a whole lower arm of the first phase and cofinal open intervals of the second phase above zero, for generic shifts. Indeed both phases accumulate initially. In a sufficiently small interval take a component of the open complement of the closure of the second phase containing a first-phase parameter, with an endpoint in the interval. Use that endpoint and reflect if needed. The lists at \(X,Y,Z\) persist at this new origin: they retain the unions from both phases, and can only shrink from the original lists. Thus the four–five rule and the description above apply anew, with \(i\) still the unique retained one of \(i,d\) at \(X\). All compulsory labels on the lower arm persist throughout by closedness. No assertion about a whole upper arm is needed.

Both \(A,B\) retain \(q\) and at least two central letters. If one is low it has exactly \(q\ell e\), activating \(\ell e\) at \(O\) on lower intervals. Indeed a low slot with a pair in \(D\) would violate the low-low comparison with \(Y\) or \(Z\), and a mixed pair cannot be active.

If \(A\) is high it has \(q\) and a central triple, with that triple on the lower arm. Its adjacent \(Y=qid\) is a single in the four–five rule, so the triple contains just one of \(i,d\). It must contain \(d\). Indeed the exact \(qi\) intervals on \(\Gamma_X\) cofinal at \(Y\) translate by \(-X\) to intervals near \(A\) where \(q,i\) are both barred, by transversality. This gives **all three** central letters of \(A\) there generically by no entry. Similarly at \(B\). Thus each high one has list
\[
                      qd + \text{two of } j,\ell,e.
\]
If it retains \(j\), then its other neighbor \(C\) has exactly \(qid\). In fact the single at \(Y\) or \(Z\) shows \(qd\) active at this high slot; any other option for \(C\) would activate \(d\) or \(i\) paired across the partition with the missing member of \(L\) at \(O\). In this case \(C_s=id\) on generic second-phase shifts by adjacency to a \(q\) slot and the central singleton test.

## 3. Compulsory directions

An actual one-sided arm in a hue at a site pointing strictly toward a unit neighbor confines that hue near the neighbor to the closed disk about the site. A strict projection away forces the closed exterior. These facts follow by nonstraddling. Below an indicated direction on a circle is its one-sided tangent.

The lower \(i\) arm at \(X\) points at 270, away from \(Y\) and toward \(Z\). Therefore \(i\) is barred on \(\Gamma_A\) at \(Y\) toward 270, which enters the disk of \(X\), and on \(\Gamma_B\) at \(Z\) toward 270, which exits it. Both tests force actual \(d\) arms. For a low \(A\) or \(B\) this is complementary coverage of the exact triple \(q\ell e\), leaving \(i,d\) before the exclusion. For a high one it is the singleton obstruction: only \(q,d\) remain and both are central for that circle.

Consequently near \(O\) the support of \(d\) lies inside or on the disk of \(Y\) and outside or on that of \(Z\), so its limiting directions lie in \([30,150]\). On \(\Gamma_X\) at \(O\) toward 270 the \(d,e\) cover therefore gives an actual \(e\) arm.

Whenever \(A\) retains \(\ell,e\), the circle of \(Y=qid\) near \(A\) is covered by \(\ell,e\): complementary coverage allows \(j,\ell,e\) and \(A\) lacks \(j\). The \(e\) arm at \(O\) points away from \(A\); on this circle toward 270 at \(A\) we enter the disk of \(O\), so \(\ell\) is compulsory. Likewise if \(B\) retains \(\ell,e\), on the circle of \(Z\) at \(B\) toward 270 we exit the disk of \(O\) whereas the \(e\) arm at \(O\) points toward \(B\); again \(\ell\) is compulsory. Thus for the full limiting directions of \(\ell\) at \(O\), measured modulo 360,
\[
 A\text{ retaining }\ell,e \ \Longrightarrow\ [30,210],\qquad
 B\text{ retaining }\ell,e \ \Longrightarrow\ [330,510].
\]

## 4. A pin for robust contacts

Since \(\Gamma_Y\) and \(\Gamma_Z\) are both covered by \(j,\ell\) near \(X\), every sufficiently near robust \(j\ell\) contact site at \(O\) lies on \(\Gamma_X\). In detail, project any sufficiently close common nondegenerate continuum of \(j,\ell\) to the nearby intersections of its points' unit circles with \(\Gamma_Y\) at \(X\), and similarly with \(\Gamma_Z\). Both intersections are transverse to \(\Gamma_O\). Each projection is constant: otherwise an intermediate position strictly straddles one in distance from the continuum, by local strict monotonicity, so neither letter could occur. The two constant values coincide since otherwise the continuum lies on two different unit circles. Their only possible common value near \(X\) is \(X\) itself, as \(\Gamma_Y\cap\Gamma_Z=\{X,O\}\). Thus all these continua lie on \(\Gamma_X\), and so do the nearby sites with this robust edge. This conclusion does **not** exclude robustness at \(O\).

In particular, every such site near \(O\) also carries \(d\) or \(e\) by the exterior cover on \(\Gamma_X\). We will use the same pin with cyclically changed slots when the two neighbors of another high slot both have \(qid\).

## 5. At least one of \(A,B\) low

Now \(\ell e\) is active at \(O\). Sufficiently near \(O\) every list missing \(i,d\) lies in just one of
\[
                              \{\ell\},\quad\{j,e\}.
\]
Indeed within \(j,\ell,e\) simultaneous \(\ell,e\) would require order at least four by the [prepared triple rule](prepared-triple-rule.md). An exact \(j\ell\) pair is robust and thus impossible by the pin and the required extra letter there.

Apply [list deletion](active-pair-list-deletion.md) to \(id\). At each interior activation radius one of the two opposite tangent sectors at \(O\) must be genuine \(\ell\). Take arbitrarily small positive shifts \(s\) in a second-phase open interval, so \(Y_s,Z_s\) are interior \(id\) positions. If \(A\) retains \(\ell,e\), §3 selects \(150+s\) among the tangents at \(Y_s\) and \(30+s\) at \(Z_s\). These two \(\ell\) directions straddle against \(X\).

Otherwise \(A\) is high retaining \(j\), \(B\) low, and \(C_s\) is also interior \(id\). The restriction from \(B\) selects \(330+s\) at \(Y_s\) and \(90+s\) at \(C_s\), again straddling against \(X\). This proves the contradiction whenever at least one of \(A,B\) is low.

## 6. Both \(A,B\) high

Their lower \(d\) arms have directions 30 at \(A\) and 150 at \(B\), respectively toward \(Y\) and away from \(Z\). Thus on \(\Gamma_X\) at \(Y\) toward 30, outside the disk of \(A\), and at \(Z\) toward 150, inside the disk of \(B\), only \(q,i\) remain. Both are compulsory. These \(i\) arms point away from \(O\) at \(Y\) and toward \(O\) at \(Z\), barring \(i\) on \(\Gamma_A\) at \(O\) toward 30 and on \(\Gamma_B\) at \(O\) toward 150.

For \(W=A,B\) let \(f_W\) be the missing member of \(j,\ell,e\). The exterior cover \(i,f_W\) on \(\Gamma_W\) now gives actual arms at \(O\)
\[
                 f_A:30,\qquad f_B:150,\qquad e:270
\]
using §3. The three letters must differ. If all three agree these directions strictly straddle against every possible witness, yet that letter is witnessed. If just two agree, the third slot witnesses their common label, and the corresponding directions again strictly straddle. Explicitly the witnesses are \(X\) for the first two, \(B\) for the first and last, \(A\) for the second and last.

Thus \(f_A,f_B\) are \(j,\ell\) in some order, so one of \(A,B\) retains \(j\), giving \(C=qid\). The alternating high slots \(X,A,B\) each have two \(qid\) neighbors. By §4 applied to all three, every pair in \(j,\ell,e\) has its nearby robust contacts pinned to its own one of the circles \(\Gamma_X,\Gamma_A,\Gamma_B\), according to which high slot retains that pair. Each pin requires a further label by exterior coverage. These three circles intersect pairwise only at \(O\) in a sufficiently small neighborhood. It follows that every list missing \(i,d\) near \(O\) is a singleton: an exact pair is impossible by the required extra on its pin, and a triple would require at least two robust edges by connectedness, hence two pins. List deletion for \(id\) would now have to represent three singleton classes in two sectors. This is impossible.

The partition is excluded. With maximum degree two, a graph on five vertices whose components all have size at most three always admits the excluded partition. Thus there is a path or cycle on four or five vertices, and the four-cycle is ruled out by [the five-site projection test](five-cusp-projections.md). This proves the theorem.
