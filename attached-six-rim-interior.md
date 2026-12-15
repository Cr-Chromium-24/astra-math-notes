# A six-rim attached to its center must have an extreme circular contact

*Working mathematical note. Prepared with GPT-6.3 Astra Persistent. Not peer reviewed. Hand proof.*

Let six disjoint open hues of dense union in the real plane be proper at distance one, with closed supports Fᵢ. Suppose all six supports contain p, and the six components Cᵢ of Fᵢ through p together cover the entire unit circle about p. Call this an **attached rim**. We do not ask that any other same-hue points be connected.

**Theorem.** Put p=0. After relabeling and choosing coordinates, the traces of the Cᵢ on the unit rim are six consecutive closed arcs [qᵢ,qᵢ₊₁], with qᵢ=e(60i), e(t) the unit vector at angle t degrees, indices modulo six. For some i, the entire arc from p to qᵢ of radius one centered at qᵢ₋₁ or qᵢ₊₁ (the shorter arc in either case) belongs to Fᵢ₋₁∩Fᵢ. In particular the contact has a limiting ray of bearing 60i+30 or 60i−30 at p. In fact one index admits **no** limiting ray strictly between these bearings on a true common contact through p.

Here and below a true contact is a nondegenerate compact connected subset of the common closed supports. The result sharpens the [regular six-cycle exclusion](regular-six-cycle-exclusion.md) for attached rims: the six possible deviations from the regular directions need not coincide. It does not exclude every attached rim or decide whether six colors suffice.

## 1. The six inner contacts

Distances to a connected set in one closed hue cannot strictly straddle one from a point in that hue. Indeed move the point slightly to one in the open hue, preserving the bracket. The resulting unit witness in the connected set is impossible by approximation in its own open hue and small translation of the genuine point. In particular each component has diameter at most one. This also excludes a hue at any point unit from and transverse to the interior of a circular arc of that hue: the unit line must be nonorthogonal to the tangent.

A trace of diameter at most one on the unit circle fits in a closed arc of width at most 60°: fix one point and compare the extremes in the interval within 60° of it. Since the six closed traces cover, they are exactly the consecutive arcs in the statement. At any x in Fᵢ with |x|<1 all distances to the i arc are ≤1, and at |x|>1 they are ≥1, by nonstraddling against Cᵢ.

In the angular wedge 60i−30≤θ≤60i+30 and 0<r<1, only i−1,i are possible. Indeed a point there can use only a hue whose entire attached arc is at angular distance at most arccos(r/2)<90° from θ. The two side rays force i−1 and i respectively. Truncate at r=ε and 1−ε. Rectangle crossing gives a common continuum between these two radial levels, and a subsequential Hausdorff limit as ε↓0 gives a true contact Kᵢ from p to qᵢ. For the outer end, qᵢ is the only possible ray at level 1 satisfying both closed distance tests. We use the usual planar rectangle crossing fact for a closed two-set cover with opposite sides each avoiding one of the two sets, equivalently the Hex lemma and the mesh limit.

Choose a limiting ray of each Kᵢ at p, of bearing 60i+δᵢ, with −30≤δᵢ≤30. Write τᵢ=30+δᵢ. The same bounds apply to every true contact through p of those hues by the same arc tests near p.

## 2. Exterior choices and endpoint orders

Write uⱼ(t)=e(60j+t), 0<t<60. On the inside approaching this point the only hue is j. On the outside the choices are
             Aⱼ=j+2,       Mⱼ=j+3,       Bⱼ=j+4.
Indeed the other three attached arcs have points strictly nearer than one. An Aⱼ approach requires t≤τⱼ₊₂, and Bⱼ requires t≥τⱼ₊₅: by nonstraddling the corresponding component through p avoids the open disk about uⱼ(t), hence the appropriate limiting ray has nonpositive projection on uⱼ(t). The lists of hues approachable from a prescribed strict side are closed relative to the parameter interval. They are nonempty by coverage. A hue supported at uⱼ(t) must be approachable from some side by its defining open set.

Use dense open simultaneous angular charts where all these finite lists are locally constant, obtained by deleting the boundaries of finitely many relatively closed sets. Neighboring shifted positions have disjoint supports there by transverse unit incidence. Any forced arcs extend across their endpoints by closedness.

At qⱼ the exterior candidates are j+1,j+2,j+3,j+4 by the attached arcs. If j+4 occurs as an exterior approach, then Cⱼ₊₄ avoids the open disk about qⱼ. But Cⱼ₊₅ is in the closed disk, since it contains qⱼ. Thus Kⱼ₋₁ lies on that unit circle and contains the short arc between p and qⱼ₋₁ (it stays in the closed unit disk about p). Every true contact of these hues through p lies on that same circle. Similarly an exterior j+1 pins Kⱼ₊₁ onto the unit circle about qⱼ. The tangents at p are the stated extreme directions, with the sign fixed by the wedge in §1. Either outcome proves the theorem.

