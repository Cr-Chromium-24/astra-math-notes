# Complete exclusion of exactly five controlled mixed paths in the equal-speed 111 rank-one residual

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; corrected mathematical proof and applicable computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed.
**Scope:** the genuine h=8,d=7 full-square rank-one angular-unit residual with exactly three infinite core self angles of equal oriented absolute free coefficient (111), and two actual nonadjacent torsion outsiders. Depend on the [actual L1 complete chain](square-111-odd-outsiders-triple-spokes.md) and corrected exact depth e + first-carry theorem square-111-3adic-exact-depth.md §1–6 together with the [essential same-center correction](square-111-exact-depth-essential-addendum.md). This closes exactly five controlled mixed paths, not four or the entire 111 residual. The exactly-three and exactly-six cases have separate author manuscripts.

## 1. Two double-controlled cores, one exceptional step

As in the earlier reductions, write oriented full core steps X_i=x_i² and W_i=X_i/X_(i+1) (indices mod3), the actual T and U torsion full outsider selfs. A T path at core i is controlled unless W_i=T^±1; a U path at core i is controlled unless W_(i−1)=U^±1. T,U distinct up to inversion and odd order prime to3. Exactly five controlled paths gives a unique exception. By relabeling cyclically, possibly reversing cycle and swapping the two outsider names, and orienting T, we have W0=T. The U-only center core0 satisfies X0=T X1, and cores1,2 are both double-controlled.

Choose any place above3. All ensuing angular coordinates are reduction in residue algebraic closure. Use Cayley a=(T+1)/(T−1), b=(U+1)/(U−1), r_i=(X_i+1)/(X_i−1). Put
      t=a², u=b², Δ=t−u, K=Δ²≠0, S=t+u, e=bar(d)³≠0,
where d=δ/3 is the common exact-depth principal shift (e here means its residue cube, not the valuation index). The first carry on a controlled spoke is
      F(t−r_i²)=e r_i³   or  F(u−r_i²)=e r_i³,
      F(D)=D²(D²+1)/(D+1)^3 = D+1/(D+1)−1/(D+1)^3.
