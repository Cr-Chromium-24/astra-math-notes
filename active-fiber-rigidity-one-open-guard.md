# Full-rank active fibers forbid a nonconstant finite pose state

AI-assisted working manuscript, independently cross-checked but not peer reviewed. This removes the need for an open *second* guard or a ghost-pose continuum in the all-equal-roof branch of a one-sided palette argument. It forces a different-roof occurrence under stated hypotheses, not an unrestricted six-color exclusion.

## 1. Measurable finite-state active-fiber rigidity

Let \(D\) be a connected open \(n\)-dimensional domain (or connected smooth manifold, with any fixed smooth volume). Let \(\phi_i^s\) be the local flows of finitely many \(C^1\) vector fields \(X_i\). Let \(b:D\to F\) be a measurable map to a finite set. There are measurable activity sets \(A_i\) satisfying:

* for almost every \(p\), the active fields \(X_i(p)\) with \(p\in A_i\) include an independent \(n\)-tuple;
* near every point of \(D\), all such selected \(n\)-tuples can be taken uniformly transverse, in the following precise sense: there is \(c>0\) so that every \(p\) in the neighborhood, outside a fixed null set, has an active tuple whose smallest singular value is at least \(c\);
* for each fixed sufficiently small \(s\), whenever \(p\in A_i\) and the local flow remains in \(D\), one has \(b(\phi_i^s(p))=b(p)\) for almost every such \(p\).

For the density upgrade below it suffices to impose the stronger **finite-direction hypothesis** that every \(n\) distinct fields is independent everywhere and at least \(n\) distinct fields are active a.e. This is the hypothesis used in the application, and avoids assuming general adaptive transversality after previous steps. We claim \(b\) is constant a.e. under this stronger hypothesis.

For a state \(a\), put \(E=\{b=a\}\) and let \(H\) be its relative essential support, the relatively closed set of points with positive \(E\) measure in every neighborhood. At \(p\in H\), by the finite union and the active count, there is one \(n\)-tuple \(I\) such that \(p\) is in the essential support of \(E\cap\bigcap_{i\in I}A_i\). For each fixed sufficiently small \(s\), local smooth nonsingularity and the invariance property send positive measure of this marked set near \(p\) into \(E\) near \(\phi_i^s(p)\). Thus for each \(i\in I\) the entire small positive and negative flow arc through \(p\) lies in \(H\). This does not require the possibly exceptional point \(p\) itself to be active.

If \(H\) is nonempty and not all of \(D\), choose a relative boundary point \(p_0\in D\) and an exterior point \(q\) sufficiently close to \(p_0\) that a nearest point \(p\in H\) to \(q\) exists in a single coordinate chart compactly contained in \(D\). For this elementary step, minimize coordinate Euclidean distance in a small closed ball about \(p_0\): \(p_0\) is a competitor, and when \(q\) is close the minimizing point is not on that ball's boundary. Since \(q\notin H\), the distance is positive. Each of the flow arcs through \(p\) in \(H\) keeps squared distance from \(q\) at least its value at time zero. Hence \((p-q)\cdot X_i(p)=0\) for every \(i\in I\), contradicting spanning. Thus every nonempty essential state support is all of \(D\).

To rule out two states with the same full support, we prove a stronger, quantitative **local lower-density bound**. Fix a chart compact subset and a sufficiently small uniform parameter cube; trajectories for all the following finite flows stay within a slightly larger chart. For each ordered tuple \(I=(i_1,\ldots,i_n)\) of distinct indices, consider its endpoint map
\[
 \Phi_{I,p}(s_1,\ldots,s_n)
 =\phi_{i_n}^{s_n}\circ\cdots\circ\phi_{i_1}^{s_1}(p).
\]
At zero its derivative matrix has columns \(X_{i_j}(p)\), with a uniform positive least singular value over the compact set and all distinct tuples. By continuity its derivative throughout a sufficiently small parameter cube is uniformly close to that matrix. Integrating the error on a line segment in the convex cube gives injectivity and a uniform positive Jacobian lower bound there. Speed bounds put all endpoints in \(B(p,C\epsilon)\) for \(|s_j|\le\epsilon\).

