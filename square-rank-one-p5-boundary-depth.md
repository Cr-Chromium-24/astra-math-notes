# Rank-one full-square residual: positive common 5-adic depth α=e excluded by exact local quotient sieve

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing local date). This extends square-rank-one-positive-depth-p57.md from the open intermediate interval to its upper boundary for p=5. It uses common-depth local identities and a tiny exact cyclic residue coloring enumeration. It does not cover α>e or α<=e/4, nor close the entire unit branch.

## 1. Local normalization at the boundary

At a characteristic-5 local-unit place, write e=v(5), common self depth α=v(x_i²−1)=v(a_i)=e. As in the previous p5/p7 intermediate theorem, choose signs of x_i to make them principal local units, and invert individually if needed to normalize the nonzero residue of the free exponent. The chord law's sign change is compensated by z sign; actual doubled cross and free exponent unaffected, as are available self ± steps. Since e>e/4, the logarithm is deep and injective. It gives
    log(x_i)=m_i L, L=log t;
    v_p(m_i)=r same for all i.
Put M_i=m_i/5^r (normalized nonzero integer), and define
    G = residue(5^r L/5).
This is a nonzero element of the residue field (possibly extension of F5). Normalize by inversions so u_i=M_i mod5 is one of 1,2. Write its next digit v_i in 0..4, i.e. M_i mod25 = u_i+5v_i. There are 10 possible labels. The exact normalized free quotient will be mod5, and the residue quotient for doubled crosses is a subgroup of {±1}.

Using p-adic exponentials, 
    a_i = x_i−x_i^-1 = 2 sinh(m_i L)
        = 2 m_i L (1+ terms of depth at least 2e).
Indeed log depth e and every nonconstant term of sinh(l)/l has factor l^{2k}/(2k+1)! of depth >=2e for 5-adic k>=1 (by Legendre bound on factorial valuation; k=1 directly). Hence leading residue of a_i/5 is 2G u_i, and 
    a_i/a_j ≡ M_i/M_j mod depth 2e.
The latter congruence means their difference has valuation >=2e, since both are units.

## 2. Exact necessary local image of each cross

### Same normalized inverse class (u_i=u_j=u)

If v_i=v_j then v5(M_i−M_j)>=2 (including equal exponents). The earlier deep same-class calculation applies with this stronger congruence: v(a_i−a_j)>=3e>2α. Chord
    (z−1)^2/z = (a_i−a_j)^2/(a_i a_j)+a_i a_j
forces z principal depth e and leading log z/a_i = ±1. Thus normalized cross exponent p_ij/5^r has residue ±2u. The doubled cross has residue 1 and normalized free exponent ±4u mod5.

If v_i!=v_j, let d=v_i−v_j mod5 nonzero. Factoring a_i−a_j=(x_i−x_j)(1+1/(x_i x_j)) and comparing deep logarithm, the leading residue
    γ = residue((a_i−a_j)/(a_i a_j)) = d/(2G u²)
is nonzero: log difference at depth2e has leading 5² G d; the second factor has residue2; a_i a_j has leading 4*5² G² u². The two right terms of the chord equation each have depth2e, so z is principal of depth at least e. Put
    ρ = residue(log z /(2 log x_i)) = residue(p_ij/(2m_i)) in F5,
where ρ=0 when the depth is higher. Dividing the chord identity by a_i a_j and reducing gives the exact necessary equation
    ρ² = 1 + d²/(4G² u^4).
Consequently if G² is not in F5, this cross is impossible (no such ρ). If G² is in F5, enumerate the inverse roots ±ρ of this one equation; no root means no cross, otherwise the doubled cross's normalized free exponent is ±4uρ and its residue is 1. Zero root is allowed. All signs of doubled shifts are harmless because the cross gauge can replace D by −D.

### Different inverse classes (u_i!=u_j)

Let q=a_i/a_j. Its residue is u_i/u_j=±2, a primitive fourth root in F5. Chord trace is q+q^-1+a_i a_j. Reduce; z has residue q or q^-1. Choose its inverse if needed to take residue q. Then
    (z−q)(1−1/(zq))=a_i a_j.
The second factor has residue2 (q²=−1), so v(z−q)=2e. By Section 1, z differs from rational M_i/M_j by valuation>=2e (both units). Their quotient is principal of depth>=2e, so logarithms differ by depth>=2e. The extended log of a rational 5-adic unit is in ℚ_5, of valuation>=e, and
    residue(log(M_i/M_j)/5) = Q_i−Q_j in F5,
where
    Q_i = ((M_i^4−1)/5)/4 mod5.