All controlled r_i are nonzero, and each D+1 and D is nonzero on those spokes, by the exact depth theorem. Since cores1,2 share a controlled outsider, r1²≠r2² (otherwise reduction of distinct core steps gives opposite nonzero r's and contradictory first carries). All full Cayley coordinates of actual full angles differ from ±1: those values produce zero or undefined full angle, impossible for algebraic angular units.

For each double-controlled core put, as proved in the six-controlled manuscript,
      q_i=S+r_i²−1,  z_i=F(t−r_i²)+1=q_i(1−K−q_i²)/K,
      Q(q)=q^6−q^4−Kq²−K³−K²+K=0.
The q1,q2 are distinct and z_i−1=e r_i³≠0. The relation
      (z_i−1)²=E(q_i³−(S−1)³), E=e²≠0
determines both E and S³ from these two q values. In particular, no unknown exponent speed remains in this residue calculation. K=−1 is excluded directly: Q gives q⁶−q⁴+q²=1, z=q+q³, z²=1. Since z−1≠0, all double-controlled centers would have z=−1 and the same r³, contrary distinct q's.

## 2. Clearing the fifth carry and eliminating K by exact monic algebra norms

Define k=1−K, L_i=q_i(k−q_i²)−K, so z_i−1=L_i/K. Write
      H=(q1−q2)², En=(k−H)(L1+L2), G=K² H,
      SN=(1+q1³)En−L1² H.
Since L1−L2=(q1−q2)(k−H) in characteristic3, the slope formula gives exactly
      E=En/G, S³=SN/En.
All K,H,En,G nonzero on the actual double pair. Let Z=Δ³, so Z²=K³; then
      TN=2(SN+Z En), UN=2(SN−Z En),
      t³=TN/En, u³=UN/En.
Here 2 is the inverse of 2 in characteristic3.

The exception W0=T entails the true Cayley relation r0=(a r1+1)/(a+r1), whose denominator is nonzero since X0≠1. Cubing and multiplying by e:
      Y=e r0³=(V L+E)/(V+L), V=e a³, L=L1/K.
We have V²=E t³=TN/G, and V+L≠0 by the Cayley denominator (since e≠0). Put V'=GV so V'^2=TN G. Thus
      Y=NN/JJ, JJ=K V'+L1 G, NN=V'L1+K En,
with JJ≠0. The U-only fifth carry cubed is F(u³−Y²/E)=Y³. On writing
      M=UN JJ²−G NN², D=En JJ²,
the argument of F is M/D. Clear denominators and cancel JJ² using JJ≠0, to get the necessary polynomial identity
      P=M²(M²+D²) JJ−En(M+D)^3 NN³=0.                             (P)
All transformations are necessary for an actual configuration; no arbitrary signs of the actual half/cross angles have been assumed.

There are two mutually exclusive possibilities for the q1,q2 pair.
- If squares equal, q2=−q1, and q1≠0.
- If squares differ, since Q(q1)=Q(q2)=0 their difference divided by q2²−q1² yields the monic quartic
      q2^4+(q1²−1)q2²+q1^4−q1²−K=0.
In each case build a finite free algebra tower starting at F3[K], first adjoining q1 with the monic Q, then (only in the second case) adjoining q2 by that monic quartic, then Z by Z²−K³, then V' by V'^2−TN G. All coefficients described above are represented by polynomials and the defining relations are monic; each level is a free module of exactly the advertised rank (6, optionally4,2,2). Take successive multiplication norms of P down to F3[K]. The last two quadratic norms can use the ordinary formula for the sign-conjugate product; the other norms use the determinant of the multiplication map in the standard monomial basis. The determinant is valid even on a nonreduced specialization: an element that evaluates to zero under a unital algebra map into a field cannot be invertible, so its multiplication determinant vanishes. Hence these norms, and their intermediate versions before eliminating q2 or q1, vanish on every actual configuration. No leading coefficient localization, rational-function division, or assumption of separability at a special K enters this necessary polynomial elimination.

The companion verify-111-five-controlled-complete.js builds the monic towers, computes polynomial P and all norms directly (determinants by subset dynamic programming, signs checked from permutation insertion), and computes their radical factors after stripping the maximal power of K. Here are exact sizes:
| q pair | original norm degree | K valuation | degree remaining radical | irreducible degrees |
|---|---:|---:|---:|---|
| opposite | 1317 | 728 | 434 | 2,2,6,6,6,8,17,28,136,223 |
| different squares | 4662 | 1924 | 1656 | 1,3,5,7,9,10,13,14,22,24,26,36,57,81,107,116,119,435,571 |
All 29 monic factors are given as exact ascending coefficient strings in the checker. It verifies the product equals the radical (including repeated-factor removal by derivative/gcd and pth-root recursion), distinctness, and every factor's irreducibility by repeated cubing Frobenius and gcd tests for prime degree divisors. This certifies all possible K in residue algebraic closure. K=0 and the sole linear K=−1 factor have already been excluded.

## 3. Recovering the possible q pairs, and exact simultaneous odd-order test

Let f be one of the other irreducible factors of degree d. In F_{3^d} let K be the generator root of f. The checker reduces the intermediate norm before eliminating q1 to a polynomial in q1 over this field, and takes its actual polynomial gcd with Q. Necessity of the intermediate norm was just proved. Every such gcd is of degree≤2. For a monic linear factor extract its root. For a quadratic, compute the discriminant and both square roots if they already lie in the base field, otherwise pass to the explicit quadratic extension adjoining a verified nonsquare square root. (For zero discriminant deduplicate.) The checker verifies each extracted root against the gcd itself. This lists all actual possible q1 in the algebraic closure, not merely roots in a guessed field. For the opposite pair q2=−q1. For the different-squares pair, specialize the intermediate norm after eliminating V',Z in K,q1, take its gcd in q2 with the monic quartic, and perform the same complete linear/quadratic root extraction. With the one linearly excluded K=−1 omitted, all these gcds have degree≤2. Every specialization and arithmetic operation is exact. In particular a genuine ordered pair appears as at least one of these recovered pairs (Frobenius embeddings transport the calculation). The checker discards coincident q, a repeated square in the different-squares case, z_i−1=0, or zero slope E, all impossible under the hypotheses. It then computes S from S³ by inverse Frobenius in the field containing q1,q2,K.

The parity obstruction can be tested without factoring massive field multiplicative orders or choosing roots of t,u. Let this finite field of size Q0 be B. Work with the two-dimensional monic algebra B[Δ]/(Δ²−K). It may split or be a field; in either case it evaluates to both roots of K (distinct since K≠0). Put t=(S+Δ)/2, u=(S−Δ)/2. If t−1 is noninvertible in this algebra, one of t,u equals1 at some root of Δ and is a forbidden outer Cayley square (both signs simply interchange outsider roles), so discard. Else the full outer angular trace for t is
      τ=2(t+1)/(t−1).
For a fixed sign of Δ, the corresponding full angular angle T is a root of w²−τw+1. Such w belongs to an extension of B of degree dividing4, since Δ and then the reciprocal quadratic require at most two quadratic extensions. Its multiplicative order divides Q0^4−1. Let N be the odd part of Q0^4−1. The condition that both actual outsider orders are odd is equivalent to equality Tr(w^N)=2 for both signs of Δ. In a characteristic-three field w^N+w^-N=2 is equivalent to w^N=1 (the resulting square (w^N−1)^2 vanishes). Equality at both roots of Δ is equivalent to equality in the monic two-dimensional algebra (if split, evaluation to the product fields is injective; otherwise it is a field). Compute the trace power by doubling,
      L_2j=L_j²−2, L_(2j+1)=L_j L_(j+1)−τ, L_(2j+2)=L_(j+1)²−2,
starting at L0=2,L1=τ and reading exponent bits. This is exact without any root sign choice, and remains valid in the split algebra.

Among all candidate pairs across the 29 factors only FIVE fields pass both-odd. The actual order has been shown odd and prime to3 and reduction injective, so this filter is required regardless of actual order magnitude. The five cases are exactly the opposite-pair degree223 factor and different-squares degree36,81,119,435 factors, each with precisely one nondegenerate ordered pair that passes. At the degree36 factor, the exact core coordinate r1² equals 1 (computed from (z1−1)²/E by inverse Frobenius). This is impossible for an actual nonzero full angular step X1=(r1+1)/(r1−1), so remove it. The checker explicitly checks this reason, not a weak insufficient order estimate. The entire factor census is emitted by the script.

## 4. The four remaining fields each admit a genuine both-outsiders path three-color

For each other odd survivor construct the actual residue angles of the center core1 and both outsider leaves T,U. This is one of the previously established three both-outsider genuine rooted paths in the nine-path radial square selector; see the exact public verification
https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/verify-rank-eight-seven-square-nine-paths-triangle.js
(the explicit test of each core root with both outsiders as leaves). Since the selector reduction says any one true three-colorable path suffices, it is enough to find a character of these three circles and their two true doubled crossing steps. No paths with fictitious pairings are used.

Recover r1² by inverse Frobenius as above, Δ by a square root of K, t,u as above. Their three full traces are 2(v+1)/(v−1) for v=r1²,t,u. If A,B denote the squared amplitudes of two adjacent actual rings, A=trace(X)−2 and B=trace(Y)−2, their true doubled cross P obeys
      P+P^-1=(AB+A+B)²/(AB)−2.                                (D)
This follows by squaring the exact chord formula z+z^-1=ab+a/b+b/a for actual ordinary crossing z, with a²=A,b²=B, then P=z². Thus all five relevant angular elements (three selfs, two doubled crossings) are roots of exact reciprocal quadratics. The tool picks either root for each, extending by at most the needed quadratic fields using verified nonsquare square roots. It verifies every recovered angular element against its trace. Inversion of any self or doubled crossing is immaterial because the two required phase intervals are each symmetric under inversion. The two possible signs of Δ merely interchange the two leaves of this same path. The chosen common finite field therefore contains one orientation of each actual five reduced angular steps; no unbounded actual angular field extension matters.

### General lattice lemma justifying the finite short-relation certificate

For any five nonzero elements w1,...,w5 of a finite field, let H be their cyclic multiplicative subgroup and evaluate all characters H→R/Z. Their character vectors form a finite cyclic subgroup of the five-torus; the full preimage Λ in R^5 under reduction modulo Z^5 is a full-rank lattice. We seek a vector with first three coordinates in I=[1/3,2/3] mod1, last two in J=[−1/3,1/3] mod1. Scale the last two real coordinates by 1/2; the target box around (1/2,1/2,1/2,0,0) then has all halfwidths 1/6, so contains its closed Euclidean ball of radius1/6. If no character hits this box, the covering radius of the scaled lattice exceeds 1/6.

Choose a basis of that scaled lattice by successively taking a shortest nonzero vector in each orthogonal projected quotient and size-reducing its lift in each preceding basis direction. Denote Gram–Schmidt lengths h1,...,h5. This is valid by ordinary lattice discreteness and primitive shortest vectors, and h_(i+1)≥sqrt(3) h_i/2: lift the next projected vector into the previous projection, reduce the coefficient along the previous shortest vector to absolute value≤1/2, and use its minimality there. Nearest-plane rounding bounds the covering radius by
      1/2 sqrt(h1²+...+h5²) ≤ (sqrt(781)/18) h5,
since Σ_(j=0)^4 (4/3)^j=781/81. The last dual basis vector has length 1/h5. Thus if no permitted phase vector exists, h5>3/sqrt(781) and there exists a nonzero vector of the scaled dual of length squared <781/9<87. In the scale used, the dual vectors are exactly
      (n1,n2,n3,2n4,2n5) with integer n_i and product w_i^n_i=1,
because ordinary dual vectors annihilate all characters of the actual finite cyclic H, hence the corresponding actual group product is the identity. Therefore a necessary condition of failure of the desired character is a nontrivial actual relation
      n1²+n2²+n3²+4n4²+4n5² ≤86.                              (R)
This simple fixed-dimensional lemma uses no discrete logarithm or factorization of a large field group.

### Exact bounded relation check

For each four remaining field candidates the checker constructs the five field elements as above, hashes every exact product of inverse powers of the last two (n4,n5 between −4 and 4 and weighted square sum≤86); then enumerates all 3407 triples (n1,n2,n3) of squared norm≤86, using precomputed powers and exact finite-field multiplication. A hash match, using the canonical serialized coefficient arrays (not a probabilistic digest), is tested for total weighted norm≤86 and nonzero vector. Thus every nontrivial relation (R) is covered. Results:
| K irreducible degree | final field degree | self triple checks | nonzero weighted short relations |
|---:|---:|---:|---:|
|223|446|3407|0|
|81|162|3407|0|
|119|238|3407|0|
|435|435|3407|0|
The lattice lemma forces a true character in the desired closed phase box in each field. To lift to the actual rooted path, choose a separate angular gauge on each leaf, rendering one of its two true cross shifts the identity, the other the doubled crossing or inverse. The actual group generated by the three full self steps and the two doubled crossings reduces into the finite group just checked. On each common angular subgroup coset choose an origin, use the character thirds of the center phase (half-open intervals), and choose an independent constant leaf offset that puts both cross shifts into I. Such an offset exists exactly when their difference is in J. All self shifts are in I, all true cross shifts after the offset are in I, so each proper coloring edge has distinct hues. There is no edge between the two outsiders by hypothesis; this is a true three-coloring of the selector's rooted path. Together with the established full-square radial selector it contradicts the failed-square hypothesis.

## 5. Conclusion and reproducibility

Exactly five controlled paths are impossible under the actual L1 and exact-depth first-carry hypotheses. The other controlled-count cases have separate independently checked proofs; in particular the four-controlled case has three distinct geometric exception arrangements. This is not a proof of the full 111 branch, any broader rank-one branch, or the whole plane.

The final 249-line companion script was read back from its persistent file, recomputing the norm/irreducibility certificate, intermediate specialization/gcd census, odd parity traces, full field angles and bounded relation checks. It completed with
{"elimination":[{"mode":0,"norm":1317,"Kvaluation":728,"radical":434,"factorDegrees":[2,2,6,6,6,8,17,28,136,223]},{"mode":1,"norm":4662,"Kvaluation":1924,"radical":1656,"factorDegrees":[1,3,5,7,9,10,13,14,22,24,26,36,57,81,107,116,119,435,571]}]}
{"survivors":[{"m":0,"d":223,"fieldDegree":446,"checks":3407,"relations":0},{"m":1,"d":36,"invalid":"r1_squared_equals_1"},{"m":1,"d":81,"fieldDegree":162,"checks":3407,"relations":0},{"m":1,"d":119,"fieldDegree":238,"checks":3407,"relations":0},{"m":1,"d":435,"fieldDegree":435,"checks":3407,"relations":0}]}
Full per-factor census also printed in that replay. The reported outputs are the author replay; independent checkers also passed.
