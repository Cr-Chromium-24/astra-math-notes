# Exact spectral bottom of split local unit-product graphs with arbitrary finite valuation menus

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This gives a limitation on measurable split-local coloring schemes and on finite residue quotients, including highly sparse/nonconsecutive valuation levels. It is not an obstruction to ordinary arbitrary six-coloring of the real plane or of a countable real number field.

It is a companion to *Finite six-color constructions from split-place valuation menus over a plane-equivalent quadratic field*, which constructs positive two-level local digit colorings and arbitrary four-level binary products at a residue-\(\mathbb F_2\) place. The present result demonstrates why that local route cannot simply be scaled to menus of unbounded cardinality. The theorem below does not import the number-field collapse, or Weil's bound.

## 1. The local theorem

Let \(K\) be a nonarchimedean local field, \(\mathcal O\) its ring of integers, \(\pi\) a uniformizer, \(k=\mathcal O/\pi\mathcal O\) the residue field of order \(q\), and \(v(\pi)=1\). The characteristic can be zero or positive. Let \(J\subset\mathbb Z\) be a finite, nonempty set of **distinct** valuation levels, \(m=|J|\). Consider the graph on \(K^2\) with allowable increments
\[
 (u,u^{-1}),\qquad u\in K^*,\quad v(u)\in J .
\]
It is the actual split hyperbola graph restricted to this valuation menu, not the larger graph of pairs merely satisfying a leading residue condition.

Fix any nontrivial additive character \(\theta\) of \(k\), and define the normalized finite-field Kloosterman constant
\[
 \kappa_q=-\min_{r\in k^*}\frac1{q-1}\sum_{a\in k^*}\theta(a+r/a),
 \qquad
 C_q=\max\left\{\frac2{q-1},\kappa_q\right\}.
\]
The sums are real by \(a\mapsto-a\) (in characteristic two all additive character values are real), and the minimum is independent of the choice of nontrivial character by rescaling its argument. In the order-two case the unique sum equals \(1\), hence \(\kappa_2=-1\) and \(C_2=2\).

Write \(A=\min J\), \(B=\max J\), \(w=B-A\), and rescale the two coordinates by \(\pi^{-A}\) and \(\pi^B\). The increments are now
\[
 (\pi^j a,\pi^{w-j}a^{-1}),\qquad j\in J'=\{j_0-A:j_0\in J\}\subset[0,w],\quad a\in\mathcal O^* .
\]
They are integral, and their product is exactly \(\pi^w\). For the spectral statement use normalized additive Haar measure on \(\mathcal O^2\) and the symmetric probability measure \(\mu\) of increments obtained by choosing each of the \(m\) selected levels equally, and choosing \(a\) according to normalized Haar measure on \(\mathcal O^*\). Let \(T f(x)=\int f(x+s)d\mu(s)\).

**Theorem.**

1. \(T\) is self-adjoint, with all eigenvalues bounded below by \(-C_q/m\).
2. If \(m\ge2\), this is the **exact** least eigenvalue. The same equality is valid for the pushforward operator on every residue quotient \((\mathcal O/\pi^N\mathcal O)^2\) with \(N\ge w+1\), using the pushforward of the actual increment measure above.
3. Every measurable coloring of \(\mathcal O^2\) with \(h\) colors has monochromatic probability, for this measure of edges, at least
\[
 \frac{m-C_q(h-1)}{hm}.                                           \tag{1}
\]
In particular if \(m>C_q(h-1)\), no such coloring is proper, even almost everywhere for this edge measure. The full local restricted graph cannot have a proper Borel \(h\)-coloring in that case. Nor is any of the finite residue quotient graphs in item 2 \(h\)-colorable.

