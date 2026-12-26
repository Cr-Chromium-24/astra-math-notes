# All noncritical shallow positive 5-adic depths excluded; discrete residual 7-adic depths

> Working manuscript developed with GPT-6.2 Astra Ultra; two independent internal mathematical reviews passed in the stated scope. Not externally peer reviewed. The Hadwiger–Nelson six-colorability question remains open.

Frozen 27 December 2026 (Beijing local date). Scope local-unit rank-one full-square residual, precise existing selector geometry. At p5 this excludes every positive common local depth except the critical p-primary torsion depths e/(4·5^k). Combined with prior ALL deep theorem, these exact critical values (k>=0) and zero are the only remaining p5 depths. At p7 obtains a narrower explicit discrete list for shallow depths, not all shallow exclusion. Critical depth itself is NOT treated. No full square/plane closure.

## 1. Optimal torsion normalization at odd residue prime p

Retain local valuation normalization e=v(p). Every angular unit is local unit, and is a root of unity times a power of algebraic nonroot t. We may extend the number field by finitely many roots of unity and retain valuation normalization. Write h_0=e/(p−1), c_k=h_0/p^k, k>=0, the positive depths of primitive p^{k+1} roots of unity (cyclotomic identity). These are the critical values.

For h>0 define F(h)=h if h>h_0, else F(h)=p^n h−n e, with n>=1 least with p^n h>h_0. This is continuous strictly increasing from (0,infinity) onto R (at h=c_k its value h_0−k e). It satisfies F(ph)=F(h)+e for h<=h_0. Standard deep p-adic logarithm is injective valuation-preserving for depths>h_0; extend log to all local units by powering into that subgroup and dividing, kills all roots of unity, and has no other kernel (a unit with log zero has a deep power equal1).

For a principal local unit w of depth h, exact expansion of w^p−1 gives next depth ph for h<h_0, h+e for h>h_0, and >=ph_0 at h=h_0, since the middle binomial terms have valuations strictly greater than e+h. Iterating to deep subgroup shows v(log w)>=F(h), with equality unless h=c_k is critical. At critical h=c_k, after k noncritical powers the leading residue of y=w^{p^k}−1 is that of (w−1)^{p^k} (same depth h_0). Strict log gain occurs iff the next pth power has cancellation between p y and y^p, exactly when
    residue((w−1)^{p^k(p−1)}/p)=−1.
If no cancellation, deep log gives F(h); if strict, greater. This includes torsion local units (log infinite).

Multiply t by a prime-to-p Teichmuller root to remove residue. Let beta=v(log t), finite. If the remaining principal unit s has depth below F^-1(beta), it lies at a critical c_k with above strict gain. A primitive p^{k+1} root rho has same depth and strict gain (log zero). The leading ratio (s−1)/(rho−1) therefore has p^k(p−1)-th power1 in residue, implying (by Frobenius injectivity) it belongs to F_p^*. Choose 1<=j<=p−1 such that rho^j has matching leading residue (odd/unramified exponent j local unit). Replace s by s/rho^j, strictly increasing depth and retaining log. Only finitely many critical depths between initial and finite target, so reach normalization
    v(s−1)=F^-1(beta).
No overshoot possible by log inequality.

For every nonzero integer m, odd-to-p powers/inverses preserve depth and pth powers iterate the known rules; at critical tipping cancellation impossible because the log upper bound on depth already attained and F(ph_0)=F(h_0)+e. Induction gives
    d(m)=v(s^m−1)=F^-1(beta+v_p(m)e), d(0)=infinity.
For any principal torsion lambda, product depth
    v(lambda s^m−1)=min(v(lambda−1),d(m))
is exact: unequal depths standard valuation; equal depths cannot improve because log product unchanged and dp has optimal F bound. This works after further finite root extensions. It is the odd-prime analog of the audited dyadic torsion normalization.

## 2. Noncritical shallow self classes and finite filtration quotient

Assume 0<alpha<c_0=h_0, not equal any c_k, where alpha=v(x_i²−1)=v(a_i) common, a_i=x_i−x_i^-1. Since p odd, choose signs x_i principal, then v(x_i−1)=alpha. Sign flips can be compensated on actual cross sign in exact chord; individual inversions likewise harmless, changing orientation with sign compensation. Rewrite x_i=lambda_i s^{m_i}, with principal torsion lambda_i. By min-depth property, torsion factor has depth>alpha (no torsion root of noncritical depth alpha); free term must have depth exactly alpha. Thus every m_i nonzero and v_p(m_i)=r common. Put S=s^{p^r}, delta=S−1 of depth alpha, M_i=m_i/p^r integer not divisible by p. Individually invert x_i if needed to take normalized inverse class u_i=M_i modp in {1,...,(p−1)/2}; reserve the symbol full self for x_i². Leading residue (x_i−1)/delta equals u_i in F_p, from binomial and deeper torsion part. Leading full self (x_i²−1)/delta=2u_i. Thus there are at most two p5 or three p7 inverse classes.

