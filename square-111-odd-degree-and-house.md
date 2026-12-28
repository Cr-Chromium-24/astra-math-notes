# Odd relative cyclotomic degrees excluded; repeated high outsider speeds bound degree

Research note, 29 December 2026. Developed with GPT-6.2 Astra Ultra; proof independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. Scope: the actual rank-one algebraic-unit five-root h=8,d=7 obstruction with three nontorsion equal-speed cores 111 and two nonadjacent torsion outsiders. Assume the outsiders' full orders are prime to three and both not prime powers, hence their radii and all self amplitudes are algebraic units by the previously established [common chord ideals](square-rank-one-unit-ideal-arch-bounds.md) and [prime-power exclusion](square-111-prime-power-outsider.md). Use the already established geometric max<2 and minimum<1/sqrt(3), and the genuine full-square selector/actual two-core subgroup containment. Part II additionally uses the [quadratic exclusion](square-111-quadratic-exclusion.md); Part III also uses the [zero-spoke exclusion](square-111-quartic-zero-spoke.md) and [unit-speed exclusion](square-111-no-resonant-spoke.md). These are constraints in the remaining rank-one 111 family, not a whole-plane claim.

Write E=Q(all complex roots of unity). Let t be a primitive generator of the actual angular group's free quotient, an algebraic unit of unit modulus physically, and K=E(t). All actual angle generators (the five half selfs and nine ordinary crosses) are roots of unity times integer powers of t.

## I. No odd relative degree, unconditionally in this outsider-order branch

Let f(W) be t's monic minimal polynomial over E, of degree d, nonzero constant coefficient. The physical complex conjugation c sends t to t^-1 and stabilizes E. Define the conjugate-reciprocal polynomial
                g(W)=W^d c(f)(1/W).
Here c(f) means coefficientwise conjugation. Substitution t gives zero because c(f)(t^-1)=c(f(t))=0. Hence g has the same degree d (constant coefficient f nonzero) and is a nonzero scalar multiple of f by its minimality. Thus the root set of f is invariant under z↦1/conj(z). No normality of K/E beyond its finite degree is needed.

For ANY automorphism sigma of E over Q, coefficientwise sigma commutes with complex conjugation c. Indeed E is the union of finite abelian cyclotomic fields. Therefore applying sigma to the equation g=scalar f gives the identical conjugate-reciprocal property for f^sigma. Its root set (all simple in characteristic zero) is partitioned into two-element orbits of z↦1/conj(z) and singletons exactly on the unit circle. If d is odd, at least one root has modulus one. Since f^sigma is the genuine transformed irreducible polynomial, any chosen root extends sigma to an embedding of K. Choose one of these unit-modulus roots: all actual angle generators, being integer powers of t times roots of unity, then have unit-modulus images in THIS ONE common physical embedding. The signed true-chord transfer gives all geometric bounds for it, not separate independently chosen images of the rings.

Thus under odd relative degree EVERY primitive conjugation of the two outsider torsion phases has a simultaneous physical full extension. If either outsider full order N>=13 take its first primitive phase (an automorphism of its finite cyclotomic field, which extends to E). Its radius is 1/(2sin(pi/N))>2, contradiction. Consequently both orders≤12. The prime-to-three, non-prime-power condition forces both to be 10; distinct positive radii are the golden conjugate pair (sqrt(5)±1)/2. Every core touches the larger one by a true unit chord, so its radius≥(sqrt(5)−1)/2>1/sqrt(3), and both outsider radii also exceed this threshold. This violates the previously established minimum bound.

Therefore d must be EVEN. This is an elementary general obstruction, not merely exclusion of d=3. It does not require the separate quadratic theorem, but in conjunction with that theorem forces d≥4. Its only geometric hypotheses are the actual rank-one physical conjugation transfer and the two outsider bounds already stated.

## II. Equal nonzero free speeds to the SAME outsider from different cores imply relative degree 4 or 6

Let two distinct cores have half angles x_i,x_j with equal oriented free projection, so x_i/x_j=eta is torsion and eta²≠1 (distinct full self radii). Suppose two ordinary actual crosses to the same torsion outsider both have equal nonzero absolute free coefficient, orient their signs so z_j=xi z_i with xi torsion. Put a_i=x_i−x_i^-1, a_j=x_j−x_j^-1, b=y−y^-1 for the outsider, and H=(1+b²)/b. Here H nonzero since b²=-1 would mean outsider full order six, already excluded. All a and b are units. Actual chord identities give the two traces
                f_i=z_i+z_i^-1=H a_i+b/a_i,
                f_j=z_j+z_j^-1=H a_j+b/a_j.

