# Rank-one square exclusion at 5- and 7-adic unit places of intermediate positive common depth

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing local date). This is a new scoped arithmetic and character-coloring theorem, independent of finite residue-degree bounds. It does not cover zero, shallow, or arbitrarily deep common valuations at primes 5 and 7, nor close the algebraic-unit rank-one residual.

## Statement

In the full-square five-root residual with rank-one angular group, at a finite place over p=5 or p=7 where the generator t is a local unit, write e=v(p). If the common self depth α=v(x_i²−1)=v(a_i) satisfies
    e/(p−1) < α < e,
then one legitimate selected component is three-colorable, thus the configuration yields six colors of the original finite graph and cannot be a residual. For an algebraic-unit generator, positive common valuations in this entire interval are forbidden at every such place. Values α<=e/(p−1) and α>=e are not universally excluded by this theorem.

Inputs: five distinct rooted radii with three cores and two outsiders; exactly the nine actual cross types of K5 minus outsider pair; nine available rooted paths and a genuine core triangle, exact prior selector checker verify-rank-eight-seven-square-nine-paths-triangle.js. All self half-unit x_i and actual cross unit z_ij can be written as roots-of-unity factors times powers t^{m_i},t^{p_ij}; their common self depth at a local-unit place follows square-rank-one-unit-ideal-arch-bounds.md. Chord equation:
    a_i=x_i−x_i^-1,
    z+z^-1 = a_i/a_j+a_j/a_i+a_i a_j.

## 1. Deep p-adic logarithm and same-inverse-class edges

Since α>0 and p odd, x_i reduces to ±1; multiply by signs so all x_i principal units, without changing full rotation u_i=x_i². This may flip a_i sign, accommodated in any chord equation by changing sign of z for exactly one flipped half unit; angular free exponents and doubled cross z² unchanged. Each x_i has depth α, because x_i+1 is now a local unit and v(x_i²−1)=α.

For principal units at depth >e/(p−1), log and exp are the standard injective valuation-preserving pair. Extend log to all local units by powering into the deep group and dividing; it kills roots of unity. Thus
    log(x_i)=m_i L, L=log(t),
is nonzero of valuation α. Every m_i is nonzero and has the same v_p(m_i)=r; no torsion self can occur at this depth. Write normalized m_i'=m_i/p^r. Classify the five selfs by the inverse class {±m_i' mod p}; there are two such classes for p5 and three for p7.

If two selfs are in the same inverse class, invert one half-self if necessary (preserving both signs of the self step, and compensating z sign in chord law) so their normalized m' are congruent mod p. Then
    v(log(x_i/x_j)) = v((m_i−m_j)L) >= α+e > 2α.
The ratio belongs to the deep group, so the same lower bound holds for v(x_i/x_j−1). Since x_i,x_j have residue1, 1+1/(x_ix_j) has residue2, a local unit. By
    a_i−a_j=(x_i−x_j)(1+1/(x_ix_j))
we have v(a_i−a_j)>2α. The chord equation in equivalent form
    (z−1)^2/z = (a_i−a_j)^2/(a_i a_j)+a_i a_j
has unique lowest right term a_i a_j of depth2α. Consequently v(z−1)=α. Comparing leading residues after dividing by a_i²,
    ((z−1)/a_i)^2 has residue a_j/a_i=1,
so (z−1)/a_i has residue ±1. Here a_j/a_i residue is 1 from identical normalized free exponents and a_i leading term 2log(x_i). The unit z is deep, and log(z) has leading residue z−1. Therefore if p_ij is the cross free exponent,
    p_ij/(2m_i) has residue ±1 in F_p,
i.e. p_ij ≡ ±2m_i mod p^{r+1}. The actual cross sign previously adjusted does not change this exponent, and all same-class doubled cross residues are 1. The full self exponent is 2m_i and doubled cross exponent 2p_ij, so the latter is ±2 times the full-self generator in the order-p free quotient.

This argument relies on α<e for the strict inequality, not merely deep logarithm. More generally the same conclusion holds at any deep α if the chosen same-class normalized pair difference has v_p(m_i'−m_j')e>α.

For two different inverse classes, the ratio a_i/a_j reduces to some q∈F_p^× outside {±1}. The exact chord equation reduces to z+z^-1=q+q^-1, since a_i a_j has positive valuation. Thus residue(z) equals q or q^-1. Its square has order
    ell = 2 if p=5,  ell=3 if p=7,
because every nonzero element of F_p^× other than ±1 has square of that order for these primes. Any sign adjustment of z leaves the square unchanged. This identifies the key between-class residue step.

## 2. All same self class

If all five selfs are in one inverse class, choose a character from the free exponent mod p^{r+1} to R/Z sending their normalized full-self generator to 2/5 for p5 or 3/7 for p7. Then every self phase is ±2/5 or ±3/7, in the closed proper band I=[1/3,2/3]. By Section 1 every actual cross free exponent has the same inverse class as a full self, so both its signs are also in I. Equal ring offsets color any legitimate chosen component. Torsion factors are ignored by the free character. This already gives the contradiction via prior selector extension.

