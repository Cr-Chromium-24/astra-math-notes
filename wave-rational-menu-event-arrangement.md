# Exact parameter-event arrangement for arbitrary fixed actual signed height lists

GPT-6.2 Astra Ultra general algorithm, 29 December 2026. For the corrected common-amplitude independently skewed wave scalar sufficient criterion (v2), a FIXED rational height list of arbitrary length with given actual signs can be decided exactly in polynomially many parameter cells. This replaces blind b,a mesh search for point menus, and provides robust proposals for later continuous-box proofs. It is not a proof that all lists pass the criterion, not a new universal direction threshold, and not an ordinary non-six-colourability test. In particular the companion exact 1024-direction obstruction explains why no mere scalar search in this wave family can resolve all menus.

## 1. Parameter space and exact cells, for any number of heights

Use b∈[1/2,Bmax], Bmax∈[1/2,2/3], a∈[1/4,b−1/4], k_+=a, k_−=b−a, τ_ε=b+k_ε. Actual height list s_i∈[0,1], signs ε_i fixed. Define G(s)=sqrt(1−s²). Actual statuses:
- low if s_i≤k_{ε_i},
- high if s_i≥b,
- strictly middle otherwise.
Common cap A=G(max(1/4,actual lows)), B=G(min(Bmax,actual highs)). Corrected scalar sufficient criterion requires for every actual middle B≤G(s_i)≤A (upper cap essential), existence of W meeting 2B≤W≤2A, B+G(s_i)≤W≤A+G(s_i), and same-sign middle L bound W≥G(s_i)+G(s_j) when s_i+s_j>τ_ε, U bound W≤G(s_i)+G(s_j) when s_i+s_j<τ_ε. At equality no pair bound. Diagonal i=j included. Actual signs not adapted by arbitrary mask sorting in this point decision; they are supplied and retained.

For a FIXED list, G(s_i) constants. Every low/high/middle status and strict pair-activation test is determined by signs of finitely many affine functions of (b,a). Exact boundary lines:
    vertical b=s_i;
    a=s_i for positive sign, a=b−s_i for negative sign (low-cutoff events);
    a=s_i+s_j−b for same positive sign pair;
    a=2b−s_i−s_j for same negative sign pair;
    domain boundaries b=1/2, b=Bmax, a=1/4, a=b−1/4.
Include pair lines even when one element is not actually middle in a cell; this merely refines cells. Include diagonal pairs. Nonvertical lines all a=m b+c with m∈{−1,0,1,2}. Coincident/parallel lines harmless.

On the relative interior of any face of this finite arrangement restricted to the legal parameter polygon, all affine sign/equality labels are constant. Thus actual statuses, A/B determining index values, the truth of upper amplitude G(s)≤A, and exact set of W lower/upper terms constant. Conclusion: the scalar sufficient criterion is constant on every such face. This includes open 2D cells, relative-open line edges, and individual intersections. It is essential to include equality faces, because low and high are inclusive and strict pair activation omits equality.

Construct an exhaustive finite parameter sample as follows.

1. Collect b values at vertical events within closed b-range, and all intersections in b of every pair of nonvertical lines of distinct slopes. Include both b endpoints. Intersections outside legal a-range may be retained conservatively: extra subdivisions do not lose cells. Sort unique events. Take every event itself and midpoint between each consecutive pair.
2. At each sampled b, compute all nonvertical line a-values; keep those in its legal closed a interval [1/4,b−1/4], include both endpoints. Sort unique values; take every event and midpoint between consecutive events.
3. Evaluate the exact scalar conditions at every such pair (b,a), stopping if successful.

**Coverage proof.** In any open slab between successive b events, no two distinct nonvertical lines cross (coincident lines remain coincident) and no vertical status event occurs. Their order, equality groups, and position relative to the two domain-boundary lines remain constant throughout slab. Every possible affine sign vector within the legal polygon has either a fixed line-index equality or lies between successive line-index groups, and is present at the vertical midpoint b with corresponding event or midpoint a. At each exact b event the 1D a sweep directly covers all legal sign vectors there, including intersections and zero-width parameter domain a=1/4=b−1/4. Thus every possible actual parameter (including every limiting/equality face) has a representative with identical status and W-term list. Criterion existence iff some sample passes. This is an exact event-arrangement decision procedure, not finite sampling as an approximation to the scalar problem.

Number of nonvertical lines M=O(n²) for n actual heights. At most O(M²+n) b events and midpoints, O(M) a events and midpoints per slice, hence O(n^6) parameter samples in naive bound, each scalar check O(n²) radical comparisons. Polynomial in LIST LENGTH for fixed input, before bit-complexity of exact arithmetic; no exponential sign-mask enumeration because signs supplied. It does NOT solve universal all possible n-lists simultaneously, which still ranges over a continuum. For arbitrary real input heights the face-coverage statement holds with exact real arithmetic/comparison oracle; the executable below handles rational heights with algebraic G.

## 2. Entirely exact rational and radical arithmetic

Assume rational heights s_i=h_i/H and Bmax=B_H/H, for positive integer H divisible by4, integers 0≤h_i≤H and legal B_H. Any finite rational list and rational Bmax can be put on such common denominator. Store parameter coordinates at scale K=24H. Each nonvertical intercept c is integer/H. Intersections of distinct slopes have denominators dividing 1,2,3 times H, so scale K represents them as integers (indeed multiples of4). Vertical events similarly. b midpoints integral and multiples of2; a-line values at these b integral even; a midpoints integral. The code computes intersection numerator divided by slope difference using BigInt, checks exact divisibility, clips legal range, sorts by exact comparisons. No floating arithmetic in parameter decisions.

