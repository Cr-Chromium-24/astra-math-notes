# Complete exclusion of the six-controlled mixed-path 111 subbranch in characteristic three

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; corrected mathematical proof and applicable computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed.
**Precise scope:** the genuine h=8,d=7 full-square rank-one angular algebraic-unit branch, three nontorsion core full selfs of equal absolute free coefficient (111), two torsion nonadjacent outsider full selfs. Assume the [actual L1 structure](square-111-odd-outsiders-triple-spokes.md) and corrected exact-depth e and first carry theorem square-111-3adic-exact-depth.md §1–6 together with the [essential same-center correction](square-111-exact-depth-essential-addendum.md). This excludes the entire case of six controlled mixed paths. It does not exclude four or five controlled paths; the exactly-three case is separate (square-111-exactly-three-controlled.md). There is no claim of whole 111, rank-one square, or plane resolution.

## 1. Six roots of one sextic, and a collinearity condition

Choose one arbitrary place over3, use all symbols below for residue values in its algebraic closure. In the notation of the exact depth theorem, let r_i=(X_i+1)/(X_i−1) be oriented core Cayley coordinates, and a=(T+1)/(T−1), b=(U+1)/(U−1) the two outsider full Cayley coordinates. Their squares differ, since equal square gives equal/inverse outsider traces, contrary injective prime-to3 torsion reduction and distinct actual radii. Set
      t=a², u=b², S=t+u, Δ=t−u, K=Δ²≠0, e=bar(d)³≠0,
where d=δ/3 is the common local principal shift from the preceding depth theorem. (The symbol e in this manuscript is the RESIDUE cube, not the valuation index of 3.) The first carry on all six controlled spokes states
      F(t−r_i²)=F(u−r_i²)=e r_i³,
      F(D)=D²(D²+1)/(D+1)³ = D+1/(D+1)−1/(D+1)^3.
Every r_i is nonzero; both D+1 are nonzero. The three r_i² are pairwise distinct: full core residues distinct by prime-to-three actual ratio; equality of squares for different cores then means r_i and r_j opposite, so their common nonzero F at either same outsider would be both opposite values e r_i³. Characteristic3 makes this impossible.

For a double-controlled core write x=t−r²+1, y=u−r²+1, p=xy, q=x+y. One has x−y=Δ, p≠0, q²=K+p, q=S+r²−1. Subtract the two equations F(x−1)=F(y−1) and divide by Δ≠0, giving
      p²(1−p)=K.
Put z=F(t−r²)+1. Because the two F values are equal, summing the two shifted F equations gives
      2 z=q+q/p−q³/p³.
In characteristic3, dividing by2=−1 and using q²=K+p and K/p²=1−p simplifies to
      z=q(1+p^-2)=q(1−K−q²)/K.
Consequently every q from a double-controlled core is a root of
      q^6−q^4−K q²−K³−K²+K=0,                                  (Q)
obtained by substituting p=q²−K in p³−p²+K=0. Also
      z−1=e r³ ≠0,   q³=(S−1)³+r⁶,
hence all three different q values give collinear points
      (q³,(z−1)²), slope e²≠0.                                  (L)
No division by q is used: q=0 is allowed in this necessary reduction. The q² roots of (Q) satisfy the cubic
      C(v)=v³−v²−K v−K³−K²+K.
This cubic is separable for K≠0: its only possible repeated root is v=K from the derivative v−K, and C(K)=K≠0. One v can be zero; its repeated q root causes no problem because the actual three q are distinct. Thus every triple is either a ± pair from one nonzero squared root and one other q, or one root from each of the three distinct squared values.

## 2. Two low-degree necessary resultants in K

Multiply the second coordinate in (L) by K² (nonzero). The resulting ordinate is
      [q(1−K−q²)−K]².
Using (Q) to reduce q⁶, and dropping a constant and the term that is linear in the abscissa q³, its ordinate becomes
      −(1+K)q⁴+(1−K+K²)q²+K(1−K)q.
For distinct q1,q2,q3 let σ1,σ2,σ3 be their elementary symmetric functions. Divide the 3×3 collinearity determinant by their nonzero Vandermonde. The alternants with exponent rows (0,3,4), (0,3,2), (0,3,1) divided by the Vandermonde are respectively σ2²−σ1σ3, −σ2, −σ1 (expansion or standard elementary symmetric identity). Thus the necessary equation is
      (1+K)(σ2²−σ1σ3)+(1−K+K²)σ2+K(1−K)σ1=0.                 (C)

### A. Triple contains a ± pair
Write q's as μ,−μ,ν with μ²=A≠0, ν²=B distinct from A, remaining squared root C. The squared-root cubic gives A+B+C=1, AB+AC+BC=−K. The elementary symmetric functions of q's are σ1=ν, σ2=−A, σ3=−Aν. Substitute in (C) and use A+B=1−C:
      K(1−K)ν=(1+K)A(K+C).
Squaring yields necessary
      K²(1−K)²(1−A−C)−(1+K)² A²(K+C)²=0.
This argument does not assume ν≠0. The two remaining squared roots satisfy C²−(1−A)C+(A²−A−K)=0 (here C is the root symbol). Reducing the last equation by this monic quadratic in C gives L0+L1 C=0, where
      M=K²(1−K)², N=(1+K)² A²,
      L0=M(1−A)−N(K²−A²+A+K),
      L1=−M−N(1−A−K).
Then its resultant with that quadratic is
      Q_A = L0²+(1−A)L0 L1+(A²−A−K)L1².
The necessary equations C(A)=0 and Q_A=0 give the first univariate K resultant.

