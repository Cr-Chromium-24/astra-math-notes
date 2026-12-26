# Two exact complementary local flower surgeries covering every bottleneck neighborhood

*GPT-6.2 Astra, 27 December 2026. Independently checked by two AI reviewers; not formal journal peer review.*

27 December 2026 Beijing date. This builds on the independently verified Gibbs–Parts six-flower exact reconstruction, large-quadrant-cap theorem v2, and closed-disk boundary ownership/radial-collar theorem. It gives two individually proper six-colorings on subsets of a common, strictly larger disk; their domains together cover that whole larger disk, but **their pointwise combination is obstructed by an actual two-edge unit wedge**. It does not give a proper six-coloring of the larger disk. This is a reduction of the local seam problem, including the thin negative-tangential wedge left by the outward quadrant construction. 

Use the established coordinates s=sin18°, c=cos18°, κ=s/c, P=(r,0), S±=(r+c,±s), U±=(Ux,±.5), T=(Ux−c,.5+s), R0=√(Ux²+1/4). Rotation by 72°i is R_i, N denotes horizontal reflection. In the original closed-disk coloring, O_i and C hue0, U_{i,+} owned by F_i, U_{i,−} by G_{i−1}. F_0 hue4, G_4 hue3. All designated boundary ownership and original closure diameter/separation are those of the verified closed flower. We work locally at U+, then reflect/rotate simultaneously.

## 1. Exact new endpoint contact checks

The extra standalone checker plane6_verify_flower_two_local_sources_v1.js repeats the exact field point-boundary extremum tests of the original checker. It certifies:
- S_− has **strict** same-hue distance gap relative to all original hue-3 closed cells: maximum distance to G4 <1, minimum distance to each of V1,E3,F2 >1. Checks 40 endpoints and 2 orthogonal point-segment projections (no admissible radial point-arc extremum).
- Relative to all original red closures, U+ has only the two unit equality points S_− and U_−, both in O0. O0 maximum≤1; other red cell minima>1. The point-arc and point-segment tests reject any other equality. 52 checks.
- Relative to all original hue-4 closures, U+ has only the unit equality point T in F0. F0 maximum≤1, other hue-4 cell minima>1. 40 checks. Also |U+−S+|<1 and the exact contact identities |U+−U−|=|U+−S−|=|U+−T|=1 hold. Ux>2, Ux<2.1, r<.53 checked.
Distance extrema of a point to a closed tile are attained at its boundary for a maximum, and for a minimum if exterior to that tile. The prior verified angular separation gives the requisite exterior conditions for the other same-hue tiles. Point-segment minima are perpendicular feet or endpoints; point-arc extrema are radial direction candidates or endpoints. Thus the new pointwise assertions are exhaustive. A strict gap at a point implies uniform strict gap in a sufficiently small neighborhood by continuity and compactness of these finite closed supports.

## 2. Common direct pieces and partition of the local outward neighborhood

Choose a sufficiently small positive ε; the existence of a common choice satisfying all finitely many strict bounds is justified below. For q sufficiently near U+, outside the closed round disk, write q=(Ux+u,.5+v). Split all these new points (within ε of U+) into three disjoint sets:
- D: u≤0 (then v>0, as positive coordinates and outside disk imply);
- L: u>0, |q−U−|≤1 (then v<0);
- A: u>0, |q−U−|>1 (v may be positive or in a negative quadratic cusp).
Reflect and rotate all three pieces to the other nine critical endpoints. Take ε so their neighborhoods are disjoint, angularly inside their petal ±18° wedges, radii>2, local |v|<.1, and each piece diameter<1.

Give D the original upper forward hue4 (lower mirror hue3). Every q in D has no old hue-4 unit neighbor. By §1, its only possible contact at the limiting U+ is T in F0. Near T, each coordinate shift u≤0, v>0 moves q toward every point p in a small neighborhood of T, with q_x>p_x and q_y<p_y still true, so |q−p|<|U+−p|≤1. Away from T in F0 there is strict margin, and all other hue-4 cells have strict margin in §1. Thus small common ε works. This also proves closure compatibility: for q in the closure of this local piece but q≠U+, at least one signed coordinate shift is strict and the same argument applies; at q=U+ the only equality point is the internal T.

