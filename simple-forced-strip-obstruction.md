# Forced exterior strip obstruction for the fixed simple inner spiral and binary unit rim

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is stronger than the fixed radius-3/2 disk pin: it allows arbitrary recoloring OUTSIDE the unit rim, including the successful threshold gap-split radius-8/5 repair. It still holds the entire inner spiral and the actual local binary rim side labels fixed. It is NOT an obstruction to arbitrary disk six-colorings, to other isolated full-rim geometries, or to full-plane six-colorability.

## 0. Exact statement

Use the six hue labels and q_j=(cos(jπ/3),sin(jπ/3)) of simple-sixfive-rim-disk.md and simple-disk-gap-split-radius8-5.md. Suppose disjoint open hue sets U_0,...,U_5, whose union is dense in the open disk of radius 171/100, form a proper open-region coloring there (no actual interior same-hue unit pair). Require only these two fixed parts:
1. In the open punctured inner disk 0<r<1, preserve the open spiral hue h region
            hπ/3−π/6+A(r) < θ < hπ/3+π/6+A(r),  A(r)=asin(r/2).
2. Each open arc of the unit rim with angles jπ/3<θ<(j+1)π/3 is a genuine binary boundary with actual inside hue j and outside hue j+3. More explicitly around each point of that open arc there is a positive open neighborhood in which the inner radial side is entirely actual hue j and the outer radial side entirely actual hue j+3. No uniform neighborhood width is assumed; the six rim vertices may have arbitrary boundary assignments.

The first condition alone does not assert this outer label condition, and merely matching abstract rim closure supports without actual local side regions is not enough for this proof. The two conditions hold in both the complete simple disk and the gap-split repair. No hypotheses are imposed on any other exterior hue regions, boundaries, topology, semialgebraicity, connectedness, or unit-arc balancing.

**Theorem.** Such an extension is impossible to the open disk of radius 171/100, which is strictly less than √3. In particular the fixed inner spiral + binary rim cannot extend to the full plane under arbitrary subsequent exterior redesign. This obstruction permits arbitrary changes to the earlier exterior annulus, not only appending new colors to a fixed outer band.

## 1. Exterior gap forced by four actual rim witnesses

It suffices to analyze the gap centered at q0, angle zero. For y=(s cosθ,s sinθ), define
                   g(s)=asin(s/2)−π/6.
Consider the open gap G given by 1<s<√3 and −g(s)<θ<g(s). In this range 0<g(s)<π/6. Its geometric description is exactly the strict inside of the unit disk centered at q0 and strict outside both disks centered at q1 and q5, with the stated radial range. This follows from the cap geometry: their inward half-width is acos(s/2)=π/3−g(s) strictly between π/6 and π/3. The adjacent caps remove the outer portions of q0's cap, leaving exactly the central angular gap.

The circle S(y,1) meets S(0,1) at angles
                         θ ± β,   β=acos(s/2)=π/3−g(s).
Because |θ|<g(s) and 2g(s)<π/3, the positive-angle point lies strictly in (0,π/3) and the negative-angle point strictly in (−π/3,0). Both are transverse intersections since 1<s<√3<2. At the first intersection the fixed binary rim has actual inner hue 0 and actual outer hue 3; at the other it has actual inner hue 5 and actual outer hue 2. Each unit-circle intersection cuts through both local open sides, so S(y,1) sees ACTUAL points of all four hues 0,2,3,5. If y is in the disk of radius 171/100, these witnesses may be taken arbitrarily close to the intersections, remaining inside the prescribed domain. Thus no actual interior point of any of these four hues can occur at y. Only hues 1 and 4 are possible in G, independently of the unknown rest of the exterior.

## 2. Exact hue-1 exclusion on a large forced open substrip

Consider the open subset
          F = { y∈G : |y−q2|<2 }.
We show hue 1 is also forbidden there, so F admits only actual hue 4 interiors.

Let q2=(−1/2,√3/2) and y=(s cosθ,s sinθ) in G. Write v=y−q2. Its first coordinate obeys
              v_x=s cosθ+1/2 > √3/2+1/2 >1.
Its second coordinate is strictly between −√3 and 0 because
              |s sinθ|<√3/2.
Consequently arg(v) is strictly between −π/3 and 0: v_x>1 and |v_y|<√3 imply slope absolute value <√3. This verifies that the nearest point
                         z=q2+v/|v|
of S(q2,1) lies on its particular relative-interior arc whose unit normal at q2 rotates from angle −π/3 to angle zero, not a different portion of that circle.

That arc is exactly the lower-angular boundary of inner hue 1 from p to q1. Indeed at inner radius t∈(0,1), put a=A(t)∈(0,π/6), so t=2 sin a. The lower hue-1 boundary is
       t e^{i(π/6+a)} = q2 + e^{i(2a−π/3)}.
