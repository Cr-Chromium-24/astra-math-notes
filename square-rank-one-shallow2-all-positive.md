# Rank-one full-square residual: elimination of ALL positive common shallow 2-adic self ideals

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This supersedes provisional noncritical shallow calculations by one argument covering every 0<α<=v(2), including dyadic critical values and arbitrary roots-of-unity twists. Combined with square-rank-one-deep2-unit-place.md, it excludes every positive common 2-adic self ideal at a local-unit place. It does not treat α=0.

## 1. Scope and exact geometric input

The full-square residual has five distinct rooted radii, three cores and two outsiders. All nine cross types joining pairs except the outsider pair exist. Every three-element subset of roots has an available selected rooted path (possibly after one allowed named-radius cut), except the core triple, for which a genuine selected triangle exists. Also each of the nine actual cross types belongs to at least one available path. These assertions are exact consequences of the four full-square menus; see verify-rank-eight-seven-square-nine-paths-triangle.js (PASS). Other selector components are isolated self rings, a disjoint rooted pair, or the already extendable cut pendants.

The physical half-self and actual cross angular units lie in a rank-one finitely generated multiplicative group of algebraic complex numbers on the unit circle:
    x_i=ζ_i t^{m_i}, z_ij=η_ij t^{p_ij},
with roots of unity ζ_i,η_ij and a common non-torsion generator t. The full self rotation u_i=x_i². Put a_i=x_i−x_i^{-1}. For actual cross types the exact chord law is
    z_ij+z_ij^{-1} = a_i/a_j+a_j/a_i+a_i a_j.
The earlier local arithmetic theorem gives at any finite place where t is a local unit the equality v(a_i)=v(u_i−1)=α across all five roots. We use the place above 2, with e=v(2)>0, and assume **0<α<=e**. In particular x_i,z_ij are local units. We will exhibit one legitimate 3-colorable selector, contradicting non-six-colorability.

We may extend the number field by finitely many roots of unity, always extending the given place and retaining the same value normalization v(2)=e. Such extra roots are complex angular units; multiplying the generator by a root of unity changes only the torsion factors, not actual geometric units.

## 2. Optimally torsion-normalized generator at a 2-adic place

We give complete proof of the elementary local statement needed below. For h>0 define a strictly increasing continuous function F(h) as follows:
- F(h)=h if h>e;
- if h<=e, let n>=1 be the least integer for which 2^n h>e, and put F(h)=2^n h−ne.
Adjacent definitions agree at h=e/2^k; there F(h)=(1−k)e. The function maps (0,infinity) bijectively onto R and F(2h)=F(h)+e whenever h<=e.

For any principal local unit w (v(w−1)=h>0), its extended local logarithm satisfies
    v(log w)>=F(h),
with equality if h is not critical (h≠e/2^k). Indeed the exact squaring identity (1+s)^2−1=2s+s² gives next depth 2h if h<e, h+e if h>e, and >=2e if h=e. Iterate until depth>e, where log is an injective valuation-preserving homomorphism. Divide by the appropriate power of 2. The extended log on all local units is defined by powering into this deep subgroup and dividing, vanishes on roots of unity, and has no non-torsion kernel: a local unit whose log is zero has a power in the injective deep subgroup equal to one. A global algebraic non-torsion unit therefore has nonzero log in any embedding.

At a critical depth h=e/2^k, strict inequality v(log w)>F(h) holds exactly when the first equality-depth squaring has strict cancellation, in the following precise sense. Put ε=w−1. For the first k squarings the current depth is strictly below e and the leading term is the square of the previous leading term. Thus y=w^{2^k}−1 has depth e and differs from ε^{2^k} by terms of greater depth. The next squared difference is 2y+y²=4[(y/2)+(y/2)^2]. Its valuation exceeds 2e exactly when the nonzero residue of y/2 equals 1 (a nonzero root of X+X² in characteristic 2). If equality 2e holds, the deep logarithm gives v(log w)=F(h); if strict, the valuation is larger (including infinity). Hence strict log gain is equivalent to residue ε^{2^k}/2=1.

First multiply t by an odd-order Teichmuller root of unity to remove its nontrivial residue (the residue field is finite); call the resulting principal unit s. The valuation β=v(log s)=v(log t) is finite. We can multiply s by further roots of unity so that
    v(s−1)=F^{-1}(β).
