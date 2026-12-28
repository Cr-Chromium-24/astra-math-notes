# Four-coloring an infinite thick Gaussian multiplicative unit-direction family

Author manuscript, exact construction. Collaboration: the Gaussian pentagon direction family was defined in the companion specialization manuscript; the finite-field collapse, coloring, and unbounded-divisibility construction below are an independent constructive result.

## 1. Physical family and graph

For a positive integer M let D=(15M²−4)(M²+4)>0, r=√D/(M²+4) with the positive real square root, A=−1/4+i/(2M), u=A(1+i r), v=A(1−i r). Since 1+r²=16M²/(M²+4) and |A|²=(M²+4)/(16M²), both u and v have physical absolute value 1. Their conjugates are their inverses. Also 1+u+u⁻¹+v+v⁻¹=0 because u+v=2A and 2(A+conj(A))=−1. Define the actual unit-direction set Γ_M=<i,u,v> multiplicatively, namely all i^a u^m v^n for integers a,m,n. It includes negatives (i²=−1) and the coupled odd relation. We seek a proper coloring for these actual unit directions, not arbitrary directions of unit norm in the field.

Let R=Z[1/L,i,√D]⊂C with L=4M(M²+4). It is an additive subgroup containing Γ_M (u,v have denominators dividing powers of L; their inverses are obtained by physical conjugation, which preserves R). If a homomorphism R→F_p²-algebra is available, any additive character of the target pulls back to an additive character of R. Color R by four equal half-open bands on the resulting circle. If every Γ_M step has phase in [1/4,3/4], the coloring is proper, since two points in the same band have circular difference strictly less than 1/4 in distance to zero. Color every additive coset of R in C using an arbitrary coset representative and this same rule; all Γ_M edges stay inside a coset. This proves a coloring of the whole plane for this direction menu.

## 2. Finite-field collapse

Suppose p is an odd prime with p≡3 mod4, p≠3, and m=M mod p satisfies m²=4/3 in F_p. Then m≠0, m²+4=16/3≠0, so p∤L. Let K=F_p[j]/(j²+1)=F_{p²}; the latter is a field as −1 is not a square. The square-root evaluation d=√D mod p exists: choose d=(m²+4)·3m/2, whose square is (15m²−4)(m²+4). If D is not a square in Z, then 1,i,√D,i√D are Q-linearly independent, as √D is real irrational. Hence R has a unique representation as Z[1/L]-linear combinations of these four monomials and their reduction with i→j, √D→d is a well-defined ring map respecting the two quadratic relations. If D is a square, use the actual integral √D modulo p instead; it is either d or −d, and the result below is invariant under the swap. This handles all M in scope, without a nonsquare assumption.

At d/(m²+4)=3m/2 the two unit directions reduce to
\[
 u\mapsto -1,\qquad v\mapsto w=1/2+j/m .
\]
Indeed A(1+j·3m/2) has real part −1/4−3/4 and imaginary part (4−3m²)/(8m)=0; the other sign gives 1/2+j/m. With d replaced by −d the roles swap. Now 1/m²=3/4, so w²−w+1=0, w³=−1, and w has multiplicative order 6 for p≠2,3. Since j has order 4 and both lie in the field's multiplicative group, their generated subgroup has exactly 12 elements (intersection {±1} and products j^a w^b, a∈{0,1}, b=0..5). Thus the Γ_M image is exactly this 12-element set.

For the additive map α(x+yj)↦α(x+y) (ordinary F_p linear map followed by division by p modulo 1), the projections of all 12 elements are precisely the six signed scalar values
\[
 \pm\alpha,\quad \pm\alpha Y,\quad \pm\alpha(1-Y),
 \qquad Y=(1+t)/2,\quad t=2/m,\quad t²=3.
\]
This follows by expanding w^b and j w^b: the real/imaginary coordinate sums are ±1, or ±(1/2±1/m). Multiplicities are immaterial.

### Exact example (all primes below 103 present)

M₀=∏_{3≤q<103, q prime}q=116431182179248680450031658440253681535. Take p=251; M₀≡33 mod251, M₀²≡85=4/3, D≡169. Choose √D→13, r→175, A→188+232j. Then u→−1=250, v→126+213j. For α=76, the 12 phases before division by 251 are
\[
76,76,86,86,89,89,162,162,165,165,175,175.
\]
Minimum circular distance from 0 is 76/251>1/4. The other root and the congruence M≡−33 mod251 produce the same residue multiset. Therefore the entire infinite direction menu Γ_M is four-colorable for M≡±33 mod251, not merely its bounded-power submenus. This includes the stated M₀ and arbitrary CRT divisibility requirements by integers prime to 251.

