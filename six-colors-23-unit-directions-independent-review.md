# first independent independent review — Twenty-three arbitrary unit directions admit six colors

29 December 2026 Beijing time; independent proof-lane reviewer, no participation in authorship. Verdict: **PASS**, with one harmless presentational seam-subset clarification below. The theorem is a universal finite-direction lower bound for any possible seven-chromatic unit graph and is not a whole-plane solution.

Inputs read in full: author `six-colors-23-unit-directions.md` and `verify-23-direction-window-constants.js`; prior public [Twenty-two unit directions admit six colours](https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/six-colors-22-unit-directions.md). Read back and actually executed author's persisted arithmetic check in hosted JS with assertion shim, PASS. Also wrote and reran an independent exact integer checker `verify-23-direction-window-constants-independent.js`, PASS. No heavy search, no extra agent.

## 1. Actual six-color wave geometry including all exceptional heights

Independently reconstruct the old column scheme. Set a=1/4, m=3/8, b=1/2, R(s)=a+b−s=3/4−s, G(s)=sqrt(1−s²). For prescribed absolute vertical heights, suppose the open upper interval (m,b) contains at most one DISTINCT height u. Use W=G(u)+G(Ru) if present, else 2G(m). Concavity: G''(s)=−(1−s²)^(−3/2)<0, so the symmetric function G(s)+G(Rs) on [a,b] has maximum at m and minimum at endpoints. Thus W≥G(a)+G(b), W≤2G(m)<2. Explicit independent rational comparisons G(a)=sqrt15/4>19/20 and G(b)=sqrt3/2>17/20 imply W>9/5=1.8. Since W−G(a)≥G(b)>0, the profile will be positive everywhere.

Lower half [a,m): interpolate G(a), every prescribed lower height, the reflection Ru if upper u present, and endpoint approached at m with value G(m). Strict decrease of G ensures monotonicity on every interpolated segment, even if some prescribed values coincide (merge repeated heights). Set exactly r(m)=W/2, then define r(s)=W−r(Rs) for m<s≤b. Its right-hand limit at m is W−G(m), and
    G(m) ≥ W/2 ≥ W−G(m).
Hence r is nonincreasing on [a,b], including jumps; if u present in the strict upper interval, both inequalities strict by strict concavity. Its endpoints r(a)=G(a), r(b)=W−G(a)≥G(b). Reflect to [0,a) by r(s)=r(b−s) and extend b-periodically, consistent at 0,b. The identity r(s)+r(s+a)=W follows directly for s∈[0,a): r(s)=r(b−s), R(b−s)=a+s, with r(t)+r(Rt)=W for all t∈[a,b] including m. Periodicity extends it to every real z, and reflection gives r(b−s)=r(s). Maximum is G(a)<1. Both possible jump lines at m and b−m are interchanged by reflection and by addition of a modulo b.

