# One-guard angular cuts force four pairs of complementary triangle palettes

AI-assisted research note, independently checked; not peer reviewed. A hypothetical weak proper
measurable six-coloring of the plane has at least **four distinct
complementary pairs** of realized unit-triangle palettes (each
member occurs on positive pose measure). This does not resolve
whether a six-coloring exists. No finite-perimeter or openness
assumption on the original color classes is made.

The new continuum step is an angular distribution argument for
direct phase transitions mediated by one guard label. The finite
step uses the common-star rule of
[the three-pair note](three-complementary-palette-pairs.md)
and the
[density-root connected odd-link theorem](density-root-odd-triangle-links.md).

## 1. Direct transitions and exact single-guard slices

Let \(\Lambda_{ij}\) be the closed direct transition locus of
two phase labels \(i,j\) as in
[OpenAI, §6](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transitions.tex):
a point belongs if in every centered open ball \(D\),
\[
 \limsup_{d\to0,\ d\ne0}\frac{1}{|d|}
   \big|\{y\in D:\{c(y),c(y+d)\}=\{i,j\}\}\big|>0 .
\tag{1}
\]
Here the limsup is over all directions of the displacement \(d\).
If a compact planar set misses \(\Lambda_{ij}\), cover it
by finitely many balls from the complement of this locus to
see that its crossing area is \(o(|d|)\), uniformly over
all directions \(d\to0\). The balls cover the compact set in the
first endpoint alone; there is no condition on its shifted endpoint.

Partition the labels other than a guard \(a\) into two nonempty
sets \(E,F\). Suppose all cross loci \(\Lambda_{ij}\), \(i\in E\),
\(j\in F\), are locally finite. Put
\[
 a(w)=1_{\{c(w)=a\}},\qquad
 v(y)=1_{\{c(y)\in E\}},\qquad
 S=\bigcup_{i\in E,\ j\in F}\Lambda_{ij}.
\]
The reuse of \(a\) for the indicator in this paragraph will always
be with a spatial argument. The set \(S\) is closed, locally finite,
and countable.

