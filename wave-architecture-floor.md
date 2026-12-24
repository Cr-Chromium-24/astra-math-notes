# A uniform angular-energy floor for broad fixed-stagger wave colorings

This theorem is limited to a specified architecture, not to arbitrary plane six-colorings. The architecture uses completely covering staggered horizontal rows, arbitrary measurable horizontal side profiles in allowed bands, and arbitrary finite superperiods. It allows each row and column boundary to change independently. For every member the angular monochromatic probability is strictly greater than 2.2·10^(-6). Thus one cannot attain a vanishing-energy sequence merely by refining or asymmetrically modifying these profiles at fixed row geometry. This is NOT a bound for grid colorings in general or for other tiling topologies. The published complete-wave upper bound of O'Neill, Kirkby, Astra and Fable (24 Nov 2026) is 4.077146893978·10^(-6); the present result is an architectural LOWER bound, not an improvement of their upper bound.

Literature: the wave topology and its symmetric profile formulas are from O'Neill et al., *Six colours suffice for every unit-distance graph with at most 10,689 vertices or 245,510 edges*, §2 and §4 (https://charlesponeill.com/maths-releases/hadwiger-nelson/hadwiger-nelson.pdf). The probabilistic compactness criterion is already in Bourgeat et al., *A probabilistic Hadwiger–Nelson problem*, arXiv:1501.02441. Below are full self-contained proofs of the extra convexity, symmetry reduction and uniform positive floor for the broader architecture described here. No claim of a literature search proving novelty.

## 1. Complete architecture, including allowed lack of symmetry

Work in ordinary Cartesian coordinates (u,y). Fix H=1/2, g=H/2, sigma=3H/2. Choose any real x with .9<x<.99. A column indexed i in Z has its local ordinate t=y−sigma i. Introduce arbitrary measurable functions B_i(t), C_i(t) satisfying the independent endpoint bands
    -1/20 <= B_i(t) <= 1/20,
    max(4/5,2x−99/100) <= C_i(t) <= min(99/100,2x−4/5).
Allow any positive integers P,Q as superperiods: B_{i+P}=B_i, C_{i+P}=C_i, and the functions are periodic in t with period 3HQ. No relation between their individual rows/columns, no smoothness, and no initial reflection symmetry is required.

At height y, the successive outer left, inner and outer right boundaries of column i have horizontal coordinates
    2xi+B_i(t),   2xi+C_i(t),   2x(i+1)+B_{i+1}(t−sigma).
They are strictly ordered by the numerical margins, and the last equals the first boundary of the next column. Thus these intervals cover the horizontal line, with no blanks. Use six labels (L,k),(R,k), k=0,1,2. The half-open region from the first to the second boundary has label (L, floor(t/H) mod 3); from the second to the third it has (R, floor((t+g)/H) mod 3). Take any consistent half-open convention for all vertical/horizontal seams. Their sets are null by Fubini even for measurable B_i,C_i. The labeling is everywhere defined and measurable; periods are P(2x,sigma) and Q(0,3H). Allowing arbitrary P,Q includes every finite-index superperiod on the basic lattice. The names of labels may be globally permuted, but this architecture does not permit a different choice of palettes or additional disconnected horizontal intervals within a row.

Let E be the average probability that x_0 and x_0+e_theta have equal labels, with x_0 uniform over a fundamental domain and theta uniform on the circle, independently. It is unaffected by modifications on null seams and by enlarging to a superperiod. If measurable periodic six-colorings (not necessarily of this architecture) ever have E tending to 0, an arbitrary finite unit-distance graph can be properly placed: random common rotation and translation gives each edge equal probability E, and the union bound is <1 once its edge number times E is <1. De Bruijn–Erdos compactness then gives ordinary plane six-colorability. The theorem below rules out such vanishing E only along the specified fixed-stagger family.

## 2. Exact convexity with all endpoint profiles variable

For fixed x,H,g,sigma,P,Q, E is convex as a function of all endpoint profiles B_i,C_i in their allowed bands. Here are the overlap details to ensure no near vertical or additional period terms are hidden.

Each left hue tile in a row of height H has horizontal local interval [L(y),R(y)) with L∈[-.05,.05], R∈[.8,.99]. For right tiles reflect about the corresponding column right anchor 2x(i+1) (not its variable edge); their local reflected intervals have the same bounds, namely endpoints -B_{i+1}(t−sigma) and 2x−C_i(t). Combining any two cells of a given label therefore compares the SAME side, and its row start differences are sigma(i'−i)+3Hj for some integer j. The row phase g cancels. Relative horizontal anchor separation is 2x(i'−i), with sign reversed for right reflection; this is fixed independently of endpoints.

For a unit displacement, the absolute local horizontal shift D and vertical shift delta between candidate tiles must satisfy D<1.04 and |delta|<H to have positive-area overlap. If column indices differ by two or more, D≥4x−1>2.6, so the comparison is zero. If they differ by exactly one, D≥2x−1>.8. In the same column, vertical row start differences are multiples of 3H=1.5, and the unit vertical component has magnitude at most one. Positive overlap of two height-H intervals is possible only for the zero start difference; the extremal |delta|=H contact when |e_y|=1 has area zero. Hence in this same-column case positive overlap requires |e_y|<H, so D=|e_x|>sqrt(3)/2>.8.

