# Exact chromatic numbers of rational rectangular affine planes and the affine-rational planar value three

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Self-contained elementary construction and exact classification for the domains \(\mathbb Q\times\sqrt N\,\mathbb Q\). It settles the planar affine-rational chromatic-number question as explicitly posed in Sokolov (2018). The preliminary literature check in §5 did not find a later resolution; this is not an exhaustive priority claim. No assumption is made that such rectangular subdomains exhaust the ordinary full Euclidean plane. They do exhaust planar unit-distance configurations whose **all** squared pairwise distances are rational, up to Euclidean congruences (when a unit edge exists), as shown explicitly below.

## 1. Statements

For a positive squarefree integer \(N\), let
\[
 X_N=\mathbb Q\times\sqrt N\,\mathbb Q\subset\mathbb R^2,
\]
with two points adjacent exactly when their Euclidean distance is one. In coefficient coordinates \((x,y)\in\mathbb Q^2\), the edge equation is
\[
 a^2+Nb^2=1,\quad a=x'-x,\ b=y'-y.                   \tag{1}
\]
We regard \(1\) as squarefree.

**Theorem 1 (classification).**
\[
 \boxed{\displaystyle
 \chi(X_N)=
 \begin{cases}
 2,&N\equiv1,2\pmod4,\\
 3,&N\equiv3\pmod4 .
 \end{cases}}                                               \tag{2}
\]
For a general positive integer \(N\), reduce to its squarefree part, since multiplication of a rational coordinate by a nonzero rational factor leaves its coordinate set unchanged.

**Theorem 2.** Every finite or infinite unit-distance graph realized in the Euclidean plane in which the squared distance between **every** pair of vertices is rational admits a proper three-coloring. There are such graphs requiring three colors. In particular, in the terminology of A. A. Sokolov (2018),
\[
 \boxed{\chi_{\sqrt{\mathbb Q}}(\mathbb R^2)
       =\chi_{\mathrm{aff}}(\mathbb Q^2)=3.}                  \tag{3}
\]
Here \(\chi_{\sqrt{\mathbb Q}}(\mathbb R^2)\) is the maximum chromatic number of planar unit-distance graphs with a realization having all squared pair distances rational. The affine-rational number \(\chi_{\mathrm{aff}}(\mathbb Q^2)\) is the maximum chromatic number of unit-distance graphs with rational-coordinate realizations in arbitrary finite-dimensional Euclidean spaces whose real affine hull dimension is at most two. The dimension of the ambient rational-coordinate space is not assumed to be two.

As another consequence, every positive-definite rational quadratic form in two variables gives an ordinary at most three-colorable graph on its rational coefficient plane when the edges represent 1. If it does not represent 1 the graph is edgeless. These are not statements about arbitrary real or algebraic-coordinate unit-distance graphs.

## 2. The ramified-prime coloring

Let \(N>1\) be squarefree, and choose **any** rational prime \(p\mid N\). Write \(v_p\) for the usual normalized additive \(p\)-valuation of a nonzero rational, with \(v_p(p)=1\) and \(v_p(0)=+\infty\). Denote the rational valuation ring by
\[
 \mathbb Z_{(p)}=\{r\in\mathbb Q:v_p(r)\ge0\}.
\]
It has residue map \(\mathbb Z_{(p)}\to\mathbb F_p\): use an integer fraction with denominator prime to \(p\), and reduce numerator times the inverse denominator.

Take an edge as in (1). We claim that
\[
 a,b\in\mathbb Z_{(p)},\qquad
 \bar a\in\{1,-1\}\subseteq\mathbb F_p.                     \tag{4}
\]
If \(b=0\), then \(a=\pm1\) and this is immediate. The case \(a=0\) is impossible since \(Nb^2=1\) would imply \(1+2v_p(b)=0\), whereas the valuation of a nonzero rational is an integer. For both increments nonzero the two summands in (1) have valuations
\[
 v_p(a^2)=2v_p(a),\qquad v_p(Nb^2)=1+2v_p(b).
\]
These valuations have different parity, hence are unequal. The valuation of their sum is their minimum, and is zero by (1). The odd valuation cannot equal zero. Thus \(v_p(a)=0\) and \(1+2v_p(b)>0\), which implies \(v_p(b)\ge0\). Reduction of (1) modulo \(p\) now gives \(\bar a^2=1\), proving (4), also in characteristic two where the two roots coincide.

