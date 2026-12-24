# Explicit polynomial-in-bouquet-size quantitative bold witness and locked-origin badness bound

This supplies a positive explicit lower bound on probabilistic plane k-color badness **conditional on an actual finite locked-origin unit-distance graph**, and uniform detection of bold bouquets from near-proper measurable colorings. It does NOT produce such a graph for k=6, prove p*_6>0 unconditionally, or settle six-colorability. Constants are deliberately conservative and numerically very small.

## 1. Setup, source, and statement

Frankl–Hubai–Pálvölgyi, *Almost-Monochromatic Sets and the Chromatic Number of the Plane*, DOI 10.1007/s00454-023-00526-9, [published paper](https://oro.open.ac.uk/92261/7/92261final.pdf), Conjecture 1.1 and Theorem 5.1, establish the bold-bouquet idea and conditional bichromatic-origin obstruction. The latter is also a familiar measurable boundary argument (Falconer, discussed in the [Polymath16 May 2018 thread](https://dustingmixon.wordpress.com/2018/05/10/polymath16-fifth-thread-human-verifiable-proofs/)). Our earlier manuscripts prove the [full measurable conjecture](measurable-bold-bouquets.md) and the [literal algebraic-bouquet theorem in arbitrary proper colorings](bold-algebraic-proper-transfer.md). The common scaled-center circle geometry is also present in Frankl–Hubai–Pálvölgyi Proposition 5.6. The present result is a direct quantitative strengthening for palettes 2<=k<=6; it does not rely on the qualitative compactness proof of the measurable conjecture.

Let U=(u_1,...,u_n) be an arbitrary nonempty finite list of unit vectors in the plane (repetitions allowed), with n>=1. Each unit circle of the bouquet through x has center x+R_theta u_j. Write C for convolution with normalized unit-circle arc measure. For a periodic measurable simplex-valued field h=(h_1,...,h_k) (0<=h_i<=1, sum_i h_i=1), let < > denote normalized spatial mean on its period torus. Define its angular badness
    beta = sum_i < h_i C h_i >.
Pure fields give the usual probability of an equal-color unit segment. The argument also applies to jointly measurable stationary fuzzy fields with spatial expectations, in particular the continuous-factor sample laws from OpenAI spectral transfer. All means for such laws can equivalently be interpreted as expectation of a normalized spatial integral over any fixed bounded window.

Use the following positive rational constants:
    kappa = 1/(2n),       eta = kappa^2/(512n) = 1/(2048 n^3),
    alpha = eta/[4(k-1)], beta0 = alpha^2/44,
    r = (alpha^2/220)^2,  tau = kappa r/4,
    Delta = eta^2 r/(896 n).
In particular eta<1/2, r<1, and Delta scales as a positive constant times n^(-19) for fixed k.

The short-arc witnesses are chosen by the following distribution, independent of h and the origin. Consider all sign vectors (s_1,...,s_n) in {+1,-1}^n which occur as sign(-e dot J u_j) for some unit vector e avoiding the finitely many zero cases, with J the positive quarter-turn. There are at most 2n distinct sign patterns, since the signs are locally constant between at most 2n exceptional angles. Choose a pattern uniformly from this nonempty finite list. Choose theta uniformly in [0,2pi), independently, and t_j independently uniformly in [tau,2tau]. Put v_j=R_theta u_j and
    y_j=x+v_j-R_{s_j t_j} v_j.
Each y_j is on the exact unit circle centered at x+v_j, and all rotations and sample choices have been prescribed without reference to h. Define
    b_i(x)=(1-h_i(x)) E_{theta,s,t} product_j h_i(y_j),
    B = sum_i <b_i>.
In the pure case B is the probability that all chosen witnesses have one hue absent at the origin (at most one hue can satisfy this because n>=1). In a fuzzy field this is simply the defined nonnegative multilinear functional.

**Theorem A.** If beta<=beta0, then B>=Delta, for all real bouquet shapes U and every periodic measurable simplex field with 2<=k<=6, or stationary fuzzy field as above. The constants are independent of the bouquet angles, periods, and field.

**Theorem B.** Let G be any finite genuine planar unit-distance graph with m edges and a designated vertex of degree n>=1. If G has no proper k-multicoloring doubling this one vertex (two distinct hues at it, one at each other vertex, disjoint hue sets on every graph edge), then
    p*_k >= min(beta0, Delta/(m+n)).
Here p*_k is the infimum of beta over pure periodic measurable k-colorings of the plane. This requires no algebraicity of the graph embedding. By the previously established transfer ordinary proper coloring implies p*_k=0, so a finite k-lock implies chi(R^2)>=k+1. No actual k=6 lock is supplied.

## 2. Quantitative local ball lemma

Let h_i be any measurable [0,1]-valued function, replaced by a Borel representative if needed. Let B(z,r) have radius 0<r<=1, with average h_i at least 1-eta. We prove for every origin x in this ball
    b_i(x) >= (1-h_i(x))/(8n).                                      (1)
The proof depends on the distribution in Section 1, with tau=kappa r/4, not on a choice based on the field.

For this origin put e=(z-x)/|z-x| when x!=z, and choose an arbitrary unit e if x=z. Call theta good if for every j,
    |e dot J R_theta u_j| >= kappa.
For a fixed j the excluded angular fraction is 2 arcsin(kappa)/pi <= kappa, by the chord bound arcsin(a)<=pi a/2 on [0,1]. Therefore the good angular fraction is at least 1-n kappa=1/2. For each good theta select the inward signs satisfying -s_j e dot J v_j >= kappa. This sign vector occurs in the fixed sign list (apply its definition to R_{-theta} e). The sampled sign pattern matches it with probability at least 1/(2n), independently of theta.

Conditional on good theta and inward signs, for each j let t=t_j in [tau,2tau] and d=v_j-R_{s_j t}v_j. Then |d|=2 sin(t/2)<=t, and
    e dot d >= kappa sin t - (1-cos t)
              >= (95/96) kappa t - t^2/2
              >= (2/3) kappa t .
Indeed t<=kappa r/2<=1/4, sin t>=t-t^3/6>=95t/96, and t^2/2<=kappa t/4. If |x-z|>=r/2, then
    |x+d-z|^2=|x-z|^2-2|x-z| e dot d+|d|^2
             <= r^2-(2/3)r kappa t+t^2 < r^2
because t<=kappa r/2. If |x-z|<r/2, then |d|<=r/4 so the witness is again strictly inside the ball. The center case is included.

We bound the probability density of a single witness under theta uniform on the good angular set and t independent uniform on [tau,2tau], with the inward sign chosen from theta. The theta density with respect to ordinary angular Lebesgue measure is <=1/pi (good length >=pi). For a fixed sign branch, the displacement d has polar radius 2 sin(t/2), and its polar angle is theta plus a fixed phase and a function of t. The absolute Jacobian of (theta,t)->x+d is therefore sin t>=t/2>=tau/2. The map is one-to-one modulo 2pi in theta for each branch: the radius determines t and the angle determines theta. Restricting to the measurable good subset / sign branch can only decrease its pushed-forward density. Summing the two branches gives a density at most
    4/(pi tau^2)
with respect to planar Lebesgue measure, supported entirely in B(z,r). Hence for each j the expectation of 1-h_i(y_j) is bounded by
    [4/(pi tau^2)] * eta pi r^2 = 64 eta/kappa^2 = 1/(8n).
The same bound holds when t_j for all j are sampled independently as prescribed (independence is not required for the inequality below). Because 1-product_j a_j<=sum_j(1-a_j) for a_j in [0,1], the conditional average of the product of h_i witnesses, under good theta and the inward sign choice, is >=7/8. This is a conditional average over theta and t_j, not a pointwise-in-theta estimate. Returning to the actual sampling law, the probability weight of matching the inward signs at every good theta is the reciprocal of the fixed sign-list size, at least 1/(2n) and constant as a function of good theta. Thus
    E_{theta,s,t} product_j h_i(y_j)
        >= (1/2)*(1/(2n))*(7/8) = 7/(32n) > 1/(8n).
This proves (1). The planar absolute continuity of witness marginals just proved ensures that Borel changes on null sets do not affect this part of the argument.

Uniform-circle fallback. Instead of the short-arc distribution, let each witness be sampled independently uniformly over its entire circle, conditional on theta. On each good theta, restrict all witness angles to the same inward intervals of length tau used above. This restriction has probability (tau/(2pi))^n; conditional on it, t_j are exactly independent uniform on [tau,2tau] with the inward signs. The same conditional product estimate averaged over good theta is >=7/8. Integrating theta over its good fraction >=1/2 therefore gives a local lower bound (1/4)(tau/(2pi))^n(1-h_i(x)) >= (1/4)(kappa r/32)^n(1-h_i(x)), since pi<4. In Sections 3–4, this yields for the all-circle uniform witness functional B_full the bound Delta_full=(eta^2 r/448)*(kappa r/32)^n whenever beta<=beta0. This smaller, simpler bound also gives p*_k>=min(beta0,Delta_full/(m+n)) by the same union bound in Section 5. In particular it is a fallback not using the correlated sign-pattern sampling.

## 3. Smoothing and high purity on a small but fixed scale

Let m_i = h_i * nu_r be averaging over the uniform disk of radius r. Then m_i is continuous, 0<=m_i<=1, sum m_i=1. It has Lipschitz constant <=4/r: for centers displaced by d<=r, the symmetric difference of the disks is contained in the annulus with radii r-d and r+d, area 4 pi r d. Divide by pi r²; for d>r the trivial difference bound 1 suffices.

Let beta_r=sum_i <m_i C m_i>. We claim
    |beta_r-beta|<=5 sqrt(r).                                      (2)
For a periodic field use torus Fourier expansion with angular frequencies xi. The circle multiplier is J0(|xi|), with |J0(t)|<=min(1,3/sqrt(t)) (elementary stationary arc removal and integration by parts, already shown in [weighted-grid energy certificates](weighted-grid-energy-cert.md) Section 2). The disk multiplier a(xi)=hat nu_r(xi) is real, |a|<=1, and |1-a|<=r|xi| by averaging |1-exp(i xi dot z)| over the disk. Hence
    |1-a²|<=min(1,2r|xi|).
The product |J0(rho)| min(1,2r rho) <=3 sqrt(2r)<5 sqrt(r) by splitting at rho=1/(2r). The sum of the spectral squared norms of all h_i is sum_i <h_i²><=1 by the simplex constraint. This proves (2). The same argument on the continuous translation factor uses the spectral theorem for strongly continuous unitary translations and the same multiplier. More generally for a jointly measurable statistically translation-stationary field, stationarity and L²_loc translation continuity give continuity of its covariance (integrate over a bounded spatial window and use bounded convergence); Bochner's theorem gives ordinary finite spectral measures of total mass sum_i E h_i²<=1. Disk and circle averaging multiply these measures as above, so (2) follows. Local section exceptions can be handled by averaging over x: each fixed translated point exception is planar null, and Fubini handles the circle and disk parameters.

Under beta<=beta0, our r yields 5 sqrt(r)=alpha²/44, so
    beta_r<=alpha²/22.                                           (3)

For each i define A_i={x:m_i(x)>=alpha} and let rho_i=<1_{A_i}>. Its own unit-incidence mean e_i=<1_{A_i} C 1_{A_i}> is at most <m_i C m_i>/alpha², by nonnegativity. Use the genuine Moser spindle G_7 with seven vertices, eleven edges and independence number 2. One explicit realization is two diamonds sharing apex O=0. First opposite tip is (sqrt(3),0), its common unit neighbors (sqrt(3)/2,±1/2); the second diamond is rotated about O with cos angle=5/6, sin angle=sqrt(11)/6, so the opposite tips are at distance 1. Take the eleven edges of the two K4-minus-one-edge diamonds plus the edge joining opposite tips. Its independence number <=2: if O selected, the four common neighbors excluded and at most one opposite tip selected; if O absent, the remaining three vertices in each diamond form a triangle. Two independent vertices exist, so equality. Extra geometric edges, if any, need not be included.

In any placement, number of spindle vertices in A_i <=2+number of spindle edges with both endpoints in A_i: delete one occupied endpoint per occupied edge to get an independent vertex set, removing at most one vertex per such edge. Average over common rotation and translation (uniform period-torus position, or stationary ensemble with spatial averaging). Each vertex has mean rho_i and each edge has mean e_i, regardless of initial direction. Thus
    7 rho_i <= 2+11 e_i.
Sum over hues and use (3):
    sum_i rho_i <= 2k/7 + 11 beta_r/(7alpha²)
                 <= 12/7+1/14 = 25/14 < 2.                       (4)
This is precisely where k<=6 is used. No inequality for k>=7 is claimed from this spindle. At every point at least one m_i>=alpha because alpha<1/k. The number N(x) of such hues is integer >=1, so P[N=1]>=2-E N>=3/14 by (4). On N=1, the unique active hue i has m_i>=1-(k-1)alpha=1-eta/4. Consequently the sum of densities of
    H_i={m_i>=1-eta/4}
is >=3/14. All of this concerns fuzzy smoothed values and does not assert purity of h.

## 4. A positive density of intermediate balls

Consider (x,u) with normalized unit direction u and stationary/uniform position x, including an index i. The summed measure of starting in H_i is at least 3/14. The summed measure of those starts for which m_i(x+u)>1-eta is <=4 beta_r: on such pairs the product m_i(x)m_i(x+u)>=(1-eta)^2>=1/4. Hence the summed measure of pairs satisfying
    m_i(x)>=1-eta/4,  m_i(x+u)<=1-eta
is at least 3/14-4 beta_r >=1/7. The last inequality follows from beta_r<=alpha²/22 and alpha<=1/4, giving 4 beta_r<=1/88<1/14.

Along any of these segments t->x+t u for 0<=t<=1, m_i starts above 1-eta/2 and ends at or below 1-eta. Continuity and its Lipschitz bound 4/r give length in t of at least eta r/8 during which
    1-eta <= m_i(x+t u) <= 1-eta/2.
For example take the last visit to upper endpoint before the first visit to lower endpoint, and use the required change eta/2. Let I_i be the set on which the displayed value interval holds. Average the segment occupancy inequality over i,x,u,t; translation invariance of x makes the average on the left exactly sum_i <1_{I_i}>. We conclude
    sum_i <1_{I_i}> >= eta r/56.                                  (5)

For a center z in I_i, the radius-r ball mean h_i is m_i(z)>=1-eta, so the local ball lemma (1) applies at every origin x inside that ball. Its ball average gives
    (nu_r*b_i)(z) >= [1-m_i(z)]/(8n) >= eta/(16n).
This inequality is in spatial variables for each field separately, not a conditioning on the random placement in the global badness. Take spatial mean / stationary expectation. Since <nu_r*b_i>=<b_i>, nonnegativity gives
    <b_i> >= (eta/(16n)) <1_{I_i}>.
Sum and use (5):
    B >= eta^2 r/(896 n) = Delta.
This proves Theorem A with the exact rational constants stated. No compactness or mesh optimization is required.

## 5. The locked-origin bound on probabilistic unit-segment badness

Fix any finite actual unit-distance realization of G as in Theorem B, with designated vertex at 0 and neighbors u_1,...,u_n. Let h be any pure periodic coloring. Randomly place the graph by the same common orientation theta and uniform position x modulo its period lattice, choose witness signs and magnitudes from Section 1 independently of theta,x. If the bold witness event (all y_j one hue i, absent at x) holds and every graph edge and every center-to-witness edge is properly colored, all neighbors of the origin have hue different from i. The graph's actual labels then yield a valid proper k-multicoloring with i added to the origin, contradicting its lock. Thus the event implies at least one monochromatic edge among these m+n edges.

For each graph edge its probability of being monochromatic is beta by uniform placement. For each center-to-witness edge, condition on the selected sign pattern and t_j. Its displacement is -R_theta R_{s_j t_j}u_j, a unit vector with uniform orientation because theta is independent uniform; conditional on theta its start x+R_theta u_j is uniform modulo the period lattice because x is. Hence that edge's badness probability is beta as well. No assumption of independence among different edge events is made. The union bound gives
    B <= (m+n) beta.
If beta<=beta0, Theorem A implies beta>=Delta/(m+n); if beta>beta0, the other bound applies. Taking the infimum over pure periodic fields proves Theorem B. In particular the proof does not need a finite algebraic menu or an algebraic realization of G, and the bound remains valid for transcendental embeddings. The conditional lower bound is explicit rational and positive, albeit tiny, not necessarily the best known bound for any concrete witness.

## 6. Optional finite relative-arc detection in algebraic invariant laws

Here we also turn Theorem A into uniform finite witness sampling for arbitrary Gamma-invariant probability laws on labelings of the algebraic plane E=F(i), F=Qbar intersect R, K the algebraic unit directions, Gamma=E semidirect K. This extension uses the OpenAI, [*The Euclidean plane is not five-colorable*, 23 September 2026](https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026), character rigidity theorem (source thm:rigidity, Theorem 2.3) and continuous factor lemma (lem:palettes-continuous-factor, Lemma 4.1), as in our prior algebraic bold transfer manuscript.

Let f_i=1[c(0)=i], p_i=P_cont f_i, b_i^wild=f_i-p_i. The spectral measure on the continuous translation characters for p_i is invariant under K acting by ordinary rotations (p_i is rotation-fixed). Since K is dense and the induced action on ordinary frequencies is continuous, it is radial under the full ordinary circle group. The distinct algebraic translates of b_i^wild are pairwise orthogonal by wild spectral rigidity. Their norms satisfy sum_i ||f_i||²=1 and ||p_i||²+||b_i^wild||²=||f_i||². This holds for arbitrary invariant laws; no properness requirement.

Let A_s be the Bochner average, on H_cont, of T_{-R_{s t}1} for t uniform [tau,2tau], for each sign s=+1,-1 separately. We need the per-sign operators, because the prescribed signs in the local probability law are correlated. For each N>=1 choose N distinct algebraic directions w_{s,a} with arguments within tau/(10N²) of the N midpoint arguments on the corresponding arc (center -1), a=1,...,N; select for each sign from the dense K. Define A_{s,N}=N^-1 sum_a T_{w_{s,a}}. All directions within each sign are distinct. We claim a uniform
    ||A_{s,N} f_i - A_s p_i||_2 <= 9 N^(-1/5) ||f_i||_2.            (6)

Here is an explicit verification (the bounds are no worse than for the two-arc mixture). On a frequency xi of radius rho, if rho tau <= N^(4/5), the amplitude difference of the empirical Fourier average and the exact arc average is bounded by rho tau/N, by matching each midpoint to its t bin and using |exp(i a)-exp(i b)|<=|a-b|. At high frequencies use radial averaging. For m=|a-b|>=1, chord distance between empirical directions is >=m tau/(3N): their angular distance is at least (m-1/(5N))tau/N >=(4/5)m tau/N and at most 2tau<=1/4, and the chord bound 2 sin(d/2)>=d/2 suffices. (Actual tau<=1/8.) Consequently the angular average of the empirical squared Fourier amplitude at radius rho is at most
    1/N + (6/N) sqrt(3N/(rho tau)) sum_{m=1}^{N-1} m^(-1/2)
    <= 1/N + 12 sqrt(3)/sqrt(rho tau)
    < 1/N + 21/sqrt(rho tau).
This uses the J0 bound, at most two indices per separation m for a fixed a, and sum_{m=1}^N 1/sqrt(m)<=2 sqrt(N). A sharper constant is unnecessary. The continuous arc's angular average of squared Fourier amplitude is at most
    (3 sqrt(2)/(tau sqrt(rho))) * max_{t in [tau,2tau]} integral_tau^{2tau} |t-s|^(-1/2) ds
    <= 12/sqrt(rho tau).
Indeed the chord between continuous angles is >=|t-s|/2 and the integral's maximum is 2 sqrt(2tau). The radial squared error at high frequencies, bounded by twice each squared norm, is therefore <=2/N+66/sqrt(rho tau)<=68 N^(-2/5). This gives sqrt(68)<9 by these deliberately loose per-sign bounds. At low frequencies the squared bound is <=N^(-2/5). The wild term A_{s,N} b_i^wild has norm exactly ||b_i^wild||/sqrt(N) by orthogonality, and this lies orthogonal to the continuous term. Since N^-1<=N^(-2/5), together
    ||A_{s,N} f_i - A_s p_i||_2 <= 9 N^(-1/5) ||f_i||_2.
The bound is uniform over all invariant laws and all tau>0 used here, and over rotating the arcs by each algebraic u_j: their norms are unchanged by rotation covariance and rotation fixity.

For a fixed algebraic bouquet U, sample the same sign pattern as before, and conditionally independent witness positions from the N algebraic directions on each corresponding relative arc. At origin 0, the resulting probability of a selected bold tuple is
    B_N = sum_i E_mu[(1-f_i) E_s product_j T_{u_j} U_{u_j} A_{s_j,N} f_i],
where U_v is the rotation Koopman operator satisfying U_v T_z f=T_{v z}U_v f. Here f_i rotation-fixed; this formula places the witness at u_j+u_j w_{s_j,a}. Every finite pattern is evaluated in the raw labeling, and B_N is an ordinary event probability. Replacing each sample operator by its continuous counterpart gives an L1 error <=9 n sqrt(k) N^(-1/5) by product telescoping on [0,1], Cauchy-Schwarz, and sum_i ||f_i||²=1. Conditional expectation onto H_cont then replaces 1-f_i by 1-p_i because every other factor belongs to that factor. The resulting mean equals the continuous-field B from Section 1: first identify the joint spatial samples by the standard measurable representative construction; average over x using translation invariance and over algebraic rotations using covariance, then use strong continuity of the translated factors as ordinary angle varies. Alternatively write the per-sign Bochner integrals explicitly over theta,t; density of algebraic rotations and dominated continuity of translated p_i imply equality. Fubini in x disposes of the spatial exceptional sections. The continuous-factor sample's beta is the original unit-edge badness probability by exact pair-preservation of OpenAI rigidity (wild residual orthogonal at every nonzero displacement), valid without properness.

Thus for beta<=beta0 we have B_N>=Delta-9n sqrt(k) N^(-1/5). Choose N so the latter error<=Delta/2, an explicit computable integer (e.g. N>=(18 n k / Delta)^5 suffices). The finite relative arc direction list depends on n,k only, not on the bouquet angles or the law; the list of sign patterns depends on the bouquet shape and has size <=2n. Then a selected bold tuple has probability >=Delta/2. This is a finite uniform detection statement for every algebraic bouquet and every sufficiently near-proper invariant law, including actual arbitrary proper plane colorings via orbit averaging. It does not extend the spectral rigidity theorem to arbitrary real fields. For the real-shape quantitative locked-origin conclusion, Section 5 is already sufficient with ordinary angular averaging.

## 7. Scope and practical limitations

The key improvements are the explicit local high-density ball witness with a finite list of sign patterns, and the Moser-spindle smoothing argument forcing enough such balls with a positive complement mass. Using short relative arcs and valid sampling independent of the coloring avoids an exponentially small factor from sampling all witness directions uniformly on full circles; Delta has polynomial n^(-19) dependence for fixed k. The absolute constants, especially r=(alpha²/220)^2, are nevertheless extremely small. This is a rigorous general quantitative reduction and not currently a competitive numerical certificate for p*_6.

No claim of an actual graph with a universally locked six-color origin, a full plane 6-coloring, a 7-chromatic finite witness, or proof of the full nonproper arbitrary-color bold conjecture is made. The measurable quantitative assertion allows every actual real bouquet shape; the optional finite invariant-law detection uses only the published algebraic-plane spectral theorem.

*AI-assisted working manuscript, independently cross-checked on 24 December 2026; not peer reviewed.*
