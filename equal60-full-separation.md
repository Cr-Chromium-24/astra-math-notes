# Uniform two-separation of simple equal-60 full sites in regular six-hue maps

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This strengthens the preceding equal-angle rim-switch distance theorem: TWO simple full sites with six positive limiting 60° sectors cannot be at ANY distinct separation strictly below two. One of the sites being equal-angle is not enough for this new conclusion. No assertion about arbitrary semialgebraic maps without such sites, arbitrary measurable colorings, or the full Hadwiger–Nelson problem.

## 1. Setting and inherited lemmas

Use exactly the locally finite Jordan semialgebraic map setting, disjoint open hue regions U_i with proper dense-open union, closure supports F_i=cl U_i, and simple equal-angle full-site definition in 'equal-angle-full-rim-switch-distance.md'. In particular a full site supports all six hues and the site's whole unit circle lies in the boundary. The local hue regions incident at a point are finite and connected individually; all true rim vertices in a bounded circle are finite. We use the earlier fixed incident-sign uniqueness: if unit-separated points x,z both support hue h, then all connected h-regions incident at x lie on the SAME strict side of S(z,1). Its connected-region proof and the closure-to-open rule do not assign arbitrary boundary labels.

From the preceding equal-angle theorem, if p is simple equal-angle and q is any other full site with 0<|q-p|<2, then their distance is 1 or sqrt(3). At each of the two transverse crossings of S(p,1) and S(q,1), both of the actual inside/outside rim labels must switch. The simultaneous-switch positions for an equal-angle full site lie in a single regular six-orbit, from the monotone radial bit theorem. This manuscript eliminates the two remaining distances when q is ALSO simple equal-angle.

## 2. Six endpoint phase types, independent of all intermediate arc lengths

For any equal-angle full center whose limiting sector centers have angles theta_0+j*pi/3, initially label those six limiting sectors j modulo six. On a generic open bin theta between theta_0+j*pi/3 and theta_0+(j+1)*pi/3, the inherited theorem gives actual rim labels
    inside a(theta)=j+epsilon(alpha),
    outside b(theta)=j+3+eta(alpha),
where alpha is the open-bin angular offset, epsilon is a nondecreasing bit and eta is a nonincreasing bit, shared across all six bins. They are piecewise constant. Either each is constant or makes its single monotone transition in the open bin.

If the simultaneous-switch orbit exists, normalize its six angles B_j in counterclockwise order. Relabel the six hues so the inside label on the open arc B_j to B_(j+1) is j. This relabeling is possible: if epsilon is constant, the inside label switches exactly at every original bin boundary; if epsilon increases once, the inside label switches only at that interior threshold in each of the six bins, with no change across original bin boundaries. No exact radial shape is assumed.

Consequently the two hues seen just BEFORE B_j on the adjacent inside/outside rim sides and the two just AFTER have the form
    before: [j-1, j+2+u],
    after:  [j,   j+3+v],                         (2.1)
all labels mod six. These are actual open-side labels arbitrarily close to each short rim arc, not colors assigned to any boundary point.

There are six possible endpoint phase states (u,v):

* SPECIAL switch orbit: epsilon=e is constant (e=0 or 1), the switches B_j are original bin boundaries. Write eta just at end/start of each bin as a,b respectively. Monotonicity means a<=b, both bits. Before/after outside labels originally (j+2)+a and (j+3)+b. The normalized label is original label minus e, giving u=a-e,v=b-e. Thus the five distinct possible states are
    (-1,-1),(-1,0),(0,0),(0,1),(1,1).
* GENERIC switch orbit: epsilon makes an upward switch at some interior alpha. Both labels switch there only if eta makes its downward switch at exactly the same alpha. Near that switch, for original bin k, labels before [k,k+4], after [k+1,k+3]. Normalize inside after to j, so original k=j-1 up to the common cyclic relabeling. Thus the before pair is [j-1,j+3], after [j,j+2], i.e. state (1,-1).

