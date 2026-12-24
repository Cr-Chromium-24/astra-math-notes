# Measurable global angular-energy ground states, exact rounding, and mixed-support constraints

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*

Scope. The probabilistic unit-distance coloring problem has an exact measurable pure ground state: for every positive integer k there is a measurable whole-plane k-labeling which minimizes angular monochromatic energy against every bounded measurable change. Its large-square needle probabilities attain the periodic infimum uniformly in square centers, with a quantitative boundary error. We further prove a structural restriction on *any* probability-valued ground state: mixed supports of two unit-neighbor points cannot share a label except on a pair-parameter null set. Every measurable simultaneous support rounding is still a ground state. We also obtain an invariant random law on pure measurable ground states and a usable compact-perturbation certificate for strictly improving a periodic candidate. These results hold without invoking the recent algebraic spectral rigidity theorem; no numerical bound on six-color badness stronger than the known construction, and no full-plane proper six-coloring, is asserted.

Provenance and prior art. Bourgeat, Heinrich, Melotti, Robert (2015), *A probabilistic Hadwiger-Nelson problem*, https://arxiv.org/abs/1501.02441, define periodic and asymptotic needle probabilities and compare them via the table boundary (Lemma 2). Davi Castro-Silva (2023), *Geometrical sets with forbidden configurations*, https://doi.org/10.1017/fms.2023.43, Lemmas 2 and 5 give zero-measure removal and weak-* continuity of bounded-window configuration counts; the compact circle operator is the two-point specialization. Our preceding [weighted-grid note](weighted-grid-energy-cert.md) has explicit projection and periodization bounds. Existence arguments for other nonlocal phase-partition energies are standard; this note concerns the particular positive circle kernel penalizing equal labels, with its simplex relaxation, rather than a perimeter functional or a discrete lattice Potts model. A targeted search for the precise angular needle infimum attained by a measurable ground state, uniform window errors, and mixed-support rounding conditions did not find that theorem; the Potts-model connection itself was previously discussed (e.g. https://mathoverflow.net/questions/272828/ and the 2022 article *Non-local Potts model on random lattice and chromatic number of a plane* models discrete random sites and an annular interaction). This is not a comprehensive novelty claim. The compactness, finite-range boundary estimates and first-variation mechanism are conventional tools; the additional specific conclusions are supplied with full proofs here.

## 1. Definitions and finite-window compactness

Let sigma denote normalized arc measure on S^1. Let q_i(x), i=1,...,k, be Lebesgue measurable simplex fields on the plane: q_i>=0 and sum q_i=1 a.e. Such fields are considered modulo planar null sets. Write K*q_i(x)= integral q_i(x+u) d sigma(u), a measurable function defined a.e. All pair integrals use dx d sigma, so planar null modifications at either endpoint affect no integrals (translate the null set for each fixed u and apply Fubini; one can use Borel versions). For bounded measurable D, define
    I_D(q)= sum_i integral_{x in D} integral_{u: x+u in D} q_i(x)q_i(x+u) d sigma(u) dx.
This counts oriented pair parameters with both endpoints in D. Put T_D h=1_D(K*(1_D h)), on L²(D) by zero extension. It is bounded of norm <=1 and self-adjoint by symmetry of the circle measure. It is positive-kernel, not necessarily positive semidefinite.

**Compactness.** On the full plane the Fourier multiplier of K, with phase exp(-i xi dot x), is m(xi)=(1/(2 pi)) integral exp(-i |xi| cos(theta)) dtheta. This tends to zero as |xi|->infinity: equivalently it is the Fourier transform of the integrable arcsine density on [-1,1] by changing variable from cos(theta), and the ordinary Riemann–Lebesgue lemma applies. For an explicit bound see the preceding weighted-grid note (|m(xi)|<=min(1,3/sqrt(|xi|))). Cut off the multiplier at |xi|<=R; its inverse Fourier kernel is bounded, and on D x D it is square-integrable since D is bounded. The resulting T_{D,R} is Hilbert–Schmidt. The remaining operator has norm <=sup_{|xi|>R}|m(xi)| ->0 by Plancherel, restriction and zero extension being contractions. Thus T_D is compact. If h_n weakly converges to h in L²(D), boundedness and compactness give T_D h_n -> T_D h strongly, and hence <h_n,T_D h_n> -> <h,T_D h>. Therefore I_D is weak-L² continuous on the local simplex fields.

