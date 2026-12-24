# Computable two-sided angular-energy certificates from finite weighted grids

Scope: a general, effective discretization for the periodic measurable probabilistic Hadwiger–Nelson infimum p*_k. No new numerical value for k=6, no proof that it is positive or zero, and no claimed improvement of the published six-color upper bound. Unlike the previous fixed-stagger wave result, the lower estimate here applies to every measurable periodic labeling, regardless of shapes, periods, or regularity. A finite weighted grid is not itself an exact unit-distance graph. The worst-case uniform mesh required at the current few-parts-per-million scale is impractically fine; an adaptive refinement certificate is provided in §6.

### Provenance and distinction from prior work

- Bourgeat, Heinrich, Melotti, Robert, *A probabilistic Hadwiger-Nelson problem* (2015), https://arxiv.org/abs/1501.02441 : periodic angular-energy definition, ordinary compactness implication, and bounded-table-to-periodic approximation (their Lemma 2). The precise normalization here counts only pairs inside the table without conditioning.
- Gwyn and Stavrianos, *A Finite Graph Approach to the Probabilistic Hadwiger-Nelson Problem* (2020), https://arxiv.org/abs/2008.07987 : weighted exact unit-distance graphs and a finitely additive badness framework. Our grid weights describe areas and angular incidences between square cells, not exact unit edges between their centers; our infimum is explicitly over periodic measurable colorings.
- Davi Castro-Silva, *Geometrical sets with forbidden configurations*, Forum Math. Sigma 11 (2023), e44, https://doi.org/10.1017/fms.2023.43 : Lemma 2 zero-measure removal, Lemma 4 a general configuration counting estimate with blurring, Lemma 5 bounded-window weak-* continuity. The elementary two-point Fourier estimate below gives an explicit cell-average operator-norm bound for this particular kernel; weak compactness and density removal themselves are not new.
- OpenAI, *The Euclidean plane is not five-colorable* (September 23, 2026), Theorem 1.3, https://github.com/openai/math/tree/main/preprints/The-Euclidean-plane-is-not-five-colorable-September-23-2026 : for every k, unrestricted proper plane k-coloring is equivalent to weak measurable k-coloring (unit pairs forbidden in product measure). The forward implication is a substantial imported theorem and is not reproved here. Section 4's density lemma is the same zero-measure principle used here.
- James Davies, *Measurable obstructions for unmeasurable colourings*, https://arxiv.org/abs/2610.12301 (2026), Lemma B.1 proves conull measurable proper coloring can be extended to an everywhere Lebesgue-measurable proper coloring, while fixing its density cores. Section 2, Theorem 2.2 gives existing finite measurable noncolorability certificates via labeled completely-positive/Boolean-quadratic radial inequalities. Mikhail Koshelev, Andrey Kupavskii, Vsevolod Voronov, *Ordinary and measurable colorings of Euclidean three-space*, https://arxiv.org/abs/2610.18907 (2026), §7 explicitly uses the same density-core completion. These completion facts are prior art, not claims of novelty.
A targeted search did not locate the exact explicit two-sided weighted-square-grid error and computable p*_k formulation below. This is not a comprehensive novelty claim; the general analytic ingredients and finite measurable obstruction principle clearly preexist.

## 1. Normalized local angular functional

Let mu be normalized arc measure on the unit circle and k>=1. For an L-periodic measurable partition in two independent directions, define p(c) as Pr[c(x)=c(x+u)] for x uniform in its fundamental parallelogram and u~mu, independent. Let p*_k be the infimum over all such periodic measurable k-colorings (all period lattices allowed; using fewer colors is allowed).

For Q=[0,L)^2, L>=1, a probability field f=(f_1,...,f_k) on Q satisfies f_i>=0, sum_i f_i=1 almost everywhere. Extend by zero to the rest of the plane. Define
    e_Q(f) = (1/L²) sum_i integral_{Q} f_i(x) (mu*f_i)(x) dx.
Both endpoints have to belong to Q because of the zero extension; normalization is by L², NOT by the measure of admissible pair parameters. Let m_Q be the infimum of e_Q over measurable probability fields.