Consequently suppose no extra j+1 or j+4 can approach from the exterior at any qⱼ. Then in a sufficiently small strictly exterior half-neighborhood only j+2,j+3 are available. Near t=0 only A,M are possible. On a chart, for all j at once the exterior is uniformly A or uniformly M: an M excludes the following A and the rule cycles. Near t=60 the same argument gives uniformly M or uniformly B. Each order is constant sufficiently near its endpoint on generic charts. Here is the order test, as in [regular six-cycle pins, §2](regular-six-cycle-pins.md). If the two exterior alternatives at each j in a short interval are j+c and j+c+1, the lower cannot come before the higher on generic charts. Otherwise take earlier w of lower type and later v of higher type arbitrarily close to a common interior parameter, using density of charts. The sum
                    x=uⱼ₋₁(v)+uⱼ₊₁(w)
lies strictly outside the circle. Its summands carry j+c and j+c+1 on open arcs transverse to their unit contacts with x, excluding both. But sufficiently near the limiting position those are the only two exterior possibilities, a contradiction.

Late M followed by early M is impossible by exactly the same order test across the endpoint (use signed angles relative to qⱼ). Up to reflection, which sends i to −i−1, there remain two possible uniform endpoint orders:
* **switched:** early A, late B; the exterior arcs directly left and right of qⱼ carry j+3 and j+2;
* **through:** early A, late M; the exterior arcs on both sides of qⱼ carry j+2.

We will exclude both orders even without the no-extra assumption once the endpoint orders are given. In choosing short pure sides below we use interior points of the generic charts themselves, not any regularity of the set of transitions.

## 3. Middle marks cannot occur in antipodal sectors

Assume the switched case. Count even an isolated support of Mⱼ in 0<t<60. At u=uⱼ(t) carrying this hue put
                     W=qⱼ₋₁+u,       Z=qⱼ₊₂+u.
Then there are j+1 approaches to W strictly inside the unit circle about qⱼ₋₁, and j−1 approaches to Z strictly inside the one about qⱼ₊₂.

For W note |W|>1, |W−qⱼ|<1. Take points tending to W from inside the circle about qⱼ₋₁, each unit from a genuine Mⱼ point tending to u. This is possible by transversality of the two circles at W, first picking strict points relative to the fixed center, then perturbing the other center. The two corners qⱼ₋₁,qⱼ then exclude j−2,j−1,j by the attached arcs. The left exterior arc at qⱼ₋₁ carries j+2 and has points strictly farther than one from W because the direction u has angle difference 60+t from qⱼ₋₁. Thus it also bars j+2 on these inside approaches. The genuine Mⱼ point bars its own hue. This leaves j+1. At Z use qⱼ₊₁,qⱼ₊₂ and the right exterior arc at qⱼ₊₂ in hue j+4 in the same way, leaving j−1.

In fact a short arc on the circle about u starting at W and going **inside** the circle about qⱼ₋₁ belongs to Fⱼ₊₁. For each fixed nearby point of the open arc, perturb u to genuine Mⱼ points and translate that point accordingly; all the strict comparisons above persist. Pass to the limit, and also to W. Thus **all** sufficiently near Fⱼ₊₁ points at qⱼ₋₁ have distance ≤1 from W, by nonstraddling on this arc: use one fixed point strictly inside. The analogous conclusion at qⱼ₊₂ holds for Fⱼ₋₁ and Z.

Now suppose Mⱼ₊₃ occurs at v=uⱼ₊₃(t′). At each of qᵢ=qⱼ₋₁ and qᵢ=qⱼ₊₂ the arguments just given for u and v restrict i+2 and i+3, one each, to the two closed disks centered at qᵢ+u and qᵢ+v respectively, in some order. Choose
               h=e(60j+(t+t′)/2−90)    if t≥t′,
and the negative of that vector if t<t′. Then u·h,v·h≤0 and h lies within 30° of qⱼ₋₁ or qⱼ₊₂. At that center qᵢ, the points qᵢ+εh for small positive ε are strictly outside both disks and outside the original rim.

Even if extra exterior candidates are allowed, hue i+1 occurs on the right arc at qᵢ₋₁, and i+4 on the left arc at qᵢ₊₁. These arcs have points strictly nearer than one to qᵢ. But qᵢ+εh has distances greater than one to **both** qᵢ₋₁ and qᵢ₊₁ (the linear terms in the squares are nonnegative). This eliminates the extra candidates by nonstraddling. There is no color left, proving the assertion.

## 4. Good sectors