These fields on D form a closed convex bounded subset of (L²(D))^k (positivity and affine sum are weakly closed). It is weakly sequentially compact; a minimizer of I_D exists. On the whole plane the local weak-L² topology on centered squares D_n=[-n,n)^2 gives a compact metrizable space X of simplex equivalence classes: each bounded local constraint set is weakly compact metrizable (L²(D_n) separable), their compatible tuples form a closed subset of the countable product (restrictions are weakly continuous), and consistent local equivalence classes combine to a global field. Weak-L²_loc limits can thus be taken by diagonal subsequences. If fields converge in this topology then their restrictions to any bounded measurable subset converge weakly as well, since tests on it extend by zero into a larger square.

For later use translations and rotations act continuously jointly on X. For a fixed local L² test phi, precomposing it by isometries g_n->g moves its support inside some common bounded window (for compactly supported test; all local tests are zero-extended with bounded support). The transformed tests converge strongly in L² by approximation with continuous compactly supported functions and the isometry norm identity. The fields are uniformly L² bounded on the common window. Splitting the pairing into the changed test and the weakly convergent field proves continuity.

## 2. Energy differences for arbitrary bounded changes

If f,g in X coincide a.e. outside a bounded measurable B, choose any bounded square D containing B plus its unit-distance halo (for example if B subset B(0,R), take [-R-2,R+2]^2). Define
    Delta(f,g)=I_D(g)-I_D(f).
This is independent of D once D contains B and every point of distance <=1 from B: whenever the pair integrand changes, at least one endpoint lies in B, and both are inside the halo. Representatives outside the halo cannot matter, by Fubini for spatial null exceptions. No boundary regularity of B or D is needed. For any finite collection of fields all differing on bounded supports, one common containing halo gives additivity Delta(f,h)=Delta(f,g)+Delta(g,h).

Call f a **ground state** if Delta(f,g)>=0 for every such bounded measurable change, including probability-valued competitors. For a pure labeling, this is equivalent to stability under pure competitors only: on a bounded B, any proposed fuzzy modification can be purified on finitely many intersections with diameter<1 squares as in §4, never increasing the energy with fixed exterior. Thus fuzzy competitors are a convenient exact relaxation, not an extra requirement on pure minimizers.

If h=g-f (supported in B), the exact first and second variation formula is
    Delta(f,g)=2 sum_i integral h_i (K*f_i) dx + sum_i integral h_i (K*h_i) dx.   (A)
The integrals are finite: h_i has bounded support and coefficients bounded; swapping endpoints in the mixed term is valid by Fubini and symmetry of sigma. The identities hold for arbitrary bounded-support simplex modifications, not merely smooth infinitesimal ones.

### Ground state existence and closure

For each D_n, choose a fuzzy minimizer of I_{D_n}; extend it by any constant simplex vector outside. Pass along a subsequence to f weakly in L²_loc using §1. Fix a bounded measurable modification g of f supported on B, and a square D large enough to contain its halo. Let g_n equal g on B and f_n outside B, where f_n denotes the local minimizing sequence. On D, g_n converges weakly to g: multiplication by 1_B or its complement is a bounded linear operation on L²(D) even for highly irregular B; equivalently use test functions restricted to those measurable pieces. For every sufficiently large n with D subset D_n, the competitors g_n and f_n agree outside B, and by local minimality on D_n,
    0 <= I_{D_n}(g_n)-I_{D_n}(f_n) = I_D(g_n)-I_D(f_n).
Continuity from §1 gives Delta(f,g)>=0. The argument applies to each possible B and g for this SAME subsequence and limit; no diagonalization over competitor choices is needed. Thus ground states exist.

The ground-state subset of X is closed by the same argument for any sequence of ground states f_n converging locally weakly: fix a candidate g of the limit, use g_n equal to g on its modification support and f_n outside, and pass the two local energies on a common halo. Since X is metrizable and compact, this gives a compact nonempty ground-state set invariant under all plane isometries.

## 3. First-order support constraint, and strict mixed-support structure

Write P_i(x)=(K*f_i)(x) for the circle potential of label i and P_min=min_i P_i. For a ground state,
    f_i(x)>0 implies P_i(x)=P_min(x) for a.e. x.                  (B)
