# All-prime deep noninteger and nonprime-log exclusion for rank-one unit square

> Working manuscript developed with GPT-6.2 Astra Ultra. Independently checked by two internal reviews as part of the stated proof chain; not externally peer reviewed. The full planar six-colorability problem remains open.

Frozen 27 December 2026 Beijing local date. Strengthens v1 `rank-one-large-prime-nonprime-log-exclusion.md` to **every odd residue prime p≥5**: under its full-square local-unit rank-one hypotheses, any surviving deep common self depth α>e/(p−1) must have α=K e with positive integer K, and normalized logarithmic leading residue G in F_p*. The new result uses a stronger normalized sinh cancellation, the one-good/two-small integer phase theorem and its explicit finite-prime completion, exact small-prime exception sieve and a 17^4 fine-label census. It does not exclude deep integer prime-field G (especially mixed classes), shallow or zero depths at general primes, or whole square/plane.

## 1. Better between-class logarithmic cancellation, every deep α

Use notation and exact selectors of v1. Let L=log(t), r=v_p(m_i) common, M_i=m_i/p^r; sign-normalize all x_i principal and invert to class u_i=M_i mod p in {1,...,(p−1)/2}. Deep v(m_i L)=α>e/(p−1)=h_0 and extended logarithm injective on the deep principal group. Thus x_i=exp(m_i L). Define the normalized hyperbolic sine
    S_i=(x_i−x_i^-1)/(2m_i L)=∑_{j≥0}(m_i L)^(2j)/(2j+1)!.
Every j≥1 term has positive valuation, using Legendre v_p(n!)=(n−s_p(n))/(p−1)≤(n−1)/(p−1) for n=2j+1. Terms converge in valuation to infinity. Hence S_i is a local unit.

In the difference S_i−S_j, consider odd n≥3. Its term equals
    (p^r L)^(n−1)(M_i^(n−1)−M_j^(n−1))/n!.
If n is not a p-power, then s_p(n)≥2, so valuation is at least (n−1)α−(n−2)h_0=α+(n−2)(α−h_0)>α. If n=p^k, then n−1 divisible by p−1 and both M_i,M_j prime-to-p rationals (integers), so their power difference divisible by p. The valuation is at least (n−1)(α−h_0)+e=α+(n−2)(α−h_0)+e−h_0>α. Terms still tend to infinity, so v(S_i−S_j)>α. This proves the uniform improvement
    (a_i/a_j)/(M_i/M_j) = 1+O_v(>α),
even when α is arbitrarily close above e/(p−1). No false claim that each S_i−1 has depth≥2α in this shallow edge of the deep range.

For a different-class actual pair q=a_i/a_j has residue u_i/u_j outside±1. Orient z to its residue q; the chord correction (z−q)(1−1/(zq))=a_i a_j gives depth2α. Thus z/(M_i/M_j) has depth>α. Extended log preserves this deep depth, so log z and the logarithm of the rational p-adic unit M_i/M_j agree to depth>α.

If α/e is nonintegral and v(log z)≤α, that depth would have to be an integer multiple of e, as the rational log has integral valuation (or vanishes). But log z=p_ij L has depth in α+e Z for nonzero log. Contradiction. Therefore v(log z)>α or log z=0. The free exponent is divisible by p^(r+1), making the between-class actual and doubled projections zero.

For integer α=K e and normalized G=res(p^r L/p^K) outside F_p, likewise a log z with depth≤α must agree to leading order with rational log, forcing G into F_p by multiplication with normalized rational exponent. Thus between-class projections zero in this case too. This independently generalizes the between-class vanishing proof in v1.

The within-class computation is as in v1 §4: k=v_p(M_i−M_j)≥1, higher k e>α gives actual phase ±B; lower k e<α gives z depth k e, since squared chord term depths 2ke vs 2α are distinct. For noninteger α/e the lower valuation cannot lie in α+e Z (and k e≥e is deep), and equality impossible. Hence every actual same-class edge higher. For integer α and G outside F_p, lower normalized residue ±d/u∈F_p forces G in F_p, so again impossible. Equality k=K has doubled phase D=2ρB with ρ²=1+d²/(4G²u⁴). In this case d²=−3G²u⁴ iff D=±B, and for each common coarse class the bad-edge fine label difference is one fixed inverse pair, or no such pair. Actual cross phase for any fixed fine difference is determined up to sign. Projection to F_p is well-defined on the generated angular gauge subgroup: every actual self and cross free exponent divisible by p^r. Torsion killed.

