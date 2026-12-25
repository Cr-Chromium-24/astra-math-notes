# All mixed radical planes containing type 3 and a type split at 3 require at least four colors

**Status.** AI-assisted working manuscript, independently cross-checked on 26 December 2026 (Beijing time); not peer reviewed.

**Theorem.** For every positive squarefree integer \(N\equiv2\pmod3\),
\[
               \chi\bigl(\mathbb Q\times
                    (\sqrt3\mathbb Q+\sqrt N\mathbb Q),1\bigr)\ge4.
\]
This is a theorem about ordinary colorings. In fact for any family of distinct positive squarefree radicands containing 3 (vertical sums of finite support), its mixed rational plane is three-colorable if and only if no radicand is \(2\bmod3\), in which case its chromatic number is exactly three. Moreover, if none is \(7\bmod8\), the corresponding mixed rational plane (vertical sums of finite support) has chromatic number **exactly three when no radicand is \(2\bmod3\), and exactly four when at least one is \(2\bmod3\)**. The earlier three- and four-color upper bounds are in Axenovich et al.'s Theorem 2.3; short direct constructions appear in §6.

This generalizes the separate exact \(N=2,d=114\) example. It does not settle \(\chi(\mathbb Q\times\mathbb R)\), nor six-colorability of the entire plane. There is no use of the spectral-rigidity results for general number fields. The only substantial classical number-theoretic existence input is that every ray class contains a degree-one prime of arbitrarily large norm (ray class field theory and Chebotarev), with the elementary class-group finiteness also used. The phase contradiction itself is finite at an exact \(3\)-adic conductor level.