Let G be the enlarged finitely generated group of local angular units containing necessary roots, s and all x,z. Quotient it by G∩{w:v(w−1)>alpha}, a subgroup. Quotient finite: residue group finite and each principal unit's repeated pth powers enter greater depth, so finite image of finitely many generators. Its residue-trivial subgroup is a finite abelian p-group P; the prime-to-p part maps injectively to residue group (kernel P). At depth at least alpha, all our principal angular unit classes belong to a single additive F_p line in P: any w=lambda s^m of such depth has lambda deeper than alpha, by noncritical min-depth normalization, and free part depth>=alpha; if exact, its leading residue relative delta is in F_p. The leading homomorphism has kernel greater depth, so this is an order-p subgroup H of P (nonzero since actual selfs). Write B for full self step of a chosen repeated class u, generating H; all self classes proportional by their normalized residues.

Consider any actual same-class pair. Matched u implies v_p(m_i−m_j)>=r+1 (including equal m). The free ratio depth >=p alpha>2alpha because alpha<h_0 and first pth power at alpha has depth p alpha. Set b_ij=v(a_i−a_j)=v(x_i/x_j−1) using factor (x_i−x_j)(1+1/(x_ix_j)) and second factor residue2. Then b_ij>alpha. If b_ij>2alpha, exact chord
    (z−1)²/z=(a_i−a_j)²/(a_i a_j)+a_i a_j
has unique least depth2alpha, z principal depth alpha, leading (z−1)/a_i=±1. (Square root leading in residue, either sign). Thus image actual single cross ±B, doubled D=±2B. If b_ij<2alpha, z depth b_ij−alpha<alpha principal; its square retains same depth (p odd), hence doubled step D outside H in P. If b_ij=2alpha, z depth>=alpha, equality alternative leading rho=res((z−1)/a_i)∈F_p (allow0), with
    rho²=1+res((a_i−a_j)/(a_i a_j))².
Then D=2rho B in H.

For a different-class pair a_i/a_j residue q=u_i/u_j∈F_p^* outside±1. Chord trace reduction gives residue z=q or q^-1, so doubled cross squared residue generates order ell=2 (p5),3 (p7). In the finite abelian quotient its generated residue factor of order ell splits off from P; the little gauged subgroup generated by H,D,E therefore has exactly the P×Z/ell formulation of the preceding generalized path theorem square-p5-mixed-path-finite-abelian-extension.md. No assumption that filtration quotient P is cyclic.

## 3. p5 shallow noncritical depth away from a half-critical value

There is a unique next larger critical c_k>alpha (so c_{k+1}<alpha<c_k). Because free ratio within a same class has depth>=p alpha, a same-class pair with b_ij<=2alpha must have torsion ratio depth b_ij in (alpha,2alpha]. The ONLY possible critical in this interval is c_k (next above c_k is p c_k>2alpha). Thus equality b_ij=2alpha occurs ONLY if alpha=c_k/2.

If alpha not half-critical, all actual same-class doubled steps are higher ±2B or lower D outside H. If all five selfs belong to one inverse class, arbitrary H character sending B→2/5 extends to P. For each lower step, uniform extensions evaluate on a grid of order >=5, over half of which have norm<=1/3; higher step always good. Union bound chooses an extension good for both path edges, exactly prior same-class character argument (cyclic unnecessary). Leaf gauges make selected path three-colorable.

If multiple inverse classes occur, use established repeated actual same-class pair selection, yielding a legitimate path with one same-class and one different-class edge. The generalized finite abelian path theorem says higher or lower same-class edge is always colorable at p5, arbitrary E0 and any upper relative p-power order. Contradiction. Thus only half-critical value remains for noncritical shallow p5.

## 4. The p5 half-critical alpha=c_k/2

There is no torsion critical depth strictly between alpha and 2alpha. Therefore all actual within-class b_ij are either >2alpha (higher) or =2alpha (equality); no lower. All lambda_i have depth>=c_k=2alpha. Choose a primitive p^{k+1} root rho with pi0=rho−1 of valuation2alpha, and let t_i=res((lambda_i−1)/pi0)∈F_p, allowing0. This follows since depth>=c_k principal torsion subgroup cyclic p^{k+1}, its leading quotient generated by rho and lead multiplies by its exponent modp. Write xi_i=lambda_i−1 and
    J0=res(pi0/delta²) !=0
in residue field.

To depth2alpha the binomial formula (valid for any integer M_i) gives
    x_i=1+M_i delta+binom(M_i,2)delta²+xi_i+O_v(>2alpha),
    x_i^-1=1−M_i delta+binom(−M_i,2)delta²−xi_i+O_v(>2alpha),
so
    a_i=2M_i delta−M_i delta²+2xi_i+O_v(>2alpha).
Here O_v(>b) denotes terms of valuation strictly greater than b. Terms with delta³ or xi_i delta indeed deeper. For same class u, M_i−M_j divisible by p and e>alpha, so:
- t_i=t_j gives v(a_i−a_j)>2alpha and higher step.
- t_i!=t_j gives equality b_ij=2alpha and
    gamma=res((a_i−a_j)/(a_i a_j))=(t_i−t_j) J0/(2u²),
    rho²=1+gamma² with rho∈F5.