If α/e noninteger, between-class projected steps zero and same-class higher. With at least three classes choose outsider triple of distinct classes; both adjacent doubled cross steps vanish, odd-cycle nonconstant two-lists extend any proper middle cycle. With two classes, use repeated selector argument of v1 §3: two-between whenever possible; otherwise all cores same, choose any core pair plus different-class outsider, color repeated higher pair then one-site lists on other leaf. With one class, any path uses both higher shifts ±2B, proper self χ(B) of nearest p-third/half band (e.g. χ(B)=(p−1)/(2p)) has ||2χ(B)||=1/p<1/3. Thus noninteger α/e entirely excluded at every p≥5, without the finite sieve below.

## 2. Stronger explicit prime transfer bound for one-good/two-small phases

Retain v1's exact integer theorem (all primitive small-vector checks PASS): for speeds a,b,c>0 with b,c≠a there exists ta∈I°=(1/3,2/3), tb,tc∈J°=(−1/3,1/3) mod1. Its v1 lattice proof shows that if primitive vector norm≥N, a solution has coordinate margins at least 1/15−1/√(π_constant N).

We now improve its uniform finite-time interval bound. Let F=indicator of I°. Fourier coefficients for nonzero integer k are −sin(2π k/3)/(π k) (integration over the centered middle third); zeroth coefficient1/3. For coprime positive speeds u,v, Parseval/Fourier integration gives
    Pr(tu,tv∈I°)=1/9 + (2/(9uv)) χ_3(uv),
where t uniform in [0,1], χ_3(r)=0 if 3|r, +1 if r≡1 mod3, −1 if r≡2 mod3. Indeed only matching frequencies survive, and ∑_{ℓ nonzero,3∤ℓ}sin²(2πℓ/3)/ℓ² = 2π²/9. Divide common gcd for arbitrary two positive integer speeds. This uses square-summable Fourier series, so inner products justify termwise pairing.

If u≠v, correlation at most1/6, attained only ratios4 or1/4: smallest positive correction denominator uv=4 after excluding uv=1, next positive correction uv≥7, giving bound1/7. Therefore if at least one of b/a,c/a is not 4 or1/4, union bound yields good time measure at least 1/3−1/6−1/7=1/42. If both exceptional ratios agree, b=c, good measure1/3−1/6=1/6. If distinct exceptional ratios, scale primitive tuple to (4,1,16) or its leaf swap; t∈(5/48,7/48) gives all desired phases (length1/24>1/42). Thus in all cases good time measure≥1/42. Its open intervals each start at one of the a+b+c positive indicator transitions, since t=0 fails the first condition. At least one interval therefore has length ≥1/[42(a+b+c)].

For any prime p>18900, simultaneous approximation as in v1 but 26 bins per coordinate gives a multiplier with signed representatives max≤p/26, since p>26³. Divide absolute representatives by common gcd (a unit modulo p). If primitive norm≥150, the margin from the lattice proof is >1/52: use π_constant>3 and (1/15−1/52)^2>1/(3·150). Rounding t to nearest n/p changes phases by at most 1/52. If norm<150, a+b+c<450, so one good time interval length >1/18900, containing a multiple n/p strictly within. Hence all p>18900 obey the one-good/two-small phase condition for D,E not ±B (zeros handled by duplication). For one near-zero step alone, the simple interval multiplicative stabilizer proof in v1 applies at EVERY p≥5.

## 3. Exact small-prime exception list, no pairwise brute scan

For p≤19000, normalize self B=1, doubled D,E inverse magnitudes d,e∈{2,...,(p−1)/2} (not bad; zero already handled). Let l=floor(p/3)+1,h=(p−1)/2, n=h−l+1, so the good positive self-phase multipliers are precisely integers k from l to h. A pair d,e fails if their two bad sets cover all these k, where a bad set is l≤d k mod p≤p−l. Its cardinality computed exactly by two Euclidean floor sums:
    c_d = ∑_{k=l}^h [floor((d k+p−l)/p)−floor((d k+l−1)/p)].
