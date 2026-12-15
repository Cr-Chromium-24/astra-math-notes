# 4. An open binary wall excludes a short two-high sector

Part of [Equal four-label edges](equal-four-edges.md). We use the [closed wall tests](equal-four-2-entry.md) and [angular sectors](equal-four-3-sectors.md).

Take x=0 with high neighbors at 0°,a, 0<a<60°, and A=12 the diagonal on the high switches' facing sides. Assume **there is no A interval on (a,360°)**, whether or not A fills every point of [0,a]. We prove a contradiction. Thus Part 3 §5 forces a cell at any high-edge endpoint, and in fact this no-return case is excluded even in the presence of cells elsewhere on the row.

## 1. Three states on a long interval

On I=(a,360°) the closed states are P, the closure of the interiors of the B locus, and K,M the outsider traces in the closure sense from outside P. They cover I (all closures relative to I). Near both ends of I there is only P, with exact pair B, by clean switching. There are no high sites in I by Part 3 §1. Thus there is no triple membership. Each P point has robust 34 by the accumulating intervals.

No two 60°-separated positions in I are in the same two-state intersection. For K,M this was shown in Part 2 §2 using only low sites. For P and one outsider, both sites would have the same robust triple: an intersection with the outsider trace from outside P is a boundary of P, so Part 3 §3 applies. The horizontal antipode of y has neither diagonal and cannot be such a boundary.

Moreover, a K,M double membership rules out either 60° neighbor being in any open portion covered by the two outsiders and low throughout. Indeed the neighbor cannot have both, and a single available outsider would have a through-arc, contrary to the transverse incidence.

There is an η>0 for which the closed interval
                            
                     [180°−η,180°+a+η]                       (1)

lies in such an open portion. The polar thresholds at x coincide at a since all four labels occur at z. Thus the antipodal open interval to A cannot carry even one label of B. At its two ends neither diagonal occurs, by the antipode test in Part 3 §1 applied to y and z respectively. The A state does not return by hypothesis.

## 2. A lifted wall from one terminal to the other

Take δ>0 so small that α=a+δ and β=360°−δ are in the P-only end portions and δ<η. Choose fine grids in [α,β] of mesh 60°/N with generic starting angle, keeping the first and last grid positions α_N,β_N. All state memberships at those grid points are locally constant; finitely many dense open conditions suffice. Assign any available state to each point, coded cyclically P,K,M modulo three. Lift along the interval to integers b_j with increments in {−1,0,1}. Assignments at spacing 60° differ by transverse incidence. Consequently the differences D_j=b_{j+N}−b_j are never multiples of three.

A jump across a multiple of three would require the exchange of two states in a single grid step at both sites. Along any sequence of arbitrarily fine grids this would give two 60°-separated limiting sites in the same two-state intersection, excluded in §1. Thus on all sufficiently fine grids the D_j lie in one chamber {3L+1,3L+2}. Reverse the lift sign if necessary to give D_j≥1.

Linearly interpolate b in angles. In the trapezoid
                      
               α_N≤s≤t≤β_N,       0≤t−s≤120°
               
take the polygonal level
                       
                       b(t)−b(s)=3/2 .
                       
The lower edge t=s has level value 0, the upper t−s=120° has at least 2. All vertices in a triangulation by the grid lines and grid diagonals have integral values. Thus there is an arc of the level from s=α_N to t=β_N: the number of crossings on each such end edge is odd and the level has no vertices at triangulation vertices. Take a Hausdorff limit of one such arc per mesh, also passing to limits of the two chosen ends. In each limiting pair (s,t) the two state memberships jointly include P,K,M: otherwise the two interpolands would eventually use only a single common closed unit edge modulo three, impossible at difference 3/2. Here and below an angular parameter also denotes its unit vector when added in the plane.

In particular 0<t−s≤120°. Its planar image Y=s+t has lifted bearing φ=(s+t)/2 and radius 2cos((t−s)/2) between 1 and some R<2 by compactness. Write W for the compact connected set of these images.

