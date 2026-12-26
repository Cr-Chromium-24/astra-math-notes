# Variable winding near the rational-angle limit: a full local cone lemma

This companion proves the variable-winding tag 8 used in the complete (1,3,3) mask-64 orientation certificate. Unlike the ordinary finite winding leaves, winding is chosen separately for each actual radius tuple and is not bounded above. All direction rectangles and real initial phase ranges are covered by exact constructive certificates. The term "frontier" in the first-stage cone means a direction rectangle passed to the **complete** second-stage proof, not an unresolved physical box.

## Exact local base

Four radii nominal r0*=1/(2sin80°), r1*=r2*=L3=1/(2sin40°), r3*=L6=1/(2sin20°). Self turns θ0*,θ1*,θ2*,θ3*=(4,2,2,1)/9. Cross half-turn units θ01*=θ02*=5/18, θ03*=1/18, θ12*=2/9, θ13*=θ23*=1/9. Exact verification (not numeric): let c=cos40°. r1*=2c r0*, cos120°=−1/2 gives 8c³−6c+1=0. Chord angle100° squared length r0*²(1+4c²+4c cos80°)=r0*²(4c²+2c)=1. For θ13 let c=cos20°, cos60°=1/2 gives 8c³−6c−1=0; r3*=2c r1* and chord angle40° squared length r1*²(1+4c²−4c cos40°)=r1*²(4c²−2c)=1. r3*/r0*=sin80°/sin20°=4cos20°cos40°=2cos20°+1. Chord angle20° gives squared length r0*²(2+2cos20°)=4r0*² cos²10°=1. Equality radii θ12* = self1. Thus all base angles exact multiples of 1/18. The coincident r1*=r2* point is an auxiliary limit, NOT an actual distinct-root configuration.

For actual nearby radii define self deficits a=4/9−θ0, b=2/9−θ1, c=2/9−θ2, f=1/9−θ3, with 0≤b≤c, f≥0. Let s=max(|a|,c,f)>0 (actual distinct cores and r3>L6). Normalize (A,B,C,F)=(a,b,c,f)/s. Four faces A=1, A=−1, C=1, F=1 of box A∈[−1,1],0≤B≤C≤1,0≤F≤1 cover every direction.

## Rigorous cross deviation interval

Local radii box [0.507710,0.507720], [0.777860,0.777910] both r1/2, [1.461900,1.461920] r3 contains base and all ten residual radius boxes. Cross θ_rs=acos(q)/(2π), q=(r²+s²−1)/(2rs), self θ_r=asin(1/(2r))/π. Derivative holding other self angle fixed:
∂θ_rs/∂θ_r = (r²−s²+1) sqrt(4r²−1)/(4rs sqrt(1−q²)).
Continuous through this rectangle (strict gap and sum), exact rational interval computation with outward sqrt yields:
01/02 coefficient wrt r0-self in [.07394,.07402], wrt r1/2-self [1.03197,1.03227];
03 wrt r0-self [−.15284,−.15262], wrt r3-self [7.78870,7.79414];
12 both [.49989,.50011];
13/23 wrt r1/2-self [−.21696,−.21680], wrt r3-self [2.37886,2.37974].
Use straight segment in self-angle coordinates between nominal and actual; each radius remains inside interval by monotonic inverse sine. Integrating derivatives, normalized cross deficits (θ_base−θ_actual)/s lie in exact affine interval sums with these coefficient intervals times A,B,C,F. Self deficits exact. All coefficient bounds checked by exact BigInt code in `plane6-i133-mask64-cone-core.js` (reuse exact Q,cmp, etc from i133 checker). No Taylor approximation error omitted; interval mean value all points.

## Variable winding and positive direction boxes

Assume s≤1/40000. For any positive rational target t=j/den >1/1000 and residue r∈{0,...,17}, choose positive integer winding n≡r (mod18) nearest t/s, so |ns−t|≤9 s≤9/40000. Consequently wound phases modulo1 equal r·(base angles) minus an interval product of [t−9/40000,t+9/40000] with normalized self/cross deficits. This is valid even when n arbitrarily large, no numerical cap or choice uniform across tuples required. Exact interval checker tests either prescribed path [0,1,2], [0,2,3], [0,3,1] with middle at respective core, or genuine core triangle1,2,3 with ordinary parity. Path uses middle proper thirds, independent ordinary/large forced/small chain leaf conditions from previous verified exact tag5 proof (q even boundaries, q odd strict-cell, d=0 always valid). Triangle requires all self proper, crosses ordinary with even half-turn toggles. All constraints use exact rational bands; successful direction leaf gives constructive positive path for every physical tuple in that direction rectangle, despite n chosen individually. No negative inference from failed direction search.

