# Large ordinary-chromatic obstruction for the rational-part projection of a quadratic unit graph

**Status and scope.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Conditional on the external number-field invariant-measure result MR+ (its published-theorem EL input) and the classical finite-field Weil Kloosterman bound (W), together with classical ray-class prime existence, we prove an ordinary chromatic lower bound for an *auxiliary* rational distance graph. The proof concerns arbitrary colorings of this auxiliary countable graph, not merely Haar-measurable or character colorings. It does not establish any new chromatic lower bound for the real Euclidean plane or for the original quadratic unit-distance graph, because rational projection introduces edges. In particular the previous sufficient rational-line construction target is too coarse for six; this is a reason for abandoning this particular shortcut, not a proof against arbitrary six-colorability.

## 1. Statement

Let \(d>1\) be a squarefree positive integer with \(d\equiv7\pmod8\), \(F=\mathbb Q(\sqrt d)\), \(L=F(i)\). Write complex conjugation as \(c\), and the automorphism changing \(\sqrt d\) to \(-\sqrt d\) and fixing \(i\) as \(\sigma\). These commute and \(L/\mathbb Q\) is biquadratic Galois. Define
\[
 U=\{u\in L^*:u c(u)=1\},\qquad P(u)=(u+\sigma u)/2\in\mathbb Q(i).
\]
In the rational coordinate notation \(a+\sqrt d\,b\) from *Rational scalar projection for quadratic unit-distance graphs*, \(P(u)\) is the rational vector \(a\), with complex coordinates. The graph of all rational-part projected steps is
\[
 G_A(d)=\operatorname{Cay}(\mathbb Q(i),\,P(U)).
\]
It is loop-free: \(P(u)=0\) would give \(d|b|^2=1\) for a rational vector \(b\), impossible since \(d\equiv3\bmod4\) is squarefree and has a prime divisor \(p\equiv3\bmod4\) of odd valuation. The valuation of a nonzero rational sum of two squares at such a prime is even, by residue-field anisotropy. Every original field unit edge projects to an edge of \(G_A(d)\), but different projected edges may have incompatible lifts.

Let
\[
 B_d=\{p:p\mid d,\ p\equiv3\pmod4\},\qquad
 c_d=\max_{p\in B_d}\frac{2\sqrt p}{p+1}.
\]
The set \(B_d\) is nonempty. It contains precisely the odd ramified rational primes of \(F\) that are inert in \(\mathbb Q(i)\).

**Theorem.** Under the imported spectral-rigidity and Weil inputs explained below, for every integer \(k\ge2\) satisfying
\[
                 c_d<1/(k-1),                        \tag{1}
\]
the graph \(G_A(d)\) cannot be \(k\)-colored.

Consequences:
* For every selectable six-thick quadratic field in the earlier paper *Selectable plane-equivalent quadratic fields*, every prime in \(B_d\) is at least 103. Hence \(c_d\le2\sqrt{103}/104<1/5\), so \(G_A(d)\) is not six-colorable. This includes the selectable fields with prescribed helpful split primes.
* In the concrete case \(d=635087\), a prime congruent to 7 mod 8, condition (1) holds for \(k=399\): the exact strict inequality is
\[
       (d+1)^2-4d\cdot398^2=935483152>0.
\]
Thus \(\boxed{\chi(G_A(635087))\ge400}\).
* The scalar rational-line graph \(G_{d,5}\) of equation (4) in the earlier scalar paper, for \(d=635087\), itself cannot be 399-colored. The homomorphism \(G_A(d)\to G_{d,5}\) established there implies \(\chi(G_{d,5})\ge\chi(G_A(d))\). Section 8 also verifies an elementary finite upper bound \(635087\) for this scalar graph. In particular this one-dimensional projection does not furnish a six-coloring of the field.

Notice that the theorem does not use the previous field-collapse equality \(\chi(F^2)=\chi(\mathbb R^2)\). It applies the MR+ structural result only for the rational base field \(\mathbb Q\), and the obstruction applies only to the enlarged rational-part graph.

## 2. Rational unit ring, bounded dyadic step subset, and group action