For any periodic c, average e_Q of its restriction after a uniform translate of the period cell. For each direction u, the normalized measure of admissible starting positions is
    w_Q(u) = |Q intersect (Q-u)|/L²
           = (1-|u_x|/L)(1-|u_y|/L),    0<=w_Q<=1.
The translated equal-color indicator has expectation P_c(u), the uniform-base equal-label probability at direction u. Thus m_Q <= integral w_Q(u) P_c(u) dmu <= p(c), so m_Q <= p*_k. This does NOT assume angular isotropy of c.

Conversely, for a pure coloring of Q, repeat its values on square translates by L Z². Its angular energy is e_Q plus a wrapped-pair contribution bounded by
    s(L) = integral(1-w_Q(u)) dmu
         = 4/(pi L) - 1/(pi L²) <= 4/L.
The equality uses integral |cos(theta)| dmu=integral |sin(theta)| dmu=2/pi and integral |sin(theta)cos(theta)| dmu=1/pi. This periodization is valid for all measurable colorings, not just those with regular boundaries. It counts all crossings, including corner crossings only once.

## 2. A compact circle operator and an explicit quantitative projection bound

T_Q is the bounded self-adjoint positive-kernel operator f -> 1_Q (mu*(1_Q f)) on L²(Q). "Positive kernel" means pointwise nonnegative on nonnegative functions; it is not asserted positive semidefinite. Use the Fourier convention exp(-i xi dot x) with the matching Plancherel normalization. On the full plane the convolution multiplier is
    m(xi)= (1/(2 pi)) integral_0^{2pi} exp(-i |xi| cos(theta)) dtheta.
We will use the elementary estimate
    |m(xi)| <= min(1,3/sqrt(|xi|)).
At xi=0 use the bound 1. For t=|xi|>=1, put delta=t^(-1/2). The total length of removed stationary arcs around 0 and pi is 4delta. Integration by parts over [delta,pi-delta] bounds the remaining integral there by 4/(t sin(delta)): boundary terms contribute 2/(t sin(delta)), and the integral of |cos theta|/(t sin² theta) is at most 2/(t sin(delta)). The second nonstationary interval has the same bound. Since sin(delta)>=2delta/pi for 0<=delta<=pi/2, after division by 2pi the total is at most (2/pi+2)/sqrt(t)<3/sqrt(t). For t<1 the absolute integral is at most 1.

For R>0 restrict the multiplier to |xi|<=R. The inverse Fourier kernel of this bounded compact-frequency multiplier is bounded and thus square-integrable on Q x Q as a translation kernel. Restriction to Q makes the low-frequency operator Hilbert–Schmidt. The remaining multiplier has L² operator norm <=3/sqrt(R), so T_Q is compact by norm approximation. Inputs and outputs are both restricted to Q; no boundary extension regularity is needed.

Partition Q into n² squares of side h=L/n, with h<1/sqrt(2). Let P average a function on every cell (orthogonal L² projection). For smooth g on a square C of side h,
    ||g-P_C g||²_{L²(C)} <= (h/pi)² ||grad g||²_{L²(C)}.
For clarity: the one-dimensional inequality follows by even reflection to a period-2h function and the nonzero Fourier frequencies >=pi/h; it extends to H¹. Apply separately to each coordinate with orthogonality of the two successive averaging residuals to obtain the displayed square inequality. Summing over cells proves the same on Q.

Let f be zero-extended from Q, split its full-plane Fourier transform at R=3/h. Low and high parts f_lo,f_hi are orthogonal in L²(R²). The low output mu*f_lo has gradient L² norm <=3 sqrt(R)||f_lo||, since |xi||m(xi)|<=3 sqrt(|xi|). After restriction to Q and Poincare, its residual has norm <=h sqrt(R)||f_lo||, using pi>3. For the high output the norm <=3/sqrt(R)||f_hi|| and projection residual is a contraction. Cauchy–Schwarz in the two orthogonal input norms gives
    ||(I-P)T_Q f|| <= sqrt(h² R+9/R) ||f||
                   = sqrt(6h) ||f|| .
