# Finite six-color constructions from split-place valuation menus over a plane-equivalent quadratic field

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. The local coloring theorems below are elementary, ordinary pointwise colorings of any finite set of actual unit edges in a real quadratic plane. No measurable assumption is used. The final connection to the unrestricted Hadwiger–Nelson problem imports a field-equivalence theorem reported in a separate public formalization project; this manuscript does not reprove its deep hypotheses or claim a full-plane coloring. Nor does it claim that a finite seven-chromatic graph has been found.

## 1. Setting and main conclusions

Let \(d=635087\), \(F=\mathbb Q(\sqrt d)\subset\mathbb R\), \(L=F(i)\), with \(i^2=-1\) and conjugation fixing \(F\). Write a planar point ((x,y)\in F^2) as \(z=x+iy\in L\). Its unit edge of displacement \(u=z'-z\) means \(u\bar u=1\). Edges may form any subgraph of the unit-distance graph; extra induced unit edges need not be included.

For a finite graph \(G\) of such edges, orient each edge arbitrarily (either choice gives the same valuations). At a nonarchimedean place \(v\) of \(F\) where \(L/F\) splits, choose one prime above it and identify the split completion with \(F_v\). In that completion put
\[
U(z)=x+\tau y,\qquad V(z)=x-\tau y,\qquad \tau^2=-1,\ \tau\in F_v.
\]
Thus every unit displacement satisfies
\[
\Delta U\,\Delta V=1 .
\]
Normalize the valuation \(v(\varpi)=1\) for a uniformizer \(\varpi\), and denote the integer edge signature by
\[
j_v(e)=v(\Delta U).
\]
In particular \(v(\Delta V)=-j_v(e)\). We use the notation \(J_v(G)=\{j_v(e):e\in E(G)\}\).

The principal new constructive bound is:

**Theorem A.** At a split place with residue field \(\mathbb F_2\), any graph whose unit edges have at most \(m\) distinct \(j_v\)-values is \(2^{\lceil m/2\rceil}\)-colorable, irrespective of the gaps between those valuations. In particular, at most two levels require only two colors, and at most four levels require only four colors.

**Theorem B.** For this \(F\), every unit-distance graph satisfying any of the following conditions is six-colorable (indeed the stated smaller number sometimes suffices):

1. \(|J_{v_2}|\le4\): four colors.
2. At the single place above 3, every edge has one common \(j_v\): three colors.
3. At the single place above 5, every edge has one common \(j_v\): five colors.
4. At any one of the two places above 17 or the two places above 29, every edge has one common \(j_v\): six colors.
5. There are at most two selected levels \(a,b\) at the place above 2, and one selected level \(c\) at the place above 3, such that every edge satisfies
\[
j_{v_2}(e)\in\{a,b\}\quad\text{or}\quad j_{v_3}(e)=c.
\]
Then six colors suffice by a binary–ternary product.

Consequently, if \(G\subset F^2\) is not six-colorable, its valuation menu at 2 has at least five distinct levels, and for each integer \(c\) at 3, the edges not at level \(c\) use at least three distinct levels at 2. Each of the places listed in items 2–4 must itself see at least two levels. These are arbitrary finite graph conclusions with exact coordinate valuation hypotheses, not density or average-edge statements.

The denominator consequences for this same field are in §5. The precise dependence on the separate field-equivalence theorem is in §6.

## 2. Residue digits without global integrality; two levels in one binary color

Let \(K\) be a nonarchimedean local field, \(\mathcal O\\) its valuation ring and \(k=\mathcal O/\varpi\mathcal O\). Fix one representative \(r_B\in K\) of each additive coset \(B\in K/\mathcal O\). Define a digit
\[
 D_0(t)=\overline{t-r_{t+\mathcal O}}\in k.
\]
This definition works for **all** \(t\in K\), even if \(t\) has negative valuation; for a finite graph one need choose representatives only for the finitely many relevant cosets. Its key property is
\[
a'-a\in\mathcal O\quad\Longrightarrow\quad D_0(a')-D_0(a)=\overline{a'-a}.
\]
Indeed the two cosets then coincide, so precisely the same representative cancels. This avoids any assumption that the vertices are integral, or any illicit addition of digit functions on different cosets.

Suppose \(k=\mathbb F_2\). Let \(a<b\) be two integers. Define a binary color on the vertex set by
\[
C_{a,b}(z)=D_0\big(\varpi^{-a}U(z)+\varpi^b V(z)\big).
\]
For an edge \(e\) of valuation \(j_v(e)=a\), the first increment in the argument has valuation zero, and the second increment has valuation (b-a>0). For valuation \(j_v(e)=b\), the first increment has valuation (b-a>0), and the second has valuation zero. In both cases the total increment is an integral unit. Its residue is the sole nonzero element of \(\mathbb F_2\). Hence \(C_{a,b}\) differs at the endpoints of **every** edge in those two levels, regardless of increments at other levels or of common fractional denominators.

A lone level \(a\) uses \(C_a(z)=D_0(\varpi^{-a}U(z))\), with the same proof. Partition a finite set of \(m\) levels into pairs and possibly one singleton, take the tuple of those binary colors and the ordinary product palette. Every edge belongs to at least one pair or singleton, hence endpoints differ in at least one component. This gives Theorem A. The edge-free case has one color. No relation is asserted when an edge level lies outside the chosen menu.

For comparison, a mere valuation **span** of 3 would also permit a direct four-color using (U+\varpi^{a+b}V) after normalization and reduction one digit deeper. The pair-cover construction is stronger: there is no bound on the gap between any two paired levels. It is a construction, not a spectral approximation.

## 3. One selected valuation at other split places

Let (k\) now be any finite residue field. For a selected integer \(c\), fix (\alpha\in k^*\) and an integral lift (\widetilde\alpha\in\mathcal O^*\). Use the residue coordinate
\[
R_c(z)=D_0\big(\varpi^{-c}U(z)+\widetilde\alpha\varpi^cV(z)\big).
\]
For an edge at level \(c\), the two arguments' increments are units with respective residues \(a\in k^*\) and (\alpha/a): the unweighted unit increments have product 1. Thus
\[
R_c(z')-R_c(z)=a+\alpha/a.
\]
The only fact used here is equality of the local product \(\Delta U\Delta V=1\), not an assumption about the residue labels of their two endpoints.

Define \(S_\alpha=\{a+\alpha/a:a\in k^*\}\\). If an ordinary color word \(f:k\to\{0,\ldots,k_0-1\}\) satisfies
\[
 f(t+s)\ne f(t)\quad\text{for all }t\in k,\ s\in S_\alpha,
\]
then (f\circ R_c) is an exact \(k_0\)-coloring on all edges at the selected valuation. This is just projection onto a finite additive Cayley graph; in particular \(0\notin S_\alpha\\) is explicitly checked. No simultaneous proper labeling for edges at other levels is claimed.

### Residue fields and complete words

The integer \(d=635087\) is prime (trial division to its square root is included in the verifier). At the odd primes we use the standard factorization and Hensel facts:

* (d\equiv2\pmod3\) and modulo 5. The polynomial \(X^2-2\) is irreducible over both prime residue fields. There is one unramified completion of \(F\) over each prime, with residue field respectively \(\mathbb F_9\) and \(\mathbb F_{25}\).
* (d\equiv1\pmod {17}\) and (d\equiv16\pmod {29}\), both nonzero squares; the two roots in each case are distinct and lift. There are two degree-one places over each of 17 and 29, both having the prime residue field.
* Each of these residue field orders is (1\pmod4), so (-1) has a square root in its multiplicative group and the root lifts by Hensel (odd residue characteristic). Thus \(i\in F_v\) and \(L/F\) splits at each of these places.

In \(\mathbb F_{p^2}=\mathbb F_p[\eta]\) with (\eta^2=2), encode (r+s\eta) as the integer (r+ps) for \(0\le r,s<p\).

For \(p=3\), choose \(\alpha=1+\eta\) (encoding 4) and (f(r+s\eta)=r). The steps in this encoding are \(S_\alpha=\{1,2,5,7\}\), all with nonzero constant coefficient. This exact three-coloring applies to all edges sharing a selected valuation at 3.

For \(p=5\), choose \(\alpha=\eta\) (encoding 5) and (f(r+s\eta)=r). The exact steps are
\[
\{1,2,3,4,6,7,11,13,17,19,23,24\},
\]
again every constant coefficient nonzero. This gives five colors for all edges in a chosen level at 5.

For 17, choose \(\alpha=3\). The steps modulo 17 are
\[
\{2,4,5,8,9,12,13,15\}.
\]
The word at residues \(0,\ldots,16\) is
\[
(0,1,1,4,2,3,0,2,1,5,2,3,3,4,4,5,0).
\]
For 29, choose \(\alpha=2\). The steps modulo 29 are
\[
\{1,2,3,6,10,12,13,16,17,19,23,26,27,28\},
\]
and the word at residues \(0,\ldots,28\) is
\[
(0,1,2,3,0,1,4,3,5,2,4,0,1,2,3,5,1,4,0,5,2,3,0,1,4,3,5,2,4).
\]
The accompanying transparent integer verifier independently forms all \(a\in k^*\) and all additive pairs; it checks respectively 72, 600, 272 and 812 evaluations of the exact inequality, 1,756 in total. No SAT solver, approximation or unverified search result is needed for these positive color certificates.

### The place over 2

Here (d\equiv7\pmod8), so (-d\equiv1\pmod8\) is a square in \(\mathbb Q_2\) (the elementary characterization of odd 2-adic squares). Consequently the completion \(F_{v_2}\\) is \(\mathbb Q_2\(i\)\), a ramified quadratic extension of \(\mathbb Q_2\), with residue field \(\mathbb F_2\) and uniformizer (1+i). There is one place of \(F\) over 2. In particular there are two split places of (L\) over it. If wished, take (i\) in this assertion to be the chosen local square root \(\tau\\) of (-1), so the uniformizer is \(1+\tau\).

Theorem A applies with this uniformizer. Importantly, it is not necessary to treat its valuation ring as \(\mathbb Z_2\): the actual ramification is accounted for, and the digit proof uses only uniformizer valuations and residue field \(\mathbb F_2\).

## 4. Mixed-place covers and consequences

The constructions above can be used simultaneously. At a split place over 2 choose one pair (or one singleton) of levels. At 3 choose one level. If the union of those two classes of edges covers \(G\), the ordered pair of the binary and the ternary labels is a proper six-coloring: each edge is proper in at least one component. There is no reliance on either coordinate being proper on the other component's edges. This proves item 5 and the full Theorem B.

More generally, any collection of such local level-menu covers, at possibly different places, yields a whole-graph coloring with the product of the palette sizes, provided every edge is covered by at least one selected menu. This is useful for finite witnessed embeddings, because the place signatures may be strongly correlated rather than independently generated.

Take the contrapositives. Every non-six-colorable \(G\subset F^2\\) has \(|J_{v_2}|\ge5\). For every integer \(c\), the set
\[
\{j_{v_2}(e):e\in E(G),\ j_{v_3}(e)\ne c\}
\]
has cardinality at least three, since otherwise a single binary menu at 2 plus the ternary valuation at 3 covers all edges. At every indicated place over 3,5,17,29 the valuation spread is positive. The stronger cardinality and mixed-cover statements are not reducible merely to requiring large denominator exponents.

A unit rotation by (\rho\in L\) satisfying \(\rho\bar\rho=1\\) changes every \(j_v(e)\\) at a fixed split place by one and the same integer \(v(\rho)\\). Conjugating (or choosing the other completion above (v\)) negates them all. Orienting individual edges negates the displacement but does not change valuation. All distinct-level, spread and mixed-cover conditions are therefore invariant under these choices, rotations and translations.

## 5. Common denominator consequences in the specified field

For a finite set of edge displacements \(u\in L\\) with \(u\bar u=1\\), write its denominator ideal
\[
\mathfrak D=\prod_{P}\,P^{\max_{u}(0,-v_P(u))}.
\]
This is an integral ideal; equivalently it is the set of elements of the ring of integers of (L\) that clear all these edge displacements. For one split place (v\) of (F\) and its two primes \(P,\bar P\\) of (L\), the two valuations of any norm-one (u\) are negatives of each other. If \(m_v=\min J_v,\ M_v=\max J_v\\), the sum of the two denominator exponents is
\[
\max(0,-m_v)+\max(0,M_v)\ge M_v-m_v.
\]
These conjugate primes each have norm equal to the size \(q_v\\) of the residue field of \(F_v\\). This statement is local and remains correct for the ramified prime over 2: its residue field still has order 2 and its normalized valuation counts powers of \(1+\tau\), not powers of 2.

For non-six-colorable \(G\), the spread at 2 is at least 4 and every other spread listed in §4 is at least 1. The places of (F\) over 17 and 29 occur twice each; their corresponding pairs in (L\) are distinct. Consequently
\[
 N_{L/\mathbb Q}(\mathfrak D)\ge
 2^4\cdot9\cdot25\cdot17^2\cdot29^2=
 \boxed{874,976,400}.
\]
In fact that product divides the norm, since the denominator exponents are integers. The result holds after any (L\)-valued unit rotation and translation of the graph, by spread invariance. It also applies to a vertex denominator ideal that clears all corresponding coordinates, since clearing all vertices clears all differences.

There is a simpler ordinary integer consequence: whenever a positive rational integer (n\) clears all the chosen (F\)-coordinates \(x,y\) of all vertices into their ring of integers, it clears every \(u=x+iy\\) into the ring of integers of (L\). Indeed both (nx,ny\) are integral and (i\) is integral; there is no cancellation issue from replacing (x,y\) by (U,V\). At odd selected places, the sum of the two exponents is ≥1, so some exponent is ≥1; if (p\nmid n\), (n\) is a unit there and cannot clear it. At 2 some exponent is ≥2 since the sum is ≥4 (even though the rational 2 has valuation 2, not 1). Therefore
\[
 \boxed{2\cdot3\cdot5\cdot17\cdot29=14790\mid n}.
\]
The statements concern a common denominator of the coordinates, not a claim that any individual vertex has all five prime factors in its denominator. If a real affine similarity happens to give another embedding with coordinates in (F\) and the same unit length under a rotation, the relative unit rotation lies in (L\) for any nonempty unit-edge set (take the ratio of one edge's displacements), so the same spread statement applies to that comparison.

## 6. Why this particular quadratic field is relevant, and scope

The external project `kooshi/hadwiger-nelson`, in its public [RESULTS.md §5](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md) and [README §5](https://github.com/kooshi/hadwiger-nelson), reports the theorem
\[
\chi(F^2)=\chi(\mathbb R^2)\quad\text{for }F=\mathbb Q(\sqrt{635087}).
\]
Its stated Lean declaration is `Collapse.chromaticNumber_planeOver_sqrt635087`; the field theorem was gated at commit `7c72b9bf7` per RESULTS.md's provenance. The result imports Weil's Kloosterman bound \(W\) and Einsiedler–Lindenstrauss 2022 positive-entropy rigidity (EL) as explicitly declared axioms; the six-or-seven and triangle-free-six existence corollaries also import the OpenAI 2026 no-five-coloring theorem O5. The authors report a Lean kernel check under those axioms, but at the time of reading (2026-12-25 UTC) the repository's README/ROADMAP also said that a separate full `lean4checker` replay of the current tree was still pending. We inspected the public statement and axiom ledger, not an independent Lean replay. The public development's `plans/FS103-derivation.md` §1 explains why the full absolute (not just one-sided) local spectral bound is used in the collapse.

Our local coloring and denominator results in §§1–5 use none of W, EL or O5. They hold by directly checking every edge over (F\). Accepting the separate equality, de Bruijn–Erdős implies that if the real plane is not six-colorable, there exists a finite non-six-colorable graph in this specific field; *any* such graph must evade the valuation menu constructions above. Conversely, to prove six-colorability of the real plane using this reduction one would need to cover **all** finite field graphs, including those evading all the small-level tests. The theorem does not establish such coverage.

The primary author's prior work already develops finite residue-field colorings at conjugation-stable primes, the local bound and field sieve; the present observation instead pairs arbitrary *split-place valuation levels* and uses cross-place menu covers. The displayed finite projected residue words are independently checkable concrete constructions; no assertion of historical priority is made without a wider literature review.

A useful caution about potential extensions: a general proper finite coloring of the entire split local hyperbola graph on \(K^2\) with edge ((a'-a)(b'-b)=1\) is impossible, even without measurability. Indeed [R. L. Graham, On Partitions of E^n, JCTA 28 \(1980\), 89–97, Thm 1 and proof](https://mathweb.ucsd.edu/~ronspubs/80_03_partitions.pdf) gives a monochromatic axis-aligned right triangle in every (r\)-coloring of the integer grid, of some prescribed integer area T(r). Apply that theorem to the refined r²-coloring recording the original color and the color after reflection of the second coordinate, and rationally scale one coordinate by 1/(2T(r²)). This makes the hypotenuse endpoints' coordinate increments have product (+1\) in a common original color. Thus even the rational hyperbola graph has infinite ordinary chromatic number and embeds in any characteristic-zero split local field. This last observation is prior-implied (see also Kovač 2026's discussion of Graham's argument for real hyperbolic forms); we include it only as a blocker to replacing the genuine restricted menus by an unrestricted local coloring.

No claim is made about the colorability of a general five-level 2-adic menu or any larger mixed menu.

## Reproduction

The companion script `verify-quadratic-field-valuation-small-menus.js` is ordinary standalone exact JavaScript. It checks the residue parameters, trial-division primality, relevant small prime nonsquares, all word inequalities and both denominator arithmetic values. It has no dependency on a local package or a numerical solver. To replay, run it with a JavaScript engine providing `console.log`; all field arithmetic is integer with operands far below exact integer limits, and the denominator norm is checked in BigInt. Expected number of inequality checks: 1,756 (72,600,272,812); expected norm: 874976400; expected integer denominator divisor: 14790.