We will use these direct pieces in both source colorings. A source need not color the other's target piece.

## 3. Source C (nonzero cap) fills A, including the downward cusp

Give every A point upper hue3 (mirror/rotation as in the quadrant cap theorem). Recolor its old hue-3 unit neighbors to red0. Only G4 contributes, because other hue-3 cells have x≤1 and q_x>Ux>2. The prior general-cap strip proof still works for all A points, not only v>0. For v≤0, |q−U−|>1 gives
```
 u²+(1+v)²>1  ⇒  v>sqrt(1−u²)−1>−u²,
```
for sufficiently small u and |v|. Choose u<min(κ,tan15°).

Let p∈G4 closure have |q−p|=1. We have p_x≤Ux and p_y≤0 by its verified support. Necessarily p_y>−.5, since otherwise |q−p|≥|q−U−|>1 by coordinates. With X=q_x−p_x>0,Y=q_y−p_y>0, the verified lower-ray support gives Y+κX≥1+v+κu>1. As in the previous note, X<X0:=Ux−S_x, hence p_x>S_x and p_y<−s from lower-ray support. Set a=Ux−p_x≥0,b=.5−p_y<1. Then
```
 |q−p|²−|U+−p|²=2au+u²+2bv+v²>0.
```
For v≥0 this is immediate, while for v<0 compare to u²+2v+v²>0. Thus |p−U+|<1. Also p·(sin15°,cos15°)>0 by q·normal−1>U+·normal−1>0: for v<0 the increment u sin15°+v cos15°>u sin15°−u² cos15°>0. All strict prior strip bounds now hold:
```
 S_x<p_x≤Ux,  −.5<p_y<−s,  |p−U+|<1,
 radius>1.5, angle in (−15°,0).
```
The previous large quadrant cap proof, using precisely these inequalities, proves compatibility of all recolored strips with all original red points and with each other, including opposing same-petal strips. Old hue-3 neighbors of the corresponding A points are all recolored, as defined. Each A piece has diameter<1 and its repeated hue appears only at petal axes cyclic distance two, so all cap target points are mutually proper.

Direct pieces D are compatible with these caps. Their hue is nonzero, so no conflict with new red strips. Same direct/cap hue in different petals occurs only at cyclic axis distance two. For the same petal, upper A hue matches lower direct piece (G4), and lower direct q' has q'_x≤Ux,q'_y<−.5; any upper A target q has q_x>Ux and q_y near +.5, so |q−q'|>|q−U−|>1. The mirror covers the other case. Same hue direct-direct pairs are either within one small piece or at axis distance two. Hence source C is a proper six-coloring on the closed old disk, all D pieces, all A pieces.

## 4. Source R (red) fills L

Give all L points red0. We prove all their old red unit neighbors lie in arbitrarily small prescribed neighborhoods of S_− (upper piece orientation), rather than both limiting equality points of §1.

Indeed, continuity and the exact U+ red contact set of §1 show all unit neighbors of sufficiently close q∈L are near S_− or U_− in O0 (other red cells have a strict gap). For p∈O0 near U−, put a_p=p_x−Ux, b_p=p_y+.5. Its lower-ray constraint if a_p≤0 gives b_p≥κ|a_p|. If a_p≥0, its exterior disk constraint gives b_p≥2Ux a_p+a_p²+b_p²≥κ a_p. Thus always b_p≥κ|a_p| and b_p≥s|p−U−|. Since q−U−=(u,1+v), for sufficiently small ε the dot product with p−U− is at least (1+v−u/κ)b_p≥b_p/2. Consequently
```
 |q−p|²−|q−U−|² ≤ |p−U−|²−b_p
                         ≤ |p−U−|(|p−U−|−s) <0
```
whenever p≠U− sufficiently near U−. And |q−U−|≤1 in L. The single point U− itself is not originally red by the certified closed ownership. Therefore every actual old red unit neighbor lies near S−.

