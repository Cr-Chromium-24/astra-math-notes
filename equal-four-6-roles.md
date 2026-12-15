# 6. Sparse incidences have opposite radial roles

Part of [Equal four-label edges](equal-four-edges.md). Use [the sector notation](equal-four-3-sectors.md) and Parts 4–5. An i×j cell counts i low ends of one type and j of its complementary type on a given dual pole circle. Call a cell sparse when one count is one. Write h for the number of high neighbors of its center, not for a triple's degree.

**Claim.** In any 2×1 cell the two repeated endpoints have opposite radial roles for each member of their shared primary pair. A 1×1 is impossible when h=0 or h=2. We give the charts needed later, including the short-sector count *before* excluding that sector.

## 1. No high neighbors

Suppose h=0 and there is a sparse cell. If a class is missing, one diagonal P has all ends in one class. There are exactly two ends, both partnered, on its one short interval [0,b]. Its opposite class must have exactly one endpoint u by sparsity. This is impossible by Part 2 §2. Namely on (b,360) use the three states of the other diagonal and the two outsiders with only u meeting the extreme ranks. The sign of comparison at spacing 60 on (b,300) is locally constant off u−60,u by the no-swap comparison. No constant piece exceeds 120 since four successive generic values cannot be strictly monotone in three ranks. The total length exceeds 240, so both cuts are internal and 180≤u≤180+b, violating the antipode exclusion.

Thus all four classes occur, with at most seven endpoints by sparsity and the partner bound. Two arcs cannot suffice by the strict length bounds and the gap bounds. So there are three, four ends for one diagonal and two for the other. The multiplicities are 2+2 and 1+1. This excludes 1×1.

Put the single arc at [0,b]. One repeated arc lies in (b,180) and one in (180+b,360) by the antipode exclusion and the gap bound: putting both on the same side leaves a gap of length ≥180. Each repeated arc switches its outsider, by Part 3 §4: any two gaps together with the intervening arc exceed 120 because the omitted gap is at most 120 and the other two arcs each shorter than 60. A double outsider in a gap has its 60-neighbors in the immediately adjacent arcs. Otherwise it meets an open gap after one shift, skips an arc with both adjacent gaps, or has both shifted points on one short arc. The gap portions within 60 minus the intervening arc length of its endpoints are therefore constant, and points on these portions can be chosen 60 apart. This gives the switch. Thus the two repetitions of a given class are on the opposite sides just identified. For a singleton triple q from the single arc, the repeated pair has opposite rays on Γ_q through the pole by the complementary coverage and split at that pole. Their projections on the two repeated radii have reversed signs, proving the role claim.

In fact the direction from q to the pole lies strictly between the directions to its other two poles on their shorter arc. To see this, write the repeated arcs as [r₋,r₊],[l₋,l₊] and put g=l₋−r₊. The span l₊−r₋ exceeds 60, since the remaining two gaps and the single arc total less than 300. Thus g≥60 by the unit spacing test. Equality would force opposite exteriors at the two confronting endpoints. For each of these endpoints v, with the other w, Part 3 §4 forces a complementary partner of direction v−w on the original rim. But the two required directions are antipodal, impossible on the single short arc. Thus g>60. The exterior colors on this gap's ends differ, so both repeated arcs have the same start color and the same end color. The two partners of q are therefore the two starts or the two ends. Their positive separation in that order is g plus a repeated arc length, strictly below 180. This arc contains [180,180+b] in its interior, and in particular −q. The pole directions from q are −q and the two partner radii, as claimed. We call this the **middle** case.

## 2. One high neighbor

Let y=e₀ be the only high neighbor. Each diagonal must occur in at least two nondegenerate interval components, by Part 5. Starting from the one incident to y, this supplies at least three distinct low endpoints per diagonal. Both diagonals have a low endpoint participating in a complementary pair by Part 4. For any nonempty complementary pair of classes (A+k,B+m or A+m,B+k), each class has at most two sites, by the partial-pole bound with x fixed. Since each diagonal has at least three low ends, neither can have just one class; both outsiders occur for each. Thus every low endpoint is partnered, and the bound of two per class applies throughout. In particular there can be only two arcs per diagonal, with three low ends in the multiplicities 2 and 1. Open gaps are covered by the outsiders. There are no extra primary boundary points since the primary states are closures of interval interiors.

Both arcs abutting y have positive lengths <60°. A gap has length ≤120° by the binary outsider comparison. Therefore the gap at 180° must have an active arc approaching it from (60°,180°) and one from (180°,300°). Neither can be an arc abutting y. Thus the two remaining arcs lie on the respective sides. The upper cannot have A while the lower has B: the polar thresholds would force the intervening gap to be at least 180°. Consequently the order in degrees is
                           
                A₀=[0,a],  B₁=[e,f],  A₂=[180+c,180+d],
                B₃=[360−b,360].
                
In fact 60<e<f<180 and 0<c<d<120. An interior 60°-anchor is barred by y. For e=60 the endpoint is on B starting at e, with y 60° before it. The external antipode test of Part 3 §4 would require an A partner at 120°, not possible in this layout. The case d=120 is the reflection. The projective threshold also gives
                            
                         max(a,d) ≤ min(e,180−b).

