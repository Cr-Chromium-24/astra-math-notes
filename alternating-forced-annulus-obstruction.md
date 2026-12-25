# Forced annular lists obstruct extension of the alternating inner-disk plus rim pattern

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is a stronger extension obstruction for the alternating six-five rim construction than an append-only pin: it preserves ONLY the exact inner unit-disk hue regions and the outer rim hue closure arcs of that model. The entire intervening exterior annulus may be freely redesigned, with arbitrary open region geometry. Nevertheless no proper dense-open six-coloring with these prescriptions extends to the open disk of radius 17/10. This does not exclude other inner-disk or rim designs, arbitrary six-color disks, or the whole plane without these fixed data.

The positive alternating complete disk of radius 3/2 in `alternating-sixfive-rim-disk.md` provides genuine feasibility of the prescribed data at that smaller radius. Here we prove that arbitrary exterior modifications alone cannot carry that branch arbitrarily far. We use its already derived exact chord-angle derivative identity (recalled below).

## 1. Prescribed data and proper extension scope

Angles are in degrees for fixed multiples, or consistently radians for differentiation and trigonometry. Put p=0 and hue labels h∈Z/6. Set
                        A(s)=asin(s/2).
The interior unit-disk prescriptions are:
* For h odd (1,3,5) and 0<s<1, its OPEN broad angular interval has center C_h=60h+90° and half-width 60°−A(s).
* For h even (0,2,4) and 0<s<1, its OPEN cusp angular interval has the same center and half-width A(s).
The six open hue regions are disjoint, proper, and dense in the unit disk, as proved in the alternating-disk companion. For each h the closure of its prescribed region contains the origin and the corresponding closed radial-angle sectors for 0<s≤1. This is a connected compact set: its continuous radial and angular intervals give a connected region, whose closure remains connected.

The only additional prescription outside the open unit disk is that the whole closed rim arc of radius1 centered at angular direction
                     Θ_h=C_h+180°=60h−90° modulo360°
and half-width30° belongs to F_h. These are the outer main rim hue closure arcs of the alternating exception (on open rim arc j from q_j to q_(j+1) its exterior hue is j+2). We do not prescribe any actual exterior hue region at positive radial distance from the rim. Additional closure hues on the rim are allowed; they can only produce further restrictions.

Suppose six disjoint open proper hue unions U_h cover a dense open subset of the open disk of radius 17/10, respecting the inner open regions and these rim closure prescriptions. Write F_h=cl U_h (closure in the plane, possibly larger than the fixed prescribed sets). Recall the closure-to-open contact rule: if z∈F_h and y∈U_h then |z−y|≠1, since translating y by a sufficiently small displacement taking z to a genuine U_h point would give an actual unit pair. The proof works within this disk because every y used is an interior open point, and only genuine fixed closures inside the domain supply witnesses. All necessary list restrictions below follow solely from the fixed inner and rim closures, and hence hold for arbitrary exterior redesigns.

## 2. Exact inner-distance angular exclusion

For a target point y of radius r∈(1,√3), and a source radius s∈[r−1,1], set
                 G(s,r)=acos((s²+r²−1)/(2sr)).
For s>r−1 this is the unit-angle threshold; at s=r−1 it is zero. (Both radii positive here.) The points of radius s at distance at most one from y have smaller angular separation at most G. For 0≤s<r−1, all distances exceed one and that source radius is irrelevant. If the prescribed inner hue-h region contains any closure point at distance ≤1 from y, then y cannot belong to U_h. In fact its connected closure also contains p, at distance r>1 from y, so the continuous distance function on that connected closure takes the value one somewhere, by the intermediate value property.

The prescribed hue-h closed angular support at radius s is a centered interval at C_h of half-width k_h(s), with k_even=A(s) or k_odd=60°−A(s), including s=1 by closure. Thus at each s∈[r−1,1], a distance-≤1 point of that interval exists exactly when angular separation of y's direction from C_h is at most k_h(s)+G(s,r) (or all directions if the sum reached 180°). This is simply intersection of the two centered/shifted angular intervals, including endpoints. Taking the union over s, the forbidden inner angles form the corresponding closed interval with half-width
                    B_h(r)=max_{r−1≤s≤1}(k_h(s)+G(s,r)).
