# Four colors for five consecutive split 2-adic valuation levels in the quadratic planes

**Status.** AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This manuscript gives the simplified two-bit formula and its elementary analytic proof. This is a proper pointwise four-coloring of an actual local restricted unit-product graph over \(\mathbb Q_2(i)\), not a coloring of the enlarged product-congruence graph, and not of the whole unrestricted field or real plane. It extends the preceding arbitrary-pair digit-menu construction to five consecutive levels. It is sharp for the actual local measurable graph by the independent exact spectral theorem.

## 1. Statement and normalization

Let \(K=\mathbb Q_2(i)\), with \(i^2=-1\), \(\mathcal O=\mathbb Z_2[i]\), uniformizer \(\pi=1+i\), residue field \(\mathbb F_2\), and \(v(\pi)=1\). On \(K^2\) consider edges whose increments \(\Delta U,\Delta V\) satisfy
\[
 \Delta U\Delta V=1,\qquad A\le v(\Delta U)\le A+4                 \tag{1}
\]
for an arbitrary integer \(A\). All these edges, and consequently every subgraph of them with valuation span at most four, can be colored with **four colors**.

Normalize the two coordinates independently by
\[
 X=\pi^{-A}U,\qquad Y=\pi^{A+4}V.
\]
Then every allowed edge has integral increments
\[
 (\Delta X,\Delta Y)=(\pi^j a,\pi^{4-j}a^{-1}),\qquad
 j\in\{0,1,2,3,4\},\quad a\in\mathcal O^*.                       \tag{2}
\]
In particular \(\Delta X\Delta Y=\pi^4\). This normalization does **not** require solving for a square root scale, does not change the relation between the two increments, and works at arbitrary translated nonintegral vertices.

For each additive coset of \(K/\mathcal O\) fix a representative, separately in each coordinate if desired. For a coordinate \(X\), use the canonical residue digits
\[
 x_0,x_1,x_2,x_3\in\mathbb F_2
\]
of \(X-r_{X+\mathcal O}\) modulo \(\pi^4\mathcal O\), written in base \(\pi\) with representatives \(0,1\). Define \(y_0,y_1,y_2,y_3\) likewise for \(Y\). Since all increments in (2) are integral, the coset of each coordinate is unchanged along an edge; the chosen additive-coset representatives subtract out. The difference of the endpoint residues is exactly the reduction of the corresponding local increment. No assumption on the original vertex lifts is needed.

## 2. Explicit four-color formula

All additions and products in the following three expressions are in \(\mathbb F_2\) (so \(\oplus\) means exclusive-or of bits). Put
\[
 t=x_2\oplus x_3,\qquad
 c_0=y_0\oplus t,\qquad
 c_1=y_3\oplus x_0.
\]
Color the vertex by the ordered pair \((c_0,c_1)\in\{0,1\}^2\), or equivalently the integer \(c_0+2c_1\in\{0,1,2,3\}\).

The simplified formula uses only the quotient at depth **four** (\(\pi^4=-4\)), so the rule is locally constant on the actual rescaled local coordinates. The natural quotient at depth five and all finer quotients inherit the same coloring. We include an exact replay at three depths; the depth-four replay alone proves the full local construction.

### Elementary proof for every increment

Write the canonical four digits of \(X\) as \(x_0,x_1,x_2,x_3\). In Gaussian integer coordinates modulo 4,
\[
 X\equiv (x_0+x_1-2x_3)+i(x_1+2x_2+2x_3)\pmod4 .
\]
Consequently \(t=x_2\oplus x_3\) is the second ordinary binary digit of the imaginary coefficient of \(X\bmod4\). The corresponding real coefficient of \(Y\) is \(y_0+y_1-2y_3\bmod4\). Also a change of exact \(\pi\)-adic valuation \(\ell<4\) preserves the lower digits and changes digit \(\ell\) (since the residue field is binary). These statements refer to the canonical residues after the fixed additive-coset representative subtraction; equal cosets along an edge ensure that all coefficient-difference calculations below are valid.

Now check the five possibilities in (2).

