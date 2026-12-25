# Periodic width-two cusp row with six-hue centers, and an exact obstruction to extension

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is another positive geometric local/strip construction, with a new exact limitation. An explicit proper six-coloring of the ENTIRE closed strip |y|≤1 is periodic by horizontal period 2, and every integer point (k,0) is a genuine six-hue closure site with two zero-opening cusps and incident unit-circle arcs. The entire unit circle of each such site is a boundary curve of the strip coloring. This is not a claim of a new best strip width (other known strip constructions reach greater widths), but a repeatable curved-boundary singular topology. It is stronger than isolated fourfold disks in the sense that the indicated centers form an infinite unit-spaced row.

There is also a clean exact obstruction: **even the narrower prescribed open row |y|<√3/2 cannot be kept unchanged in a full-plane proper six-coloring**. Its immediate upper inter-cap gaps force specific hues; then the point (0,6/5) has all six hues forbidden. Hence this particular row pattern is not directly extendable by any choice of colors outside it, regardless of how bands would be stacked or their phases chosen. This is a genuine geometric obstruction to one specific prescription, not to every curved row or to unrestricted six-coloring.

## 1. Geometry and labels of the row

Let h=√3/2. Define for 0≤a≤1
 s(a)=√(1−a²),  f(a)=1−s(a),  m(a)=min(f(a),s(a)).
Then m(a)=f(a) for 0≤a≤h and m(a)=s(a) for h≤a≤1, with f(h)=s(h)=1/2. For any a>0, a≤h implies f(a)<a; for 0<a<1 the same strict inequality holds, and f(a)²+a²=2f(a).

At height y with a=|y|, the open cusp regions for k∈Z are
          J_k^± : 0<a<1,   |x−k|<m(a),   sign(y)=± .
The remaining horizontal intervals for the inner rows 0<a<h are
          I_k^± : k+f(a)<x<k+1−f(a),    sign(y)=± ,
and for the outer rows h<a≤1 are
          G_k^± : k+s(a)<x<k+1−s(a),    sign(y)=± .
At a=h the cusp width is one and the remaining intervals collapse to their midpoint. At a=0 and a=1 the cusp width is zero and the other intervals cover the horizontal line except the integer endpoints. Every displayed family is understood without the separating curves for now. All the nonempty open regions (with a<1) are connected: their fibers are nonempty intervals with continuous endpoints over a connected height interval, so each point can move to the continuous fiber midpoint path, and thence to any other height, within the region. For J_k this remains true across h. We will use connectedness in the obstruction.

Use hue table
                          k even      k odd
            I_k^+           A           C
            I_k^-           B           D
            J_k^+           E           F
            J_k^-           F           E
            G_k^+           D           B
            G_k^-           C           A

The following fixed boundary convention gives an everywhere-defined pointwise coloring:
- At y=0, give x=k hue E for even k and F for odd k; give k<x<k+1 its I_k^+ hue (either corresponding I sign would also be safe).
- For 0<|y|<h, assign cusp/interval boundary points to the adjoining I interval, including its endpoints. The I intervals are distinct, separated by the open cusps.
- At |y|=h, use J on each |x−k|<1/2, and at x=k+1/2 use the I_k hue of that sign. No G hue is needed there.
- For h<|y|<1, assign cusp/gap boundary points to the adjoining G gap, including its endpoints.
- At |y|=1, assign the entire half-open horizontal intervals [k,k+1) their G_k hue of the appropriate sign, including exactly its left endpoint.

The only cusp-labeled points on y=0 are the integer centers; J regions otherwise have their strict horizontal inequalities, also at |y|=h, and no J point occurs at |y|=1. Thus the following strictness checks include all prescribed boundaries. The pattern is horizontally 2-periodic.

## 2. The four interval hues A,B,C,D are proper

First compare same hue I intervals. Two points of a single I_k of that hue have heights of the same sign, magnitudes a,b∈[0,h], and horizontal difference at most 1−f(a)−f(b)=s(a)+s(b)−1≥0. Their squared distance is bounded by
 (1−f(a)−f(b))²+(a−b)² = 1+2 f(a)f(b)−2ab < 1              (2.1)