To prove this, partition the plane into countably many half-open squares of diameter strictly less than 1. On each such cell C no pair of arguments both in C can have unit distance. Thus for h supported inside C the quadratic term in (A) vanishes exactly. Replacing f inside C pointwise by the least-index pure label minimizing the original P_i(x) is measurable and changes energy by
    2 integral_C [P_min(x)-sum_i f_i(x)P_i(x)] dx <=0
(the potentials for neighbors outside C are unchanged by any modification inside C). Since f is a ground state the integral must be zero. Its integrand is nonpositive, so it is zero a.e, which gives (B) by nonnegativity of each f_i(P_i-P_min). Taking countably many cells gives the global a.e statement.

For a label i define the mixed-support set
    M_i={x: f_i(x)>0 and f_j(x)>0 for at least one j!=i}.
Then
    integral_{x in bounded W} integral_{u in S^1}
                1_{M_i}(x)1_{M_i}(x+u) d sigma(u) dx = 0           (C)
for every bounded W. In particular, for almost every unit-pair parameter (x,u), if both endpoint probability vectors have at least two positive coordinates, their support sets are disjoint.

**Proof.** Suppose (C) is positive. The M_i are countable unions of measurable sets where specified i,j coordinates are >=1/n for integers n>=1. Split each endpoint space into the same countable partition by diameter<1 cells. A positive product integral implies some choices of j,m !=i and n,n' and two such cells C,D give measurable sets A subset C and B subset D with
    f_i,f_j>=1/n on A; f_i,f_m>=1/n' on B;
    J(A,B):=integral 1_A(x)(K*1_B)(x) dx >0.
