# Gap-free six-colorings of broad concentric annuli by exact polar arc boundaries

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

The result improves the previously published uniform annular width 1.05 in the regime of moderately large radii. This is pointwise proper Borel colorability of the WHOLE annulus, with no slits, holes, bound on the number of circular radii, or reliance on the ambient plane being six-colorable. It does not give a full-plane coloring or solve the general mixed-radius lists.

**Theorem.** For every central radial coordinate a>=30, the closed annulus
    {z: a-1.65<=|z|<=a+1.65}
is Borel properly six-colorable. For every a>=1000, the wider closed annulus with bounds a-1.83 and a+1.83 is Borel properly six-colorable. The respective widths are 3.30 and 3.66. The geometric center may be simultaneously assigned any two distinct hues, since all colored annular points have distance >1 from it. Equivalently all lists, even uncountably many, of positive radii lying within one such band are colorable, with any desired subset of its full circles retained. Different bands separated radially by >1 can reuse palettes. No claim is made that adjoining unseparated bands with arbitrary independent colorings is safe. In particular this improves large-radius densely packed clusters but not every spread-out cluster of 187 radii or every mixed small/large six-circle list.

Credit: this is the **exact polar analogue** of the published six-color strip of width sqrt(15)/2+sqrt(3)>3.668, Axenovich, Choi, Lastrina, McKay, Smith and Stanton, *On the Chromatic Number of Subsets of the Euclidean Plane* (DOI 10.1007/s00373-012-1249-9), Theorem 4.2 / Figure 4, https://iag.math.kit.edu/downloads/discrete-math/MA-papers/a-choi-lastrina-mckay-smith-stanton-eucl.pdf. In particular the four alternating layers, half-row stagger, and rounded unit-circle boundaries come from that strip. The novelty asserted here is the explicit exact arc formulas in radial geometry, proof of all layer distances and strict boundary handling, and explicit uniform finite-radius thresholds. No claim that the four-strip pattern itself is new. Earlier project result https://raw.githubusercontent.com/Cr-Chromium-24/astra-math-notes/main/unit-width-annulus.md guarantees width 1.05 for every inner radius (including small radii), and is credited; the new theorem addresses a different stronger range and does not replace its small-radius scope.

## 1. Parameters and exact unit arcs

Take half-width H>1, central radial coordinate a>=A, define c=a-H and b=a+H. Choose an integer N divisible by 3 with angular sector pitch omega=2pi/N satisfying
    alpha_lo <= a*omega <= alpha_hi.
Two certified parameter selections will be used:
    A=30, H=33/20, alpha_lo=533/1000, alpha_hi=543/1000;
    A=1000, H=183/100, alpha_lo=502/1000, alpha_hi=503/1000.
The integer interval [2pi*a/alpha_hi, 2pi*a/alpha_lo] has length >3 already at a=A, and its lower endpoint >6, checked with 333/106<pi. Its length grows with a, so choose a positive multiple of 3 within it. Put alpha=a*omega, which may depend on a. Only these rigid bounds on alpha are used, not a numerical angle approximation.

For a sector of length omega write s in [0,omega) for its local angular coordinate and put u=max(s,omega-s), lying in [omega/2,omega]. Define two periodic continuous profiles (continuous at the angular wraps, since u same at endpoints)
    F_plus(s) = a cos u + sqrt(1-a² sin² u),
    F_minus(s) = a cos u - sqrt(1-a² sin² u).
These are the exact two radial coordinates on the ray whose distance to the radius-a point at angular separation u is 1, by the Euclidean cosine law. The discriminant is positive since a sin u<=alpha_hi<1. We have
    c < F_minus(s) < a < F_plus(s) < b.
For proof, define E=alpha_hi²/(2A), C=1+H/A. Then a(1-cos u)<=a u²/2<=E, so F_minus>=a-E-1>c as checked by H>1+E; F_plus<=a+1<b. Also sqrt(1-a²sin²u)>=sqrt(1-alpha_hi²)>E, yielding F_plus>a; F_minus<a immediate. We will use
    F_plus(s) cos u > a. 
Indeed cos u>=1-u²/2>=1-(alpha_hi/A)^2/2>alpha_hi>=a sin u. With cos u>0, squaring gives cos²u(1-a²sin²u)>a²sin⁴u. Thus cos u sqrt(1-a²sin²u)>a sin²u, and adding a cos²u proves the inequality. These conditions hold strictly for both parameter rows. All radii used are positive, since c>1.

## 2. Tiling in angular coordinates and exact boundary choices

Let U_j=[j omega,(j+1)omega) be the ordinary half-open sectors; let V_k=[(k+1/2)omega,(k+3/2)omega) be the half-offset sectors (angles modulo 2pi). Integers j,k taken modulo N. Use disjoint palettes A0,A1,A2 and B0,B1,B2, subscripts modulo 3. Define four radial layers as follows, keeping u and F_± functions of the ordinary U_j phase s even in the outer layers:
1. On sector U_j, central outward tile: a<=r<F_plus(s), label A_j.
2. On sector U_j, central inward tile: F_minus(s)<=r<a, label B_j.
3. On sector V_k, outer outward tile: F_plus(s)<=r<=b, label B_(k-1).
4. On sector V_k, outer inward tile: c<=r<F_minus(s), label A_(k-1).