For the finite quotient statement the step set is the support of the pushforward of
\((\pi^j a,\pi^{w-j}a^{-1})\). One must **not** replace it with all pairs of residues whose product is congruent to \(\pi^w\bmod\pi^N\); that larger graph can permit incompatible higher digits. The proof explicitly uses the correlation of a unit and its inverse at every depth, so applies to the genuine quotient. Since one coordinate's valuation is at most \(w<N\), no projected step is zero as a pair. The normalized operator can have repeated increments with their induced weights; a proper coloring has zero monochromatic measure in any case.

## 2. Character calculation and exact cancellation

The continuous characters of the compact additive group \(\mathcal O^2\) are products \(\chi(x)\psi(y)\) of additive characters of \(\mathcal O\). Let \(c,d\) be their conductor exponents: \(c(\chi)\) is the least nonnegative integer such that \(\chi\) is trivial on \(\pi^c\mathcal O\), and similarly for \(d\). Trivial characters have exponent zero. These exponents are finite: by continuity a small compact open subgroup has image in an arc of the circle that contains no nontrivial subgroup, hence lies in the kernel.

The eigenvalue of \(\chi\otimes\psi\) is \(\frac1m\sum_{j\in J'} I_j\), where
\[
 I_j=\int_{\mathcal O^*}\chi(\pi^j a)\psi(\pi^{w-j}a^{-1})\,da .
\]
Here \(da\) is normalized Haar measure on the unit group, equivalently normalized restriction of additive Haar measure to the units. The two coincide because multiplication by any unit preserves additive Haar measure and preserves that set. Negating \(a\) conjugates the integrand pointwise, and preserves measure, hence \(I_j\) is real.

For this \(j\), put
\[
 r=c-j,\qquad s=d-(w-j),\qquad M=\max(r,s).
\]
In particular \(r+s=c+d-w\) is independent of \(j\).

**(a) Shallow offsets.** If \(M\le0\), the two characters in the integrand are both trivial, so \(I_j=1\). If \(r=1,s\le0\), the first character is a nontrivial additive character on \(k\), lifted through reduction, while the second is trivial; its average over \(k^*\) is \(-1/(q-1)\). The case \(s=1,r\le0\) is identical by inversion. If \(r=s=1\), both factors are nontrivial residue characters. Every nontrivial additive character of \(k\) is \(x\mapsto\theta(\xi x)\) for \(\xi\in k^*\); this follows because multiplication by \(\xi\) gives \(q-1\) distinct nontrivial characters, all of them. Reparametrize \(a\mapsto \xi a\) on \(k^*\) to see that \(I_j\) is one of the sums defining \(\kappa_q\). Therefore \(I_j\ge-\kappa_q\) in this case.

**(b) Unequal deep offsets.** Assume \(M\ge2\) and \(r\ne s\). Suppose first \(r=M>s\). For \(t\in\mathcal O\), replacing \(a\) by \(a+\pi^{M-1}t\) preserves both its unit coset and normalized unit measure. The first factor changes by the nontrivial residue character
\[
 \chi(\pi^{j+M-1}t)=\chi(\pi^{c-1}t),
\]
while the second factor does not change: the inverse difference is divisible by \(\pi^{M-1}\), and \(s\le M-1\). Average the shifted integrals over lifts of all \(t\in k\). The character averages to zero, so \(I_j=0\). The reverse case follows by inversion \(a\mapsto a^{-1}\), which preserves the measure. No unramified extension hypothesis is used.

**(c) Equal deep offsets.** Assume \(r=s=M\ge2\). On each residue class \(\bar a\in k^*\), the same shifts by \(\pi^{M-1}\tilde t\) remain in this class. Since \(2M-2\ge M\), the expansion
\[
 (a+\pi^{M-1}\tilde t)^{-1}
 \equiv a^{-1}-a^{-2}\pi^{M-1}\tilde t\pmod{\pi^M\mathcal O}
\]
is valid, including at residue characteristic two. The first- and second-factor conductor characters on the top residue are nontrivial. Express them as \(\theta(\xi\bar t)\) and \(\theta(\zeta\bar t)\) for \(\xi,\zeta\in k^*\). The phase change in the integrand on that class is
\[
 \theta\big((\xi-\zeta\bar a^{-2})\,t\big).
\]
Thus the average over the shifts \(t\in k\) cancels the contribution of every class except those satisfying
\[
 \bar a^2=\zeta/\xi .
\]
There are at most two such classes (at most one in characteristic two). Each class carries \(1/(q-1)\) of the normalized measure, and its integrand has absolute value one. Hence
\[
 |I_j|\le\frac{2}{q-1}.                                           \tag{2}
\]
This is an elementary stationary-residue estimate, not an appeal to a deeper Kloosterman bound.

**Summation.** If \(c+d-w\ge3\), every \(j\) has \(M\ge2\), and all terms except at most one vanish by (b). The only possible exceptional \(j\) has \(r=s\), and its contribution is bounded by (2). If the constant sum equals 2, then the only nonzero term possible is \(r=s=1\) and it is bounded below by \(-\kappa_q\). If it is at most 1, every deep term vanishes; all remaining terms are 1 except at most two shallow boundary terms, each equal to \(-1/(q-1)\). In every case the whole sum is at least \(-C_q\). This proves the spectral lower bound for **any** selected subset of integers, equally weighted, without treating gaps as included terms.

Orthogonality/completeness of continuous characters in \(L^2\) of a compact abelian group now gives the lower bound on the whole self-adjoint operator. Alternatively one may first work in all finite quotients and then take the dense union of finite-level locally constant functions in \(L^2\); the eigenvalues computed there are exactly these same integrals with the corresponding conductor characters.

## 3. Attainment and genuine finite quotients

For an additive character of any prescribed conductor \(c\ge1\) with a specified nontrivial character on \(\pi^{c-1}\mathcal O/\pi^c\mathcal O\), existence follows by extending the latter from that subgroup to the finite abelian group \(\mathcal O/\pi^c\mathcal O\). Such extension is elementary: adjoin generators one at a time and choose a root on the circle compatible with their least positive multiple already in the subgroup. Thus the assigned character exists, is trivial on \(\pi^c\mathcal O\), and is nontrivial on the previous subgroup.

If \(m\ge2\), take consecutive levels \(j_1<j_2\) **in the ordered menu \(J'\)**, with no selected level between them. Choose characters of conductors
\[
 c=j_1+1,\qquad d=w-j_2+1.
\]
At \(j_1\) one offset is exactly 1 and the other at most zero; the same is true with roles swapped at \(j_2\). Outside \([j_1,j_2]\) the deep offsets are unequal and the term vanishes. Every level strictly between would have both offsets nonpositive, but none is selected. Consequently the eigenvalue is exactly \(-2/((q-1)m)\).

For any one selected \(j\), choose \(c=j+1,d=w-j+1\), and choose the two induced residue characters to realize a parameter attaining the smallest normalized sum defining \(\kappa_q\). This is possible by the character extension just proved. The selected level has \(r=s=1\) and contributes \(-\kappa_q\); every other selected level has unequal deep offsets and vanishes. The eigenvalue is exactly \(-\kappa_q/m\).

Taking the smaller of these values attains \(-C_q/m\). All the chosen conductors are at most \(w+1\), so the same attaining characters exist on every quotient of depth \(N\ge w+1\); all other characters of those quotients are also continuous characters already bounded in §2. This proves the equality for the continuous compact graph and every stated genuine finite quotient. For \(m=1\) the lower bound still holds; this argument for equality is not asserted.

## 4. Monochromatic probability consequences

If \(f\) is a measurable hue indicator with mean \(\alpha\), write \(f=\alpha+g\), \(\int g=0\). The constant eigenvalue is one. By the bound,
\[
 \langle f,Tf\rangle\ge\alpha^2-\frac{C_q}{m}\alpha(1-\alpha).
\]
Sum over the \(h\) hue indicators with means \(\alpha_i\). For a coloring, \(\sum_i\alpha_i=1\) and \(\sum_i\alpha_i^2\ge 1/h\). The resulting edge-conflict probability is at least
\[
 \left(1+\frac{C_q}{m}\right)\frac1h-\frac{C_q}{m}
 =\frac{m-C_q(h-1)}{hm}.
\]
If the right side is negative it is only a trivial bound; when positive it certifies non-properness. This proof uses only the normalized Haar measure on the compact subgroup \(\mathcal O^2\) of the rescaled coordinate space. The restriction of any entire local Borel coloring to this subgroup is measurable, and the edge distribution used is supported on actual allowed edges inside it. The finite quotient proof uses the same computation with counting probability.

### Explicit small residue fields for six colors

The integer-only companion verifier checks the following upper and lower bounds for \(C_q\). All bounds are rigorous (the upper column is what suffices for conflict lower bounds). Except at \(q=2\), the two columns are not claimed to be the exact constant, which is given by the defining finite sum. The final column is the first integer \(m\) for which **this spectral bound** forces nonzero conflict for six colors. It does not assert that the smaller menus are six-colorable.

| Residue order \(q\) | Lower bound \(C_q\) | Upper bound \(C_q\) | First \(m\) spectrally excluded |
|:---:|:---:|:---:|:---:|
| 2 | 2 | 2 | 11 |
| 5 | 4/5 | 81/100 | 5 |
| 9 | 2/5 | 1/2 | 3 |
| 13 | 2/5 | 402/1000 | 3 |
| 17 | 2/5 | 498/1000 | 3 |
| 25 | 1/5 | 322/1000 | 2 |
| 29 | 1/5 | 340/1000 | 2 |
| 49 | 1/5 | 243/1000 | 2 |

For example two distinct levels at a split-residue-\(\mathbb F_{25}\) place already imply a six-hue conflict probability at least \((2-5\cdot0.322)/(12)=0.0325\) under the above local edge distribution. The positive single-level five-color word in the earlier manuscript therefore cannot extend to **all** local unit increments at two levels by any measurable local rule. At residue \(\mathbb F_9\), the single-level three-color construction leaves a genuine two-level six-color window, but the spectrum forbids three. At residue 2 the pair-menu construction handles at most four distinct levels with four colors; local menus of five through ten levels are not decided by this theorem.

For the verifier, use \(\mathbb F_{p^2}=\mathbb F_p[\eta]\) with \(\eta^2=2\) at \(p=3,5\) and \(\eta^2=5\) at \(p=7\); the trace to the prime field is \(2\) times the constant coefficient. At prime residue order the additive character uses the field element directly. All values \(\theta(a+r/a)\) are grouped through their trace and evaluated with rational enclosures for cosine. The script computes a \(\pi\) interval from the elementary Machin identity \(\pi=16\arctan(1/5)-4\arctan(1/239)\) using alternating series, then uses decreasing-tail alternating Taylor bounds for cosine on \([0,\pi]\), with outward integer rounding on scale \(10^{30}\). The total exact residue summands checked are 4,145, with no reliance on floating point. The two-sided comparisons also certify that each preceding positive integer \(m\) is **not excluded by this particular spectral threshold**, not that a proper coloring exists.

## 5. Consequence for field-coordinate constructions and its limitations

Let \(F\subset\mathbb R\) be a real number field and \(v\) a split place of \(L=F(i)\) over \(F\); put \(K=F_v\), \(U=x+\tau y,V=x-\tau y\) for a chosen \(\tau^2=-1\) in \(K\). Consider a color rule on local coordinates that is locally constant on \(K^2\), or in particular one computed from finitely many local residue digits after normalization. If that rule were proper on **all** unit edges in \(F^2\) whose \(j_v\)-levels lie in the selected menu, it would be proper on all local hyperbola edges with that menu.

Here is the density proof, needed because a finite quotient of a countable number-field graph by itself is not an induced subgraph. The field \(F\) is dense in \(K\), and the two-dimensional linear change \((x,y)\mapsto(U,V)\) is invertible over \(K\). The norm-one directions are rationally parametrized by
\[
 u(t)=\frac{1+it}{1-it}\in L,\quad t\in F,\qquad u(t)\overline{u(t)}=1.
\]
Under the split local embedding this becomes \((1+\tau t)/(1-\tau t)\). Every nonzero local \(u\ne-1\) is parametrized by \(t=(u-1)/(\tau(u+1))\), and \(u=-1\) is a limit of the others. Therefore those \(F\)-parametrized directions are dense in the local hyperbola. Each valuation level is open in \(K^*\), so approximate directions can be taken in the very same selected level. The \(F^2\) vertex positions are also dense in the local coordinate space. Given an allowed local pair \((P,Q)\), approximate the first endpoint by \(F^2\) points and its displacement by these norm-one directions in the required level; the approximate second endpoints are then in \(F^2\) and converge to \(Q\). After normalization they may also be kept in the compact subgroup when the local pair lies there, since it is open and the increments are integral. A locally constant rule takes the same labels on sufficiently close approximants and the corresponding limits. This proves the claimed transfer.

It follows that **no single-place finitely-residue-based coloring of all the indicated field edges** (at any fixed residue depth, indeed any locally constant rule on the local coordinates) can be proper with six colors once the menu meets one of the explicit exclusion thresholds. This holds for all real number fields at the corresponding split places, including the two quadratic fields discussed in the companion results. The restriction to local regularity is essential: arbitrary values only on the countable embedded field need not extend to a locally constant or measurable proper rule on the ambient local field. A Borel function proper on a dense countable set is not necessarily proper at other points. We therefore make **no** such transfer for arbitrary Borel functions specified only by their values on that countable set, and no proof here excludes an arbitrary six-coloring of any finite unit graph over the field.

## 6. Attribution and precise relationship to prior work

Bardestani–Mallahi-Karai, *On a generalization of the Hadwiger-Nelson problem*, [arXiv:1507.05300](https://arxiv.org/abs/1507.05300), develop the local-field spectral lower bound and prove that the Borel chromatic number of the full isotropic quadratic graph is infinite. Their Theorem 3.7 (see the [author preprint PDF, pp. 9–12](https://arxiv.org/pdf/1507.05300)) treats the full consecutive band of valuations from \(-T\) to \(T\) in \(\mathbb Q_p\), giving a lower bound \(1+(2T+1)/4\); their Lemmas 3.8–3.11 already use cancellation on \(p\)-adic shells. The spectral strategy and finite coloring relation should be credited to that prior work and their cited spectral predecessors. Iosevich–Murphy–Pakianathan, [arXiv:1405.7657](https://arxiv.org/abs/1405.7657), Theorem 1.6 and §5, also provide finite-ring hyperbola Fourier chromatic antecedents. The exact equal-weight sparse-menu spectral bottom below is the narrower contribution. The present calculation gives an explicit conductor proof for any nonarchimedean residue field, arbitrary selected nonconsecutive integer levels, an exact smallest eigenvalue for the specified uniformly weighted compact operator and every genuine finite quotient of sufficient depth, and the resulting exact-constant conflict threshold. The qualitative infinite-Borel conclusion for unrestricted menus is prior art, not claimed new. This is a restriction on mathematical coloring schemes, not a claim that the whole-plane Hadwiger–Nelson problem is resolved.

## Reproduction

The companion `verify-split-menu-exact-spectral-constants.js` computes only the finite-field constants and exact rational enclosures; the proof of the spectral formula is in §§2–3. It has no external dependencies and uses BigInt rational bounds, including the Machin series. It checks 4,145 residue terms in total. The printed \(\pi\)-interval numerators on scale \(10^{30}\) are 3141592653589793238462643382780 and 3141592653589793238462643383732. Its upper/lower constants and first excluded menu table are those in §4.