To prove this, if current depth is smaller than target, it is a critical h=e/2^k with the strict gain just described. Choose a primitive 2^{k+1}-th root of unity ρ in the algebraic closure (k=0 means ρ=−1), and extend the number field if needed. Its depth is h (standard cyclotomic identity, also inductively from squaring and v(−1−1)=e); its log is zero, so its leading residue (ρ−1)^{2^k}/2 equals 1 by the same strict-gain rule. The residues of (s−1)/(ρ−1) then have 2^k-th power 1. Frobenius is injective in the residue field, so this ratio has residue 1, i.e. v(s/ρ−1)>h. The log and β are unchanged. If still below target the new depth must again be critical. There are finitely many critical depths between the strictly positive initial depth and finite target. Repetition terminates at the target (a higher value is ruled out by v(log)>=F(depth)).

For this torsion-normalized s, every nonzero integer m satisfies
    d(m):=v(s^m−1)=F^{-1}(β+v_2(m)e).
Proof: negative and odd powers preserve positive unit depth (the finite odd geometric sum is a local unit; inverses preserve depth). For squaring at depth below e or above e use the exact rule; at h=e the possible strict cancellation is ruled out by the log upper bound on depth, since log valuation increases by e and F(2e)=2e. Induction gives the formula. Set d(0)=infinity. The formula remains true after further finite field extensions.

Most importantly no torsion factor can improve this depth: if λ is any principal root of unity, 
    v(λ s^m−1)=min(v(λ−1),d(m)).
For unequal depths this is the exact depth of a product of principal units. If equal and m≠0, the product has at least that depth and its log valuation is still β+v_2(m)e; the general logarithm inequality and strict monotonicity of F prevent any improvement. If m=0 or λ=1 the identity is immediate. This proves the required optimality uniformly for all exponents and torsion factors.

## 3. At most three nonzero local classes, and their leading residues

Let h=α/2, so 0<h<=e/2. Since u_i=x_i² and v(u_i−1)=α, the residue of x_i is 1 (the multiplicative residue group has odd order), and the exact squaring rule forces v(x_i−1)=h: a depth at least e would give a squared depth at least 2e>α. Reexpress all x_i=λ_i s^{m_i} with the optimally normalized s of Section 2. Each λ_i is a principal root of unity (because x_i and s are principal), hence of 2-power order. By the min formula both λ_i and s^{m_i} have depth at least h (or are 1).

For a real valuation threshold b>0 write U_b={w: v(w−1)>=b}, a subgroup of local units (including 1). The quotient U_h/U_α is an abelian group of exponent at most 2 because squaring a depth>=h unit has depth>=min(2h,h+e)=α. Regard it as a vector space over F2. The powers s^m lying in U_h form a subgroup of the infinite cyclic group generated by s, so their images in this exponent-2 quotient generate a space of dimension at most one. The principal roots of unity of depth at least h form a finite cyclic 2-group (primitive 2^k-th roots have depth e/2^{k−1}, which tends to zero). Their images also generate dimension at most one. Thus all five x_i classes lie in a vector subspace of dimension at most two. Because each actual x_i has depth exactly h<α, no class is zero. There can be at most three distinct classes.

For depth b with nonempty actual layer, choose an element c_b of valuation b (e.g. some x_i−1 when b=h). Define the leading-residue homomorphism
    l_b: U_b -> residue field, l_b(w)= residue((w−1)/c_b).
Multiplication gives addition because the product-error term has depth at least 2b>b. Its kernel consists of units of depth strictly greater than b. The map l_h factors through U_h/U_α. If all three nonzero classes occur among the x_i, their leading residues are three distinct nonzero elements: if two distinct nonzero classes had equal nonzero leading residues, their sum, the third nonzero class of this two-dimensional space, would have lead zero. But the third class occurs as some actual x_i of exact depth h, contradiction. This observation does not require any assumption about equal logarithm valuations or about torsion order.

The leading residues of u_i at depth α, and of a_i=(u_i−1)/x_i at depth α, agree with the square of those of x_i at depth h up to a single common nonzero scaling constant (use c_α=c_h²). In fact h<e, so the 2(x_i−1) term in x_i²−1 has valuation e+h>2h=α, while (x_i−1)^2 has depth α; x_i residue is 1. Thus same-class roots have identical nonzero full-self leading residues; if all three classes occur, distinct classes have distinct full-self leads by Frobenius injectivity.

## 4. Cross behavior within and between local classes

Consider an actual cross ij. If x_i and x_j have the same class modulo U_α, v(x_i/x_j−1)>=α, and also
    v(x_ix_j−1) = v((x_i/x_j)u_j−1)>=α.
Using the elementary factorization
    a_i−a_j = (x_i−x_j)(1+1/(x_ix_j)),
the first factor has depth>=α and the second has valuation>=min(e,α)=α, since 1+x_ix_j=2+(x_ix_j−1) and x_ix_j is a unit. Therefore v(a_i−a_j)>=2α. The chord law written as
    (z_ij−1)^2/z_ij = (a_i−a_j)^2/(a_i a_j)+a_i a_j
