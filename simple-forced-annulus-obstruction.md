# Same forced-annulus extension obstruction for the simple constant-mask inner/rim design

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Companion to `alternating-forced-annulus-obstruction.md`. This establishes the SAME strict radius-17/10 obstruction for arbitrary exterior redesign preserving the exact SIMPLE constant-mask spiral inner unit disk and the six outer-rim closure arcs. The two complete radius-3/2 exceptional disk constructions of earlier manuscripts both now have this nontrivial fixed-inner-plus-rim upper constraint. It does not contradict subsequent repairs of their exterior geometry inside radius 17/10, and does not exclude other inner disks, other rim patterns, arbitrary six-color disks, or the whole plane.

## 1. Only the fixed simple inner and rim data are assumed

Use hue h∈Z/6, p=0 and the exact simple inner spiral disk of `simple-sixfive-rim-disk.md`. With A(s)=asin(s/2), for 0<s<1 the prescribed OPEN hue-h interval is
                      [60h−30°+A(s), 60h+30°+A(s))
with its angular endpoints omitted as open-region boundaries. Its closure is connected and contains the corresponding closed angular intervals for 0<s≤1 and p. Angles may be taken in radians consistently for derivatives; fixed degree multiples are written for clarity.

The only additional prescription at the rim is that the closed radius-one arc centered at
                   Θ_h=60h+210° modulo360°
with half-width30° lies in F_h. This is the simple constant-mask outer main rim hue (outside label j+3 on the unit arc from angle60j to60(j+1)). NOTHING about actual new open exterior hue regions is prescribed at any strictly larger radius. Additional closures on the rim only restrict further.

Consider a hypothetical proper dense-open six-coloring by disjoint open U_h of the open radius-17/10 disk retaining these data, F_h their closures. We use the same closure-to-open unit contact rule, inner connected closure argument, and exact chord maximization already proved in the alternating forced-annulus companion. They apply because actual open extension points cannot be unit from any prescribed hue closure point.

## 2. Exact target angular intervals from the simple spiral inner disk

For target radius r∈(1,√3), write δ=acos(r/2), g=60°−δ=A(r)−30°, w=δ−30°. For each source radius s∈[r−1,1], define
                      G(s,r)=acos((s²+r²−1)/(2sr)).
An inner hue-h closure point at distance at most one from a target y is present exactly when its direction (relative to 60h) belongs to the closed angular interval
                   [A(s)−30°−G(s,r), A(s)+30°+G(s,r)]
for some such s. This follows by intersecting the hue-h spiral interval with the target's distance-≤1 angular interval at radius s. Sources s<r−1 cannot matter. If a distance-≤1 closure point exists, connectedness of the prescribed inner closure and the origin at distance r>1 supply a point at distance exactly one; thus the target hue is forbidden by the closure-to-open rule.

The union over source radii is a SINGLE closed interval, not disjoint pieces: all the displayed intervals contain [0°,30°] since 0≤A(s)≤30° and G≥0, and their endpoint functions are continuous on the compact source range. Their precise extremal endpoints lie within [−120°,120°] as computed immediately below, so no wraparound creates a second component.

The earlier alternating companion proved, by exact derivative comparison, that for 1<r<√3:
  max_{r−1≤s≤1}(A(s)+G(s,r))=30°+δ (maximum at s=1),
  max_{r−1≤s≤1}(G(s,r)−A(s))=B(r) (unique optimizer s*=sqrt((r²−1)/2)),
  sin B(r)=(3−r²)/(2r),     0°<B(r)<90°.
Thus the displayed union has left endpoint −30°−B(r), right endpoint 60°+δ. This is the exact closed forbidden inner interval relative to 60h. Its complement, expressed relative to the outer main center Θ_h=60h+210°, is the OPEN interval
                  δ−150° < u < 120°−B(r)
              i.e.    −90°−g(r) < u < 90°+k(r),        (2.1)
where k(r)=30°−B(r). As in the alternating companion, k<g for r<√3 by the strict interior optimizer (broad maximum exceeds its value at s=1). The side comparison k>−g occurs precisely when r>r₀=sqrt(3/2), from B(r)<A(r) and the sine formulas. Endpoints are excluded for actual hue points because they yield a prescribed closure point at exact unit distance.

## 3. Full necessary angular hue lists, mirror of the alternating case

