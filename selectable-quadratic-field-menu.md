# Selectable plane-equivalent quadratic fields with constructive split-valuation menus

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. The equivalence of the unrestricted colorability of the real plane and the planes over the fields selected here imports the general number-field collapse theorem of the public project *Hadwiger–Nelson in Lean 4*. The finite-edge coloring statements themselves are ordinary elementary constructions, without that import. We do not construct a full-plane six-coloring or a seven-chromatic unit-distance graph.

## 1. General field choice, not just one radicand

Let \(d>0\) be squarefree, \(d\equiv7\bmod8\), and suppose \(d\) is a **nonzero nonsquare** modulo each prime
\[
3,7,11,19,23,31,43,47,59,67,71,79,83 .                         \tag{1}
\]
Put \(F=\mathbb Q(\sqrt d)\), \(L=F(i)\), and take their standard real and complex embeddings.

There are infinitely many such \(d\), and one can simultaneously prescribe that \(d\) be a nonzero square modulo every prime of **any selected finite set of primes \(p\equiv1\bmod4\)**. Indeed the congruences are pairwise coprime and each admits a coprime residue, so combine them by the Chinese remainder theorem into a progression \(d=a+Mn\) with \(\gcd(a,M)=1\). There are infinitely many squarefree members. For completeness, among \(1\le n\le X\) the number of members divisible by the square of some prime \(\ell\nmid M\) is at most
\[
 X\sum_{\ell\ge2}\frac1{\ell^2}+O(\sqrt{a+MX}),
\]
because each such \(\ell\) contributes at most \(X/\ell^2+1\) integers \(n\) and only \(\ell\le\sqrt{a+MX}\) can occur. The infinite sum, even over all integers \(\ell\ge2\), is at most \(1/4+\int_2^\infty t^{-2}\,dt=3/4<1\). No prime dividing \(M\) divides a member at all. Thus arbitrarily large positive squarefree radicands occur.

At 2 there is one place of \(F\), whose completion is \(\mathbb Q_2(i)\): since \(-d\equiv1\bmod8\) has a square root in \(\mathbb Q_2\), this follows from \(d\equiv7\bmod8\). The relative extension \(L/F\) splits there and its base residue field has order 2. At odd \(p\equiv1\bmod4\), \(i\in\mathbb Q_p\), so \(L/F\) splits at all places over \(p\), including ramified places of \(F/\mathbb Q\). At \(p\equiv3\bmod4\) in (1), \(F/\mathbb Q\) is unramified inert and its residue field has order \(p^2\); since this residue field contains a square root of \(-1\), it lifts, and \(L/F\) splits there too.

Every conjugation-fixed prime of \(L\) is consequently above an **odd** prime \(p\ge103\). More explicitly, the only rational odd primes not already addressed and below 103 would have to be \(p\equiv3\bmod4\) and are exactly (1). At any remaining odd prime of \(F\), the polynomial \(X^2+1\) has discriminant a unit. Thus \(L/F\) at a conjugation-fixed prime is **unramified quadratic**, not ramified, and the base residue field has order \(q\ge p\ge103\) and \(q\equiv3\bmod4\). This also covers primes ramifying in \(F/\mathbb Q\): they do not ramify in \(L/F\) in odd residue characteristic, and their base residue order is still at least \(p\).

## 2. Applying the imported field collapse, with the local bound explicit

The external project [*Hadwiger–Nelson in Lean 4*, RESULTS.md §5](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md) gives the general theorem (public Lean name \(\texttt{Collapse.chromaticNumber\_planeOver\_eq\_plane\_of\_thick}\)): for a real number field, if all conjugation-fixed primes have a uniform bound \(c<1/5\) on the absolute normalized norm-one additive character sums in every residue-ring level, then
\[
 \chi(F^2)=\chi(\mathbb R^2).
\]
The project imports Einsiedler–Lindenstrauss positive-entropy rigidity (EL), and uses Weil's finite-field Kloosterman estimate (W) to verify the condition at its explicit fields. The theorem as stated applies to the fields selected in §1. The following verifies the local estimate directly, apart from the classical W estimate.

