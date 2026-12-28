# Independent second independent — universal six-colorability for 23 arbitrary unoriented unit directions

**Verdict: PASS, with the harmless explicit seam correction described below.** The construction and counting apply to each arbitrary finite menu of at most 23 distinct unoriented unit directions; they supply no 24-direction counterexample and no conclusion for all directions simultaneously. This is a second independent symbolic proof review, not a search over sampled angles.

Read the author's manuscript six-colors-23-unit-directions.md (12,208 Unicode characters at initial review), its exact arithmetic script, and the first independent report. Compared the prior public project proof, https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/six-colors-22-unit-directions.md, which credits the O'Neill/Kirkby/Astra/Fable geometry and uses a continuous profile and generic rotations. Its mean count proves the universal 22-direction case. The new 23-direction case needs the actual non-generic midpoint construction and the odd-shift integral estimate; it is not a direct use of the old mean bound.

## 1. Independently recover the profile and its symmetries

Move coordinates by a rotation. For each direction take the absolute vertical projection s; its absolute horizontal projection is G(s)=sqrt(1-s²). Set a=1/4, b=1/2, m=3/8, R(s)=a+b−s. Suppose the open interval (m,b) contains at most one *distinct* prescribed projection u. Take W=G(u)+G(Ru) in that case and W=2G(m) if none. Since G''(s)=−(1−s²)^(-3/2)<0 on [a,b], the reflection sum is concave and symmetric, minimized at the endpoints and maximized at m. Consequently
    G(a)+G(b) ≤ W ≤ 2G(m),   1.8<W<2.
The lower bound follows, for example, from G(a)>0.96 and G(b)>0.86; both verified by squaring rational positives. The upper follows from 2G(m)=sqrt(55)/4<2. 

Let t be the lower-half linear interpolation on [a,m] through (a,G(a)), the finitely many prescribed heights in (a,m) with their G-values, the point (Ru,G(Ru)) if needed, and the final point (m,G(m)). Duplicates are one knot. This is strictly decreasing; set r=t on [a,m), r(m)=W/2 and r(s)=W−t(Rs) for m<s≤b. Here r(a)=G(a), r(b)=W−G(a)≥G(b)>0. On the upper half it is decreasing because t decreases and R reverses order. At m the left limit G(m) is ≥ W/2, which is ≥ the right limit W−G(m). If u is in the strict upper interval, strict concavity means both inequalities are strict: there is a genuine allowable discontinuity. Its value at m is needed for the reflection sum, not for interior same-tile displacement bounds. In particular r(y)≤W−G(m) for every y>m. Extend to [0,a) via r(s)=r(b−s) and then periodically with period b. At 0 use r(b), so periodicity is consistent. On [a,b], r(s)+r(Rs)=W even at m and both endpoints. For 0≤s<a, r(s)=r(b−s) and R(b−s)=a+s, which gives r(s)+r(s+a)=W there. The same identity on all real ordinates follows using half-period shift twice and periodicity. Also r(b−s)=r(s) identically, max r=G(a)<1. The profile has the intended G-value at every prescribed s∈(a,b) distinct from m: the lower ones are interpolated, and the only possible upper one u uses r(Ru)=G(Ru). The reflection of its possible jump occurs at b−m.

## 2. Recover both color classes and the two tile-difference cases

For column i with width W, write h=x−iW and z=y−3i/4. Remove points on column walls, row seams for both palettes, both possible profile jump lines, and h=r(z). This is a null set; each bounded box meets only finitely many columns and rows, finitely many linear profile pieces per row, and finitely many seam segments. Away from it assign A_{floor(z/b) mod3} on 0<h<r(z) and B_{floor((z+a)/b) mod3} on r(z)<h<W. Define the actual clean left tile
    T={ (h,t):0<t<b, t∉{a,b−m,m}, 0<h<r(t) }.
This is open. The list {0,a,b−m,m} of excluded ordinates mod b is invariant both under t→b−t and t→t+a mod b. In the initially read manuscript the T formula omitted a even though its next text excluded that seam; add a explicitly, as implemented in the final version. Without that addition the clean color classes are subsets of the larger displayed tile translates, sufficient for the upper-bound exclusion, but equality of clean classes should not be claimed.

For fixed hue A_c, points can be written
    (iW+h, 3i/4+(3k+c)b+t), (h,t)∈T, i,k∈Z.
