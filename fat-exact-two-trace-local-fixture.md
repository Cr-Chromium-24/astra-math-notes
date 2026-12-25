# A positive-area exact-two ghost sheet with a positive-length four-support center trace

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. Exact local calibration for the residual-core / almost-everywhere shared-circular-lamination theorem. This construction is an open proper SIX-hue PARTIAL cover dense in explicit small neighborhoods. It is NOT a dense cover of the whole plane, a full six-coloring, or a counterexample to global regularization. It demonstrates that neither local unit-contact constraints nor individual open maximality alone eliminates the remaining fat high-center trace. Distinguished source and target ghost palettes remain unchanged under ANY open independent enlargement preserving the specified hue sets, even individual global maximalization. Thus a successful exclusion must use global density of the six-hue union or allow a genuinely global relabeling, not simply fill these ghosts while retaining fixed prescribed opens.

## 1. Parameters and fat Cantor trace

Put \(\rho=1/100\), \(f(v)=\sqrt{1-v^2}\). Six distinct hues named h,k,a,b,c,d. Construct a compact symmetric fat Cantor set E in [−ρ/4,ρ/4]: at step n≥1 remove a central open interval of relative length \(2^{-n-2}\) from each retained closed interval. Remaining compact intersection E is perfect, nowhere dense, positive one-dimensional measure. Indeed retained measure is initial length times product of (1−2^(-n−2)), bounded below by initial length times (1−sum 2^(-n−2))>0, while component interval lengths tend to zero by at most half each step. Classify its interior complementary open gaps by parity of the deletion step into A and B, and assign each outer gap of (−ρ,ρ)\E either class arbitrarily. Thus A,B partition that open complement into unions of whole gaps.

At every e∈E both classes of gaps occur arbitrarily near: arbitrarily small retained intervals meeting near e have removed descendants of both parities. At every e except countably many complementary gap endpoints (including extreme E points), both A and B gaps occur arbitrarily near on EACH side. For the latter, nonendpoint e is approached by E points on both sides, and a sufficiently fine retained interval about such a point lies fully within the requested one-sided neighborhood; its descendants supply the gaps. Define continuous gap margin
\[
m(s)=\operatorname{dist}(s,E\cup\{-\rho,\rho\}),\quad -\rho<s<\rho.
\]
Positive on every gap, zero on E. Extend m continuously to the endpoints ±ρ by zero when taking the source closure.

## 2. Six open hue prescriptions

### Source square
\[
D_0=\{(s,z):|s|<\rho,\ |z|<\rho\}.
\]
Prescribe h on s∈A, |z|<m(s)/10; k on s∈B, |z|<m(s)/10. Prescribe a on z>m(s)/10 and b on z<−m(s)/10 (all restrictions inside D0). These are open; their union dense in D0, omitting only the graphs ±m(s)/10 including E×{0}. At every source trace point y=(e,0), both h,k supports occur by gap approach, and a,b supports via vertical approach at e (m(e)=0). None actual there.

### Right unit-arc patch
Use open coordinate patch
\[
D_R=\{F(t,v)=(t+f(v),v): |t|<\rho,\ |v|<\rho\}.
\]
F is a continuous invertible open shear with inverse (x_1,x_2)↦(x_1−f(x_2),x_2). Prescribe h on t∈B, k on t∈A (OPPOSITE source gap color). No other hues here. Dense union in D_R; omitted sheet F(E×(−ρ,ρ)) has positive planar measure exactly 2ρ times length(E), by Fubini on horizontal slices (also F bi-Lipschitz). For each e∈E, its fiber is the right open unit subarc centered y=(e,0) and lies in both closed h,k supports by gap approach.

### Top and bottom patches
\[
D_+=\{|s|<2\rho,\ |z-1|<2\rho\},\qquad
D_-=\{|s|<2\rho,\ |z+1|<2\rho\}.
\]
In D_+ prescribe b for z>1, c for z<1. In D_- prescribe a for z<−1, d for z>−1. Dense covered interior away from horizontal dividing line. In particular (e,1) in b support, (e,−1) in a support.

### Equilateral-apex patches
Prescribe c on entire open disk of radius 1/20 centered (1/2,√3/2), and d on entire open disk of same radius centered (1/2,−√3/2). These centers are the equilateral apices over unit horizontal segment from (0,0) to (1,0).