Call sector j good if some b=uⱼ(t), 0<t<60, has a true AⱼBⱼ contact. Otherwise call it defective. Every defective sector carries a middle mark somewhere. Otherwise take a closed angular strip in this sector starting in the initial Aⱼ interval and ending in the final Bⱼ interval. By compactness, sufficiently small positive radial excesses along the entire strip allow only Aⱼ and Bⱼ. The closed strip down to the original circle is covered by those two closed hues, and one can arrange the two short vertical sides to have only Aⱼ and only Bⱼ among these choices respectively, by the endpoint orders and closedness. Rectangle crossing gives a compact common continuum joining the bottom arc on the original rim to the top one at positive excess. This is a true contact somewhere on the bottom arc; no tameness of changes in the angular traces is needed.

## 5. Three consecutive sectors must be good

By §3 defects never occur in opposite sectors. If there are not three consecutive good sectors, the only remaining arrangement is three alternating defects. Rotate so j=0,2,4 are defective. All their neighboring sectors, being opposite defects, have **no** middle marks.

For any such j the opposite sector forces τⱼ₊₂≤τⱼ₊₅, since its available A and B ranges must cover the interval. If τⱼ₊₂<τⱼ, then in an open interval about τⱼ₊₂ (strictly interior by the early Aⱼ and this inequality) the next sector j+1 is entirely A: B there requires t≥τⱼ, and the middle is absent. This excludes Mⱼ throughout the interval by the neighboring A arc. Since after τⱼ₊₂ choice Aⱼ is impossible, one must have τⱼ₊₂=τⱼ₊₅ and the transition in j is from Aⱼ to Bⱼ across that angle, with no third exterior hue nearby. This gives a true contact by the rectangle argument of §4, a contradiction. Consequently τⱼ≤τⱼ₊₂. Reversing the same argument (previous sector entirely B beyond τⱼ₊₁) gives τⱼ₊₅≤τⱼ₊₁.

These cyclic inequalities give a common value L on even indices and H on odd ones, with L≤H. If L<H all three defective sectors must simultaneously carry M in L<t<H. An intervening sector cannot use A by its preceding neighbor, nor B by its next one, impossible. If L=H the rays form a [regular six-cycle, already excluded](regular-six-cycle-exclusion.md).

## 6. Three consecutive good sectors cannot occur

Take b in each good sector as above. Its equatorial rim about p has an inner through-arc of hue j, so no point unit from b in that hue is possible except along the radial line. Hence the circle Γ_b is covered by the opposite parity triple. Otherwise an open ball about a point of Γ_b would use only j,Aⱼ,Bⱼ, and a smaller ball at a nonradial point only Aⱼ,Bⱼ. This is impossible by the true contact at b and the [two-label ball argument](regular-six-cycle-pins.md) of §3 there. Indeed in any such ball meeting Γ_b, distances to the contact straddle one from some center in the ball: take unit circles at two distinct contact points sufficiently near b and perturb off an arc of the first avoiding the second. This excludes both hues.

For c supplied by either neighboring good sector, Γ_c is thus covered by j,Aⱼ,Bⱼ. At their transverse intersection w=b+c, hue j is absent in a neighborhood by the through-arc at b. Approach w along Γ_c from both sides of Γ_b; the only available hues are Aⱼ and Bⱼ. The resulting inside and outside choices put the true common continuum through b on the unit circle about w, by nonstraddling and passage to the limit. The conclusion also holds if these choices are the same hue. The two neighbors give distinct w, pinning the same nondegenerate continuum on two distinct circles, impossible.


## 7. A rigid three-hue cycle

We recall the unprojected proof of [the rigid hexagon test, §2](229375-2-switches.md) and note it works for a slight flex of the regular unit hexagon. Suppose six cyclic unit steps form such a hexagon, the vertices having open neighborhoods restricted to the same three hues. If there is a supported assignment abcabc with distinct a,b,c, then all six vertices have monochromatic neighborhoods in those hues.

For completeness put a graph on the supported hues at each vertex, joining a pair if every neighborhood contains a nondegenerate common continuum. The graph is connected. Otherwise a small disk meets only the supported hues and has no such continua across a partition into two nonempty groups. In that disk the intersection of the two closed unions has no nondegenerate continuum: a finite closed cover of a nondegenerate continuum by pair intersections would give a relatively open piece in one, hence a nondegenerate subcontinuum by boundary bumping. But that intersection separates genuine points of the two groups, impossible by rectangle crossing in a thin strip joining them.

At adjacent vertices the two graphs share no edge. A common continuum for two colors arbitrarily near one vertex forces the third color on the adjacent short unit arc about that vertex: if the third color is absent in a ball about a point of the arc, a sufficiently near common continuum has a point whose unit circle still meets the ball, contradicting the two-label ball argument of §6. If the same edge occurs at the neighboring vertex there are reciprocal third-color arcs with transverse unit contacts. Explicitly at vertices (0,0),(1,0) the two arcs contain e(t) and (1,0)−e(s) for all small t,s; distances from e(t) for fixed small nonzero t are below one at s=−t and above one at s=t. A singleton graph also excludes its hue from adjacent supports by openness of the resulting monochromatic neighborhood and density of the open hue there: a small translate of the unit edge would otherwise have both ends genuine in that hue.

