# Final four-level square: p3 deep Teich Taylor branch
27 December 2026. Conditional exclusion for the remaining all-five-infinite rank-one square using actual chord geometry, not general zero-depth exclusion. Uses `five-infinite-square-30-panels.md` and `teich-chord-rigidity-at-three.md` (with its exact polynomial checker).

## 1. Mandatory edge and precise local hypotheses
Let U,V be the lower and higher intermediate roots B,E of the final valuation layout (r+1,r+2). Their half-self free coefficients m,n have these valuations. Their actual cross half-free coefficient p is divisible by 3^(r+1), and after dividing by 3^(r+1) and normalizing by low unit m/3^(r+1) modulo27, its residue is ±1 or ±5; the similarly normalized high self is ±3. In particular v3(p)=r+1 and
    p ≠ ±m ± n (mod 3^(r+4))                     (1)
for any independent signs, because additive residues ±1±3 give ±2,±4 modulo27, disjoint from hard ±1,±5. These conditions are necessary from positive selector screens, not assumptions on all geometric edges.

At a local-unit place of residue characteristic 3 where the common self amplitude depth is zero, set e=v(3). We require a torsion-optimal principal free generator s, as constructed by the earlier odd-prime optimal-min normalization, log L=log s nonzero, **such that the torsion factors of these three relevant actual units in x=ξ s^m,y=η s^n,z=ω s^p all have order prime to3**. Then ξ,η,ω are their Teich lifts in an unramified field. The condition is extra; a normalization introducing principal 3-primary offsets might fail it despite depth zero. Equivalently for this proof we may assume their actual principal powers over Teich lifts are deep and have depths equal to the valuations of the indicated logs. Merely knowing a large log valuation for a generator with a hidden shallow torsion offset would not suffice.

Set β=v(3^(r+1)L). We exclude either:
(i) β>e and β/e noninteger;
(ii) β>3e (integer or noninteger).
Also if β=3e and the corresponding Teich chord constant has valuation strictly greater than β, the same contradiction follows. Low integer β=e,2e,3e without extra condition, smaller β, and nontrivial principal torsion offsets remain.

Under these hypotheses the optimal-min rule gives actual principal power depths β for x and z and β+e for y (β>e>h0=e/2); the deep logarithm/exponential preserve those valuations. This applies even if the original s itself is shallow. In particular x=ξ exp(mL), y=η exp(nL), z=ω exp(pL).

## 2. Leading Taylor identity and equal residual amplitude
Write actual chord polynomial F=a²+b²+a²b²−ab c=0, with a=x−x^-1,b=y−y^-1,c=z+z^-1. At the prime-to3 Teich triple denote a0,b0,c0 and P=a0²,Q=b0²,T=P+Q+PQ; P,Q units. Its chord constant F0 lies in an unramified field, so valuation is an integer multiple of e (or infinity). Actual-to-Teich perturbations have depth≥β, whence v(F0)≥β.