This list exhausts the endpoint configurations. The length of the open-bin threshold, and any additional nonswitch vertices, play no role. The plus/counterclockwise orientation is the same physical orientation for both centers. Their normalized hue names are independent; a relative permutation pi maps q's normalized labels to p's normalized labels.

## 3. Exact half-arc unit conflict rule

Suppose rim endpoint A on S(p,1) and B on S(q,1) are at exact unit distance. Choose one angular half-arc from each endpoint (sign s or t equals -1 for clockwise/before or +1 for counterclockwise/after). If the same hue h occurs in the two half-arc label pairs, select its adjoining open region at each arc. Local finiteness guarantees the respective region is fixed on a sufficiently short half-arc, excluding additional vertices. Any strict distance sign for a pair of points on these half-arcs can be realized by points of the respective actual h-regions, by sufficiently close approximation from their prescribed sides. If both strict signs below and above one are possible, the continuous distance function on the product of the two connected h-regions takes value one, contradiction. This works even if a limiting endpoint itself has many incident germs; the argument concerns chosen open half-arc regions.

Here are sufficient exact conflict cuts. Let D(alpha,beta) be squared distance between points obtained by rotating A about p and B about q counterclockwise through small independently variable angles alpha,beta. D(0,0)=1. If D(s*delta,0)-1 has one strict sign for all sufficiently small delta>0, and D(0,t*delta)-1 has the opposite strict sign, then both signs occur with BOTH angles nonzero and in the specified half-arcs: perturb the temporarily zero angle in its specified direction sufficiently little, using continuity and the strict sign. Thus under such a conflict cut all two-by-two cross-comparisons of labels in (2.1) must be unequal.

The sign calculation uses only integer coordinates. In each distance case below, write physical coordinates as (sqrt(wx)*x/2, sqrt(wy)*y/2), with (wx,wy) either (3,1) or (1,3), p=(0,0), q=(2,0) in integer coordinate units. The endpoint vectors relative to their centers are integer vectors A=(a_x,a_y), B=(b_x,b_y), each of physical norm one. Let
    dx=a_x-b_x-2, dy=a_y-b_y.
They are a unit pair iff wx*dx^2+wy*dy^2=4. Set integers
    g1=-dx*a_y+dy*a_x, g2=dx*b_y-dy*b_x,
    q1=4-(wx*dx*a_x+wy*dy*a_y),
    q2=4+(wx*dx*b_x+wy*dy*b_y).
The signs of the first derivatives of D are the signs of g1,g2 respectively (each derivative is sqrt(3)/2 times its integer). The associated second derivatives are q1/2 and q2/2. Therefore the one-variable sign at each half-arc equals sign(g1*s) or sign(g2*t) when the first derivative is nonzero, and sign(q1) or sign(q2) when the first derivative vanishes and the second is nonzero. If both vanish, we use no cut from that comparison. A conflict cut occurs whenever the two thus computed nonzero signs are opposite. This one-sided Taylor argument exactly handles the tangencies used below; it makes no numerical small-angle assumption or claim that the cut system is complete.

## 4. Common-circle crossing quadrant cuts

At a common-circle crossing X of the two full centers, consider the four strict quadrants defined by being inside/outside S(p,1) and S(q,1). Each actual label on an adjoining side of each incident rim half-arc gives an open hue region approaching X in a definite quadrant, by transversality. If any hue occurs in two DIFFERENT quadrants, those quadrants have opposite signs relative to at least one of the two full centers; their two connected incident same-hue regions at X contradict fixed incident-sign uniqueness. Thus if a p-side hue label and a q-side hue label at X coincide after applying pi, they MUST be in the same quadrant. We do not require the two labels in one quadrant to coincide. Extra regions or zero-opening germs at X cannot invalidate this necessary comparison.

The quadrant order throughout is
    (p inside,q inside), (p inside,q outside),
    (p outside,q inside), (p outside,q outside).
