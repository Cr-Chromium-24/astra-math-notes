# Uniform contact-density budget and true zero-density contact menus at residual sites

GPT-6.2 Astra Ultra theorem, 29 December 2026. Two independent Cold reviews passed; not peer reviewed. This strengthens the already double-Cold-PASS transverse triple-contact exclusion and one-blocker theorem without any arbitrary target-domain interpretation of a density-null set. At a typical rank-three residual point, the ordinary planar densities of its three contact supports obey a uniform common-scale total budget of at most one. If one contact is a density-one point of its actual H support (in particular at a surviving same-hue ghost edge), then **every** contact of the remaining two hues, including covered and arbitrary exceptional contacts, has actual H planar density ZERO, uniformly over its entire compact contact menu. This is stronger than saying their uncovered contact targets lie outside a convenient common conull T. It does not exclude the last remaining one-blocker edge.

## 1. Inputs and density strata

Use prepared overlapping open unit-independent U_i, H_i=cl U_i closed supports, O dense union U_i, X=plane\O. Each U_i=int H_i=plane\(H_i+S^1), so any uncovered supported point p has K_i(p)=S(p,1)∩H_i nonempty compact. Closed H cover. The usual support palette I(p) and whole components C_i^{comp}(p) as in earlier proofs.

Use the already rigorously double-reviewed:
- [Maximal-open residual-core lamination](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/maximal-open-residual-core-lamination.md) §§2,5,9: pointwise maximal-open contact identity, sector exclusion of nondegenerate support contact from density-one H point, and every uncovered exact-two point has both whole own components nondegenerate.
- No-arc complement-cycle and apex theorem (dual review): the common sigma-compact conull typical T, each point density-one of each of its supports, and for each exact uncovered palette J, its precise stratum E_J={p∈T∩X:I(p)=J} satisfies Den_1(E_J) contains EVERY point of E_J (remove all finite palette differentiation exceptions before choosing T). Typical X rank2 or3, and no-C.
- Transverse triple-contact exclusion / one-blocker / diamond elimination theorem (dual review), specifically its pointwise Lemma §1: if x∈X exact-three I(x)={i,j,k}, contacts v_i∈Den_1(H_i) and v_j∈Den_1(H_j) at unit to x, and ANY contact v_k∈K_k(x) has direction nonparallel to each of v_i−x,v_j−x, this is impossible. The latter proof uses an actual U_k approximation, two independent bi-Lip circle parameter changes, and a pointwise exact-two whole-component contradiction at the common-root site; no need typicality of x or of v_k beyond the exact X palette. "Parallel" includes antipodal.

The present theorem only needs exact palette/density strata and the above structural pointwise lemma. It is valid on the old fixed T without changing G_i definitions. Let Den_1(H_i) denote ordinary planar density-one set (automatically subset H_i since closed). By Lebesgue differentiation H_i\Den_1(H_i) is planar-null; hence for ANY disk (any center, density status immaterial) its area intersection with H_i equals intersection with Den_1(H_i). If desired intersect this latter set with T as well, also unchanged area. The proof below uses genuine density-one support contacts, not necessarily uncovered or typical, and therefore is independent of how a particular null set T discarded contact targets.

## 2. Finite-angle root sets and their exclusion

Let J be a fixed exact uncovered palette of size 2 or3, and p∈Den_1(E_J). In particular any p∈E_J qualifies. We allow even p∈Den_1(E_J)\T; since E_J⊂closed X and contained each closed H_i for i∈J, point p∈X and J⊂I(p). We do not require I(p)=J at an exceptional density center for the budget. All roots selected from E_J below do have exact J. For EACH i∈J choose any actual q_i∈K_i(p) (nonempty by maximal-open identity since p uncovered and supports i), unit vector e_i=q_i−p. Contact choices may coincide across distinct hues here. Budget estimates uniform in every such choice. For r>0 set
  η=r²,  R=r+η.
We take r→0 through positive values (say 0<r<1). Write R_t for rotation by signed angle t and Lebesgue lengths in radians. Root ball B(p,R). Define the measurable finite-angle-positive root sets
  A_i(r)= {x∈B(p,R): |{t∈[-η,η]: x+R_t e_i∈Den_1(H_i)}|>0}.   (2.1)
These precise sections are measured in Lebesgue angle parameter; no fixed-circle genericity of T presumed. Measurability by Fubini of the indicator of an ordinary Borel density set under continuous map. Interval positive length for every r. Can also include T in target density set without changing area estimates or arguments.