All norms here are ordinary L², not probability-normalized; the input zero extension preserves its norm. Self-adjointness then gives
    ||T_Q-P T_Q P|| <= 2 sqrt(6h) < 5 sqrt(h).
Since sum_i ||f_i||² <= L² (each f_i²<=f_i), the normalized error is uniformly independent of k:
    |e_Q(f)-e_Q(Pf)| <= 2 sqrt(6h) < 5 sqrt(h).             (1)
This is a stronger constant than the preliminary 12 sqrt(h), and requires no smoothness of the original f. High-frequency truncation acts on the convolution operator, not on an assumed bandlimited coloring.

## 3. Exact pure-grid minimization and the two-sided global bound

Write C_a for the cells; d_ab is center(C_b)-center(C_a). Define symmetric weights for ordered pairs
    A_ab = (1/L²) integral [h-|d_ab,x-u_x|]_+ [h-|d_ab,y-u_y|]_+ dmu(u).
This formula is the exact overlap area of two translated half-open cells; angular and spatial boundaries do not affect the integral. All weights nonnegative; sum_{a,b} A_ab = integral w_Q <=1. A_aa=0 because the cell diameter sqrt(2)h<1. For cellwise probability vectors z_a in the k-simplex, e_Q(z)=F(z)=sum_{a,b} A_ab (z_a dot z_b). Every unordered pair with a!=b is counted in both directions, as in the integral (using unordered edges one must use weight 2A_ab).

F is separately affine in each z_a because A_aa=0. Hence there is a pure minimizer: take any minimizer on the compact product simplex and successively replace z_a by a vertex of its simplex minimizing the current affine function, never increasing F. Equivalently, independently draw labels with probabilities z_a and average their costs. Thus
    G_{L,h}=min_{cell labels c_a in [k]} sum_{a,b} A_ab 1[c_a=c_b]
equals the probability-field grid minimum, with no integrality gap from allowing independent cell mixtures. It is a finite weighted minimum monochromatic-edge (equivalently max-k-cut) problem. The grid energy is a global minimization, not an output of a local optimizer.

Every grid field is a feasible local probability field; for arbitrary local f, (1) gives G_{L,h} <= e_Q(f)+5 sqrt(h). Taking the infimum,
    G_{L,h}-5 sqrt(h) <= m_Q <= G_{L,h}.
The left side is valid even for arbitrarily irregular local measurable colorings. Periodizing a pure minimizing grid labeling and using §1 gives
    max(0,G_{L,h}-5 sqrt(h)) <= p*_k <= G_{L,h} + s(L).   (2)
One can further cap the upper side by 1, or any known construction. No ordinary nonmeasurable coloring was approximated in deriving (2). Its lower bound is on the defined measurable periodic infimum.

The same projection argument on a fixed square torus of side L>=2 works by discrete Fourier modes, with periodized overlap weights (sum over lattice shifts). There is no boundary loss for the comparison within that fixed torus; A_aa=0 since neither zero shift nor a nonzero period shift can produce unit distance within a cell of diameter<1. This yields a useful fixed-period interval, but only the local-square version (2) uniformly controls the infimum over all periods.

## 4. Fully rational weight enclosures and computability

For rational L,h and each d_ab, parametrize each quadrant of the unit circle by t in [0,1]:
    u(t)= ((1-t²)/(1+t²), 2t/(1+t²)),  dtheta=2dt/(1+t²),
and rotate by q*pi/2 for q=0,1,2,3. Split [0,1] into M bins [j/M,(j+1)/M]. The first coordinate on the positive quadrant decreases, the second increases, so the endpoint fractions give exact enclosing intervals; rotate the enclosing boxes by the same quarter-turns. On a box, bound each hat [h-|d-u|]_+ by the minimum at either endpoint and maximum at either endpoint or at u=d if inside. Nonnegative products of these extrema enclose the overlap area. Inter-bin angular mass is enclosed between
    2M/(M²+(j+1)²) and 2M/(M²+j²).
