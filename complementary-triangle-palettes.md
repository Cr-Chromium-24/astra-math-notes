# Complementary unit-triangle palettes under the odd-link condition

AI-assisted research note, independently checked; not peer reviewed.

Let \(c:\mathbb R^2\to[6]\) be a weak proper measurable coloring:
\(c(x)\ne c(x+u)\) for almost all \((x,u)\) under planar Lebesgue
measure times circular measure on \(S^1\). A **realized unit-triangle
palette** is an unordered set of three labels occurring at a
positive-measure set of poses of a unit equilateral triangle.
Write \(\mathcal P\) for the family of these palettes. The link
\(L_a\) is the graph on \([6]\setminus\{a\}\) with edge \(bc\)
exactly if \(abc\in\mathcal P\).

**Theorem.** If every \(L_a\) is nonbipartite, then \(\mathcal P\)
contains both some \(T\) and its complement \([6]\setminus T\).
In particular, this holds if each of the six phases has an
essentially pure open ball, even a different ball for every
label.

The hypothesis is not presumed for arbitrary weak colorings.
The conclusion concerns positive-measure triangle poses. It gives
neither an essentially pure complementary annulus nor a complementary
pair of shell-deficient centers. It does not exclude all six-colorings.

## 1. Passage to triangle palettes and full pair shadow

Put \(R=R_{\pi/3}\). Fix the triangle pose convention
\((x,x+u,x+Ru)\); its parameters carry \(dx\,d\sigma(u)\), with
\(\sigma\) normalized angular measure. Each edge, parametrized by
its initial point and oriented direction, is an invertible
measure-preserving change of these pose parameters: the direction
is a fixed rotation (possibly by \(\pi\)) of \(u\), and the initial
point is shifted by the corresponding fixed displacement. Thus
the triangle is proper a.e., and all but a null set of triangle
poses have palettes in \(\mathcal P\), a finite family. Permuting
positions or using the opposite orientation gives the same
assertion for the same unordered triangle.

