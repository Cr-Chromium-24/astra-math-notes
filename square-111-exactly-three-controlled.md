# Exact characteristic-three residual exclusion when exactly three mixed paths are controlled

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; corrected mathematical proof and applicable computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed.
**Scope.** The genuine h=8,d=7 full-square rank-one angular-unit residual, exactly three non-torsion core selfs at identical absolute free speed (111), two nonadjacent torsion outsiders. Condition on the [actual L1 classification](square-111-odd-outsiders-triple-spokes.md) and the exact depth e theorem of square-111-3adic-exact-depth.md, including its first-carry §6 and the [essential same-center correction](square-111-exact-depth-essential-addendum.md). This excludes the entire subbranch with exactly three controlled mixed paths. It does not exclude four, five, or six controlled paths, rank-one 111 in general, or arbitrary plane six-colorability.

## 1. Reduction to two characteristic-three equations

Use multiplicative full angular symbols X_i=x_i² (oriented core half angles of equal positive free coefficient), T,U (odd finite actual outsider full selfs), and W_i=X_i/X_(i+1), i mod3. A controlled T path at center i retains infinite leaf i+1; a controlled U path at center i retains infinite leaf i−1. It is forced controlled iff the corresponding actual W_i is not T^± or W_(i−1) is not U^±, respectively. Every actual W_i is nontrivial; T,U are distinct up to inversion by distinct actual radii. Therefore each W_i gives at most one exception. If exactly three of six paths are controlled, every W_i is an exception. Among the three exceptions two have the same outsider type. Relabel cyclically, reverse cycle/swap outsider types if needed, and orient that outsider as T so W0=W1=T. The signs cannot be opposite, because W2 would then be the identity. Thus W2=T^-2, and its exceptional type must be U because ord(T)≥35. Orient U=T². The actual core angles obey X1=T X2, X0=T² X2. The controlled paths are T and U at core2 and U at core1.

Choose any local place above 3. By the preceding exact-depth theorem every core half has common principal factor 1+δ, v(δ)=v(3), with d=bar(δ/3) nonzero. Outsider order prime to3 gives their Teich reductions injectively. Use all ensuing equations in residue algebraic closure, bar notation suppressed. Every full self angle differs from 1 since its squared amplitude A=X+X^-1−2 is a unit. Define its Cayley coordinate r=(X+1)/(X−1). Characteristic3 gives 1/A=r²−1. For any controlled spoke with center coordinate r and outsider coordinate R the exact first-carry identity is
       F(R²−r²) = d³ r³,       F(v)=v²(v²+1)/(v+1)³.
By previous theorem r and v+1 are nonzero on controlled paths. Set a=(T+1)/(T−1), b=(U+1)/(U−1), c=(X2+1)/(X2−1), r1=(X1+1)/(X1−1). Since U=T², X1=TX2,
       b=−(a²+1)/a,     r1=(ac+1)/(a+c).
The denominators are nonzero: T has odd order≥35 so a≠0, and X1≠1 implies a+c≠0. The two outer full traces differ because their prime-to3 torsion orders are injectively reduced and T≠U^±1. In particular Δ=b²−a²≠0.

For core2 the two first-carry equations imply F(D)=F(D+Δ), where D=a²−c². In characteristic3, F(v)=v+(v+1)^-1−(v+1)^-3. Put p=(D+1)(D+Δ+1), which is nonzero on actual controlled spokes. Then subtraction and division by Δ give
       p²−p³−Δ²=0.                                              (1)
For the controlled U paths at cores1 and2 the first carries give
       F(b²−c²)/c³ = F(b²−r1²)/r1³.                              (2)
These equations are necessary, not presumed sufficient conditions for an actual local lift. No bound on integer speeds is invoked.

## 2. Exact eliminant and remaining possible torsion orders

One can clear denominators in (1), (2), because all denominators just established are nonzero. Let F1(a,c), F2(a,c) denote the explicit cleared polynomials used in the accompanying verify-111-three-controlled-3adic-residue-orders.js:

For (1) write Δ=Dn/Dd with Dn=(a²+1)²−a⁴, Dd=a², Pn=(D+1)((D+1)Dd+Dn), Pd=Dd. Then
       F1 = Pn²(Pd−Pn)−Dn² Pd.