Thus the color class is (0,cb)+Λ+T where Λ=Z(W,3/4)+Z(0,3/2). On B_c replace h by h'=W−h and use z+a=(3k+c)b+t, so 0<h'<W−r(z)=r(t). Its clean class is (W,cb−a)+Λ+reflection_x(T). This uses the symmetric exclusion of seams explicitly and preserves both row shifts. Vertical reflection about t=b/2 maps T to itself; thus T−T is invariant under reversal of the vertical component. A difference set is centrally symmetric, giving horizontal reversal also. Similarly the lattice is separately symmetric because (W,−3/4) differs from (W,3/4) by one vertical repeat. Reflection of T for B does not affect these sign-invariant difference tests. Hence for either palette every potentially bad actual unit direction can be reduced to (c,s)=(G(s),s), regardless of its original sign.

Independently bound a tile pair's separations (D,v) with D,v nonnegative. Its vertical separation necessarily v<b. Since each horizontal coordinate is in (0,G(a)), D<G(a). If v≥a, reflect vertically inside T to ensure that the point having larger horizontal coordinate also has the higher vertical ordinate y (if equal horizontal coordinates, either orientation suffices). Then y>v because the lower ordinate is strictly positive. So D<r(y)≤r(v) by non-increase on [a,b]. In the special case v=m, the strictly higher ordinate is on the *upper* branch; thus the stronger D<W−G(m) holds, not merely D<r(m)=W/2. This strict interior estimate handles that seam exactly.

Write a same-hue displacement as a tile difference plus lattice (jW,3j/4+3k/2). Since |c−jW|<G(a)<1 and 0≤c≤1, only j=0,1 can contribute: j≤−1 gives at least W, and j≥2 gives at least 2W−1. For j=0, any nonzero k gives |s−3k/2|≥b, including equality if s=1,k=1; hence k=0. For j=1, k≥1 gives |s−3/4−3k/2|≥5/4, and k≤−1 gives at least 3/4. Again k=0. The only absolute tile candidate pairs are therefore exactly
    (c,s), (W−c,|3/4−s|).
Here W−c positive. The sign symmetries already justified using them as absolute displacements for both palettes.

Check all s values, *including* nongeneric endpoints:
- 0≤s≤a: c≥G(a), impossible even at equality with strict width. The second vertical separation is ≥b, also impossible even at equality.
- a<s<b other than m: the first horizontal equals r(s) and the second equals r(Rs), since prescribed s has r(s)=c and R(s)=3/4−s. Their vertical values belong to [a,b); both violate D<r(v).
- s=m: both vertical values equal m. The first horizontal c=G(m) is ≥W−G(m); the second is exactly W−G(m). Both violate the improved strict right-limit inequality.
- b≤s≤1: first vertically impossible. Second has v≤a and W−G(s)≥W−G(b)≥G(a), violating the uniform strict width.
Thus all actual prescribed directions are safe in the clean palette. Repeated heights impose no extra condition, exact a,m,b, horizontal/vertical orientations included. For any finite set of realized graph vertices, the union of forbidden translations (one translation of the null seam set for every vertex) is null. Choose a single common translation outside it. All edges keep their positions relative to each other, and their direction and length. This supplies genuine pointwise propriety for the finite graph. Compactness applied to finite vertex restrictions then colors the whole distance graph for this fixed direction menu (the product compactness argument for finitely many colors). It does not claim the original tile ownership is globally proper on seams.

## 3. Orientation windows; exact midpoint rather than generic-direction counting

Set α=asin(m), β=asin(b)=π/6, w=β−α>0, γ=β+α. Orientations φ live on the circle of length π. A fixed unoriented direction θ has upper-open projection height precisely when φ is in one of the arcs
    A=(θ−β,θ−α), B=(θ+α,θ+β)=A+γ.
These two arcs for the same θ are disjoint, each of length w. On the orientation circle define f(φ) counting the A arcs and b0(φ)=f(φ−γ) counting B; q=f+b0 counts distinct actual directions in that height window. Endpoint membership is open. No multiplicities from an unoriented line occurring twice in different signs.

If q≤1 at any φ, §1–2 works. For an opposite pair A_i,B_j with nonempty overlap, take overlapping real lifts, with centers θ_i−γ/2 and θ_j+γ/2. Because each length w<π/2 and both intersect, the overlap is one interval in that lift. Its midpoint is the mean of the centers, equal to (θ_i+θ_j)/2 for compatible lifts of the directions. The signed angular deviations of the two directions from this midpoint are opposite and equal in absolute value, each strictly within (α,β). The upper heights therefore coincide, and if q equals two there then §1–2 works. Other lines may be exactly at a,m,b; the revised tile test covers them. This is the new use of a nongeneric angle, not guaranteed by the prior continuous-profile paper.