The tables below are derived by the exact directions in which each counterclockwise half-arc enters/exits the other disk.

## 5. Excluding distance sqrt(3)

Place p=0 and q=(sqrt(3),0) physically. The two common intersections have p angles 30°,330°, q angles 150°,210°. Both centers are equal-angle, and both crossings belong to their respective unique simultaneous-switch orbit. Therefore both complete orbits have the same six absolute angles B_j=30°+60°j, regardless of the original limiting-sector base angles. Both use all six possible phase states from Section 2.

In integer coordinates with (wx,wy)=(3,1), those vectors are
    V=[(1,1),(0,2),(-1,1),(-1,-1),(0,-2),(1,-1)].
Write p phase (u,v), q phase (w,z). At upper common crossing X+ (p endpoint j=0, q endpoint j=2), p's counterclockwise-before half-arc lies inside q's disk and after lies outside; q's before lies outside p and after inside. At lower common crossing X- (p endpoint j=5, q endpoint j=3), these signs reverse. Combining with (2.1), the four quadrant labels are exactly, in the order of Section 4:
    X+ p: [-1, 0, 2+u, 3+v],   q: [2, 5+z, 1, 4+w].
    X- p: [5, 4, 2+v, 1+u],    q: [2, 5+w, 3, z].
Reduce mod six. The two tables compare each of the four p entries to each q entry, requiring pi(q entry) != p entry if the indices differ.

Among the 36 ordered endpoint pairs (i,j) on the two orbits there are exactly six unit pairs. Their integer tuples (i,j,g1,g2,q1,q2) are
    (0,1,0,-2,8,2), (0,3,2,2,2,2), (1,2,2,0,2,8),
    (4,3,-2,0,2,8), (5,2,-2,-2,2,2), (5,4,0,2,8,2).
These follow by the unit equation of Section 3, checked by the accompanying integer verifier. Four are tangent in one angular variable and have second derivative +4 in that variable (q_i=8), and the two others are transverse in both variables. The resulting 12 half-arc conflict cuts (i,s,j,t) are
    (0,-1,1,+1), (0,+1,1,+1), (0,-1,3,+1), (0,+1,3,-1),
    (1,-1,2,-1), (1,-1,2,+1), (4,+1,3,-1), (4,+1,3,+1),
    (5,-1,2,+1), (5,+1,2,-1), (5,-1,4,-1), (5,+1,4,-1).
In particular these cuts do not depend on the original threshold positions in either center.

Enumerate all 36 ordered phase pairs and all 720 relative permutations. An exact elementary replay is supplied in 'verify-equal60-full-separation.js'. There are 25,920 assignments. 18 pass all 12 half-arc cuts alone; 165 pass both crossing quadrant tables alone; ZERO pass both. The finite verification is entirely small integer arithmetic and an exhaustive permutation enumeration with no floating point, solver or SAT assumptions. Thus distance sqrt(3) is impossible, including all special/generic/mixed switch types.

## 6. Excluding distance one

Now place p=0 and q=(1,0) physically. Since each center is full, their mutual unit direction must be a SPECIAL direction of each equal-angle site, i.e. one of that site's limiting sector centers. Indeed, otherwise a tangent direction perpendicular to the unit direction is strictly inside a positive limiting sector. Actual points of its one connected incident hue region arbitrarily near the center can be taken on either strict side of the neighbor's unit circle, using fixed interior directions to either side of this tangent and sufficiently small radii so the linear dot term dominates the quadratic term. This contradicts fixed incident-sign uniqueness. The sector center directions of both sites therefore align with the multiples of 60° globally. Their two mutual unit-circle crossings have p angles 60°,300°, q angles 120°,240°, so the simultaneous-switch orbits are necessarily the SPECIAL ones B_j=60°j (all common-crossing angles are special). Only the five special endpoint phase states from Section 2 are possible here.

