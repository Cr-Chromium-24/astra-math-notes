# Variable effective pitch gives many complete concentric circles at moderate inner radius

This is a positive constructive result for complete circles, not a lower bound or whole-plane six-coloring. It improves the minimum-radius threshold of the earlier 186-circle slit construction from 10^9 to 3,500,000, and gives a tradeoff down to 50 circles with minimum radius 460 or 10 circles with minimum radius 25. All these are Borel and permit assigning two hues to the center (which is isolated). It does not resolve the remaining mixed-small/large six-radii lists where a connected cluster spans outside the previous bounded families. Counts of more than 186 are not claimed.

Credit: the pentagon stacks with a six-color palette derive from Pritikin's heptagonal construction, D. Pritikin, *All unit-distance graphs of order 6197 are 6-colorable*, J. Combin. Theory B 73 (1998), 159–163; see Axenovich, Choi, Lastrina, McKay, Smith, Stanton, Fig. 2 of https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf#page=7 and Parts, Section 2.3 of https://arxiv.org/abs/2010.12668 . The prior radial/projection slit manuscript https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/projection-slit-186.md proves 186 parallel lines and 186 circles at radii >=10^9 using a fixed pitch with forbidden-distance tolerance 10^-6. The new improvement is to retain a whole interval of safe straight-template row pitches and use the **exact effective tangential pitch of each polar chord** (rather than approximate a unit length in one fixed metric). This both provides a simple certified parameter tradeoff and substantially reduces the previous explicit thresholds. This note does not claim priority for the underlying pentagon pattern or projection slit count.

## 1. Main theorem and explicit values

For each row (m,A) below, any list of at most m distinct positive radii, every radius at least A, has a Borel proper 6-coloring of their entire concentric circles plus their center, with two prescribed distinct labels simultaneously assigned to that center.

    m     A
    10       25
    20       80
    30      170
    40      290
    50      460
    75     1150
    100    2500
    125    5400
    150   12500
    175   80000
    180  100000
    182  160000
    184  300000
    185  600000
    186 3500000

Moreover split any arbitrary finite radial list at successive gaps >1, and apply any of these rows separately to each qualifying cluster. Independent clusters have no unit edges by reverse triangle inequality and can reuse all six colors. The center is isolated. Earlier small/large six-circle constructions may be reused for separate clusters; this still does NOT cover a mixed cluster connecting small to very large radii with no >1 gap. The values A above are conservative chosen integers, not sharp thresholds.

## 2. Flat template correct at every pitch in an interval

Work with horizontal geometric lengths X,Z,R and a vertical **row coordinate** y (one row has height one in this coordinate). For each physical row pitch Y>0, map y to physical vertical coordinate Y*y. The flat pentagon P_Y in physical coordinates has vertices
    (R,0), (X-Z,0), (X+Z,Y/2), (X-Z,Y), (R,Y).
It is an uncut pentagon truncated by the vertical line x=R (not the earlier diagonal corner cuts). Let Q_Y be its reflection in x=X followed by translation (0,Y/2). Place P_Y+(0,jY) and Q_Y+(0,jY), translated by (2kX,kY/2); k,j integers. Give the P tiles labels 1,2,3 according to j-k mod3, and Q tiles the same residue order in labels 4,5,6. Equivalently these positions are defined once in row coordinates, with all vertical quantities divided by Y. The row-coordinate tile membership and assigned labels are independent of the physical pitch.

For R=0 the left/right sawtooth profiles of the two stacks exactly complement, so they tile the slab 2kX<=x<=2(k+1)X. Removing a vertical strip of width R at its two outer boundaries leaves the pentagon pattern above, provided R<X-Z. Thus every point outside the closed slits {x:dist(x,2X Z)<=R} is covered, where 2X Z here denotes 2X times the integers (not the scalar parameter Z). Shared surviving edges are allowed. In row coordinates tie-break by lexicographically least incident (slab index, orientation P/Q, row index); finitely many tiles are incident at a given point. Does not depend on Y. Translation in row coordinate by any multiple of 3 preserves the coloring, including tie-breaks, since it adds the same multiple to every incident row index.