Place the graphs on the same equilateral color triangle, viewed as a circle. Between any two proper supported assignments move each vertex's symbol continuously along its graph, staggering interior visits to triangle vertices. A constant path in a nonsingleton graph makes a short excursion along an incident edge and back. Thus adjacent symbols never coincide: their graph edges have disjoint interiors and any stationary singleton excludes its hue at its neighbors. The sum of positive oriented increments between successive symbols, measured in turns, is an integer and stays constant. At abcabc all increments are 1/3 or all 2/3. This extremal sum forces the same order in every proper supported assignment, in particular equal opposite hues.

Now vary opposite vertices independently to arbitrary sufficiently close genuine points, and join them by two nearby three-step unit paths. Fix the first step on each; the last two steps vary by transverse circle intersection, valid also for a sufficiently slight flex. All positions keep the original upper lists by closedness. A tiny common translation makes every vertex genuine, preserving the two endpoint hues, since the genuine set is dense open. Thus the two arbitrary choices must have equal hues. This proves the rigid assertion by density and the supported assignment. In a continuous family with the same three-hue neighborhood restriction, a given abcabc assignment therefore persists over a connected interval, being both relatively closed and open.

## 8. The through case

At every qᵢ there is now a through-arc of hue i+2 on the original rim. Take
            Pᵢ,ᵣ=qᵢ+uᵢ₊ᵣ(t),      0<t<60,     r=−3,−2,−1,0,1,2.
Record approaches from **inside** the unit circle about qᵢ for r=−2,−1,0,1, and from **outside** for the two end positions r=−3,2. Use these six lists for each i on simultaneous charts, together with the original rim lists. At adjacent r the recorded sets are disjoint by transversality, and likewise at Pᵢ,ᵣ and Pᵢ₊₁,ᵣ₋₁: their fixed difference is a unit vector transverse to the arcs for 0<t<60.

All six chosen sides are restricted to Hᵢ={i+1,i+3,i+4}. Here is the full table:
            
             r       name            candidates
            −3                       i+4
            −2        Zᵢ             i+1,i+3
            −1        Uᵢ             Hᵢ
             0        Vᵢ             Hᵢ
             1        Wᵢ             i+3,i+4
             2                       i+1 .

Indeed the four middle points are strictly outside the original rim. On the selected side, the attached arcs touching qᵢ exclude i−1,i. The through-arc at qᵢ excludes i+2 by transverse incidence. Also Zᵢ is strictly within one of qᵢ₋₁ and Wᵢ of qᵢ₊₁, giving the extra exclusions. At r=2 the point is strictly inside the original rim. The part of the original rim within one of it consists of angles 60i through 60i+120+t by the cosine rule. Only the i and i+1 arcs fit, and the exterior side of the circle about qᵢ excludes i. Reflection gives r=−3. All side exclusions hold in sufficiently small open half-neighborhoods; the three-hue restriction is uniform on compact angular subintervals.

On an early A chart, Wᵢ loses i+3 by the transverse arc at its summand uᵢ₊₁ and so carries i+4. Hence Vᵢ loses i+4 by Wᵢ and i+3 by Wᵢ₋₁, leaving i+1.

On a late M chart, Wᵢ and Zᵢ both carry i+3, since their summands uᵢ₊₁ and uᵢ₋₂ exclude i+4 and i+1 respectively. Now Uᵢ loses i+3 and i+4 by Zᵢ and Zᵢ₊₁ respectively, so carries i+1. Vᵢ then carries i+4 by Uᵢ,Wᵢ. Thus in the order of the table we have
                   i+4, i+3, i+1, i+4, i+3, i+1.

To use §7 over the compact interval between these two charts, flex the hexagon slightly. Center the radii at qᵢ. Set the four middle lengths to 1−ε and the other two to 1+s. For each consecutive pair of lengths a,b take the positive angle with cosine (a²+b²−1)/(2ab). Choose s so the six angles sum to a full turn. At unit lengths the angle derivative in either argument is −1/√3 in radians. The implicit function theorem therefore gives s=2ε+O(ε²). Start the first radius in its old direction and rotate this flexed polygon continuously with t. For sufficiently small positive ε every vertex has an open Hᵢ-only neighborhood throughout the compact interval by the strict sides and the uniform table. At its two ends it retains the indicated forced hues by closedness of the side traces (that is, taking limits from the selected sides). By §7 the late repeated triple persists to the early endpoint. Its Vᵢ hue is wrong. This excludes the through case.

This exhausts the two orders and finishes the theorem.