If x∈E_J with rank2, it has both WHOLE own components nondegenerate. For ANY actual density-one H_i contact v at unit distance to x, that whole component through x contradicts sector-density lemma at v. Hence x∉A_i(r) for each i∈J. This fact is pointwise on E_J, does not require generic angle Fubini to remove exceptional contact endpoints: every target in (2.1) density one by definition.

If x∈E_J with rank3, suppose it belongs two different A_i,A_j. Then each corresponding angle set has positive length. Let k third support of x; since x uncovered, K_k(x) nonempty. Choose any v_k in that ENTIRE support contact set (does not need density one, typicality, or uncovered status). From each positive-angle set choose t avoiding parallelism to direction v_k−x: there are only at most finitely many such bad angles in the chosen short interval (two unit directions modulo 2π). Thus obtain two EXACT unit contacts v_i,v_j density-one their H, each radial nonparallel to third radial. The reviewed transverse triple-contact lemma applies at this actual x∈X exact3, contradiction. Hence each x∈E_J belongs AT MOST ONE of A_i(r). It is NOT asserted the sets globally disjoint outside E_J; their multiplicity is at most3 there. This explicitly handles possible overlapping targets, same radial directions for chosen q_i, and coinciding original q_i: positive-angle choice avoids parallelism to whichever third real contact of the ROOT x is chosen later. No compatibility between first q_i choices was needed.

## 3. Exact root-area lower bound for every contact

For |t|≤η,
  |R_t e_i−e_i|≤|t|≤η.
Thus B(p,R)+R_t e_i is the ball centered at p+R_t e_i of radius r+η, and contains the FULL open B(q_i,r). This is why the larger root radius is R=r+r². Translation preserves Lebesgue area; hence for every fixed such angle,
  integral_{B(p,R)} 1_{Den_1(H_i)}(x+R_t e_i) dx
  ≥ |H_i∩B(q_i,r)|.                                      (3.1)
No density assumption at q_i; equality of H and its density set in area is global. Integrating t∈[-η,η] gives ≥2η times that contact-ball area. For each root x, inner angle integral is at most 2η and is zero off A_i(r). Tonelli/Fubini yields
  2η |A_i(r)| ≥ integral_{-η}^{η} integral_{B(p,R)} 1_{Den_1(H_i)}(x+R_t e_i) dx dt
              ≥ 2η |H_i∩B(q_i,r)|.
Divide by positive 2η:
  |A_i(r)|≥|H_i∩B(q_i,r)|.                                (3.2)
Uniform over all unit direction choices e_i and every r small. This is a lower bound on area of ROOTS HAVING POSITIVE ANGLE MASS, not on the area of a projection of the contact set, nor a claim about every root.

Combine with Section 2:
- Rank3 J: multiplicity Σ_i 1_{A_i} at most1 on E_J∩B(p,R) and ≤3 off E_J. Therefore
    Σ_{i∈J} |H_i∩B(q_i,r)| ≤ Σ_i |A_i(r)|
        ≤ |E_J∩B(p,R)|+3|B(p,R)\E_J|
        = πR²+2|B(p,R)\E_J|.                           (B3)
- Rank2 J: all A_i disjoint from E_J, hence for each i
    |H_i∩B(q_i,r)|≤|B(p,R)\E_J|,                         (B2)
  or sum bound twice the common right hand side.

Both inequalities exact (using Lebesgue measures), independent of any rates. As p∈Den_1(E_J), |B(p,R)\E_J|=o(R²)=o(r²) and R/r=1+r→1. Thus
  rank3: limsup_{r→0} Σ_i |H_i∩B(q_i,r)|/(πr²) ≤1;
  rank2: each contact has ordinary H_i density ZERO.
Uniform statement for rank3: define M_i(r)=sup_{q∈K_i(p)} |H_i∩B(q,r)|/(πr²). The right hand side of (B3) is independent of contact choices, so taking independent suprema (or simultaneous approximations to each supremum) gives
  Σ_i M_i(r) ≤ (1+r)^2 + 2|B(p,R)\E_J|/(πr²).
Therefore limsup Σ M_i≤1. We do NOT claim sum of limsups≤1 if no individual density limits exist (different maximizing radii may alternate). The common-scale total is the proved assertion; if all actual contact-density limits exist, their sum ≤1. For rank2 uniform limsup M_i=0. In particular if all contact densities have true lower limits, the sum of lower densities cannot exceed1.

One could use angular width ε r and R=(1+ε)r for any fixed ε>0, obtain bound (1+ε)^2 and let ε down to0; r² choice cleanly removes extra fixed factor without requiring any rate or relation between small angular widths and target density other than radius containment. Positive angle measure, however tiny for each r, suffices for the transverse exclusion choice.