Put \(K=\mathbb Q(i)\) and \(U_0=\{v\in K^*:v c(v)=1\}\). Let
\[
 R_0=\mathbb Z[U_0]=\mathbb Z[i][1/p:p\equiv1\pmod4].
                                                               \tag{2}
\]
Here the equality is elementary. Unit directions are integral at every conjugation-fixed prime of \(K\), by their norm-one valuations, including the ramified dyadic prime and all odd inert primes, so the left side is contained in the right. Conversely \(i\) is a unit direction, and for an odd prime \(p=a^2+b^2\equiv1\bmod4\), the direction \(v=(a+bi)/(a-bi)\) has \(v+v^{-1}=2(a^2-b^2)/p\). The numerator is coprime to \(p\), since \(a^2+b^2=p\), \(p\) is odd and neither \(a\) nor \(b\) is divisible by \(p\). Bezout then gives \(1/p\) in the unit ring. The existence of \(a,b\) is the classical sum-of-two-squares theorem for primes \(1\bmod4\). This establishes (2), precisely the equality \(R_0=\mathcal O'_K\) needed by MR+, despite the ramified stable dyadic prime of \(K\). The external source explicitly uses this equality for \(F=\mathbb Q\) in *FS100-X01D-derivation.md*, §2.2.

Choose an integer \(W\ge0\) with
\[
       \frac{2}{2W+1}<\frac1{k-1},
       \qquad M\text{ an integer with }2(M-1)\ge W.             \tag{3}
\]
For instance \(W=k-1\), \(M=1+\lceil W/2\rceil\) always work. For \(d=635087,\ k=399\) we use \(W=398,\ M=200\).

At 2 the field \(F\) has completion \(\mathbb Q_2(i)\): since \(-d\equiv1\bmod8\), it is a square in \(\mathbb Q_2\), and \(\mathbb Q_2(\sqrt d)=\mathbb Q_2(i)\). Thus \(L/F\) splits at this dyadic place. Identify \(K_2=\mathbb Q_2(i)\) and the dyadic completion of \(F\), and choose the local square root \(\tau\in F_2\) of \(-1\) so that one split embedding of \(L\) is \(i\mapsto\tau\). Write a bar for the nonidentity automorphism of \(K_2/\mathbb Q_2\); it restricts on \(F_2\) to \(\sigma\). The two components of a norm-one direction \(u\) are \(z,z^{-1}\) with \(z\in K_2^*\), in the two embeddings \(i\mapsto\pm\tau\). Under this identification the first component of the rational-part projection is
\[
 P_2(u)=A_2(z)=\frac{z+\bar z^{-1}}2.                            \tag{4}
\]
Indeed the \(+\tau\) component of \(\sigma u\) is the bar of the \(-\tau\) component of \(u\), since \(\sigma\) reverses both \(\sqrt d\) and \(\tau\). Rational-part projection lies in the subfield \(K_2\).

Normalize the dyadic valuation by \(v_\pi(\pi)=1\) for \(\pi=1+i\) in \(K_2\); \(v_\pi(2)=2\). Define \(\mathcal U_W\subset U\) to consist of the directions \(u\) which are integral at all primes of \(L\) above **every odd rational prime \(p\equiv3\bmod4\)**, and whose chosen dyadic component \(z\) has \(-W\le v_\pi(z)\le W\). Norm-one then forces unit valuations at all those odd primes. No restriction is placed on denominators over rational split primes \(p\equiv1\bmod4\). This is an actual set of field directions, not arbitrary local tuples.

For \(u\in\mathcal U_W\), its rational part is integral at each odd inert prime of \(K\), since both \(u,\sigma u\) are integral at all places above it and 2 is a unit there. Formula (4) and (3) imply
\[
 v_\pi(2^MP_2(u))=v_\pi(2^{M-1}(z+\bar z^{-1}))
       \ \ge\ 2(M-1)-W\ \ge0.
\]
Consequently
\[
 \mathcal S_W=\{2^M P(u):u\in\mathcal U_W\}\ \subset R_0\setminus\{0\}.
                                                               \tag{5}
\]
It is symmetric, and is preserved by multiplication by every \(v\in U_0\): rational directions \(v\) are units at odd inert and dyadic primes, so \(vu\in\mathcal U_W\), and \(P(vu)=vP(u)\) because \(\sigma v=v\). A proper \(k\)-coloring of the entire auxiliary graph \(G_A(d)\), restricted to vertices \(2^{-M}R_0\) and rescaled by \(2^M\), would give a proper \(k\)-coloring of \(\operatorname{Cay}(R_0,\mathcal S_W)\). This last graph has translation and \(U_0\)-rotation symmetries.

## 3. Spectral measure of an arbitrary coloring and imported MR+ for the rational base field

Assume such a \(k\)-coloring exists. Its translate/rotation orbit closure is a nonempty compact space of proper colorings of \(\operatorname{Cay}(R_0,\mathcal S_W)\), with the discrete hue set and pointwise topology; properness for each pair of vertices is a closed condition. The semidirect product of additive \(R_0\) and multiplicative \(U_0\) is amenable (it is solvable, an extension of two abelian groups). It preserves that space, so it admits an invariant probability measure, by the standard invariant-mean/Følner compactness argument for actions of countable amenable groups on nonempty compact spaces. Equivalently take a stationary random proper coloring \(\gamma\) that is also \(U_0\)-rotation-invariant.

Choose unit simplex vectors \(e_1,\ldots,e_k\) in \(\mathbb R^{k-1}\) with \(e_i\cdot e_j=-1/(k-1)\) for \(i\ne j\). The function
\[
 C(r)=\mathbb E\big[e_{\gamma(0)}\cdot e_{\gamma(r)}\big]\quad(r\in R_0)
\]
is positive definite on the discrete additive group by translation invariance, and \(C(0)=1\). By Herglotz–Bochner there is a positive probability spectral measure \(\lambda\) on its compact dual \(\widehat R_0\) such that
\[
 C(r)=\int_{\widehat R_0}\exp(2\pi i\theta(r))\,d\lambda(\theta).
\]
The measure is \(U_0\)-invariant since the coloring law is, by Fourier uniqueness. For every \(s\in\mathcal S_W\), properness gives the exact normalization
\[
                       C(s)=-1/(k-1).                          \tag{6}
\]

We import **MR+** as a hand-derived consequence of the external project’s cited deep inputs (not an independently replayed Lean theorem for the exact present statement), from the external project [*Hadwiger–Nelson in Lean 4*](https://github.com/kooshi/hadwiger-nelson), [FS131-EN1-derivation.md, §4.1](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS131-EN1-derivation.md), in the base field \(F=\mathbb Q\): when the unit ring equals the ring of integers away from split primes, a finite **positive** invariant measure on its dual that gives zero mass to the sum \(T+\mathcal A\) of the torsion and archimedean character sets is a nonnegative multiple of Haar. It is derived there from the positive-entropy decomposition and the zero-entropy support result EF+, the latter having this precise ring equality as its scope; see [FS100-X01D-derivation.md, §§2.2 and 3.0–3.8](https://github.com/kooshi/hadwiger-nelson/blob/main/plans/FS100-X01D-derivation.md). The external deep measure-rigidity input is Einsiedler–Lindenstrauss, [*Rigidity properties for commuting automorphisms on tori and solenoids*](https://arxiv.org/abs/2101.11120), Theorems 1.2–1.3. We verified (2) directly so no extension of MR+ to an arbitrary localization with additional nonexpanding primes, and no version for signed measures, is assumed. The source reports formal verification of its collapse chain with explicit published-theorem axioms; we do not claim to have independently replayed Lean or reproved the deep rigidity result.

The set \(T+\mathcal A\) in \(\widehat R_0\) is \(U_0\)-invariant and Borel (torsion characters countable by finite quotient decomposition; the archimedean character image of \(\mathbb C\) is \(\sigma\)-compact). The restriction of \(\lambda\) to its complement is a positive invariant measure null on \(T+\mathcal A\), so MR+ makes it Haar multiple. The Fourier coefficients of such a multiple vanish at every nonzero \(r\in R_0\). It follows that \(\mu=\lambda|_{T+\mathcal A}\), of mass at most one, satisfies
\[
       \int\exp(2\pi i\theta(s))\,d\mu(\theta)=-1/(k-1)
                        \quad(s\in\mathcal S_W).                 \tag{7}
\]

### Completion on which these characters are continuous

Use the additive group
\[
 \mathcal G=\mathbb C\times \mathcal O_{K_2}
         \times\prod_{p\equiv3\bmod4}\mathcal O_{K_p},
        \qquad K_p=\mathbb Q_p(i).
\]
The ring \(R_0\) is embedded diagonally. It is dense there: given a real target and finitely many stable residue classes, take a large denominator \(5^n\), a unit at all stable places, choose a Gaussian integer with the requisite multiplied residues by CRT, and adjust it in the resulting fixed Gaussian integer ideal coset to approximate \(5^n\) times the real target within a bounded Euclidean distance. Dividing by \(5^n\) preserves the residue goals and gives arbitrarily small real error.

Every member of \(T+\mathcal A\) extends uniquely to a continuous character of \(\mathcal G\). Archimedean characters do so by definition. A torsion character has finite order, thus factors through \(R_0/nR_0\) for some \(n\), which by (2) is a product of finite quotients of the stable-prime integer rings appearing in \(\mathcal G\), including the ramified dyadic stable prime. It therefore extends as a product of local continuous finite-conductor characters. Density ensures uniqueness for any sum. Define \(C_\mu(w)=\int e^{2\pi i\theta(w)}d\mu(\theta)\) on \(\mathcal G\) using these unique extensions. Evaluation at each \(w\) is measurable in \(\theta\) via a fixed sequence of diagonal elements tending to \(w\); the resulting function in both variables is jointly measurable, e.g. choose measurable nearest-index approximants from a countable dense diagonal set for each accuracy and take the pointwise limit. By dominated convergence \(C_\mu\) is continuous, and (7) extends to every
\[
                   w\in\overline{\mathcal S_W}^{\mathcal G}.   \tag{8}
\]

The key step is to find a probability distribution in (8) whose character averages cannot all be so negative. The dyadic projection is the only place where bounded levels, instead of fixed local zero values, will be used.

## 4. Exact local target choices

We describe actual local norm-one directions \(u\) and their rational-part projections, at the rational primes defining \(\mathcal G\).

### 4.1 Odd inert rational primes not ramifying in \(F\)

Let \(p\equiv3\bmod4,\ p\nmid d\). If \(d\) is a square in \(\mathbb Q_p\), the two \(F\)-places split, and the local \(L\)-algebra is \(K_p\times K_p\); \(\sigma\) swaps these factors and \(c\) conjugates each. The pair \((1,-1)\) is a norm-one direction with \(P(u)=0\), unit at every place above \(p\).

If \(d\) is not a square in \(\mathbb Q_p\), the quadratic \(F_v/\mathbb Q_p\) is unramified inert, and \(K_p/\mathbb Q_p\) is the same abstract unramified quadratic extension. The local \(L\)-algebra is then split over \(F_v\), with \(K_p\) naturally embedded in it by its rational-subfield definition. Choose \(b\in\mathcal O_{K_p}^*\) of norm \(b c(b)=1/d\), which is possible since the norm from an unramified quadratic local extension maps units onto units. This last surjectivity follows from the surjective finite-field norm and successive surjective residue trace corrections. The element \(u=\sqrt d\, b\) is integral at all local places, obeys \(u c(u)=1\), and has \(\sigma u=-u\), so \(P(u)=0\). Both cases thus permit a local projected value zero at every odd inert prime not dividing \(d\), without introducing denominators there.

### 4.2 The finite set of ramified odd inert rational primes

For \(p\in B_d\), \(F_v/\mathbb Q_p\) is ramified quadratic with residue field \(\mathbb F_p\), and \(L_w/F_v\) is unramified quadratic (since \(p\) is odd and \(-1\) is nonsquare in that residue field). It has a single stable \(w\) and local norm-one group in \(\mathcal O_{L_w}^*\). Sample \(u\) from its Haar probability. Its projection \(P(u)\) lies in \(\mathcal O_{K_p}\): conjugation \(\sigma\) is integral, and division by 2 is a local unit. If \(\eta\) is any continuous nontrivial additive character of \(\mathcal O_{K_p}\), then \(\eta\circ 2^M P\) on \(\mathcal O_{L_w}\) is nontrivial: the additive projection \(P\) there is surjective, as it is the identity on the embedded \(\mathcal O_{K_p}\), and \(2^M\) is a unit. Its nontrivial conductor is finite. By the standard unramified stable-place estimate proved in the earlier selectable-field paper (level-one uses the classical W estimate, higher primitive conductor levels use the trace-zero last-layer cancellation), we have
\[
 \left|\mathbb E_u e^{2\pi i \eta(2^M P(u))}\right|
             \le \frac{2\sqrt p}{p+1}.                          \tag{9}
\]
Here \(\eta\) is written additively into \(\mathbb T\). For the trivial character the expectation is one. This proof uses the local norm-one distribution in the original \(L_w/F_v\); it does not assume that its image is uniformly distributed over any specific quotient of \(K_p\). Nontriviality of the pullback is exactly why the bound works.

### 4.3 Dyadic distribution and its exact lower Fourier bound

Choose \(j\) uniformly from the \(m=2W+1\) integers \(-W,\ldots,W\), choose \(a\) uniformly in the compact multiplicative unit group of \(K_2\), and set \(z=\pi^j a\). The local projected step after scaling is (4),
\[
       2^M A_2(z)=2^{M-1}(z+\bar z^{-1})\in\mathcal O_{K_2}.
\]
Every continuous additive character \(\eta\) on \(\mathcal O_{K_2}\) therefore has the bound
\[
  \Re\,\mathbb E_z e^{2\pi i\eta(2^M A_2(z))}
                   \ge-\frac{2}{2W+1}.                         \tag{10}
\]
For transparency here is a short direct proof of the required Fourier lower bound, also a special case of the independently reviewed earlier *Exact spectral bottom of split local unit-product graphs*.

Normalize \(X=\pi^W z,\ Y=\pi^W z^{-1}\); each is integral and \(XY=\pi^{2W}\). Then
\[
 2^M A_2(z)=\alpha X+\beta\bar Y,\quad
 \alpha=2^{M-1}\pi^{-W},\quad \beta=2^{M-1}\bar\pi^{-W}
\]
has integral coefficients by (3). Thus composing \(\eta\) with this additive linear map amounts to a product of additive characters \(\xi_1(X),\xi_2(Y)\) on the two integer rings, in multiplicative phase notation. Each continuous additive character on the compact dyadic integer ring has a finite conductor (its image in the circle is compact totally disconnected, hence finite), with conductor zero for the trivial character. Let \(c_1,c_2\) be their least conductor exponents. Write \(r=j+W\in\{0,\ldots,2W\}\); the local product step is \((X,Y)=(\pi^r a,\pi^{2W-r}a^{-1})\). By shifting conductors, the two character exponents in \(a\) and \(a^{-1}\) have effective levels \(A=c_1-r,\ B=c_2-(2W-r)\), with nonpositive levels interpreted as trivial.

If both are nonpositive the mean is 1. If the levels are unequal and their maximum \(N\ge2\), the mean is zero: average over \(a\) in cosets \(a_0+\pi^{N-1}t\) with \(t\) in the residue field, using
\[
 (a_0+\pi^{N-1}t)^{-1}\equiv
      a_0^{-1}-a_0^{-2}\pi^{N-1}t\pmod{\pi^N}.
\]
The unique dominant character averages a nontrivial additive residue character (unit coefficient also in the inverse case), while the other character is constant on the coset. The last-layer expansion is valid when \(N\ge2\), and the unit Haar measure has equal fibers. If their maximum is 1 and the levels differ, there can be at most two indices \(r\) of this type (\(A=1\) or \(B=1\)), each contributing real part at least \(-1\); the dyadic residue multiplicative group has one element, but no finer bound is needed. Finally equal **positive** levels \(A=B\ge1\) occur at at most one index (one level decreases exactly as the other increases). If this happens, no unequal maximum-1 indices can occur, since moving either way makes at least one level at least 2. The single equal-level term has real part at least \(-1\). Thus in all cases the unnormalized sum of the means over \(r\) has real part at least \(-2\). Divide by \(m\) to get (10). This argument imposes no upper bound on the conductor of the character being tested.

## 5. Global approximation without unwanted denominators

The preceding local choices need not themselves be global field unit vectors. We now prove that they are genuinely approximable by elements of \(\mathcal U_W\), including the bounded dyadic valuation requirement. This is the arithmetic step which permits the use of the rational-base MR+ rather than a speculative extension to localizations with nonexpanding denominator primes.

**Approximation lemma.** Prescribe finitely many local norm-one unit targets at odd rational primes \(p\equiv3\bmod4\) (all components at each such prime), a dyadic norm-one target with \(-W\le v_\pi(z)\le W\), and arbitrary open neighborhoods of norm-one target directions at the two real embeddings of \(F\). There exist \(u\in\mathcal U_W\) approximating all prescribed local targets to any specified finite accuracy and meeting both real neighborhoods. The odd and dyadic denominator support of \(u\) can in fact be limited to the dyadic primes and finitely many primes over rational primes that split completely in \(L\).

Here use the classical existence of prime ideals in every ray class (ray class fields and Chebotarev), principalization by class number, and Kronecker density of independent angles. Details:

**Finite local targets.** At each chosen odd \(p\) we lift the unit norm-one target \(u_{\mathrm{loc}}\) to \(\gamma_{\mathrm{loc}}\) with
\(\gamma_{\mathrm{loc}}/c(\gamma_{\mathrm{loc}})=u_{\mathrm{loc}}\) and all its local valuations zero. At a relative unramified nonsplit place (the odd stable case) this is Hilbert 90 with a unit representative: \(1+u_{\mathrm{loc}}\) works except for \(u_{\mathrm{loc}}=-1\), when \(i\) works; in the first case, if necessary, divide by an appropriate power of the fixed unramified base uniformizer to obtain a unit without changing the ratio. At a split place pair choose \((u_{\mathrm{loc},+},1)\), using the identification under \(c\), since the other component is its reciprocal. The odd local norm-one targets from §4 are all units, so these cases cover them.

At the dyadic split pair choose \((z,1)\) and multiply both components by a common nonnegative power of 2 if necessary so that both are integral. This does not change the norm-one ratio and gives two prescribed nonnegative local valuations \(a_+,a_-\). Let \(I_0\) be the product of the two dyadic prime ideals of \(L\) to these exponents (only they may be nonzero).

Choose a global integer \(\gamma_0\in\mathcal O_L\) approximating these finitely many local integral \(\gamma_{\mathrm{loc}}\) to sufficiently high absolute precision by CRT at all specified primes of \(L\). Include **both** members of every split pair, all the dyadic primes, and all conjugate places at the relevant rational primes. Take precision beyond their prescribed valuations, so the dyadic valuations are exactly \(a_\pm\) and all other specified valuations zero. Require \(\gamma_0\ne0\), which is possible within the CRT coset. Let \(\mathfrak m\) be a finite modulus supported at this set of primes, with sufficiently large exponents to ensure that any \(\delta\equiv1\bmod\mathfrak m\) preserves the local unit ratios and the dyadic valuations of \(\gamma_0\) to the requested precision. Such exponents exist by continuity of multiplication, \(c\), and inversion at the nonzero local targets. There is no real positivity component to this ray modulus since \(L\) is totally imaginary.

The integral ideal
\[
 J=(\gamma_0)I_0^{-1}
\]
is coprime to \(\mathfrak m\), because precisely the valuations at its modulus primes were removed by \(I_0\). Choose a prime ideal \(\mathfrak P\) in the ray class of \(J\), away from the primes of \(\mathfrak m\) and from ramified rational primes, and of absolute residue degree **one**. Indeed every ray class has positive density of prime ideals by ray-class prime existence, whereas prime ideals of degree at least two over \(\mathbb Q\) have count \(O([L:\mathbb Q]\sqrt X)\) up to norm \(X\), negligible compared to the positive-density prime-ideal count of order \(X/\log X\). This justifies the degree-one choice, not merely a prime of \(L\) of unspecified rational degree. As \(L/\mathbb Q\) is Galois, this unramified degree-one prime lies over a rational prime splitting completely in \(L\), and hence congruent to 1 modulo 4.

By ray-class equivalence,
\[
   \mathfrak P J^{-1}=(\delta),\qquad \delta\equiv1\bmod\mathfrak m .
\]
Therefore \(\gamma=\delta\gamma_0\) has principal ideal \(I_0\mathfrak P\) and is an algebraic integer (all its finite valuations are nonnegative). It has the required local valuations and approximations. The actual algebraic direction \(u_0=\gamma/c(\gamma)\in U\) matches the prescribed local unit data to the requested precision, has dyadic \(v_\pi(z)\) exactly the prescribed integer between \(-W\) and \(W\), and has no denominators at any other odd rational prime \(p\equiv3\bmod4\), since the ideal support of \(\gamma\) is only dyadic or above the completely split rational prime. This solves the unrestricted-denominator obstacle.

**Archimedean adjustment.** Separately choose another unramified rational prime splitting completely in \(L\), outside all targeted rational primes and the newly chosen \(\mathfrak P\)-prime. Such primes exist by Chebotarev. For one prime ideal \(\mathfrak Q\) above it, let \((\zeta)=\mathfrak Q^{h_L}\) with \(h_L\) the class number of \(L\). Put \(w=\zeta/c(\zeta)\). Its ideal support is at \(\mathfrak Q,c\mathfrak Q\); that of \(\sigma w\) is at \(\sigma\mathfrak Q,c\sigma\mathfrak Q\). These four distinct primes follow from complete splitting in the biquadratic Galois extension. The relation \(w^a(\sigma w)^b=1\) with integers \(a,b\) thus forces \(a=0\) by valuation at \(\mathfrak Q\), and \(b=0\) by valuation at \(\sigma\mathfrak Q\).

At the two embeddings of \(F\) the directions \(w,\sigma w\) are complex numbers of modulus 1. Their pair therefore has dense powers in \(S^1\times S^1\) by Kronecker's theorem (the displayed absence of a nontrivial integer character relation is exactly its hypothesis). Since \(w\) is a unit at every prescribed finite place, a single positive power \(w^E\) is congruent to 1 in all the finitely many finite residue unit groups at the precisions necessary to preserve the previously attained local data. Choose \(E\) a common multiple of these finite orders. The powers of \((w^E,(\sigma w)^E)\) remain dense by the same independence. Consequently \(u=u_0w^{En}\), for a suitable integer \(n\), is arbitrarily close to the two specified real directions independently and retains all finite targets and bounded dyadic valuation. All new denominator primes lie above a completely split rational prime and so introduce no forbidden odd inert denominators. This proves the approximation lemma.

It is important that the local targets at odd inert primes here are norm-one **units**, rather than arbitrary local norm-one elements with unbounded denominator: the entire purpose is to keep all actual rational parts in a fixed scaling of \(R_0\). At the dyadic pair we deliberately allowed bounded denominators of \(z\), controlling them as above by the ideal \(I_0\).

## 6. Probability distribution supported on the actual projected-step closure

In the completion \(\mathcal G\) choose the following probability distribution \(\nu\) on tuples:

* the archimedean coordinate is zero;
* at the dyadic stable factor, use \(2^M A_2(z)\) from the bounded valuation distribution of §4.3;
* independently at every \(p\in B_d\), use \(2^M P(u_{\mathrm{loc}})\) from the stable norm-one Haar distribution of §4.2;
* all other odd inert rational prime coordinates are zero.

Only finitely many factors are random; product measure and all the projected local maps are Borel. Every such tuple belongs to \(\overline{\mathcal S_W}^{\mathcal G}\) (and hence the probability distribution is supported there). To see this, a basic neighborhood of a tuple requires approximating the archimedean coordinate and only finitely many stable local coordinates. At a chosen odd stable prime not in \(B_d\), use the zero-producing local norm-one unit constructed in §4.1; at a chosen prime in \(B_d\) use a local norm-one unit giving the specified tuple value, and at 2 the chosen bounded-valuation \(z\) giving the tuple value. If a coordinate is not specified one can omit its condition, and choose \(z=1\) when the dyadic value is irrelevant. At the real places choose norm-one directions \(1,-1\) at the two embeddings, whose rational average is zero. The approximation lemma realizes these finite choices to arbitrary accuracy by an actual \(u\in\mathcal U_W\). The maps \(P\), scalar multiplication by \(2^M\), and their local versions are continuous, so the projected step \(2^M P(u)\in\mathcal S_W\) meets the neighborhood. This proves the closure claim.

In particular the tuple with archimedean coordinate zero used here is not asserted to be a global nonzero unit-vector rational part equal to zero. It is approached only in the specified completion, with the required other local coordinates. Neither an exact zero unit step nor a false graph loop is introduced.

## 7. The contradiction

Take any \(\theta\in T+\mathcal A\subset\widehat R_0\) with its continuous extension to \(\mathcal G\). Its archimedean part has phase zero at the \(\nu\)-targets. Its torsion part factors into finitely many stable local additive characters, because the torsion finite quotient of \(R_0\) has the CRT decomposition noted in §3. All odd stable factors outside \(B_d\) have value zero and hence phase one. At the dyadic factor the expectation is bounded below in real part by (10). At each \(p\in B_d\), if its local character is nontrivial, its expectation has absolute value at most \(2\sqrt p/(p+1)\) by (9), and otherwise is one.

The factors in \(\nu\) are independent. If at least one \(B_d\)-factor character is nontrivial, the entire expected total phase has absolute value at most \(c_d\), since every other factor has absolute value at most one. If all those characters are trivial, only the dyadic factor can contribute a phase other than one, and (10) applies. Thus in all cases
\[
 \Re\int_{\mathcal G} e^{2\pi i\theta(w)}\,d\nu(w)
       \ \ge\ -c',\qquad c'=\max\{c_d,\ 2/(2W+1)\}<1/(k-1).
\]
Integrate this pointwise bound with respect to the positive measure \(\mu\) from §3, of mass at most one; joint measurability and boundedness permit Fubini. By (7)–(8) and §6 the left hand integration in the opposite order is exactly \(-1/(k-1)\), because \(C_\mu\) is identically that value on the closure supporting \(\nu\). Therefore
\[
 -\frac1{k-1}
  =\Re\int C_\mu(w)\,d\nu(w)
  \ \ge -c'\,\mu(\widehat R_0)
  \ \ge -c'\ >-\frac1{k-1},
\]
a contradiction. This concludes the theorem for ordinary colorings of the auxiliary graph.

Although the method resembles the earlier number-field collapse's invariant spectral argument, the new ingredient is to use the much smaller rational unit ring, approximate bounded-dyadic rational parts by genuine quadratic directions with carefully controlled global denominators, and use zero archimedean and nonramified inert projected coordinates. It avoids assuming any unproved extension of MR+ to arbitrary extra, nonexpanding places of a rational-part localization.

## 8. Numerical bound and finite scalar upper bound

For the fixed \(d=635087\), it is prime, \(d\equiv7\bmod8\), and \(d\equiv2\bmod5\). With \(k=399,\ W=398,\ M=200\), the inequalities (1) and (3) are strict:
\[
 (d+1)^2-4d(k-1)^2=935483152>0,\qquad
        2\cdot398=796<797=2W+1,\qquad 2(M-1)=398 .
\]
The lower bound therefore is 400 on \(G_A(d)\) and, by the homomorphism, on \(G_{d,5}\).

There is also a simple upper bound \(d\) on the scalar target itself in this case. For every allowed rational-part step \(a\), \(|a|^2(1+d s^2)=1\) for rational \(s\). At the prime \(d\equiv3\bmod4\), if \(v_d(s)<0\), then \(v_d(1+d s^2)=1+2v_d(s)\) is odd, contradicting the even valuation of the sum of two rational squares \(|a|^2\). Hence \(s\) is \(d\)-adically integral, \(|a|^2\equiv1\bmod d\), and the two rational coordinates of \(a\) are integral at \(d\), again by anisotropy. For the scalar step \(r=2a_1-a_2\), \(h=a_1+2a_2\), this gives \(r^2+h^2\equiv5\bmod d\). The class 5 is a nonsquare mod \(d\), by quadratic reciprocity since \(d\equiv2\bmod5\) (also verified by Euler's criterion below). Thus \(r\) is nonzero modulo \(d\). For every rational vertex choose a representative of its additive coset modulo \(\mathbb Z_d\) and use the residue mod \(d\) after subtracting that representative as its hue. Integral increments preserve the coset and every allowed increment changes its residue. This is a pointwise proper \(d\)-coloring of the scalar graph, giving
\[
          400\ \le\ \chi(G_{635087,5})\ \le\ 635087 ,
\]
where only the lower bound imports the deep measure-rigidity and W statements.

Minimal integer replay:
```js
const d=635087n,k=399n,W=398n,M=200n;
for(let p=2n;p*p<=d;p++) if(d%p===0n) throw Error('not prime');
if(d%8n!==7n || d%5n!==2n)throw Error('radicand');
const margin=(d+1n)**2n-4n*d*(k-1n)**2n;
if(margin!==935483152n || !(margin>0n))throw Error('Weil');
if(!(2n*(k-1n)<2n*W+1n) || !(2n*(M-1n)>=W))throw Error('dyadic');
let e=(d-1n)/2n,b=5n,r=1n;
while(e){if(e&1n)r=r*b%d;b=b*b%d;e >>= 1n;}
if(r!==d-1n)throw Error('5 square');
console.log(String(margin),String(r));
```

The earlier scalar homomorphism was a sufficient *candidate construction reduction*; the present theorem closes it as a six-color approach for these fields, precisely because of the extra edges introduced by projection. No conclusion about ordinary chromatic number of the original plane follows. A successful arithmetic route would have to retain joint rational/radical constraints (or avoid such a projection altogether).

### Classical input and provenance summary

The non-elementary imported inputs are (i) the externally hand-derived MR+ for \(F=\mathbb Q\) with equality (2), as precisely stated/cited in §3; (ii) Weil's finite-field Kloosterman bound for the local stable estimate (9), whose higher conductor argument is in the earlier independently checked field-menu paper; (iii) existence and positive density of primes in each ray class, used in §5, and the elementary class-number principalization and Kronecker density facts explicitly employed there. Herglotz–Bochner, amenable invariant averaging, local norm surjectivity, CRT, and elementary valuation and Fourier arguments are used as standard results and were spelled out where their exact hypotheses are material. No Lean verification of the new proof is claimed, and no actual high-chromatic unit-distance witness in the real plane is produced.