gives v(z_ij−1)>=α, since both terms on the right have valuation at least 2α. Consequently z_ij lies in U_α and its square has depth strictly greater than α. This reasoning includes α=e and cancellations.

If instead the two x_i classes have distinct leading residues, then a_i/a_j has residue q≠1, q nonzero. The chord law reduces to
    residue(z_ij)+residue(z_ij)^{-1}=q+q^{-1}
because a_i a_j has strictly positive valuation. Its roots are precisely q,q^{-1} (factor the quadratic X²−(q+q^{-1})X+1), so residue(z_ij) is nontrivial. In characteristic 2 it has odd finite multiplicative order O>=3 in a finite residue field containing the angular units. This is the only between-class information required.

## 5. Coloring a selected component

We use additive phase characters of the angular rotation subgroup of the selected component, with values in R/Z; choose a basepoint independently in each coset of this subgroup in the circle. Three colors are the three half-open thirds of phase. A phase difference in the closed band I=[1/3,2/3] makes colors distinct. Self phases 1/2 are proper. On a cross between two rings, with shifts ±c, one can choose a leaf phase offset making both cross phase differences lie in I whenever ||χ(2c)||<=1/3, because two circle points at that distance fit in a translate of the closed arc I. In multiplicative angular notation the doubled rotation is z². For a path the two leaf offsets are independent.

Case A: some class contains at least three of the five roots. Select those three; if they are the core triple use the genuine triangle, otherwise an available path. On U_α choose a linear form over F2 on the residue vector space taking value 1 on their common nonzero full-self lead, and let χ_0 be that form composed with l_α and divided by 2 (mapped to R/Z). All their own rotations now have phase 1/2. All selected crosses are within the class; by Section 4 their squares have zero leading residue and hence phase 0. For a path choose leaf shifts as above. For a triangle, each actual cross phase is 0 or 1/2. Changing a ring offset by 1/2 toggles its two incident cross phases; the parity of the number of half-turn edges is the sole invariant. If even, offset gauges make all three cross phases 0, then use distinct offsets 0,1/3,2/3 to make every cross proper. If odd, offset gauges make all three cross phases 1/2, already proper. The self phases are not changed. All signs and exact boundary cases are proper.

Case B: no class has three roots. With five roots and at most three classes, all three nonzero classes must occur in sizes 2,2,1. At least one of the two repeated pairs is an actual cross (only the outsider pair is missing). Pick that pair and an available path containing that edge, using a third root from another class (automatically, since the pair already exhausts its class). The path's other cross is between distinct classes with distinct leading residues, by Section 3.

The subgroup H_0 of angular rotations generated by the three full self steps and the within-class actual cross lies in U_α. Choose a linear form on its residue vector space taking value 1 on the two (or fewer) distinct nonzero full-self leads: two distinct nonzero vectors are independent over F2, so such a form exists. Define χ_0 via l_α and division by 2. All three selfs have phase 1/2 and the within-class doubled cross has phase 0. Let z be the between-class actual cross rotation. Its coset in the group generated by H_0 and z modulo H_0 has order r either infinite, or divisible by its nontrivial odd residue order O>=3 (H_0 has residue 1). Extend χ_0 to this larger subgroup. If r is infinite, χ(z) can be chosen freely; if finite, the r allowed phases are the r equally spaced roots of χ_0(z^r), in additive phase notation. Their doubles run through r/gcd(r,2)>=3 equally spaced phases. Some doubled phase has circular distance <=1/3 from 0. Pick that extension. The within-class doubled phase remains zero, and the other doubled phase is good, so the two leaf offsets make the path proper.

Thus in both cases one actually available selector has a proper 3-coloring on its chosen component. Extend independently over isolated self rings and the disjoint rooted pair, and over any cut pendants exactly as in the prior parity-selector theorem. The full graph is six-colorable, contradiction.

## Conclusion and scope

Every rank-one square residual with a local-unit place above 2 and common 0<α<=e is excluded, with no restriction on torsion orders, ramification, or the self free-exponent distribution. Together with square-rank-one-deep2-unit-place.md, this proves that at every local-unit place above 2 the common self value α must be ZERO. The proof also gives an alternate, shorter coloring mechanism than the earlier deep congruence approach in the shallow range. For an algebraic-unit generator, the common self ideal must now be prime to 2 and 3; this does not rule out unit ideals or positive factors over other primes. This theorem does not resolve the remaining rank-one full-square branch or the full Hadwiger–Nelson problem.