At the first endpoint s=α, t has both outsiders and t≤a+δ+120°. Hence t<120°, since otherwise t+60° is in (1). At the last endpoint t=β, s has both outsiders and s≥240°−δ. Thus s>240°+a by (1) at s−60°. The two endpoint bearings l,u satisfy
                      
            l<(a+δ+120°)/2,       u>(360°−δ+240°+a)/2.
            
To ensure a strict span above 240° one uses the margins in (1): in fact t<120°−η at the first end and s>240°+a+η at the last. Thus u−l>240°+η−δ>240°. The lifted bearings belong to an interval shorter than 360°.

For any l≤v<w≤u there is a compact connected part of W in the closed angular sector [v,w] joining the two bounding rays. This follows by traversing each approximating level arc between successive last and first crossings, taking limits (or approximating v,w from inside first). We need no claim that W is an embedded arc.

## 3. The binary shadow

Every Y=s+t in W carries 1 or 2. Any other supported hue of Y occurs at a source s or t having two states.

For the latter assertion, a single-state source carries its state's labels on a through-arc, so those labels are excluded at Y by transverse unit incidence. The states collectively supply 3,4,k,m.

If s∈P∩K and t∈M, Γ_s is covered by 1,2,m by complementary coverage at its robust triple. Absence of 1,2 at Y would give a through-arc of m, impossible against t. This handles all cases with a P/outsider switch by symmetry.

Otherwise s carries both outsiders and t is P. If 1,2 are absent at Y, approximate t by interiors t′ of the 34 arcs. At s+t′ the hues 3,4 are excluded by transverse incidence, leaving only k,m. Neither could be singleton against s. This gives a robust km edge at s+t′ by local graph connectedness. Its unit circle near s would then have to carry a central label throughout. At most one is possible there, impossible against the transverse unit witness x. This proves the shadow.

## 4. A protected subarc

Call a bearing protected if it lies strictly between l+60° and u−60°. For Y∈W at a protected bearing, on either angular side there is a connected part of W from its ray to a ray more than 60° away but less than 180° away on that side. The first end is strictly closer than one to Y by the radial width; the other end strictly farther since the radii are at least one. Each part stays in its own closed angular sector.

No protected Y can have a robust 12 edge. If it did, take a nondegenerate compact common continuum sufficiently close to Y so both strict comparisons persist on the ends of both parts. At each point of W distances to the continuum are all at most one or all at least one, by the shadow and nonstraddling. The two closed tests must agree somewhere on each connected part, away from the shared ray by radial width. The continuum would belong to two distinct unit circles.

Call any point of W carrying both 1,2 a double. A protected double Y has a distinct double unit neighbor on each of the two parts, since a sufficiently thin closed band about unit distance on each contains a connected crossing between its two boundary distances. If there were no double at unit distance, a thin enough band by compactness would have none; then its crossing would be monochromatic, contradicting nonstraddling against Y. For the crossing assertion, if no component of the compact band part met both boundary levels, equality of compact components and quasicomponents would give a clopen partition separating the two levels. Adjoin the parts below and above, contradicting connectedness. The neighbors are on opposite angular sides off the shared ray. More generally we call a point protected whenever such crossings in the wall lie on opposite angular sides, with one end on the point's ray and one end strictly farther than one, in an overall lifted interval shorter than 360°. The proofs just given use only these properties.

Now the protected interval has length greater than 120°. Choose a closed subinterval of it of length strictly between 120° and 180°. A connected crossing between its endpoint rays contains a double; otherwise it is monochromatic with diameter greater than one. From that double, at least one side in this same interval is longer than 60°, so the preceding neighbor argument gives a second protected double at unit distance. Both lack the robust 12 edge, so by the missing-edge conclusion of Part 2 §1 one of the two is low.

For that low protected double Y, the support cannot be just 1,2 since their edge is absent. Thus the list is 12c. By the shadow one of the two original sources, say s, has a switch and supports c. This source is not double: it is low and already has at least two labels outside 1,2. On the circle of every double unit neighbor Z of Y, near Y the hue c is compulsory: 1,2 alone would require a singleton by local absence of the robust edge, impossible against Z. Thus c is through there. Since s is a unit witness of c at Y, it must be collinear with Y,Z. It cannot equal Z, so necessarily Z=2Y−s. This contradicts the two different neighbors above and proves the open-wall obstruction.