The six open sets U_i consist ONLY of the above prescriptions, union over same-hue pieces. Their union dense relative to the open domain D consisting of the source square, right patch, top/bottom rectangles and two apex disks. These six small open domains are disjoint (and far from covering the whole plane). No prescribed open points elsewhere.

## 3. Exact same-hue unit avoidance

Each individual patch has diameter<1. Source diam 2√2ρ<0.03, top/bottom 4√2ρ<0.06, apex diameter0.1. Right width in x_1≤2ρ+(1−f(ρ))<0.021, height2ρ<0.021, diameter<0.03.

For h or k the only possible cross-patch same-hue edge is source (s,z) to right F(t,v). Their horizontal difference positive (right x_1>0.98, |s|<0.01). If their distance were exactly one, squaring and using positive root gives
\[
t-s=f(v-z)-f(v).
\]
Both arguments in (−2ρ,2ρ). On this interval |f'|≤2ρ/√(1−4ρ²)<1/40. Thus
\[
|t-s|\le |z|/40<m(s)/400<m(s)
\]
for the specified source hue. Therefore t must be in the SAME component gap of (−ρ,ρ)\E as s; distance to either endpoint is at least m(s). Source and target use opposite hue on that gap, contradiction. All h/k unit edges avoided, including different gaps within one patch by its small diameter.

Hue a source has z>m(s)/10≥0, whereas a bottom patch has z<−1. Strict vertical separation>1. Hue b source z<−m(s)/10≤0, b top z>1, likewise. Hue c only top-inner rectangle plus upper apex disk: distance between their reference centers (0,1) and (1/2,√3/2) is √(2−√3)<0.52. Any point in top rectangle within 2√2ρ<0.03 of reference, apex point within0.05, hence cross distances<0.60<1. Symmetric hue d lower patches. These exhaust all same-hue pairs. Thus the six open sets are genuinely individually unit-independent, not merely satisfying a sign relaxation.

## 4. Exact source palettes, permanent ghosts

Let H_i=cl U_i. As above at y=(e,0), e∈E, h,k,a,b all supported. For h,k, the right point F(e,0)=y+(1,0) belongs to both H_h,H_k, so unit contact. For a the bottom point (e,−1)∈H_a is a unit contact; for b take (e,1)∈H_b. Every such contact forbids the actual membership of y in the same hue in ANY independent open enlargement retaining the original sets: an actual open hue has no unit pair to its own closed support.

The other two hues c,d are not even supported at y. Points
\[
y+(1/2,\ \pm\sqrt3/2)
\]
are actual c,d respectively, lying in their apex disks since |e|≤ρ/4<1/20. Their unit contact to y forbids y in the respective closed support, also permanently under enlargement.

Hence y has EXACTLY FOUR support hues {h,k,a,b}, and is uncovered, both initially and after any open independent supersets U_i' ⊃ U_i (individual hue maximalization included). The support-to-open exclusion does not depend on whether the enlarged total union is globally dense.

## 5. Exact two-support right ghost sheet, permanent positive area

Let x=F(e,v), e∈E, |v|<ρ. It supports h,k (neighboring gap strips both colors), not actual in either because y=(e,0) belongs to H_h∩H_k at unit distance. These exclusions remain in all enlargements.

For each z=±ρ/2, choose source horizontal coordinate
\[
s=e+f(v)-f(v-z).
\]
Then (s,z) is exactly unit distance from x (positive horizontal difference f(v−z)); |s−e|≤|z|/40=ρ/80 and |s|<ρ. Since m(s)≤|s−e|, |z|>m(s)/10 strictly. Thus the positive z partner is actual a, the negative actual b, by source prescription. Hence x not even supported in a or b, permanently.

For c,d use actual equilateral apex partners around the inclined unit segment y→x:
\[
q_\pm=y+R_{\pm\pi/3}(f(v),v),
\]
where R is rotation. These are exactly unit from x. Their distances to the fixed upper/lower apex reference centers are at most
\[
|e|+|(f(v),v)-(1,0)|\le \rho/4+(1-f(v))+|v| <0.013<1/20.
\]
So q_+ actual c, q_- actual d. Thus x not in either closed support, permanently.