The fixed exterior rim hue-h arc has center Θ_h and half-width30°. A target of radius r has its two unit intersections with the radius-one circle at angular offsets ±δ from its direction. Thus relative to Θ_h it cannot have actual hue h in either of the CLOSED intervals centered ±δ with half-width30°. Intersect their complement with (2.1). The only possible actual hue-h positions at radius r are therefore contained in:
* the MAIN interval |u|<w=δ−30°, about Θ_h;
* the compulsory-side GAP interval −90°−g<u<−90°+g, centered Θ_h−90° with half-width g;
* the optional-side interval 90°−g<u<90°+k, centered relative to Θ_h+90° with offset in (−g,k), nonempty only if r>r₀.

These cover all geometrically allowable angles, since δ∈(30°,60°) and the allowed relative offsets are exactly (2.1); the two forbidden shifted rim intervals separate the listed components and there are no wrap alternatives. They are NECESSARY lists from the prescribed sets, not sufficient conditions for a global extension.

As the six main centers Θ_h differ by60°, the main intervals of half-width w and the gaps centered at θ_j=60j of half-width g partition the angle circle off their boundaries (w+g=30°). Every gap has a unique compulsory hue h=j+4 from Θ_h−90°, and a unique possible extra hue h=j+1 from Θ_h+90°. The latter is only available within the offset subinterval (−g,k), which is a strict subinterval because k<g. There are no further hues possible in any such gap, since no other main or side interval reaches it.

In particular take the gap centered at θ_0=0. For 1<s<r₀=sqrt(3/2) its entire open interval (−g(s),g(s)) has only hue4 possible. Since the actual hue union is dense, the whole corresponding open annular sector belongs to F_4. At a later radius r₀<r<√3, the RIGHT sliver
                               k(r)<θ<g(r)            (3.1)
also has only hue4 possible; its endpoints are continuous and strictly ordered, so its interior points have open neighborhoods with this sole possible hue. This mirrors the alternating model (where the forced later sliver was the LEFT one and the forced hue was 0).

No open regions exterior to the rim were assumed or kept fixed in deriving these mandatory regions. They follow from the exact inner spiral and rim closures alone.

## 4. The same exact forced-closure unit conflict

Take earlier limiting s₀=r₀=sqrt(3/2), later limiting r₁=17/10<√3, and later limiting angle +g(r₁) in this (mirrored) gap. The earlier limiting angles are ∓g(s₀). Their smaller separation from the later angle is g(r₁)+g(s₀) for the negative earlier endpoint and g(r₁)−g(s₀) for the positive earlier endpoint. The corresponding exact squared distance values were computed and independently specified in the alternating forced-annulus manuscript:
   d_max²=439/100−(17/1600)(6√185+18√37+102√5−102)>1,
   d_min²=(1778−102√185)/800<1.
For completeness the first strict comparison follows from √185<1361/100, √37<609/100, √5<224/100 (squares exact), whose bracket upper bound is 31776/100 and hence subtracted term <339/100. For the second use √185>10 to get numerator <758<800. These are the same two distances because changing both angular signs is an isometry, and we have simply mirrored the previous forced gap.

Choose s<s₀ sufficiently close and earlier angles θ_-<θ_+ both strictly inside (−g(s),g(s)) near the respective endpoints. Choose r<17/10 sufficiently close to r₁ with r>r₀, and angle θ strictly in (k(r),g(r)) sufficiently close to +g(r₁) (possible since k(r₁)<g(r₁)). Continuity preserves both strict signs:
               |r e^{iθ} − s e^{iθ_-}|>1,
               |r e^{iθ} − s e^{iθ_+}|<1.
The connected earlier circular arc K at radius s between θ_- and θ_+ lies in F_4 by Section 3. These strict signs persist on a sufficiently small open disk N of later points around r e^{iθ}. Shrink N to remain in the mandatory-hue4 sliver and inside radius17/10. For every point of N, continuity of distance on K supplies a point of K⊂F_4 at unit distance. Thus no actual point of U_4 can be in N by the closure-to-open rule; no other hue is geometrically available there. This contradicts density of the open hue union. The proof does not use outer actual labels from the radius-3/2 construction or any other particular exterior repair.

Consequently the simple spiral inner disk with its exterior rim closures, like the alternating cusp branch's fixed inner/rim data, admits no dense-open proper extension to radius17/10; in fact the strict conflict lies before that radius. Both fixed prescribed branches permit the explicit radius-3/2 disk, but neither can yield a global extension merely by redesigning outside the unit circle while preserving the entire inner/rim pattern.

## 5. Scope

The proof assumes the exact inner angular phase through radius one, not merely its tangent germs near p or its rim support lists. An extension that changes the inner regions may evade these angular-list constraints. In particular the earlier complete disk remains a positive local example, and any future global attempt must modify these inner prescriptions rather than only enlarge their exterior. No general six-color impossibility follows. The necessary angular intervals and strict conflict are analytic; the previous companion provides the independently specified exact derivative/optimizer calculation used here.