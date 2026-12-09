# Pattern-preserving transfer for complement-free six-colorings

AI-assisted research note, independently checked; not peer reviewed. The substantive new step is a
conditional two-site independence identity on the continuous labeling
factor and a reflected-diamond argument using it. The reflected-diamond
observation was also used in the companion [weak-limit proof](uniform-complementary-triangle-windows.md). No new finite search is needed here.

Let \(E=\overline{\mathbb Q}\cap\mathbb C\) be the algebraic plane,
\(K=\{u\in E:|u|=1\}\), and \(\alpha=e^{i\pi/3}\in K\).
For a proper six-coloring, its triangle palettes are its unordered
sets of labels on exact unit equilateral triangles.

**Theorem.** Every proper six-coloring of \(E\), without any
measurability hypothesis, realizes both a unit-triangle palette and
its complement in the six labels. Hence the same holds for a
proper six-coloring of the full Euclidean plane. There is one
finite algebraic unit-distance graph for which every proper
six-coloring realizes a complementary pair of palettes on two
of its triangles. This finite graph is obtained nonconstructively.

The theorem does not decide whether a proper six-coloring exists.
Its proof uses the
[complementary-palette theorem for weak measurable colorings](complement-free-profile-reduction.md).

## 1. Invariant law and the continuous labeling factor

Suppose an arbitrary proper six-coloring of \(E\) has no
complementary unit-triangle palette pair. Fix a complementary-free
family \(\mathcal M\) containing all its triangle palettes. The
family can be extended to take one from each complementary pair,
but maximality is not needed for this proof.