## 3. A suitable path whenever multiple classes occur

With five roots and at most p-class-count<=3 inverse classes, if not all one class there exists a repeated class whose pair is an actual edge. If the only repeated pair were exactly the outsider pair (the unique missing edge), the remaining three cores would need three different other classes, requiring at least four classes in total. If a repeated class has >=3 roots, at least one of its pairs is actual anyway.

There is an available path with a within-class actual edge and a third root of different class. To see this, pick a class with an actual repeated pair. If it has two cores and some different-class outsider, use their available core-pair/outsider path (either orientation). If one of its core roots and an outsider are in the class, and another outsider is outside the class, use the both-outsider path centered at that core. The remaining possibility is that both outsiders are in the class and it has a core root; any root outside the class is then a core. Take the same-class core, a different-class core and the outsider for which the directed core pair has the same-class core as middle (opposite cycles guarantee one). This yields the desired within-class spoke and between-class core edge. These cases exhaust an actual repeated pair; if a class only has the two outsiders, use a different repeated actual class as above. In the chosen path the middle and one leaf are in the same class, the other leaf has a different class.

## 4. Exact finite-quotient path coloring with a between-class residue step

Use additive angular group notation for this path. Denote its full self steps B (middle), A (same-class leaf), C (different-class leaf). Denote its actual cross steps by c_s and c_d, with both signs retained. Shift each leaf's angle coordinate by one of its cross steps; then in these coordinates its two middle neighbors are at offsets 0 and D=2c_s, or 0 and E=2c_d, respectively (sign of doubled step can be chosen by opposite gauge). All edges now preserve cosets of the angular subgroup generated by A,B,C,D,E, and we can color each coset independently.

Map that subgroup to the finite abelian group
    Z/p^{r+1} × <residue(E)>
using the free exponent on the first factor, and angular residue on the second. This is well-defined because all self residues and the same-class doubled cross residue are1, while residue(E) has order ell. Denote the image of B by B again. It generates a subgroup H of order p. A=±B; C=±d B for d=2 if p5 or d=2,3 if p7. D=±2B with residue1; choose the leaf gauge sign to take D=2B. The entire image group G of these generators is generated by H and E. The coset order L of E mod H is divisible by ell, in particular L>=ell; for some s mod p, L E=sB.

Use canonical coordinates for G, (j,k) representing jE+kB, 0<=j<L, k mod p. Every self edge remains inside one j layer at shifts ±1,±1,±d in the respective rings. The within-class leaf seeks distinct color from the middle at k,k+2 in that layer. The different-class leaf in layer j seeks distinct color from the middle at (j,k) and (j+1,k), except wrap j=L−1 where the second neighbor is (0,k+s).

For the base case of ell layers, realize this same group and twist structure by the cyclic quotient Z/(p ell). Take B=ell, D=2ell, C=d ell. Choose e_0 mod p ell satisfying e_0=1 mod ell, e_0=s mod p (CRT since p and ell coprime). Then E=e_0 has coset order ell and ell E=s B. For p=5,ell=2,d=2, all five s are certified. For p=7,ell=3,d=2,3, all fourteen combinations are certified. Explicit proper arrays are frozen in verify-rank-one-positive-depth-p57.js: replay verifies all three self shifts and both cross neighbors in each vertex index, 19 arrays and 2408 exact edge comparisons. These are sufficient positive finite colorings.

To extend from ell layers to arbitrary L>=ell with the same twist s, let B_j,A_j,C_j be the base middle/same-leaf/different-leaf arrays in the canonical jE+kB coordinates. Insert L−ell repeated copies of the pair (B_0,A_0) immediately before the original sequence B_0,...,B_(ell−1). All within-layer restrictions persist. For each additional transition from B_0 to B_0, color its different-class leaf on the cycle k→k+d mod p with the list of the two hues other than B_0(k), since both cross neighbors there have color B_0(k). These two-element lists are not all identical because B_0 is a proper, nonconstant self p-cycle coloring. An odd cycle with two-element lists not all identical is list-colorable: choose two adjacent differing lists, start at a color in the first but absent from the second, then greedily color around the other direction ending at the second vertex, which automatically differs from the initial color and can avoid its previous neighbor. This applies because d nonzero mod p makes one p-cycle. The original ell transitions and final wrap twist s use their base C_j arrays exactly. Thus the padded configuration is properly 3colored.

Pull back the finite quotient coloring in each angular coset with the chosen leaf gauges to color the actual path; both signs of every physical rotation included. Other components extend by earlier exact selector lemmas and yield six colors of the finite graph.

## Conclusion

The specified positive depth α interval at 5 and 7 is impossible in a rank-one full-square residual. The proof applies for arbitrary local residue degrees and torsion twists, including an algebraic-unit generator, and relies on neither archimedean winding magnitude nor a finite bound on field degree. It supplements the known complete positive-depth exclusions at primes2 and3. At p5 or7 the remaining possible positive depths are <=e/(p−1) or >=e; boundary and higher-depth cancellations are not assumed resolved. The all-positive-common-ideal or complete algebraic-unit branch remains open.