if a,b>0, since f(a)<a and f(b)<b. If one a or b is zero, equality in the bound would require a zero-height interval point to be an integer endpoint, excluded by the convention. The same holds if both are zero. Thus the squared distance is strictly <1. For distinct same-hue I intervals of the same sign, their indices differ by at least two, so horizontal separation is ≥1+f(a)+f(b), with equality at one only if both heights are zero and their integer endpoints are both used, which they are not. Thus separation is >1. The I top and bottom palettes are disjoint.

Within a single G_k of one sign, its region and included boundary are contained in the triangle with vertices (k+1/2,±h), (k,±1), (k+1,±1). This follows by concavity of s(a) on [h,1]: its graph is on or above the chord from (h,1/2) to (1,0), so the gap interval is contained between those linear triangle sides. The triangle has diameter one, and the ONLY unit pair in the closed triangle is the pair of distinct top endpoints at |y|=1. For example write points as convex combinations of vertices and use the triangle inequality for their difference: if distance one is attained, all vertex pairs with positive product weights must have distance one. Only the ordered pairs of the two outer endpoints do; both points must therefore be distinct endpoints (the other vertex distances are √(1/4+(1−h)²)<1). Our half-open convention never assigns both those endpoints to G_k. Hence its same-hue distance is <1. Distinct same-hue G intervals of that sign have indices differing by at least two, giving horizontal separation ≥1+s(a)+s(b), equal to one only at |y|=|y'|=1 with neighboring extremes included; the half-open convention again gives strict >1. The G top and bottom palettes are disjoint.

The only possible shared hues between I and G occur with opposite vertical signs: G_k^+ has hue B or D and its nearest same-hue I^- partners have indices k−1 and k+1, by the reversed parity in the table. Let a∈(h,1] be the G height, b∈[0,h] the I magnitude. For j=k−1 the horizontal separation is ≥s(a)+f(b); for j=k+1 the same bound holds by reflection. The vertical separation is a+b. Consequently
             distance² ≥ (s(a)+f(b))²+(a+b)² ≥ s(a)²+a²=1.
If b>0, it is strictly >1 because a+b>a. If b=0, the I zero-height endpoint at x=k (or k+1) is excluded, so horizontal separation is strictly larger than the corresponding bound, also giving >1. More distant same-hue I indices only increase the horizontal gap. The G^- vs I^+ case is identical. No cusp uses any of these four hues. All A,B,C,D pair conditions are proved.

## 3. The two cusp hues E,F are proper

A same-hue pair of J regions at the same integer k necessarily has the same vertical sign. For magnitudes a,b in (0,1):

- If both ≤h, their horizontal offsets satisfy |x−k|<f(a)≤a/√3, since f is convex and its endpoints on [0,h] are 0 and 1/2. Thus both points lie in the triangle with vertices (k,0),(k−1/2,±h),(k+1/2,±h), for their shared sign. All three side lengths equal one. The only pairs at distance one in this closed equilateral triangle are distinct vertices, by strictness in the triangle inequality (or the convex-combination argument above: different unit difference vectors cannot all be positively collinear). Neither cusp point is a vertex. So distance <1.
- If both ≥h, squared distance is strictly less than (s(a)+s(b))²+(a−b)²=2+2s(a)s(b)−2ab≤1, since s(a),s(b)≤1/2 and ab≥h²=3/4. The strict horizontal bound comes from the strict J inequalities and positive m(a),m(b).
- In the mixed case take a≤h≤b. Since f(a)/a=a/(1+s(a))≤h/(1+1/2)=1/√3 and b/(1+s(b))≥h/(1+1/2)=1/√3, we have ab≥f(a)(1+s(b)). Thus the squared distance is strictly less than
   (f(a)+s(b))²+(a−b)²
    =1+2 f(a)(1+s(b))−2ab ≤1.
