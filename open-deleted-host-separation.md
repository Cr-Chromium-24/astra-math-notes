# Opposite essential-open deleted hosts cannot accumulate together

Research note developed and independently checked with OpenAI GPT-6.2 Astra Ultra; not peer reviewed. Fix the original weak measurable
coloring and E/F cut of the
[open-host note](essential-open-deleted-shell-host.md), with two deleted
phases \(A_a,A_b\). This gives compact separation within a fixed coloring;
it does **not** claim a uniform absolute separation, existence of
essential open deleted domains, or irreducibility of arbitrary cuts.

Let \(U_E\) be the union of the essential open components of the two
deleted phases whose shells have retained host \(E\), and define \(U_F\)
analogously. By the cited result, for each such component \(U\) its
open unit shadow \(U+S^1\) avoids the closed essential support of
the other retained group and of its own deleted label. A shadow
cannot avoid both retained groups: choose an interior center of
\(U\) and almost every sampled shell direction using a typical
circle (by Fubini). A shell using at most the one remaining
original color would violate Sixty-degree Exclusion. Thus each
host assignment is unambiguous.

**Claim.** \(\overline{U_E}\cap\overline{U_F}=\varnothing\).
In particular the two closed sets have positive distance on any
compact set meeting both.

Suppose \(x_n\in U_E,\ y_n\in U_F\) tend to the same finite point
\(x\). Pass to a subsequence with fixed own deleted labels at
the two sequences. Denote the corresponding **remaining**
deleted labels by \(c\) for \(x_n\), \(d\) for \(y_n\); these are
each \(a\) or \(b\), and may agree. At \(x_n\), choose a trace
of the refined coloring used in the
[opposite-deleted note](opposite-deleted-transition-roots.md#1-statement-and-exact-trace-inputs).
Its grouped support lies in \(\{E,A_c\}\), because every shell
point belongs to the open shadow avoiding the other two
closed supports. Along a realizing typical sequence, a sample
at each such angular point is eventually in its open excluded
neighborhood, and dominated convergence gives the trace assertion.
Similarly choose a grouped trace at \(y_n\) supported on
\(\{F,A_d\}\). Write their \(E,F\) weights as \(e_n(t),f_n(t)\)
on the common global angular coordinate \(t\). Their masses are
both at least \(1/2\), since presence of a single remaining deleted
label has measure at most \(1/2\) by Sixty-degree Exclusion.

Now use only one cross-angular branch for the close pair. With
\(\Delta_n=y_n-x_n\) and \(\kappa=\pi/3\), the directions
\[
 \alpha_{n,\pm}(t)=t+\operatorname{Im}\log(1+\Delta_n e^{-it})
                      \ \pm\arccos(|\Delta_n+e^{it}|/2)
\]
satisfy \(y_n+e^{it}=x_n+e^{i\alpha_{n,+}(t)}+e^{i\alpha_{n,-}(t)}\).
All trigonometric expressions here use complex coordinates and
the logarithm branch near 1. For large \(n\) the two maps are
circle diffeomorphisms, converge in \(C^1\) to \(t\pm\kappa\),
and the two summands are nonparallel. Primary cross transfer
for \(E,F\) (via the refined-pair merging argument) gives
\[
                 e_n(\alpha_{n,+}(t))+f_n(t)\le1
                                  \qquad\text{a.e. in }t.              \tag{1}
\]
Indeed they cannot both be positive, and each lies in \([0,1]\).
No one of the finite-\(n\) diffeomorphisms is assumed to preserve
angular measure, and no exact mass saturation is deduced at
finite \(n\).

Pass to weak-* limits of the finitely many refined trace coordinates
at each sequence. These limits are traces for the **same fixed
coloring** at \(x\): for each chosen trace choose one realizing
typical sample within \(1/n\) of that trace in a metric for the
bounded weak-* topology, and within \(1/n\) of its center and
unit radius. The diagonal samples realize the limiting trace at
\(x\). The \(C^1\) convergence and uniform inverse Jacobian bounds
give weak-* convergence of \(e_n\circ\alpha_{n,+}\) to
\(e(t+\kappa)\), by changing variables against continuous tests
then using density of these tests in \(L^1\). Thus the limit of
(1) is \(e(t+\kappa)+f(t)\le1\). Both limit masses are at least
\(1/2\), so both equal \(1/2\) and the inequality is equality
a.e. In the first trace the complementary \(A_c\) weight has
mass \(1/2\) but its positive support has measure at most
\(1/2\). Because its values are in \([0,1]\), this weight is
an indicator; the same reasoning applies to \(A_d\).
Sixty-degree Exclusion now implies that the indicator \(e\)
alternates, \(e(t+\kappa)=1-e(t)\), so \(f(t)=e(t)\) a.e.

At the common root \(x\), the half-mask \(e=1\) therefore has both
trace groups \(E,F\) present, and the complementary mask has
both trace labels \(c,d\) present. At angular-a.e. direction in
the first mask, two-sum density transfer excludes **both**
\(E\) and \(F\) at any nonparallel sum: use each selected trace
and each forbidden cross pair of refined sublabels, as in the
opposite-deleted note. At angular-a.e. direction in the second
mask, it excludes \(A_c,A_d\). The two traces need not be realized
by the same sequence: each gives its individual zero-density
statement, and those statements can be combined at the same sum
point.

If \(c\ne d\), choose any nonparallel pair of good density
directions with different masks, which is possible by positive
angular product measure. Their sum then excludes all four
group categories in spatial density, impossible. If \(c=d\),
call the other original deleted label \(b_0\). Each such
mixed sum instead has spatial density one of \(A_{b_0}\). Use
\[
        \gamma=2\arcsin(1/(2\sqrt3)),\qquad \cos\gamma=5/6 .
\]
The ratio \(\gamma/\pi\) is irrational: otherwise
\(2\cos\gamma=5/3\) is a rational algebraic integer.
There is a positive-measure set of \(t\) with \(e(t)=e(t+\gamma)\):
if these bits were opposite a.e., \(e\) would be invariant under
the irrational rotation \(2\gamma\) and hence a.e. constant,
contrary to its half mass. Choose such a \(t\) excluding the
finitely rotated/dilated angular exceptional sets (here all
changes of \(t\) are angle translations). For \(j=0,1,2\), the
points
\[
   z_j=x+e^{i(t+2j\kappa)}
               +e^{i(t+\pi+\gamma+2j\kappa)}
       =x+e^{i(t+2j\kappa)}(1-e^{i\gamma})
\]
are nonparallel mixed sums: the even number of \(\kappa\) shifts
preserves the bit and the added \(\pi=3\kappa\) flips it.
Their radius is \(1/\sqrt3\), hence they form a unit equilateral
triangle, and all have spatial density one of \(A_{b_0}\).
An exact unit pair of density-one points of the same original
label is forbidden, by fixed unit-displacement nonconflict.
This is the desired contradiction.

The trace diagonal extraction above used one fixed coloring and a
finite common accumulation point. It does not show that weak-*
limits across different colorings, or after unbounded translations,
carry the same input trace data. This is why the conclusion is
disjoint closures rather than a uniform global lower distance.