For almost every starting \(p\), the activity count and the fixed-time invariance law hold at all intermediate poses for a.e. parameter vector and *every* choice of the finite index sequence. This is Fubini in \(p\) and the times, since for fixed times all finite compositions of local flows are nonsingular. For each such parameter vector one can choose an active \(i_1\) at \(p\), then an active \(i_2\ne i_1\) at its endpoint, and so on, always choosing a distinct index, as there are at least \(n\) active indices at every encountered good pose. Hence the union over the finite ordered distinct tuples of their legal parameter subsets covers the cube modulo null sets. At least one such subset has measure at least \((2\epsilon)^n/N\), with \(N\) the number of tuples. Every endpoint on a legal path retains the state of \(p\). The area formula and Jacobian lower bound therefore put at least \(c_1\epsilon^n\) of its state's volume inside \(B(p,C\epsilon)\), with \(c_1>0\) uniform on the compact chart. Fubini on a fixed cube makes the starting-point conull set work for all smaller cubes. This yields constants \(c_2,r_0>0\) such that for every \(p\in H\) in a smaller chart and \(0<r<r_0\), \(|B(p,r)\cap E|\ge c_2r^n\): choose a typical actual state-\(a\) point in \(B(p,r/2)\) and run paths of scale \(r/(2C)\). If two states had full supports, each would have this positive lower relative density at every point of the chart, contrary to Lebesgue density at an actual density-one point of either state. This proves the claim.

## 2. Consequence for one-sided bipartite roof palettes

Suppose a hypothetical weak measurable proper profile admits an open a.e. pure phase \(O_g\) (possibly after a profile-preserving normalization). Let \(h\ne g\) be any other name; no openness is assumed for \(h\). Suppose \(L_g\setminus\{h\}\) is bipartite, and the allowed apex set over a \(gh\) unit edge consists of two names \(a,b\) on opposite sides of some bipartition of that pruned link. Let \(\beta\) be the resulting bit on residual names, those other than \(g,h\). Then some positive pose measure of \(gh\) unit edges has different fine labels on its two equilateral roofs. In fact this holds centered at \(g\) in every nonempty open subset of \(O_g\).

Assume otherwise in one such subset, and restrict the root to a connected small ball \(B\) within it. Put \(\kappa=\pi/3\), \(u(t)=(\cos t,\sin t)\), and let the six shell slots of \((w,t)\in B\times S^1\) be \(w+u(t+j\kappa)\) for \(j=0,\ldots,5\). At product-a.e. pose every site uses its phase-density representative and all finite local unit constraints hold. No shell slot is \(g\), and consecutive slots cannot both be \(h\). Thus at least three distinct slots are residual. Consecutive residual slots flip \(\beta\), due to the bipartite root link. Across any omitted \(h\) slot its two adjacent residual slots are the two equilateral roofs of the \(gh\) hinge, so their labels (hence bits) agree by the assumed absence of different-roof hinges. Every gap between consecutive residual slots has length one or two. Consequently the parity-adjusted value \(\beta(c(w+u(t+j\kappa)))-j\bmod2\) is independent of the choice of residual \(j\). Denote it by \(b(w,t)\). In particular \(b(w,t+\kappa)=1-b(w,t)\) a.e.

For active slot \(j\) (the set where its label is residual), the local flow
\[
 \phi_j^s(w,t)
 =\bigl(w+u(t+j\kappa)-u(t+s+j\kappa),t+s\bigr)
\]
keeps that exact spatial slot fixed. It is nonsingular, in fact volume preserving in the root-angle coordinates. For each fixed \(s\), almost every pair of its starting and ending poses in the domain are legal; when the slot is active its label, index and parity-adjusted bit remain fixed, so the state is invariant. Its vector field is \(X_j=(-Ju(t+j\kappa),1)\), where \(J\) rotates by \(\pi/2\). Every three distinct \(X_j\) are linearly independent, since three distinct points on a circle are not collinear. Thus the strong finite-direction hypothesis of §1 applies in the three-dimensional open pose domain. It forces the state constant a.e., contradicting the toggle under \(\kappa\). No individual exceptional pose or regularity of the other five labels was used.

The all-equal-roof alternative therefore cannot occur with the central guard open. This does not eliminate different-roof hinges, establish open representatives for their other endpoints, or rule out any unexamined profile. The argument needs a genuine open root phase in this form, and does not replace it by mere density-one at a single root.


### Independent omitted label sets and larger roof lists

The same parity argument works if \(H\) is any independent set of
labels in \(L_g\), rather than a single omitted label. Suppose the
link induced by the remaining labels other than \(g\) is bipartite
and choose a bit for its bipartition. No two consecutive shell
slots can be omitted, so at least three active slots remain.
Both neighbors of an omitted slot are active. If their bits
always agreed at almost every pose about the open guard, the
parity-adjusted state and the fixed-slot proof above would apply
verbatim. Thus for at least one omitted label there is positive
pose measure of hinges whose roofs have opposite tested bits.
For a single omitted label this conclusion does not require any
bound on the number of allowed roof colors.