Earlier context: M. Axenovich, J. Choi, M. Lastrina, T. McKay, J. Smith and B. Stanton, *On the chromatic number of subsets of the Euclidean plane*, Graphs Combin. **30** (2014), 71–81, [DOI 10.1007/s00373-012-1249-9](https://doi.org/10.1007/s00373-012-1249-9); [2010 author preprint](https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf#page=2), §2. The 2010 preprint explicitly asked about the relation between the chromatic number of mixed-radical lattices and single-radical ones. The [companion explicit \((2,3)\) theorem](mixed-radical-two-three-exact-four.md) already answers their maximum-single-type inequality negatively. This manuscript proves a structurally broad family of mixed obstructions rather than merely adding a numerical example.

## 1. The band character supplied by a hypothetical ordinary three-coloring

Identify the additive coordinate group with \(A=\mathbb Q^3\), embedded by \((x,b,c)\mapsto(x,b\sqrt N+c\sqrt3)\). Since \(N\ne3\) is squarefree, the two vertical radicals are rationally independent. Each of the two types of unit direction is therefore represented in these coordinates, including their sign variants. If the graph is properly three-colored, the abelian Cayley band-character criterion gives an additive character
\[
\theta(x,b,c)=\theta_0(x)+\theta_N(b)+\theta_3(c)
                 \quad\text{in } \mathbb T=\mathbb R/\mathbb Z
\]
taking every actual unit edge difference into \(\mathcal B=[1/3,2/3]\pmod1\).

This criterion is independently stated as theorem W+ in [Decalion's public project](https://github.com/decalion89/chromatic-number-of-the-plane), and in [Kooshi's RESULTS.md §10](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md); it is proved self-containedly in the [companion exact-four manuscript](mixed-radical-two-three-exact-four.md). Recall the short proof: write each oriented proper edge-color difference as its integer sign \(\pm1\) modulo3. The sum around any commuting four-step closed walk is zero (it is even, in \([-4,4]\), and divisible by3). The sign sum around an arbitrary generator relation is therefore constant after translation by a generator, by summing those square identities. It is a multiple \(3m\) of three with \(m\) congruent to the word length \(\ell\) modulo2. An invariant mean on the generated discrete abelian group gives an average sign \(\mu_s\in[-1,1]\) for each oriented generator; assigning \(\eta_s=1/2+\mu_s/6\) respects all relations, since their sums are \((\ell+m)/2\) modulo1. Thus it extends to an additive circle character on the generated subgroup. Extend to \(A\) by divisibility of the circle group. All \(\eta_s\) lie in \(\mathcal B\). This argument requires no continuity or character assumption on the original coloring.

Every type-3 unit direction \((a,0,c)\) participates in a genuine equilateral triangle in its rational rectangular plane: the 60-degree rotation has coordinates \(((a-3c)/2,0,(a+c)/2)\). The phases of two triangle edges out of the same vertex both lie in \(\mathcal B\) and their difference lies in \(\mathcal B\); hence they must be the distinct endpoints \(1/3,2/3\). In particular the phase of every type-3 unit step is in \(\{1/3,2/3\}\). Negate the whole character if necessary so that the horizontal unit step has
\[
                             \theta_0(1)=1/3.                \tag{1}
\]

## 2. Choose a common split rational prime with precise local unit data

Let \(K=\mathbb Q(\sqrt{-N})\), let \(\nu=\sqrt{-N}\) be its imaginary generator and let a bar denote its nontrivial automorphism. Since \(-N\equiv1\bmod3\), the rational prime 3 splits in \(K\) and the two embeddings into \(\mathbb Q_3\) send \(\nu\) to \(\pm\tau\), where \(\tau\in\mathbb Z_3^\times\) and \(\tau^2=-N\) by Hensel's lemma. They identify the two local integer rings with \(\mathbb Z_3\).

We require a rational prime \(q\ne2,3\), split in both \(K\) and \(\mathbb Q(\sqrt{-3})\), and a principal prime ideal of \(K\) generated by \(\gamma\in\mathcal O_K\) such that
\[
\begin{split}
  \gamma_+&\equiv4\pmod9,\\
  \gamma_-&\equiv1\pmod9,\\
  \gamma&\equiv1\pmod {2\mathcal O_K},\\
  \gamma\bar\gamma&=q.
\end{split}                                                   \tag{2}
\]
Here \(\gamma_+\) and \(\gamma_-\) are its two \(3\)-adic images. To obtain this, choose an integral element \(\gamma_0\) with the first three residues by the Chinese remainder theorem modulo \(9\mathcal O_K\) and \(2\mathcal O_K\); the splitting of 3 identifies the former quotient with \((\mathbb Z/9)^2\). These residues are units modulo 18. Use the ray class of the principal ideal \((\gamma_0)\) modulo \(18\mathcal O_K\). Every ray class contains infinitely many prime ideals of absolute residue degree one: by the ray-class Artin isomorphism and Chebotarev a fixed ray class contains a positive density of prime ideals, and prime ideals of absolute degree greater than one form a density-zero set. Thus choose a degree-one prime in this class, above a rational prime \(q\) not dividing \(6N\). Its being in the same ray class as \((\gamma_0)\) means it equals \((\gamma_0\delta)\) for some \(\delta\in K^*\) congruent to 1 at the specified modulus. Set \(\gamma=\gamma_0\delta\). A generator of an integral ideal is integral, and it has the stated residues. Its positive complex norm equals the ideal norm \(q\). Since \(K\) is imaginary quadratic and \(q\) is unramified, degree one implies split. Moreover \(q\equiv4\cdot1=4\bmod9\), so \(q\equiv1\bmod3\), i.e. \(q\) splits also in \(\mathbb Q(\sqrt{-3})\). This proves (2), including availability for \(N=2\).

For the classical existence theorem, see J. S. Milne, *Class Field Theory*, v4.03 (2020), [author PDF](https://www.jmilne.org/math/CourseNotes/CFT.pdf), Chapter V, Theorem 2.5 (positive Dirichlet density 1/h_m of the prime ideals in each ray class; see also Theorem 3.6 for the Artin ray class isomorphism and Theorem 3.23 for Chebotarev). Prime ideals of residue degree at least two have Dirichlet density zero, because their norm powers are at least the squares of rational primes and the corresponding sum remains bounded as s approaches 1 from above. The positive density argument above is the standard deduction; no GRH or effective estimate on the least prime is used.

Define
\[
          u=\gamma/\bar\gamma=\gamma^2/q=a_1+b_1\nu.
\]
The norm of \(u\) is 1. Its rational coefficients have denominator dividing \(q\). Indeed \(q\gamma/\bar\gamma=\gamma^2\in\mathcal O_K\), so at odd primes the coefficients are integral except possibly \(q\) with denominator at most \(q\); at 2, both \(\gamma\) and \(\bar\gamma\) are units congruent to 1 modulo \(2\mathcal O_{K,2}\), hence their ratio is \(1+2\mathcal O_{K,2}\), whose two rational coefficients in the basis \(1,\nu\) are 2-integral, including when \(\mathcal O_K\) has the half-integral basis. Thus write
\[
               a_1=A/q,\quad b_1=B/q,\qquad A,B\in\mathbb Z. \tag{3}
\]
At \(q\), the two split local valuations of \(u\) are \(+1,-1\). The coefficients satisfy \(a_1=(u+\bar u)/2\), \(b_1=(u-\bar u)/(2\nu)\), and \(q\nmid2N\); the sum or difference of terms of unequal valuations \(-1,+1\) has valuation \(-1\). Consequently \(q\nmid A B\).

At the positive \(\tau\)-embedding at 3 let \(z_u=u_+\). By (2),
\[
                  z_u\equiv4\bmod9,\qquad v_3(z_u-1)=1.
\]
Since \(\bar u_+=z_u^{-1}\equiv7\bmod9\), 
\(b_1=(z_u-z_u^{-1})/(2\tau)\) has \(v_3(b_1)=1\). In particular
\[
                    v_3(B)=1,\qquad B'=B/3\in\mathbb Z,
                                      \quad3\nmid B'.       \tag{4}
\]

## 3. Force the common horizontal character and a vertical kernel

Put \(R_0=\mathbb Z[1/q]\). Because \(q\) splits in \(\mathbb Q(\sqrt{-3})\), use a nonzero power \(\mathfrak q^h\) of either prime over \(q\) that is principal. (Finiteness of the ideal class group suffices.) If \((\alpha)=\mathfrak q^h\), the quotient \(w=\alpha/\bar\alpha\) has norm 1. Its two split \(q\)-adic valuations are \(+h,-h\). For every positive integer \(n\), the trace \(w^n+\bar w^n\) is rational, integral away from \(q\) (the trace of an algebraic integer is integral at other primes), and has valuation \(-hn\) at \(q\). Thus it is \(C_n/q^{hn}\) with \(C_n\in\mathbb Z,\ q\nmid C_n\). Its two summands are actual type-3 unit directions and both of their phases are killed by three by §1. Hence \(3\theta_0(C_n/q^{hn})=0\). Together with \(3\theta_0(1)=0\), Bezout shows \(3\theta_0(1/q^{hn})=0\); multiplying by powers of \(q\) gives the same for every \(1/q^j\). Therefore \(\theta_0|_{R_0}\) is killed by three and (1) determines it uniquely, since \(q\equiv1\bmod3\):
\[
                  \theta_0(a)=(a\bmod3)/3
                         \qquad(a\in R_0).                 \tag{5}
\]
The residue here is in \(\mathbb Z/3\); division by 3 is in the circle group.

Write \(u^n=a_n+b_n\nu\) with \(n\ge1\). Both coordinates belong to \(R_0\). Reducing \(a_n^2+N b_n^2=1\) modulo3 and using \(N\equiv2\bmod3\) gives \(a_n\equiv\pm1\bmod3,\ b_n\equiv0\bmod3\), because the only way the difference of two squares modulo3 equals 1 is \(1-0\). The actual unit steps \((a_n,\pm b_n\sqrt N)\) both have horizontal phase \(1/3\) or \(2/3\). If \(t=\theta_N(b_n)\), then both \(1/3+t\) and \(1/3-t\), or both \(2/3+t\) and \(2/3-t\), must belong to \(\mathcal B\). In either case the two translated arcs intersect only at \(t=0\). Thus
\[
                           \theta_N(b_n)=0\quad(n\ge1).     \tag{6}
\]

These kernels imply more than a single step. The identities for powers of a norm-one element give \(b_n=b_1 P_{n-1}(a_1)\), where \(P_0(t)=1,\ P_1(t)=2t,\ P_{k+1}(t)=2tP_k(t)-P_{k-1}(t)\) are integer polynomials whose leading coefficients are \(2^k\). This follows either by the recurrence for \(u^n-\bar u^n\) using \(u+\bar u=2a_1\), or by direct induction. By (3) the leading term has strictly smaller \(q\)-valuation than all others when evaluated at \(a_1=A/q\), and its numerator is a \(q\)-unit. Therefore
\[
                       b_n=\frac{B D_n}{q^n},
                         \qquad D_n\in\mathbb Z,\ q\nmid D_n.
\]
From (6) both \(B/q\) and \(B D_n/q^n\) are in the kernel; Bezout between \(q^{n-1}\) and \(D_n\) yields \(B/q^n\) in the kernel. Thus
\[
                          \theta_N(BR_0)=0
                         \quad\text{or }\theta_N(3B'R_0)=0. \tag{7}
\]

## 4. Create a split local unit with controlled global denominators

Now use the already-established splitting of 3 in \(K\). Take a generator \(\eta\) of a principal power of one prime above 3 and form \(v_0=\eta/\bar\eta\). It has norm 1, opposite nonzero \(3\)-valuations, and is an algebraic unit at every prime away from 3. It belongs to \(\mathcal O_K[1/3]^\times\). The residue ring \(\mathcal O_K[1/3]/(2B')\) is finite because \(3\nmid2B'\). Its unit group is finite, so take a positive power \(v\) of \(v_0\) congruent to \(1\) modulo \(2B'\mathcal O_K[1/3]\). This retains opposite nonzero valuations at the split primes. It has rational coordinates
\[
            v=a_v+b_v\nu,\quad a_v\in\mathbb Z[1/3],
                           \quad b_v\in B'\mathbb Z[1/3].
\]
Indeed \(v-1=2B'\xi\) for \(\xi\in\mathcal O_K[1/3]\); in either the integral or half-integral basis this proves both claims. In particular there is no reliance on a residue-field denominator calculation at the ramified dyadic place when \(N=2\).

Let \(R'=\mathbb Z[1/(3q)]\). By (3) and (4), \(u\) has its horizontal coordinate in \(R'\) and its vertical coefficient in \(B'R'\); \(v\) and their conjugates also do. The set \(R'+B'R'\nu\) is a subring (use \(\nu^2=-N\in\mathbb Z\)). Thus every \(v^m u^n\) for integers \(m,n\) has norm 1 and coordinates \(a\in R'\), \(b\in B'R'\). These are genuine unit steps in our mixed rational domain, not artificial local tuples.

## 5. Exact band contradiction at a finite split-prime conductor

For \(z\in\mathbb Q_3\) write \([z]_3\in\mathbb T\) for its fractional part: if \(3^kz\in\mathbb Z_3\), take the representative of \(3^kz\bmod3^k\) and divide by \(3^k\). The resulting circle value is independent of the choice of \(k\ge0\); it is additive, and its kernel is \(\mathbb Z_3\).

By (5) \(\theta_0\) kills \(3R_0\). On \(R'\), the map \(a\mapsto[a/3]_3\) has kernel exactly \(3R_0\) and image the Prüfer 3-group (the rationals of 3-power denominator modulo1): indeed \(a/3\in\mathbb Z_3\) iff \(a\in3R_0\). Every character of this quotient is given by a coherent \(3\)-adic coefficient. Explicitly, its value on \(1/3^j\) has denominator dividing \(3^{j+1}\), and the residues of the numerators are compatible upon multiplying by 3. They define \(\alpha\in\mathbb Z_3\) so that the character is \(a\mapsto[\alpha a/3]_3\). Determination on arguments with extra powers of \(q\) follows by the inverse of \(q\) modulo \(3^{j+1}\). By (1), \(\alpha\equiv1\bmod3\).

Similarly \(\tilde\theta(t):=\theta_N(B't)\) on \(R'\) kills \(3R_0\) by (7); let its \(3\)-adic coefficient be \(\beta\in\mathbb Z_3\). Set \(\kappa=\beta/B'\in\mathbb Z_3\) (since \(3\nmid B'\)). For every unit step of §4 the phase is therefore exactly
\[
                     \left[(\alpha a+\kappa b)/3\right]_3. \tag{8}
\]

At the split 3-adic place put \(z=a+\tau b\); its other component is \(z^{-1}=a-\tau b\). Thus the expression in (8) is
\[
       \left[\frac{L z+M z^{-1}}3\right]_3,\qquad
       L=(\alpha+\kappa/\tau)/2,\quad
       M=(\alpha-\kappa/\tau)/2.
\]
Both \(L,M\) are in \(\mathbb Z_3\) and \(L+M=\alpha\) is a unit. At least one of \(L,M\) is a unit. Relabel the two split places, if needed, to arrange \(L\) a unit (this replaces \(z_u\) by its inverse in the local calculation, which still satisfies \(v_3(z_u-1)=1\)). Invert \(v\), if needed, to arrange \(v_3(z_v)=-m\) for an integer \(m\ge1\).

For the directions \(v u^n\) with \(n\ge0\), \(z=z_v z_u^n\) has valuation \(-m\). The term \(M z^{-1}/3\) is integral and contributes zero fractional phase. The other term has representative determined by the residue of
\[
                          L\,3^m z_v\,z_u^n \pmod {3^{m+1}}.
\]
The first factor \(L\,3^m z_v\) is a \(3\)-adic unit. Since \(v_3(z_u-1)=1\), the powers of \(z_u\) generate the entire multiplicative subgroup \(1+3\mathbb Z/3^{m+1}\mathbb Z\). For an elementary verification, if \(z_u=1+3c\) with \(c\) a unit then expanding cubes shows \(v_3(z_u^{3^j}-1)=1+j\) for every \(j\ge0\). Hence it has order precisely \(3^m\) modulo \(3^{m+1}\), which equals the subgroup's size. Varying \(n=0,\ldots,3^m-1\), the displayed residue therefore runs through every unit in one fixed nonzero residue class modulo3. In particular it attains the integer representative \(r=1\) or \(r=2\), whichever is in that class.

At that actual algebraic unit step, (8) gives
\[
                            r/3^{m+1}<1/3,
\]
since \(r\le2\) and \(m\ge1\). This is **outside** the required closed character band. Contradiction. The argument at the chosen conductor is an exact finite residue argument; it does not need passage to an approximate \(3\)-adic limit. It also uses no assumption that the original coloring is additive.

Consequently the stated mixed plane requires at least four colors.

## 6. Matching four-color construction for the larger no-\(7\bmod8\) family

Let \(\mathcal N\) be any set of distinct positive squarefree integers with no \(N\equiv7\bmod8\). Vertices are \((x,\sum_N b_N\sqrt N)\) with rational coordinates and finite-support vertical sums. Every unit edge has at most one nonzero vertical coefficient, because its vertical difference is the square root of a nonnegative rational number, so belongs to a single squarefree radical line; the distinct squarefree radicals are independent over \(\mathbb Q\). (This is the usual multiquadratic basis fact, also used in Axenovich et al.'s §2.) A horizontal step is included separately. For an actual edge of radical \(N\), \(a^2+Nb^2=1\).

If \(N\) is even, the two valuations \(2v_2(a)\), \(1+2v_2(b)\) cannot agree, so both coordinates are 2-integral and \(a\) is odd. For \(N\) odd and a negative valuation, equality of the two valuations is necessary to cancel a negative minimum; normalize both odd terms by \(2^k\) as in the companion proof. If \(N\equiv1,5\bmod8\) the scaled sum is \(2\) or \(6\bmod8\), with \(2\)-valuation 1, contradicting equality to \(2^{2k}\). If \(N\equiv3\bmod8\) the scaled sum is \(4\bmod8\), forcing \(k=1\). The case \(7\bmod8\) was excluded. Therefore all edge coefficients belong to \(\frac12\mathbb Z_{(2)}\), and either \(2a\) is odd or \(a,b\) are 2-integral with \(a+Nb\equiv1\bmod2\). A horizontal edge has \(a=\pm1\).

On each coset of \((\frac12\mathbb Z_{(2)})^{1+|\mathcal N|}\) in the rational coordinate space, subtract a chosen representative, put \(X=2x,\ B_N=2b_N\), and use the four labels
\[
        \left(X\bmod2,\quad
              (X+\sum_N N B_N)\bmod4\ \text{div}\ 2\right).
\]
They are well-defined by reducing 2-integral rationals modulo2 or4 to their standard integer residues. Negative-valuation edge steps toggle the first bit. Integral-valuation edge steps add \(2(a+Nb)\equiv2\bmod4\) to the second residue, so toggle the second bit; the same holds for horizontally directed edges. Different cosets have no unit edge, by the proved step bounds. This proves the upper bound four and agrees with the earlier Axenovich et al. Theorem 2.3 after finite scaling.

If the family contains 3 and a squarefree \(N\equiv2\bmod3\), its induced subdomain from those two types already needs four colors by §§1--5. Under the no-\(7\bmod8\) hypothesis, this gives the stated exact value four.

For the complementary case in the classification, suppose every radicand is 0 or 1 modulo3. When \(3\mid N\), its squarefreeness gives distinct valuations of the two terms in \(a^2+Nb^2=1\), hence \(a,b\) are 3-integral and \(a\equiv\pm1\bmod3\). When \(N\equiv1\bmod3\), the form is anisotropic modulo3, so both coordinates must also be 3-integral (any shared negative minimal valuation would give normalized nonzero squares summing to 2 modulo3, which cannot cancel); exactly one coordinate is nonzero modulo3. In either case \(a+Nb\not\equiv0\bmod3\). Color each translate of the coordinate module of 3-integral finite-support vectors by \((x+\sum_N Nb_N)\bmod3\), after subtracting a coset representative. This is a proper three-coloring, and a horizontal unit step again changes the label. If the family contains 3 an equilateral triangle forces three colors. This three-color construction does not use the no-7-modulo-8 assumption. Thus for arbitrary families containing 3, the absence of a radicand congruent to 2 modulo3 is exactly the criterion for three-colorability; and under the no-7-modulo-8 condition the complementary cases have exact value four.

For families also containing a \(7\bmod8\) radicand the lower bound still applies, but we do not assert an upper bound four for them. The ordinary Euclidean plane and the unrestricted \(\mathbb Q\times\mathbb R\) question remain open by this work.
