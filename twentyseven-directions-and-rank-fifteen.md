# Twenty-seven arbitrary unit directions are GOOD; actual direction-relation rank fifteen

Research manuscript, 29 December 2026. Developed with GPT-6.2 Astra Ultra; not peer-reviewed. Two independent proof reviews passed: [first](signed-wave-27-and-rank15-cold1.md), [second](signed-wave-27-and-rank15-cold2.md). This extends the already double-reviewed signed variable-height wave geometry and twenty-five-direction theorem. The palette itself is unchanged; a substantially larger, fully continuous six-height domain has been certified by exact integer arithmetic and a stronger fixed-height activation test. This does not solve the full-plane problem.

Inputs (already dual-reviewed):
- signed-variable-height-wave-palette.md, Sections 1–5: signed independent profiles, safe loops, sign-independent scalar criterion and nested OPEN obstruction intervals.
- twentyfive-directions-and-rank-fourteen.md: exact continuous box proof method and GOOD dispatch.
- six-colors-relation-rank-thirteen.md: inclusion-minimal non-GOOD menus have N<=2s-3.
New standalone exact certificate generator/checker: verify-signed-wave-six-heights-27.js.

## 1. Exactly justified rotation averaging for twenty-seven directions

Let N<=27 arbitrary distinct unoriented actual unit directions be given. Choose random rotated axes, with angle uniform modulo pi; orient each direction with nonnegative horizontal component. Its absolute vertical magnitude s is |sin| of the relative angle. Put Bmax=49/80. The probability that s belongs to the OPEN counted window (1/4,Bmax) is
    2 delta/pi,   delta=arcsin(49/80)-arcsin(1/4).
We prove delta<7pi/54 by rational arithmetic. With G(x)=sqrt(1-x^2), the exact square comparisons give
    G(1/4)<9683/10000,    G(49/80)>7904/10000.
Thus
    sin(delta) = (49/80)G(1/4) -(1/4)G(49/80)
    < (49/80)(9683/10000) -(1/4)(7904/10000)
    =316387/800000 <989/2500.
Meanwhile pi>3.14 gives 7pi/54>1099/2700; both are below pi/2. Since 1099/2700<51/125, the Taylor lower bound sin x>=x-x^3/6 yields
    sin(7pi/54)>1099/2700-(51/125)^3/6 >989/2500.
The final inequality is purely rational, equivalently
    77200/6750000 >132651/11718750,
whose cross products are 904687500000>895394250000. By strict monotonicity of sine on (0,pi/2), delta<7pi/54. Hence the expected number of actual heights in the counted window is strictly less than 2*27*(7pi/54)/pi=7. At least one orientation has at most six such heights. Heights equal to a counted-window endpoint duplicate the default heights; their multiplicities are irrelevant. No independence of the directions is assumed in averaging.

## 2. The six-height lemma

**Lemma.** For ANY six sorted real values in [1/4,49/80], augmented by the two default endpoints to become
    t_0=1/4 <= t_1 <= ... <= t_6 <= t_7=49/80,
there exists b in [1/2,49/80] satisfying the previously verified sign-independent sufficient criterion of the actual variable-height wave. If fewer than six interior heights are present, pad by copies of 1/4. As before, any actual heights outside the counted window already obey the default low/high amplitude caps. Repeated heights and arbitrary signs are included; no symmetry of the actual menu is assumed.

The exact obstruction criterion from the geometry manuscript is recalled here. All possible bad b values lie in the union of OPEN intervals, one for each nested pattern k<i<=j<l such that
    G(t_i)+G(t_j)>G(t_k)+G(t_l).
The interval is
    (max(t_l,2(t_k+t_l)/3), min(2t_i,2(t_i+t_j)/3)).
It comes from strict U activation t_l<b, t_k+t_l<3b/2 and strict L activation t_i>b/2, t_i+t_j>3b/2; membership equalities at low/high boundaries are handled by the wave's separate amplitude caps. These conditions are exact for the sign-independent test. There are 126 nested index patterns on eight indices. We can drop every pattern with l=7, because its lower endpoint is then at least t_7=Bmax and the interval is OPEN, so it never covers a permitted b. Exactly 70 patterns remain. All other patterns, including duplicate-value redundancies, are retained.

