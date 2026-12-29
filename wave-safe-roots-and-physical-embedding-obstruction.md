# Exact safe-set constraints, odd/higher multiplication, failure of doubling, and a finite obstruction to the direct physical embeddings in the skew-wave family

GPT-6.2 Astra Ultra structural results, 29 December 2026. These results use the independently double-reviewed corrected common-amplitude skew wave geometry (v2) underlying the 28/30-direction theorems. They clarify why merely increasing the finite direction count of these palettes cannot settle unrestricted Hadwiger–Nelson, and supply a different algebraic root-extension mechanism. They do not disprove ordinary six-colourability or a more general torus construction. Two independent GPT-6.2 Astra Ultra reviews passed (29 December 2026); not peer reviewed.

## 1. Actual geometric setup and necessary middle profile constraint

Use b∈[1/2,2/3], a∈[1/4,b−1/4], k_+=a, k_−=b−a, τ_+=b+a, τ_−=2b−a, common W=A'+M' with B≤M'≤A'≤A, B≥sqrt(5)/3, A≤sqrt(15)/4. The two completed nonincreasing profiles have endpoints A',M', and per-sign reflection (s,h)↦(τ_ε−s,W−h). On physical z∈(a,b) use r_+(z), on z∈(0,a) use r_−(b−z). Physical period lattice Λ has basis λ1=(W,τ_+), λ2=(0,3b). Colour A when local column q<r(z), with row index at y_j=k b+z; colour B when q>r(z), row index with offset a. The indices mod3 give three labels per species. Column, both row, and finitely many profile jump/edge seams deleted. All off-seam ordinary values satisfy M'≤r(z)≤A'. Safe S⊂T=R²/Λ consists of displacements admitting NO same-colour pair of off-seam points. S is periodic and symmetric under negation. In particular 0 is unsafe, since a shift in the generated-group phase of zero cannot separate equal labels. Known exact safe rectangle Q=[−M',M']×[b,2b] (same-column distance from allowed 3b vertical multiples≥b; neighbouring horizontal same-species gap>M'; farther columns impossible).

The previous constructive proof gives safe positive middle shifts (c,s) when a<s<b and c in the completed interval [r_{+,min}(s),r_{+,max}(s)], including endpoints and jump ordinates. Here is the CONVERSE for any c∈[0,W], not just actual unit c=G(s).

- If c<r_{+,min}(s), take z2∈(s,b) arbitrarily close to s on the right, away from deleted seams, with r_+(z2)>c, using the right-limit definition of the completed minimum at s. Put z1=z2−s>0, within same A row (0,b). Choose z2 sufficiently generically so z1 also avoids profile jumps and horizontal row seams (only finitely many). Choose q1>0 small with q1<r(z1) and q2=q1+c<r(z2), possible since r(z1)≥M'>0 and r(z2)>c. These are actual off-seam same-column same-row A points, displacement exactly (c,s). Thus unsafe.

- If c>r_{+,max}(s), take z1∈(τ_+−s,b) just above τ_+−s, away from seams, with r_+(z1)>W−c. This follows r_{+,min}(τ_+−s)=W−r_{+,max}(s), using reflected completed identity and right limit. Let z2=z1+s−τ_+∈(0,b) and avoid its finitely many seams as well. Put the second A point in next column with q2>0 small, q1=q2+W−c<r(z1), q2<r(z2); q1>0 since W−c≥0. Their physical horizontal difference=W+q2−q1=c and vertical difference τ_++z2−z1=s, same A row label. Thus unsafe. This works also at c=W. No issue with c being a genuine unit shift since then c≤1<W.

Therefore safe set for these middle shifts is EXACTLY the completed ordinate interval. Reflecting unwrapped local y for negative s preserves A row labels up to k→−k−1 and B labels up to k→−k−2 with offset b−a, changing the relevant neighbouring local vertical difference to s−τ_−. Consequently the same converse and already proved sufficiency hold for negative middle shifts (c,−s) with k_−<s<b and r_−. These middle necessity arguments depend only on the active half's monotonicity/reflection, positive trough, actual row offsets and seams. They are direct necessity statements for the v2 physical palette, not merely failure of its sufficient scalar certificate.

For any actual safe same-sign middle unit heights s,u, G(s),G(u) must be ordinates at their respective middle nodes. Reflection puts W−G(u) at τ_ε−u. Nonincreasing completed graph then forces W≥G(s)+G(u) if s+u>τ_ε, W≤G(s)+G(u) if s+u<τ_ε. Equality allows a completed vertical segment. Thus these same-sign strict pair constraints are NECESSARY for actual safety in the whole wave family, independent of how the profiles were selected. In particular no more ingenious search of b,a,W/profile within this family can evade a true obstruction using only those constraints.

## 2. Every such palette has full q-th safe multiplication for integer q≥3

M'/W≥(sqrt(5)/3)/(sqrt(15)/2)=2/(3sqrt(3))>1/3. For any integer q≥3, qQ in R² is the closed rectangle [−qM',qM']×[qb,2qb]. Its horizontal width 2qM'>W and vertical width qb≥3b. Given any target representative (X,Y), choose n∈Z so X+nW lies in the horizontal interval (width≥W). The accompanying Y+nτ_+ can then be adjusted by an integer multiple of3b to the vertical interval (width≥3b). This is a lattice translate of the target in qQ. Divide by q to find a safe preimage in Q. Therefore
    q S = T  for EVERY integer q≥3,
where multiplication is the torus group map, not q-fold Minkowski addition of possibly different safe shifts. This is stronger than the prior independent-loop property as a root-surjectivity statement, and does not depend on the profiles' detailed slopes. It does NOT assert full doubling.

For an odd prime p≥3, the p-torsion T[p] has two independent axes with both signs safe:
    e = j0 λ2/p,  choose integer j0∈[p/3,2p/3];
    f = (λ1+j1 λ2)/p, choose integer j1∈[(p b−τ_+)/(3b),(2p b−τ_+)/(3b)].
Both intervals length p/3≥1, so choices exist; j0 is nonzero mod p. Then e physically at c=0,t=3b j0/p in Q, and f at c=W/p≤W/3<M', t=(τ_++3b j1)/p in Q. Negatives safe by symmetry. Their images independent over F_p in T[p] by nonzero vertical e coefficient and f horizontal coefficient1. Signs ±e,±f are valid nonzero safe shifts; no assertion that all p-roots of zero safe.

For p=3 there is sharper EXACT zero-fibre characterization. Every torus 3-torsion point has representative
    (iW/3, iτ_+/3+j b),   i∈{−1,0,1}, j∈{0,1,2}.
All horizontal magnitudes ≤W/3<M'. Such a representative is safe if its vertical coordinate mod3b lies in [b,2b], by Q. Conversely when vertical mod3b outside [b,2b], subtract period to have |t|<b. Choose actual same-column A row heights with this difference, generic away from jumps/row seams, and q1,q2 in (0,M') differing by iW/3 (possible because strict width |c|<M'). Both A same row label, so unsafe. For the zero shift this just reflects impossibility of separating equal phases. Exactly j=1,2 for i=0, j=1 for i=1, and j=2 for i=−1 give t mod3b∈[b,2b], since 0<τ_+/3<b. Thus
    S∩T[3] = {±e,±f},   e=λ2/3, f=(λ1+λ2)/3.
No zero or mixed e±f root. Crucially the sum of TWO elements of this cross is all T[3]:
- zero via opposite signs;
- ±e or ±f via two identical opposite-to-target signs, since 2=−1 mod3;
- all four ±e±f via one from each axis.
This exact two-root sum property is what enables the grouped mod3 relation extension in the companion manuscript. It is not a claim that one root has arbitrary two-dimensional torsion flexibility.

## 3. Genuinely nonconstant common amplitude fails full doubling: four explicit unsafe roots

Assume A'>M', so A'>W/2. Consider target T0=(0,3b/2) in torus. Its four 2-roots represented by
    (0,3b/4),
    (0,9b/4) ≡ (0,−3b/4),
    (W/2,3b/4+τ_+/2),
    (W/2,3b/4+τ_+/2+3b/2) ≡ (W/2,τ_+/2−3b/4),
where congruence subtracts λ2. These are exactly the four torus roots because add half of either lattice basis vector to the literal half target.

At either c=0 root, |t|=3b/4<b, choose same-column A points in same row with this vertical difference and equal small local q∈(0,M'), avoiding all finitely many seam exceptions. Unsafe.

For the third root let d=3b/4−τ_+/2=(b−2a)/4, its vertical displacement minus τ_+ equals d. A'=lim_{z→a}r(z)>W/2, and a+d=(2a+b)/4 lies strictly between0 and b. Choose actual first row height z1 near a with r(z1)>W/2, both z1 and z2=z1+d in (0,b) away from seams. Choose q2>0 sufficiently small (<r(z2), available since r≥M'>0), q1=q2+W/2<r(z1). Put first and second A points in adjacent columns with same local row index. Actual displacement W+q2−q1=W/2 and τ_++z2−z1=τ_++d=3b/4+τ_+/2, so third root unsafe.

Fourth root has t=−d. Choose z2 near a with r(z2)>W/2 and z1=z2+d in same A row (again a+d interior, avoid seam lines). Choose q1 small and q2=q1+W/2<r(z2). In SAME column displacement (W/2,−d) is actual same-label. This works d=0 too (same row height fine). Thus fourth root unsafe. All four roots of T0 actually unsafe, proving 2S≠T. This is not an estimate or failure to find roots. In particular a genuinely nonconstant corrected variable-wave palette used for direction universality cannot simply be treated as a full-doubling palette for a mod2 extension theorem. (If a later variant retains a positive peak above W/2 on one side of the a seam and all local row geometry, the same counterexample uses that peak; here the proven theorem is the common-amplitude v2 case.)

## 4. Constant-height rectangular special case has full doubling and exact safe set

If A'=M'=W/2=m, both profiles constant m. Use physical representative 0≤c<W. Its exact safe set can be characterized because each species occupies width-m open horizontal interval in every actual row, and either same column or next possible:
    0≤c<m: safe iff t mod3b∈[b,2b];
    c=m: safe for EVERY t;
    m<c<W: safe iff (t−τ_+) mod3b∈[b,2b].
Proof: at c<m, adjacent same-species horizontal gap>m excludes next-column, and same-column actual row overlap is possible exactly when vertical difference from some 3b multiple has magnitude<b. Choose two A points in same row with the required q-gap (<m) and vertical difference, avoiding all seams. At endpoints ±b no overlap since rows open. At c>m same column impossible, adjacent same-species gap feasible by choosing q1−q2=W−c∈(0,m) and local next-column row difference t−τ_+ mod3b in (−b,b), yielding identical A row label. Other offsets impossible for c<W. At c=m both types of same-species horizontal gap strictly exclude equality. This proves both directions of classification, not merely safe subsets.

Show full doubling. For target representative (C,T0) with 0≤C<W, roots have horizontal c=C/2 or C/2+m, and vertical coordinate
    t=(T0+ετ_+)/2+η(3b/2), ε,η∈{0,1}.
If C=0 the ε=1 roots have c=m, safe for any t. If C>0, ε=0 root safe for some η iff T0 mod3b∈2[b,2b] mod3b, namely [0,b]∪[2b,3b]. The ε=1 roots satisfy t−τ_+=(T0−τ_+)/2+η(3b/2), so safe for some η iff T0−τ_+ mod3b in same union. These two bad conditions cannot both occur: if T0 mod3b in (b,2b), subtract τ_+∈(b,2b) and get value in (−b,b), which mod period is outside (b,2b). Thus every target has a safe 2-root. The three nonzero roots of zero are safe (c=m arbitrary height, or c=0,t=3b/2). This special rectangular palette meets full-doubling earlier extension inputs; nonconstant amplitude does not. The theorem concerns actual palettes, not a universal characterization of all six-colourings.

## 5. Explicit finite equally spaced directional obstruction to the direct physical embeddings in the wave family, under every rotation

We show a rigorous limitation on increasing the number of directions via this physical family alone. Take the actual 1024 unoriented unit axes ζ^j, j=0,...,1023, with ζ=exp(iπ/1024) primitive 2048th root of unity. These axes equally spaced modulo π. For any real rotation of coordinate axes, orient all vectors with nonnegative horizontal component. Positive-sign angles strictly between0 and π/2 then form the corresponding equally spaced grid on that interval, step δ=π/1024. At every interior height s in the ranges used below, there is strictly larger and strictly smaller actual POSITIVE-sign height at distance≤δ, using the nearest angle strictly above or below arcsin(s) and |sin θ−sin φ|≤|θ−φ|. If target is exactly a grid height use the next strictly above/below. Targets stay well away from 0 and π/2: all in [1/4,2/3], arcsin(2/3)<π/4 and δ<π/4, and arcsin(1/4)>δ since sinδ≤δ<1/4. Thus neighbours strictly inside the positive interval exist. Let h=1/300; since π<22/7, δ<22/(7·1024)<1/300=h exactly (6600<7168).

Assume some legal b,a,W in [1/2,2/3], a∈[1/4,b−1/4] and positive completed profile satisfying this family's monotone reflection admit all 1024 actual shifts. Write m=(a+b)/2 and d=b−a≥1/4. Select three true positive-sign grid heights:
    r∈(m,m+h) (next above m);
    x∈(a,a+h) (next above a);
    y∈(b−2h,b−h) (last below b−h).
Existence from the strict mesh gap δ<h; b−h also in [1/4,2/3]. All three are genuine middles a<height<b: d≥1/4>3h; m distance d/2 from both endpoints. Since 2r>a+b=τ_+, actual diagonal same-sign lower condition from §1 forces
    W≥2G(r).
Since x+y < a+h+b−h = a+b=τ_+ strictly, actual same-sign upper condition forces
    W≤G(x)+G(y).
These constraints are necessary physical same-sign ones, not conjectured activation on equality. Neither amplitude caps nor equality at low/high endpoints enter.

On [1/4,2/3] (indeed [0,2/3]), |G'|=s/sqrt(1−s²)≤2/sqrt5<1, G''=−(1−s²)^(-3/2)≤−1. Hence by monotone G and Lipschitz bound, no numerical Taylor error,
    2G(r)≥2G(m)−2h,
    G(x)+G(y)≤G(a)+G(b)+2h.
Moreover G(s)+s²/2 is concave by the second derivative inequality, so Jensen at m gives
    2G(m)−G(a)−G(b) ≥ (a²+b²)/2−m² = d²/4 ≥1/64.
Thus the required lower W exceeds the upper W by at least 1/64−4h=1/64−1/75=11/4800>0. Contradiction for EVERY rotation and legal b,a. No delicate approximate endpoint inequality. The proof uses only §1 necessary positive middle constraint and works over the whole b-range through2/3, irrespective of Bmax (which does not enter). Hence this finite direction menu cannot be admitted by any corrected common-amplitude v2 palette of this family at any rotation, not merely a failed scalar search. Any later endpoint-amplitude variant retaining the SAME local monotone-reflected middle structure and positive trough is subject to the same necessary-middle obstruction by the direct proof; the main theorem here is stated for the independently reviewed v2 geometry, no reliance on an unaudited variant.

This is an obstruction only to this particular geometric palette family and its genuine prescribed-direction safety, NOT to six-colourability. In fact this menu is trivially **two-colourable by an actual additive character**. The field minimum polynomial of ζ is X^1024+1 (cyclotomic for order2048), irreducible by Eisenstein after X→X+1: in F2, (X+1)^1024+1=X^1024, so all nonleading coefficients in the integer shifted polynomial divisible by2, constant2 not by4. Thus the actual unit generators ζ^j, j=0,...,1023, are Q-linearly independent. Their additive group is Z[ζ], generated by those powers because ζ^1024=−1. The map ζ↦1 mod2 extends to a well-defined ring/additive homomorphism Z[ζ]→F2 because minimal polynomial evaluates1+1=0. Equivalently the unique integer coefficient expression in powers0..1023 maps to coefficient sum mod2. Every actual oriented unit generator ±ζ^j maps to1. Thus its direction graph on each group coset properly 2-colourable. No actual integer relations lost, no abstract direction approximation. It is a concrete algebraically easy, arbitrarily crowded-looking menu rejected by the geometric wave family. (This size chosen for simple exact constants, not optimized.)

The 1024 independent generators can also all be sent to the same safe nonzero torus shift by an additive phase homomorphism, so even the same waveform can certify this direction menu by a nonphysical phase map. Thus the obstruction concerns the direct physical displacement embedding only, including its rotations, not the palette with unrestricted phase homomorphisms.

The example explains why a succession of larger universal finite-direction thresholds using only direct physical embeddings in this palette family cannot by itself establish all finite actual direction menus GOOD. New geometric families or arithmetic/structural combination are genuinely needed. The companion odd-prime divisibility extension starts such a combination; neither that extension nor this limitation asserts anything about the unrestricted plane chromatic number.