For a pitch interval [Ylo,Yhi], it suffices to check diameter(P_Yhi)<1 and all distinct same-colored tile separations >1 at Ylo. For a fixed pair of row-coordinate points, squared physical distance is dx²+Y² dy², nondecreasing in Y. Thus maximum diameter is nondecreasing in Y, and minimum separation of any given tile pair is nondecreasing as well. These checks therefore guarantee properness at EVERY pitch in the whole interval, with exactly the same row-coordinate tile membership and labels.

The diameter check tests every pair of vertices of P_Yhi; convex polygon diameter attained by vertices. For same hue P tiles the only nontrivial separation checks at Ylo are adjacent slabs with vertical displacement ±3Ylo/2. Indeed in one slab tiles of the same hue differ by a nonzero multiple of three rows, giving vertical gap >=2Ylo>1. Slabs index difference at least two have horizontal gap >=3X-Z>1 (the actual slit cut only improves that). Adjacent slabs with the hue condition have relative vertical displacement (3/2+3j)Ylo for some integer j, by the half-row stagger. If its absolute value >=9Ylo/2 the vertical gap alone is >=7Ylo/2>1, otherwise only ±3Ylo/2 remain. The checker tests all vertices against all edges in both directions for P_Ylo and its (2X,±3Ylo/2) translates. Their horizontal extents are disjoint by 2X+R>X+Z. For disjoint convex polygons such vertex-segment tests are sufficient (the minimum of two disjoint segments can be attained with an endpoint even in the parallel case). Q uses the reflected versions of exactly the same tests; palettes of P and Q are disjoint. All distances are checked strictly by integer inequalities. Consequently for every Y in the entire interval, points of the same tile hue are never at Euclidean unit distance in the flat geometry at that pitch (and the within-tile distances are all <1, between distinct same-hue tiles all >1).

## 3. Exact chord identity in the annulus, with one integer wrap count

Take a cluster of at most m radii splitting at radial gaps >1. Its minimum a>=A and maximum <=a+m-1. Choose one positive integer n with
    2pi(a+m-1)/(3Yhi) <= n <= 2pi*a(1-1/(6a^2))/(3Ylo).
Existence for each row of the table is checked below. Set omega=2pi/(3n) radians per unit row. In the flat row-coordinate partial template color each polar point (r,theta) by the label at (r+sigma, theta/omega), for one common horizontal shift sigma to be chosen. This assignment is well-defined around a full circle, because theta->theta+2pi changes row coordinate by 3n and the **row-coordinate** coloring has exactly that period, including ties.

For each chosen radius r, the allowed shift mod 2X excludes a closed arc of length 2R (so that no slit meets that radius line). The union of these excluded arcs for at most m radii has measure <=2mR<2X, by the checked row geometry. Choose sigma off the union. Every angular point on each circle lies in a surviving tile, including boundary points if any.

Suppose two points of these circles really are at Euclidean unit distance. Choose their difference of angle lifts t with 0<=t<=pi in absolute value. The squared Euclidean distance is
    (r-s)^2 + 4rs sin^2(t/2) = 1.
If t=0, horizontal separation is exactly one, and the flat row-coordinate difference y is zero for the corresponding angular lifts; for ANY pitch in the safe interval the flat distance would be exactly one, so different labels by §2. Otherwise sin(t/2)<=1/(2a), and sin u>=2u/pi on [0,pi/2] implies t<=pi/(2a)<2/a. The bound sin u>=u-u³/6 gives
    1-1/(6a²) <= 2 sin(t/2)/t <= 1.
Define the effective pitch of this particular chord
    Y_eff = sqrt(rs) omega [2 sin(t/2)/t].
By r,s in [a,a+m-1] and the inequalities for integer n, we obtain
    Ylo <= a omega(1-1/(6a²)) <= Y_eff <= (a+m-1)omega <= Yhi.
In the flat template at pitch Y_eff, the two row-coordinate lifted points have EXACT squared distance
    (r-s)^2 + (Y_eff*t/omega)^2
      = (r-s)^2 + 4rs sin²(t/2) = 1.