Let \(E/K\) be one of the unramified quadratic local extensions at a stable (conjugation-fixed) odd prime, with base residue field \(k=\mathbb F_q\) and extension residue field \(k_2=\mathbb F_{q^2}\). Use a common uniformizer \(\pi\). At level one the norm-one group has \(q+1\) elements. For any nontrivial additive character of \(k_2\), write it as \(z\mapsto\theta(\operatorname{Tr}(\beta z))\) with \(\theta\) a nontrivial character of \(k\) and \(\beta\ne0\). Multiplying by \(\beta\) converts the norm-one condition to \(N(z)=r=N(\beta)\ne0\). The number of such \(z\) with trace \(t\in k\) is \(1-\eta(t^2-4r)\), where \(\eta\) is the quadratic residue character, taking value zero at zero. Indeed the polynomial \(X^2-tX+r\) has two nonreal-over-\(k\) conjugate roots for nonsquare discriminant, one repeated root for zero discriminant, and two distinct roots in \(k\) for a nonzero square discriminant; the latter roots do not have this prescribed extension trace. Consequently
\[
 \sum_{N(z)=r}\theta(\operatorname{Tr}z)
 =-\sum_{a\in k^*}\theta(a+r/a).
\]
The right side has absolute value at most \(2\sqrt q\) by W, since the number of inverse-parametrized solutions with given \(a+r/a=t\) is \(1+\eta(t^2-4r)\). Thus the normalized level-one bound is \(2\sqrt q/(q+1)\).

At level \(n\ge2\), take a primitive additive character on \(\mathcal O_E/\pi^n\mathcal O_E\). Its restriction to \(\pi^{n-1}\mathcal O_E/\pi^n\mathcal O_E\) is nontrivial, so it induces a nontrivial additive residue character \(t\mapsto\theta(\operatorname{Tr}(\beta t))\) with \(\beta\ne0\). The last-level kernel of norm-one reduction consists of
\[
 1+\pi^{n-1}t\pmod{\pi^n},\quad
 t\in k_2,\ \operatorname{Tr}(t)=0,
\]
because \(2n-2\ge n\). Norm-one reduction is surjective between levels: the norm expansion at each lift is governed by the surjective trace map \(k_2\to k\), and an arbitrary base norm defect at the next level can be removed. In particular each residue norm-one class has equally many lifts.

Average over that last-level kernel at any fixed norm-one element \(u\). Its additive phase factors are \(\theta(\operatorname{Tr}(\beta\bar u t))\), with \(\bar u\) now denoting residue modulo \(\pi\), not conjugation. These average to zero unless \(\beta\bar u\in k\), the orthogonal complement of the residue trace-zero line for the trace pairing; that complement is \(k\) since the pairing is nondegenerate. Given \(N(\bar u)=1\), there are at most two such residues because any \(\beta\bar u\in k\) has square \(N(\beta)\). Hence the absolute normalized sum at this primitive higher level is at most \(2/(q+1)\). Imprimitive characters reduce to their least conductor level, since norm-one reductions are onto with equal fiber sizes. The level-one bound therefore holds uniformly at all levels.

For \(q\ge103\), \(2\sqrt q/(q+1)\le 2\sqrt{103}/104<1/5\): the first function is decreasing for \(q>1\), and squaring the last inequality gives \(4\cdot103\cdot25<104^2\). This verifies the imported uniform-thickness hypothesis for every field in §1. Thus **conditionally on the externally proved general collapse with its EL and W inputs**, every such selectable quadratic plane is plane-equivalent. The source reports Lean kernel checks under those expressly declared published-theorem axioms; we have not independently replayed its full Lean development. No resolution of the six-versus-seven question is inferred from this family of equivalent formulations.

## 3. General constructive pair-level option at any split residue size

At a split place with residue order \(q\), denote the two local coordinates by \(U=x+\tau y\), \(V=x-\tau y\) with \(\tau^2=-1\). Every unit edge satisfies \(\Delta U\Delta V=1\). For \(j=v(\Delta U)\), the previous valuation-menu proof showed that \(D_0(\pi^{-a}U+\pi^bV)\), where \(D_0\) is the residue digit defined on additive cosets modulo the valuation ring, differs along all edges of levels \(a<b\). That proof did not need the residue field to have order 2, except for identifying the palette size.

It therefore yields a \(q\)-coloring of **any two selected arbitrary valuation levels** at a split place with residue field of order \(q\). At a singleton, use \(D_0(\pi^{-a}U)\). As before the residue digit is an arbitrary choice of a coset representative followed by integral reduction, so its difference on an integral increment is the residue of that increment. No global integrality of the field coordinates is required.

In addition to the formerly given residue words at \(q=9,25,17,29\), the following small prime residue words extend the list of single-level options:

* Over \(\mathbb F_5\), choose \(\alpha=2\). The step set \(S_\alpha=\{a+\alpha/a:a\ne0\}\) is \(\{2,3\}\); word \((0,0,1,1,2)\) gives three colors.
* Over \(\mathbb F_{13}\), choose \(\alpha=2\). The exact steps are \(\{2,3,5,8,10,11\}\); word \((0,1,1,3,2,2,0,0,1,3,3,2,4)\) gives five colors.

The ordinary single-level coloring in these cases is the above word applied to the residue of the normalized sum of \(U,V\), as in the preceding manuscript. The companion verifier checks every step and every residue for these words (20 and 156 evaluations), and rechecks the 17 and 29 words as well (272 and 812): 1,260 total evaluations.

By choosing the field in §1 with nonzero square radicand residues at \(5,13,17,29\), one obtains two degree-one split places of \(F\) over each of these primes, and so these are simultaneous **available construction choices**. There is no claim to be able to force a witness's valuation menus to meet one of the coloring choices. As before, a product of local colors works whenever their edge menus cover the actual given graph and their palette product is at most six.

## 4. One explicit illustrative field and restrictions

For concreteness take
\[
 d'=11108159=1093\cdot10163.
\]
Both displayed distinct factors are prime (trial-division verifier). This radicand is \(7\bmod8\); its residues at the successive primes in (1) are
\[
 (2,6,7,18,10,22,12,38,52,28,67,48,20),
\]
all nonsquares. Its residues at \(5,13,17,29\) are \(4,10,2,28\), all nonzero squares. Thus all the assertions in §§1–2 and the prescribed splittings hold, including at the two rational primes ramifying in this explicit quadratic field. No minimality claim for this radicand is required or made.

For every non-six-colorable finite graph in \(\mathbb Q(\sqrt{d'})^2\):

* The valuation menu at its single residue-\(\mathbb F_2\) place has at least five distinct levels, as previously proved.
* At its residue-\(\mathbb F_9\) place over 3 it has at least two distinct levels.
* At **each** of its two residue-\(\mathbb F_5\) places it has at least three distinct levels, since any two levels are covered by the \(q=5\) pair option in §3.
* At **each** of its two places above 13, above 17 and above 29 it has at least two distinct levels, by the explicit single-level words.
* For every choice of one selected level \(c\) at the place over 3 **or at either place over 5**, the edges not in that selected level have at least three distinct levels at the residue-\(\mathbb F_2\) place. Otherwise one binary pair-menu and the respective single-level three-color would cover all edges and give a six-coloring.

The valuation spreads are invariant under a norm-one rotation of the field, conjugation and translation just as in the earlier manuscript. The same denominator-ideal exponent argument yields
\[
 N_{L/\mathbb Q}(\mathfrak D)\ \ge\
 2^4\cdot9\cdot5^4\cdot13^2\cdot17^2\cdot29^2
 =\boxed{3,696,775,290,000}
\]
for the norm of the common edge denominator ideal, with the displayed integer dividing the norm. At the two places over 5 each spread is now at least 2, so the exponent across each pair of conjugate primes is at least 2. Every ordinary integer clearing all vertex coordinates is divisible by
\[
 \boxed{2\cdot3\cdot5\cdot13\cdot17\cdot29=192270}.
\]
This is one illustrative consequence of the stronger selectable-field framework, not a universal denominator bound on graphs represented in other fields. There is no gain from merely restating such bounds for ever-larger radicands.

## 5. Scope and how to use this reduction

The selectable family is the main field result. Since the prime congruences can be prescribed before choosing a sufficiently thick degree-two field, one may select useful small split residue factors, then study finite graph valuation signatures in that single field. One need not carry all real algebraic numbers at once. But the new exact spectral limitation in *Exact spectral bottom of split local unit-product graphs with arbitrary finite valuation menus* proves that a finite-residue or locally constant one-place scheme cannot handle sufficiently many distinct levels (regardless of how widely separated they are); allowing fields with more split places is not by itself a full six-color construction. In particular, no mere proliferation of chosen split primes or denominator divisors proves six or seven necessary.

This document imports the previously reported general field collapse with EL and W; §2 supplies the elementary local lifting bound and checks its hypotheses for the selectable family, not an independent proof of deep measure-rigidity. The positive word and pair-level results, and the associated finite field-graph restrictions, are independently elementary regardless of the collapse theorem's applicability.

## Reproduction

The standalone `verify-selectable-quadratic-field-menu.js` trial-divides the two factors, checks every radicand residue and the strict normalized Weil inequality at \(q=103\) in integers, verifies all four cyclic words (1,260 evaluations), and confirms the denominator products. It uses no numerical solver or unverified witness.