The radial endpoints at central radius a and the two arc profiles are deliberately assigned asymmetrically: r=a in layer 1; F_plus boundary in layer 3; F_minus boundary in layer 2. This ensures every would-be equality across the center is strict on at least one side. With the half-open angular sectors, the clauses partition the entire CLOSED annulus (outermost circles included), never leave a hole and never double a point of the annulus. Periodicity follows from N divisible by 3 and all profiles periodic with period omega. The labeling is Borel using the usual principal-angle representative away from the geometric center (not in the annulus); wrap values are consistently periodic. The center itself is at unit distance to none of these points and can be given two prescribed labels.

## 3. Intratile, in-row and cross-layer distances

We use the cosine law
    D(r,s,delta)^2=(r-s)^2+4rs sin²(delta/2),
where delta is the smaller absolute angular difference in [0,pi]. This is increasing in delta for fixed positive radii.

(a) Intratile central outward. For two points in the same U_j, their radii satisfy a<=r<F_plus(s_r), a<=r' < F_plus(s_{r'}). Let r be the larger. For fixed r and angular separation delta, squared distance is convex in r' on [a,r]. Hence bounded by max of the distances squared at r'=a or at r'=r. At r'=a the angular difference delta<=u(s_r), and r lies strictly between the two roots of the unit equation for that angle u; its distance to a at u is <1. At r'=r the angular chord is <=2r sin(omega/2)<=b omega<=C alpha_hi<1, an explicit checked inequality. Thus both endpoints strictly <1 and the original pair strictly <1.