Their colors are the same as assigned in the annular template, since the membership/tie rule is independent of pitch. By §2 they must differ. Angular lift choices are harmless because adding 2pi changes the row by 3n, preserving the same hue. This is an exact metric identity for each actual unit chord; no approximate unit-distance equivalence or small-error forbidden-distance tolerance is asserted or needed. The sine estimate is used solely to guarantee that the exact effective pitch belongs to the preverified interval.

The assignment is Borel (composition of a Borel polar angle representative with the Borel countable-tile selection); there is no issue at the angle branch cut because periodicity was checked. Every cluster is fully colored, so separated clusters can reuse all palettes. Since every A in the result exceeds 1, center has no unit edge and can receive any two prescribed hues. Ordinary color assignments to points on all circles are pointwise; this also gives the angularly measurable models.

## 4. Exact geometric values, pitch interval certificate and replay

The input data below use integer coordinates in units 10^-6, with columns m, X, Z, R, Ylo, Yhi, A; divide only the five lengths by 10^6. These are the full numerical witnesses (copied into the companion):
    10    869500 90000 86800 500100 720000 25
    20    907000 86500 45300 500500 631500 80
    30    910000 74500 30300 500500 592900 170
    40    912000 68500 22770 500200 571200 290
    50    913500 64500 18250 500200 556500 460
    75    916500 59000 12200 500400 534100 1150
    100   918500 56000 9170 500400 521200 2500
    125   920000 54000 7350 500100 512100 5400
    150   921000 52500 6130 500100 506180 12500
    175   921500 51500 5260 501000 502100 80000
    180   921910 51330 5121 500040 500960 100000
    182   921960 51260 5065 500050 500660 160000
    184   922020 51190 5010 500025 500340 300000
    185   922050 51150 4984 500010 500180 600000
    186   922060 51130 4957 500055 500085 3500000

The exact integer checker doubles the input units to U=2,000,000 so Y/2, 3Y/2 and all vertices, even with odd input Y, are integers. It checks shape conditions (in particular R*m<X), same-color gap conditions, all vertex pairs of the high-pitch pentagon and the two low-pitch adjacent-slab vertex/segment tests. For point p and segment [a,b], use dot u·v and u² denominator for whether projection is internal, and in the internal case test cross(u,v)^2>U²|u|²; endpoint cases use integer squared distance >U². This checks exact strict same-hue separation.

The interval for integer n in §3 has length
    (2pi/3) [ a(1/Ylo-1/Yhi) - (m-1)/Yhi - 1/(6a Ylo) ].
The bracket is increasing for a>0 because Ylo<Yhi: its first linear coefficient is positive and its negative inverse-a term increases. Thus suffice to verify it at a=A. Use pi>333/106, check strictly that this bracket is positive and the lower bound on interval length exceeds 1. An interval of length >1 contains an integer; its lower endpoint is positive so n>0. No floating computation of n needed to prove existence. In doubled-unit integer notation L=U*Ylo, H=U*Yhi, the bracket at A is exactly
    U[(6A²-1)H - 6A(A+m-1)L] / (6 A L H).
The checker compares 666 times numerator to 318 times denominator with strict inequality. All proof comparisons are in BigInt. The replay also prints decimal lower-gap diagnostics using Number merely after the proofs have passed; those display decimals are not used in any proof assertion.

The exact companion [verify-radial-pitch-slits.js](verify-radial-pitch-slits.js) was run on all 15 rows successfully. Displayed lower-gap bounds in listed order are approximately 5.77, 6.42, 8.42, 7.93, 10.44, 13.52, 19.76, 22.80, 12.29, 6.88, 20.84, 59.32, 25.08, 83.73, 104.60 (each certified >1). Parameter search was exploratory only; the finite input and exact checker suffice for the full theorem. The last row lowers the older sufficient radius 10^9 for 186 circles by a factor greater than 285, while intermediate rows cover many radii at far more moderate inner radius. The old 186-parallel-line upper count remains unchanged. Nothing is claimed about exceeding 186, about phase obstructions with tiny radii, or about full-plane colorability.