Below both computed maxima are <180°, so no whole-circle exception occurs. The necessity for actual U_h points is strict avoidance of that closed interval. Equivalently, relative to the opposite main center Θ_h, actual hue-h points at radius r must satisfy
                         |u| < β_h(r)=180°−B_h(r),       (2.1)
where u is the representative angular offset in [−180°,180°] from Θ_h.

We now compute the maxima exactly. Recall the derivative identity for interior s>r−1:
   ∂_s G(s,r)=−K/(s sqrt(4s²−K²)),       K=s²+1−r²,
   A'(s)=1/sqrt(4−s²).
Comparison of squares shows |∂_sG|≤A'(s) if and only if |K|≤s², with strict inequalities together. All differentiation comparisons are in consistent angular units. At the left endpoint s=r−1 G is continuous, and we maximize by its behavior on the open interval.

**Even cusp hue.** The function A(s)+G(s,r) is strictly increasing up to s=1: if K≤0 the derivative ∂_sG≥0; if K>0 then K<s² because r>1 and |∂_sG|<A'. Thus
            B_even(r)=A(1)+G(1,r)=30°+δ(r),
            δ(r)=acos(r/2) = 90°−A(r).
Consequently β_even=150°−δ=90°+g with g=60°−δ=A(r)−30°.

**Odd broad hue.** Maximize 60°−A(s)+G(s,r). Its derivative is ∂_sG−A'. If K≥0 it is negative. If K<0, ∂_sG>0 and exceeds A' exactly when −K>s², i.e. s²<(r²−1)/2. Hence the function increases strictly to
                            s_*=sqrt((r²−1)/2),
then decreases strictly. This critical point is interior: s_*>r−1 because r<3, and s_*<1 because r<√3. Therefore
             B_odd(r)=60°+B(r),   B(r)=G(s_*,r)−A(s_*).
Using r²=1+2s_*² gives
   cos G(s_*,r)=3s_*/(2r),
   sin G(s_*,r)=sqrt(4−s_*²)/(2r).
Subtract A(s_*) using its sine s_*/2 and cosine sqrt(4−s_*²)/2:
             cos B = s_* sqrt(4−s_*²)/r >0,
             sin B = (1−s_*²)/r = (3−r²)/(2r)>0.
Thus B∈(0°,90°), computed uniquely by these exact expressions, and β_odd=120°−B=90°+k with k=30°−B. Note β_odd>30° and β_even>90° for r>1. Also the unique interior optimum is strictly larger than the value at s=1, so
   B_odd > 60°−A(1)+G(1,r)=30°+δ=B_even,
   hence β_odd<β_even and k<g throughout 1<r<√3.       (2.2)

All inner exclusion intervals are genuinely centered at C_h and strictly shorter than the full angle circle. We have used closure supports, not sampled interior points, and the strict avoidance follows from the closure-to-open rule.

## 3. Rim-arc exclusion and the complete necessary angular lists

At target radius r∈(1,√3), its two unit-distance points on the radius-one circle have angular positions θ±δ, where δ=acos(r/2)∈(30°,60°). This follows directly from r²+1−2r cos δ=1. Therefore it cannot have actual hue h if either θ±δ lies in the fixed closed rim arc centered Θ_h with half-width30°. In terms of u offset from Θ_h, those are the two forbidden closed intervals centered at ±δ, half-width30°, with no wrap ambiguity (both within [−90°,90°]). Their complement, intersected with (2.1), has a central MAIN interval of half-width w=δ−30° and possible SIDE intervals at absolute offsets >δ+30° but <β_h. Since w<30°, it is smaller than both β bounds and thus is never cut by the inner restriction.