* \(j=0\): the \(Y\)-residue is unchanged and \(x_0\) flips. If \(t\) flips, \(c_0\) flips; otherwise \(c_1\) flips.
* \(j=4\): the \(X\)-residue is unchanged and \(y_0\) flips, so \(c_0\) flips.
* \(j=1\): \(x_0\) is unchanged, while \(y_3\) flips because \(\Delta Y\) has valuation 3. Thus \(c_1\) flips.
* \(j=3\): \(x_2\) is unchanged and \(x_3\) flips; \(y_0\) is unchanged because \(\Delta Y\) has valuation 1. Thus \(c_0\) flips.
* \(j=2\): both \(x_0\) and the lower \(Y\)-digits \(y_0,y_1\) are unchanged. Here \(\Delta X=\pi^2a=2ia\), \(\Delta Y=2ia^{-1}\). The units modulo \(2\mathcal O=\pi^2\mathcal O\) are precisely \(1,i\): the two Gaussian coefficients of a unit have opposite parities. If \(a\equiv1\bmod2\), then \(\Delta X\equiv2i\bmod4\), adding 2 to the imaginary coefficient flips its second binary digit \(t\) and hence \(c_0\). Otherwise \(a\equiv i\bmod2\); its inverse also equals \(i\bmod2\) because \(i^2=-1\equiv1\bmod2\). Hence \(\Delta Y\equiv-2\equiv2\bmod4\), adding 2 to the real coefficient of \(Y\). Its formula \(y_0+y_1-2y_3\bmod4\) with \(y_0,y_1\) fixed shows that \(y_3\) flips. Since \(x_0\) is fixed, \(c_1\) flips.

Every allowed unit increment thus changes at least one bit. This is an elementary proof for all lifts at once; the exact finite checks below independently confirm the simplified formula.

### Exact finite verification

The residue ring \(\mathcal O/\pi^N\mathcal O\) has \(2^N\) elements represented uniquely by digits \(0,1\) in powers of \(\pi=1+i\). These can be computed with exact Gaussian integer coordinates. For verification, to extract the low digit of \(a+bi\), first use \(d=(a+b)\bmod2\). Subtract \(d\) and divide by \(\pi\):
\[
 \frac{(a-d)+bi}{1+i}
 =\frac{(a-d)+b}{2}+\frac{b-(a-d)}{2}i.
\]
Both coefficients are integers. Repeating extracts all required digits. Thus addition and multiplication use ordinary integer arithmetic followed by exact digit reduction; no floating approximation or digitwise addition assumption is made. Conversely, digits are expanded using powers of \(1+i\); the verifier checks each encoding round trip.

At depth \(N=4,5,6\), enumerate all units \(a\) (exactly the residues with low digit 1), and for each find the unique residue unit inverse \(a^{-1}\) by multiplication in that same quotient. Form the **actual projected** step pairs \((\pi^j a,\pi^{4-j}a^{-1})\) for \(j=0,\ldots,4\). Distinct pairs can coincide across enumerations, so remove duplicate pairs. For every pair in the resulting step set and every starting vertex in \((\mathcal O/\pi^N)^2\), check that the four-color formula differs at the endpoint obtained by exact residue addition.

The complete positive replay is:

| Quotient depth \(N\) | Distinct pairs per level \(j=0,\ldots,4\) | Total steps | Directed edge checks | Conflicts |
| ---: | :---: | ---: | ---: | ---: |
| 4 | \(8,4,2,4,8\) | 26 | 6,656 | 0 |
| 5 | \(16,8,4,8,16\) | 52 | 53,248 | 0 |
| 6 | \(32,16,8,16,32\) | 104 | 425,984 | 0 |

For example, the true inverse condition is needed even at depth four: the \(j=2\) pairs are correlated, not all pairs whose product is congruent to \(\pi^4\). A relaxation to that larger product-congruence graph can add spurious edges and is not what is checked here.

Any actual \(\mathcal O\)-unit \(a\) reduces to one of these enumerated units, and its actual inverse reduces to that enumerated unit's unique inverse; hence every reducing pair from (2) is included. Since the coloring already depends just on depth four, the first line proves properness for all allowed actual local edges of arbitrary precision, including all possible higher digits and carries. The higher-depth checks are redundant positive controls, not an approximation needed for the proof.