We use the exact field equality E(x_i)=E(X_i)=K from the earlier full 111 core-triangle degree argument. The equality E(x_i)=K alone follows directly: each embedding of K over E(x_i) changes t by a root of unity, fixes the three oriented half-selfs and the torsion outsider half-selfs, hence fixes every true cross trace. A non-torsion cross cannot map to its inverse (its ratio to its own image is torsion); torsion crosses are fixed over E. Thus every angle generator is fixed, forcing the extension degree one. E(X_i)=E(x_i) also follows by the previous sign/paired-matching lemma, and is used here.

If xi=±1, f_j=±f_i. Subtracting yields (a_j∓a_i)(H∓b/(a_i a_j))=0 with the same correlated signs. The first factor nonzero by distinct core radii, so C=a_i a_j=± b/H belongs to E. But C=V+V^-1−s for V=x_i x_j, s=eta+eta^-1∈E. As V is a torsion multiple of X_i=x_i², K=E(V) then has degree≤2. Both degree1 and degree2 have already been excluded. Thus xi is not ±1.

For c=xi+xi^-1∈E the two actual traces satisfy exactly
             f_i²+f_j²−c f_i f_j=4−c²
by multiplying their two reciprocal Laurent terms. Multiply this identity by C² and write
             a_i²+a_j²=s C+s²−4,
(the same exact expansion used in the core chord argument). One obtains the cubic equation over E
 (H² C²+b²) [(s−c) C+(s²−4)]
      + H b C [(4−c s) C−c(s²−4)]
      −(4−c²) C² =0.
It is not identically zero: constant term b²(s²−4) nonzero because b≠0 and eta≠±1. Thus C has relative degree at most three. Since K=E(V) and V²−(C+s)V+1=0, d=[K:E] is at most six and equals e or 2e for some e≤3. Combined with the pure odd-degree exclusion in Part I and separate quadratic exclusion this leaves ONLY d=4 or 6. If s=c the cubic leading term vanishes, so e≤2 and only d=4 survives. This is an actual joint-field deduction using the two real crossings, not a claim that simultaneous equal-speed geometry at arbitrary unrelated rings is impossible.

## III. A high relative degree forces small core-house

Assume now the six ordinary outsider crosses have no zero free coefficient and no absolute coefficient equal to the core half speed. At least one of the two T/U-oriented paths for every core pair has its doubled retained crossing in its actual pair core group: write W=D−Y and note W cannot equal both ±T and ±U because those outsider radii are distinct. The mixed-path lemma shown in the [quartic closure](square-111-quartic-zero-spoke.md) gives P∈<D,Y> whenever W differs from the corresponding outsider up to sign; it only needs T∈<W>, not W and T primitive. Thus among the six outsider spokes at least three have INTEGER free ratio k in absolute value (ordinary crossing free speed divided by core half free speed). None has k=0 or1 by the stated prior exclusions, so k≥2. Pigeonhole, at least TWO to one SAME outsider.

At any joint complex embedding let L denote the common modulus of all three core half angles. Suppose L≥9/4. Let B=|b|≤2 for the torsion outsider and A=|(1+b²)/b|, I=L−1/L, J=L+1/L. At a controlled spoke with integer k≥2, actual chord gives
  L^k−L^-k <= |f| <= A J+B/I,
  L^k+L^-k >= |f| >= A I−B/I,
because |a_i| lies in [I,J], |z|=L^k after direction choice, and f=H a_i+b/a_i. If two controlled spokes to that same outsider had different k1<k2, these imply
     L^(k1+1)−L^(−k1−1)
        <= (J/I) (L^k1+L^(−k1)+B/I)+B/I.
Dividing by L^k1 and using k1>=2,B<=2 gives necessary
   L−L^-5 <= (J/I)(1+L^-4+2/(I L²)) +2/(I L²).
But the left side increases and the right side decreases for L>1 (J/I=(L²+1)/(L²−1)), and this inequality is strictly false already at L=9/4 by rational arithmetic: the positive margin is exactly 136514381/997928100. Thus at that joint embedding the two integer speeds must be equal, and the equality is in their actual absolute free coefficients, not only at that embedding. Part II then forces d≤6 (in fact 4 or6).

Consequently in every remaining configuration with d>=8, ALL embeddings of a core half angle have modulus <9/4. Its house is strictly below 9/4, uniformly for all actual core halves since their ratios torsion. Also for d>=8 no two equal nonzero absolute outsider free speeds to the same outsider from distinct cores are possible by II. These restrictions are absolute in d but do not close the remaining high-degree branch. A lower bound on primitive angular generator house cannot be assumed independent of this relative degree without a separate theorem. The entire current residual still needs further work.

