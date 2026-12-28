# Twenty-three arbitrary unit directions admit six colours

Working mathematical manuscript, checked by two independent mathematical reviewers. This improves the earlier project note [Twenty-two unit directions admit six colours](https://github.com/Cr-Chromium-24/astra-math-notes/blob/main/six-colors-22-unit-directions.md), using the same O'Neill/Kirkby/Astra/Fable wave geometry but a stronger circle-window argument and an endpoint-safe profile (including a strict jump at one height). It does not settle the plane's chromatic number.

**Theorem.** Any finite planar unit-distance graph with at most 23 distinct unoriented unit-edge directions is 6-colourable. Consequently any finite unit-distance graph requiring seven colours must have at least 24 distinct unoriented directions. By graph compactness the distance graph on the whole plane with any prescribed set of at most 23 unoriented directions is also 6-colourable. No assertion that a 24-direction obstruction exists.

## 1. Wave-profile construction with exact endpoint handling

We give the actual geometry, not just the counting argument. Set
\[
a=1/4,\quad m=3/8,\quad b=1/2,\quad R(s)=a+b-s=3/4-s,\quad G(s)=\sqrt{1-s²}.
\]
Suppose after some rotation the distinct **absolute vertical projections** s of the finitely many unit directions have at most one distinct value in the *open* upper window (m,b). If present call it u. Values a,m,b themselves, and repeated projections of different unoriented directions, are explicitly allowed. We prove this condition suffices.

Put W=G(u)+G(Ru) if u is present, and W=2G(m) otherwise. Since G is concave, its reflection sum is symmetric and concave on [a,b], hence
\[
G(a)+G(b)\le W\le2G(m),\qquad 1.8<W<2.
\]
On [a,m) define a decreasing piecewise-linear profile by joining (a,G(a)), all prescribed heights s∈(a,m) with values G(s), (Ru,G(Ru)) if u is present, and the **left limit** (m,G(m)). Repeated heights agree. At m set r(m)=W/2. On (m,b] set r(s)=W−r(Rs). The profile is nonincreasing on [a,b], since r(m−)=G(m)≥W/2≥W−G(m)=r(m+). Unlike the earlier continuous choice of r(m), the left and right limits here may differ. On [0,a) set r(s)=r(b−s) and extend b-periodically. Thus r(b-s)=r(s) and r(s)+r(s+a)=W, with the specified seam values, and 0<r(s)≤G(a)<1, r(b)=W−G(a)≥G(b). At each prescribed height s∈(a,b) except m, r(s)=G(s): explicit on the lower half, and for the sole upper u by W−G(Ru)=G(u). This profile is continuous within finitely many pieces, may jump at m and b−m, and the seam values themselves will be excluded.

Columns have width W. For i=floor(x/W), let h=x−iW and z=y−3i/4. Off boundaries, assign colour A_{floor(z/b) mod3} if 0<h<r(z), and B_{floor((z+a)/b) mod3} if r(z)<h<W. The six colours are A_0,A_1,A_2,B_0,B_1,B_2. Exclude vertical column boundaries, horizontal row/seam boundaries (including the two possible jump ordinates modulo b), and the profile curve; these lie in a locally finite union of line segments/lines and have plane measure zero. Define the open tile
\[
T=\{(h,z):0<z<b,\ 0<h<r(z),\ z\notin\{a,b-m,m\}\}.
\]
Each A colour is a translate of T+Λ, with lattice Λ=Z(W,3/4)+Z(0,3/2). This follows directly from column advance and repeating a colour after three rows. Each B colour is the horizontal reflection of a translate of T+Λ, because z↦z+a and h↦W−h give h'<r(z+a)=W−r(z) and the same lattice. The null boundaries can be chosen symmetrically as described, so these tile descriptions hold off them. The set T-T is centrally symmetric and separately symmetric vertically by the identity r(b−z)=r(z) and the symmetric removed ordinates; hence it is separately symmetric horizontally too. Λ has the same two separate symmetries ((W,−3/4) differs by one vertical period, etc.).

For an actual pair inside T, let D≥0 be its absolute horizontal separation and v≥0 its absolute vertical separation. No pair has v≥b. Otherwise use vertical reflection if needed to put its rightward point at the higher ordinate y>v, and since the leftward position is >0, D<r(y). Thus for v<a we have D<G(a), for a≤v<b with v≠m we have D<r(v) by monotonicity on [a,b], and crucially for v=m we have D<W−G(m) by the **right-hand limit**, not the assigned value at m. For v=0 the same max-width bound applies. The exclusion of jump lines and the other palette’s row seam z=a causes no loss in these necessary inequalities. Removing a is invariant under z↦b−z and matches both palettes after the half-period shift.

By symmetries reduce any unit displacement to (c,s)=(G(s),s), first quadrant. For it to be a difference of two same-colour points, some lattice-translated displacement must lie in T-T (likewise reflected for B). Since |horizontal separation|<G(a)<1 and W>1.8, only column offset 0 or 1 possible; negative offset and offsets≥2 are excluded. Since |vertical separation|<b, only the zero vertical period can then occur: for column0, s−3j/2, s∈[0,1], j≠0 gives |.|≥b; for column1, s−3/4−3j/2, j≠0 gives |.|>b. So the only potentially relevant horizontal/vertical absolute pairs are
\[
(c,s),\qquad (W-c,|3/4-s|).
\]
Check all actual heights:
* 0≤s<a: first horizontal c≥G(a) impossible; second vertical> b. At s=a first equality still impossible by strict interior inequality, and second vertical=b.
* a<s<b and s≠m: r(s)=G(s)=c and r(Rs)=W-c, by the reflection identity, so neither offset is a permitted open-tile difference. At s=m both offsets have vertical m, and horizontal c=G(m), W-c=W−G(m); each is ≥W−G(m), the applicable strict right-limit bound.
* s=b: first vertical=b impossible. The second has vertical a and horizontal W−G(b)≥G(a)=r(a).
* b<s≤1: first vertically impossible; second vertical≤a and horizontal W−G(s)≥W−G(b)≥G(a).
These cases include horizontal and vertical directions, and all exact boundary heights.

Thus all selected directions are proper off a null set. For finite vertex sets translate rigidly by one common generic vector to avoid all null seams (finite union of translates of a measure-zero set). This yields an honest six-colouring of each finite graph. Infinite graphs with this finite direction menu follow by graph compactness. The result allows a rotation with two opposing directions at exactly the same upper height, even if other directions are exactly at a,m,b: this endpoint detail is essential below.

## 2. The two moving windows

Let α=asin(3/8), β=asin(1/2)=π/6, w=β−α, γ=α+β. Use the circle of length π for rotation angles φ (unoriented directions). For each of n distinct directions θ_i modπ, introduce two open arcs of length w,
\[
A_i=(\theta_i-\beta,\theta_i-\alpha),\qquad
B_i=(\theta_i+\alpha,\theta_i+\beta)=A_i+\gamma
\]
modulo π. They specify respectively positive and negative angular deviation of absolute sine in (m,b). Write f(φ)=#A_i containing φ, b_0(φ)=#B_i containing φ=f(φ−γ), and q(φ)=f+b_0. Endpoints are finitely many and do not affect integrals. If q≤1 at any rotation, §1 immediately works. For any intersecting A_i,B_j, their overlap is a single open arc of length ℓ≤w (the arcs and their union are each shorter than π; use an overlapping real lift). At its midpoint φ₀ their absolute angular deviations coincide, since averaging the arc centers gives (θ_i+θ_j)/2 in that lift. Both deviations are strictly between α and β. Thus if q(φ₀)=2 (open-window counts), those are the only directions in the upper open window and have the *same* absolute height; §1 again works, without a generic-angle assumption.

For n≤22 the earlier mean argument works, but we show n=23. Equivalently we may enlarge any smaller direction menu to 23 distinct arbitrary directions (extra edges need not be used) and prove this case. Assume for contradiction neither success occurs: q(φ)≥2 everywhere, and every midpoint of an intersecting opposite-window pair has q≥3. It is enough that q≥2 almost everywhere for the ensuing estimates.

Define excess
\[
E=\int_{\mathbb R/\pi\mathbb Z}(q-2)=46w-2\pi .
\]
It is nonnegative under the contrary assumption. We show below E<w. At most four windows can contain any point: if five did, their union is contained in a real-lift arc of length 2w around that point (as each has length w<π/2), and integrating q over that arc gives at least5w. The contribution of q−2 on it is ≥w, while q−2≥0 a.e. elsewhere, violating E<w. Thus 2≤q≤4 a.e.

Let O be the measure of the set {f=b_0=1}, and let T_tot=∫ f b_0, which is the sum of overlap lengths of all opposite-window pairs. For each such overlap, its midpoint is covered by at least one third open window. An open interval of length w containing that midpoint extends at least w/2 to one side, whereas the half-overlap length is ≤w/2. Therefore at least ℓ/2 of the opposite overlap lies in {q≥3}. This is true on the circle by the short overlapping lifts. Summing with multiplicity over opposite pairs gives
\[
T_{tot}\le2T_{bad},\qquad
T_{bad}=\int_{q\ge3} f b_0 .
\]
For q=2, fb₀ equals1 exactly on {f=b₀=1}, otherwise0. Hence T_tot=T_bad+O and O≤T_bad. For integers f,b₀≥0 with f+b₀=q=3 or4, fb₀≤2(q−2) (maxima2 and4, respectively). Integrating,
\[
\boxed{O\le2E}.\tag{1}
\]
This bound includes duplicate interval starts/endpoints and any multiplicity; no assumption of all endpoints distinct is used.

## 3. Odd-shift estimate forcing many opposite double overlaps

Put h=f−1 and e(φ)=q(φ)−2≥0 a.e. Then
\[
h(\phi)+h(\phi-\gamma)=e(\phi),\qquad \|e\|_{L^1}=E.
\]
Iterating this identity an odd seven times gives
\[
h(\phi)+h(\phi-7\gamma)=\sum_{j=0}^{6}(-1)^j e(\phi-j\gamma).
\]
The circle Haar integral here is ordinary length (not normalized). Translation invariance implies L¹ norm of the right-hand side ≤7E. Let δ=7γ−2π>0 (verified below), so h(φ−7γ)=h(φ−δ). The symmetric difference of an arc of length w with its translate by δ has measure ≤2δ: this is the elementary endpoint variation bound on the circle (valid also if arcs wrap). Since f is sum of n=23 such indicators,
\[
\|h-h(\,\cdot-\delta)\|_1
=\|f-f(\,\cdot-\delta)\|_1\le46\delta.
\]
By adding and subtracting the shifted h and taking the triangle inequality,
\[
2\|h\|_1\le7E+46\delta.
\]
The integer-valued h has |h|≥1 wherever f≠1, so the measure of {f=1} is at least π−||h||₁. On {f=1}, since q≥2, failure of b₀=1 implies q≥3, a set of measure at most E. Consequently
\[
O\ge\pi-\|h\|_1-E
\ge\pi-\tfrac92 E-23\delta.
\tag{2}
\]
The exact constants below show the last quantity is *strictly greater* than 2E, contradicting (1). Therefore at least one success rotation from §2 exists, and §1 gives the theorem.

## 4. Exact constants (no numerical angular approximation)

The function α obeys the elementary integrated binomial-series lower bound
\[
\alpha=\arcsin(3/8)\ge \tfrac38+\tfrac{(3/8)^3}{6}+\tfrac{3(3/8)^5}{40}
=\tfrac{503769}{1310720}.
\]
It is strict in fact, but only the following strict rational comparisons matter:
\[
\frac{503769}{1310720}>
\frac{121}{315}=\frac{11}{90}\frac{22}{7},\qquad
\frac{503769}{1310720}>
\frac{55}{147}=\frac{5}{42}\frac{22}{7},\qquad
\frac{503769}{1310720}>
\frac{550}{1449}=\frac{25}{207}\frac{22}{7}.
\]
The integer cross-product differences are respectively 90115,1964443,9065281, all positive. With π<22/7 these imply:
1. α>11π/90, so E<w because E−w=45(β−α)−2π and β=π/6.
2. α>5π/42, so δ=7γ−2π=7α−5π/6>0. Also α<β gives δ<π/3, compatible with the circle translation estimate.
3. α>25π/207, so
\[
\pi-\tfrac{13}{2}E-23\delta
=138\alpha-\tfrac{50}{3}\pi>0.
\]
Thus (2) exceeds (1) strictly. Companion exact checker `verify-23-direction-window-constants.js` verifies the rational computations, not the analytic argument (which is fully above).

## 5. Scope

This is a universal finite-direction improvement, from 22 to 23; unlike any sampled angle menu result it has no rank, arithmetic, angular-position, graph-size, or regularity restriction beyond the direction count. It uses wave tiles only as a construction for each particular menu after choosing an appropriate rotation. It does not give a single fixed profile valid for all directions and does not prove that χ(plane)≤6. Prior work cited above is the project’s 22-direction note and its attribution to O'Neill et al.; new ingredients here are the endpoint-valid jump and moving-window midpoint/odd-shift bound. No priority claim.
