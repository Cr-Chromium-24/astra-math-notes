# Every weak planar six-coloring has complementary unit-triangle palettes

AI-assisted research note, independently checked; not peer reviewed. This result concerns arbitrary weak
measurable color classes, with no geometric or regularity hypotheses.
It does not resolve whether such a six-coloring exists.

In a proper weak measurable coloring of the plane by six labels,
let \(\mathcal P\) denote the set of positive-pose unordered unit
triangle palettes, and \(L_a\) its link at \(a\). If \(\mathcal P\)
has no complementary pair, extend it to a maximal complementary-free
collection \(\mathcal M\) by taking one triple from each of the ten
complementary pairs, with earlier choices retained.

**Theorem.** The family of unit-triangle palettes in a weak proper
measurable six-coloring of the plane contains both a triple and its
complement. Each triple occurs on a positive measure of translated
and rotated exact poses, not merely at an exceptional configuration.

The result follows by excluding the five possible maximal completions
in Section 2. This uses no assumption that all faces of a completion
are realized. The earlier
[odd-link route](complementary-triangle-palettes.md) is independent,
but a pure patch in each label is no longer needed.

## 1. No link has a singleton bipartition side

The full pair shadow is necessary by the weak no-five theorem, as
in the [triangle-palette note](complementary-triangle-palettes.md).
In particular all six phases have positive area. Assume some
\(L_a\) has all edges incident to a single fixed label \(s\).
For almost every root \(x\in A_a\), both exact radius-one
typicality and the true-palette condition on the triangles
\((x,x+u,x+Ru)\) hold angular-a.e.; here \(R\) is rotation by
\(\pi/3\). Therefore exactly one peripheral vertex of each such
triangle has color \(s\), and the actual \(s\)-mass on the circle
around \(x\) is \(1/2\).

By the explicit constant-sequence clause of
[OpenAI, §5, Definition Circle traces and maximal palettes](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex),
each exact typical sample is a particular trace in
\(\mathcal W_x\). Thus the occurrence set of \(s\) in the maximal
palette has at least that angular mass. The
[uniform angular saturation theorem](weak-six-angular-saturation.md),
Proposition 1 for the singleton family \(\{\{s\}\}\), makes
this mass exactly \(1/2\), and the set of such centers uniformly
separated. This is incompatible with positive planar area of
\(A_a\). All links have no singleton bipartition side; the same is
true after completing the family, because adding edges cannot
create one.

## 2. Exact finite list and the parity case

The [stdlib verifier](verify_complement_free_orbits.py) runs
through the \(2^{10}\) choices of one face from each complementary
pair. It keeps exactly those whose six links have full vertex
shadow and no fixed label incident to every edge. It then checks,
by applying all permutations of six labels to five supplied
representatives, that these give exactly 422 distinct choices and
are partitioned into five disjoint labeled orbits:
\[
\begin{array}{c|l|r}
&\text{representative}&\text{size}\\
 C_5 & 123,124,135,146,156,236,245,256,345,346 &12\\
 \text{parity} &123,124,134,156,235,236,245,246,345,346 &20\\
 \text{star cut} &124,135,145,156,235,245,256,345,346,456 &90\\
 A &123,124,135,145,156,235,245,256,345,346 &180\\
 B &123,134,145,156,235,245,246,345,346,356 &120 .
\end{array}
\]
The \(C_5\) orbit is ruled out by the
[spectral obstruction](c5-link-spectral-obstruction.md), whose
assumptions require only containment in the prescribed cycle
edges rather than actual realization of all faces.

For the parity orbit, set \(h=1_{A_2\cup A_3\cup A_4}\). All
ten palettes meet \(\{2,3,4\}\) evenly. In a.e. pair pose
\((x,u)\), the two unit triangles on edge \((x,x+u)\) therefore
force
\[
                       h(x+Ru)=h(x+R^{-1}u).
\]
The two tips are at distance \(\sqrt3\), and
\((x,u)\mapsto(x+Ru,(R^{-1}u-Ru)/\sqrt3)\) preserves plane times
angular measure. Thus \(h(p)=h(p+\sqrt3 v)\) for a.e.
\((p,v)\). Two such displacements imply invariance for a.e.
translation in the open radius-\(2\sqrt3\) disk: the sum of the
two circle measures has positive planar density there almost
everywhere, by the two-angle Jacobian away from parallel
directions. For each smooth compactly supported mollifier
\(g\), \(g*h\) is continuous and inherits almost all these
translations and hence all small translations, so it is constant.
Approximation by mollifiers then makes \(h\) constant a.e.
This contradicts positivity of all six phases. The same
argument applies to each relabeling of the representative.

## 3. Star pruning on direct transition pairs