Exact dyadic direction-box cover (closed splits, clip B≤C) has 11586 total nodes,5792 exact positive leaves,3 unresolved directions ALL on face A=−1,0 failed positive tests. Exact replay from candidate tree; first A=+1, C=1, F=1 faces completely covered. The exact direction-tree data are in `plane6-i133-mask64-cone.json.gz`. Winding witness tokens [r,j,pathIndex,triangleParity,optional den=20], mathematical checker tests exact. The cone gaps lie near resonant direction (A,B,C,F)≈(−1,.556,.556,.167); the first stage alone does not resolve those rectangles. The three remaining rectangles are closed by the secondary theorem below.



# Secondary finite phase-net at the three resonant rectangles

## 1. Setting and strict dominant displacement

Use the exact nominal angles, actual local radius rectangle, and derivative interval proof in the preceding first-stage cone proof. The first dyadic cone cover (11586 nodes,5792 positive,3 gaps) leaves three rectangles, all A=-1. Write s=theta0−4/9>0 and B=(2/9−theta1)/s, C=(2/9−theta2)/s, F=(1/9−theta3)/s; 0≤B≤C, and s≤1/40000. For distinct actual radii r1<r2, Δ=theta1−theta2>0. The chord derivative with respect to other self angle is ≥1.03197 throughout local box 0-1/2. Therefore eta_i=2 theta0i+theta0−1 has eta1−eta2=2(theta01−theta02)≥2.06394 Δ>0. At least one eta_i is nonzero. Choose i of maximum |eta_i|, either if tied. Then Δ≤|eta_i|/1.03197. The exact base sums 2 theta0i*+theta0*=1 give eta_i/s=1−2 d0i. Here d0i=(theta0i*−theta0i)/s is enclosed by −[.07394,.07402]+[1.03197,1.03227] times B or C. On all three residual rectangles the exact bounds |eta1|/s≤E1=.0014 and |eta2|/s≤E2=.0054 hold (checked using rational endpoints; no asymptotics). Thus e=|eta_i|/s>0.

## 2. Phase-aligned finite menu with arbitrary large base winding

Choose x=.39 if eta_i>0, x=.61 if eta_i<0. Let t0 be the first real t≥.07/e with fractional part x, so .07/e≤t0<.07/e+1. Choose r=0,...,8 and j=0,...,K−1; let u=j+fractional_part(−4r/9)∈[0,K). Take positive integer n≡r (mod18) nearest (t0+u)/s. Thus tau=ns=t0+u+epsilon with |epsilon|≤9s≤9/40000, and n is positive since t0>12 and s≤1/40000. No upper cap on n. All base angles have denominator 18, so n theta0 has fractional part x+epsilon, with no wrap, in [.389775,.390225] or [.609775,.610225]; it is a proper third-band. n|eta_i|=e tau in [.07−E_i err, .07+E_i(1+K+err)]. For (i,K)=(1,10) or (2,40) this interval lies in [.069,.30]. Hence doubled cross0i phase n(2 theta0i)=n eta_i−n theta0 mod1 has distance to nearest integer ≤.321225<1/3. This is an ordinary near/proper cross (a doubled turn of norm≤1/3 corresponds to a half-turn in the union of standard near or proper bands). Leaf0 is therefore always acceptable for middle i. This argument precisely uses a single n per chosen path; rounding from real t is handled uniformly, not by density or irrationality.

## 3. Dominant eta1: admissible path [0,1,2]

Set y0=−B t0 modulo 1. The wound self1 phase is y0+2r/9−Bu−B epsilon. The one-dimensional exact interval cover shows for every y0 in [0,1] some r,j (K=10) puts its fractional part in [.48,.64], uniformly over the rectangle's B range and |epsilon|≤err. The verifier constructs inward allowed y0 intervals from outward candidate offsets, intersects [0,1], sorts and verifies union covers the closed interval. Results 79,78,79 extending intervals, max j=9 across three rectangles.

Here nΔ≤n|eta1|/1.03197<.09. Consequently self2 fractional part equals self1 minus nΔ without wrap, lies [.39,.64], proper. For the core cross12 compare its value at theta2=theta1 to actual theta2: it starts at theta12=theta1 and derivative with respect to theta2 lies [.49989,.50011]. The segment stays in local radius rectangle. By integration |2theta12−theta1−theta2|≤.00022 Δ. Thus doubled cross12 wound phase is congruent to sum of two proper self phases plus an error of size <.00002, inside [.87−.00002,1.28+.00002]⊂[2/3,4/3]. Its norm≤1/3, ordinary. Both leaves and middle proper, so genuine path [0,1,2] yields the prescribed 3-color path certificate.