Sum area times angle mass lower and upper bounds over all 4M boxes. Normalize by lower and upper bounds on total angle mass, obtained by summing the same angular quantities (so no separate irrational pi approximation is necessary), and by exact L². If desired every nonnegative summand can be rounded down/up to integer multiples of 1/U before summation to keep denominators short. Choose U/M->infinity with M; all interval widths tend to zero by uniform continuity of the hats and the rational coordinate maps, and angular mass stays bounded away from zero. Therefore each A_ab has arbitrarily tight certified rational enclosure.

Given enclosures A^-<=A<=A^+, minimize both exact rational finite objectives; e.g. exhaustive enumeration over k^(n²) labelings always terminates. Then G^−<=G<=G^+. Since for every labeling the objective difference is at most sum_{a,b}(A^+_ab-A^-_ab), the bracket converges to G. No need to enumerate rational probability simplex vectors: the zero diagonal made pure minimization exact. Translate this interval by the explicit errors in (2).

Consequently p*_k is a computable real (uniformly in k): given rational tolerance eps>0, choose integer L large enough that 4/L<eps/3, integer n so h=L/n<1/sqrt(2) and 5 sqrt(h)<eps/3, and refine rational weight bounds until G^+−G^-<eps/3. The interval [max(0,G^-−5 sqrt(h)), G^++4/L] encloses p*_k with length <eps, using rational outward square-root approximations if necessary. This is a terminating algorithm in principle, not an efficient one. In particular p*_k>0 has a finite rational weighted-grid certificate, while deciding whether p*_k=0 is a separate issue and does not follow from computability. No such positive certificate for k=6 was obtained here. At the known p_E~4.08·10^(-6) scale, even 5 sqrt(h) alone asks for h much smaller than 10^(-12), so the uniform estimate is not a practical winning search at present.

A small exact arithmetic fixture is provided in [verify-grid-energy-cert.js](verify-grid-energy-cert.js). For L=1,h=1/2,k=2, all four square cells form a weighted K4 with ordered weight a on adjacent pairs, b on diagonal pairs. The increasing parameter bounds give 0<a<b, self weight exactly zero. The minimum is 4a (two adjacent pairs each counted twice); 3+1 and all-one assignments cannot improve it. With 512 bins per quadrant and summand scale U=10^12, integer numerator/angle enclosure sums for adjacent and diagonal offsets are
    a: 5509599399,5792405551; angle 6279277784548,6287090286584.
    b: 58897909557,60100398013; same angle interval.
Hence G∈[4*5509599399/6287090286584, 4*5792405551/6279277784548], about [0.00350534,0.00368985]. This tiny fixture verifies the weight formula and rational direction procedure; it is not a useful global p*_2 bound due to large projection/seam errors.

## 5. Exact zero and the already-known measurable/ordinary transfer

A weak measurable coloring means a measurable k-partition for which the nonnegative unit-pair integral is zero in every bounded spatial starting window, including endpoints outside that window. Equivalently e_Q=0 for every square in an exhaustion: each bounded starting window and all its unit translates lie inside a larger square.

If p*_k=0, then m_Q=0 for every Q by §1. On each fixed square the probability-field constraint set is weakly sequentially compact in (L²)^k: it is closed convex and bounded. Compactness of T_Q yields weak continuity of each quadratic form (weakly convergent inputs are bounded and their T_Q images converge strongly). Thus each m_Q=0 is attained. Choose a zero field on each increasing centered square Q_n, extending to the rest of the plane with an arbitrary constant simplex vector. By successive weak-L² subsequences and a diagonal subsequence on Q_1,Q_2,..., get compatible local limits defining a global probability field p. Each fixed Q_j has zero energy along the tail because the original fields have zero nonnegative energy on larger squares; weak continuity gives e_{Q_j}(p)=0. Restrictions of larger weak limits agree with smaller ones, since extending tests by zero is legitimate. Choose the least maximal coordinate label i(x). Its indicator g_i<=k p_i; positivity of the circle kernel then gives e_{Q_j}(g)=0 for every j. Measurability and null-set representative changes are harmless because for every fixed direction translations preserve planar null sets, and Fubini applies to the pair parameters. This constructs a weak measurable coloring, not yet a pointwise proper coloring.