In detail, the ONLY geometrically possible actual hue-h positions at each r are contained in the following OPEN angular intervals (endpoints also forbidden by the closures where relevant):
* MAIN: |u|<w(r)=δ−30°, centered at Θ_h, for every hue h.
* EVEN hue SIDE intervals: centered at Θ_h±90° with half-width g(r)=60°−δ, because the positive absolute range (δ+30°, β_even=150°−δ) has midpoint90° and the negative counterpart is symmetric.
* ODD hue SIDE intervals: these exist only if β_odd>δ+30°, i.e. k>−g. On the positive side, relative to the gap center Θ_h+90°, the range is (−g,k). On the negative side, relative to gap center Θ_h−90°, the range is (−k,g). Both are derived from absolute angular range (δ+30°,β_odd=90°+k); because k<g by (2.2) they are strict subintervals of the corresponding even gap ranges. If k≤−g there is no SIDE interval for odd hue.

These are NECESSARY lists obtained from just the prescribed sets, not claimed sufficient for any exterior pattern. No other possible geometrical hue locations can arise: the inner interval excludes exactly its closed angular range, and the two closed shifted rim intervals cover the remaining noncentral/non-side ranges; β_odd<120 and β_even<120 for r<√3, so no circular wrap alternatives exist.

The six main centers Θ_h=60h−90° are uniformly spaced at 60°. Their central main intervals of half-width w are disjoint, separated by six gaps centered at θ_j=60j, each with half-width g, because w+g=30°. Each gap is the SIDE interval of precisely one EVEN hue (h=j if j even, h=j+3 if j odd, as follows from the centers Θ_h±90°). Each gap can also contain one ODD hue's strict SIDE subinterval (the other of the two labels {j,j+3}); there are no other possible colors in that gap. Thus for the particular gap centered at θ_0=0, the even hue is 0 (its main center is −90°) and odd alternative hue is 3 (its main center is +90°, for which this is the negative-side gap). Its necessary lists are:
    hue 0 allowed as a candidate everywhere in (−g(r),g(r)),
    hue 3 an additional possible candidate ONLY in (−k(r),g(r)),
    no other hues possible there.
If the odd interval is empty, hue0 is the unique possible actual hue on the whole open gap. Where the gap and odd subinterval overlap, other global constraints may remove either candidate; we assume no sufficiency.

## 4. Forced inner annulus and the mandatory-even sliver

The odd SIDE interval exists iff k>−g, equivalently B(r)<A(r) (using k=30°−B and g=A−30°). Both angles lie in (0°,90°), so the sine comparison gives
    B(r)<A(r)  iff  (3−r²)/(2r)<r/2  iff  r>r₀=sqrt(3/2).
Hence for every 1<r≤r₀ the odd alternatives are absent. In this entire annulus the necessary lists are unique on each open angle piece: exactly the same main and even gap labels as the positive alternating disk construction. In particular the open subset
         E₀={s e^{iθ}:1<s<r₀, -g(s)<θ<g(s)}
of the gap about 0 permits ONLY hue0. Since the extension's open hue union is dense and no other hue can occur there, E₀⊂F_0: every point is approached by actual U_0 points. This is independent of how an extension chooses boundary or exterior geometry.

For any r₀<r<√3 the odd side can occupy part of this gap, but k<g still holds. Thus the open angular subinterval
                            −g(r)<θ<−k(r)             (4.1)
has only hue0 available. It is nonempty (strict inequality of its endpoints) and remains mandatory under arbitrary exterior recoloring. Both bounds vary continuously in r, so points with strict margins in (4.1) have open neighborhoods of only hue0 availability as long as r stays within (r₀,√3).

The critical observation is that the forced inner gap E₀ and this later mandatory even sliver have a geometric conflict, independent of any choice in the other exterior hue bands.

## 5. Exact forced-closure conflict before radius 17/10

We first show strict opposite distances at convenient limiting radii s₀=r₀=sqrt(3/2) and r₁=17/10 <√3. Let the later limiting angle θ₁=−g(r₁) (left boundary of the mandatory sliver). The two earlier limiting angles are ±g(s₀). Their smaller angular separations from θ₁ are g(r₁)+g(s₀) for the positive endpoint and g(r₁)−g(s₀) for the negative endpoint. In particular both are in (0°,90°). Let d_max,d_min be the corresponding distances at these fixed limiting radii/angles. These are *limiting choices*: we will move every angle and the earlier/later radii strictly inside the appropriate allowed intervals.