Partition the **first** rational coordinate into additive cosets of \(\mathbb Z_{(p)}\) in \(\mathbb Q\). All edges stay within one such horizontal-coordinate coset by (4). For each coset choose any representative \(r\). For a point \((x,\sqrt N y)\) with \(x\) in that coset, let \(f(x)=\overline{x-r}\in\mathbb F_p\), and ignore \(y\). Every unit edge in the coset projects onto a step \(+1\) or \(-1\) in the additive residue cycle on \(\mathbb Z/p\mathbb Z\). This projection has no loops.

For \(p=2\), color the two residues by different labels, giving a proper two-coloring. For odd \(p\), color residues \(0,1,\ldots,p-2\) alternately by labels 0 and 1, and residue \(p-1\) by label 2. Both edges incident to the final residue have distinct endpoint labels, and every remaining edge does also. This is a proper three-coloring of the residue cycle (including \(p=3\)). Use the same labels in every coset. Thus
\[
 \chi(X_N)\le
 \begin{cases}2&\text{if \(2\mid N\)},\\
 3&\text{for every squarefree \(N>1\)}.
 \end{cases}
\]
The representative choice is harmless because there are no edges between different cosets of the first coordinate. The coloring does not need to choose a single global additive finite-valued map. Another way to describe the odd-prime case is a circular coloring of the cycle giving \(\chi_c(X_N)\le 2p/(p-1)\), but the simple ordinary three-color word above suffices for the claimed theorem.

## 3. Complete the two/three classification

If \(N\equiv1\pmod4\), including \(N=1\), we use \(p=2\) even though it does not divide \(N\). For a unit increment \(a,b\) of (1), put \(r=\min(v_2(a),v_2(b))\), which is finite. Suppose \(r<0\). Scale both increments by \(2^{-r}\) to get \(A,B\in\mathbb Z_{(2)}\) with at least one odd. If exactly one is odd, \(A^2+NB^2\) is odd and has valuation zero. If both are odd, the two odd squares are 1 modulo 4, so \(A^2+NB^2\equiv2\bmod4\), of valuation one. In either case
\[
 v_2(a^2+Nb^2)=2r+v_2(A^2+NB^2)<0,
\]
contrary to (1). Therefore \(a,b\in\mathbb Z_{(2)}\). Reducing (1) modulo 2 gives \(a+b\equiv1\pmod2\).

Partition coefficient pairs into additive cosets of \(\mathbb Z_{(2)}^2\) in \(\mathbb Q^2\), and within each coset choose any translate to \(\mathbb Z_{(2)}^2\) and color by the residue of the sum of its two coordinates. Every edge stays in its coefficient coset and toggles that residue. This is a two-coloring for \(N\equiv1\bmod4\). For \(N\equiv2\bmod4\), the prime \(p=2\mid N\) argument of §2 already applies. A horizontal unit edge \((0,0)(1,0)\) in \(X_N\) shows the lower bound two in all cases.

If \(N\equiv3\bmod4\), choose the actual rational coefficient increments
\[
 a=\frac{1-N}{1+N}=-\frac{P}{Q},\qquad
 b=\frac2{1+N}=\frac1Q,\qquad
 P=\frac{N-1}2,\quad Q=\frac{N+1}2 .
\]
Then \(P\) is a positive odd integer, \(Q\) is even, \(\gcd(P,Q)=1\) (they are consecutive), and directly
\[
 (1-N)^2+4N=(1+N)^2,
\]
so both \((a,b)\) and \((a,-b)\) are legal oriented unit increments in coefficient coordinates.