Consequently every point of F(E×(−ρ,ρ)) remains uncovered with EXACTLY TWO support hues {h,k} under arbitrary independent open enlargement of all six original hues. The sheet has positive planar measure, not just positive length. Every fiber is a nondegenerate shared unit arc h,k centered at permanent high four-support y∈E×{0}.

For these original un-enlarged supports, x has UNIQUE same-hue contact y for each h,k: any support point in the source closure satisfies |z|≤m(s)/10. A unit edge from that point to F(e,v) gives |e−s|≤|z|/40≤m(s)/400≤|e−s|/400; hence s=e,z=0. All other same-hue support points lie in the small right-patch closure diameter<1. This in particular gives the residual-core contact property on the positive-area ghost sheet already in the initial partial model. Extra contacts after enlargement not excluded by this uniqueness computation.

## 6. Singleton center components robustly preserved

Take e∈E not a gap endpoint, so gaps of both classes arbitrarily close on both sides. Let U_i' be ANY open independent enlargements, H_i'=cl U_i'. For h consider a source point (s,z) with s∈B, |z|<ρ. The right partner F(s,z/2) is actual h since right t=s∈B, and its squared distance from (s,z) is
\[
f(z/2)^2+(z/2-z)^2=1.
\]
Thus the whole vertical line segment over any B gap within source is absent from H_h'. Analogously all verticals over A gaps are absent H_k'.

Also every source point (e,z), z≠0, |z|<ρ, is absent H_h' and H_k'. For variable v in a small interval about z/2 within (−ρ,ρ), its unit-related right partner has t=e+f(v−z)−f(v), as in Section 5 solved the other way. At v=z/2 this t=e. Its derivative
\[
f'(v-z)-f'(v)
\]
is nonzero there for z≠0 (f' strictly decreasing on (−1,1)). Hence t varies through an open interval about e, inside (−ρ,ρ) after shrinking. There are both A and B gaps arbitrarily near e; choose t in B to obtain actual right h partner, t in A for actual k partner. This excludes (e,z) from both enlarged supports.

To see whole component singleton (not merely a local projection intuition), fix any arbitrarily small δ>0 with δ<ρ and |e|<ρ. The two horizontal-level points (e,±δ) are outside the closed H_h', so sufficiently small horizontal intervals about them also miss H_h'. Choose vertical sides s_L<e<s_R as close to e as desired in B gaps, within both horizontal safe intervals. Then the entire rectangle boundary of [s_L,s_R]×[−δ,δ] misses H_h' (vertical sides by fixed-gap argument, horizontal by neighborhood). Its interior contains y. A connected subset of H_h' containing y cannot meet the rectangle exterior, since the boundary separates. Such rectangles shrink to y; therefore its whole H_h' component is singleton. Same proof for H_k' using A-gap sides. This holds for positive-length E excluding countable endpoints, independently of behavior elsewhere in the plane.

Local right arc components are nondegenerate in both hue supports. Within D_R vertical parameter strips t∈A exclude H_h' (source actual h at (t,0) gives unit contact to every F(t,v)); t∈B excludes H_k'. Hence for nonendpoint e, connected pieces containing arc fiber and lying within D_R cannot change t, by continuous t-projection and opposing gaps arbitrarily close. We do not assert their whole global components cannot connect around outside D_R, or all added supports elsewhere are regular.

## 7. Why this is only calibration

One can independently globally maximize each U_i by Zorn, keeping the above prescribed opens, so the distinguished ghost phenomena survive individual maximality U_i=int H_i=plane\(H_i+S^1). But there is no proof that these six enlarged hues have dense union globally. Indeed constructing such a global dense union would be tantamount to the desired six-colorability under previous transfer. We do not claim to do that.

The model satisfies local dense coverage in all indicated neighborhoods, true same-hue unit avoidance, permanent exact four-support positive-length center trace with double-singleton h,k components, and permanent exact two-support positive-area target ghost sheet. Thus fat-trace or singleton-center elimination cannot follow solely from those local conditions or individual maximality; it would need full global density/independence interaction beyond these neighborhoods, or relabeling that gives up some of the fixed opens. Earlier one-hue alternating-gap counterexample supplied the gap geometry; here the additional four colors give rigorous local palette blocking and the actual positive-area two-hue ghost sheet. No priority claim beyond this scoped fixture.