For \(a\ne b\), let \(\Lambda_{ab}\) be the closed locus where
for each centered ball \(D\)
\[
 \limsup_{h\to0,\ h\ne0}\,
   |h|^{-1}\big|\{q\in D:\{c(q),c(q+h)\}=\{a,b\}\}\big|>0.
\]
Here \(|h|\) denotes displacement length and the measure in
braces is planar. This is the direct transition locus from
[OpenAI, §6](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex).
It is closed because any ball centered at a limit point contains
a smaller ball about a converging center, and the transition
measure is monotone in the ball.

Use either the true links or links of any completion. Suppose
every edge of the link of \(a\) avoiding \(b\) is incident to a
fixed \(s\notin\{a,b\}\). Then \(\Lambda_{ab}\) is locally
finite. To see this, the source's avoiding-trace proof can
choose actual typical radius-one shell samples at centers of
color \(a\) converging to any \(x\in\Lambda_{ab}\) with
\(b\)-mass tending to zero. Explicitly, for a fixed centered
ball \(D\), select arbitrarily small \(h\) with total crossing
area at least \(c_D|h|\). At a.e. crossing pair let \(q_a\) be
its endpoint of color \(a\), \(q_b\) the endpoint of color \(b\),
regardless which is the base point \(q\). Both endpoints and
their samplings are typical, and can also be chosen from the
conull set of bases to which all actual triangle link
constraints apply angular-a.e. The \(b\)-mass at \(q_b\) is zero;
at \(q_a\) it equals the absolute difference of the two
circle-averaged \(b\) indicators. The primary Fourier difference
estimate bounds its average over crossings by
\[
        o(\sqrt{|h|})/\sqrt{c_D|h|}=o(1).
\]
Shrink the balls to \(x\), taking the displacement small enough
separately for each ball. Both endpoints approach \(x\), so
in particular this gives the prescribed \(a\)-root sequence.

For any one of these \(a\)-root samples with \(b\)-mass \(\eta\),
the measure of directions with \(b\) at either one of two
consecutive slots \(u,Ru\) is at most \(2\eta\). Whenever neither
slot is \(b\), the matching link restriction forces one of the
two slots to have \(s\). There are never two copies of \(s\)
at adjacent slots by properness. Thus its total \(s\)-mass is
between \(1/2-\eta\) and \(1/2\). A weak-* limiting typical
trace at \(x\) has \(s\)-mass \(1/2\). Its support lies in
\(P_x\) almost everywhere, so by uniform angular saturation
\(x\) is in the uniformly separated set of \(s\)-saturated
centers. This proves the claim, including when \(a,b\) swap.
If a pruned link has no edges, the same proof would contradict
the existence of any such transition root; this degenerate
case does not occur for the five displayed representatives
in pairs used here.

The star restriction concerns actual allowed edges, so if
detected in a larger completion it applies to the actual
palette family by containment. Finitely many pruned pairs
can have a finite union of locally finite loci deleted at once.

## 4. Apply the pruning

For the star-cut orbit, the completion representative in
Section 2 has after pruning only possible non-locally-finite
transition pairs
\[
                            13,\ 16,\ 23,\ 26,\ 45.
\]
The verifier checks these incidences exactly. In particular
every direct transition between \(\{1,2,3,6\}\) and
\(\{4,5\}\) has locally finite locus.

Remove the finite union of these closed locally finite
crossing loci from the plane. The remainder is an open
connected set; a compact polygonal path can be adjusted
around only finitely many punctures. In any compact ball
strictly inside the remainder, the area of transitions
between the two groups for a small displacement \(h\) is
\(o(|h|)\). Indeed cover the compact ball, for each of the
finitely many crossing pairs, by finitely many balls from the
complement of its locus with that exact small-o estimate.
For the group indicator \(v=1_{A_4\cup A_5}\), the same
statement bounds its translation difference in \(L^1\) on
compact subsets. Testing difference quotients against a
compactly supported smooth function in each coordinate
direction shows every distributional derivative of \(v\)
vanishes in the open remainder. Thus \(v\) is constant there
a.e. (equivalently, mollify and use overlapping balls).
The punctures are countable and null, so this contradicts
positive area of both groups. This removes all 90 relabelings.

For family \(A\) the remaining direct pairs are
\(13,14,16,23,24,26,34,35,45\). For family \(B\) they are
the triangular prism: two triangles \(\{1,2,6\}\),
\(\{3,4,5\}\), and the three connecting edges \(14,25,36\).
Both graphs are connected, so this particular pruning plus
distributional argument does not finish them.

## 5. Common angular marginals from the two endpoints