Think of H=B₃∪A₀ as a single cluster around zero, and U=B₁,V=A₂ as the two ordinary clusters around 120°,240°. Each cluster is shorter than 120 and the spans of each cluster with its adjacent gaps are 180+e−d, 180+c−a and 360−b−f, all >120. Thus both ordinary clusters switch exterior colors by Part 3 §4. A repeated class has one end on the high cluster and the other on an ordinary cluster on the opposite open semicircle. The required opposite roles follow from Part 3 §1.

## 3. Two high neighbors: the short sector

Put the high neighbors at 0°,a in the coordinates of Part 3 §1. The case a=60 is already excluded. If 0<a<60 we show that the **only** cell is a 2×2. Its A class consists of the two ends of a single lower arc; its B class has one member in each open semicircle. In particular the sparse assertions are vacuous here.

There is an A arc in the lower sector. Otherwise Part 4 applies on (a,360): its proof there requires only B at the two ends, absence of A on this open interval, and the enlarged antipodal gap [180,180+a]. The latter follows from thresholds and the antipode tests at the two ends, regardless of any holes of A above.

The B arc immediately after a terminates no later than 60, since the 0° high witness prohibits a B through-arc there. Likewise the last B arc begins no earlier than 300+a, by the high witness at a. There must be additional B arcs above 60 and below 300+a on the respective sides of the lower A sector: otherwise one of the gaps to that sector is longer than 120. Thus B has at least four arcs and at least six low endpoints. Here different maximal primary intervals of one pair have distinct ends, and intervals of different pairs can meet only at the two high switches.

Some complementary low endpoints exist by Parts 3–4. Opposite nonempty classes each have size at most two by the pole bound, so A cannot have both endpoint classes (there are at least six B endpoints). Write k for its only exterior color, m for the other. A has at most two low endpoints and therefore exactly two arcs:
                      
                       [0,a],    [180+c,180+d],    0<c<d<a.

Use p,p′ for the latter endpoints, respectively, both of type A+k. At most two B+m endpoints exist. At least one lies in each of
                   
                    I=(a,180+c),       II=(180+d,360).

Indeed on I without such a point the three states B,k,m ordered in this way admit just consecutive intersections, using the outsider traces from outside B as in the wall argument. The comparison sign at shift 60 is constant by the no-swap proof, and positive since B is first on I. The final state is k by the true k exit of the partnered endpoint p. This is impossible on an interval longer than 120: two successive positive shifts ending at a middle state cannot occur in three ranks. Reflect for II. Write q∈(a,180), r∈(180+a,360) for the two B+m endpoints.

## 4. Two high neighbors: the long sector

Normalize the directions of the high neighbors as 0°,a now with 60<a<180. Let A be the primary between the high switches on their shorter angular span, B the other. The A sectors are [0,a] and [180,180+a], with the other sectors reserved for B. Upper A must have at least two arcs since a>60 and both ends are active. The A endpoints include both exterior colors. Indeed if homogeneous, exactly two low ends are possible because some complementary pair exists. That would give just the two upper intervals, with a single intervening gap of length at least 60 by the spacing comparison (otherwise two interior A points are unit apart). Equal exteriors would make the gap at most 60 by the binary comparison, and equality puts identical robust triples at unit distance.

It follows that every B endpoint is partnered; there are at most four and at most three B arcs. A must also have an interval in the lower sector. Otherwise either the upper or lower B sector has just one arc incident to its high switch. If upper, its extent ends strictly before a+60, whereas the first lower B occurs strictly after 180+a. If lower, its extent starts strictly after 300 while the last upper B is strictly before 180. Either would leave a gap longer than 120.

Consequently A has at least three arcs and at least four low endpoints. If B has both classes, then A has exactly three arcs, one lower and two upper, each class with two endpoints. The two upper low ends have opposite exterior colors: the gap between them is ≥60 by the spacing comparison, so use the binary comparison or at equality the same-triple veto. Thus for each A class its two points are on opposite semicircles. In any 2×1 cell the repeated class must in this case be on A. A cell 1×1 is impossible.

If B is homogeneous it has just one upper arc and one lower arc, each incident to a high switch, its two low ends forming one class. In any 2×1 cell the repeated class is now on B, again with one point on each semicircle. A cell 1×1 is again impossible. This proves the claim.

## 5. The angular meaning

Translate a pole to zero and write the singleton as q, its two partners as p,p′. Their opposite radial roles are determined by the projections of the opposite rays through the pole on Γ_q onto p,p′. Thus det(q,p) and det(q,p′) have opposite signs; neither is zero, and p,p′ are not antipodal by Part 1 §4 at q. Equivalently the shorter arc between p,p′ contains q or −q strictly. At q the directions to its poles are −q,p,p′. In particular the specific pole carrying this 2×1 cell cannot lie in an extreme direction as seen from its singleton q: the line from q to this pole separates the other two pole directions strictly.
