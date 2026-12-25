# A mixed-radical plane requiring exactly four colors: an explicit answer to the max-single-radical question

**Status and scope.** AI-assisted working manuscript, independently cross-checked on 26 December 2026 (Beijing time); not peer reviewed. We prove
\[
\boxed{\chi\bigl(\mathbb Q\times(\sqrt2\,\mathbb Q+\sqrt3\,\mathbb Q),1\bigr)=4}
\]
and, more concretely,
\[
\boxed{\chi\bigl(\mathbb Z\times(\sqrt2\,\mathbb Z+\sqrt3\,\mathbb Z),114\bigr)=4.}
\]
Here \(\chi(X,d)\) is ordinary graph chromatic number for pairs at Euclidean distance exactly \(d\), without any measurability or periodicity assumption. This gives \(\chi(\mathbb Q\times\mathbb R,1)\ge4\), strengthening the elementary triangle lower bound given in the earlier paper and furnishing a negative answer to its question about bounding a mixed-radical integer lattice by the maximum of its individual radical lattices. It does **not** supply a four- or six-coloring of \(\mathbb Q\times\mathbb R\) itself, and does not decide the ordinary Euclidean plane's chromatic number.

## 1. Context and statement of the earlier question

M. Axenovich, J. Choi, M. Lastrina, T. McKay, J. Smith and B. Stanton, *On the chromatic number of subsets of the Euclidean plane*, Graphs and Combinatorics 30 (2014), 71–81, [DOI 10.1007/s00373-012-1249-9](https://doi.org/10.1007/s00373-012-1249-9), [2010 author preprint](https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf#page=2), §2, ask both whether \(\mathbb Q\times\mathbb R\) needs four colors (or fewer than the entire plane), and, on p. 2 after Theorem 2.1, whether always
\[
\chi(\mathbb Z\times\mathbb Z(N_1,\ldots,N_k),d)
\le \max_{N\in\mathbb N_*}\chi(\mathbb Z\times\mathbb Z(N),d),
\]
where \(\mathbb N_*\) is the set of positive squarefree integers and \(\mathbb Z(N_1,\ldots,N_k)=\sum_i\sqrt{N_i}\mathbb Z\). Theorem 2.3 of that paper proves the upper bound four when no \(N_i\equiv7\bmod8\), so it already upper-bounds our mixed example. The new part here is its matching ordinary lower bound. For clarity, our [companion exact rational-rectangular theorem](rational-affine-plane-exact-three.md) proves \(\chi(\mathbb Q\times\sqrt N\mathbb Q,1)\le3\) for every squarefree \(N\); hence the right side of the earlier displayed question is at most three at **any** \(d\in\mathbb N\), by rescaling. It is exactly three at \(d=114\), since the single radical \(3\) realizes an equilateral triangle at that distance.

A preliminary literature check of this specific mixed-radical question found the above original source but no later resolution. The public number-field project [kooshi/hadwiger-nelson](https://github.com/kooshi/hadwiger-nelson) concerns planes over fields (in particular, its quadratic-field four-color results have **both** coordinates in the quadratic field), not the rational first coordinate with two independently variable radical coefficients here. We did not presume that field result implies this one. The public [decalion89 project](https://github.com/decalion89/chromatic-number-of-the-plane) records the abelian Cayley three-color character criterion used below as [theorem W+ and related formalizations](https://github.com/decalion89/chromatic-number-of-the-plane/blob/main/notes/winding_lemma.md), and Kooshi's [RESULTS.md, §10](https://github.com/kooshi/hadwiger-nelson/blob/main/RESULTS.md) records the general abelian-group formalization; we give a self-contained proof of the necessary general form for completeness, and credit that prior result rather than claiming novelty for the criterion. The supplied calculation is an application of that criterion to a new explicit small menu. This literature check does not establish absolute priority.

## 2. A three-color character criterion, including arbitrary colorings

Let \(A\) be an additive abelian group and \(S\subset A\setminus\{0\}\) be a symmetric set. Write \(\mathbb T=\mathbb R/\mathbb Z\) and \(\mathcal B=[1/3,2/3]\pmod1\). The following is the abelian Cayley band-character criterion (theorem W+ in the external Decalion project).

**Lemma.** If \(\operatorname{Cay}(A,S)\) is properly three-colorable, then there exists an additive character \(\theta:A\to\mathbb T\) such that \(\theta(s)\in\mathcal B\) for all \(s\in S\). Conversely any such character gives a proper three-coloring by the three half-open phase intervals of length \(1/3\).

Proof of necessity: take an arbitrary coloring \(c\) by \(\mathbb Z/3\). Define \(\epsilon_s(x)\in\{-1,1\}\) to be the integer representative of \(c(x+s)-c(x)\pmod3\). Any four-step closed walk has integer sign sum zero: the sum is even, lies in \([-4,4]\), and is divisible by three. In particular this applies to every commuting square involving two translations \(s,t\in S\), even if it has repeated vertices.

First restrict to the subgroup \(A_0=\langle S\rangle\). For a word of generators \(s_1,\ldots,s_\ell\) summing to zero, let \(L(x)=\sum_{j=1}^{\ell}\epsilon_{s_j}(x+\sum_{i<j}s_i)\). Translating the closed walk by one generator \(t\) and summing the commuting-square identities along its edges shows \(L(x+t)=L(x)\): all connecting \(t\)-edges cancel because the walk is closed. Thus \(L\) is constant over \(A_0\). It takes values in \(3\mathbb Z\), and \(L\equiv \ell\bmod2\).

Let \(M\) be a translation-invariant mean on bounded real functions on the discrete abelian group \(A_0\). This standard amenability fact can be proved by considering the compact convex space of finitely additive probability means, with the commuting affine translation actions, and applying the Markov--Kakutani theorem. Put \(\mu_s=M(\epsilon_s)\in[-1,1]\), and
\[
       \eta_s=1/2+\mu_s/6\pmod1\in\mathcal B.
\]
Reversal gives \(\eta_{-s}=-\eta_s\) in \(\mathbb T\). For every generator relation above, invariant averaging gives \(\sum_j\mu_{s_j}=L=3k\), with \(k\equiv\ell\bmod2\); therefore
\[
      \sum_j\eta_{s_j}=(3\ell+L)/6=(\ell+k)/2=0\pmod1.
\]
Consequently the prescribed values respect every integer relation and define a character \(A_0\to\mathbb T\). It extends to \(A\) because \(\mathbb T\) is divisible: if extending from a subgroup \(C\) to \(C+\mathbb Z v\), either there is no positive \(n\) with \(nv\in C\) and one can freely choose the value at \(v\), or for the least such \(n\) choose an \(n\)-th root of the already prescribed value at \(nv\). These extensions are consistent; Zorn's lemma gives an extension to all \(A\).

Conversely, points with phases in the same half-open interval of length \(1/3\) have phase difference of circular distance strictly less than \(1/3\). Such a difference is outside \(\mathcal B\). This proves sufficiency. \(\square\)

A consequence we will use several times: if three unit steps \(s,t,s-t\) are allowed, then both \(\theta(s)\) and \(\theta(t)\) belong to \(\{1/3,2/3\}\). In fact their representatives lie in \([1/3,2/3]\), and their difference has circular distance at least \(1/3\). This is possible only at the two distinct endpoints.

## 3. The explicit mixed-radical menu

It suffices to work with unit distance on the additive group
\[
 A=\{(x,y_2\sqrt2+y_3\sqrt3):x,y_2,y_3\in (1/114)\mathbb Z\}.
\]
Scaling by \(114\) gives the exact integer lattice in the statement. For clarity write a point in coordinates \((x,y_2,y_3)\); these coordinates are unique since \(\sqrt2,\sqrt3\) are rationally independent. An additive character of \(A\) separates into its three additive coordinate characters \(\theta_0,\theta_2,\theta_3\) on \((1/114)\mathbb Z\). We show that the unit generators do not admit any band character. Only the small unit menu explicitly used below is needed, along with its negatives. All its coordinates have denominators dividing \(114\).

Suppose such a character exists. The equilateral triangle with steps \(e=(1,0,0)\), \(t=(1/2,0,1/2)\), and \(e-t=(1/2,0,-1/2)\) gives \(\theta_0(1)\in\{1/3,2/3\}\). Negating the whole character preserves the band. Thus assume
\[
                        \theta_0(1)=1/3.                    \tag{1}
\]

Next use the type-\(3\) step
\[
 w=(13/19,0,8/19), \qquad \bar w=(13/19,0,-8/19).
\]
They are unit steps, because \(13^2+3\cdot8^2=361=19^2\). Each is a side of a genuine equilateral unit triangle whose third vertex is again in \(A\): in the type-\(3\) plane, rotation by \(60^\circ\) maps \((a,b)\) to \(((a-3b)/2,(a+b)/2)\); this preserves unit norm and gives denominators dividing \(38\), and so does the resulting difference from the original vector. By the preceding lemma consequence, \(\theta(w),\theta(\bar w)\in\{1/3,2/3\}\). Therefore
\[
              3\theta_0(26/19)=3\theta(w+\bar w)=0.
\]
Since \(3\theta_0(1)=0\) and \(\gcd(26,19)=1\), the integer Bezout relation between \(26/19\) and \(1\) yields \(3\theta_0(1/19)=0\). Equation (1) and \(19\equiv1\bmod3\) then force
\[
                        \theta_0(1/19)=1/3.                 \tag{2}
\]

Use the type-\(2\) steps
\[
                (-17/19,\ \pm6/19,\ 0).
\]
Their unit norm is exact since \(17^2+2\cdot6^2=361\). Their common horizontal phase is \(-17/3\equiv1/3\pmod1\) by (2). Writing \(T=\theta_2(6/19)\), both \(1/3+T\) and \(1/3-T\) must be in \(\mathcal B\). The first requires \(T\in[0,1/3]\pmod1\), and the second \(T\in[-1/3,0]\pmod1\). The two arcs meet only at zero. Hence
\[
                          \theta_2(6/19)=0.                 \tag{3}
\]

Put \(D=57=3\cdot19\). From (2)--(3), and the fact that all the stated coordinate arguments belong to \((1/114)\mathbb Z\), there must be integers
\[
\begin{split}
 h&\in\{1,4,7\},\qquad \theta_0(1/D)=h/9,\\
 q&\in\{0,\ldots,8\},\qquad \theta_2(2/D)=q/9.
\end{split}                                                 \tag{4}
\]
Indeed \(3\theta_0(1/D)=1/3\); and \(9(2/D)=6/19\), so \(9\theta_2(2/D)=0\).

## 4. Finite contradiction among 27 phase pairs

The following four type-\(2\) steps are genuine Euclidean units, shown by their integer coordinates in the scale \(D=57\):
\[
\begin{array}{c|r|r|r}
 &p&r& p^2+8r^2\\ \hline
 v_-&-19&-19&3249\\
 v_+&-19&19&3249\\
 u v_-&41&14&3249\\
 u v_+&-7&-20&3249
\end{array}
\]
The step with displayed pair \((p,r)\) is \((p/D,2r/D,0)\). The notation comes from multiplying norm-one elements in \(\mathbb Q(\sqrt{-2})\) if desired: \(u=(-17+6\sqrt{-2})/19\) and \(v_\pm=(-1\pm2\sqrt{-2})/3\). The explicit integer squared-norm column, rather than any local approximation, verifies every edge directly. Note \(D^2=3249\).

For all four rows, (4) and the character band condition require
\[
                 hp+qr \pmod9 \ \in\ \{3,4,5,6\}.          \tag{5}
\]
There are only 27 possible \((h,q)\). The first two rows leave exactly five possibilities; the last two both have to pass. Here is a complete small table, with the final two residues listed:
\[
\begin{array}{c|c|c|c}
h&q&41h+14q\bmod9&-7h-20q\bmod9\\ \hline
1&4&7&3\\
1&5&3&1\\
4&0&2&8\\
4&1&7&6\\
4&8&6&1
\end{array}
\]
For \(h=7\) neither \(q\) satisfies both first-row requirements; the five rows above omit no other possibility. Each row fails at least one of the two remaining requirements, since every row contains a residue outside \(\{3,4,5,6\}\). This is a contradiction, and therefore no proper three-coloring exists even of the Cayley graph on \(A\) using only the displayed unit menu, its negatives, and the type-\(3\) equilateral steps specified in §3. The [accompanying exact verifier](verify-mixed-radical-two-three.js) and the [independent replay](independent-mixed-radical-two-three-replay.js) reproduce the norm checks and all 27 cases.

This proof requires no assertion of \(3\)-adic density, no p-adic approximation, and no spectral or measure-rigidity hypothesis.

## 5. Explicit four-coloring (including the full rational rectangle mixture)

We include a short self-contained construction, in addition to the upper bound already appearing in the 2010 source (which also extends to the rational mixture by finite denominator scaling and compactness).

For a unit edge in \(\mathbb Q\times(\sqrt2\mathbb Q+\sqrt3\mathbb Q)\), its differences are \((a,b\sqrt2+c\sqrt3)\) with \(a,b,c\in\mathbb Q\). Squaring shows that the irrational term \(2bc\sqrt6\) must vanish, hence \(bc=0\). Thus the edge either satisfies \(a^2+2b^2=1,\ c=0\), or \(a^2+3c^2=1,\ b=0\). A horizontal unit edge belongs to both cases.

Let \(R=\mathbb Z_{(2)}\) be the rationals with odd denominator and let \(v_2\) denote the usual 2-adic valuation (with \(v_2(0)=+\infty\)). In the type-\(2\) equation the two valuations \(2v_2(a)\) and \(1+2v_2(b)\) have different parity and cannot coincide when both are finite. The valuation of their sum is their minimum. Since it is zero, \(a,b\in R\) and \(a\) is odd in \(R/2R\). For the type-\(3\) equation, if either coordinate has negative valuation, both have the same value \(-k\), \(k\ge1\), and scaling by \(2^k\) gives two odd elements of \(R\). Their squared residues modulo 8 are both 1, so their combination \(a_{\rm scaled}^2+3c_{\rm scaled}^2\equiv4\bmod8\). Since it equals \(2^{2k}\), necessarily \(k=1\). Otherwise \(a,c\in R\), and reducing modulo2 gives \(a+c\equiv1\bmod2\). These arguments also handle a zero coordinate directly.

All unit steps lie in the subgroup \(J=(\frac12 R)^3\) of rational coordinate triples. Distinct cosets of \(J\) therefore have no unit edge; choose a coset representative independently for each and subtract it when coloring a point. On \(J\), let \(X=2x\), \(B=2y_2\), \(C=2y_3\), all in \(R\). Use the four labels
\[
          \bigl(X\bmod2,\ (X+B\cdot2+C)\bmod4\ {\rm div}\ 2\bigr).
                                                               \tag{6}
\]
Here a residue modulo4 means the representative \(0,1,2,3\), and \({\rm div}\ 2\) is integer division. (The term \(2B\) could be omitted for this particular pair of radicals; it is harmless.) For type-\(3\) edges with negative valuation, \(2a\) is odd, so the first bit changes. For the other type-\(3\) edges, \(2a\) is even and the change of \(X+2B+C\) equals \(2(a+c)\equiv2\bmod4\), so its second bit changes. For type-\(2\) edges, \(2a\) is even and the change in that residue equals \(2a+4b\equiv2\bmod4\), since \(a\) is odd and \(b\in R\); again the second bit changes. Adding 2 modulo4 always toggles the indicated second bit. Both cases prove properness and (6) works on every coset. No assumption about unique chosen representatives measurable is made or needed.

Thus the whole mixed rational domain requires exactly four colors. In particular the restriction to \(A\) uses at most four; with §§2--4 its value is exactly four as well. Rescale \(A\) by \(114\) to obtain the integer-lattice statement.

## 6. The max-single-radical question

For completeness, the easy uniform three-color bound on each separate rational rectangle, proven in our companion paper, is as follows. For squarefree \(N>1\), choose a prime \(p\mid N\). The valuations \(2v_p(a)\) and \(1+2v_p(b)\) of the terms in \(a^2+Nb^2=1\) are distinct, hence their minimum is zero, \(a,b\in\mathbb Z_{(p)}\), and \(a\equiv\pm1\bmod p\). On each coset of \(\mathbb Z_{(p)}\) in the horizontal rational coordinate, color its residues using a proper three-coloring of the cycle of \(\mathbb Z/p\mathbb Z\) with steps \(\pm1\) (for \(p=2\), two suffice). Different cosets have no such unit edge. This handles all \(N>1\). For \(N=1\), the valuation at 2 of a sum of squares of two rational numbers first shows both coordinates are 2-integral: if their equal minimum valuation is negative, the odd-normalized sum has valuation 1, not an even positive required power of 2, while unequal valuations cannot cancel. Then \(a+b\equiv1\bmod2\), giving the usual two-coloring by the corresponding parity on coordinate cosets.

Consequently for every squarefree \(N\) and integer \(d>0\), the unit-graph quotient by rescaling gives \(\chi(\mathbb Z\times\sqrt N\mathbb Z,d)\le3\). At \(d=114\) radical 3 has the triangle \((0,0),(114,0),(57,57\sqrt3)\), so the maximum over all such \(N\) is exactly 3. The mixed set with \(N_1=2,N_2=3\) at that same \(d\) has chromatic number 4. This is a concrete negative answer to the inequality asked in the 2010 paper, and also proves the necessary lower half of its question about \(\chi(\mathbb Q\times\mathbb R)=4\).

The exact value of \(\chi(\mathbb Q\times\mathbb R)\), and in particular whether it is smaller than the ordinary plane chromatic number, remains undetermined by this manuscript.