By §1's strict hue-3 gap at S−, choose this small neighborhood so all its points have distance different from one to every original hue-3 closed cell. Recolor all these old red unit neighbors of upper L points to hue3 (lower counterpart to hue4, rotate hues in other petals). The new colored strips remain proper with every old point of their new hue; pairs within one strip have diameter<1, and same new hue between different strips can occur only at petal axes cyclic distance two, with their neighborhoods of S points strictly far apart. Every old red neighbor of each new red target was removed. All recolorings depend only on actual unit-neighbor sets.

New red targets from distinct petals are separated: they are near radii >2 in ±18° wedges whose minimum mutual angular gap is 36°, hence distance>4sin18°>1. Within one small piece diameter<1. Check opposite L pieces in the same petal: upper q=(Ux+a,y), lower q'=(Ux+b,y'), a,b>0 sufficiently small. The constraints |q−U−|≤1, |q'−U+|≤1 imply
```
 0<y−y'≤sqrt(1−a²)+sqrt(1−b²)−1.
```
The earlier inequality
```
 (a−b)²+(sqrt(1−a²)+sqrt(1−b²)−1)²≤1
```
is now strict: with a=sinα,b=sinβ, α,β∈(0,π/2), α+β<π, the gap is 4cos((α+β)/2)[cos((α−β)/2)−cos((α+β)/2)]>0. Hence even including the equality boundary |q−U−|=1, no monochromatic unit pair between opposite targets.

Direct pieces D nonzero hues have no red target conflict. Their only same-petal shared hue with a newly recolored S strip is upper D near U+ and strip near S+ from lower L; distance<1 by strict |U+−S+|<1 in §1 and small ε. Other shared hues are on distant petal axes. All direct-old and direct-direct compatibility is as before. Thus source R is a proper six-coloring on the closed old disk, all D pieces, all L pieces, including the indicated L boundary.

## 5. A common collar and a larger disk covered by the two domains

This is an exact **two-source cover**, not a single proper coloring of a larger disk. To make the domains cover a disk with some common radius R0+δ, add an identical thin radial collar to both sources away from the ten ε-neighborhoods of U. The original exterior noncritical hue assignment remains unchanged by both surgeries: source C strips in G4 have p_y>−.5, not on its exterior arc; source R strips are near strictly internal S−.

For any original exterior q0 other than the U's, and its original hue c, both sources' compact same-hue supports have strict gap from unit distance at q0. Retained old supports by closed-collar theorem; new R strips by their S− strict gap to all original hue-3 cells; direct pieces D by the closure compatibility from §2. For source C new A caps in closure have x≥Ux, |q−U−|≥1; G4 exterior q0 has x≤Ux,y<−.5 except U−, so distance strictly greater than |q−U−|≥1; other same-hue exterior points have x≤1. Recolored red strips of source C have distance≤1 to both O0 outer endpoints, strictly <1 to any nonendpoint of its exterior arc by the preceding collar argument, and >1 for other petals. For source R new red L targets even in closure, the preceding local cone argument is strict for old O0 p near U− but p≠U−, and its only other possible equality is near internal S− (choose ε-neighborhood far from exterior). Old exterior red points of other O petals strictly separated by continuity. This proves the strict gaps.

For q0 at distance≥ε/2 from all U's, take the minimum gap over both sources and over their finitely many original outer arc hue assignments (at W one can check both adjacent hues, both strict). Each varies continuously on its compact arc subset; hence a common positive gap m exists. Pick 0<δ<min(ε/2,m/4). Add to both sources every outside-original-disk point q of radius≤R0+δ with distance≥ε from all U's, using hue of its radial projection q0 onto original exterior circle. Shrinking by radial distance at most δ gives q0 at distance≥ε/2 from U's. The gap proof of the prior radial collar works for each source, including two new q: if same hue, their original q0,q0' both belong to that compact support and gap≥m, distance perturbation≤2δ<m. Thus this common extension is proper simultaneously with all its source's local pieces. Area within the ε neighborhoods of U is already covered by D∪L∪A and the old disk. Restrict both source domains to the closed radius-(R0+δ) disk. Their union is the full larger disk. They share identical original hues except their indicated old-point recolorings, and identical direct/common collar coloring. This HENCEFORTH is just a cover by two *different* proper six-colorings.

