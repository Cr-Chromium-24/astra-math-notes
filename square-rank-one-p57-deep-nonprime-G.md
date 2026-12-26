# Rank-one square: deep common 5/7-adic unit depth must have integral valuation and prime-field logarithmic residue

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 27 December 2026 (Beijing local date). This is a scoped extension of the intermediate-depth and 5-adic boundary results. It excludes every deep nonintegral common depth over 5 and 7, and every deep integral common depth whose normalized logarithmic residue lies outside the prime field. It does NOT exclude arbitrary positive common depth over these primes.

## Statement and inputs

Use the full-square five-root residual (three cores, two outsiders, all nine actual K5-minus-outsider-pair crosses). Its available selectors are the nine three-rooted paths and genuine core triangle (exact prior selector checker verify-rank-eight-seven-square-nine-paths-triangle.js). Every triple of roots is therefore selectable: two cores and either outsider gives its prescribed path, both outsiders and a core gives the both-outsider path, and the three cores give the triangle. The two outsiders' core-pair paths have opposite cyclic orientations. The selected component being 3-colorable suffices to extend the original graph to six colors.

Use a rank-one enlarged angular group, all self half-units x_i and actual cross units z_ij being a torsion factor times t^{m_i} or t^{p_ij}. All are local units at the place under consideration. Let p=5 or 7, e=v(p), and suppose the common depth alpha=v(x_i²−1)=v(a_i)>e/(p−1), where a_i=x_i−x_i^-1. Common depth follows the earlier unit ideal identity. The chord law is
    z+z^-1 = a_i/a_j+a_j/a_i+a_i a_j.
Then a surviving configuration must satisfy alpha=K e for an integer K>=1, and
    G = residue(p^r log(t)/p^K) in F_p^*,
where r=v_p(m_i) is common. In p5 the boundary alpha=e was already excluded separately, so its remaining deep candidate requires K>=2. In p7 the theorem permits K=1 when G is in the prime field.

The notation "prime field" means the unique copy of F_p inside the actual residue field. All comparisons use exact valuation identities, not a bound on residue degree.

## 1. Deep normalization and same-class dichotomy

Choose signs of all half-units so x_i reduce to 1, and invert individually to normalize M_i=m_i/p^r modulo p to 1,...,(p−1)/2. These operations preserve both signs of the full self rotation. They may negate a_i, with compensating sign on z in the chord law; this changes neither doubled cross nor free exponent. Cross orientations remain independently selectable.

The deep logarithm L=log(t), extended to local units by powering and dividing, kills torsion, and log(x_i)=m_i L has valuation alpha. Therefore every m_i is nonzero, all share r, and none of the five selfs is torsion. Group roots by the normalized residue of M_i; equivalently by their original inverse residue class.

For a same-class actual pair write u=M_i=M_j mod p, and k=v_p(M_i−M_j)>=1 (possibly infinity). Since p is odd, v(a_i−a_j)=alpha+k e by the deep logarithm on x_i/x_j and the factorization
    a_i−a_j=(x_i−x_j)(1+1/(x_ix_j)).
For equal exponent, the deep logarithm is injective, so the difference is zero. Also a_j/a_i has residue1. The exact identity
    (z−1)^2/z = (a_i−a_j)^2/(a_i a_j)+a_i a_j
implies z reduces to1 and gives:
* k e > alpha: v(z−1)=alpha and residue(log(z)/(2log(x_i)))=±1. Thus p_ij ≡ ±2 m_i modulo p^{r+1}; its doubled step in the free order-p quotient is ±2 times the full-self step B.
* k e < alpha: v(z−1)=k e. This is deep since k>=1. Comparing leading residues yields
    residue((z−1)/p^k)=±d/u, d=(M_i−M_j)/p^k mod p,
which is nonzero in F_p. For this formula the ratio (a_i−a_j)/a_i divided by p^k agrees with (log(x_i)−log(x_j))/log(x_i) divided by p^k, by deep limit (x_i−x_j)/(m_i−m_j)L and the unit factor above; no second-order estimate needed.
* k e = alpha: both terms have common depth2alpha or cancellation. When alpha=K e, define G as above, d=(M_i−M_j)/p^K mod p nonzero. Put rho=residue(log(z)/(2log(x_i))) in F_p, allowing rho=0. Leading residues after division by a_i a_j give
    rho²=1+d²/(4G²u^4).