Use integer coordinates (wx,wy)=(1,3) and vectors
    V=[(2,0),(1,1),(-1,1),(-2,0),(-1,-1),(1,-1)].
Upper crossing X+ is now p endpoint 1,q endpoint 2, lower X- p endpoint 5,q endpoint 4. The signs along p/q half-arcs relative to the opposing disk are exactly as in Section 5 (before/after at upper, reverse at lower), now giving
    X+ p: [0, 1, 3+u, 4+v],   q: [2, 5+z, 1, 4+w].
    X- p: [5, 4, 2+v, 1+u],   q: [3, w, 4, 1+z].
Among the 36 endpoint pairs, 15 are unit pairs (including pairs where one endpoint is the other center). Applying the exact sign rule gives these eight half-arc conflict cuts:
     (1,-1,1,-1), (1,+1,1,+1), (2,-1,2,-1), (2,+1,2,+1),
     (4,-1,4,-1), (4,+1,4,+1), (5,-1,5,-1), (5,+1,5,+1).
No inference from pairs with zero first AND second derivatives is needed. The same verifier enumerates all 25 ordered special phase pairs and 720 permutations (18,000 assignments). 360 pass half-arc cuts alone, 66 pass the quadrant tables alone, and just ONE assignment passes both:
    p phase (0,0), q phase (0,0), pi=[4,3,0,5,2,1].
Here pi is indexed by q's labels 0,...,5, mapping them to p's.

Finally, along a unit edge joining two full centers, their strict near hue sets must agree. Proof: fix any hue h; if its incident region at p is inside S(q,1) and its incident region at q outside S(p,1), a point of the first region has distance <1 to points of the second sufficiently close to q. But a point of the second has distance >1 to points of the first sufficiently close to p. The connected product of these two hue regions would contain a unit pair. The reverse signs are equally impossible.

For the two special centers whose outer endpoint states are (0,0), the original inside bits e_p,e_q can independently be 0 or 1 (both original eta endpoint bits then equal e). Relative to our normalized rim labels, the central limiting sector centered at angle 60°j has hue j-e. The near directions at p toward q are precisely its sectors centered at 300°,0°,60°, so p near label sets are {5,0,1} for e_p=0 or {4,5,0} for e_p=1. At q toward p they are the sectors centered at 120°,180°,240°, giving q normalized near sets {2,3,4} or {1,2,3}. Under the unique surviving pi these become {0,5,2} or {3,0,5}. Neither matches either of p's sets. All four original-bit combinations fail the required near synchronization. The verifier explicitly expands these original bits after the endpoint enumeration. Thus distance one is also impossible.

## 7. Conclusion and limits

The inherited distance theorem left only distances 1 and sqrt(3) in the interval (0,2) for an equal-angle full site and any other full site. Sections 5 and 6 exclude both when the other site is ALSO simple equal-angle. Hence in any such regular map the set of simple full sites with six equal positive 60° openings is uniformly two-separated.

This is a genuine nonlocal restriction rather than a fixed-wheel or exact-inner-fill result. It holds with arbitrary actual inner boundary curves and extra regions at the common intersections, provided the stated local finiteness and simple equal-angle hypotheses hold at the two full centers.

It does NOT say all full sites are two-separated, that they have no unit neighbors of different sector angles, or that the plane is not six-colorable. It closes both nearest-neighbor geometric options for a dense lattice of equal-angle full sites, including a honeycomb spacing sqrt(3), and identifies why local no-open-pin partial colorings may still have no global extension. The separate sparse partial lattice construction has small prescribed disks; it does not overcome this obstruction.

Acknowledgment of dependencies: exact distance/orbit theorem and earlier fixed incident-sign uniqueness and rim geometry as specified in Section 1. No literature novelty assertion beyond this new scoped deduction; independent audit is pending.


**Related work.** The basic map-contact and complementary-rim methods originate in Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The claims here have the narrower stated hypotheses and should not be read as a solution for unrestricted colorings.