Thus for every possibly nonzero comparison one may arrange D>=.8 by swapping its two intervals if necessary. On any fixed pair of heights the overlap of local intervals [L_1,R_1) and [L_2+D,R_2+D) is EXACTLY
    [ R_1 − L_2 − D ]_+.
Indeed the shifted lower endpoint exceeds L_1 (their original spread is at most .1), and the shifted upper endpoint exceeds R_1 (their original spread at most .19). The positive part is convex in its two endpoint arguments, which are affine in the profiles. Vertical integration ranges are fixed by row starts and displacement, so independent of endpoint shapes. Unfold all second tiles against one representative first tile per periodic orbit; the representatives form a measurable fundamental set of fixed covolume even though its shape depends on the profiles. Sum over all same-label tile pair comparisons modulo the superperiod, integrate over heights and theta, and divide by that fixed area; one obtains a nonnegative linear combination of convex functions. The identically zero comparisons above are legitimate omissions. This proves exact convexity. No assertion about convexity of angle or scale parameters is made.

## 3. Symmetry averaging over the broad family loses no energy

The group averages below concern the endpoint FUNCTIONS, not a probabilistic choice of one of two colorings.

First average over shifts by the primitive periods (2x,sigma) and (0,3H) inside the finite superperiod. These translate the profiles in column index and ordinate without changing labels or E. Convexity gives a coloring with profiles B(t),C(t), independent of column and periodic in t with period 3H, whose energy is no greater than that of the original. Next average over vertical shift by H; this cyclically permutes the row residues of both side labels and leaves E invariant. We obtain H-periodic B,C with no greater energy. All endpoint bands are convex so these averages stay within the architecture.

