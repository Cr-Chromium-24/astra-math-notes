# Complete exclusion of the quadratic-over-cyclotomic part of the equal-core 111 residual

Research note, 28 December 2026. Developed with GPT-6.2 Astra Ultra; proof and computations independently checked by two separate GPT-6.2 Astra reviewers. AI-assisted working manuscript, not peer reviewed. Scope: the genuine five-root h=8,d=7 full-square obstruction, actual rank-one angular group with an algebraic-unit generator, exactly three non-torsion core selfs of equal absolute free speed (111), and two torsion outsiders. Assume further that both outsider orders are not prime powers (the [independently checked prime-power exclusion](square-111-prime-power-outsider.md) reduces to this case), so the five self amplitudes are algebraic units by the established [common-chord-ideal theorem](square-rank-one-unit-ideal-arch-bounds.md). Then the relative angular field over E=Q(all roots of unity) cannot be quadratic. More explicitly let t be an actual generator of the quotient of the group of ALL actual half-self angles and ordinary crossed angles by its finite torsion. The case [E(t):E]=2 is entirely excluded. No assumption on the six outsider crossing exponents is needed. Does not settle other relative field degrees or the entire 111 branch, and does not solve the plane.

Exact standalone verifier: [author replay](verify-square-111-quadratic.js); [first independent integer-interval replay](verify-square-111-quadratic-independent.js) and [second independent interval replay](verify-square-111-quadratic-independent-2.js). It contains all rational scalar inequalities, algebraic reduction and Sturm checks, and the seven interval root covers below. Author replay and both independent checks passed, no numerical optimizer participates in acceptance. Prior inputs: [equal-core-speed reduction](rank-one-torsion-outsiders-equal-core-speeds.md), [genuine core and path selectors](verify-rank-eight-seven-square-nine-paths-triangle.js). In particular, there is a genuine selectable core triangle on the three distinct rooted radii, so a proper three-coloring of its actual ring graph suffices for the full square. For angular group cosets the coloring extends as usual; the two isolated remaining rings may be colored separately. No fictitious outside-outside edge is used.

## 1. The cyclotomic trace gap bounds the primitive half-self index

Suppose [E(t):E]=2. Complex conjugation stabilizes E(t), since t lies on the physical unit circle; it also stabilizes E. Hence it conjugates the unique nontrivial E-automorphism sigma into itself. Thus sigma(t) lies on the same unit circle, as does t. The product t sigma(t) is an algebraic unit in E and has physical modulus one. Every such cyclotomic integer is a root of unity: all conjugates have modulus one because complex conjugation is central in finite cyclotomic fields, so use Kronecker. Multiply t by an appropriate root of unity in E to obtain v with sigma(v)=v^{-1}. This is only a normalization for analysis; all actual rotation exponents relative to the primitive free generator are unchanged. V=v+v^{-1} is a real cyclotomic algebraic integer, hence all its conjugates are real. If every conjugate absolute value were <=2, all conjugates of v would lie on the unit circle; Kronecker would make v torsion. Thus the house h(V), maximum conjugate absolute value, is greater than two.