The doubled free step is 2 rho B modulo the order-p quotient, and its unit residue is still 1.

If alpha/e is not an integer, the lower case is impossible: v(log z)=k e whereas v(log x_i)=alpha and log z=p_ij L, so v(log z)−alpha=(v_p(p_ij)−r)e. This is a contradiction. Equality cannot occur. Hence **every actual same-class pair is in the higher case**, exactly the hypothesis needed for the character and finite quotient argument of the previous intermediate-depth theorem. Between-class cross squared residue has order ell=2 or3 respectively, regardless of free exponent; its coset-padding argument covers arbitrary first-factor exponent. Reusing that proof excludes all deep noninteger alpha/e.

Hereafter alpha=K e and assume G lies outside F_p. In the lower case the leading residue of log(z)/p^k equals that of (z−1)/p^k, hence is nonzero in F_p. Its free exponent valuation satisfies v_p(p_ij)=r+k−K (already impossible if negative), and
    residue(log(z)/p^k)=residue(p_ij/p^{r+k−K}) G.
The rational multiplier is nonzero in F_p, forcing G into F_p. Thus the lower case is impossible, and all actual same-class pairs satisfy k>=K. The equality case requires G² in F_p; since G itself is not in F_p, G² must then be a nonsquare (a square's two roots in characteristic odd already lie in F_p).

## 2. Between-class crosses have zero normalized free exponent

For deep integer K>=1 and p5/7, a_i=2 sinh(m_i L)=2m_i L (1+O_v(2alpha)). Here O_v(b) means valuation at least b. Indeed the term l^{2j}/(2j+1)! in sinh(l)/l has valuation >=2alpha: for j=1 the factorial is prime to p, and for j>=2 Legendre's inequality v_p((2j+1)!)<=2j/(p−1) together with alpha>=e and p>=5 gives 2j alpha−2j e/(p−1)>=3j alpha/2>=2alpha. Hence q=a_i/a_j differs from the rational M_i/M_j by valuation>=2alpha.

For a different-class pair, residue(q) is outside {±1} in F_p. Orient z so residue(z)=residue(q) (the trace equation gives exactly q or inverse q). Then
    (z−q)(1−1/(zq))=a_i a_j,
with second factor a local unit, so v(z−q)=2alpha. Thus z differs from rational M_i/M_j by valuation>=2alpha. Their quotient is deep, and their extended logarithms differ by depth>=2alpha. The rational p-adic unit's logarithm lies in Q_p, of integer-multiple-of-e valuation >=e or zero logarithm. If v(log z)<2alpha, its leading residue divided by p^j (j e=v(log z)) is nonzero in F_p; but since log z=p_ij L, the same leading residue equals a nonzero prime-field scalar times G (or v_p(p_ij)<0 impossibility). Thus G in F_p, contradiction. We have v(log z)>=2alpha>alpha, allowing zero logarithm, and therefore p_ij is divisible by p^{r+1} (zero allowed).

Consequently in the product of the free exponent quotient modulo p^{r+1} and the angular residue group, all self and doubled cross first coordinates lie in the cyclic order-p subgroup. Every different-class doubled cross has exactly zero free coordinate and residue generator of order ell (ell=2 over p5 and ell=3 over p7). This map is well-defined on the enlarged angular group. Restrict it to the gauged path subgroup generated by self rotations and doubled cross rotations; it lands in the product of an order-p cyclic free subgroup and order-ell residue subgroup, a cyclic group of order p ell. Leaf gauges independently replace doubled shift by its negative, and do not alter self shifts.

## 3. p=5

The possible equality-case values gamma²=d²/(4G²u^4) are nonsquares of F5, namely 2 or3. For gamma²=2, 1+gamma²=3 is nonsquare, impossible; for gamma²=3 the allowed rho=±2 gives doubled step ±4B=±B (call this a bad edge). Any higher-case edge has doubled step ±2B (good). Equality-case bad edges within a fixed normalized inverse and coarse residue class modulo 5^K occur only when the two next digits differ by one fixed inverse pair ±d*: the equation gamma²=3 fixes d², and the two roots for d are opposite. Hence on the five fine digits their possible adjacency graph is a cycle C5, in particular triangle-free. If G² outside F5, equality-case edges are all impossible and this conclusion only becomes stronger.

If all five selfs have one normalized inverse class, connectedness of the actual K5-minus-edge graph and k>=K imply all have same coarse residue modulo 5^K. If all cores have the same fine digit modulo 5^{K+1}, their triangle has only good edges. Taking full-self phase 2/5 makes each actual cross phase ±2/5, proper at equal ring offsets. If at least two distinct fine core digits occur, their distinct classes must be neighboring digits on C5, and there are at most two distinct fine labels among cores (triangle-free). Each outsider is adjacent to both distinct core digits, so must equal one of those two digits: any third distinct digit would form a C5 triangle. Thus among all five selfs at most two fine labels occur, and some triple has the same fine label. Every such triple is selectable; every selected cross on it is good, so the same free character with common offsets gives proper three colors. (Good same-class cross free exponent is congruent to ±2m_i, exactly the full-self free generator.)

If two self inverse classes occur, seek a path whose two actual crosses are between-class. If both outsiders share a class and any core is in the other, their both-outsider path works. If outsiders differ and cores contain both classes, the directed core cycle for either outsider contains a core pair whose middle is opposite the outsider's class and leaf is in its class (a mixed directed triangle must have such a crossing). That path also works. All remaining mixed possibilities reduce to all three cores in one class and one outsider in the other (the other outsider may share core class; if both are in the other class the first case applies). The core triangle cannot be all bad, by k>=K and triangle-free fine-digit adjacency. Select a good core edge together with the different-class outsider in its prescribed orientation; it has within-class good edge and one between-class edge.

For two-between paths, encode the subgroup from Section 2 in Z/10 by CRT, choose free normalization so the middle self is 2, and both leaves 4 up to signs. Both doubled crosses are 5 (residue sign, zero free coordinate). Explicit proper arrays for this path are frozen in the companion checker; they cover all 70 edge tests. For the good-within-and-between path, normalize middle and same-class leaf to 2, other leaf to 4, good doubled shift 4, between-class shift 5. This is exactly the previous p5 intermediate theorem's base case twist s=0, known positive explicit coloring. Thus every p5 configuration contradicts the residual hypothesis.

## 4. p=7

Here gamma² is nonsquare in F7 if equality occurs, so gamma² in {3,5,6}. Their 1+gamma² are respectively 4,6,0. The possible rho are therefore ±2 or0; the middle-relative doubled shift is ±4B=±3B or0. Higher cases give ±2B. For all same-class actual edges the possible doubled shift up to sign is thus 0,2B,3B.

If all five selfs have the same inverse class, use free character taking B to 3/7 on any available path. Self phases lie in I=[1/3,2/3]. Actual cross phase is rho times B: ±3/7 for rho=±1, in I; ±6/7 for rho=±2, within J=[−1/6,1/6] modulo one; zero for rho=0, also in J. Give each leaf equal offset to middle for I, half-turn offset for J; both signs of actual cross land in I. Hence a proper 3-coloring. This argument is independent of residue torsion because the free character kills it.

If multiple inverse classes occur, there are at most three classes, so the elementary repeated-actual-pair selection of the intermediate theorem gives a path with one same-class actual edge and a third root of a different class. The middle and one leaf then share the class. Encode the product quotient in Z/21, normalize middle and same-class leaf to 3, other leaf to 6 or9 up to sign. Same-class doubled shift is 0,6,9 up to sign. Between-class doubled shift is 7 up to sign (zero free coordinate, residue order3). The six explicit cyclic path colorings in the companion checker cover every such choice, totaling 882 edge tests. All colorings are positive witnesses and pull back to each angular coset with the leaf gauges.

## Conclusion and replay

Companion verify-rank-one-p57-deep-nonprime-G.js contains seven finite path color arrays (one modulus10, six modulus21). The independent arithmetic-independent edge replay exhausts 952 exact comparisons and passes. The base good-within and between path for p5 was already certified by verify-rank-one-positive-depth-p57.js. No SAT UNKNOWN or negative finite search is used.

Under the full-square rank-one residual assumptions, all deep positive common 5/7-adic depths with noninteger alpha/e or non-prime-field normalized log residue are excluded. Remaining possibilities over these primes are shallow alpha<=e/(p−1), or integral deep depth alpha=K e with G in F_p^*, p5 K>=2 (by separate boundary result), p7 K>=1. This theorem does not determine arbitrary unit-group arithmetic or the full plane six-color problem.