This elementary complex identity follows from 2sin(a)e^{ia}=(e^{2ia}−1)/i and −e^{−iπ/3}=q2. Its circular direction about q2 covers the whole open arc just identified. In particular z belongs to the closure of the ACTUAL inner hue-1 region at a radius strictly between zero and one.

Since v_x>1, |v|>1. If y∈F then |v|<2, so
                           |y−z|=|v|−1<1.
Actual open hue-1 points arbitrarily close to z preserve strict distance <1 to y. Inner hue-1 points arbitrarily close to p have distance >1 to y because |y|=s>1. The exact inner hue-1 spiral region for 0<t<1 is connected: (t,angular offset) gives continuous coordinates in the open rectangle (0,1)×(−π/6,π/6). Consequently the continuous distance to y attains exactly one at some actual inner hue-1 point. This is the fifth actual open-color witness. Combined with Section 1, EVERY y∈F within the stated disk admits hue 4 only if it is an actual interior point of any hue.

This argument uses only actual fixed inner and rim-side regions. It does not require the future exterior extension to have any special geometric boundaries.

## 3. Connected forced strip within radial range below √3

At fixed radius s∈(1,√3), the angle separation of y from q2 is 120°−θ, strictly between 90 and 150 degrees. Thus |y−q2| is strictly decreasing as θ increases in the gap. The extra condition |y−q2|<2 is equivalent to
                cos(2π/3−θ) > (s²−3)/(2s),
or
                θ > b(s) = 2π/3−acos((s²−3)/(2s)).
The arccos argument is strictly between −1 and 0 on this radial range. Consequently the radial section of F is
               L(s)<θ<g(s),  L(s)=max(−g(s),b(s)).
We prove it is nonempty at every 1<s<√3, i.e. b(s)<g(s). At the right gap boundary θ=g(s), the point y is on S(q1,1) by the cap equation, since its angular separation from q1 equals acos(s/2). The centers q1,q2 have unit distance. Triangle inequality gives |y−q2|≤2, with equality only when y=q1+(q1−q2)=q1+(1,0)=(3/2,√3/2) (in the equality case the two unit displacement vectors must coincide). That point has radius √3, excluded. Thus |y−q2|<2 at the right boundary for every smaller s, proving a nonempty angular interval immediately inside the gap.

Both L(s) and g(s) are continuous and L<g. For any interval of radii inside (1,√3) the forced strip on those radii is path-connected: at each radius move angularly to its midpoint (L+g)/2, then follow the continuous midpoint curve through the intervening radii, then move angularly at the endpoint radius. This path remains in F and uses no radii outside the interval between its two chosen starting/ending radii. Thus connectivity applies within the desired bound 171/100 as well.

## 4. A concrete forced unit-distance pair below radius 171/100

Choose the exact rational points
                    P=(24,−3)/20,
                    Q=(1499,810)/1000.
Their squared radii are 585/400 and 2903101/1000000, strictly between one and (171/100)^2=29241/10000 (which itself is less than3). Both are strictly inside the q0 unit disk and strictly outside both q1,q5 unit disks. Both also have |point−q2|<2, so both belong to F.

Here are exact algebraic sign certificates. For a point (a,b)/d put S=a²+b². Numerators of the squared-distance minus-one to q0,q1,q5 and squared-distance minus-four to q2, all scaled by d², are
    D0 = S−2ad,
    D1 = S−ad−bd√3,
    D5 = S−ad+bd√3,
    E2 = S−3d²+ad−bd√3.
For P these are
               −375, 105+60√3, 105−60√3, −135+60√3.
Their signs are respectively −,+,+,− (in particular 105²>3·60² and 135²>3·60²).
For Q they are
               −94899, 1404101−810000√3,
                       1404101+810000√3, 1402101−810000√3.
Again signs −,+,+,−: direct integer comparison gives
                1404101² > 3·810000² > 1402101².
No decimal approximations are used.

Their mutual squared distance is
                      |P−Q|²=(299²+960²)/1000000
                             =1011001/1000000>1.
By the connected-strip path of Section 3, there is a continuous path in F from P to Q entirely at radii strictly less than 171/100. Along it the distance from P starts at zero and ends greater than one. The intermediate value theorem supplies some T on this path with |P−T|=1. Importantly P,T lie STRICTLY inside the open forced set F and the prescribed open disk, not on any potentially exceptional boundary.

If a pointwise proper extension retaining the fixed inner and local rim labels existed, both P,T would have to be hue 4, immediate contradiction.

Even an extension assigning only dense open interiors (the regular-map notion) is impossible. Because P is in the open forced region and the union of actual interiors is dense, choose an actual interior point P' sufficiently close to P; it necessarily has hue 4 by Section 2. Put T'=T+(P'−P), which still lies in F and inside the domain for P' sufficiently close. Then |P'−T'|=1. Take a sufficiently small ball around P' inside its actual hue 4 and a ball of equal or smaller radius around T' contained in the forced region and domain. By density choose any actual interior point Y of some hue in the latter ball; it must have hue 4. The point X=P'+(Y−T') lies in the first ball, hence has actual hue 4, and |X−Y|=|P'−T'|=1. This is a monochromatic unit pair of actual interiors. Thus no boundary assignment, fractal omission or isolated uncolored contact can avoid the contradiction while keeping the open-region hypotheses.