Follow
[OpenAI, transfer between proper and weak measurable colorings](https://raw.githubusercontent.com/openai/math/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026/build/sections/transfer.tex).
Restrict its compact configuration space to \(\Omega_{\mathcal M}\),
the \([6]\)-labelings of \(E\) which are proper on all unit edges
and whose unit triangles obey \(\mathcal M\). This is a closed
subspace by finite-coordinate constraints, nonempty by assumption,
and invariant under the countable amenable group \(E\rtimes K\).
The same invariant-law construction gives an invariant Borel
probability \(\mu\) on \(\Omega_{\mathcal M}\). Write \(T_z\) for
Koopman translations by \(z\in E\), \(V_u\) for rotations about the
origin by \(u\in K\), with \(V_uT_zV_u^{-1}=T_{uz}\), and \(f_i\)
for the indicator of label \(i\) at the origin. Thus \(T_z f_i\)
is the original label indicator at \(z\).

Let \(\mathcal H_c=L^2(\mathcal F_c)\) be the primary continuous
subspace: the \(L^2\) vectors continuous under translation along
\(z\to0\) in the usual planar topology. Use the primary projection
and write
\[
      p_i=\mathbb E(f_i\mid\mathcal F_c),\qquad b_i=f_i-p_i.
\]
Both are rotation-fixed; \(0\le p_i\le1\), \(\sum_i p_i=1\),
and \(|b_i|\le1\). By the Haar spectral conclusion of the primary
proof, for every original label \(i\),
\[
   \langle b_i,T_zb_i\rangle=0
                     \qquad(z\in E\setminus\{0\}).                 \tag{1}
\]
In particular this is not merely orthogonality for unit
displacements. The spectral measure of \(b_i\) is \(K\)-invariant,
has no mass on the continuous characters, and is therefore a
multiple of Haar measure on \(\widehat{E_{\rm disc}}\), by the
primary rigidity theorem. At any nonzero \(z\) its Fourier
coefficient vanishes. The zero \(b_i\) case is automatic.

Define the smaller completed factor
\[
       \mathcal F_p=\sigma\bigl(T_zp_i:z\in E,\ 1\le i\le6\bigr)
                                   \ \subseteq\ \mathcal F_c .
\]
It is invariant under \(T_z\) and \(V_u\). By the tower rule,
\(\mathbb E(T_z f_i\mid\mathcal F_p)=T_zp_i\). Rotations
\(V_u\) are strongly continuous at \(u=1\) on \(L^2(\mathcal F_p)\):
on each generator this is
\[
       V_u T_zp_i=T_{uz}p_i\ \longrightarrow\ T_zp_i
                  \quad\text{in }L^2,\qquad u\to1,\ u\in K ,
\]
by translation continuity. It also holds for every polynomial in
finitely many of the bounded generators, by a telescoping product
bound. These polynomials span a dense subspace of
\(L^2(\mathcal F_p)\): first approximate by functions of finitely
many generating coordinates, then apply continuous function and
polynomial approximation on their compact range. The unitary norm
bound extends the continuity to the whole subspace. We make
no continuity assertion for rotations on the possibly bigger
factor \(\mathcal F_c\).

## 2. Conditional independence of any two distinct algebraic sites

For every \(z\ne0\) in \(E\), every \(i,j\), and every bounded
real \(\mathcal F_p\)-measurable \(g\),
\[
                         \int g\,b_i\,T_zb_j\,d\mu=0.              \tag{2}
\]
To prove this, choose distinct \(u_n\in K\) with \(u_n\to1\).
Then \(u_nz\) are distinct, so the vectors \(T_{u_nz}b_j\)
are orthogonal by (1), with the same norm. Bessel's inequality
gives \(\langle g b_i,T_{u_nz}b_j\rangle\to0\), with no need
to assume \(g b_i\) is rotation-fixed or has Haar spectrum.
On the other hand the rotation invariance of measure and
of \(b_i,b_j\) gives
\[
          \int g b_i T_zb_j\,d\mu
                    =\int (V_{u_n}g)b_i T_{u_nz}b_j\,d\mu .
\]
The right hand side differs from the Bessel pairing by at most
\(\|V_{u_n}g-g\|_2\) since both \(b\) factors are bounded by 1.
This tends to zero on the smaller factor and proves (2).

The two mixed terms involving one \(b\) and one \(p\) have
zero conditional expectation to \(\mathcal F_p\): when
testing, the other two bounded factors lie in \(\mathcal F_c\),
and the \(b\) term or its translate is orthogonal to that
factor. Combining this with (2), then translating both sites,
gives for all distinct \(x,y\in E\)
\[
     \mathbb E\bigl((T_x f_i)(T_y f_j)\mid\mathcal F_p\bigr)
                         =(T_xp_i)(T_yp_j) \quad\text{a.s.}        \tag{3}
\]
The change in the test function under the translation stays
in \(\mathcal F_p\). Thus after conditioning on this factor
the original labels at any two distinct algebraic points are
independent with these marginals. No three-site conditional
independence is asserted.

All algebraic-site and finite-tuple statements below can be
taken on a common conull event by countability of \(E\).
Let \(P(x)=\{i:T_xp_i>0\}\). Each \(P(x)\) is nonempty. By
(3) and original properness, \(P(x)\cap P(y)=\varnothing\)
for every algebraic unit edge \(xy\), almost surely. For an
original labeling, the conditional joint law of any finite
set of sites is supported on its original allowed patterns
and the respective \(P(x)\)'s. This follows by taking the
finite joint events' conditional probabilities: a forbidden
event is null already, and an event with a site outside its
positive marginal has zero probability.

## 3. The reflected diamond excludes all-double triangles

Fix an algebraic unit triangle \(ABC\), and let \(D\) be the
other tip on the same base \(AB\). It too is algebraic, and
\(|C-D|=\sqrt3\). Work pointwise in the conull factor event of
the preceding section. Suppose all three supports \(P(A),P(B),P(C)\)
have at least two labels. They are pairwise disjoint and there
are exactly six labels, so all three are two-element sets and
partition the labels. Mark the two choices in each set as
\(0,1\), consistently for the two triangles on the same base.

For clarity, the following finite fact uses only pairwise
independence. Write \(q_{ijk}\) for the conditional
probability of the three bits \((i,j,k)\) at \(A,B,C\),
where \(i,j,k\in\{0,1\}\). Their one-site masses are strictly
positive, and let \(r_{ijk}\) be the product of those three
masses. Since their two-site marginals agree by (3), the
difference \(q-r\) sums to zero along each of the three axes.
Consequently it has the form
\[
                            q_{ijk}-r_{ijk}
                                      =\tau(-1)^{i+j+k} .
\]
The two bit strings \(i,j,k\) and \(1-i,1-j,1-k\) describe
complementary palettes. Since \(\mathcal M\) lacks such a pair,
\(\tau\ne0\), all four entries of the enhanced parity are
positive, and all four of the other parity must be zero.
In particular, for each choice of the two edge bits, its
unique allowable tip bit in \(P(C)\) is the bit in the
enhanced parity. The other tip choice is disallowed by
\(\mathcal M\) itself: its complementary palette is one of
these four positive entries. No claim about equality of
the two triangles' joint laws is required. (In fact the
pairwise-independent exact parity law also forces both bits
to be balanced at every site, which is not needed here.)

By the two unit edges \(AD,BD\), the support \(P(D)\) avoids
both \(P(A)\) and \(P(B)\), so it is a nonempty subset of
\(P(C)\). Since triangle \(ABD\) also obeys \(\mathcal M\),
for each pair of actual edge labels its only possible tip
label is the **same** tip label as in \(ABC\). Thus the
conditional original labels at \(C,D\) are equal with
probability one. But they are distinct sites, so are
conditionally independent by (3). Since \(P(C)\) has two
positive probabilities, the probability of equality with
an independent label is at most \(\max_i T_Cp_i<1\):
contradiction.

It follows that every algebraic unit triangle has at least one
singleton support almost surely. For such a triangle, at a
singleton site the original conditional label is deterministic.
By (3) for the other two sites, every combination of positive
marginal labels at the three sites has positive conditional
mass. Hence every triple from the three positive supports
obeys \(\mathcal M\). This establishes pattern preservation
for **any** factor-measurable choice of one positive label
at each site.

## 4. Pass the selector, not the support, to real poses