For completeness the density argument in Castro-Silva Lemma 2 / OpenAI density lemma can be seen directly here. If x,y are density-one points of the same measurable color, with y-x=u a unit vector, consider z in B(x,r/4) and directions with angle at most r/4 from u for small r>0. The product parameter measure of this domain is r³/64. All translated endpoints z+omega lie in B(y,r/2). Excluding z outside the class costs at most mu(arc)*|B(x,r/4) outside class|=o(r³). Excluding z+omega outside the class costs at most mu(arc)*|B(y,r/2) outside class|=o(r³), by translating each section for fixed omega. Thus there is a positive product measure of actual monochromatic unit pairs in a bounded window, contrary to weak propriety. The density-one sets are disjoint, Borel (use continuous ball averages along radii 1/n), and conull by differentiation. They agree with the initial labels modulo null sets.

To complete the coloring measurably, use Davies Lemma B.1 / Koshelev et al. §7. Each density core point is a density-one point of its own core, since replacing class by core changes it only on a null set. For any finite set V, choose a sufficiently small common ball of translation vectors so every prescribed core point of V retains its core color except a fraction less than 1/(2|V|) of shifts. Union bound leaves positive measure of shifts satisfying all core prescriptions. For V points outside the core, the shifts not entering the conull union form finitely many null sets. A remaining shift colors V compatibly and properly. The product [k]^{R²} is compact in ZFC; all unit-edge constraints and prescribed core colors are closed two- or one-coordinate conditions, and this finite-translation argument proves finite intersection. Extend to a proper whole-plane coloring fixing the cores. Only a planar null set remains arbitrarily colored, so the resulting classes are Lebesgue measurable (not asserted Borel).

Conversely, any proper measurable whole-plane coloring, or any proper measurable conull partition with arbitrary measurable filling of its null remainder, gives e_Q=0. Periodizing arbitrarily large squares yields p*_k<=s(L)->0. Together:
    p*_k=0 iff there is a weak measurable k-coloring
          iff there is an everywhere proper Lebesgue-measurable k-coloring.
Applying separately the imported forward direction of OpenAI Theorem 1.3 (ordinary proper -> weak measurable for every k) makes these conditions equivalent to unrestricted plane k-colorability. Therefore a positive certified lower bound on p*_6, if ever found, would exclude unrestricted six-colorings via that published transfer. The explicit weighted-grid bracket (2), compactness and cited transfer supply a framework, not a numerical resolution. The equivalent formulations themselves are assembled from established facts and should not be represented as new discoveries.

## 6. Adaptive projection/variance certificate beyond a uniform mesh

The uniform 5 sqrt(h) is intentionally worst-case. Here is a rigorous alternative reducing the penalty on nearly pure or finely subdivided cells, with no assumption that an arbitrary optimal partition is already nice. Partition Q into finitely many dyadic squares of side h_j=h_0 2^(-j) <=1 (take rational base side h_0 and rational box coordinates for the exact finite implementation), with different levels j allowed. Put P equal to their independent cell averages. Write z_{C,i} for those averages, f_i=P f_i+v_i, and v_{j,i} supported on the union of level-j cells. Each v_{j,i} has zero integral on each of its cells.

For any g in L²(Q), restricting the §2 Poincare/projection proof to just the level-j cells (all same side h_j) gives
    |<v_{j,i},T_Q g>| <= sqrt(6 h_j)||v_{j,i}|| ||g||.