If J0² outside F5, all such equality edges impossible. If J0 in F5, gamma² a nonzero square gives only feasible rho=0, D=0. If J0 outside F5 with J0² in F5, its square is nonsquare (the two roots of any square are already in F5). Then gamma² nonsquare 2 or3, only feasible value3 giving rho=±2 and bad doubled step D=2rho B=±B. For fixed u these bad digit differences are one inverse pair ±t*, a C5 adjacency graph on the fine digits. All three alternatives exhaust.

If equality is impossible or good cancellation only, every selected same-class edge is higher or D0. The same-class character proof or prior generalized mixed higher/cancellation argument applies, as in §3.

In the remaining bad-equality case J0 outside F5, we prove any different-class doubled cross E has ZERO p-primary coordinate in the quotient. For different-class pair, orient z to have residue q0=u_i/u_j, write q=a_i/a_j. The same expansion yields
    q/(M_i/M_j)=1+ (xi_i/M_i−xi_j/M_j)/delta + O_v(>alpha)
because common term −delta/2 cancels. Choose Teichmuller root tau of q0 in the rational p-adic local field (order divides p−1), extend angular group if needed; rational unit M_i/M_j divided by tau is congruent1 modulo p, depth>=e>alpha. Thus leading residue of (q/tau−1)/delta is J0(t_i/u_i−t_j/u_j). Exact chord difference
    (z−q)(1−1/(zq))=a_i a_j
has local-unit second factor since q0 outside±1, hence v(z−q)=2alpha. Consequently z/tau principal of depth>=alpha, with same leading coefficient J0(t_i/u_i−t_j/u_j). But every such angular principal unit has leading coefficient in F5 by the optimal normalization argument of §2, valid after adjoining tau as well. Since J0 outside F5, the coefficient must be zero. Therefore z/tau has depth>alpha, and E image is purely its order2 residue. This includes exact cancellation (z/tau=1).

Now use the prior p5 nonprime deep residue geometry (square-rank-one-p57-deep-nonprime-G.md), with fine digits t_i instead of higher free digits:
- If all five inverse classes same, higher-edge triple exists: either core digits all equal and genuine core triangle, or two distinct core digits adjacent on C5 (three distinct impossible by triangle-free), then any outsider adjacent to both must have one of these two digits. Among five at least three share one digit; all selected edges higher, equal free phase offsets work including core triangle.
- If two inverse classes occur and outsiders share a class, any core in opposite class gives both-outsider path with two between edges. If outsiders differ and cores mixed, directed core cycle for either outsider includes a crossing pair with middle opposite class and core leaf same class as outsider, yielding two between edges. If outsiders differ while all cores same class, core triangle's bad C5 cannot support all three edges bad, so select good higher core edge and different-class outsider. These exhaust.
The two-between path with zero-free residue order2 steps and both leaf selfs ±2B is the explicit positive C10 template (self shifts [2,4,4], both doubled step5) already checked in verify-rank-one-p57-deep-nonprime-G.js. Higher-within and between uses prior all-twist base. Thus the p5 half-critical case is also impossible.

Combining §3 and §4, all noncritical shallow alpha>0 at p5 forbidden. Existing previous all-deep theorem excludes alpha>c_0. Therefore a unit-place p5 residual common depth is necessarily ZERO or one of c_k=e/(4·5^k), k>=0. No assertion at any of these critical values; torsion and free leading directions may both contribute there.

## 5. Additional partial p7 discrete-depth restriction

Sections 1–2 hold equally at p7. For shallow noncritical alpha lying strictly between c_{k+1} and c_k, if alpha<c_k/2, within-class b_ij<=2alpha impossible (no critical torsion depth in (alpha,2alpha]), so all actual same-class pairs higher. If c_k/2<alpha<c_k and some pair is lower, necessarily b_ij=c_k and its z depth c_k−alpha. The optimal min-depth formula then forces this depth equal either a smaller free-level depth alpha/p^j (j>=1, since below alpha<h_0), or a smaller torsion critical c_k/p^j (j>=1). Otherwise no actual lower pair and all same-class edges higher. Equality is possible only at alpha=c_k/2. Whenever all same-class edges higher, established p7 base templates / all-same character and mixed path selection exclude the square, as above. Thus p7 shallow noncritical surviving alpha must belong to
    c_k/2,
    c_k p^j/(p^j+1),
    c_k (1−p^-j),            j>=1,
besides the critical c_k. This is only a discrete necessary list, not an elimination of each value. Genuinely cyclic equal-order lower mixed p7 and bad equality remain separate from this argument. The full shallow critical branches at p5 and p7 and zero depths remain open. 

**Status update.** The critical positive-depth branch above 5 is closed in [the companion](square-rank-one-p5-all-positive-unit-depth.md). The separate conclusions here about 7 are only necessary depth restrictions.