For (2), with b=bn/bd, and r=rn/rd, put
       M=bd² rd², N=bn² rd²−rn² bd²,
       Hnum=N²(N²+M²) rd³,
       Hden=M(N+M)³ rn³.
Then Hnum/Hden=F(b²−r²)/r³, and F2 is the cross product of these numerator/denominator pairs at r=c/1 and r=(ac+1)/(a+c). Both polynomials are in F3[a,c], bidegrees (18,12),(38,20) respectively. Their resultant with respect to c is nonzero of degree492. Its squarefree radical is degree299 with the following irreducible factors (coefficients ASCENDING, all monic):
["21","11","01","20201","10100000201","222100200220001211121","212200200120001112111","10102010202010200020101","2001210111000000210211120001011001112121","1001110121000000110221220001012001211111","201020002000001000001010000000100000100000101","11002012100211221021020120122011120220100102202021","21001022200221122011020110221021220210200102101011"]
The durable checker constructs both polynomials independently from the formulas, the c-Sylvester matrix and its fraction-free Bareiss determinant over F3[a]. The determinant sign is immaterial after taking monic. It computes the radical by derivative/gcd recursion (pth root when derivative zero) and certifies the exact product of the listed distinct monic factors. The factor degrees are 1,1,1,4,10,20,20,22,39,39,44,49,49. Irreducibility is certified for each f of degree d by x^(3^d)≡x mod f and gcd(f,x^(3^(d/q))−x)=1 for each prime q|d. Distinctness is visible in the coefficient lists. This identity certifies every possible a in the algebraic closure, including any degree-drop specialization of c (a common root always forces vanishing of standardized Sylvester determinant). A conditional degree drop does not invalidate the necessary resultant equation.

For each irreducible factor f of degree d, in F_{3^d} recover T=(a+1)/(a−1). The factors producing either zero numerator or denominator can be discarded. In that field the multiplicative group is cyclic of order 3^d−1, so T has odd order iff raising it to the odd part of 3^d−1 gives 1. The checker verifies this using the numerator/denominator powers mod f. Precisely three factors permit odd order:
- degree4: order5;
- degree22: order44287=67·661;
- degree44: order15690529805=5·5501·570461.
Exact order is verified by raising to that proposed product and checking strict failure on every prime quotient. Trial division verifies all proposed prime factors. Order5 cannot occur because the actual outsider is prime-to-three of odd multi-prime order≥35 and reduction is injective. Thus only the degree22 and degree44 factors remain.

## 3. A genuine path is 3-colorable at either remaining residue root

For the two surviving f, the Euclidean gcd of the specialized polynomials F1,F2 as polynomials in c over F_{3^d} is linear. This proves c belongs to the same field (no undisclosed extension-root possibilities) and is the unique residue
  d=22: c="0201010101010001000201";
  d=44: c="020102020202000200000100020002000202000001"
in the ascending polynomial representation modulo f. The checker recomputes the gcd in F_{3^d}[c] via field inversion and ordinary Euclidean remainder, and checks gcd=c_variable−c_cert.

Consider the genuine retained three-ring path with center core2, leaf core1 and leaf U. This is exactly the U mixed path at core2; ignoring other rings/crossings is justified by the true selector lemma in the radial square reduction. For any edge between two of these true rings, put A=X+X^-1−2, B=Y+Y^-1−2, using their actual full residue angles. The ordinary true crossed angle z satisfies the chord identity z+z^-1=ab+a/b+b/a, where a²=A, b²=B. Therefore the actual doubled cross P=z² obeys
       P+P^-1=(AB+A+B)²/(AB)−2.                                 (3)
This formula works regardless of the two correlated signs and orientations of halves, and the inverse pair gives exactly both possible residue roots. For each of the two edges of the actual path, the checker supplies an explicit nonzero field element P with trace (3). The actual doubled cross must then be that P or its inverse, including at a double root. In particular the actual path’s full angular group after residue reduction is generated in F_{3^d}^× by these three full-self elements and two doubled spokes. No ordinary cross half residue is required, and no bound on the extension of the full angular field is assumed.