Indeed 4log M_i=log(M_i^4) and the latter principal logarithm agrees with M_i^4−1 modulo p². This can be computed exactly solely from M_i mod25.

It follows v(log z)>=e, so p_ij/5^r is an integer. Its residue w obeys
    G w = Q_i−Q_j   in the residue field.
If G∈F5^*, this fixes w=(Q_i−Q_j)/G. If G∉F5, it forces Q_i=Q_j and w=0, otherwise the cross impossible (a nonzero field scalar w∈F5 would imply G∈F5). The actual z squared residue is (u_i/u_j)^2=−1. Thus the doubled cross has normalized free exponent 2w in F5 and residue −1.

These identities are necessary conditions on actual angular units, but the enumeration intentionally admits all compatible label patterns, including repeated residue labels for distinct physical roots.

## 3. Finite local data and coloring logic

There are only seven abstract G types relevant:
    G in F5^* (1,2,3,4);
    G outside F5 with G² in {2,3} (the two nonsquares);
    G² outside F5 (all such one case).
Indeed if G² in F5 square, its roots already in F5^*. Thus all possibilities accounted for.

For each of ten labels (u,v), calculate Q by modular exponent mod25. Self rotation's normalized free exponent is 2u and residue1. Each compatible pair's doubled cross step from Section 2 has normalized free exponent in F5 and residue ±1. Encode the map to additive Z/10 by CRT using mod5 free coordinate v_p(m)=r quotient and mod2 residue sign. Self rotations map to even nonzero exponents. Doubled cross steps allowed up to sign, since for choosing a path, the leaf-coordinate gauge changes its two middle neighbor shifts ±c to 0 and D=2c (or −D) independently for each leaf. All self and doubled cross shifts in the gauged path therefore lie in the encoded group; apply any proper finite quotient coloring and pull back to each coset of this angular subgroup.

Enumerate all five label assignments: sorted triple of cores, two ordered outsiders. Actual nonmissing type graph K5 minus outsider pair requires all three core pair compatibilities and both outsiders compatible with every core. Sorting cores can reverse cycle, then swap outsider names; both orders explicitly included, so no case lost.

For each such assignment seek a proper selected path via either:
1. Character of Z/10 with three self phases in I=[1/3,2/3] and each doubled cross phase circular distance<=1/3 from zero. The latter permits both cross endpoints' differences to fit I after independent leaf phase offset (translate the pair of points into arc of width1/3). Exact integer masks.
2. Explicit finite cyclic 30-vertex path quotient coloring. Normalize middle self shift to 2 by multiplying all shifts by a residue k with A k=2 mod10 (exists since A even nonzero). This is a group homomorphism; it need not be invertible, since any proper coloring of its image graph still pulls back. Replace shifts by sign representatives, and sort leaf-self/doubled-cross pairs for canonical table lookup; sign gauge and swapping leaves preserve validity. Nine explicit arrays suffice (all directly checked on their three self cycles and two neighbor shifts per cross). No negative search inference.
3. For remaining patterns use genuine core triangle and free-exponent phase only (ignore torsion residue). Each actual cross free exponent is half its known doubled free exponent in F5 (2 invertible); sign adjustment of actual z is torsion and irrelevant. With all three self phases in I and three cross phases in I or J=[−1/6,1/6] mod1, use equal shifts for I and half-turn shifts for J if parity of number of J even; if all three phases zero, give three distinct offsets 0,1/3,2/3. Both signs and endpoints proper.

The exact nine paths and core triangle are the same prior square selectors. A proper chosen component suffices by existing extension lemmas.

## 4. Replay

Standalone verify-rank-one-p5-boundary-depth.js reproduces the compatible pair matrix and enumerates every core/outsider assignment for all seven G types. All arithmetic small integers exact. The nine positive cyclic arrays are embedded and verified via 630 edge constraints; array generation itself not trusted.

Counts for (complete assignments, character path, positive cyclic path, triangle fallback):
    G=1,2,3,4: each (4670,3920,750,0).
    G outside, G²=2 or3: each (280,190,50,40).
    G² outside: (80,70,10,0).
Total 19320 compatible assignments, all covered. Native author replay PASS exactly; no negative search results or UNKNOWN used.

Therefore an actual rank-one full-square residual at any local-unit 5-adic place cannot have common α=e. Combined with the preceding (e/4,e) theorem excludes the interval e/4<α<=e. No generic prime 5 shallow/large depth exclusion is asserted, no p7 boundary closure claimed here, no full rank-eight result. This is an exact local arithmetic scope restriction, independent of high residue degree or archimedean winding cover.
