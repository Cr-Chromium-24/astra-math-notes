# Uniform prime-to-three torsion chord rigidity modulo 3^4
27 December 2026. Exact companion `verify-teich-chord-rigidity-at-three.js` included in the exact replays. This is a local theorem for a single chord and specific sufficiently deep prime-to-3 torsion approximations, NOT a claim that arbitrary zero-depth angular points meet this approximation. It also gives a mod9 reciprocal-amplitude restriction and a mod27 finite residue-field restriction.

## 1. Setting and statement
Work in any finite extension of Q_3 with valuation normalized v(3)=e>0, or its algebraic closure. Let x,y,z be roots of unity of order prime to 3, so they lie in an unramified extension. Their arithmetic Frobenius σ satisfies σ(x)=x³, likewise y,z. In its integer ring write congruence modulo 3^j for v≥je. Put
   a=x−x^(-1), b=y−y^(-1), c=z+z^(-1),
   P=a², Q=b², R=ab c, T=P+Q+PQ,
   F=T−R.
Assume P,Q are units (residue amplitudes nonzero, the zero common self-depth setting). Let S=P^(-1), U=Q^(-1), with residues s,t. Then:
* F≡0 mod9 implies s=t or t=s±i where i²=-1 in the residue field. If that field has no square root of −1 only equality is possible.
* F≡0 mod27 and s≠t, after choosing i with t=s+i, forces R_0(s)=0, where
  R_0(X)=2X^9+X^6+2i X³+2X²+(1+2i)X over F9. All such residues belong to F_{3^6}. Along any connected path of two such mod27 edges, three distinct reciprocal-amplitude residues are impossible.
* F≡0 mod81 implies F=0 EXACTLY. In the distinct-residue case there are only three possible unordered exact P,Q pairs:
  ((−3+√5)/2,(−3−√5)/2), (−2+√2,−2−√2), ((−5+√5)/2,(−5−√5)/2).
Their exact chord trace squares c² are respectively 4,2,0. Choices of local embeddings or signs of square roots interchange the pair.

## 2. Frobenius recursion
For Teich roots, σ(a)=x³−x^(-3)=a³+3a, σ(b)=b³+3b, σ(c)=z³+z^(-3)=c³−3c. Consequently
   P'=σ(P)=P(P+3)², Q'=Q(Q+3)²,
   R'=σ(R)=R(P+3)(Q+3)(R²/(PQ)−3).
If F≡0 mod3^j, then R≡T mod3^j, and σ(F)≡0 mod3^j (unramified valuation invariance). Therefore the integer polynomial
   G(P,Q) = [PQ(P'+Q'+P'Q') − T(P+3)(Q+3)(T²−3PQ)] / 3
is divisible by 3^(j−1) at these P,Q. Integrality coefficientwise follows immediately by reducing the numerator modulo3 to PQ(P³+Q³+(PQ)³−T³)=0. Every exponent of P,Q is at most4 in G (direct expansion, checker verifies). Thus
   g(S,U)=S⁴U⁴ G(1/S,1/U)
is an integer polynomial with v(g)≥(j−1)e at our unit reciprocal variables. Its mod3 reduction by exact expansion is
   g_0(S,U)=−(S−U)²[(S−U)²+1].                   (1)
This proves the first statement.

Frobenius on reciprocal amplitudes is
   φ(S)=S³/(1+3S)², φ(U)=U³/(1+3U)²,
with unit denominators. Define g_2=(g∘φ−g³)/3 and g_3=(g_2∘φ−g_2³)/3; their coefficients are 3-adically integral rational functions at units because φ reduces to coordinatewise cube and coefficients reduce to F3. Frobenius and valuation invariance imply v(g_2)≥(j−2)e, v(g_3)≥(j−3)e whenever relevant. To compute g_2 mod9 exactly, use φ(S)≡S³−6S⁴ mod27 (series (1+3S)^−2 has next coefficient 27S², zero modulo27). Compose g modulo27, subtract its cube, divide integer coefficients by3. To compute g_3 mod3, repeat with g_2 mod9 and φ mod9. Higher omitted terms divisible by the respective required modulus, so no hidden precision loss under division by3. This gives finite polynomial computations only.

## 3. Mod27 and mod81 polynomial certificates
Use F9=F3[i] with i²=−1. The checker forms g_0 exactly, g_2 mod9 and g_3 mod3 by the preceding procedure. In the distinct branch choose orientation t=s+i. Its evaluated g_2 mod3 is
   R_0(s)=2s^9+s^6+2i s³+2s²+(1+2i)s.
