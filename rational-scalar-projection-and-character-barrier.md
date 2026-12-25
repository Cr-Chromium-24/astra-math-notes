# Rational scalar projection for quadratic unit-distance graphs, and the one-character measurable construction barrier

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. The rational projection and explicit four-clique in the alternative radical-part quotient below are elementary exact arithmetic. The measurable one-character barrier is a separate conditional application of the external number-field spectral-rigidity results (including the public project's hand derivation of MR+, not independently kernel-checked here) (its precise imported inputs are stated in §4). No six-coloring of the indicated scalar distance graph, no unrestricted quadratic-plane six-coloring, and no seven-chromatic unit-distance graph are claimed. In particular, a homomorphism to a distance graph may introduce extra edges.

## 1. Rational vector and scalar reductions

Let \(d>0\) be a squarefree integer with \(d\equiv3\pmod4\), and \(F=\mathbb Q(\sqrt d)\). Every point of \(F^2\) is uniquely \(P=A+\sqrt d\,B\), with \(A,B\in\mathbb Q^2\). Let \(J\) denote counterclockwise rotation by 90 degrees. The difference \(a+\sqrt d\,b\) of two field points is a unit vector exactly when
\[
 a\cdot b=0,\qquad |a|^2+d|b|^2=1.                    \tag{1}
\]
This follows by equating the rational and irrational coefficients of the squared length.

For a unit edge, \(a=0\) is impossible. Some rational prime \(\ell\equiv3\pmod4\) occurs to exponent one in \(d\), since \(d\) is squarefree and \(d\equiv3\pmod4\). For any rational pair \((x,y)\ne(0,0)\),
\[
 v_\ell(x^2+y^2)=2\min(v_\ell(x),v_\ell(y)).
\]
Indeed after scaling by the minimum valuation, the sum of squares of the resulting integral pair cannot vanish in the residue field when at least one of its entries is a unit, because \(-1\) is nonsquare. Thus \(d(b_1^2+b_2^2)=1\) would have odd valuation on the left and valuation zero on the right. This proves the claim without assuming \(d\) prime.

Since \(a\ne0\), the perpendicular rational vector \(b\) in (1) has the form \(b=sJa\) with \(s\in\mathbb Q\). Conversely every such pair satisfying the length condition gives a field unit vector. Consequently the rational-part map \(P\mapsto A\) is a graph homomorphism to
\[
 \operatorname{Cay}\big(\mathbb Q^2,\ \{a\ne0:
     |a|^2(1+ds^2)=1\text{ for some }s\in\mathbb Q\}\big).       \tag{2}
\]
Every listed step in the target really is the rational part of some field unit vector; however, choices of the radical parts for distinct projected edges need not be compatible. Hence (2) is a sufficient construction target, not an asserted equality of chromatic numbers.

There is a further reduction to a graph on the **rational line**. Suppose \(p\equiv1\pmod4\) is a rational prime with \(d\) a nonzero nonsquare mod \(p\). Choose integers \(u,v\) with \(u^2+v^2=p\), and put \(w=(u,v)\). For every rational \(s\) one has
\[
 v_p(1+ds^2)=2\min(0,v_p(s)).                          \tag{3}
\]
For \(v_p(s)<0\) this follows from unequal summands' valuations, for \(v_p(s)>0\) it is immediate, and for \(v_p(s)=0\) the residue cannot vanish because \(-d\) is nonsquare mod \(p\) (here \(-1\) is square).

Define \(r=v a_1-u a_2,\ h=u a_1+v a_2\). A projected edge cannot have \(r=0\): in that case \(a=t w\) for some nonzero rational \(t\), and \(p t^2(1+d s^2)=1\) contradicts the odd valuation of the left side by (3). The inverse formulas are
\[
 a_1=(v r+u h)/p,\qquad a_2=(-u r+v h)/p,
 \qquad r^2+h^2=p|a|^2 .
\]
It follows that the linear functional \(P\mapsto v A_1-u A_2\) is a loop-free graph homomorphism to the one-dimensional rational distance graph
\[
 G_{d,p}=\operatorname{Cay}(\mathbb Q,D_{d,p}),\qquad
 D_{d,p}=\{\,r\in\mathbb Q:\exists\,h,s\in\mathbb Q,\
            (r^2+h^2)(1+d s^2)=p\,\}.                 \tag{4}
\]
The set is symmetric, excludes zero as proved above, and all its values have absolute value at most \(\sqrt p\). Conversely every \(r\) solving (4) lifts to a unit vector using the displayed inverse formulas and \(b=sJa\). This establishes the exact step set in both directions, though multiple edges may still be incompatible when lifted simultaneously.

The concrete thick field used in the earlier valuation-menu papers has \(d=635087\equiv7\pmod8\), \(d\equiv2\pmod5\). Take \(p=5\), \(w=(1,2)\). In this instance one explicit sufficient target for a six-coloring of \(F^2\) is
\[
 \boxed{\operatorname{Cay}\left(\mathbb Q,\left\{r:\exists h,s\in\mathbb Q,\
 (r^2+h^2)(1+635087 s^2)=5\right\}\right).}
\]
Assuming the externally proved thick-field collapse theorem with its EL and W inputs, six-coloring this rational-line graph would suffice for real-plane six-colorability. The converse is not established.

For clarity, this does not reduce the problem to a finite palette word or an ordinary bounded-distance graph on the real line. Unit vectors in \(F^2\) are dense in the product of the real unit circles at the two real embeddings of \(F\), by the weak approximation detailed in §4. The rational parts are their averages, and averages of two real unit vectors fill the closed unit disk. Hence \(D_{d,p}\) is dense in the interval \([-\sqrt p,\sqrt p]\), in particular it contains nonzero steps converging to zero. No Lebesgue-measurable finite partition of the entire real line can be proper almost everywhere for every one of these shifts: intersect a positive-measure hue with a bounded interval and use continuity in \(L^1\) of translations of its indicator. This observation does not apply to an arbitrary coloring of the countable rational graph. A function on the rationals is Borel in the countable subspace regardless of how it behaves under extension to the real line.

## 2. Why the immediate radical-part fiber product does not work

There is a second natural projection to \(B\), the radical coefficient. Its fibers (fixed \(B\)) are rational unit-distance graphs, hence bipartite, as in the rational-plane argument in *Galois-congruence filter for unit-distance graphs in selected real quadratic fields*. An ordinary three-coloring between the fibers would therefore give six through a product.

For nonzero radical difference \(b\), the exact quotient step criterion, by (1) and \(a=tJb\), is
\[
 |b|^2(t^2+d)=1\quad\text{for some }t\in\mathbb Q.               \tag{5}
\]
Zero radical increments are the within-fiber rational edges, not edges of this quotient graph.

For the fixed \(d=635087\), the quotient in (5) contains a rational square whose sides **and both diagonals** are quotient steps. The exact integers are
\[
 T=1379057,\ S=609359,\ Q=1351,\quad X=253344,\ Y=1731120.
\]
They satisfy
\[
 T^2-2S^2=dQ^2=1159161427487,\qquad
 N=T^2+dQ^2=X^2+Y^2=2(S^2+dQ^2)=3060959636736.
\]
Put \(b=(Q/N)(X,Y)\). Then \(|b|^2=Q^2/N\), and \(b,Jb\) satisfy (5) with \(t=T/Q\), whereas \(b\pm Jb\) satisfy it with \(t=S/Q\) because their squared lengths are \(2Q^2/N\). Thus \(0,b,Jb,b+Jb\) give a \(K_4\) in the radical-part quotient. They are four distinct rational points as \(b\ne0\) and \(Jb\perp b\). All six unordered pairs are covered. The minimal exact replay is:
```js
const d=635087n,T=1379057n,S=609359n,Q=1351n,X=253344n,Y=1731120n;
const N=T*T+d*Q*Q;
if(T*T-2n*S*S!==d*Q*Q ||
   N!==X*X+Y*Y || N!==2n*(S*S+d*Q*Q))
  throw Error('not a quotient K4');
console.log(String(N),String(d*Q*Q));
```
This rules out the naive product of an unrestricted three-color radical quotient with a separate two-color rational fiber coloring. It is not a \(K_4\) in the quadratic unit-distance graph itself: (5) permits independently chosen rational parts for the different quotient edges. More complicated joint choices, or the loop-free scalar projection (4), are not excluded by this certificate.

## 3. A barrier for one-character measurable color constructions

The following theorem concerns additive **characters**, not arbitrary colorings of the rational distance graph (4).

Let \(F\) be a totally real number field, \(L=F(i)\), \(U=\{u\in L:u\bar u=1\}\) its multiplicative unit-direction group, and \(R=\mathbb Z[U]\subset L\) the ring additively generated by \(U\). Equip additive \(R\) with the discrete topology and let \(\widehat R\) be its compact character group. Write an additive character additively as \(\theta:R\to\mathbb T=\mathbb R/\mathbb Z\). The action of \(U\) on these characters is \((v\cdot\theta)(x)=\theta(vx)\).

Assume the structural hypotheses in §4, in particular the externally established invariant-measure rigidity MR+ and a uniform stable-place absolute character bound \(c<1/(k-1)\).

**Theorem.** For \(k\ge2\), there do not exist an additive character \(\theta:R\to\mathbb T\) and a Haar-measurable map \(f:\mathbb T\to\{1,\ldots,k\}\) such that
\[
 f(t)\ne f(t+\theta(u))\quad\text{for Haar-a.e. }t\in\mathbb T,
                    \quad\text{for every }u\in U.              \tag{6}
\]
The null exceptional set can depend on \(u\). For the fixed six-thick field, \(k=6\) satisfies the strict inequality by the verified local bound, so the theorem precludes arbitrary measurable partitions of a *single* character circle with this properness property, not just equal-length bins.

### 3.1 Agreement kernel and its Fourier expansion

Let \(f_j=1_{\{f=j\}}\) and write \(m\) for Haar probability on the circle. Set
\[
 g(t)=\sum_{j=1}^k\int_{\mathbb T} f_j(x) f_j(x+t)\,dm(x).
\]
It is the agreement probability, so \(0\le g\le1,\ g(0)=1\). Translations are continuous in \(L^2(m)\) and each \(f_j\in L^2(m)\), hence \(g\) is continuous. Its Fourier series is
\[
 g(t)=\sum_{n\in\mathbb Z}a_n e^{2\pi int},\qquad
 a_n=\sum_j|\widehat f_j(n)|^2\ge0,\quad
 \sum_n a_n=1,\quad
 a_0=\sum_j m(f^{-1}(j))^2\ge1/k.                    \tag{7}
\]
The coefficients formula follows by Fubini or the \(L^2\) inner product expansion, and Parseval gives \(\sum_n a_n=\sum_j\|f_j\|_2^2=1\). The series is therefore absolutely uniformly convergent and equals the continuous \(g\). In particular it can be averaged term-by-term over arbitrary probability distributions. Condition (6) is exactly \(g(\theta(u))=0\) for every unit direction \(u\).

### 3.2 Torsion-plus-archimedean characters cannot obey (6)

Denote the torsion characters by \(T\) and the characters arising by restriction of continuous additive characters of \(L\otimes_{\mathbb Q}\mathbb R\) by \(\mathcal A\). Take \(\theta=\theta_T+\theta_A\in T+\mathcal A\). If \(n_0\theta_T=0\), it factors through the finite additive quotient \(R/n_0R\), which under \(R=\mathcal O'\) decomposes as a product of residue rings at stable primes. Thus \(\theta_T\) factors through finitely many stable local residue rings. At the totally real archimedean embeddings, \(L\otimes_{\mathbb Q}\mathbb R\cong\mathbb C^{[F:\mathbb Q]}\). The archimedean character is a sum, modulo one, of real linear functionals \(\ell_j(z_j)\). For each embedding choose a unit circle direction \(z_j\) on which \(\ell_j(z_j)=0\) (if the functional is zero any circle point suffices). The chosen product archimedean direction has total phase zero.

Independently sample uniform norm-one residue classes at the finitely many stable places supporting \(\theta_T\). For every integer \(n\), the expected exponential of \(2\pi i n\theta_T\) on this product is \(1\) if the corresponding additive character is trivial; otherwise the expectation factors over the places, some nontrivial local factor has absolute value at most \(c\), and every factor has absolute value at most one. This also covers nonprimitive multiples which reduce to a lower nontrivial conductor, and all conductors possible for the chosen torsion character. The expectations can be complex in this formulation; their real parts are at least \(-c\) in the nontrivial case. From (7),
\[
 \mathbb E g(\theta_T(\text{residue tuple}))
 \ \ge\ a_0-c(1-a_0)
 \ \ge\ \frac{1-c(k-1)}{k}\ >0.                     \tag{8}
\]
Trivial nonzero multiples contribute positively instead of \(-c\), so do not harm the estimate.

Choose a finite tuple with strictly positive agreement. Weak approximation for the norm-one conic gives a genuine \(u\in U\) with precisely these residue classes and archimedean directions arbitrarily close to our chosen zeros. By continuity of \(g\) and of the archimedean character on the archimedean factors, \(g(\theta(u))>0\) for a sufficiently close choice. The all-unit equality in (6) therefore fails.

### 3.3 From general additive characters to this special class

For fixed \(f\), let
\[
 K_f=\{\,\theta\in\widehat R:g(\theta(u))=0\text{ for every }u\in U\,\}.
\]
This is closed in the compact group \(\widehat R\), since evaluation at each fixed \(u\) and \(g\) are continuous. It is \(U\)-invariant: multiplication by any fixed \(v\in U\) permutes \(U\). If nonempty, it supports a \(U\)-invariant probability measure \(\nu\) by amenability of the abelian group \(U\), for example by applying the Markov–Kakutani common fixed-point theorem to the commuting pushforwards on the compact convex set of probability measures on \(K_f\). Regard \(\nu\) as an invariant probability on \(\widehat R\). By §3.2, \(K_f\cap(T+\mathcal A)=\varnothing\), so \(\nu\) gives zero mass to \(T+\mathcal A\). Imported MR+ implies \(\nu\) must be Haar probability on \(\widehat R\).

This is impossible. Evaluation at \(1\in R\) is a surjective homomorphism \(\widehat R\to\mathbb T\): restriction to the embedded subgroup \(\mathbb Z\cdot1\) is surjective because characters of a subgroup of a discrete abelian group extend to the whole group (equivalently Pontryagin duality). Hence pushforward of Haar is uniform on the circle. Since \(1\in U\) and \(g(0)=1\), continuity supplies an open neighborhood of phase zero on which \(g>0\); its inverse image has strictly positive Haar measure and is disjoint from \(K_f\). Contradiction. This proves the theorem.

### 3.4 Equal-bin, finite image, and sample-only distinctions

In particular no additive character has
\[
 \operatorname{dist}_{\mathbb T}(\theta(u),0)\ge1/k
 \quad\text{for every }u\in U,                       \tag{9}
\]
since (9) would make the \(k\) equal half-open bins of the circle a pointwise proper construction as in (6). One can also prove (9) directly with the triangular positive-definite kernel
\[
 g_k(t)=\max(0,1-k\,\operatorname{dist}_{\mathbb T}(t,0)).
\]
For \(k\ge2\) it is \(k\) times the autocorrelation of the indicator of a circular arc of length \(1/k\), so its Fourier coefficients are nonnegative, sum to \(1\), and its constant coefficient is \(1/k\). It vanishes for phases of distance at least \(1/k\). Applying (8) and the same closed-set argument yields the identical contradiction. Thus the full measurable-partition theorem is strictly more general than the equal-bin argument.

For finite image \(H=\theta(R)\) of order \(m\), even an arbitrary coloring \(F_H:H\to\{1,\ldots,k\}\) that is pointwise proper for all shifts \(\theta(u)\) is excluded. Identify \(H=\{0,1/m,\ldots,(m-1)/m\}\subset\mathbb T\) and extend to a Haar-measurable function constant on each half-open bin \([j/m,(j+1)/m)\), with value \(F_H(j/m)\). Translation by any member of \(H\) permutes these bins cyclically, so the extension would satisfy (6).

If the image is infinite, it is dense in the circle. A finite equal-bin or finite interval-union rule, when defined on this image, is proper on the image only if all its agreements on the full circle have measure zero: any positive-measure overlap between its interval cells contains an open interval, which the image intersects. Thus those rules cannot evade the theorem by being applied only to the dense image. More generally the same implication holds for partitions where the interiors of the cells have full measure in the cells (up to null boundary sets). It does **not** hold for an arbitrary measurable partition defined by freely modifying values on the countable dense image; these sampled values may be unrelated to the full-circle Haar agreement. We therefore claim only (6), not a universal obstruction on arbitrary colorings of a dense cyclic or rational graph.

For the scalar graph (4), any attempted coloring by a single additive character of \(\mathbb Q\) followed by such a measurable full-circle proper rule restricts to a character of \(R\) via the rational linear projection of §1. It cannot give a six-coloring of the field by the theorem. The general ordinary chromatic number of \(G_{d,p}\) remains undetermined. The proof also does not exclude higher-dimensional torus factors: more than one independent archimedean linear functional on the same circle need not have a simultaneous unit-circle zero, which is exactly the feature used in §3.2.

## 4. Imported structural hypotheses, provenance, and the fixed-field application

For the one-character barrier we import, and do not claim to reprove, the following results from the external project [*Hadwiger–Nelson in Lean 4*](https://github.com/kooshi/hadwiger-nelson):

1. Under the absence of ramified stable dyadic places, \(R=\mathbb Z[U]=\mathcal O'\), where \(\mathcal O'\) is the ring of elements integral at every stable (conjugation-fixed) finite prime of \(L\). Its finite additive quotients decompose as products of stable-prime residue-ring quotients. This is the equality called I-C' in [FS103-V2-verification.md, §2.3, Steps 0–1](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS103-V2-verification.md), with the finite quotient calculation in L1(a). A ramified stable dyadic place would have bound \(c\ge1\) already at its first residue level, so it is absent in the concrete six-thick family used here.
2. In this \(R=\mathcal O'\) setting, **MR+** as formulated and derived in [FS131-EN1-derivation.md, §4.1](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS131-EN1-derivation.md): every finite positive \(U\)-invariant Borel measure on \(\widehat R\) giving zero mass to \(T+\mathcal A\) is a nonnegative multiple of Haar. Here \(T\) and \(\mathcal A\) are exactly the torsion and archimedean characters described above. This set is \(U\)-stable and Borel (torsion characters are countable since \(R/nR\) is finite for each \(n\), the archimedean character image is \(\sigma\)-compact, so their sum is \(\sigma\)-compact). The source derives MR+ by a positive-entropy rigidity decomposition and its zero-entropy supporting-set result. Positivity of the measure is essential, and the invariant probability in §3.3 is positive. The deep external input is the positive-entropy measure rigidity theorem of Einsiedler and Lindenstrauss, [*Rigidity properties for commuting automorphisms on tori and solenoids*](https://arxiv.org/abs/2101.11120) (2021 preprint; 2022 publication), Theorems 1.2–1.3. The project explicitly corrects an overly weak total-irreducibility hypothesis for finitely generated subactions, using an element with all powers generating \(L\) as in [FS100-X02D-derivation.md, §2.2–3](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS100-X02D-derivation.md). We use the resulting MR+ conclusion, not that erroneous earlier hypothesis.
3. Weak approximation for the norm-one conic: the rational parametrization
\[
 t\longmapsto\left(\frac{1-t^2}{1+t^2},\frac{2t}{1+t^2}\right)
\]
with coordinates over \(F\) gives the usual circle \(x^2+y^2=1\), missing only \((-1,0)\) among its affine nonexceptional points. It is dense at all real embeddings and at any finite set of stable local places. At an odd stable prime the associated quadratic extension is nonsplit, so \(1+t^2\ne0\) for \(t\in F_v\), and the missed point is approached by \(t\) tending to infinity. At the real places the same statement holds. Ordinary number-field weak approximation of finitely many parameters then supplies arbitrary simultaneous real circle neighborhoods and stable norm-one residue classes: choose parameters locally by this chart or a nearby chart point when the missed point occurs. Norm-one residue classes at the stable unramified primes lift to local unit directions, because norm-one reduction is surjective by the trace argument recalled below. This is also the project’s L-WA in the cited FS103-V2 proof.
4. The uniform stable-place bound \(c<1/(k-1)\) on all nontrivial characters of additive local residue rings averaged over the uniform norm-one classes at those levels. For \(d=635087\), or the selectable six-thick quadratic family described in *Selectable plane-equivalent quadratic fields with constructive split-valuation menus*, all stable primes are odd unramified in \(L/F\), of base residue size \(q\ge103\). The level-one estimate is \(2\sqrt q/(q+1)\) by the classical Weil Kloosterman bound (W), and the deeper primitive character estimate is \(2/(q+1)\): in the last-level kernel \(1+\pi^{n-1}t\), the trace-zero residues \(t\) average to zero except at at most two norm-one residues where the additive character kills that trace-zero line. Norm-one reduction is onto at each level by surjectivity of the residue trace, so imprimitive characters reduce to their least conductor. These were proved and independently checked in the earlier field-menu theorem except for the explicit classical W input. Taking \(c=2\sqrt{103}/104<1/5\) gives the required strict bound for \(k=6\).

These premises hold for the concrete field with their external EL and W inputs; the external repository reports formal checks of its number-field collapse chain with explicitly declared theorem axioms, but this note does not claim independent Lean replay. The elementary agreement-kernel theorem above uses the stated MR+ input directly, not a claim that the chromatic-number collapse itself rules out character constructions. In particular the external collapse transfers chromatic numbers but does not imply the stronger projector's converse, or the ordinary chromatic number of our auxiliary rational-line graph. Attribution for the invariant-measure input and mixing method belongs to that project. The added result is its application to a closed orbit of one-character measurable circle constructions, using the single real functional's zeros at each archimedean circle.

This manuscript alone does not determine the ordinary chromatic number of the auxiliary scalar graph; the companion rational-part projection obstruction gives a conditional lower bound. No whole-plane six-coloring is established.