Prove n=23; one may enlarge any smaller distinct menu to 23 actual directions. Assume neither success exists. Then q≥2 everywhere and the midpoint from each nonempty opposite overlap is in ≥3 open windows. Let E=∫(q−2)=46w−2π with unnormalized length measure. It is nonnegative. The exact arithmetic below gives E<w. If five windows had a common point, choose lifts of the five containing it: their union is in an interval of length 2w spanning w to each side of the point. Its integral of q is ≥5w (counts with multiplicity), so its integral of q−2 is ≥w. The remainder contributes nonnegatively since q≥2 a.e.; contradiction. Therefore q∈{2,3,4} everywhere (and this also suffices a.e.).

Let O be the length of {f=b0=1}. Every overlap of an opposite pair has midpoint covered by a third open window. A length-w window containing the overlap midpoint extends ≥w/2 along at least one side of it. The overlap half-length is ≤w/2, so the third window covers at least half its overlap in measure (endpoint equality irrelevant). This works with wrapping via compatible lifts for a third interval and without distinct-start hypotheses. Integrate separately over each pair overlap then sum with multiplicity: if total integral T=∫ f b0, at least T/2 lies in q≥3. Equivalently, since q≥2 and the product is 1 exactly on {f=b0=1} within q=2,
    O ≤ ∫_{q≥3} f b0 ≤ 2∫(q−2)=2E.
The last product bound follows from integer f,b0≥0: sum3 gives product≤2 and sum4 gives≤4. This is a multiplicity bound rather than counting disjoint overlap intervals, so coincident ends or overlaps of several pairs do not invalidate it.

## 4. Independent odd-shift derivation, lower bound, exact sign checks

Write h=f−1, e=q−2, and S for translation φ↦φ−γ. Then (I+S)h=e, ||e||₁=E. Multiplying by I−S+S²−S³+S⁴−S⁵+S⁶ gives (I+S⁷)h=∑_{j=0}^6(−S)^j e, and translation invariance gives ||h+S⁷h||₁≤7E. Let δ=7γ−2π>0. On this circle S⁷ equals the shift by −δ. For a single arc of length w the length of its symmetric difference with a shift by δ is ≤2δ: all possible changes occur in the δ endpoint neighborhoods along the shift (if δ≥w the cardinality bound by 2w suffices; wrapping poses no issue). Thus for the sum of 23 indicators ||h−S⁷h||₁≤46δ. By summing the two expressions equal to 2h, 
    ||h||₁ ≤ (7/2)E+23δ.
As an integer-valued function h, it is nonzero on {f≠1} with magnitude≥1 there. Hence measure{f=1}≥π−||h||₁. On this set q≥2 forces b0≥1; if b0≠1 then q≥3, so e≥1. Such failures have measure at most E. Therefore
    O≥π−(9/2)E−23δ.
This is incompatible with O≤2E when π−(13/2)E−23δ>0.

For the sign conditions, binomial expansion of (1−x²)^(-1/2) and integration for 0≤x≤3/8 give
    α≥3/8+(3/8)^3/6+3(3/8)^5/40 = 503769/1310720.
Use strict classical π<22/7. Set t=α/π, so t>3526383/28835840. Directly
    (E−w)/π = 11/2−45t,
    δ/π=7t−5/6,
    (π−(13/2)E−23δ)/π=138t−50/3 .
Require t>11/90, 5/42, and 25/207 respectively. An independent small JS exact rational checker verify-23-direction-window-constants-independent-2.js was saved, read back byte-for-byte against the produced text, and executed in JavaScript. Output PASS with lower fraction [503769,1310720], normalized strict lower bound [3526383,28835840], integer comparison margins [180230,3928886,9065281] in that order. Its independent tile-width squared margins [2544,416,9] were all positive. I also directly executed the author's persisted exact checker using a strict assertion shim: PASS Taylor lower fraction, strict pi-bound comparisons, tile width >1.8. No floating angular approximation or finite enumeration was used as proof.

Both upper and lower O estimates are therefore valid and contradictory. There must exist a successful orientation, yielding the universal finite-menu 23-direction theorem. Finite graphs using fewer directions are subgraphs of any enlargement to 23 directions. Hence any finite planar unit-distance graph requiring seven colors must use at least 24 distinct unoriented edge directions. This is strictly stronger than the prior project note's 23-direction necessary lower bound, not an existence statement for such a witness, and not a conclusion that the full plane is six-colorable. The final palette can depend on the entire finite list and its chosen rotation. No authorship or priority beyond this specific independently audited argument is asserted.