## 5. Scope and relation to the positive repairs

The successful radius-8/5 split-gap repair retains the fixed inner and unit-rim side labels; it does not contradict this larger-radius obstruction. The specific fixed radius-3/2 exterior pin is avoided by that repair, but the connected forced strip derives from much earlier fixed information and cannot be removed by any changes solely outside the unit rim.

Therefore to extend this simple full-rim construction past radius 171/100 one must change the interior spiral or at least some of the binary rim side labels/realized neighborhoods. The theorem does not prevent preserving the isolated full p and six support-five q_j with different interior region geometry, choosing a different local palette, or any other whole-plane strategy. It gives a sharply different kind of conditional obstacle from the earlier fixed-template six-hue pin: arbitrary exterior topology and even non-semialgebraic dense-open assignments are covered.

the independent alternating three-cusp fixed-inner/rim obstruction is an independent counterpart, not a premise of this proof. The present proof is particularly geometric, using a nearest-point arc identity and a forced-color connected strip rather than a purely angular availability table.

## Optional standalone rational certificate replay

The following JS verifies only the explicit P,Q algebraic inequalities; connectivity and the actual hue witnesses are established analytically above.

```js
const assert=require('assert/strict');
function sign(p,q){if(p===0n&&q===0n)return 0;if(p>=0n&&q>=0n)return 1;if(p<=0n&&q<=0n)return -1;let s=p*p-3n*q*q;return s>0n?(p>0n?1:-1):s<0n?(q>0n?1:-1):0}
for(let [a,b,d] of [[24n,-3n,20n],[1499n,810n,1000n]]){
 const S=a*a+b*b, P=S-a*d,Q=b*d,T=S-3n*d*d+a*d;
 assert(S>d*d&&10000n*S<29241n*d*d);
 assert(S-2n*a*d<0n&&sign(P,-Q)>0&&sign(P,Q)>0&&sign(T,-Q)<0);
 console.log('PASS strict forced point',String(a),String(b),String(d));
}
assert(29241n<30000n);
assert(299n*299n+960n*960n>1000000n);
console.log('PASS strict distance and radius inequalities');

```


## Sharpened exact point fixture (radius 1.697)

The same geometry and connectivity proof gives impossibility within open radius R=1697/1000, slightly stronger than 17/10 as well as the original 171/100 bound. Use P=(1213,−164)/1000, Q=(1498,796)/1000. Strict integer sign certificate using the same P,Q,T coefficient notation in Section 4 of the main manuscript (here call coefficients C=S−ad, D=bd, E=S−3d²+ad):

| point | S=a²+b² | R² numerator minus S | D0=S−2ad | C | D | E |
|---|---:|---:|---:|---:|---:|---:|
|P|1498265|1381544|−927735|285265|−164000|−288735|
|Q|2877620|2189|−118380|1379620|796000|1375620|

Both S>10⁶ and below 1697². Both C−D√3,C+D√3>0 and E−D√3<0 by exact squaring, hence both points are strictly in the forced gap strip. Their squared separation is (285²+960²)/10⁶=1002825/10⁶>1. The whole path lies below the maximum radius of these endpoints, hence strictly below R. The dense-open contradiction and all scope conditions are exactly the main proof. This is only a stronger numerical fixture, not a new route or arbitrary-disk bound.

Exact check pseudocode: assert signs of each listed pair by comparing C² and 3D² and E² and 3D² when signs oppose; exact BigInt replay PASS on 25 Dec 2026.


## Closure-only scope strengthening

In its assumption (2), replace the demand for actual open inner/outer binary side neighborhoods by only the prescribed rim closures: for each j the CLOSED unit rim arc [jπ/3,(j+1)π/3] lies in F_j∩F_{j+3}. Its inner closure F_j already follows from the fixed inner spiral; only outer closure F_{j+3} is additional. The rest of the theorem, including arbitrary dense-open exterior and radius1697/1000, remains valid. Proof change is only in Section 1: the two unit-circle intersections with the rim at θ±β lie in relative interiors of the two specified arcs, hence are CLOSED support witnesses of hues {0,3} and {5,2}. An actual open hue-i point y cannot be unit from x∈F_i: approximate x by actual x'∈U_i and translate y by x'−x inside its open hue, obtaining an actual unit pair. This rules out those four labels at any ACTUAL open y in the gap; no actual outer-side neighborhood or transverse crossing is needed. Hue1 exclusion, forced-strip path and actual-open contradiction remain unchanged. This matches the weaker assumptions of the independent simple angular-list obstruction, with the geometric proof needing no angular optimizer. The independent angular-list proof is a corroborating approach to the same conditional obstruction.


[Standalone verifier with both exact point fixtures](verify-simple-forced-strip-obstruction.js).