Discard the planar null set where (B) fails; it cannot change J. The two cells must be distinct (otherwise no unit edge) and thus are disjoint. A,B are bounded and unit-free internally. For any 0<epsilon<=min(1/n,1/n'), define h on A as epsilon(e_j-e_i), on B as epsilon(e_i-e_m), and zero elsewhere, using standard simplex coordinate vectors e_i. The new field f+h is a simplex field pointwise almost everywhere: on each side the diminished coordinate was at least epsilon, the sum is preserved, and nonnegativity plus sum one implies the upper bound one. By (B), the linear term in (A) is exactly zero on both A and B. Both self-support quadratic terms are zero as their cells have diameter<1. The remaining quadratic cross term equals
    2 epsilon² [(e_j-e_i) dot (e_i-e_m)] J(A,B)
      = -2 epsilon² (1+1[j=m]) J(A,B) < 0.
Here the factor 2 counts both orientations; the endpoint symmetry of sigma gives J(A,B)=J(B,A). This contradicts ground-state minimality. Hence (C).

The density-one core of each M_i is in fact literally unit-distance independent, by the standard zero-measure removal argument (Castro-Silva Lemma 2 for a pair). More generally if J(A,B)=0 locally, density-one points of A and B cannot be at unit distance. For x,y density-one with y-x=u unit, let z range in B(x,r/4) and omega range over the angular arc of width r/2 centered at u. This parameter region has measure r³/64; z+omega lies in B(y,r/2). The removed pairs with z outside A or z+omega outside B cost o(r³), by the two density deficits o(r²) times the arc's O(r) measure, so a positive fraction would remain: contradiction. This justifies the pointwise density-core version without asserting that arbitrary exceptional M_i points are independent.

### The pure tie-set version

For a pure ground state c, let
    Z_{a->b}={x:c(x)=a and P_a(x)=P_b(x)=P_min(x)},  a!=b.
If two directed hue transitions satisfy
    (e_b-e_a) dot (e_d-e_c)<0 ,
then there is zero unit-pair measure from Z_{a->b} to Z_{c->d}, locally in every bounded window. (The variable c in the subscript is a hue label, not the whole coloring.) Exactly as above, otherwise find two disjoint bounded diameter<1 pieces with J>0, switch their pure labels to the specified tied alternatives. First order zero, internally no unit edges, cross term strictly negative. Density-one cores of the two tie regions have no actual unit pair by the preceding density argument. This applies, for example, to reciprocal switches a->b and b->a (inner product -2), or to a chain a->b and b->d of three distinct hues (inner product -1). It is a constraint on a global optimum and not an assertion that every proper color partition has smooth interfaces.

## 4. Exact simultaneous rounding; pure minimizers in several settings

Let f be ANY fuzzy ground state. Let g be any measurable simplex field with support(g(x)) subset support(f(x)) for a.e x. In particular choose any measurable pure label among the positive coordinates, e.g. the least such index. We claim g is also a ground state, even if it differs from f throughout the plane.

First modify only a bounded B, setting g_B=g on B and f elsewhere. For h=g_B-f, the linear term in (A) vanishes by (B) and sum h_i=0: changes are only among tied minimal coordinates. If h_i(x)!=0 then x belongs to M_i, since if f_i=0 it cannot increase, and if f_i=1 no support change is possible. By (C), h_i(x)h_i(x+u)=0 for a.e unit-pair parameter for each i. Hence the entire quadratic term in (A) is also zero. Thus Delta(f,g_B)=0. A bounded zero-energy change preserves the full ground-state property: for any bounded competitor v of g_B, v differs from f only on the union of its two bounded modification supports; hence
    Delta(g_B,v)=Delta(f,v)-Delta(f,g_B)=Delta(f,v)>=0.
This uses all bounded competitors, not just changes confined to B.

Now take any bounded competitor v of the globally rounded g with support A, and choose B containing A and its unit-distance halo. The field g_B agrees with g on this halo. Define v_B equal to v on A and g_B outside A. The local energy difference depends only on the halo, so
    Delta(g,v)=Delta(g_B,v_B)>=0.
Therefore g is a ground state. This proves *simultaneous arbitrary support rounding* preserving optimality, not merely a pure approximation in the limit. For every bounded modification within existing supports the energy difference is exactly zero. It gives, in particular, a deterministic measurable pure ground state by rounding the f constructed in §2.

There is also a simpler pure-existence proof not using (C): enumerate the countably many diameter<1 cells, replace each by its pure minimum-potential label as in the proof of (B). Every bounded modification lowers energy weakly and thus has zero energy change in a ground state; each resulting field remains a ground state by the additivity proof above. Each bounded window meets finitely many of the chosen squares, so the rounded field is eventually exactly stabilized there. All bounded perturbations are controlled by their finite halos; the final pure field is a ground state. The simultaneous rounding theorem is stronger because it permits all supported labels to be selected at once, without any order.

On a fixed bounded square Q, local I_Q has a pure minimizer as well: choose a fuzzy minimizer (§1) and purify successive finitely many cells of a fine finite partition of Q, using exterior zero extension and the same no-internal-unit-edge argument. No step raises the energy; because the initial field was minimizing, each remains minimizing. On a fixed square torus of period L>=2, the same argument applies with its periodized kernel: compactness follows by discrete Fourier frequencies and multiplier m(xi) tending to zero; a sufficiently small square cell of diameter<1 has no internal unit-distance pair even modulo a nonzero period vector, since every such period vector has length >=L and L-diameter>1. More generally a fixed rank-two lattice with no length-one vector admits a sufficiently small cell partition without internal unit pairs (the lengths of lattice vectors in a bounded neighborhood of 1 have a positive gap from 1); the same proof yields a measurable pure minimum on that torus. If a period vector has length exactly 1 this particular unit-free purification argument does not apply, and we do not claim it there.

### Optional canonical tie-breaking

Choose a strictly positive integrable continuous spatial weight rho (e.g. exp(-|x|²)) and minimize J(f)=integral rho(x) sum_i i f_i(x) dx over the compact ground-state set of §2. This functional is continuous in the local weak-L² topology: bounded-window linear test convergence plus a uniformly bounded integrable tail. A minimizer exists. On a diameter<1 cell move to the least-index label minimizing P_i(x). By (B) the energy change is zero and hence the modified field is still a ground state. Its J cannot increase, and would strictly decrease on any positive-measure set where the original field was not the pure least-index minimizing label (rho>0). Consequently this tie-broken minimizer is pure and obeys c(x)=the least index attaining min_i P_i(x) a.e. It gives a canonical *rule at its own potential field*, not uniqueness of the global state. For it the only off-native tied switches are toward larger label indices; the negative-inner-product exclusion from §3 applies in particular to successive ascending tied transitions.

## 5. Every ground state attains the asymptotic needle infimum uniformly

Let p*_k be the infimum over all periodic measurable k-colorings with independent uniform torus base and unit direction. The local square estimates from the previous note are recalled with exact normalization. For a half-open square Q of side L>=1 write
    m_L = min_{simplex f on Q} I_Q(f)/L²
(the location of Q does not change the number);
    s(L)= integral_{u in S^1} [1-|Q intersect (Q-u)|/L²] d sigma(u)
         = 4/(pi L)-1/(pi L²).
The second formula follows from the product (1-|u_x|/L)(1-|u_y|/L) for the overlap fraction, and the circle averages of |cos|, |sin| and |cos sin| equal 2/pi, 2/pi and 1/pi, respectively.

For any periodic coloring c, its translated restrictions to Q have local energy at least m_L. Averaging over a uniform translate of its torus, the expected local energy is at most p(c), because it equals the direction-dependent coincidence probability times the square overlap fraction <=1, integrated over directions. Thus m_L<=p*_k. A pure local minimizer exists by §4; repeating it with square period L adds at most s(L) to its energy (only pairs whose endpoint crosses the square boundary are new). Hence
    p*_k-s(L) <= m_L <= p*_k.                                    (D)

For a global field f put
    a_Q(f)= I_Q(f)/L²,
    b_Q(f)= (1/L²) integral_{x in Q} integral_{u: x+u outside Q}
                      sum_i f_i(x)f_i(x+u) d sigma dx,
    r_Q(f)=a_Q(f)+b_Q(f).
Thus r_Q is starting-window angular badness with no conditioning on the other endpoint, while a_Q counts only pairs both inside. For every simplex field 0<=b_Q<=s(L) since the dot product of two probability vectors is between 0 and 1. If f is a ground state, replace its field inside Q by a pure minimizer of I_Q, keeping the exterior fixed, and call the changed field g. The difference normalized by L² is
    Delta(f,g)/L² = m_L-a_Q(f)+2[b_Q(g)-b_Q(f)].
Indeed the fully internal contributions differ once, boundary-crossing pairs occur with both orientations and equal values under endpoint reversal, and all exterior pairs cancel. Nonnegativity gives
    a_Q(f)+2 b_Q(f) <= m_L+2 b_Q(g) <= m_L+2 s(L).
Together with a_Q(f)>=m_L, b_Q(f)>=0 and (D) this proves the uniform bounds
    p*_k-s(L) <= a_Q(f) <= r_Q(f) <= p*_k+2 s(L)                 (E)
for every square center and every L>=1. In particular the conditional needle probability of Bourgeat et al., a_Q/(1-s(L)), tends uniformly to p*_k as L->infinity. Thus the asymptotic infimum is attained by EVERY pure ground state. No invariant law, ergodic theorem, or spectral transfer is needed for this deterministic existence result.

## 6. A stationary, isotropic optimal law with jointly measurable pure samples

The same topology yields an exact invariant probability law, including a representative process whose joint measurability is explicit. Start with any deterministic ground state (pure or fuzzy). For R>0 choose a uniform translation vector in the disk B(0,R), and independently a Haar-uniform ordinary rotation/reflection A in O(2). Translate and rotate the chosen field; its law on X is Borel by the joint action continuity in §1. It is supported on the compact invariant ground-state subset; it is exactly rotation/reflection-invariant, and its discrepancy under any fixed translation tends to zero as R->infinity because the relative area of the symmetric difference of a disk and its fixed translate tends to zero. The laws have a weakly convergent subsequence on compact metrizable X, and the limit is isometry-invariant (test continuous functions under the continuous action) and supported on ground states (closed support).

To pass from equivalence classes to actual representative colorings, define for (f,x) in X x R² the vector of ball averages
    A_n(f,x)= (1/area B(0,1/n)) integral_{B(x,1/n)} f(y)dy.
This map is jointly continuous on any bounded spatial window for fixed n: test by its ball indicator, use weak local convergence for the test at the fixed center and strong L²-continuity of translating the indicator on a common window for center changes. The pointwise limit exists and equals f(x) for almost every x for each f by Lebesgue differentiation. Where it fails, use a fixed simplex vector; this defines a jointly Borel representative H(f,x). The definition is exactly equivariant under Euclidean isometries (balls map to balls, and the fallback is constant). Choose at each x the least index with positive H-coordinate. This gives a jointly Borel pure process, also exactly equivariant. For every sampled ground-state equivalence class it is a support rounding almost everywhere, hence itself a pure ground state by §4. The resulting law has isometry-invariant finite-dimensional distributions.

By invariance, the probability beta that two specified points a unit apart receive the same label is independent of their position or direction; by ordinary countably additive Fubini it is the expectation of r_Q for each square. From (E) each sample has r_Q within the same shrinking error of p*_k, so beta=p*_k. This constructs an isometry-invariant random coloring with **jointly measurable pure samples attaining the exact optimal badness**, and every such sample represents a ground state. No appeal to ergodicity or to a nonmeasurable orbit action is required. This does not assert any sample is periodic, or that there is a periodic minimizer among all lattice shapes.

## 7. Variational tests for improving or certifying a periodic candidate

For a periodic pure coloring c with period lattice Lambda, the following equivalence holds:
    p(c)=p*_k iff c is a ground state.
The right-to-left direction follows from (E), or averaging it over translations. For the other direction, if a bounded measurable perturbation in B has strict Delta<0, take a finite-index sublattice M Lambda with shortest nonzero length > diam(B)+2. Repeat that perturbation on each translate B+lambda of the sublattice, using the same relative replacement in the identical old periodic pattern. These supports are disjoint and their mutual distances exceed 1, so no changed-start/changed-end unit pair joins different copies. All energy increments are identical and add exactly per period, giving a new periodic coloring with energy
    p(new) = p(c)+Delta/covolume(M Lambda) < p(c).
More explicitly, expand via (A) on a period cell for the periodized change; because copies do not interact, the quadratic form has only the within-copy contribution and the linear term integrates one copy modulo the period lattice, as in the ordinary change-of-variables sum over period cells. Thus a periodic optimum admits no such compact perturbation. If the initial improving perturbation is fuzzy, purify it on finite intersections of B with diameter<1 cells keeping its exterior fixed, as above, so a pure improving perturbation exists.

A finite quantitative version: if a periodic candidate has gap delta=p(c)-p*_k>0 and 2s(L)<delta, there is a translate of a square Q of side L for which replacing its coloring by a pure free local minimizer strictly decreases total angular energy. In fact average r_Q over its translates in the torus; its average is exactly p(c) because it is starting-window energy with no endpoint restriction. Some Q has r_Q>p*_k+2s(L). Then a_Q+2b_Q>=r_Q>m_L+2s(L), and the replacement inequality in §5 is strict in the improving direction, whatever the cross term of the replacement is. Therefore absence of all such improving square replacements at that scale certifies p(c)<=p*_k+2s(L). This is a worst-case scale modulus, not a claim that very large-square minimization is efficient.

For explicit local tests, let finitely many bounded pairwise disjoint patches A_t be internally unit-free (e.g. diameter<1), each originally pure hue a_t and switched to b_t. Put d_t=e_{b_t}-e_{a_t} and denote P_i the original circle potentials. Formula (A) becomes the exact expression
    Delta/2 =
      sum_t integral_{A_t}(P_{b_t}-P_{a_t}) dx
          + sum_{t<s} (d_t dot d_s) J(A_t,A_s),                 (F)
where J(A,B)=integral 1_A K1_B and edges are counted in one direction in this expression. In particular for two patches with opposite/compatible switches the inner product may be -2 or -1, capturing the genuine cooperative gain not seen during separate pointwise recoloring. A rigorously negative upper enclosure of (F) for any periodic candidate gives a strictly lower periodic needle probability by the sublattice construction, with no need to claim whole-plane limit estimated numerically. Conversely every ground state satisfies nonnegative (F) for all such patches. The zero-margin case of (F) is the tie-transition constraint in §3. For effectively specified patches and candidate tile boundaries (for example, finite rational polygons), the margin and patch integrals can be rigorously enclosed geometrically using angular boxes, as in the [weighted-grid certificate](weighted-grid-energy-cert.md). This does not claim computability for arbitrary measurable patches. This is a concrete local repair test beyond fitting a one-dimensional wave profile.

Current limitation. The deterministic and invariant minimizers, mixed-support conditions, and exact local variational test are established general structure. They do not identify a six-label ground-state pattern, do not prove the known wave is or is not a global ground state, and do not supply a numerical improvement of its energy. Preliminary approximate exploration of a transverse periodic shear, altered whole-tile palette shifts, and single/paired near-seam switches did not exceed the known upper bound; no result from those searches is claimed as a formal certificate. Any absolute novelty statement would need a fuller literature check.