The exact factorization over F9, with coefficients represented literally, is
   R_0(X)=X(X²+1)(X+1+2i)²(X+2+2i)
          [2X³+X²+(2+i)X+1].
The cubic has no root in F9 (all nine tested), hence irreducible cubic. Thus all roots of R_0 belong to F9 or its degree-three extension F_{3^6}. Also the checker computes both monic gcds
   gcd(R_0(X),R_0(X+i)) = gcd(R_0(X),R_0(X−i)) = X(X²+1).
If three distinct values occurred along two mod27 edges, (1) would force the three values to be s,s+i,s−i in some order. Orient the two consecutive edges in the same +i direction (reverse the path if needed). Both R_0(s) and R_0(s+i) would vanish, forcing s=0 or ±i, so the three reciprocal values include zero. Impossible because P,Q units. This proves the mod27 path statement.

With mod81, additionally g_3(s,s+i)=0. The monic gcd computed in F9 is
   gcd(R_0(X),g_3(X,X+i))
     = X(X²+1)(X+1+2i)²(X+2+2i).
Both s,t are nonzero. Thus the allowed oriented reciprocal pairs (up to switching sign of i or swapping endpoints) are (i,−i), (2+i,2−i), (1+i,1−i). Inverting gives P,Q residue pairs (−i,i), (1+i,1−i), (2+i,2−i), respectively, in F9.

## 4. Exact torsion lifting at mod81
If P,Q have equal residue, then in residue ̅x²+̅x^(-2)=̅y²+̅y^(-2), so ̅x=±̅y^{±1}. Teich lift injectivity on prime-to3 roots gives exactly x=±y^{±1}, hence P=Q. Then R=T requires trace c=±(P+2)=trace of a prime-to3 root ±x². The mod3 equation already forces ̅z to be one of the two inverse roots of that trace equation. Again uniqueness of Teich lift gives exactly that z or its inverse. Thus F=0.

In the distinct branch mod81, P,Q residues lie in F9. For x, this means the residue of (x−x^(-1))² is fixed by 9th power. Hence ̅x^9=±̅x^{±1} by the same trace identity, and Teich lifting gives exact x^9=±x^{±1}. Thus x^16=1 or x^20=1. The same holds for y. Listing possible P=x²+x^(-2)−2 values for those orders yields
   0, −2, −4,
   −2±√2,
   (−3±√5)/2,
   (−5±√5)/2.
Indeed x² has order dividing 8 or10, whose cosine traces give precisely those listed quantities. Excluding P=0 or residue zero, the eight remaining possibilities have pairwise distinct residues in F9: −2→1, −4→2; the √2 pair gives 1±i, the first √5 pair gives ±i, and the second √5 pair gives 2±i. (Each chosen local square-root sign can interchange its pair, harmless.) The three distinct residue pairs of §3 therefore give exactly the three conjugate pairs of P,Q stated in §1, not an approximation.

For those pairs the sums and products are respectively (−3,1), (−4,2), (−5,5), so T is respectively −2, −2, 0. Thus the required trace c0=T/(ab) has exact square 4,2,0; it equals a trace of a prime-to-3 root η (orders dividing 2,8,4 respectively). The actual mod3 chord equation forces ̅z to be one of the two roots of that same trace, hence ̅η or ̅η^(-1), including the repeated-root cases. Teich uniqueness again gives exactly z=η or η^(-1) and F=0. This proves the mod81 rigidity.

## 5. Applicability and separations
Given an actual zero-depth angular chord whose three coordinates x_actual,y_actual,z_actual are local units, let x,y,z be their prime-to-3 Teich lifts (residue roots). If each actual coordinate divided by its Teich lift is ≡1 mod3^j, then the integral Laurent chord polynomial has F(x,y,z)≡F(actual)=0 mod3^j. This follows because all coordinates units, so positive and negative integral powers preserve congruences. Hence the conclusions above apply to such **specifically sufficiently deep principal-perturbation edges**. In particular if j≥4 the Teich chord is exact. It is NOT enough that the actual chord's self amplitudes have valuation zero; their principal parts may be shallow, contain p-primary torsion, or cross depth may be low. The theorem does not assert mod9 or mod81 for every zero-depth edge. Connecting the required deep perturbation conditions to the final four-level free-valuation geometry is a separate step.

The checker is a small deterministic exact polynomial computation and F9 Euclidean gcd/factorization. No enumeration of arbitrary fields or numerical approximation, and no claim of full rank-one or plane exclusion.