Starting at \((0,0)\) in coefficient coordinates, take \(Q/2\) successive pairs of these two increments. Each pair has horizontal displacement \(2a=-2P/Q\) and returns to coefficient height zero, so the endpoint is \((-P,0)\). Return to \((0,0)\) using \(P\) horizontal unit steps. This is a closed unit walk of length \(Q+P=N\), an odd integer. All actual vertices lie in \(X_N\); a two-coloring would have to alternate and return after an odd number of changes, contradiction. In fact the vertices before the final return are distinct: the first walk's height-zero vertices have strictly decreasing horizontal coordinates \(-2jP/Q\), while its height-\(b\) vertices have strictly decreasing coordinates \(-(2j+1)P/Q\); the latter lie on a different row, and none of the intermediate height-zero points is an integer because \(Q\) is even and coprime to \(P\). Thus the horizontal return only reuses its two endpoints. Extra unit edges, if any, cannot invalidate the odd-walk argument.

The odd walk gives \(\chi(X_N)\ge3\); together with the ramified-prime upper bound it proves (2), including every squarefree \(N\equiv3\bmod4\).

## 4. Rational all-pair squared distances reduce to one such rectangle

Let \(G\) be any unit-distance graph realized in \(\mathbb R^2\) with all squared pairwise vertex distances rational. If it has no edges, it is one-colorable. Otherwise choose one unit edge and apply a Euclidean isometry making its two endpoints \(O=(0,0)\) and \(E=(1,0)\). Such a translation, rotation or reflection preserves every distance, including the given rational-squared condition.

Write each point as \(P_i=(x_i,y_i)\). The identities
\[
 x_i=\frac{|P_i-O|^2+1-|P_i-E|^2}{2},\qquad
 y_i^2=|P_i-O|^2-x_i^2
\]
show \(x_i\in\mathbb Q,\ y_i^2\in\mathbb Q\). Moreover
\[
 y_i y_j=\frac{|P_i-O|^2+|P_j-O|^2-|P_i-P_j|^2}{2}-x_i x_j
 \in\mathbb Q
\]
for every pair. If all \(y_i=0\), the realization is contained in \(X_1=\mathbb Q^2\) and is at most two-colorable. Otherwise choose \(i_0\) with \(y_{i_0}\ne0\). Then
\[
 \frac{y_i}{y_{i_0}}=\frac{y_i y_{i_0}}{y_{i_0}^2}\in\mathbb Q
 \quad\hbox{for every }i.
\]
We have \(y_{i_0}^2\in\mathbb Q_{>0}\), hence \(y_{i_0}\in\sqrt N\,\mathbb Q\) for one positive squarefree integer \(N\) by prime factorization of that rational square class. All \(y_i\) belong to the same \(\sqrt N\,\mathbb Q\). Thus the entire realization is in \(X_N\), not just a selected set of its edges. Theorem 1 supplies a three-coloring. No compactness or finiteness of the point set is required for this reduction.

The equilateral unit triangle \(O,E,(1/2,\sqrt3/2)\) has rational squared pair distances and requires three colors. Therefore \(\chi_{\sqrt{\mathbb Q}}(\mathbb R^2)=3\).

If a unit-distance graph has rational-coordinate vertices in some \(\mathbb Q^m\) with real affine dimension at most 2, every squared pair distance is rational (a sum of squares of rational differences). Isometrically identify its affine hull with a line or plane in \(\mathbb R^2\). The reduction just proved then gives at most three colors, regardless of the ambient dimension. Conversely the three rational points in \(\mathbb Q^4\)
\[
 (0,0,0,0),\quad (1,0,0,0),\quad (1/2,1/2,1/2,1/2)
\]
form a unit equilateral triangle of affine dimension 2, and require three colors. This proves \(\chi_{\mathrm{aff}}(\mathbb Q^2)=3\) directly under the definition of §1. It does not rely on importing the general affine/squared-rational equivalence theorem.