Actual colors: column i, h=x−iW, z=y−3i/4. On left A_{floor(z/b) mod3}, on right B_{floor((z+a)/b) mod3}. Let lattice Λ=Z(W,3/4)+Z(0,3/2). For fixed label A_c the rows j≡c mod3 give exact positions (iW+h,3i/4+jb+t) with 0<t<b, 0<h<r(t). For B_c use t=z+a−jb and h'=W−h; then h'<r(t) by the half-period complement identity. The positions are (iW+W−h',3i/4+jb−a+t), and therefore lie in (W,cb−a)+Λ+reflection_x(T), with T the described left tile. The A and B tiles can be taken open after removing the finitely many jump horizontal ordinates and cell boundaries. The only minor wording correction I recommend: if globally excluding *both* A and B horizontal row boundaries, the actual A set is a subset of its T+Λ translates (versus exact equality with a T lacking t=a removal). Either explicitly add t=a to removed ordinates of T or say subset, which is all needed. Adding t=a preserves reflection symmetry and reciprocity because the excluded residue set {0,a,b−m,m} is invariant under t↦b−t and t↦t+a modulo b. Thus this is not a mathematical gap.

For symmetric T (with or without a additionally removed), reflection z↦b−z preserves it, hence T−T is symmetric under sign flip in vertical component; central symmetry of a difference set then yields horizontal flip. Λ is invariant under either sign flip, since the negative of the 3/4 vertical offset differs by the 3/2 vertical lattice period. For B reflection_x(T) the difference set has same separate symmetry. Therefore reduce all unit directions, without assuming paired physical directions are present in the graph, to c=G(s)≥0, 0≤s≤1. 

Given a potential pair in T with absolute separations (D,v), v<b is mandatory. If v<a, D<G(a), including D=0/v=0. If a≤v<b, reflect vertically if necessary so the point further right is the higher point; its strict vertical ordinate y satisfies y>v because lower point is >0. Its horizontal coordinate is strictly <r(y), while the left point has positive horizontal coordinate, so D<r(y). Thus D<r(v) by monotonicity. At v=m obtain the stronger **D<W−G(m)**, as y>m forces right-side branch ≤W−G(m). This is why the discontinuity is valid and the old continuous interpolation could not directly cover endpoint m. No assertion about distances on excluded seam points is required.

A same-color displacement would differ from (c,s) by lattice (jW,3j/4+3k/2). Horizontal bound <G(a)<1 and W>1.8 leave only j=0 or1: j≤−1 gives abs horizontal≥W; j≥2 gives ≥2W−1>1. For j=0, k≠0 gives |s−3k/2|≥1/2 (at s=1,k=1 equality, forbidden). For j=1, k≥1 gives ≥3/4+3/2−1=5/4, k≤−1 gives ≥3/4 (s≥0); both >b. Thus only two absolute comparisons (c,s) and (W−c,|3/4−s|), W−c>0, exactly as author.

* 0≤s<a: c>G(a) and second vertical value >b. At s=a equality c=G(a) still violates strict width; second vertical=b. Good.
* a<s<b, s≠m: r(s)=G(s) by interpolation on lower half or sole reflected upper u. Since R(s)∈(a,b), R(s)≠m, and r(Rs)=W−r(s), both horizontal values reach the respective width upper bounds, impossible for strict tile pairs. This uses repeated ABSOLUTE heights rather than counts; several distinct directions at the same height cause no new constraints.
* s=m: both vertical values=m. The first c=G(m)≥W−G(m), second W−c=W−G(m), both forbidden by the stronger right-limit bound. This covers the actual exceptional midpoint height regardless of u.
* s=b: first vertical=b; second vertical=a and W−G(b)≥G(a)=r(a). For b<s≤1 second vertical |3/4−s|≤a and horizontal W−G(s)≥W−G(b)≥G(a), impossible. These checks include the physical vertical and horizontal axes.

The boundary set in the plane is a locally finite union of column lines, row/jump lines (some need be excluded only within their own column), and finitely many line pieces of the graphs per period. It has planar Lebesgue measure zero. For any finite set of realized vertices, there exists one common translation avoiding all finitely many translates of this null boundary set; translations preserve every actual edge direction and length. This gives a genuine pointwise finite coloring and hence an ordinary infinite coloring by graph compactness for the full fixed menu. No measure-theoretic conclusion is substituted for pointwise propriety.

## 2. Window counting with opposite midpoint and all degeneracies

Orientation space is C=R/(πZ). α=arcsin m, β=arcsin b=π/6, 0<α<β, w=β−α, γ=α+β. An upper-open-window occurrence for an unoriented line θ means |sin(θ−φ)|∈(m,b); after lifting angle difference modulo π this is exactly one of α<θ−φ<β or α<φ−θ<β. The corresponding open φ arcs A=(θ−β,θ−α) and B=(θ+α,θ+β)=A+γ have length w. They are disjoint for the same θ. All angles are interpreted on the full orientation circle; all wrapped arcs are permitted.

For A_i∩B_j nonempty, because 2w<π choose real lifts with common point; exactly one overlapping interval (except irrelevant duplicate endpoints of zero overlap). Any two equal-width overlapping intervals have their overlap midpoint at the average of their centers. Write lifted centers θ_i−γ/2 and θ_j+γ/2 with their θ lifts chosen consistently. The midpoint φ=(θ_i+θ_j)/2 therefore satisfies θ_i−φ=φ−θ_j and both differences are in (α,β). Thus the two opposite-window occurrences have equal strict upper heights. If q(φ)=2 counting **open** window membership, they are the only upper occurrences and the geometry of §1 works even if some other direction occupies a boundary height. If q≤1 at any point, the geometry works there too. A repeated exact direction was initially merged as an unoriented angle; repeated window endpoints, distinct directions with equal absolute heights and simultaneous boundaries create no exceptions.

Set n=23, enlarging any smaller menu by arbitrary extra distinct unoriented lines if needed. Assume neither success, hence q=f+b_0≥2 everywhere and each nonempty opposite overlap has midpoint q≥3. For the estimates only q≥2 a.e. elsewhere is needed, but the midpoint statement is pointwise. Define E=∫_C(q−2)=46w−2π. Exact bounds in §4 show E<w. If ≥5 windows contain one point, choose short local lift; all those equal-length intervals lie in a containing real length-2w interval centered at that point (2w<π). Their integrals contribute at least 5w to ∫q there, hence ∫(q−2)≥5w−4w=w there, nonnegative elsewhere, contradiction. Thus q≤4 (indeed at every point) and q≥2.

Let O=measure of q=2 and f=b_0=1. Sum all positive lengths ℓ of A_i∩B_j: ∫ f b_0 equals this sum, with exact multiplicity. By opposite midpoint condition the midpoint of each overlap is contained in an additional third open window of length w. That window extends at least w/2 on one side of the overlap midpoint; half the overlap length is ≤w/2, thus at least one half of the overlap lies in q≥3. Endpoint choices don't affect integrated lengths, and the argument works with repeated interval endpoints or identical coincident windows. Summing with multiplicity over all i,j yields
    ∫ f b_0 ≤ 2 ∫_{q≥3} f b_0.
On q=2 the product is 1 exactly on f=b_0=1, so O≤∫_{q≥3} f b_0. When q=3, max product is 1×2=2; when q=4 max 2×2=4. Hence product≤2(q−2) in the relevant region, and
    O≤2E.
This exact multiplicity argument is robust against interleaved window endpoints.

## 3. Seven-shift lower bound

Since B_i=A_i+γ, b_0(φ)=f(φ−γ) on C. Put h=f−1 and e=q−2. Then h+h∘shift(−γ)=e, with e≥0 a.e. and ||e||_1=E. Alternating telescoping of seven successive copies:
    h(φ)+h(φ−7γ)=Σ_{j=0}^6 (−1)^j e(φ−jγ).
This plus sign is because seven is odd. Taking L¹ gives norm≤7E. Put δ=7γ−2π, positive by exact comparisons below. Mod π, 7γ is congruent to δ. An interval on the orientation circle translated by δ has symmetric-difference length≤2δ; e.g. along the directed shift only neighborhoods of length δ from its two endpoints can change. This holds if wrapped, and even for shifts exceeding width; δ>0 needed for the displayed sign. Sum 23 indicators, by triangle inequality ||h−h(·−δ)||₁=||f−f(·−δ)||₁≤46δ. Since 2h is the sum of h+h_shift and h−h_shift, obtain
    2||h||₁≤7E+46δ.
The functions and norms use ordinary arc length, not normalized probability. Since h integer and |h|≥1 where f≠1, |{f=1}|≥π−||h||. Wherever f=1 but b_0≠1 under q≥2, b_0≥2 ⇒ e≥1, so that failure set has measure≤E. Therefore
    O≥π−||h||₁−E≥π−(9/2)E−23δ.
This contradicts O≤2E as soon as π−(13/2)E−23δ>0.

## 4. Independently exact constants

Using (1−x²)^(−1/2)≥1+x²/2+3x⁴/8 on [0,3/8] (binomial expansion nonnegative coefficients) integrate:
    α ≥ 3/8 + (3/8)^3/6 + 3(3/8)^5/40
      = (491520+11520+729)/1310720 =503769/1310720.
Using strict π<22/7, t=α/π>7*503769/(22*1310720)=P/Q. In units of π, w/π=1/6−t, E/π=17/3−46t, and δ/π=7t−5/6. Then E−w<0 iff t>11/90; δ>0 iff t>5/42. Also
    (π−(13/2)E−23δ)/π =138t−50/3 >0 iff 414t−50>0.
Independent signed integer margins 90P−11Q=180230, 42P−5Q=3928886, 414P−50Q=18130562 all strictly positive. This is distinct from author's reduced-fraction cross-product replay and confirms it. δ<π/3 follows α<π/6, but translation bound needed only positive shift; no false large-wrap assumption. W width earlier verified with independent rational inequalities 375>361 and 300>289; upper 2G(m)=sqrt55/4<2 by 55<64. The exact arithmetic has no floating approximations or angular sampling.

Both original and independent persisted JS scripts were read back and run using JavaScript, outputs PASS. Independent result: lower fraction [503769,1310720]; margins [180230,3928886,18130562], strict width>9/5.

## Final scope and recommendation

PASS for the exact new theorem: every finite realized planar unit-distance graph with at most 23 distinct unoriented edge directions admits six colors, including exceptional projected heights; any requiring seven uses ≥24 directions, and the entire graph with each fixed such finite direction menu six-colors by compactness. This strictly improves the older 22-direction theorem. The original fixed wave geometry is accurately credited to O'Neill et al. through the 22-direction manuscript; the jump-enabled arbitrary endpoint condition and the complementary-overlap/odd-shift argument are the new mathematical contributions. No seven-critical graph with 24 directions is constructed, no unrestricted spectral/geometry claim, and no claim of publication priority. For polished version, repair the minor seam wording in §1 (adding a to T removed horizontal ordinates or stating containment) and distinguish the original 22 note's generic-rotation condition from the stronger endpoint-safe one. No other gap identified.