Each pair \(a,b\) of distinct labels is contained in at least one
palette. Otherwise unit pairs labeled \(a,b\) have zero pair
measure: complete any such pair as the first edge of the
prescribed pose and use the previous paragraph. Merging \(a,b\)
then yields a weak proper five-coloring, contrary to the
[OpenAI no-five theorem](https://github.com/openai/math/blob/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/introduction.tex).
In particular every label is used on positive planar measure.
This is the only use of the no-five theorem in the finite
classification and spectral steps.

## 2. A finite classification with no search

Suppose a family \(\mathcal P\subset\binom{[6]}3\) has full
pair shadow, all six links nonbipartite, and no complementary
pair. Complete it to a family \(\mathcal M\) of ten triples by
choosing exactly one from every complementary pair: any pair
already chosen is left unchanged. The links of this completion
are still nonbipartite and its pair shadow is still full.

We show that no link of \(\mathcal M\) can contain a triangle.
Suppose the link of \(a\) has a triangle on \(b,c,d\), with
remaining labels \(e,f\). Then
\[
 abc,abd,acd\in\mathcal M,\qquad def,cef,bef\notin\mathcal M.
\]
Full shadow for \(ef\) forces \(aef\in\mathcal M\), and
hence \(bcd\notin\mathcal M\). All faces containing both \(e,f\)
are now determined. The other six complementary face pairs
choose between \(eij\) and \(fkl\) where \(ij,kl\) are disjoint
edges of \(K_4\) on \(V_0=\{a,b,c,d\}\). In particular within
\(V_0\) the link of \(f\) is the complement of the opposite-edge
image of the link of \(e\). In the link of \(e\) the other
vertex \(f\) is pendant at \(a\), and the analogous assertion
holds in the link of \(f\).

Nonbipartiteness in each of these two links forces a triangle
on \(V_0\). If the link of \(e\) contains the triangle on
\(Q\subset V_0\), the three opposite edges are the star centered
at \(V_0\setminus Q\); all three are absent in the link of \(f\).
Its only possible triangle is therefore on the same \(Q\).
In turn that triangle excludes from the link of \(e\) all
three edges of the other star, so the two restrictions to
\(V_0\) are both exactly the triangle on \(Q\). The remaining
faces of \(\mathcal M\) are precisely \(eij,fij\) for
\(ij\subset Q\).

If \(Q=\{b,c,d\}\), the link of \(b\) has precisely the six
edges from \(\{c,d\}\) to \(\{a,e,f\}\), and is bipartite.
If \(Q\) contains \(a\), it omits some member of
\(\{b,c,d\}\), say \(b\); then the pair \(b,e\) is absent
from the shadow. Both possibilities contradict the assumptions.

Thus each link of \(\mathcal M\) is triangle-free and
nonbipartite on five vertices: it contains a five-cycle,
and no chord is possible since a chord makes a triangle.
Every link is exactly \(C_5\). If some face of \(\mathcal M\)
were absent from \(\mathcal P\), its vertex links in
\(\mathcal P\) would be proper subgraphs of these \(C_5\)'s and
hence bipartite. Therefore \(\mathcal P=\mathcal M\).

For completeness there are exactly twelve such labeled
families. The cyclic order of the link of one fixed vertex
determines all faces through that vertex, hence all other faces
by complementation. Conversely any cycle on the other five
vertices works: each pair away from the fixed vertex occurs in
two faces. An adjacent cycle pair occurs once with the fixed
vertex and once from the one cycle nonedge among the three
remaining vertices; a nonadjacent cycle pair occurs twice
from the two nonedges among the three remaining vertices.
The pairs involving the fixed vertex occur twice by its
cycle. Every link is consequently a simple 2-regular graph
on five vertices, hence \(C_5\). The number of cycles is
\((5-1)!/2=12\). This is the usual six-vertex triangulation of
the projective plane, though no surface theory is needed here.

By the separate [C5 spectral obstruction](c5-link-spectral-obstruction.md),
no weak six-coloring has all six links \(C_5\). In conjunction
with Section 1 and the classification, this proves the first
assertion of the theorem.

## 3. An essentially pure open ball forces its link to be odd

It suffices to prove the implication for a single label \(a\).
Suppose \(c=a\) a.e. on a ball \(B\), but \(L_a\) is bipartite.
Fix a signed bipartition \(s:[6]\setminus\{a\}\to\{\pm1\}\)
with opposite signs on every link edge (an unused isolated
vertex can be assigned either sign). For almost every \(x\in
B\), the shell bit
\[
                         s_x(t)=s(c(x+e^{it}))
\]
is defined angular-a.e. and \(s_x(t+\kappa)=-s_x(t)\), where
\(\kappa=\pi/3\). This follows by Fubini from the ordinary
rooted triangle poses, which are proper and in \(\mathcal P\).
Define the bits arbitrarily on angular null sets.

We need additional triangles with their \(a\)-vertex in
\(B\), and cannot apply pose-a.e. conclusions to any arbitrarily
fixed exceptional root. Choose \(x,y\) in a smaller concentric
ball, write \(d=y-x\) in complex coordinates, and restrict
to small \(|d|>0\). There are smooth angle maps
\[
 \alpha_\pm(t)=t+\Im\log(1+de^{-it})
                  \pm\arccos(|d+e^{it}|/2),
 \qquad
 q=y+e^{it}=x+e^{i\alpha_+(t)}+e^{i\alpha_-(t)} .
\tag{3}
\]
They are degree-one orientation-preserving diffeomorphisms for
\(|d|\) uniformly small: their derivatives converge uniformly
to 1 as \(d\to0\). For each sign take the unit triangle with
first site \(p=x+e^{i\alpha_\pm(t)}\), second site \(q\), and
third site
\[
                         w_\pm=p+R^{\mp1}(q-p).
\]
At \(d=0\), it is exactly \(w_\pm=x\), since
\(R^{\pm1}+R^{\mp2}=0\). Therefore \(w_\pm\in B\)
uniformly for all \(t\) and sufficiently small \(|d|\), if
\(x\) stays in the smaller ball.

For fixed \(d\) and either sign, the pose coordinates of this
triangle are \((p,\arg(q-p))=(x+e^{i\alpha_\pm(t)},\alpha_\mp(t))\).
This is a nonsingular change of \((x,t)\), with one of the two
possible choices of orientation at the third site. Thus the
bad-pose sets pull back to null sets. The condition that
\(w_\pm\) has color \(a\) also holds a.e. wherever \(w_\pm\in B\),
since \(w_\pm\) is a translation of \(x\) for each fixed
\((d,t)\). Apply Fubini and use the invertible change from
\((x,d)\) to \((x,y)\). We can fix distinct \(x,y\) arbitrarily
close in the smaller ball so that the ordinary alternating
identities at both centers and both mixed-pose tests here hold
angular-a.e. This uses the positivity of the set of eligible
\((x,y)\) and does not assume pointwise properness on all
poses.

Both mixed triangles have an \(a\)-vertex, and hence their
other two colors lie on opposite sides of the fixed
bipartition. We obtain
\[
 s_x(\alpha_+(t))=s_x(\alpha_-(t))=-s_y(t)
 \quad\text{for a.e. }t.                                               \tag{4}
\]
It remains to recall why an alternating bit cannot satisfy
(4). From this point it is exactly the bounded-distortion
argument of
[OpenAI, binary-center separation](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/palettes.tex).
Here the mixed-pose relation arises from triangles through a
pure patch, not from their palette-transfer lemma. We give the
analytic part explicitly.

Rotate angle coordinates to make \(d=y-x>0\). By (4),
\(s_x\) is invariant a.e. under \(H=\alpha_+\circ\alpha_-^{-1}\).
It is invariant also under translation by \(2\kappa\), and
alternation shows invariance under every
\[
             F_j(t)=j\kappa+H(t-j\kappa)-2\kappa,\quad 0\le j<6 .
\]
All these invariances are under nonsingular diffeomorphisms.
From (3), by smooth Taylor expansion uniform with two
derivatives in \(t\),
\[
 \alpha_\pm(t)=t\pm\kappa-d\sin t
                  \mp(d/\sqrt3)\cos t+O_{C^2}(d^2),\qquad
 F_j(t)=t+(2d/\sqrt3)\sin(t-j\kappa-\pi/6)+O_{C^2}(d^2).
\]
The inverse angular maps are smooth jointly in \(d,t\) at
\(d=0\), so the second expansion follows by composing the
first, with the same uniform remainder. The maximum of six
sines, or cosines, at these phases is bounded positively
away from zero. Thus for absolute \(c,C>0\), sufficiently
small \(d>0\) gives
\[
 \max_j(F_j(t)-t)\ge cd,\quad
 \max_j F_j'(t)\ge1+cd,\quad
 |F_j(t)-t|,\ |F_j'(t)-1|,\ |F_j''(t)|\le Cd.
\tag{5}
\]

Let \(U=\{t:s_x(t)=+1\}\), of measure half in every \(2\pi\)
period. It is invariant modulo null sets under all \(F_j\)
and any finite composition. Fix \(0<\ell<\min(c/C,\pi/4)\)
and make \(d\) small enough that \(Cd<\min(1/2,\ell/2)\).
For an interval of length less than \(\ell\), choose \(F_j\)
with derivative at least \(1+cd\) at its midpoint. By
(5) the derivative is at least \(\lambda=1+cd/2\) on the
whole interval. Repeat until the image length first reaches
\(\ell\), at most \((1+Cd)\ell\). Let \(I_r\) denote the
successive intervals, ending at \(I_N\). For the chosen
composition \(G\),
\[
 \operatorname{osc}_{I_0}\log G'
 \le 2Cd\sum_{r<N}|I_r|
 \le \frac{2Cd\,|I_N|}{\lambda-1},
\]
by \(|(\log F_j')'|\le2Cd\) and geometric interval growth.
This bound is uniform in the starting interval at fixed
\(d\); thus the relative complement of \(U\) in the image is
at most a fixed multiple of its starting relative complement.
Apply this to intervals shrinking to a density point of
\(U\). Their enlarged images have bounded positive lengths
and complementary measure tending to zero. Translate by
whole periods and pass to a subsequence of their endpoints:
some interval \([h,k]\) of length at least \(\ell\) is conull
in \(U\).

By (5), choose \(F_j\) at \(k\) with displacement at least
\(cd\). The interval \(F_j([h,k])\) is also conull in \(U\)
and overlaps the old one, because \(F_j(h)\le h+Cd<h+\ell\le k\).
Thus \(U\) is conull on \([h,F_j(k)]\). Repeat with the same
left endpoint until the interval has length at least \(2\pi\),
contradicting half-period measure. This rules out a bipartite
link for \(a\).

**Scope.** An open ball modulo planar null sets is enough;
no Jordan or locally finite boundary conditions are used. In
particular, in a hypothetical weak six-coloring of locally
finite perimeter, the [saturated Jordan normal form](bv-saturation-jordan-normal-form.md)
has such a ball in each of its phases (all labels have
positive area by no-five, each nonnull component in the
normal form has an open interior). So that normal form has
complementary realized triangle palettes. Mere density-one
points do not justify the mixed-pose identity (4) a.e.;
one cannot replace the pure ball hypothesis by the density
theorem in this argument.