## 4. Dominant eta2: admissible path [0,2,3]

Let G=2d23=2(theta23*−theta23)/s. Exact derivative bounds give G∈2([−.21696,−.21680] C+[2.37886,2.37974] F), interval endpoints taken outward from the rectangle (all slopes positive). Let arbitrary initial phases be y0=−C t0, z0=−F t0, d0=−G t0 modulo1. At r,j, K=40, the respective wound phases of self2, self3 and doubled cross23 are
Y=y0+2r/9−Cu−C epsilon,
Z=z0+r/9−Fu−F epsilon,
D=d0+2r/9−Gu−G epsilon.
For all initial phases in the entire three-torus (a conservative enlargement), the finite exact net proves some common r,j has
||Y||≥1/3 and either (||Z||≥1/3, ||D||≤1/3) OR (||Z||≤1/3, ||Z||+||D||≥2/3).
Norm is distance to nearest integer. First alternative ordinary leaf3. In second, ||Z||≥1/6 follows ||D||≤1/2, and ||D||≥1/3 follows ||Z||≤1/3; it is exactly the previously audited large forced-leaf criterion (self magnitude alpha, double cross magnitude d, alpha+d≥2/3). Leaf0 ordinary by §2; hence [0,2,3] genuine path yields 3 colors. Both paths are among the nine mask64 path choices, as independently recomputed by multiData in the physical checker.

## 5. Exact finite net verifier

The standalone core `plane6-i133-mask64-resonance-core.js` uses same exact Q/BigInt rational arithmetic as prior checker. It consumes actual three unresolved direction boxes from the old cone replay, not handpicked samples. Directed offsets are rounded to integer multiples of 1/H, H=9*2^24=150994944. For each r,j the three interval offset endpoints are floor/ceil outward of base phase minus slope*u plus error interval ±upper_slope*9/40000. Initial real phase boxes have integer endpoints at scale H. Each candidate interval translates by adding integers; exact min/max distance to integer is computed by remainder and testing whether integer/half integer lies within interval. All integer intermediates have magnitude < 10^10, far below 2^53, so integer JS arithmetic exact; boundary overlaps are closed. No float trigonometry, sampling, or unproved numerical tolerance. Test finds positive leaf only with lower/upper norm inequalities of section 4 valid throughout closed cell. If not, split coordinate of greatest width by exact integer midpoint. Recursion deterministic; max-depth cap 33 is checked as failure if any frontier, not treated as proof. The center hint changes only candidate order. This is exact finite coverage of [0,H]^3 and all slope intervals, not a negative search.
 
Exact replay three secondary trees (1) 4431 nodes,2216 positive,0 frontier,depth16,max j39; (2) 4075,2038,0,depth15,max j39; (3) 3957,1979,0,depth14,max j26. One-dimensional eta1 union counts above. Thus all original four cone faces are closed, after applying this exact second stage to all three first-stage residual boxes. All direction proof coefficients, phase bounds and e bounds are checked before acceptance.



## Application to physical leaves

All four direction faces are now covered. For a distinct-radius tuple in the four local radius intervals and self-angle bounds described above (theta0 within 1/40000 of 4/9; theta1,theta2 in [2/9−1/40000,2/9]; theta3 in [1/9−1/40000,1/9]), strict order gives b<c, hence s>0. The preceding direction faces exhaust all directions, including their endpoints. On the three secondary rectangles A=-1, the strict derivative inequality gives eta1>eta2 and the finite phase-net supplies a genuine mask-64 path. On the other rectangles a first-stage positive path/core triangle supplies the selection. The integrated checker initializes both cone stages before permitting tag 8. All such physical leaves use the same local radius and self-angle conditions. Three tag subtypes are accepted; subtypes 0 and 1 have additional harmless tighter inequalities, and subtype 2 uses the full cone without them. The two latter physical leaves replacing the last frontier are subtype 2.

The initial variable-winding first-stage leaves use the ordinary, large forced and small chain constructions described in the companion fixed-winding method document. In the small-case exact search, doubled-cross norm d=0 with 0<a<1/3 is always valid: the two relative leaf hues 1 and 2 are allowed throughout each third, start every a-chain with relative hue 2 and alternate internally; the only forbidden wrap is terminal 2 followed by next start 1, which never occurs. Hence this special case is also pointwise valid.

All uses are within one endpoint orientation of the five-root full-square residual. Neither this local cone nor the completed mask-64 physical tree asserts the other endpoint orientation, all-label span at most one, full bin, full square, or full-plane six-colorability.
