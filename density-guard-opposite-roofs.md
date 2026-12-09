# Opposite roof bits are unavoidable at measurable density roots

AI-assisted research note, not peer reviewed. This removes the open-guard hypothesis from the **opposite-bit** half of the one-sided roof theorem, with a scale-sensitive quantitative statement. The equal-bit half is not extended here.

The Fourier argument below is elementary and belongs to the compensated-compactness framework of [Tartar (1990)](https://www.cambridge.org/core/journals/proceedings-of-the-royal-society-of-edinburgh-section-a-mathematics/article/abs/hmeasures-a-new-approach-for-studying-homogenisation-oscillations-and-concentration-effects-in-partial-differential-equations/2D9730E919AFEFFB96C8850A04081908). We use weak measurability in the sense of [OpenAI's five-colour obstruction](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex): monochromatic unit pairs have zero position-times-angle measure. The claim concerns actual configurations in such samples, not a transfer theorem for arbitrary four-site palette constraints.

## 1. Precise statement and pose conventions

Let \(c\) be a weak measurable proper plane coloring by finitely many labels. Let \(g\ne h\), and let \(L\) be a permissible graph on labels other than \(g\) for triangles rooted at \(g\) on a measurable mark \(M\subseteq A_g=\{c=g\}\). Thus for product-a.e. root and angle with root in \(M\), the two peripheral labels form an edge of \(L\). Assume \(L\setminus\{h\}\) is bipartite and choose one of its bipartition bits \(\beta\) (this includes a choice on isolated vertices). A \(gh\) hinge is an ordered unit edge from \(w\in M\) to \(w+u(t)\) of label \(h\). Its two roofs are \(w+u(t+\kappa),w+u(t-\kappa)\), where \(u(t)=(\cos t,\sin t)\), \(\kappa=\pi/3\). They are residual labels, meaning labels other than \(g,h\). An opposite hinge is one on which their \(\beta\) bits differ. Measure poses by \(dw\,dt/(2\pi)\).

**Quantitative theorem.** There are \(\delta,r_0>0\) such that, for every such sample and mark, every \(0<r<r_0\) and center \(x\) with
\[
                 |B(x,r)\setminus M|\le \delta\,|B(x,r)|,
\]
the mass of opposite hinges rooted in \(B(x,r)\cap M\) is at least \(\delta r^3\). The constants are nonnumeric; the argument gives them uniformly for fixed link and bipartition (and by a finite minimum over such data for any fixed finite label count).

In particular every positive-area mark \(M\) contains a positive pose mass of opposite hinges. So almost every actual \(g\) root has positive angular such mass whenever its permissible pruned rooted link is bipartite: otherwise use the positive-area subset with zero angular mass as the mark. No openness of any phase, fine roof label, or mark is used. These are measurable statements about actual pose laws, not an unconditional transfer of a four-site pattern rule to arbitrary colorings.

## 2. Six-slot code and scale

Suppose the quantitative theorem fails. Choose samples, marks \(M_n\), centers \(x_n\), and \(r_n\downarrow0\) such that
\[
 |B(x_n,r_n)\setminus M_n|=o(r_n^2),
 \qquad \operatorname{mass}(\text{opposite hinges rooted in }M_n\cap B(x_n,r_n))
                     =o(r_n^3).
\tag{1}
\]
This follows by setting both proposed thresholds to \(1/n\). Fix any angular centers \(t_n\) and pass to a subsequence with \(t_n\to t_*\) modulo \(2\pi\). Work on the same connected scaled cylinder \(D=B(0,1)\times(-1,1)\), with physical variables
\[
                       w=x_n+r_n W,\qquad t=t_n+r_n T.
\]
The center-angle Jacobian is \(r_n^3\). The complement of the mark occupies \(o(1)\) in this cylinder by the first part of (1). Discard also any pose at which a rotated slot \(j=0,\dots,5\) produces an opposite hinge. There is only the fixed factor six in its bound by the second part of (1), after multiplying by \(2\pi/r_n^3\); this bound is uniform over the entire choice of \(t_n\). Usual pose-null legality failures for the six exact triangles are removed by their root-angle changes of variables. Call the remaining scaled poses good.

At a good pose no slot has \(g\), and consecutive slots cannot both have \(h\). Thus at least three slots are residual. On consecutive residual slots the \(\beta\) bit flips. Across any omitted \(h\) slot its two residual roofs have equal bits, giving the parity for two steps instead of one. Going around the six slots, all residual sites consequently have one common adjusted bit \(\beta(c(w+u(t+j\kappa)))-j\) modulo two.

Let \(Y_{j,n}\) and \(Z_{j,n}\) be the indicator that slot \(j\) is residual and its adjusted bit is respectively plus or minus; define them at *all* scaled poses from the actual site labels, without imposing the good-pose test. They are indicators and \(Y_{j,n}Z_{j,n}=0\) everywhere. Put \(Y_n=\sum_jY_{j,n}\), \(Z_n=\sum_jZ_{j,n}\). At good poses \(Y_nZ_n=0\), \(Y_n+Z_n\ge3\), and each nonzero sum is at least three. The bad pose set has volume \(o(1)\).

## 3. Local compensated variance inequality

The six distinct characteristic vectors are
\[
 V_{j,n}(W,T)=(-Ju(t_n+r_nT+j\kappa),1),\qquad
 V_j=(-Ju(t_*+j\kappa),1) .
\]
Here \(J\) is quarter-turn. \(V_{j,n}\) has divergence zero, and its flow freezes the exact spatial position \(x_n+r_nW+u(t_n+r_nT+j\kappa)\). Therefore \(V_{j,n}\cdot\nabla Y_{j,n}=V_{j,n}\cdot\nabla Z_{j,n}=0\) distributionally. One may see this through the exact flow \((W,T)\mapsto (W+[u(t_n+r_nT+j\kappa)-u(t_n+r_n(T+s)+j\kappa)]/r_n,T+s)\), a nonsingular volume-preserving translation in \(W\) at fixed time. On compact scaled subsets, the vector discrepancy is \(O(r_n+|t_n-t_*|)\). Thus for any fixed real \(\lambda\) and \(f_{j,n}=Y_{j,n}-\lambda Z_{j,n}\),
\[
 V_j\cdot\nabla f_{j,n}
   =\operatorname{div}((V_j-V_{j,n}) f_{j,n})\longrightarrow0
                     \quad\text{in }H^{-1}_{\mathrm{loc}} .
\]
All functions are uniformly bounded for fixed \(\lambda\). Extract local weak-* limits of the \(Y_{j,n},Z_{j,n}\) and of the finitely many needed quadratic products. Denote the limit of a product by an overline, not by a product of limits. Each limit signal also has zero derivative along \(V_j\).

For a real \(\psi\in C_c^\infty(D)\), put \(F_{j,n}=\psi(f_{j,n}-\overline{f_j})\), zero extended to \(\mathbb R^3\). Then \(V_j\cdot\nabla F_{j,n}\to0\) in global \(H^{-1}\). The localized previous divergence term is small there (multiplication by a fixed smooth cutoff preserves the estimate); the other term is \((V_j\cdot\nabla\psi)(f_{j,n}-\overline{f_j})\), weakly zero in \(L^2\) on a common compact set and hence strongly zero in \(H^{-1}\). The latter assertion follows for example by splitting Fourier space into a bounded region, where the Fourier transforms tend to zero pointwise under weak convergence and are bounded, and its complement, where the \(H^{-1}\) weight is small.

Every three distinct \(V_j\) are linearly independent, since three distinct points on a circle are not collinear after appending coordinate 1. Hence for a sufficiently small fixed \(\eta>0\), any nonzero \(\xi\) lies in at most two cones
\[
                        |\xi\cdot V_j|\le\eta|\xi|.
\]
Outside its cone, \(\widehat F_{j,n}\) tends to zero in \(L^2\): at \(|\xi|\ge1\) this follows from the derivative \(H^{-1}\) estimate, and the bounded-frequency contribution is small by compact support and weak convergence. Keeping just the cone parts in Plancherel, at each frequency at most two terms remain, so \(|\sum_j a_j|^2\le2\sum_j|a_j|^2\). The dropped parts cost \(o(1)\) in \(L^2\), with uniformly bounded norms. Passing to the limit proves the localized inequality, and varying \(\psi\) gives a.e.
\[
 \overline{\big(\sum_j f_j\big)^2}
      -\big(\sum_j\overline{f_j}\big)^2
 \ \le\
 2\sum_j\left(\overline{f_j^2}-(\overline{f_j})^2\right).
\tag{2}
\]
This is a defect variance of the **weak limits of the quadratic products**, not the variance of averaged spatial limits. It holds simultaneously for rational \(\lambda\) and then for every real \(\lambda\) by polynomial continuity. No independence of the scaled pose laws has been assumed.

## 4. Hard limit, then angular propagation

Write \(a=\overline Y\) and \(b=\overline Z\). Since the bad volume tends to zero, the good-pose facts imply
\[
 a+b\ge3,\quad \overline{YZ}=0,\quad
 \overline{Y^2}\ge3a,\quad \overline{Z^2}\ge3b .
\]
If \(a,b>0\), choose \(\lambda=a/b\) in (2). The left side is at least \(3(a+\lambda^2 b)\) because \(a-\lambda b=0\); the right side is at most \(2(a+\lambda^2 b)\) since \(f_{j,n}^2=Y_{j,n}+\lambda^2 Z_{j,n}\) exactly. Contradiction. Thus the limiting pose state is a hard bit, plus where \(a>0\) and minus where \(b>0\).

For each \(j\), the two nonnegative limit signals are invariant along the linear flow of \(V_j\), by their zero transport derivative and slicing parallel to that direction. Declare \(j\) active where the sum of those signals is positive. At least three are active a.e., as each is at most one and their sum is at least three. Along an active fiber the positive signal fixes the pose's hard bit, and that bit is invariant. The [full-rank active-fiber lemma](active-fiber-rigidity-one-open-guard.md) now gives a.e. constancy of the limit state on \(D\). Briefly, its proof in this linear setting has two steps. Each point of an essential state support has a triple of active roles on a positive nearby state mark, by a finite pigeonhole argument. Translating along any role of that triple keeps the support, so at a closest point to an exterior open ball all three directions would be tangent to the ball, impossible. Each nonempty support is therefore all of the connected chart. Conversely for a.e. start of that state, three successive moves may always choose distinct active roles at each waypoint, by Fubini in the start and control times. Among finitely many ordered triples one has legal control subsets of a uniform positive fraction; its endpoint map has a constant nonzero determinant. This gives a uniform positive state's lower density at nearby support points; two states with full support would contradict Lebesgue density. Thus only one state occurs.

If the limit is plus, for example, \(\int_D Z_n\to0\), by exhausting the bounded cylinder with compact subsets and using the uniform bound. On good poses of the wrong sign \(Z_n\ge3\), so plus occupies \(1-o(1)\) of the *whole* scaled cylinder including the lost mark volume; similarly for the minus case. The argument applies to any sequence \(t_n\) by compactness of the angle and the nondegenerate triple geometry. Consequently for each sufficiently late \(n\), *every* angular interval \(I(t_0,r_n)=\{t:|t-t_0|<r_n\}\), combined with the SAME full spatial disk \(B(x_n,r_n)\), has one adjusted bit on more than \(7/8\) of its full product volume. To be precise, if this assertion failed there would be a subsequence and bad angular centers; the above extraction at precisely those centers contradicts failure. No smaller spatial subbox is substituted here.

Two angular centers at distance at most \(r_n\) give intervals with overlap of length at least \(r_n\), hence the corresponding products overlap in at least half their common total volume. Opposite dominant bits would make their overlap smaller than \(1/4\) of that volume (union of the two exceptional sets, which already include the missing mark and all bad poses). Thus dominant bits agree across each such step, and a finite chain covers the whole circle. But the good-pose code is toggled by the exact shift \(t\mapsto t+\kappa\): the six roles cyclically permute, and the parity of each role changes. The rotation also preserves the root mark and the good-pose set, because we removed opposite hinges at **all six** slots. It swaps the dominant bits of intervals centered \(t_0\) and \(t_0+\kappa\), contradiction. This establishes the quantitative theorem.

For omitted independent sets of labels rather than a single \(h\), the proof equally shows some omitted-name hinge has opposite bits, using summed defect over the omitted types. The other argument (forcing equal-bit hinges) does not follow from (2): under all-opposite hypotheses the omitted-color flags merely have even parity and two compatible slots can carry the same first-order oscillation on their shared characteristic line. No solution of that distinct case or of unrestricted 6 vs 7 is claimed.