At the origin let \(g_i\) be the indicator that \(i\) is the least
index with \(p_i>0\). The indicators are bounded elements of
\(L^2(\mathcal F_p)\subseteq\mathcal H_c\). At algebraic sites
their translates \(T_xg_i\) are the corresponding pointwise
selector, by the Koopman algebra rule. Thus every algebraic
unit pair is proper and every algebraic unit triangle has a
palette in \(\mathcal M\), for almost every sample.

Extend the **indicator** translations \(\mathbb R^2\ni x\mapsto
T_xg_i\) by strong \(L^2\) continuity on the primary continuous
subspace. We do not take a limit through the discontinuous
map selecting the least index of a positive vector. For each
real \(x\), the extended values are still indicators and
partition one almost surely, by \(L^2\) limits of their
algebraic translates. For each real oriented unit triangle
\((x,x+u,x+\alpha u)\), approximate \(x\) by algebraic
points and \(u\) by elements of \(K\). Continuity of products
of two or three vectors bounded by 1 in \(L^1(\mu)\)
follows by telescoping and their strong \(L^2\) convergence.
The original zero same-label pair integrals and zero
forbidden-triangle product integrals therefore hold for every
real pose as expectations.

As in the primary proof, give each continuous \(L^2(\mu)\)-valued
map \(x\mapsto T_xg_i\) a jointly measurable representative
on plane times probability space, correct for almost every
spatial \(x\) (use simple-function approximations on bounded
sets and a countable exhaustion). Every fixed shifted site of
a pose hits the exceptional spatial null set on only a
product-null set of poses, by translation invariance and
Fubini. Tonelli then gives one sample whose indicators partition
the plane a.e., whose improper unit pairs are product-null, and
whose forbidden exact triangle palettes occur on null pose
sets. There are only finitely many palette conditions and
countably many test windows. Set the labels arbitrarily on its
remaining plane-null set. This is a weak proper measurable
six-coloring with all its positive-pose palettes in
\(\mathcal M\), contradicting the weak-measurable theorem.

Thus no arbitrary proper six-coloring of the algebraic plane
can lack a complementary pair. Restricting a proper plane
coloring to \(E\) proves the ordinary version.

## 5. Finite graph and uniform local palette mass

For each of the finitely many maximal complement-free families,
the compact product \([6]^E\) admits no solution to the unit
edge constraints and its triangle palette constraints. Each
such constraint is closed and depends on finitely many sites.
The finite intersection property therefore supplies a finite
obstruction for each family. Take the union of all its finite
configurations. This yields a finite algebraic unit-distance
graph \(G\) such that every proper six-coloring of \(G\)
realizes both some triangle palette and its complement.
Taking the induced unit graph can only strengthen the statement.
We may add two exact unit triangles to the vertex set if needed
so its number \(N\) of unit triangles is positive. This invokes
compactness, and does not enumerate the graph or its size.

Translate \(G\) once so it is contained in the open origin-centered disk of radius \(L\).
For any \(\delta>0\) inspect the disk \(B_{L+\delta}\), at any
fixed center, equipped with a weak proper six-coloring there.
For each palette \(T\) let \(m(T)\) be its pose measure on
triangles lying wholly inside this disk, using planar anchor
measure times normalized direction measure. Randomly rotate
all of \(G\) by the same uniform angle, then translate it by
a uniform point in \(B_\delta\) concentric with the test disk.
A.e. such placement gives a proper six-coloring of \(G\):
the parameters of each individual edge are obtained by a
fixed rotation in the angle variable and a translation in
the spatial variable for each angle, preserving product
measure on their image. The same fact applies to an
individual triangle's pose, by choosing a positive orientation
for that triangle in \(G\).

Take the maximal complement-free family \(\mathcal M\) which
keeps the member of greater \(m\) in each complementary pair
(ties arbitrary). Every such proper placement of \(G\) has an
outside-family triangle. By the union bound over \(N\) triangles
and the measure-preserving change to each actual triangle pose,
\[
             1\ \le\ \frac N{|B_\delta|}
                           \sum_{T\notin\mathcal M} m(T)
                 =\frac N{|B_\delta|}
                    \sum_{\{T,T^c\}}\min(m(T),m(T^c)).
\]
There are ten complementary pairs. In particular in this test
disk at least one complementary pair has **both** pose measures
at least \(|B_\delta|/(10N)>0\). The constants are uniform over
all locations and all weak proper six-colorings, but \(L,N\)
have not been made explicit. This is a genuine measure statement
for exact poses, not a claim about complementary shell-deficient
centers or connected regular patches.


The same finite witness gives a small-defect statement for an
arbitrary measurable six-label partition of the disk. If (D)
denotes the local same-label unit-pair pose measure and (e(G))
is the number of unit edges of (G), every placement has either
an improper edge or an outside-family triangle. The same union
bound, now also over edges, gives
[
 |B_delta|le e(G)D+Nsum_{{T,T^c}}min(m(T),m(T^c)).
]
In particular at (epsilon=|B_delta|/(e(G)+10N)), either
(Dgeepsilon), or one complementary pair has both masses at
least (epsilon). An independent [weak-limit compactness
proof](uniform-complementary-triangle-windows.md) gives the
qualitative small-defect theorem without the transfer or finite
witness.