The companion verifier `verify-gaussian-pentagon-group.js` checks the explicit residue, norm, group closure and phase table by exact integer arithmetic. Actual replay from persisted script passed. It also checks three more explicit primes 2339, 2351, 2399; those are examples only, not evidence for the following unbounded theorem.

## 3. Uniform large-prime phase choice, no unbounded search

Suppose p>2304 and the conditions of §2 hold. For the corresponding Y, 2Y²−2Y−1=0 in F_p. Use the integral lattice
\[
\Lambda=\{(a,b)\in\mathbb Z²: b\equiv Ya\pmod p\}.
\]
Its index/determinant is p (the map (a,b)↦b−Ya mod p is onto). For any nonzero (a,b)∈Λ, Q(a,b)=2b²−2ab−a² is a nonzero integer divisible by p. Nonzero follows as a=0 gives nonzero 2b², and a≠0 would otherwise give irrational b/a=(1±√3)/2. Since |Q|≤3(a²+b²), the shortest lattice vector w has length ≥√(p/3). By the pigeonhole principle on the grid {0,...,floor√p}², more than p points, two have same image b−Ya, so |w|≤√(2p).

As w is shortest nonzero, it is primitive in Λ and can be extended to a lattice basis w,z. Subtract an integer multiple of w from z so its component along w is at most |w|/2 in absolute value; its perpendicular component has magnitude p/|w|. Thus |z|²≤|w|²/4+p²/|w|²≤(1/2+3)p. Rounding in this basis gives every point of R² within distance (|w|+|z|)/2<2√p of a lattice point.

In particular choose (a,b)∈Λ within 2√p of (p/3,2p/3). The scalar character with α=a mod p gives the three phase representatives a/p,b/p,(a−b)/p modulo 1. Their respective target values are 1/3, 2/3, −1/3; the absolute errors are <2/√p,<2/√p,<4/√p. As p>2304 gives 4/√p<1/12, all three circular distances from an integer are strictly >1/4. The ± signs preserve that. §1 now supplies a four-coloring for all Γ_M. This is a symbolic proof for every such p, not a finite scan, and does not require searching α.

## 4. Arbitrarily thick arithmetic parameters

There are arbitrarily large primes p≡3 mod4 for which 3 is a quadratic residue. Elementary proof: if the set of those primes other than 3 were finite, take a positive odd integer n, n>√3, divisible by all of them but not by 3. The integer (n²−3)/2 is positive odd and ≡3 mod4, since n²≡1 mod8. It is not divisible by 3 or any of the alleged finite list (n²−3≡−3 mod those primes). An odd prime divisor p≡3 mod4 must exist, and n²≡3 mod p gives the contradiction. Such primes are p≡11 mod12 by quadratic reciprocity, but that classification is not needed here.

Given any finite collection of prescribed odd prime-power divisibilities for M, choose p>2304 qualifying above and larger than every prescribed prime. Choose m mod p satisfying m²=4/3 (possible since 3 is a square), then use the Chinese remainder theorem to take positive odd M with those divisibilities and M≡m mod p. There are infinitely many such M in an arithmetic progression. Thus even parameters arbitrarily thick at small primes have actual entire monomial unit-direction graphs admitting four-colorings. The specific p=251 construction is a small exact example of this mechanism; the large-prime theorem handles arbitrary prescribed thickness by selecting p outside that set.

## 5. Scope and caution

The result is an explicit positive construction for the Gaussian multiplicative family defined in the companion specialization manuscript, including its coupled five-step relation and all powers of both physical generators. The result bounds chromatic number by 4 and does not assert exact chromatic number 4. It rules out using this alone as a universally six-forcing example or treating failures of small-modulus characters as evidence of non-six-colorability. It does not show that an arbitrarily specified M satisfies a suitable congruence, that the additive ring R's *other* actual unit directions can be included in the coloring, or that all units of the real algebraic field map to this multiplicative subgroup. In particular it says nothing about the arbitrary-plane six-color question or the elliptic iteration family unless its full image is checked separately.