### B. Triple uses one root of each squared value
Write s=σ1. Because the squared roots are all three cubic roots,
      σ2=1−s², σ2²=−K−sσ3, σ3²=K³+K²−K.
No division by s is made. Substitute these identities into (C), and square the identity sσ3=−K−1−s²−s⁴. The following two explicit polynomials in (K,s) must vanish:
      H1=−(1+K)s⁴+(1−K²)s²+K(1−K)s−K(1+K);
      H2=s²(K³+K²−K)−(K+1+s²+s⁴)².
Take their resultant in s.

### Exact factorization certificate
The companion verify-111-six-controlled-3adic-finite-k.js constructs these polynomials over F3, their Sylvester resultant by exact fraction-free Bareiss, and the squarefree radical by derivative/gcd recursion. In each case it checks the product of explicit distinct irreducible monic factors, and independently certifies each factor by the finite-field Frobenius irreducibility test. ASCENDING coefficient strings:
      case A: resultant degree36, radical degree28;
              ["01","211202012201","12002111012112101"]
      case B: resultant degree22, radical degree19;
              ["11","01","200221111","2022111221"]
Every genuine triple forces one of these factors. This follows from ordinary resultant necessity of a common root even if a specialized polynomial drops degree. K=0 is excluded. K=−1 from the linear factor "11" is impossible without calculation: (Q) becomes q⁶−q⁴+q²=1, while z=q+q³, so z²=1. Since z−1=e r³≠0, every double-controlled core has z=−1 and the same r³, hence the same r, a contradiction to three distinct r's. Four irreducible factors of degrees 11,16,8,9 remain.

## 3. Exact finite-field reconstruction and outsider parity obstruction

For each remaining monic irreducible degree d factor f, put K represented by the polynomial variable in F_{3^d}. All roots of (Q) lie in a finite splitting field of this finite base. The checker factors the sextic over the base by Frobenius gcds and equal-degree splitting, and constructs a quadratic extension if necessary from the discriminant of an irreducible quadratic. (All returned factors are linear or quadratic.) It extracts all candidate q roots, and explicitly certifies their number SIX, pairwise distinct, and exact vanishing of (Q). These checks, together with monic degree six, are the completeness certificate, regardless of how roots were originally found. The extension quadratic is certified nonsplit by Euler powering; all square roots are found by exact Tonelli–Shanks or by adjoining a square root of a verified nonsquare, and verified arithmetically. Field equality uses normalized polynomial coefficient arrays; inverses by finite-field exponentiation or quadratic norm.

For each of 20 unordered triples of distinct q roots:
- discard if any z−1=0 (forbidden by e r³≠0);
- compute the line slope E and verify E≠0 and the third point lies on the same line;
- recover S uniquely from (L) by (S−1)³=q³−(z−1)²/E, using inverse Frobenius in the splitting field.
Only one triple survives in each of the four f fields, under the explicit enumeration. All roots of a given f are equivalent via Frobenius embeddings, which preserve this exhaustive arithmetic and order parity. Extension of the finite base into any actual residue field cannot produce new roots of the already split degree-six polynomial.

Recover Δ from Δ²=K, t=(S+Δ)/2, u=(S−Δ)/2, a²=t,b²=u. Obtain e from e²=E, and r_i³=(z_i−1)/e. A square root may require a verified quadratic extension, which is carried along explicitly; every possible sign is harmless for our conclusion: Δ sign merely interchanges t,u and outsider roles, a or b sign merely inverts the corresponding full angle, and e sign merely negates the three r_i and does not alter outsider angles. No arbitrary choices of relative embeddings between the cores enter. Reject Cayley coordinates 0 for an even outsider, or ±1 for undefined/zero angular elements; the reconstructed candidates here are all valid field elements. Recover
      T=(a+1)/(a−1), U=(b+1)/(b−1), X_i=(r_i+1)/(r_i−1).
As further checks, all six exact first-carry equations with these reconstructed coordinates are arithmetically verified; the parity obstruction does not depend on spurious resultant roots being mistaken for valid ones.

At the final finite field of size Q, each nonzero element has odd multiplicative order iff raised to the odd part of Q−1 it equals1. Thus we test both T,U exactly. Since actual outsider order is odd and prime to3 and Teich reduction is injective, each outsider residue must also have odd order. The complete exact reconstruction gives:
| degree of f | collinear triples | final finite field degree | T odd | U odd |
|---:|---:|---:|:---:|:---:|
|11|1|22|yes|no|
|16|1|32|no|yes|
|8|1|32|no|no|
|9|1|18|yes|no|
All possibilities contradict the necessary oddness of both actual outsider orders. There is no requirement of a bound on their order, and no factorization of Q−1 is required to test parity.

## 4. Result and exact replay

The six-controlled case is therefore closed using the corrected exact-depth/first-carry theorem. The paired third and sixth cases are separate from the four and five cases. No inference to all 111 or the full plane is made.

Durable exact checker readback PASS:
[{"degree":36,"radicalDegree":28,"factors":["01","211202012201","12002111012112101"]},{"degree":22,"radicalDegree":19,"factors":["11","01","200221111","2022111221"]}]
[{"Kdegree":11,"triples":1,"fieldDegree":22,"odd":[true,false],"sixFullChecks":true},{"Kdegree":16,"triples":1,"fieldDegree":32,"odd":[false,true],"sixFullChecks":true},{"Kdegree":8,"triples":1,"fieldDegree":32,"odd":[false,false],"sixFullChecks":true},{"Kdegree":9,"triples":1,"fieldDegree":18,"odd":[true,false],"sixFullChecks":true}]