For a chosen parameter sample, compare scaled 24 h_i to cutoff/high threshold exactly, retain actual statuses and strict pair summed comparisons. Compute actual LOW max height and HIGH min height including defaults; corrected upper amp G(s)≤A is simply actual middle h_i≥low (since G decreases). Lower cap B≤G(s) follows automatically since middles below b and high default≥b. If guard fails reject. All remaining width terms are sums of TWO radicals sqrt(H²−h_i²)/H, including diagonal doubles and default A,B. Keep largest lower term and smallest upper term using an exact pair radical comparator. Nonempty width interval iff largest lower≤smallest upper, in which case choose W equal to largest lower term (algebraic number specified by its actual two radicands and denominator H).

**Exact radical comparator.** For nonnegative integer radicands A,B,C,D, decide sign of sqrt(A)+sqrt(B)−sqrt(C)−sqrt(D). Square both nonnegative sums; desired sign is sign(K+2sqrt(U)−2sqrt(V)), where K=A+B−C−D, U=AB,V=CD. If K<0 negate and swap U,V, reducing to K≥0. If K=0 compare U,V directly. For K>0 compare nonnegative K+2sqrt(U) to 2sqrt(V); squaring gives sign of K²+4U−4V+4K sqrt(U). Put T=4V−4U−K². 
- T<0 gives strictly positive.
- T=0 gives zero iff U=0, otherwise positive.
- T>0 both terms 4K sqrt(U) and T nonnegative, square again: compare exact integers 16K²U and T².
All comparisons preserve sign including equality, with sign negation in first step. This works for zero radicands, repeated terms and exact identities, and does not rely on approximations or tolerances.

Thus rational point-menu exact algorithm uses only BigInt and finite enumeration. If it returns failure it certifies no b,a,W satisfying THAT amended scalar criterion for this particular signed list. It does NOT by itself prove all physical wave palettes fail (the criterion's low/high cap part is sufficient), unless an independent necessary physical obstruction is shown. Companion 1024 equally spaced actual axes uses such a necessary middle-only argument and is separate.

One can also express universal finite-n scalar lemma as first-order real polynomial inequalities with extra variables g_i≥0, g_i²=1−s_i². Real closed field decision in principle applies for fixed n, but no efficient unbounded-n universal proof follows from this point arrangement.

## 3. Reproducible exact algorithm and tested examples

Standalone source verify-wave-rational-menu-event-arrangement.js implements decideMenu(H, heights, signs, Bmax) and cmpRadSum, exact BigInt. It does not use an approximate parameter sampler. The optional small diagnostic loop for comparator sanity includes approximate square roots only in a NON-DECISION self-check away from equality; the exact solver itself has no floating radical or arithmetic. Exact antisymmetry and same-pair/swap equality were checked on all 13^4=28,561 quadruples with radicands0..12. Mathematical comparator proof above, not numerical test, establishes correctness for all integer magnitudes.

Complete run of the saved source returned:
  checks 28561;
  example1 feasible: H=1000000, heights [274392,282782,317367,396484,420742,499916], mask [1,0,0,0,0,0], Bmax=561000; b=12515616/24000000, a=6000000/24000000; W radicands [842800437744,822976169436]/radical denominator1000000 as sum of square roots, upper witness radicands [920034340476,750083992944]; tested26, bEvents26, lines24. These are rationalized heights near the exploratory 32/narrow-window coarse-grid residual. This confirms actual point feasibility, not entire closed-box coverage.
  example2 infeasible scalar: H=1000, heights [251,376,498], all positive sign, Bmax=500; one legal (b,a) since b=.5,a=.25, actual balanced diagonal lower and spread upper could not be met. tested1, bEvents1, lines11. This is failure of this restricted fixed-range scalar condition only.
  example3 feasible: H=1000, heights [0,1000], signs [0,1], Bmax=600; b=12000/24000=.5,a=6000/24000=.25; width radicands [640000,640000], upper [937500,937500], tested1, bEvents2, lines6.
Source persisted and read back exactly; complete built-in tests executed in hosted JS.

For continuous BOX proof, one can use centre event-line arrangement as a parameter PROPOSAL generator, then test entire closed box by existing exact corrected amplitude guard plus common width or individual pairwise conflict enclosures. No centre feasible result certifies continuum. The exploratory 32-direction narrower .561 six-height attempt reached a narrow box unresolved by fixed coarse/fine a-grid because legal a interval between statuses was narrow; event-derived a candidates from the centre exactly passed the whole previously halted box with amended guard and pairwise exact interval certificate. This was a LOCAL exact certificate, not full domain. A larger event-based search has not been completed, so no 32-direction claim. The structural root-extension and finite family obstruction in separate manuscripts are more important than indefinitely repeating box threshold increases.

## 4. Infinite sets and actual algebraic combination: precise interpretation

The exact parameter arrangement establishes no finite threshold beyond which point search magically works: arbitrary lists may fail, and indeed the companion uniform 1024-axis geometry fails under every rotation. For any infinite direction set, if EVERY finite sub-menu is shown GOOD (via wave scalar, other palettes, actual algebraic characters or extension), standard graph compactness yields ordinary six-colourability of its entire prescribed-direction graph. This logical route does not require a common global phase avoiding uncountably many null seams; for finite subgraphs each finite actual direction subgroup is countable and generic translation suffices, then compactness. But it does require genuinely proving all relevant finite menus, not a sequence of successes up to some finite n. For a countable actual menu with one fixed safe palette and one actual homomorphism, direct common phase translation already works. The companion mixed prime-divisibility extension gives a new exact conditional way to combine geometry and actual integer relation structure for unbounded classes, while the earlier hereditary density-three theorem handles another. No theorem that every possible menu is in one of those classes is obtained here.