Central inward: for two points of radii r'<=r<a in the same U_j, increasing larger r to a strictly increases squared distance to r', unless its derivative is zero only initially (the squared distance is r²+(r')²-2rr'cos delta, derivative 2(r-r'cos delta)>=0 on r>=r'). It increases strictly over the positive interval from r to a. The resulting distance from a to r' at delta<=u(s_{r'}) is <=1, since F_minus(s_{r'})<=r'<a<F_plus(s_{r'}). Thus original pair strictly <1 even when r' is on its included arc. No boundary collision is discarded by an a.e. argument.

(b) Outer intratile: handled quantitatively in §4; both outer tiles have strict diameter <1.

(c) Different tiles IN THE SAME LAYER with same hue. Their sector indices differ by a nonzero multiple of 3; because N is a multiple of 3 and N>=6, the cyclic angular distance between any two points of these sectors is at least 2omega. This holds equally for ordinary and half-shifted sectors. The radial coordinates are at least c>0. The unit-distance lower bound there is 2c sin omega. Using sin omega>=omega-omega³/6 and omega<=alpha_hi/A, this is at least
    2(1-H/A)*alpha_lo*(1-(alpha_hi/A)^2/6)>1,
verified exactly for both rows. Thus these same-hue tile distances are strictly >1. Different hues or different palettes are irrelevant.

(d) Cross-layer pairs of one palette. The only possible cross-layer same hue pairs are central outward A_j with outer inward A_(k-1), or central inward B_j with outer outward B_(k-1), for k-j≡1 mod3. Fix the outer point's angle in V_k as (k+1/2+t)omega, 0<=t<1. Its profile argument u (computed using ordinary sector phase) equals omega*(1/2+min(t,1-t)). Its angular separation from any point of U_j, reduced mod 2pi, is at least u. To see this choose the lift of k-j minimizing angular separation; congruence is preserved by multiples of N. For the nearest right offset k-j=1 the angular gap to the endpoint j+1 is at least (1/2+t)omega >=u; for nearest left offset k-j=-2 the gap to endpoint j is at least (3/2-t)omega>=u. More remote offsets cannot decrease either gap. This argument remains valid when interval endpoints are included in a lower-bound distance computation. Thus compare all actual angular separations of these cross-layer pairs with u, where the unit-arc roots were defined.

For a central outward point r>=a and outer inward point r'<F_minus(s), compare squared distance first at delta=u (actual delta>=u cannot reduce it). At fixed r'<F_minus<a, distance is increasing in r>=a, so lower bound by replacing r by a. For r'<=F_minus(s)<a cos u the squared distance to a at angle u is strictly decreasing as r' increases; because r'<F_minus the distance is strictly larger than the unit distance at F_minus. Thus this same-hue pair has distance >1. This uses the outer inward's strict exclusion of the F_minus boundary.

For central inward r<a and outer outward r'>=F_plus(s), at delta=u the squared distance is increasing as r' grows (r'>a>r). Lower bound by replacing r' by F_plus. Since F_plus cosu>a, the squared distance at angle u with fixed radius F_plus is strictly decreasing in the central radius r<=a. Because r<a it strictly exceeds its value at a, which is exactly 1. Thus distance >1. This uses the central inward's strict exclusion of radius a. All possible same-hue cross-layer pairs have now been covered (the two palettes are disjoint, and every label is present in just the two specified layers). In particular no special wrap-angle or arc-endpoint equality survives.

## 4. Strict outer-row diameter bounds for the two parameter rows

Small-threshold case A=30, H=1.65. For all profile arguments sqrt(1-a² sin²u)>=sqrt(1-alpha_hi²)>0.839. The exact rational checks establish 0.839-E>0.834. Thus F_plus-a>0.834 and a-F_minus>0.834. Each outer tile has radial interval of total width <H-0.834=0.816. The angular opening of each outer tile is omega and both radii <=b. Consequently squared distances within it are at most (0.816)^2+(b omega)^2 <= .816²+[C alpha_hi]^2 <1, verified exactly. (Numerically b omega <=.572865.) This crude bound already proves width 3.30 at a>=30.

Wider-threshold case A=1000, H=1.83. Refine by using the corresponding profile point and its farthest possible outer-sector angular endpoint. In an outer sector V_k at local coordinate t in [0,1), the ordinary profile angle u=omega*(1/2+min(t,1-t)) as above. The maximal angular separation from other points IN THAT OUTER SECTOR is
    v=omega*max(t,1-t)=3omega/2-u.
Put q=a u, p=a v. Then q,p in [alpha/2,alpha] and q+p=3alpha/2. The lower bound F_plus-a >= sqrt(1-q²)-E implies b-F_plus <= H+E-sqrt(1-q²). The upper bound a-F_minus >=sqrt(1-q²) implies F_minus-c <= H-sqrt(1-q²); both nonnegative by the profile ordering from §1. Tangential chord for any two radii <=b at angular separation <=v is bounded by b v<=C p.

To bound outward outer intratile distance, fix the smaller radius r and its angular coordinate (thus u,v); increasing the larger radius to b cannot decrease distance (cosine-law derivative nonnegative). With b fixed, distance squared is convex in smaller r on [F_plus,b], so bounded by the maximum of its values at F_plus and b. At b,b the separation is <1 by b omega<1. At F_plus,b the squared distance is at most
    (H+E-sqrt(1-q²))² + C² p².
To bound inward outer intratile distance, fix the larger radius r and its angle u,v; for the other radius in [c,r] convexity gives the endpoints c or r. The r,r value is <1 by the angular bound. At c and r, increasing r to its own profile upper bound F_minus cannot decrease distance (r>=c); then the radial difference <=H-sqrt(1-q²) and the tangential term <= C p, so the same displayed upper bound (with E included) suffices.

It remains to show uniformly
    H+E < sqrt(1-q²) + sqrt(1-C² p²).
Write q=lambda*alpha, p=(3/2-lambda)*alpha, lambda in [1/2,1]. Both square-root terms decrease with alpha, so substitute alpha_hi. Their sum is concave as a function of lambda on [1/2,1] (all arguments lie in the positive square-root domain by C alpha_hi<1). Therefore minimum lies at an endpoint. Exact rational lower square-root bounds:
    sqrt(1-alpha_hi²)>8642/10000,
    sqrt(1-(alpha_hi/2)²)>9678/10000,
    sqrt(1-(C alpha_hi)²)>8637/10000,
    sqrt(1-(C alpha_hi/2)²)>9677/10000.
Both endpoint sums, using these lower bounds, exceed H+E. Each bound checked by squaring positive rationals, and each sum comparison by rational arithmetic. This gives strict squared distance <1 at the profile/worst-endpoint checks. Hence both outer tiles have strict diameter <1, even at included radial boundaries and the angular-sector endpoint bounds. Width 3.66 is thus established, using the true polar unit arcs rather than a small-distortion assumption.

## 5. Replay and scope

The exact checker verify-gapfree-polar-annulus.js verifies the rational inequalities needed above for the two rows. Only trig estimates pi>333/106, sin t<=t, cos t>=1−t²/2, sin t>=t−t³/6 are used in the parameter tests; the profiles themselves use *exact* Euclidean cosine-law roots. Numerical rounding, sampled grids, and unproved robustness of the flat strip under bending are unnecessary. All layer-pair inequalities and strict boundary assignments are proved symbolically. The script output is:
    ["central radius >=30, width 3.30", "central radius >=1000, width 3.66"].

The prior improved-pitch slit coloring handles many circles over clusters of arbitrary spans with sufficiently large inner radius and count <=186. This new slit-free construction handles arbitrarily MANY circles packed into a width-3.30/3.66 annulus, and independent separated such bands as well. It cannot yet be pasted to the slit template at arbitrary touching radial boundaries: same-hue cross-template pairs may approach unit distance, requiring additional phase-compatible boundary corridors or radial gaps >1. In particular no general 187-circle count (independent of radial spread), or a resolution of the small/large mixed-six lists, is claimed. A larger central radius merely approaches the known flat strip width from below; this annular analogue and exact polar-arc geometry are the claimed useful gain.