---

# The integer 186 limit of the fixed complementary vertical-slit architecture

This is a sharp **template-class** upper bound for the projection-width translation guarantee, not a chromatic lower bound on 187 circles or lines. It explains why merely altering pentagon nose profiles, even to arbitrary curved profiles, cannot guarantee a 187th radial line by the same single fixed-template translation argument. Prior Pritikin and earlier slit-template references are those in the variable-effective-pitch result above.

## 1. Explicitly delimited class

Fix horizontal half-slab width X>0, removed half-slit width R>0, vertical row pitch Y>0. Permit an arbitrary row boundary profile f on [0,Y] (no piecewise linearity required), with a nonempty right extent ≥R, and take tile P to consist of all points (x,y), 0<=y<=Y, R<=x<=f(y). The second tile Q is its reflection in x=X followed by vertical shift Y/2. Copy both stacks into slab k by (2kX,kY/2), each stack repeated each Y vertically; use respective disjoint three-color palettes and hue residues j-k mod3 at P and Q as in the existing slit construction. To tile exactly outside just the vertical slits by complementary profiles, impose
    f(y)+f(y+Y/2)=2X   (periodic y, 0<=y<Y/2),
with boundary values interpreted as limits where necessary. One may initially take closed tiles and a pointwise periodic profile continuous at the seams; the argument uses only pointwise upper bounds and complementarity in the row interior, so endpoint limits give the same conclusions. It does not require symmetry about the row midpoint. We examine the proof class that certifies same-color properness by **diameter of each tile at most one and separation of every distinct same-color tile at least one**, allowing equality only at discarded boundaries if desired. Relaxing the strict certification inequalities to weak ones only strengthens the cap. No claim that every conceivable proper coloring with different kinds of overlap must satisfy these stronger pair-of-tiles separation conditions.

Within this class, 1/2<=Y<=1 is necessary: P contains its full left vertical edge from (R,0) to (R,Y), which has length Y, and its nearest same-hue vertically stacked copy has gap 2Y between these edges. If endpoints are omitted, take their limiting distances.

## 2. Necessary envelope conditions for any profile

For 0<=z<=Y/2, write
    a(z)=sqrt(1-(Y-z)^2),
    b(z)=sqrt(1-(Y/2+z)^2).
Both are nonnegative since 1/2<=Y<=1. At height y in the left tile P, the rightmost point (f(y),y) must be within distance <=1 of whichever of (R,0),(R,Y) is farther vertically. Hence
    f(y) <= R + sqrt(1-max(y,Y-y)^2).
Also the same-hue copy in a neighboring slab on the right occurs at horizontal displacement 2X and one of the nearest vertical displacements +3Y/2 or -3Y/2. Compare the rightmost point of P to the nearest endpoint vertically of the left edge of these right-hand copies. Their horizontal coordinate is 2X+R. If one is within vertical distance less than one, separation >=1 requires
    f(y) <= 2X+R - sqrt(1-(Y/2+min(y,Y-y))^2).
The sign of the square-root term is justified by the nonoverlapping horizontal slab extents (f(y)<=2X-R under exact vertical slits, or at least f(y)<=2X). If vertical separation equals one the upper bound is automatically the horizontal extent bound; using limits yields the same displayed inequality. These bounds depend on min(y,Y-y), not on any symmetry of f. Specifically, at the two heights z and z+Y/2 they give
    f(z)         <= R+a(z),       f(z)         <= 2X+R-b(z),
    f(z+Y/2)     <= R+b(z),       f(z+Y/2)     <= 2X+R-a(z).
This follows at z+Y/2 since max(y,Y-y)=z+Y/2 and min(y,Y-y)=Y/2-z. Combining f(z)+f(z+Y/2)=2X first with both diameter bounds and then with both cross-tile bounds gives
    2X <= 2R+a(z)+b(z),
    2X >= a(z)+b(z)-2R.
