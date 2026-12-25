# Exact six-hue exterior pin of the simple radius-3/2 disk model

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

Companion to simple-sixfive-rim-disk.md. NOT an obstruction to arbitrary radius-3/2 six-colorings or arbitrary whole-plane six-colorings; it rules out extending that specific fixed disk coloring, even only toward one small open exterior neighborhood.

Use hue labels and pointwise/open-region coloring of the simple disk manuscript (after its +1 relabeling, not the original mask0 labels). Let q_j=(cos(jπ/3),sin(jπ/3)), j mod 6. The exterior point
                   X=(25,9)/17,     |X|²=706/289.
It is outside the closed disk of radius 3/2 (4·706>9·289), with |X|≈1.563. Its unit circle meets all six actual open interior hue regions of the fixed model. Here is an exact rational witness table. Row h gives displacement u_h, point y_h=X+u_h, and signs of |y_h−q_j|²−1 in order j=0,...,5.

| h | exact unit displacement | exact y_h | sign list | region |
|---:|:---|:---|:---|:---|
|0|(-1,0)|(8,9)/17|--++++|inner|
|1|(-60,11)/61|(505,736)/1037|---+++|inner|
|2|(-5,-12)/13|(240,-87)/221|-++++-|main|
|3|(-35,12)/37|(330,537)/629|--++++|main|
|4|(-39,-760)/761|(18362,-6071)/12937|-+++++|gap|
|5|(-4,3)/5|(57,96)/85|+-++++|gap|

Every displacement is exactly unit by a Pythagorean integer identity. Every witness has radius strictly between zero and 3/2, distinct from radius one; all six signs are strict. Their squared radii are approximately .501730, .740882, 1.334309, 1.004115, 2.234744, 1.725260, but no decimal tests enter the certificate.

## Exact hue membership

In the simple disk model a point y of radius r∈(0,1) has its strictly interior hue h exactly in the interval of directions
        (hπ/3−π/6+asin(r/2), hπ/3+π/6+asin(r/2)).
This is the inside side of the unit disk about q_(h+1) and the outside side of the unit disk about q_(h+2). Indeed these two unit disks' angular inward caps have equal length 2 acos(r/2) between 120 and 180 degrees, with directions separated 60 degrees. Subtracting the latter cap from the former gives exactly the indicated interval, whose endpoints are their successive entering crossings. Thus signs at these two centers certify the hue.

For an outer point of radius 1<r<3/2 the inward caps of each q_j have half-width acos(r/2), strictly between π/6 and π/3. The main angular interval of label j+3 is exactly where the q_j and q_(j+1) signs are BOTH inside; their two inward caps meet in the interval
        (jπ/3+g(r), (j+1)π/3−g(r)),
where g(r)=asin(r/2)−π/6. The gap of hue j+4 is where the q_j sign is inside and both adjacent q_(j±1) signs are outside. Their complement within the central inward cap is exactly
        (jπ/3−g(r), jπ/3+g(r)).
These statements are about strict signs (actual open regions); boundaries and half-open assignments play no role.

Thus for h=0,1 the corresponding sign lists certify the inner hue h by inside at h+1 and outside at h+2; for h=2,3 both signs inside at j=h−3 and j+1 certify the main hue h; for h=4,5 inside at j=h−4 and outside at j±1 certify the gap hue h. The finite exact signs and all radial inequalities are replayed by the integer verifier below.

## Conclusion and robust region

Any extension retaining the fixed disk's actual interior hues cannot assign any hue to X: for each possible label h its witness y_h lies at unit distance. Moreover each y_h is an interior point of the corresponding open hue set. For all sufficiently small displacement Δ the translated y_h+Δ stays in that same fixed disk hue (choose the minimum of six open-neighborhood radii), and
                        |(X+Δ)−(y_h+Δ)|=1.
The pin is therefore an open neighborhood of X, not merely a boundary-event equality. In particular an extension as an open-region proper map to a domain containing X is impossible, since its interiors would be dense in that small neighborhood and all six hue choices are forbidden. An extension to the entire disk of radius |X| retaining all old colors is also impossible pointwise (already at X).

This is an obstruction to a particular fixed radial construction. It does not rule out changing some previously assigned hue regions, choosing a different isolated full-rim model, or a larger disk with the same local support geometry. No global claim is intended.

## Standalone exact verifier

[Download runnable JavaScript](verify-simple-disk-exterior-pin.js).

The integers P,Q below encode |y−q_j|²−1 as (P+Q√3)/d² for rational y=(a,b)/d. All strict signs reduce to rational integer comparisons and P² versus 3Q². The script verifies actual squared distances, strict radii, signs, and the intended hue membership by the formulas above. No floating-point arithmetic, numerical tolerance, randomized search or external solver is used.

```js
// Run using node. Exact BigInt only.
const assert=require('assert/strict');
const U=[[-1,0,1],[-60,11,61],[-5,-12,13],[-35,12,37],[-39,-760,761],[-4,3,5]];
const expected=['--++++','---+++','-++++-','--++++','-+++++','+-++++'];
const mod=x=>((x%6)+6)%6;
function sgn(p,q){
 if(p===0n&&q===0n)return 0;
 if(p>=0n&&q>=0n)return 1;
 if(p<=0n&&q<=0n)return -1;
 let delta=p*p-3n*q*q;
 if(delta>0n)return p>0n?1:-1;
 if(delta<0n)return q>0n?1:-1;
 return 0;
}
assert(4n*(25n*25n+9n*9n)>9n*17n*17n);
for(let h=0;h<6;h++){
 let [u,v,w]=U[h].map(BigInt);
 assert(u*u+v*v===w*w);
 let a=25n*w+17n*u,b=9n*w+17n*v,d=17n*w;
 assert((17n*a-25n*d)**2n+(17n*b-9n*d)**2n===17n**2n*d*d);
 let S=a*a+b*b;
 assert(S>0n&&4n*S<9n*d*d&&S!==d*d);
 const s=[[S-2n*a*d,0n],[S-a*d,-b*d],[S+a*d,-b*d],[S+2n*a*d,0n],[S+a*d,b*d],[S-a*d,b*d]].map(x=>sgn(...x));
 assert(s.every(x=>x!==0));assert.equal(s.map(x=>x<0?'-':'+').join(''),expected[h]);
 let ok;
 if(h<=1){assert(S<d*d);ok=s[mod(h+1)]<0&&s[mod(h+2)]>0;}
 else{
  assert(S>d*d);
  if(h<=3){let j=mod(h-3);ok=s[j]<0&&s[mod(j+1)]<0;}
  else {let j=mod(h-4);ok=s[j]<0&&s[mod(j-1)]>0&&s[mod(j+1)]>0;}
 }
 assert(ok);
 console.log('PASS hue',h, '('+a+','+b+')/'+d,expected[h]);
}
console.log('PASS exact six-hue exterior pin');

```