## 3. Full real-domain coverage by exact ordered boxes

We use the same count-preserving subdivision of sorted real heights as the previous 25-direction proof. Set D=80*2^40, and represent all box endpoints as integers divided by D. The root has a single group [20*2^40,49*2^40] with multiplicity six. A group (L,H,c) represents c consecutive sorted real heights in the closed interval [L/D,H/D]. Splitting the chosen group at exact midpoint M gives every child with h points in [L,M], c-h points in [M,H] for h=0,...,c (zero groups omitted). This precisely covers the entire parent sorted domain, including values equal to a split point. The group chosen to split maximizes c*(H-L)^2, ties first. No cut is selected by approximate samples. The checker aborts on a nonintegral midpoint or an indivisible unresolved group.

### 3.1 Conservative OPEN interval union test

Expand group boxes to lower and upper endpoint integers L_i,H_i for each ordered value, including fixed defaults. For an integer endpoint q, compute the exact integer floor square root f(q)=floor(sqrt(D^2-q^2)), and exact ceiling c(q), equal to f if the radicand is square and f+1 otherwise. The floor calculation tests the two defining inequalities. Then
    f(H_i) <= D*G(t_i) <= c(L_i).
Exclude any pattern with c(L_i)+c(L_j)<=f(H_k)+f(H_l). This excludes only impossible STRICT radical comparisons. All other patterns are conservatively included, whether achievable or not.

Enlarge the actual obstruction intervals to the OPEN intervals (p,q) scaled by 3D, where
    p=max(3L_l,2(L_k+L_l)),
    q=min(6H_i,2(H_i+H_j)).
An actual bad interval for any real list inside the box is a subset of its enlarged interval. Empty intervals, or those not intersecting the CLOSED b-range [3D/2,3D*49/80], cannot matter and are discarded.

Sort by lower endpoints, initialize e=3D/2, and scan. If a next lower endpoint is >=e, the point e is not covered by the union, and the whole box is certified. Otherwise update e=max(e,q). A chain covers the entire closed target only when e is STRICTLY above the upper endpoint. If e ends below or equal to the upper endpoint, the box is certified. In particular intervals meeting precisely at a point do not cover that point, fully respecting the completed-graph equality cases of the physical palette. All of this is identical in logic to the earlier exact proof and uses only integer addition and comparison.

### 3.2 Stronger exact fixed-b activation test

If the conservative union covers the whole permitted range, do NOT infer failure of the box. Before subdividing, the checker tries five fixed b values: the two range endpoints, the midpoint, and the two quarter points. These are merely useful candidate witness b-values, not a discretization of the input-height domain. At each candidate b, certify it for ALL actual lists in the whole box if no retained pattern could still be active.

Use scaled b integer b'=Db and put a'=b'/2, r'=3b'/2. These are exact integers for all five candidates. For a potentially active pattern whose enlarged interval contains 3b' strictly, its actual scaled heights x_m=Dt_m satisfy
    x_k+x_l<r',  x_l<b',  x_i>a',  x_i+x_j>r'.