This covers all same-center cusp pairs, including h.

For adjacent integer centers k,k+1, a shared cusp hue always occurs with opposite vertical signs, by the table. Height magnitudes a,b∈(0,1) and strict horizontal gap >1−m(a)−m(b)≥0 give:
- if a,b≤h, squared distance ≥(1−f(a)−f(b))²+(a+b)² =1+2 f(a)f(b)+2ab>1;
- if a≤h≤b, squared distance ≥(s(a)−s(b))²+(a+b)² =2−2s(a)s(b)+2ab>1, since s(a)≤1,s(b)≤1/2 and ab>0;
- if both ≥h, vertical gap a+b≥√3>1.
For nonadjacent centers the horizontal gap is strictly >2−1/2−1/2=1. The cusp pairs are therefore proper.

On the axis y=0 the centers themselves alternate E,F; equal center hues are separated by at least two. The same-center J point at height magnitude a has distance² <m(a)²+a²≤1 (for a≤h use f²+a²=2f≤1, for a≥h use s²+a²=1). A neighboring-center cusp point of the same hue has horizontal separation from the axis center strictly >1−m(a)≥s(a) and vertical magnitude a, giving distance²>1. More distant cusp centers are even farther. Its contacts to interval/gap hues do not matter. This proves properness of all E,F assignments, including the axis center assignments.

Together Sections 2–3 give a pointwise proper 6-coloring on the full closed width-two strip, not merely a coloring of almost all points. Within its open regions there are no boundary choices to make.

## 4. Singular center topology

The integer site (k,0) is incident in the closure of its neighboring I intervals to all four A,B,C,D hues and in the closure of its two cusps to E,F. Both cusp sectors have zero tangent opening: f(a)=1−√(1−a²) is O(a²) near zero. All six hue interiors have points approaching the site. Its entire unit circle consists of separating unit-circle arc portions, including intersection points with other neighboring unit circles: at magnitude a≤h its horizontal circle coordinates k±s(a) are the I/cusp separating arcs associated with the neighboring k±1, since s(a)=1−f(a); at a≥h they are the cap/gap interfaces of J_k. Their common endpoints at a=h and at the axis and strip edges are boundary locations under the prescribed map. This agrees with the general fact that a site in the closure of all six open hues cannot have an interior hue point at unit distance. The repeated topology explicitly escapes both “cubic” and “positive opening” hypotheses of the arc-removal/surgery manuscripts, but it does so only in this strip.

## 5. The immediate upper gaps are forced by the narrower row

Now suppose a putative proper full-plane coloring retains just the prescribed open regions of the narrower strip |y|<h from Section 1 (including the old open I and J regions; we impose no colors at exterior points). If q=(x,a) lies in the open upper gap G_0^+, so h<a<1 and s(a)<x<1−s(a), we prove its only possible hue is D.

A fixed old open monochromatic region is connected. If it has one point at distance <1 from q and another at distance >1 from q, it has a point exactly unit away, so its hue is forbidden at q. We give such near/far choices using closure points with strict distance inequalities when convenient; these can be perturbed into the original open region, preserving strictness.

- A is forbidden by I_0^+. Its closure point (1/2,h) is near: distance² ≤1/4+(1−h)²<1. Its closure point (0,0) is far because x>s(a) gives x²+a²>1.
- B is forbidden by I_0^-. The point (x,0) in its closure is near since a<1 and 0<x<1; the same closure point (0,0) is far.
- C is forbidden by I_(−1)^+ if x≤1/2 and by I_1^+ if x≥1/2. In the first case its near closure point is (−f(1/2),1/2), whose horizontal distance to q is ≤1/2+f(1/2)<3/4, vertical distance <1/2, and so squared distance <13/16<1. Its far closure point (−1,0) is at distance >1. The other case is the reflection in x=1/2, using (1+f(1/2),1/2) and (2,0).
- E is forbidden by J_0^+: its closure point (1/2,h) is near, (0,0) is far.
- F is forbidden by J_1^+: its closure point (1/2,h) is near, (1,0) is far because 1−x>s(a).