For the quadratic-form statement, let \(q\) be positive definite on \(\mathbb Q^2\) with rational coefficients. If it represents 1 choose a rational vector \(e\) with \(q(e)=1\), and a nonzero rational vector \(f\) orthogonal to \(e\) for the associated rational symmetric bilinear form. Such an \(f\) exists by solving one rational linear equation. They are linearly independent by positive definiteness. In this rational basis \(q(xe+yf)=x^2+D y^2\) with \(D=q(f)\in\mathbb Q_{>0}\). Write \(D=N s^2\) with \(N\) positive squarefree integer and \(s\in\mathbb Q^*\), and scale the second rational coordinate by \(s\). The unit graph becomes exactly that of \(X_N\), so the same classification applies. If no vector represents 1 there are no edges.

## 5. Literature position and caution

The primary paper [A. A. Sokolov, *On the Chromatic Numbers of Rational Spaces*, Mathematical Notes 103(1–2), 111–117 (2018), DOI 10.1134/S0001434618010133](https://www.mathnet.ru/eng/mzm11239) ([Russian original, DOI 10.4213/mzm11239](https://www.mathnet.ru/links/389aed618437fb0cbf6d2a6f00332744/mzm11239.pdf)) introduces/uses the affine-rational notation and in Theorems 1 and 4 reduces the planar value to \(\max_N\chi(\mathbb Q\times\sqrt N\,\mathbb Q)\). The discussion after those theorem statements on Russian page 123 explicitly says the paper cannot establish the proposed equality \(\chi_{\mathrm{aff}}(\mathbb Q^2)=3\), and considers it plausible. Theorem 4 and that discussion are the precise published question answered by the argument above. The all-pair rational-distance condition is essential; merely saying that every edge has rational squared length would impose no restriction on unit-distance graphs of the full plane.

For prior arithmetic colorings, see [M. Axenovich, J. Choi, M. Lastrina, T. McKay, J. Smith and B. Stanton, *On the chromatic number of subsets of the Euclidean plane*](https://www.math.kit.edu/iag6/~axenovich/media/euclid-submitted-4-2011.pdf), §2, Theorems 2.2–2.3. They consider integer-scaled radical-coordinate lattices, use local congruences at small primes, and report several conditions giving 2, 3, 4 or 6 colors. Our ramified-prime proof in §2 uses exactly the elementary unequal-valuation observation at a prime dividing the single radical's squarefree part, followed by coloring the odd residue **cycle** with just three labels instead of using one label per residue. This is not a classification of their full mixed-radical domain \(\mathbb Q\times\mathbb R\), where different edges can involve different squarefree radicals and one common ramified prime need not exist. The proof works for an arbitrary single squarefree \(N\), including arbitrarily large ramified primes. The odd zigzag lower bound in §3 uses the same two-parallel-line parity construction as Axenovich et al., Theorem 4.3, Case 2, rotated to horizontal lines; no priority claim is made for that argument. The simple parity coloring for \(N\equiv1,2\bmod4\) agrees with classical rational-coordinate arguments; the paper just cited gives similar known congruence cases, and we make no priority claim for those cases.

The preliminary search of later work including [A. A. Sokolov and A. M. Raigorodskiy, *On rational analogs of Nelson–Hadwiger's and Borsuk's problems*, Chebyshevskii Sbornik 19(3), 270–281 (2018)](https://www.mathnet.ru/eng/cheb694), DOI 10.22405/2226-8383-2018-19-3-270-281, did not find a later direct solution to the total planar affine-rational question. That follow-up discusses the version conditioned on containing a full simplex and higher-dimensional results; the three-valued simplex-containing planar case was already known. This note states a proof of the exact question posed in the 2018 source, not a definitive claim of first discovery after exhaustive bibliographic investigation.

The ordinary full plane still has chromatic number either six or seven; its arbitrary unit-distance realizations need not have rational squared nonedge distances. The positive theorem above is precisely for the restricted rational-metric/affine-rational class, not for all coordinate points in the number field \(\mathbb Q(\sqrt N)\) or for arbitrary algebraic embeddings.