The independent exact spectral theorem for menus with \(m\ge2\) gives \(C_2=2\). For the five-level local graph it bounds its measurable independent ratio by \(2/7<1/3\), hence its Borel chromatic number is at least \(1+5/2\), rounded up to four. The construction therefore attains the Borel chromatic minimum on this restricted local graph (also on the natural depth-five quotient). We do not assert that the ordinary nonmeasurable chromatic number cannot be three.

## 3. Consequence for the selectable quadratic fields

Use either \(F=\mathbb Q(\sqrt{635087})\) or any of the plane-equivalent selectable fields in the preceding manuscript. In particular \(d\equiv7\bmod8\), so the unique 2-adic completion of \(F\) is \(K=\mathbb Q_2(i)\), with local relative splitting of \(F(i)/F\). As there, put \(U=x+\tau y,V=x-\tau y\) with the chosen local square root \(\tau^2=-1\); take \(\pi=1+\tau\). Every field unit edge satisfies \(\Delta U\Delta V=1\). For a finite graph in this field, if its 2-adic levels \(v(\Delta U)\) have span at most four, choose \(A=\min_e v(\Delta U)\); all levels are included in (1). Therefore that graph is four-colorable.

Consequently every finite non-six-colorable graph in any such field must have **both** (i) at least five distinct 2-adic levels, from the previous arbitrary-pair proof, and (ii) **span at least five**, from the present construction. Menus of five distinct levels with gaps are not all covered by the new formula; we only claim the stated span bound.

The denominator arithmetic strengthens the earlier results. At the conjugate pair of primes of \(F(i)\) over its unique 2-adic place, unit displacements have valuations \(j,-j\) with respect to the uniformizer of the base local field. The sum of the exponents in the common edge denominator ideal is at least the spread \(\max j-\min j\), now at least 5. Both prime norms are 2, so the previous norm divisor is multiplied by at least 2. For any unit rotation in \(F(i)\), all \(j\) shift by one common integer, and translations do not affect them. The same lower norm divisor holds after those changes of coordinates.

There is a stronger ordinary integer consequence at 2. For span at least five, one of the two denominator exponents is at least three. A rational denominator \(n\) has normalized valuation \(v(n)=2v_2(n)\) at either local prime over 2: the local field \(\mathbb Q_2(i)\) is ramified of degree two and \(2\) is a unit times \(\pi^2\). If \(n\) clears all \(F\)-coordinate vertex pairs \(x,y\), it clears all their displacements and all \(U,V\) edge components, since \(\tau\) and \(-\tau\) are integral in the completion. It therefore must have normalized valuation at least three, hence \(v_2(n)\ge2\). Equivalently \(4\mid n\). This argument works after any common translation or field-preserving rotation, and does not assume that denominators of \(x,y\) and of their local linear combinations are individually identical.

For the first fixed field in the earlier manuscript, this doubles the common denominator norm divisor to
\[
 2^5\cdot9\cdot25\cdot17^2\cdot29^2=1,749,952,800,
\]
and the common ordinary denominator divisor to \(4\cdot3\cdot5\cdot17\cdot29=29,580\). For the selectable illustrative field \(F=\mathbb Q(\sqrt{11108159})\), the corresponding divisors become \(7,393,550,580,000\) and \(384,540\), respectively. These are field-specific necessary restrictions on hypothetical finite non-six-colorable graphs. No relationship to a guaranteed seven-chromatic witness is assumed.

Only the separate external field-equivalence theorem with its EL+W inputs connects such a chosen field's full chromatic number to that of the unrestricted real plane. The pointwise four-color formula here, the finite checks, and all the scoped field consequences themselves are elementary and do not require that deep theorem.

## Reproduction

The exact integer-only verifier `verify-q2-five-level-four-color.js` uses the displayed formula, actual Gaussian digit arithmetic and actual inverse-correlated step pairs. All three check totals above are exact; no numerical optimizer or unverified search output is part of the proof.