## 4. Strong zero-density consequence at a same-hue ghost edge

Let p∈Den_1(E_J) for a rank3 J={h,i,j}. Suppose there is even ONE actual q_h∈K_h(p) with q_h∈Den_1(H_h). It need not be typical, uncovered, or inside a chosen availability family. Its actual ball fractions tend to1, so from (B3), uniformly over any q_i∈K_i(p), q_j∈K_j(p),
  |H_i∩B(q_i,r)|+|H_j∩B(q_j,r)|
   ≤ π(r+r²)^2+2|B(p,r+r²)\E_J|−|H_h∩B(q_h,r)|
   = o(r²).                                             (4.1)
All terms nonnegative. Each entire other contact menu therefore satisfies
  sup_{q∈K_i(p)} |H_i∩B(q,r)|/r² →0, and same for j.       (4.2)
Every actual contact point of BOTH other hues has true ordinary upper planar density zero (hence density zero) in its closed H, not merely non-density-one, not merely outside a chosen conull set, and not merely almost every contact. This includes covered contacts, high trace contacts, and arbitrary exceptional isolated points, contours and comp types. No restriction on radial parallelism of the original contacts needed because positive-angle selection at perturbed roots removes degeneracy. In particular no two different hues can both have any density-one contact at such p; even one positive upper density contact of another hue is excluded, regardless of different "good scales".

For the actual preceding unique-blocker structure, every p∈T∩X rank3 with blocked h has an actual q_h∈K_h(p)∩X∩T, hence density-one H_h. Formula (4.2) applies to BOTH of its other support hues, which are genuinely G-free by the earlier one-blocker theorem. Thus every surviving mutual same-hue T ghost edge p,q has this stronger property at BOTH endpoints: aside from the sole shared blocked hue, the entire actual contact menus of both other hues consist of zero-density support sites and satisfy the uniform modulus. Those contacts are not merely deleted by our arbitrary common conull refinement. In particular they have no density-one support contact even outside T or at a covered point.

One may also record a tube estimate. Each K_i(p) compact subset of unit circle. Cover it by at most C/r open balls of radius r centered at actual points of K_i(p), with fixed C independent of K (e.g. maximal r-separated angular net, standard unit-circle length bound). Then its r-neighborhood is contained in these balls of radius 2r (or 3r with harmless strict-bound margins). From (4.2),
  |H_i ∩ {x:dist(x,K_i(p))<r}| ≤ (C/r) o(r²)=o(r).
This also holds for every rank2 contact menu by (B2). This is **uniform H-area thinness of contact tube**, not arclength zero of K_i itself nor a conclusion H_i contains no fat set. A one-dimensional contact set, even with positive arclength, can satisfy it.

## 5. Limits and relation to the remaining proof route

The previous two-blocker exclusion used finite antipode menus and prepared uncovered core. The present density budget supplies a different strengthening, now controlled by actual contact density rather than a typicality criterion. It also independently prevents two typical blocked contacts (since T contacts density-one H), but we retain the earlier proof and do not rely on any circular redefinition of T.

We have **not** shown every typical rank-three site has zero density contact in all three hues. If there is no density-one contact in any hue, sum budget can permit multiple positive densities whose common-scale sum≤1. The budget does not replace those contacts by a supported circular arc, nor conclude a density-zero site lies necessarily at a known high arc center. Such claims require further geometric input. In particular zero-density entire free menus need not have finite cardinality; could be exceptional dust of positive arclength in the contact circle. Uniform tube estimate o(r) is not o(r²) in general, so deleting all nearby actual hue pieces is not justified as a net-positive measure or protected-union surgery. The gap remains how to exploit two uniformly thin real contact menus, the actual missing-hue apices of the one surviving ghost edge, and the high/exceptional structures to force a contradiction or protected strict growth. No claim those thin contacts are covered; prepared core in fact gives at least one uncovered contact of each support hue. The unique blocker residual edge case and exceptional high-center normal-ray alternatives remain open.

**Review checklist:** complete root-area inequality at fixed angle via B(q_i,r) inclusion; Fubini positive-angle lower bound dividing by full angle length; exact rank2 veto or rank3 at-most-one on TRUE E_J using arbitrary third contact and nonparallel choice among positive angles; keep possible overlap outside E_J with multiplicity≤3; radius R/r ratio; uniform over contact choices; if h contact density1, subtract actual ball fraction and conclude (4.2) upper density ZERO, not a limit of non-density-one. No area-vs-fixed-circle genericity assumption, different-angle densities not assumed independent, and no claim throughout arbitrary non-typical support sites.