For \(x\in\Lambda_{ab}\), one can choose the two endpoint
sequences in Section 3 on the same crossing pairs, so they
have the **same** vector-valued circle trace at \(x\), avoiding
\(a,b\). Here is the additional argument. For each fixed
smooth angular weight \(\psi\), circle averaging with weight
\(\psi\) has Fourier multiplier \(O_\psi((1+|\xi|)^{-1/2})\),
uniform in the frequency direction: split into arcs where
\(|\sin|\le|\xi|^{-1/2}\) and integrate by parts elsewhere as
for the unweighted circle. The derivative of the amplitude
costs at most \(O(\|\psi'\|_\infty/\sqrt{|\xi|})\), and the
phase derivative and endpoints have the same bound as before.
Therefore for each fixed compact spatial window the exact
primary Fourier difference bound \(o_\psi(\sqrt{|h|})\) holds
for each label with this weight, by the same cutoff and
dominated convergence argument. Fix a countable smooth
\(L^1\)-dense test family including 1. On the \(n\)-th crossing
ball, sum the errors for the first \(n\) tests and all labels
before selecting the arbitrarily small displacement and one
typical crossing. This makes each individual weighted
difference tend to zero. The choice is on the same actual
crossing pair for both colors (its unordered orientation
does not affect the bound). As each label is absent on its
own-root samples, the common limiting trace \(p\) avoids both.

More precisely, for angular-a.e. \(t\) the six probability
vectors \(p(t+j\pi/3)\) must be achievable simultaneously as
the slot marginals of each of two probability laws on
closed six-step walks, one in \(L_a\setminus\{b\}\) and one
in \(L_b\setminus\{a\}\). To see this, retain the full finite
vector of indicator functions of the actual six-tuples for
each of the two sequences. Pass to a joint weak-* subsequence
of those finite vectors together with their common
single-site marginal limit. Each limit tuple law is
nonnegative, has total mass one, and is supported on the
required walks by the actual link constraint on the sequence.
Marginalization commutes with the limit and with fixed
angular rotations. Since all marginal probability of \(a,b\)
vanishes, neither label occurs in the tuples with positive
probability. This is a separate law for each root side; it
does **not** assert equality of the two joint tuple laws.
Moreover the support of each common slot marginal is inside
the fixed maximal palette at that slot. Different transition
pairs at one center may supply different common traces, all
subject to the one common array of maximal palettes.

## 6. Disjoint-link pruning and the last two cuts

Suppose the pruned links \(L_a\setminus\{b\}\) and
\(L_b\setminus\{a\}\) have no edge in common. We claim
\(\Lambda_{ab}\) is locally finite. This claim only needs common
marginals on two consecutive slots from the separate laws of
Section 5; they do not need to have a common joint law.

Indeed fix a center \(x\in\Lambda_{ab}\), take its common trace
\(p\) from that section, and put
\[
   U(t)=\{s:p_s(t)>0\},\qquad V(t)=\{s:p_s(t+\pi/3)>0\}.
\]
For angular-a.e. \(t\), these are nonempty subsets of the four
remaining labels, and have empty intersection: they lie in the
two corresponding maximal palettes, which are disjoint by
Sixty-degree Exclusion (OpenAI §5, applying to six labels as
well). Neither support can be a singleton. For example if
\(U(t)=\{s\}\), then every member \(z\) of \(V(t)\) must be a
neighbor of \(s\) in each of the two pruned links: on each side
the first slot is certainly \(s\) and the second has positive
probability of \(z\). This would be a common edge. If \(V(t)\)
is a singleton, reverse the two slots and make the same
argument. Thus the supports have exactly two labels each and
their union is all four remaining labels.

Now fix any one remaining label \(z\), independently of angle.
On almost every two consecutive directions, one of the two
supports just found contains it. The corresponding maximal
palette therefore contains it. Consecutive maximal palettes are
disjoint, so exactly one contains \(z\). Integrating shows that
the \(z\)-occurrence mask of \(P_x\) has mass \(1/2\).
This makes \(x\) an angularly saturated center for the **fixed**
singleton family \(\{\{z\}\}\). Uniform separation for that
family gives local finiteness of \(\Lambda_{ab}\). No equality
between the individual binary masks at different centers,
two-label global palette restriction, or compatibility of
joint tuple laws is needed.

The claim applies equally when the two links are taken in
a completion: disjointness of the two larger pruned edge
sets implies disjointness of the smaller true ones (and the
endpoint sample laws also satisfy the larger lists). In
family \(A\) the additional pruned pairs are
\(16,26,35,45\), leaving only \(13,14,23,24,34\).
All pairs crossing \(\{5,6\}\mid\{1,2,3,4\}\) therefore have
locally finite locus. Family \(B\) loses the three prism
bridges \(14,25,36\); all pairs crossing
\(\{1,2,6\}\mid\{3,4,5\}\) have locally finite locus.
The finite verifier checks both edge lists and cuts.

Apply the same distributional constancy argument as in
Section 4 to either cut. Both groups have positive area,
so neither can have only locally finitely many direct
cross-transition centers. This rules out the last two
maximal completions and proves the theorem.

**Scope.** This establishes complementary **realized triangle
palette sets**, not complementary shell-deficient center sets,
nor any positive lower bound for the relative density of the
two palette sets in large windows. In particular it does not
rule out arbitrary six-colorings.