Now reflect globally in u=0. A point of old column i and local coordinates (u',t) belongs to reflected column i'=-i−1 with u''=2x−u' and t''=t+(2i+1)sigma. Since 2sigma=3H, modulo H we have t''=t+H/2. The reflected profiles expressed in the new column frame are
    B_new(t'')=−B(t''),
    C_new(t'')=2x−C(t''+H/2).
Indeed the reflected old right boundary is -B(t−sigma) = -B(t''), and the inner is 2x−C(t). The reflected row labels are a fixed permutation: old (L,k) becomes (R,k+2), since t''+g=t+(3i+2)H; old (R,k) becomes (L,k+1). Thus E is unchanged. Averaging with the reflection yields B=0 and C(t+H/2)+C(t)=2x, with no increase of E.

Finally vertical reflection y→−y transforms t to −t−2i sigma=−t−3Hi, hence within H-periodic profiles replaces them by their values at −t. It permutes left row indices k→−k−1 and right row indices k→−k modulo 3, off seams. Averaging leaves B=0 and the complement relation intact, and gives an even H-periodic C=r. Thus the familiar complete symmetric wave form with r(H−y)=r(y), r(y+H/2)=2x−r(y), and .8≤r,2x−r≤.99 has energy no greater than the original arbitrary-superperiod profiles. No monotonicity, differentiability or piecewise-linearity is necessary for the reduction.

## 4. Its exact angular formula and pointwise minimization

For the averaged coloring write T={(u,y):0<y<H, 0<u<r(y)}. Every hue is a translate of T or its horizontal mirror repeated on Lambda=Z(2x,sigma)+Z(0,3H), whose covolume is 6xH. Vertical symmetry of the tile and mirror symmetry of Lambda imply that the tile's covariogram and the aggregate equal-hue probability are invariant under either axis reflection. Thus the average over the full unit circle equals the first-quadrant average. Each of the six equal-color classes contributes the same covariogram sum divided by 6xH, giving factor 1/(xH).

For 0<=theta<=pi/2 the only possible lattice offsets are 0 and (2x,sigma), by the earlier comparison cutoffs and the vertical displacement ranges (same-column j=0; neighboring positive column only the centered shift sigma=.75 has |sin theta−sigma|<H). Their horizontal displacements are cos theta and 2x−cos theta and vertical displacements are sin theta and |sigma−sin theta|. For positive overlap the exact slice formula above applies with B=0, so the covariogram is integral_{delta}^H [r(y)−D]_+ dy, and is zero if delta>=H. In the second term horizontal support requires cos theta>2x−r(y)>=.8, hence sin theta<.6<sigma, and delta=sigma−sin theta on the nonzero part. Thus exchanging height and angular integration, which is valid for these nonnegative integrands, gives an EQUAL expression rather than an upper envelope:
    E = 2/(pi x H) integral_0^H [ F1(y,r(y)) + F2(sigma−y,2x−r(y)) ] dy,
    F1(y,r) = integral_0^{arcsin y} [r−cos theta]_+ dtheta,
    F2(w,c) = integral_arcsin w^{pi/2} [cos theta−c]_+ dtheta.
This has the same form as Proposition 13 in O'Neill et al.; equality here follows because the shifted other right endpoint always exceeds the first tile width for the surviving large D, even without slope restrictions. The same integral derivation works with general measurable even profiles satisfying the bands.

For completeness, for arbitrary row phase g∈[0,H] and skew sigma∈[.65,.85] at H=.5, but B=0 and H-periodic inner profile r (not imposed even or complementary), define
    A_sigma(y,r)=F1(y,r)+F1(H−y,r)+F2(sigma−y,2x−r)+F2(y+2H−sigma,2x−r).
Then the exact complete-strip energy is
    1/(2 pi x H) integral_0^H [ A_sigma(y,r(y)) + A_{3H−sigma}((y+g) mod H,2x−r(y)) ] dy.
This follows by keeping both half-quadrants separately for the non-symmetric tile covariogram; the reflected right tile has width 2x−r(y−g) and its lattice skew has reversed sign modulo 3H. For positive horizontal directions, same-column offsets use vertical shifts ±sin theta. The neighboring column can contribute through sigma−sin theta on the positive-y quadrant and sigma−3H+|sin theta| on the negative-y quadrant, since support forces |sin theta|<.6 and both sigma,3H−sigma≥.65. The two respective height lower/upper forms are sigma−y and y+2H−sigma. This formula is exact and convex pointwise in r for every fixed x,g,sigma, but NOT a lower bound uniform over other g,sigma with variable outer seams. It offers a decoupled scalar optimizer outside the mirror-symmetry choice.

## 5. Strictly positive architecture floor from pairwise variance

Return to the fixed stagger/row architecture of sections 1–3. Group the four heights t,H−t,H/2−t,H/2+t for t∈[0,H/4]=[0,1/8]. Their widths are an r-value twice followed by c=2x−r twice. Put
    a(t)=sqrt(1−(.5−t)^2),
    b(t)=sqrt(1−(.25+t)^2),
    S(t)=a(t)+b(t).

On its active side r>sqrt(1−y²), the first derivative of F1(y,r) is arcsin y−arccos r, zero at the threshold, and the second derivative is 1/sqrt(1−r²)≥5/3 for r≥.8. On the active side c<sqrt(1−w²), F2(w,c) has derivative −(arccos c−arcsin w), also zero at the threshold, and second derivative the same ≥5/3. Integrating twice gives the lower bounds (5/6)[r−sqrt(1−y²)]_+² and (5/6)[sqrt(1−w²)−c]_+², respectively, whenever the relevant threshold lies in [.8,.99]. All thresholds used next do.

Specifically:
- F1 at y=H−t penalizes r>a(t) and F2 at y=H/2+t penalizes r<a(t), hence their pair bounds (5/6)(r−a(t))².
- F1 at y=H/2+t penalizes c>b(t) and F2 at y=H−t penalizes c<b(t), hence their pair bounds (5/6)(c−b(t))².
All other terms in the grouped integral are nonnegative and omitted. As r+c=2x, the retained lower bound is at least (5/12)(2x−S(t))². The averaged energy therefore satisfies
    E >= 5/(3 pi x) integral_0^{1/8} (2x−S(t))² dt.

S is strictly increasing before t=1/8: its derivative is (.5−t)/a(t)−(.25+t)/b(t), positive because z/sqrt(1−z²) increases strictly for z∈(0,1). Let T=1/8, N=128, t_i=iT/N. For any beta, the variance identity gives
    integral_0^T (beta−S(t))² dt
        >= (1/(2T)) integral_0^T integral_0^T (S(t)−S(u))² dt du
        >= (T/N²) sum_{0<=i<j<N} [ S(t_j)−S(t_{i+1}) ]² .
The second bound restricts the double integral to disjoint ordered bins and uses monotonicity, counting both orders. Lower-bound each gap by outward rational square-root enclosures of the relevant S endpoints. With coordinate scale U=10^9, use integer floor values of each sqrt (each obtained by binary square comparisons), so S(t_i) lies between lower_i/U and (lower_i+2)/U. Replace a negative rounded gap by zero and accumulate the integer squared gaps. The exact replay verify-wave-architecture-floor.js obtains
    sum = 550137099134726670 .
Since x<1 and pi<355/113,
    E > (565 * sum)/(1065 * 8 * N² * U²)
      = 310827461011120568550 / 139591680000000000000000000
      > 2.2·10^(-6).
The constant-pi enclosure follows, for example, by the short alternating Machin series explicitly checked by the replay. This strictly positive lower bound therefore holds for the original unaveraged full superperiod labeling as well. It is within a factor below 1.86 of the published optimized-wave upper p_E, but not an estimate of the minimum among all measurable plane colorings. To attempt a vanishing-E sequence one must escape at least one of the present architecture restrictions, such as the row/phase/scale positions, the one-interval-per-height form, or the palette/width assumptions. Merely breaking mirror symmetry or extending the period cannot do so inside this theorem's scope.

Exact variance replay: [verify-wave-architecture-floor.js](verify-wave-architecture-floor.js).

*AI-assisted mathematical research, independently checked but not peer-reviewed.*