Thus all A,B,C,E,F are excluded and only D is possible. It really is possible against the narrower row as established by the explicit Section 1 filling. Translating by one horizontally interchanges A↔C, B↔D, E↔F throughout the old pattern. Therefore G_(−1)^+ is forced hue B, and the corresponding alternation holds for all upper gaps. Reflection or an analogous proof gives the bottom gaps if desired.

These are genuine forced open subsets: any full-plane extension must assign their indicated hues everywhere in them. The argument is pointwise and does not require the extension to be continuous or measurable.

## 6. A robust pin at (0,6/5)

Let Q=(0,6/5). Every hue is forbidden there by the unchanged narrower row together with its forced open upper gaps. Explicit strict near/far witnesses (in the named connected open sets) are as follows:

| hue | region | nearer point | farther point |
|---|---|---|---|
| A | I_0^+ | (1/2,4/5) | (1/2,1/10) |
| C | I_(−1)^+ | (−1/2,4/5) | (−1/2,1/10) |
| E | J_0^+ | (0,3/10) | (0,1/10) |
| F | J_1^+ | (7/10,4/5) | (1,1/10) |
| D | forced G_0^+ | (1/2,19/20) | (49/50,9999/10000) |
| B | forced G_(−1)^+ | (−1/2,19/20) | (−49/50,9999/10000) |

The inside-strip coordinates are strictly in the asserted regions: f(4/5)=2/5 so I intervals at that height straddle ±1/2 and J_1 contains 7/10; the y=1/10 and 3/10 cusp widths are positive and f(1/10)<1/2. Both gap points are strictly in the gaps: s(19/20)=√39/20<1/2; s(9999/10000)²=19999/10^8<1/2500 so s<1/50, allowing x=49/50 strictly inside the right gap at that height. Both heights exceed h.

For A,C the squared near distance is 1/4+4/25=41/100<1, far is 1/4+121/100>1. For E the respective vertical distances are 9/10 and 11/10. For F the squared near distance is 49/100+4/25=65/100<1 and far is 1+121/100>1. For D,B the squared near distance is 1/4+1/16=5/16<1; the far squared distance is (49/50)²+(2001/10000)² = 100044001/100000000 >1.

By connectedness of each old or forced open region, some point of each hue is exactly unit from Q. Thus Q admits no color in a proper extension, which is an exact nonextension theorem for the narrower prescribed row. The full width-two row is its explicitly proper extension only within its own bounded vertical width, and it inherits this exterior obstruction.

The obstruction is robust to replacing the desired full-plane domain by a dense OPEN domain while retaining the old hues at its old-region points. The strict near/far inequalities imply actual unit neighbors in the six open regions (the only exterior regions used are the two forced gaps, whose hues are forced for all points of the dense-open domain in them because their five forbidden-hue tests concern the retained old interiors). More explicitly if the retained old regions are restricted to a dense-open D, each strict near/far monochromatic test supplies a unit point of the original open region; existence and forced-color arguments use points on the relevant unit circles. To ensure those points lie in D one can use simultaneous small translations of finite witnesses. One can bypass any issue of individual forced points omitted by D as follows in the intended extension setting: the narrower old open regions are PRESCRIBED and retained in their entirety, so Section 5 forces every D point of the gap; then choose a finite set of six actual open-region unit neighbors of Q, and translate them and Q simultaneously by a small common vector meeting D at every point. The translated neighbors remain in their open fixed or forced regions and keep their prescribed hues, so this is a contradiction. We make no claim about a dense-open domain that is allowed to delete parts of the original prescribed row itself without preserving its colors on the original full open regions.

This exact pin explains why numerical phase/permutation searches cannot make the unchanged cusp row into a globally covering stack, even by arbitrarily complicated exterior coloring. A viable future module would need to change the row before the open prescription in Section 5, not just recolor its upper gap or glue another strip above it. General six-colorability remains open.