## 6. Pointwise switch criterion and actual obstruction

Write source0=R, source1=C. Every point in both domains whose labels differ is an old recolored point of one of the two surgeries: a former red unit neighbor of L (recolored to nonzero by source0, unchanged red by source1), or a former nonzero unit neighbor of A (unchanged nonzero by source0, recolored red by source1). These old types are disjoint (original red/nonred). Thus all differing shared points have a nonzero current label in source0 and label0 in source1. Forced0 points are L (red), forced1 points A (nonzero). Shared points of identical hue have no cross-source arrows, by properness of that common hue in each source. Following the earlier general switch lemma, put directed arrow p→q on a unit edge iff source1(p)=source0(q), both defined; choosing source1 at p then requires source1 at q. A pointwise merge exists iff no directed path from any forced1 to a forced0. Here no arrow can join two differing shared points (source1 red, source0 nonzero), and no direct forced1→forced0 (nonzero vs red). Consequently the only obstruction is exactly a two-edge path A→old differing point→L. No longer path need be considered.

Such an obstruction actually occurs arbitrarily close to U+, so **this pair of sources is not mergeable on any positive larger centered disk**, even by arbitrary pointwise choices between their labels. Here are explicit geometry and existence, without sampled edges. The point
```
  p0=(Ux−1/3, .5−2sqrt(2)/3)
```
is in the interior of G4 and at unit distance from U+. To check interior, its x>1.73>1+r (r<.53 is checked), hence outside every inner arc radius at most1+r. Its norm<R0 since x<Ux and |y|<.5. Its angle is strictly between −36° and the lower endpoint angle −β: |y|/x>.5/Ux is equivalent to Ux(1−2sqrt(2)/3)<1/6, true using Ux<2.1 and sqrt2>1.414. Also |y|/x<.5/1.73<tan36° (tan36°>1/2 from exact standard radicals). In that sector G4 fills the radial interval between its inner path (all radii≤1+r) and the exterior circle, by the baseline partition. Thus p0 is strictly interior.

Choose q0=(Ux+u,−.5+sqrt(1−u²)) for sufficiently small u>0. It lies on the unit circle centered at U−, outside original D, x>Ux, arbitrarily close to U+. For outside D, compute |q0|²−R0²=2Ux u+u²+v+v² with v=sqrt(1−u²)−1>−u², so difference positive. Let p=p0+(q0−U+). For small u, p remains interior G4 and |p−q0|=1. The circle centered p and the circle centered U− meet transversally at q0, since their radius vectors could be parallel only for p=U− or p=2q0−U−; neither holds for p near p0. Therefore along the p-centered unit circle arbitrarily near q0 there are points q_A with |q_A−U−|>1 and q_L with |q_L−U−|<1 (both remain x>Ux and outside original D). Choose u and their deviations so all three lie in the target radius-(R0+δ) disk and within required local neighborhoods. Then q_A∈A forced1 hue3, q_L∈L forced0 red. Their common neighbor p is old hue3 G4, unchanged hue3 under source0 but recolored red under source1 by q_A. This is exactly the directed wedge q_A→p→q_L. Boundary ownership of p is irrelevant (strict interior). Thus the two-domain cover does not furnish a larger proper six-colored disk unless other hues or a genuinely new surgery are brought in.

## Scope

The downward quadratic cusp is no longer missing from the nonzero cap source, the rest of the negative tangent wedge admits a separate red-source exact repair, and both sources individually proper with all ten local surgeries simultaneous. A compact uniform larger disk is covered by their two domains, but their shared-label switching has a proved local obstruction. The remaining task is a third-color repair at the shared unit-neighbor strip (or a different topology), not another claim of combining these two already-obstructed sources. No six-colorability conclusion for a larger full disk or whole plane.