Using the original box bounds, every such active realization must satisfy
    x_k <= K = min(H_k,r'-L_l),
    x_l <= T = min(H_l,b',r'-L_k),
    x_i >= I = max(L_i,a',r'-H_j),
    x_j >= J = max(L_j,a',r'-H_i).
Here x_j>=x_i because heights are sorted, so the same lower bound a' is valid for x_j. The strict original conditions are relaxed to non-strict ones for these enclosures. This remains conservative for i=j, equality cases, and repeated heights. If K<L_k, T<L_l, I>H_i, or J>H_j, no active realization is possible.

Otherwise use the SAME exact square-root enclosure to discard the pattern if
    c(I)+c(J) <= f(K)+f(T).
This certifies that the actual strict radical inequality cannot hold under the necessary b-specific restrictions. If all potential patterns are discarded, this particular b works for every list in the box. Any pattern whose enlarged open interval already omits 3b' certainly cannot be active, so it needs no further test. If at least one of the five candidates is certified in this way, the box is a completely valid terminal leaf. If not, subdivide as above. The fixed-b strengthening uses no approximation and does not require ANY finding from finitely sampled input heights.

## 4. Exactness and complete certificate output

The accompanying JS uses BigInt for square-root radicands and integer floor/ceiling verification, and for squared split weights. For speed it uses JavaScript Number for all other endpoint and interval integers. This is NOT floating-point numerical inference: the common denominator is D=80*2^40, and 12D<2^53. Every height endpoint, candidate b', half of b', 3b'/2, scaled interval endpoint, bound sum, difference used in sorting, and midpoint numerator is an integer with absolute value below 12D. All the additions, subtractions, multiplications by small integers, exact power-of-two divisions and comparisons are therefore exact binary integer operations, with no rounding. Candidate endpoints and their halves are integers due to the factor 2^40. Midpoint integrality is asserted at each branch; every radical endpoint is tested to be a safe integer in [0,D] before BigInt conversion. A floor root or its ceiling is at most D and hence converts exactly back to Number. Square-root caching only reuses these exact results. The depth, finite counts, and loop indices are tiny compared with 2^53. There are no tolerances and no evaluations of floating square roots, sine, or inverse sine.

The author has rerun the standalone checker from the frozen persistent source. It starts at the one complete sorted six-height box rather than a list of preselected samples. Exact output:
    nodes = 866132
    certified leaves = 436897
    maximum depth = 64
    patterns retained for testing = 70
    conservative pattern tests = 60629240
    retained conservative intervals = 11943045
    exact cached radical endpoints = 1288
    boxes certified by fixed-b strengthening = 17714
    attempted fixed-b candidates = 2184293
    frontier = 0
The standalone checker asserts these complete counts and has no acceptance depth or node cutoff. It throws on any nonintegral or unresolved subdivision. The certified leaves collectively cover the entire sorted continuous six-dimensional input domain by the inductive subdivision property. Each leaf has a rigorously certified b-value outside all actual obstruction intervals, and thus an admissible W by the exact scalar criterion. This proves the six-height lemma, not merely the absence of counterexamples on some finite grid.

## 5. Universal 27-direction and relation-rank-fifteen dispatch

**Theorem.** Every finite menu of at most twenty-seven distinct unoriented actual planar unit directions is GOOD. By Section 1, choose an actual rotation with at most six interior heights. The six-height lemma chooses b and W meeting the sign-independent criterion, which implies the same-sign criterion in the earlier verified geometry. Apply its physical asymmetric wave palette, including both independent winding-safe loops and generic translation off null seams for the countable subgroup image. It is precisely GOOD in the previously reviewed stable-palette definition, not just ordinary six-colouring by a sampled finite test.

**Corollary.** Every finite actual direction menu with integer relation rank s=N-dim_Q span_Q(S)<=15 is GOOD, hence ordinarily six-colourable, regardless of N. Otherwise choose an inclusion-minimal non-GOOD subset F. Its relation rank s_F<=s by extension of its actual supported relation lattice with zeros. The prior independently verified hereditary-density/minimality theorem gives |F|<=2s_F-3. The new 27-direction theorem gives |F|>=28. Consequently 28<=|F|<=2s_F-3<=27, a contradiction.

In particular any genuine finite seven-chromatic planar unit-distance graph requires at least 28 distinct unoriented unit directions and at least 16 independent actual integer direction relations. This improves the previously verified universal bounds of 25 directions and rank fourteen. The minimal density implication is restricted to inclusion-minimal non-GOOD menus. Ordinary six-colouring need not imply GOOD. Nothing here constructs a seven-chromatic witness or proves all directions simultaneously six-colourable.

The growing computational height coverage is a finite-range method, not an unbounded general argument. A more direct structural or new geometric palette mechanism remains needed to tackle the whole-plane question.