If v(F0)>β, Taylor expansion around the Teich triple to leading depth β is legitimate, using deep exponential exp(u)=1+u+O_v(>v(u)). Divide by mL; the high-self term vanishes in residue since v3(n)>v3(m). The residual relation is
   (a0'/a0)(P+PQ−Q) = (p/m) a0 b0(ω−ω^-1)
where a0'=ξ+ξ^-1. Indeed ∂F/∂a multiplied by a is 2P+2PQ−ab c, which reduces to P+PQ−Q by F0≡0. This is a Taylor condition with a strictly deeper constant; not obtained simply by differentiating a polynomial at its root. Squaring in characteristic3, using (p/m)^2=1 in F3 because both free coefficients have valuation r+1, gives
   ((P+1)/P)(P+PQ−Q)^2 = T²−PQ.
No division by a possibly zero cross derivative. In reciprocal residue variables S=1/P, U0=1/Q, δ=U0−S this becomes
   (1+S)(1+δ)² = (S+U0+1)²−S U0 = (1+δ)²+S,
hence S δ(δ−1)=0. Since S unit, δ=0 or1.

In branch (i), integer valuation of F0 and β>e nonintegral give v(F0)>β and ≥2e. In (ii), v(F0)≥β>3e gives ≥4e and exact F0=0 by the Teich rigidity theorem. In either case its mod9 condition forces δ=0 or ±i (i²=−1), so intersection with {0,1} leaves δ=0: the two amplitudes have equal residues. The extra β=3e clause likewise has v(F0)>β and ≥2e.

## 3. Equal Teich amplitudes imply impossible additive depth on B–E
Equal residue P,Q of prime-to3 Teich roots gives ξ=±η^(±1), by equality of squared amplitudes and injectivity of Teich reduction. Individually invert or negate half selfs and correspondingly orient/invert or negate the cross so the two self Teich factors become the same ζ. All free self signs may change, as may p sign; (1) holds for every sign choice and depths unchanged. The residue chord trace for two such equal-amplitude selfs equals ±(P+2), whose roots are ±ζ² or their inverses; orient cross consistently to have Teich factor ζ². Prime-to3 Teich uniqueness gives that factor exactly. We thus have actual x=ζ exp(mL), y=ζ exp(nL), z=ζ² exp(pL), with v(mL)=v(pL)=β and v(nL)=β+e. The exact algebraic cancellation formula (verified by multiplying by ab and expanding the chord) is
   z+z^-1−[xy+(xy)^-1] = (x/y−y/x)^2/(ab).
The right side has exact depth2β: x/y principal deep with (m−n)L log valuation β, x/y−y/x same valuation since factor 2 unit, and ab unit.

If ζ^4≠1, the exact factor 1−1/(zxy) is a unit (its Teich residue not 1). Factor left as (z−xy)(1−1/(zxy)); deduce v(z/(xy)−1)=2β. Its torsion factor is trivial by alignment, and the deep log gives
   v3(p−m−n) − (r+1) = β/e.                      (2)
If β/e noninteger, impossible. If β/e≥3, (2) says p≡m+n modulo3^(r+4), contradicting (1). This covers branch(ii) and the stated extra β=3e clause.

If ζ^4=1, unit amplitude excludes ζ=±1, leaving ζ²=−1. Now z and xy both equal −1 times principal exponentials with respective logs pL,(m+n)L. The left trace difference is, up to an overall sign, 4 sinh((p−m−n)L/2) sinh((p+m+n)L/2). Since p,m have equal free valuation r+1 and n greater, exactly one of p−m−n,p+m+n has valuation r+1 and the other strictly larger (or zero coefficient/infinite depth): after dividing by 3^(r+1), p and m are units mod3 so one sign cancels and the other is twice a unit. Deep sinh preserves valuation (2 unit). Hence product depth strictly exceeds 2β (or it is identically zero), contradiction to the right side's exact2β. No elliptic or inverse denominator assumption in this degenerate case.

Thus the mandatory B–E actual chord is impossible under the specified hypotheses. This is stronger than needing a selector coloring there.

## 4. Separate equal-residue collision criterion with actual selector coloring
If three actual roots at zero self depth have equal squared amplitude residue P, their full self residues are U or U^-1 for one U≠1, because x²+x^-2=P+2. Any actual cross among them has a/b=±1 in residue, giving trace ±(P+2) and hence actual cross residue one of ±U,±U^-1. For U≠−1, project the multiplicative residue cyclic group modulo {±1} (adjoin −1 if required). U image nontrivial; all selected self/cross edges among the three then shift coordinate by that same generator or inverse. Color each coset of its cyclic subgroup properly with 3 hues (ordinary cycle/matching), using the common angular coloring on each ring.

If U=−1, each self shifts between the two sites of an order-two residue subgroup coset, and each cross shift is either identity or swap. A selected three-ring path gauges both cross shifts to identity by independent origins, then color middle with two distinct hues and each leaf with distinct hues avoiding its corresponding middle neighbors (e.g. cyclically shift middle hues). A selected triangle has parity product either even, gauging all identity (triangular prism, two distinct 3-color permutations with no equal corresponding hue), or odd, gauging all swaps (bipartite, color by parity). Thus any such three roots color on their actual selector, which is a path if outsider-containing and genuine core triangle otherwise. The isolated self rings extend. This separate residue collision lemma does not require actual radii equal.

Scope: conditional elimination only for final four-level all-five-infinite rank-one B–E edge with the specified prime-to3 Teich factor/deep optimal free generator hypotheses. β integer low, β≤e, other 3-primary offsets and arbitrary zero-depth remain open; no full rank-one, finite-rank, or plane conclusion.