Equivalently the interval of all sums a+b lies inside [2X-2R,2X+2R]. The function a+b is symmetric about z=Y/4 and concave (each square-root function sqrt(1-t²) concave for 0<=t<=1, including its continuous endpoint). Its minimum is at z=0 or Y/2, maximum at Y/4. Put
    s_min(Y)=sqrt(1-Y²)+sqrt(1-Y²/4),
    s_max(Y)=2 sqrt(1-9Y²/16).
Consequently
    R >= (s_max-s_min)/4,          X <= R+s_min/2.
Since s_max>s_min for every Y in [1/2,1] (strict concavity on the positive-length symmetric interval), division yields
    X/R <= (s_max+s_min)/(s_max-s_min).
This argument is insensitive to arbitrary nonlinear boundary choices within the stated complementary slab geometry. It is a necessary geometric bound, not merely a pentagon numerical search.

## 3. Maximum ratio over all allowed pitches

Set u=Y², c=9/16, b=1/4. Then
    F(u)=s_min(Y)/s_max(Y)
        = 1/2 [ sqrt((1-u)/(1-cu)) + sqrt((1-bu)/(1-cu)) ].
For 1/4<=u<1 the two derivatives before the outer factor 1/2 are respectively
    (c-1)/(2 (1-cu)^(3/2) sqrt(1-u)),
    (c-b)/(2 (1-cu)^(3/2) sqrt(1-bu)).
The first is negative with magnitude numerator 7/16; the second positive with numerator 5/16. The negative term's square-root denominator is no larger than the positive term's. Hence F is strictly decreasing, and the claim at u=1 follows by continuity (not differentiating the singular endpoint). Since (1+F)/(1-F) increases in F on 0<F<1, the displayed upper bound for X/R is maximized at Y=1/2. At that pitch
    s_max=sqrt(55)/4, s_min=(2 sqrt(3)+sqrt(15))/4.
The ratio cap is approximately 186.4824416 and is strictly less than 187. Precisely it suffices to verify F(1/4)<93/94, because (1+93/94)/(1-93/94)=187. Squaring positive quantities gives
    94²(27+12 sqrt(5)) < 55*93²
    iff 106032 sqrt(5) < 237123.
Both sides positive and 237123² > 5*106032² by exact integer arithmetic. This removes any reliance on rounded decimal values.

## 4. Correct interpretation for radial/cylindrical coverings

For a particular fixed slit template, the usual total-projection interval avoidance guarantee for m prescribed horizontal coordinates (or radial values in the angular unrolling) requires mR<X: the forbidden shift intervals in a period 2X each have length 2R. The cap just proved forces m<=186 in this entire complementary-slab certification class, even with curved profiles, not merely the specific pentagons. In fact even without the union-bound proof, for any single fixed such slit pattern, if mR>=X one can choose m horizontal residues spaced 2X/m apart, whose forbidden closed shift intervals cover the entire period. Thus no single fixed valid template can have a **uniform translation-only slit avoidance guarantee** for arbitrary lists of 187 radial residues. These residues can be represented by positive radii of arbitrarily large inner radius. In the usual small-slit geometries with X about .92 these choices may be taken within one cluster of span <2X; clustering is not needed for the unconditional fixed-template residue statement. Do not infer a general obstruction to multi-template or more general radial constructions.

The 186 integer count is attained by a verified member of the original pentagon-slit class (the earlier projection-slit 186 theorem and the improved-pitch table). Thus 186 is sharp for the guaranteed count obtained by this architecture and allowed translation-only slit occupancy, not sharp for the true chromatic question. The argument does NOT exclude choosing among several geometries depending on the radii, more general row offsets or inter-slab noncomplementary shapes, constructions coloring parts of the slits, angular-dependent slit avoidance, or unrelated sector/corridor methods. In particular it does not yield any 187-circle non-six-colorability claim. It is useful as a design limitation: further large-radius threshold gains within the 186 count are compatible with the variable-pitch method, but extending count uniformly requires a genuinely different architectural trick or a multi-template covering argument, not arbitrary changes to the single sawtooth curve alone.

*AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.*