Invoke the specific arithmetic theorem 1.0.5 of F. Calegari, S. Morrison and N. Snyder, Cyclotomic integers, fusion categories, and subfactors, Commun. Math. Phys. 303 (2011), 845–896, DOI 10.1007/s00220-010-1136-2, [arXiv:1004.0665](https://arxiv.org/abs/1004.0665). For a real cyclotomic integer with house in (2,76/33), the only houses are
  (sqrt(7)+sqrt(3))/2, sqrt(5), 1+2cos(2pi/7),
  (1+sqrt(5))/sqrt(2), (1+sqrt(13))/2.
In particular the least possible house above two is (sqrt(7)+sqrt(3))/2. This is a theorem about cyclotomic INTEGERS, not a corresponding gap for arbitrary totally real numbers. We use the published arithmetic theorem directly; no conjectural Lehmer assumption.

At a complex embedding realizing h(V), choose the reciprocal root of v of absolute value a>1. Because the trace is real of absolute value greater than two, this v-image is REAL, with absolute value a and h(V)=a+1/a. Absorb its possible minus sign into the images of the root-of-unity coefficients, so for all equations at this embedding write v=a>0. From the stated gap, a>153/100, checked by rational sqrt lower bounds in the script.

Orient the three core half angles to the same actual free exponent m>=1, so at the selected embedding x_i=eta_i a^m for roots of unity eta_i. For a genuine ordinary core crossing z write z=xi a^n with n>=0, inverting its undirected direction if necessary, xi torsion. Put R=a^(2m), C=(x_i−x_i^{-1})(x_j−x_j^{-1}), s=x_i/x_j+x_j/x_i, and u=x_i x_j+(x_i x_j)^{-1}; s is real with |s|<2 since the two full core angles have distinct radii and thus their ratio root eta_i/eta_j is not ±1. Their true chord identity has the exact factorization
       C(z+z^{-1}−u)=s²−4,             C=u−s.
For clarity this follows by expanding C and observing a_i²+a_j²=sC+s²−4 with a_i=x_i−x_i^{-1}; the usual chord identity is C(z+z^{-1})=a_i²+a_j²+C². This holds at every algebraic embedding, including off-circle conjugates. No Euclidean unit-circle property of the off-circle angles is presumed.

Write c=z+z^{-1}. Since |C|>= (a^m−a^{-m})² and |s²−4|<=4,
       ||c|−R| <= E(R)=1/R+4R/(R−1)².
Also a^n−a^{-n}<=|c|<=a^n+a^{-n}. If m>=2 and n>=2m+1, then |c|−R> E(R) by (a−1)R−1/(aR)>E(R). If n<=2m−1, then R−|c|>E(R) by (1−1/a)R−a/R>E(R). Both strict inequalities hold already at a=153/100,m=2, and their left sides increase while E(R) decreases as a or m increases (write a/R=a^{1−2m}). These are exact rational checks. Thus m>=2 forces every raw core-cross absolute free coefficient to be precisely 2m.

Such a triangle has a proper three-coloring: let H be the actual subgroup generated by the three full core selfs and three ordinary mutual crosses. Its free coordinate gcd is 2m, so each full core self has odd free projection in H and survives nontrivially in H/2H even if its torsion factor is complicated. Quotient by 2H. Every self is a nonzero involution, an internal matching, and the two actual ± ordinary crosses between two rings coincide in this quotient, giving a matching. Color the third ring internally with two hues. Each vertex on the other two rings has at least two colors left. Their residual graph is the union of two matchings (their own internal matchings collectively and their connecting matching), with only paths or even cycles. Every assignment of two-lists on this graph can be colored greedily on paths; for an even cycle with constant lists alternate, and with a changing pair start with a hue absent in the preceding list and color around. The quotient colors lift. This gives the required triangle selector contradiction. Hence m=1.

## 2. The only three possible small ordinary-core exponent menus

Let henceforth R=a², A=R+1/R, B=R−1/R so A²−B²=4. For every true core pair at this off-circle embedding, u=A cos(psi)+i B sin(psi) for the summed torsion phase psi, with s real in [-2,2]. The exact denominator identity
      |u−s|²=B²(1−s²/4)+4(cos(psi)−A s/4)²
implies |(s²−4)/(u−s)|<=4/B. Thus |c|<=A+4/B. For n>=4, |c|>=a^4−a^{-4}=AB>A+4/B, already strictly at a=153/100 and increasingly thereafter (A,B increase and B>1). Hence every ordinary core crossing has n in {0,1,2,3}.

A simple free-coordinate character (kill all torsion) already settles most triples. Three self steps have exponent 2. A proper common ternary floor-phase coloring requires all their phases in [1/3,2/3]. A cross phase in the closed band centered at zero of radius 1/6 can be made proper at both signs by a relative origin offset 1/2 for its two rings; a cross phase in [1/3,2/3] needs no offset. On the core triangle these offsets are consistent if the number of near-zero edges is even. Both bands and endpoints count. The character value 1/6 on the primitive free generator gives the self phase 1/3 and near-zero edges exactly those of n=0 or 1. The character value 1/3 gives self phase 2/3 and near-zero edges exactly n=0 or 3. A failed triangle must therefore have each of these two counts odd. Also not all n can be even: otherwise exactly as in §1 all full selfs survive H/2H by the free projection and the matching proof colors the triangle. If the number of zero n is odd, both counts of 1 and 3 must be even and one must be two; if it is even, each count of 1 and 3 odd, and the third entry must be 2. Thus only the following three sorted triples remain:
                         (0,1,1), (0,3,3), (1,2,3).

An n=3 edge further forces a<43/25=1.72: otherwise a³−a^{-3}>A+4/B, checked at 43/25 and monotone (a³−a^{-3}−A increases, as does −4/B). Hence h(V)<43/25+25/43<76/33 and is below the fifth number of the cyclotomic list. For every pattern with a 3, A=h(V)²−2 is one of the following exact four numbers:
   (1+sqrt(21))/2,   3,   (1+2cos(2pi/7))²−2,   1+sqrt(5).
We use only these four precisely bounded intervals in the final (1,2,3) search. The (0,1,1) case is covered over a wider continuum.

## 3. Universal exact off-circle ellipse constraints

For each core half-root torsion coefficient eta_j write theta_j=arg eta_j and p_j=cos(2theta_j), q_j=sin(2theta_j). Signs of the half-self can be inverted by eta_j→−eta_j without changing this pair. For a core pair i,j let p=p_i,r=p_j, q=q_i q_j, h=p+r, and set
  D=(A−2p)(A−2r),   K=2(1−pr−q),   L=D−K,   M=D+K,
  T0=(1+pr−q)/2, S0=2(1+pr+q), U0=(1−pr+q)/2.
Then D=|u−s|²>0, K=4−s², T0=cos²(theta_i+theta_j), S0=s², U0=sin²(theta_i+theta_j), and s cos(theta_i+theta_j)=h. The genuine trace c from §1 has
  D Re(c)=A L cos(theta_i+theta_j)+K s,
  D Im(c)=B M sin(theta_i+theta_j).
Thus
  re=A² L² T0 + 2 A L K h + K² S0,
  im=(A²−4) M² U0
are D² times its squared real/imaginary components. A raw ordinary cross exponent n=1,2,3 requires the exact necessary ellipse identity
  F_n = re B_n² + im A_n² − D² A_n² B_n² =0,
where A_n=a^n+a^{-n}, B_n=a^n−a^{-n}, and in terms of A,
 n=1: A_n²=A+2, B_n²=A−2;
 n=2: A_n²=A², B_n²=A²−4;
 n=3: A_n²=(A+2)(A−1)², B_n²=(A−2)(A+1)².
All these are identities, not sufficient unit-chord tests; discarding where any necessary equality fails is valid.

## 4. Elimination of the two zero-edge patterns

A true n=0 core edge has c real with |c|<=2. In §3 formula the factor B M/D>0 (D>0, M=D+K>0), so sin(theta_i+theta_j)=0. By changing a half sign we may write theta_j=−theta_i, with d=e^{i(theta_i+theta_j)}=1. The two full phase factors thus have common p=P and opposite q=±Q. Here Q is nonzero, because otherwise the two full half-phase squares would coincide, giving equal actual core radius. Their s=2P. Its real c_0=A−(4−s²)/(A−s); for s∈[-2,2], (4−s²)/(A−s)<=4/R (multiply by A−s>0; the difference is (s−2/R)²). Hence c_0>=R−3/R. Since c_0<=2, we have R<=3, and A<=10/3. Also A>=2768/1000 from a>153/100 (a²+a^{-2} increasing). Another necessary consequence of c_0<=2 is
                    4(1−P²)−(A−2)(A−2P)>=0.       (Z)
Write r for the third core p-coordinate. The two remaining equal-exponent edges (n,n) correspond to q=±Q q_third, with q²=(1−P²)(1−r²).

For ease of exact checking write u=P r, h=P+r, Y=q², D=(A−2P)(A−2r), K0=2(1−u), L=D−K0, J=D+K0, T=(1+u)/2, S0=2(1+u), U=(1−u)/2. The even and divided odd parts of the D² trace-square numerators with respect to q, by direct expansion of §3, are:
 re_even=A²[(L²+4Y)T−2LY]+2Ah(K0L−4Y)+(K0²+4Y)S0−8K0Y,
 im_even=(A²−4)[(J²+4Y)U−2JY],
 re_odd=A²(4LT−L²/2−2Y)+4Ah(K0−L)+2K0²−4K0S0+8Y,
 im_odd=(A²−4)(J²/2−4JU+2Y).
Let E_n=re_even B_n²+im_even A_n²−D²A_n²B_n² and O_n=re_odd B_n²+im_odd A_n². Necessarily E_n=0 and q O_n=0, because both F_n(q) and F_n(−q) must vanish.

**(0,1,1).** Exact outward interval bisection over the full CLOSED root box A in [2768/1000,10/3], P,r in [-1,1] rejects every box either by the upper bound on Z strictly negative or the lower bound on E_1 strictly positive. 18,603 nodes, 551 former rejects, 8,751 latter, max depth 22, no uncovered boxes. Thus this pattern cannot occur.

**(0,3,3).** With A in [3,10/3], same exact interval bisection rejects every box via Z<0 or upper bound E_3<0. 1,431 nodes, 116/600 rejects, depth15. Therefore the trace list of §2 forces A=(1+sqrt(21))/2 exactly. On its enclosing interval [2.7912878,2.7912879] and P,r in [-1,1], a third exact bisection rejects every box via Z<0, E_3 nonzero, or O_3>0. 677 nodes, 44/295 rejects (combined latter), max depth12, zero uncovered. Therefore when E_3=0 and Z holds we must have O_3>0, so q=0. Since Q≠0, the third q-coordinate is zero and its p-coordinate r is either +1 or −1.

If r=+1 then its half root is ±v normalized. Its amplitude square V²−4=A−2=(sqrt(21)−3)/2 has norm −3 in the quadratic field Q(sqrt21), so cannot be an algebraic unit. But all self amplitudes in this branch are units, contradiction.

If r=−1 set W=2P, the real cyclotomic integer eta_i²+eta_i^{-2}. Its conjugates ALL lie in [-2,2]. For this specialization the D, K, H quantities are
    D=(A−W)(A+2), K=2+W,
    H=A²−(A+1)W−2,
and the remaining ellipse equality becomes
 (2−W) H² (A+1)² + (2+W)(D+K)² (A−1)²
       − 4(A−W)² (A+2)(A−1)² (A+1)² =0.
This follows either directly from E_3 with q=0 or the formula for the squared trace (the signed relation s=-2cos(sum) gives the first square). Using A²=A+5, expand the polynomial in W and divide by −4 to get
       (9A+15)W³+(8A+8)W²−(172A+320)W+(242A+426)=0.
Take its norm over Q(A); the coefficient-level reduction and norm are exactly recomputed in the checker. Up to sign the primitive polynomial is
      45 W^6+288 W^5−228 W^4−3168 W^3−2320 W²+7112 W+8252.
The exact Sturm sequence (scaled by positive content factors only) has endpoint sign lists [+,+,−,+,+,−,−] at −2 and [−,−,−,+,+,+,−] at +2, therefore exactly one distinct real root on [-2,2]. No integer in [-2,2] is a root (values at −2,−1,0,1,2 are 108,1517,8252,9981,−3700). A real cyclotomic integer W has all of its distinct minimal-polynomial roots in [-2,2]; since its polynomial divides this one, it could only be degree one, hence an integer. Contradiction. The (0,3,3) pattern is excluded.

## 5. Elimination of (1,2,3) without choosing specific torsion phases

There are no longer any zero core crossings. Relabel cyclically or reflect the triangle to put ordinary exponents 1,2,3 on consecutive edges (0,1),(1,2),(2,0). The four possible A's stated in §2 are enclosed by the exact rational intervals
 [2.7912878,2.7912879]; [3,3]; [3.048917,3.048918]; [3.236067,3.236069].
The algebraic sqrt cases follow by squaring rational bounds. The middle cosine case is checked by rational Machin pi bracket 3.1415926535<pi<3.1415926536 from alternating arctan series (8 and 3 terms), then alternating cos through degrees 18/20 at the corresponding rational bounds for 2pi/7. There is no unproved decimal identification.

To exhaust all three core root-of-unity phases, we use a CONTINUOUS cover of the whole unit circle, a superset of actual torsion choices. For each i use rational stereographic charts
     (p_i,q_i)=epsilon_i ( (1−b_i²)/(1+b_i²), 2b_i/(1+b_i²) ),
     −1<=b_i<=1, epsilon_i =+1 or −1.
All eight sign charts are included; this gives all ordered triples of unit-circle phase vectors. For each of the four A intervals and each chart start with the full closed cube of b data. Substitute the §3 rational formula for F_n on the three edges. If any interval for F_n excludes zero, discard that box. Otherwise bisect the widest interval among A and the three b's at its integer-scaled midpoint, covering both CHILDREN with intentional closed overlap, and continue. Both actual phase orderings are included by the complete chart and ring relabeling; no assumed symmetry among torsion factors shrinks the cube.

The exact author replay, with node/reject counts in order (n=1,n=2,n=3), is:
 first A: 105,508 nodes, 15,498/9,468/27,792 rejecting leaves, max depth22;
 second A: 48,592 nodes, 7,266/2,566/14,468 rejecting leaves, depth18;
 third A: 42,180 nodes, 6,466/1,878/12,750 rejecting leaves, depth16;
 fourth A: 23,924 nodes, 3,638/380/7,948 rejecting leaves, depth15.
Every closed box is rejected; no residual frontier. All intervals in §§4–5 use fixed-scale 10^9 integer outward arithmetic for products, squares, divisions (positive chart denominators) and sums, with directed floor/ceiling signed operations. The script throws on unresolved boxes instead of assuming they are empty, and every printed rejection is a strict inequality against a necessary equality or Z. Thus this is a rigorous continuous exclusion, not a mesh sample.

All three necessary exponent menus fail, proving [E(t):E]≠2 in the stated 111 residual. This has an additional exact scope consequence: the [independently checked zero-spoke theorem](square-111-cyclotomic-zero-spoke.md) proves two zero outsider spokes at distinct cores would give [E(x):E]=2. To apply the present result note E(x)=E(t): any complex embedding over E(x) sends t to a root-of-unity multiple of itself (x a nonzero free-power root adjustment), fixes every core half self because all are root-of-unity multiples of x after common orientation, and fixes the outsider torsion halfs. Each ordinary cross trace is then fixed by the true chord identity; a nontorsion cross cannot map to its inverse because its ratio with its image is torsion, and every torsion cross is fixed over E directly. Hence all actual angle generators are fixed, including their free generator, giving equality of finite extensions. Consequently no two zero outsider spokes (same core already excluded independently) remain after combining these results. A single zero spoke may still entail degree four; general relative degree beyond two remains open. No claim of complete 111 closure or a new planar chromatic-number bound is made.


Independent numerical-proof checks use different directed enclosures, not sparse sampling: the first independent replay uses 10^12 integer fixed-point intervals, 64 sign charts, a formal even/odd ring and rational Sturm division; the second uses outward-rounded binary64 intervals and right-half-circle charts. All seven closed-box covers terminate without unresolved boxes. The independent (1,2,3) replay node counts are respectively 105452/48536/42124/23868 and 58259/28919/24787/13659; the different chart choices change traversal counts, not the conclusion.