Write a=A(r₁)=asin(17/20), b=A(s₀)=asin(√6/4). Then g(r₁)+g(s₀)=a+b−60°, and g(r₁)−g(s₀)=a−b. The two target radii satisfy r₁²+s₀²=439/100 and 2 r₁ s₀=17√6/10.

The sine/cosine values are exact:
   sin a=17/20, cos a=√111/20,
   sin b=√6/4, cos b=√10/4.
Therefore
   cos(a+b−60°)=(√1110 +√1998 +17√30−17√6)/160.
Multiplying by 2 r₁ s₀ gives
       d_max² = 439/100 − (17/1600)(6√185+18√37+102√5−102).
It exceeds one. For an elementary strict verification, use the rational bounds √185<1361/100, √37<609/100, √5<224/100 (all verified by squaring). The bracket is then less than
           (6·1361+18·609+102·224)/100 −102
                  =31776/100.
Multiplying by17 gives 5401.92<5424, i.e. the subtracted term is strictly less than 339/100. This proves d_max²>1 with a rational strict margin.

For the other endpoint:
   cos(a−b)=(√1110+17√6)/80,
hence
       d_min² = 439/100 − (17/800)(6√185+102)
              = (1778−102√185)/800 <1,
using √185>10 (so the numerator is <758<800). Thus the two limiting distances strictly straddle one.

Now choose s<r₀ sufficiently close to s₀, and choose angles θ_-<θ_+ strictly inside (−g(s),g(s)), respectively close to −g(s₀) and +g(s₀). The entire connected circular arc K of radius s between θ_-,θ_+ lies in the open set E₀ from Section 4, hence K⊂F_0. Its endpoints are genuine forced closure points, with no reliance on how the pointwise boundaries at the limiting angles are assigned.

Also choose r<17/10 sufficiently close to r₁, still r>r₀, and choose θ strictly inside the mandatory sliver (−g(r),−k(r)), as close as desired to its left endpoint near −g(r₁). This is possible because k(r)<g(r) for every r<√3, so this is a genuine open interval even at r near r₁. By continuity and the two strict limiting inequalities just checked, we can make the choices simultaneously so that y=r e^{iθ} satisfies
           |y−s e^{iθ_-}|<1,    |y−s e^{iθ_+}|>1.
Both inequalities remain true for all y' in a sufficiently small open neighborhood N of y. Shrink N also to lie strictly within the radius-17/10 disk and the mandatory sliver's two continuous radial/angular bounds from Section 4. Thus no hue other than 0 can occur at any actual open colored point of N.

For each y'∈N, the distance function to y' on the connected arc K⊂F_0 has values strictly below and above one at its endpoints. It therefore takes the value exactly one on K. The closure-to-open contact rule forbids y'∈U_0. Consequently N has no actual open hue point at all, contradicting the dense-open union requirement.

This proves that the prescribed inner alternating spiral/cusp disk and its six 60° outer rim closure arcs CANNOT extend to any proper dense-open six-coloring of the open disk of radius 17/10 (nor any larger domain containing that disk), even though nothing was fixed in the exterior annulus beyond those rim arcs. The conflict is not merely a pointwise pin of the previous radius-3/2 outer template; all mandatory exterior labels used in the argument follow from the inner and rim closure constraints alone.

## 6. Scope and next directions

The positive radius-3/2 construction and this radius-17/10 obstruction sandwich what is currently known for this FIXED alternating inner/rim design. The exact boundary need not be either value. The argument permits arbitrary modifications of all previously displayed outer open regions, and indeed only forces selected gap pieces using necessary lists; no assumption of exterior radial equivariance, semialgebraicity, connected-cell assignment, or a prescribed main/gap decomposition is made for the extension. Density and openness, however, are essential to the closure-to-open and forced-closure arguments, and the inner/rim geometric data are essential.

This does not rule out other alternating local realizations that modify the inner disk away from p or change the rim phase, other simple full sites, or the complete unrestricted six-coloring. We need a different global configuration or a bridge forcing such inner/rim prescriptions to infer a full theorem. No numerical search is used in the proof; the strict conflict radius was chosen with an exact elementary rational verification above.