The identity follows by inspecting the least nonnegative residue dk mod p. Count all d, sort cardinalities nonincreasing, and only test pairs with c_d+c_e≥n; all omitted pairs necessarily have a common good k by union bound. For retained pairs, directly scan all k. This is complete, including equality of counts.

The exact Euclidean floor-sum algorithm in the companion `verify-all-prime-nonprime-log-exclusion.js` strips the integral portions of a/m,b/m in ∑_{i=0}^{n−1} floor((ai+b)/m), then for 0≤a,b<m sets y=an+b. If y<m the remaining sum is zero. Otherwise transpose its integer lattice count: with n'=floor(y/m), b'=y modm, the count at each j=1,...,n' is n−ceil((mj−b)/a)=floor((m(n'−j)+b')/a); summation becomes floorSum(n',a,m,b'). This is Euclid and terminates (a>0 when y≥m). All integer intermediates in this bounded scan are below 2^53; exact arithmetic, no numerical tolerance. Brute cross-check counts for p≤101 is included. Author replay PASS: 2156 primes, 9,567,978 ratio counts, only 4892 retained pairs, max15 per prime; six exceptions exactly
    (p;d,e)=(11;3,4),(13;3,4),(17;3,4),(17;4,5),(23;6,7),(29;3,4).
No negative search result: exceptions concern character criterion only, verified by complete finite enumeration.

## 4. Eliminate the deep nonprime logarithmic branch at every prime

We already have all-p lower impossibility, between-class projected steps zero, and same-class D from §1. The ≥two inverse-class proofs of v1 §3 use only the one-near-zero lemma (not the two-near-zero bound), so apply at every p≥5. For one class all five M_i share coarse label modulo p^K because actual graph connected and every actual pair within class has k≥K. Bad D=±B fine-label graph C_p if such differences exist. For p≥7 its nine-path combinatorial analysis in v1 §3 is valid (requires p>5), and yields some selected path avoiding bad D/E or a core triangle with all equal fine labels, or exactly two core fine labels at difference ±2 d_* and nonbad common projected cross up to sign. In the latter core case the one-near-zero lemma and common ring offset for equal labels color directly, as in v1. At p=5/7 prior direct nonprime-G proof `square-rank-one-p57-deep-nonprime-G.md` already handles all cases; p≥11 below.

A selected path avoiding bad D/E has proper character phases except for six small-prime possibilities in §3. Equality arithmetic writes D²=4+N δ², N∈F_p nonsquare (since G²∈F_p implies nonsquare when G outside F_p; otherwise equality impossible), with normalization of u absorbed into δ/N. Higher equals |D|=2, equivalently δ=0. Scaling δ by an F_p unit makes N any fixed nonsquare, so finite possible magnitudes exact. Companion script computes this menu for six exceptions; all except (17;3,4) have at least one of their two magnitudes impossible.

At p=17 choose fixed nonsquare N=3. For fine label difference h, the unique allowable doubled magnitude |D| (or −1 impossible) is exactly
    [2,−1,4,−1,1,−1,−1,7,3,3,7,−1,−1,1,−1,4,−1].
The table includes higher h=0. Normalize first core fine label to zero by translation; all remaining ordered four labels range freely mod17, so 17^4 complete. Require only actual K5-minus-outsider edges have feasible magnitude. Covers arbitrary physical orientation by enumerating all core/outside orderings with one fixed choice of opposite directed cycles. For these 909 admissible tuples, 899 have some genuine selected path with common proper phase by exact finite character check; other 10 have all core labels equal or two equal plus a distinct third, with its cross doubled magnitude nonbad and common for the repeated label to third. Equal core labels use higher actual phases; two-label core triangle uses common offset on repeated pair and one-near-zero lemma for cross to third, exactly as v1. Hence every tuple colors. All positive sufficient color witnesses and finite exact counts; no unknown solver.

Together with §1, all deep surviving local-unit places above any prime p≥5 must have integral common α/e and G∈F_p*. No upper bound or elimination of that chief remaining case follows. This freezes extension to every such prime, keeping prior v1 valid at its narrower scope. Companion script PASS counts above and p17 {valid:909,path:899,tri:10}.