Choose a field root g of order ell, and take the character defined by
       w^((3^d−1)/ell)=g^j  ->  bj/ell mod1.
The cyclic field structure makes this a homomorphism. Here b denotes an integer character multiplier (not the Cayley b of §1), and the field root g, log j certificates and P roots are given below. The checker certifies ell prime, ell|3^d−1, g^ell=1, g≠1, each projected self equals g to the claimed exponent, and the two true doubled cross roots and their character logarithms. It then checks the phase inequalities by integers. Explicit certificates:
[
  {
    "f": "10102010202010200020101",
    "c": "0201010101010001000201",
    "l": 67,
    "g": "1011022122122002102102",
    "b": 7,
    "full": [
      42,
      44,
      4
    ],
    "P": [
      "0020102010200020202",
      "000000202020202000002"
    ],
    "Plog": [
      0,
      0
    ]
  },
  {
    "f": "201020002000001000001010000000100000100000101",
    "c": "020102020202000200000100020002000202000001",
    "l": 5501,
    "g": "2012101211200000001201010001200020102011212",
    "b": 459,
    "full": [
      4043,
      4045,
      4
    ],
    "P": [
      "12122102110002211021001112201002112020010122",
      "1010102000101020200010100010101020200020202"
    ],
    "Plog": [
      2420,
      0
    ]
  }
]
In order [center core2, leaf core1, leaf U], and [center→core1, center→U], the resulting phase numerators relative to ell are
       ell=67, b=7: self=(26,40,28), doubled=(0,0);
       ell=5501, b=459: self=(1900,2818,1836), doubled=(5079,0).
All three self phases lie strictly in (1/3,2/3); both doubled phases lie strictly in (−1/3,1/3) modulo1. Inverting any doubled cross does not change the latter membership.

For clarity, here is the actual 3-color lifting without assuming ordinary crossed residues themselves belong to the same field. On every ring self-step is a rotation by its actual full angle. Each actual center-to-leaf crossing gives the two angular shifts z and z^-1 (ordinary angular angle, possibly oriented inverse), so choose an independent angular origin on each leaf to gauge one of the two shifts as identity; the other becomes the actual doubled cross P or its inverse. Let H be the actual additive angular subgroup generated by the three full self rotations and these two doubled cross steps. All gauged graph edges move along H, so choose independent origins in every common H-coset. Residue reduction of the actual algebraic-unit angular elements maps H to the finite multiplicative subgroup generated by the verified five field elements; compose with the certified character. Color the center by thirds of this character phase, using half-open intervals for unambiguous boundaries. On each leaf choose its separate constant offset: because its doubled phase lies in [−1/3,1/3] modulo1, there is an offset placing both true gauged cross shifts (offset and offset plus doubled phase) in [1/3,2/3] modulo1. The same third partition then makes all true self and retained cross edges proper. This is a genuine 3-coloring of this path (not just of a quotient or a surrogate edge list). Combined with the path selector of the five-ring square, it contradicts the failed-square necessary hypotheses. The proof applies regardless of which field embedding represents a root of the factor f, since field equations transport under that embedding and the residue character is chosen after specialization.

## 4. Conclusion and reproducibility

The exactly-three-controlled case is therefore excluded under the corrected exact-depth first-carry theorem and the existing actual L1 structure. The separate four-, five- and six-controlled proofs are listed in the full closure index; this manuscript alone covers only the three-controlled case. This subcase uses finite field certificates only, not a practical bound on actual torsion conductor or global enumeration. Its final checker was read back from its persistent file and run:
{"F1":[18,12],"F2":[38,20],"resultantDegree":492,"squarefreeDegree":299,"factorDegrees":[1,1,1,4,10,20,20,22,39,39,44,49,49],"oddOrders":["5","44287","15690529805"]}
{"selectorChecks":[{"degree":22,"uniqueCore2":"0201010101010001000201","l":67,"b":7,"selfPhases":[26,40,28],"doubleCrossPhases":[0,0]},{"degree":44,"uniqueCore2":"020102020202000200000100020002000202000001","l":5501,"b":459,"selfPhases":[1900,2818,1836],"doubleCrossPhases":[5079,0]}]}
These printed outputs are author replays; independent checkers also reproduced the required finite-field conclusions.