On the product of the plane and the angle circle, define
\[
                f(w,t)=a(w)v(w+e^{it}),\qquad
                \Omega=\{(w,t):w+e^{it}\notin S\}.
\]
We claim \(\partial_t f=0\) as a distribution on this open set.
Fix \(\phi\in C_c^\infty(\Omega)\). The spatial image \(K\) of its
compact support under \((w,t)\mapsto w+e^{it}\) is compact and
misses \(S\). For each fixed sufficiently small nonzero \(h\), for
product-a.e. \((w,t)\) with \(c(w)=a\), neither \(y=w+e^{it}\) nor
\(y'=w+e^{i(t+h)}\) has color \(a\): both are exact unit neighbors
of \(w\), and the second pair is just an angular shift of the first
weak properness test. Thus
\[
 |f(w,t+h)-f(w,t)|>0
     \ \Longrightarrow\
      \text{\(c(y),c(y')\) lie in different groups \(E,F\)}
\quad\text{a.e.}
\]
For fixed \(t\) the change \(w\mapsto y=w+e^{it}\) is a
translation, and \(y'-y=d_t=e^{i(t+h)}-e^{it}\) is fixed.
Consequently the integral of the absolute difference over the
test support is bounded by the sum of cross-transition measures
on \(K\) in these displacements, averaged over \(t\). Since
\(|d_t|\le |h|\) uniformly and \(K\) misses \(S\), the finite-cover
estimate from (1) makes this \(o(|h|)\). In particular
\[
  \lim_{h\to0}\int\phi(w,t)
       \frac{f(w,t+h)-f(w,t)}{h}\,dw\,dt=0.
\]
Using the angle shift in the first term puts the difference
quotient on \(\phi\); boundedness of \(f\) and smooth convergence
of the test quotients prove the distributional claim. Angle
measure normalization does not affect it.

To pass to slices, cover \(\Omega\) by a countable base of
relatively compact product boxes \(D\times I\). Test with products
of a smooth compactly supported function of \(w\) in \(D\)
and an angular test in \(I\). Fubini and a countable dense family
of angular tests imply that, for a.e. \(w\), the slice derivative
is zero on every such interval whose box contains \(w\); hence
it vanishes on the whole section \(\Omega_w\). A.e. \(w\) has
\(\Omega_w=S^1\): a circle meets a fixed point \(s\in S\) only
when \(w\in S(s,1)\), and there are only countably many such
null circles. Since the angle circle is connected, its
bounded zero-derivative functions are constant a.e. We conclude:

> For a.e. guard root \(w\in A_a\), the actual unit shell about
> \(w\) uses only labels from \(E\), or only labels from \(F\),
> angular-a.e.

This conclusion is about actual measurable samples and does
not assume their maximal palettes to be singleton.

## 2. Consequence for the permitted transition graph

Suppose a finite graph \(G\) on the six labels has the following
property: whenever \(ij\) is not an edge of \(G\), its direct
transition locus \(\Lambda_{ij}\) is locally finite. Then \(G\)
must be **2-vertex-connected**.

First note that every global triangle link \(L_a\) spans all
five other labels and is connected and nonbipartite, by the
density-root theorem quoted above. Full pair shadow uses the
weak no-five theorem: if a pair of labels never occurs in
a positive-pose unit triangle, it never occurs on a
positive-measure set of ordered unit pairs, since any oriented
unit pair completes to an exact unit triangle. Merging those
labels gives a forbidden weak five-coloring. In particular all
six phases have positive area.

If deleting any guard \(a\) disconnects \(G\), take a split
\(E,F\) between components of the remaining five labels.
There are no permitted crossing pairs, so Section 1 applies.
For almost every \(a\)-root, its triangle's two peripheral
labels must both come from the same group; the same is then
true on product-a.e. poses. Thus the true link \(L_a\) has
no edge across \(E,F\). This contradicts that \(L_a\) is
connected on all five labels. A disconnected \(G\) on six
vertices also has some deletion leaving it disconnected.
Thus \(G\) is connected and remains connected after any
single vertex deletion, as claimed.

The same argument specializes to pendant merging: a leaf
with a unique guard neighbor would have a constant leaf
mask at a.e. guard root. It cannot equal one a.e. on such
a shell because consecutive exterior slots at angle \(\pi/3\)
are a.e. proper. It is therefore zero, so the two labels
could be merged. The connected-link argument is stronger
and needs no restriction on the sizes of \(E,F\).

## 3. Check all small complementary palette profiles

Complete the actual realized palette family by choosing one
face from each missing complementary pair and leaving both
members of every already double pair. This does not change
the number \(k\) of complementary pairs for which both faces
occur, and can only add link edges, so connectedness and
nonbipartiteness survive. For each pair of root labels \(a,b\)
compute the common pruned link edges
\[
       C_{ab}=(L_a^{\mathrm{comp}}\setminus\{b\})
                  \cap (L_b^{\mathrm{comp}}\setminus\{a\}).
\]
If \(C_{ab}\) is empty or all its edges meet a fixed label,
the common-star rule gives a locally finite \(\Lambda_{ab}\).
For context, the same-crossing-pair angular Fourier estimate
makes the endpoint sequences of a direct transition yield the
same weak-* shell marginals, avoiding \(a,b\) and supporting
consecutive slots in the two pruned links. If both
consecutive marginal supports have size at least two, they
cover the four remaining labels by sixty-degree disjointness.
Otherwise one support is a singleton and each of its edges
to the other support is common. A common star center must
therefore be in one of the two supports. Its maximal-palette
mask occurs exactly half the time and uniform angular
saturation gives local finiteness. If the common graph is
empty the singleton case is impossible, and any fixed
remaining label can serve as the saturated singleton. This
criterion is monotone under replacing the actual links with
the completed lists.

Remove these pairs from the complete six-vertex graph; the
remaining graph is a permitted transition graph in the sense
of Section 2. It must be 2-vertex-connected.

The [exact stdlib checker](verify_guarded_palette_cuts.py)
enumerates all \(3^{10}\) maximal completions (first member,
second member, or both), filters for connected nonbipartite
links, and checks these reduced graphs. The numbers of
completions surviving 2-connectivity for \(k=0,\ldots,10\)
are
\[
                 0,0,0,0,\ 2880,\ 6084,\ 3210,\ 960,\ 180,\ 20,\ 1 .
\]
In particular \(k\ge4\). The 600 connected residual graphs
at \(k=3\) before the one-guard rule split into three
orbits under a permutation of the labels, of sizes
\(120,360,120\); each is exactly a triangle with one pendant
leaf at each of its three vertices. The checker also
verifies this stronger classification, but the lower bound
only needs the first four zero entries.

## Scope and transfer

This proves a statement about positive measures of exact unit
triangle poses in weak measurable six-colorings. It does not
establish angular deficiency of any prescribed center nor
rule out six colors. The [universal pattern-preserving transfer](universal-six-palette-transfer.md) applied to the finitely many \(k\le3\) allowed profiles gives the same lower bound for all ordinary proper six-colorings of the algebraic plane, and hence of the real plane. The finite and robust witness then follows
by the same compactness/pose argument as
[the three-pair transfer note](three-complementary-palette-pairs.md#4-arbitrary-proper-transfer-and-robust-finite-windows):
take a finite union of the forbidden-family configurations,
and in a test window exempt the three complementary pairs with
largest minimum pose masses. Among the other seven pairs keep
only the greater-mass member. A randomized pose of the graph
then gives \(|B_\delta|\le e_G D_B+N_G\sum_{\mathrm{seven}}\min m\),
so \(\epsilon=|B_\delta|/(e_G+7N_G)\) is a uniform robust
threshold for obtaining four distinct pairs, with nonexplicit
finite-graph counts.