This follows because cell averages of T_Q g pair to zero with v_{j,i}; the low-frequency Poincare estimate and high-frequency contraction remain valid on any disjoint subset of cells. By self-adjointness, for pairs of levels the absolute quadratic interaction is bounded by sqrt(6) min(sqrt(h_j),sqrt(h_l)) ||v_{j,i}|| ||v_{l,i}||. Put b_j=h_j^(1/4)||v_{j,i}||. Then the factor becomes sqrt(6) 2^(-|j-l|/4) b_j b_l. Using 2 b_j b_l <= b_j²+b_l² and the geometric row-sum bound,
    |<v_i,T_Q v_i>| <= sqrt(6)(1+r)/(1-r) sum_j sqrt(h_j)||v_{j,i}||²
                   < 29 sum_C sqrt(h_C)||v_i||²_{L²(C)},  r=2^(-1/4).
For an exact elementary constant check, r<841/1000 since (841/1000)^4>1/2, and sqrt(6)<49/20; their resulting bound is below 29. Sharper pairwise level bounds may be used directly.

Let W_i(x)=(T_Q P f_i)(x)=sum_D z_{D,i} phi_D(x), phi_D(x)=mu{u:x+u in D}. On cell C, let Omega_{C,i}(z) be any certified upper bound on oscillation (essential supremum minus infimum) of W_i. Because v_i has zero integral there, and integral_C (v_i)_+=integral_C (v_i)_- <= |C| z_{C,i}(1-z_{C,i}), one obtains
    |integral_C v_i W_i| <= |C| z_{C,i}(1-z_{C,i}) Omega_{C,i}(z).
The variance also satisfies ||v_i||²_{L²(C)} <= |C| z_{C,i}(1-z_{C,i}). Both inequalities follow from 0<=f_i<=1 and mean z: for the first use (t-z)_+ <= (1-z)t, and for the second t²<=t. Therefore, with exact cell overlaps A_CD as in §1 (rectangle overlap rather than equal-size hat for unequal squares), F(z)=e_Q(Pf), one has the adaptive lower certificate
    e_Q(f) >= F(z)
        - sum_{C,i} (|C|/L²) z_{C,i}(1-z_{C,i})
                   [ 2 Omega_{C,i}(z) + 29 sqrt(h_C) ].      (3)
The cross term is controlled by the actual coarse-color potential, not the worst possible Fourier norm. Pure coarse cells contribute zero penalty, regardless of their size, and only mixed cells need substantial refinement if a branch of a finite optimization has forced coarse purities. This is useful as a branch-and-bound refinement rule, not a general purity assertion. The bound can be loose for heavily mixed cells.

A certified finite choice is Omega_{C,i}(z) <= sum_D z_{D,i} omega_CD, where omega_CD encloses the oscillation of phi_D on C. Compute lower and upper phi_D simultaneously for all x in C: use the rational quadrant angle boxes of §4; if C+box is inside D, count its full angular mass in the lower bound, and if it is disjoint from D count zero in the upper bound; all other bins contribute only their mass to the upper bound. Use closures for safety (strict inclusion in D's interior for lower), sum rational masses and normalize with total-angle enclosure. Their difference gives omega_CD. One may subdivide C in a finite branch to sharpen the oscillation bounds; or use direct grouping of known same-label neighboring cells to avoid unnecessary independent oscillation sums. For unequal cells their horizontal and vertical overlap lengths are max(0,min of upper endpoints minus max of lower endpoints), which are continuous and exactly interval-enclosable by the same rational boxes. Thus replacing F by rational lower coefficients, omega and sqrt(h_C) by upper rational bounds gives a finite polynomial lower functional in z over the product simplex.

Minimize this lower functional rigorously (e.g. exhaustive rational simplex mesh with uniform polynomial Lipschitz error, or interval branch-and-bound) to certify a lower bound on m_Q and hence p*_k. A proof that its minimum is positive would suffice. For an upper bound, any explicit pure labeling of the adaptive cells can be repeated periodically and evaluated by their exact overlaps plus s(L). Neither the adaptive lower estimate nor the finite-weight fixture claims a usable six-color bound yet. This offers a concrete next direction for checking macroscopic cells and adaptively refining genuinely intermixed boundaries rather than making the entire box astronomically fine; unrestricted global minimization remains the central computational challenge.


*AI-assisted mathematical research, independently checked but not peer-reviewed.*
