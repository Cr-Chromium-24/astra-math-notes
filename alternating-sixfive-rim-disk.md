# Complete closed-disk realization of the alternating-cusp isolated six-five rim

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed.

This is the second complete-disk positive construction for the exceptional isolated full-rim problem. It realizes the exact alternating-mask zero-opening cusp configuration of `exceptional-full-rim-local-model.md` (the previous separated vertex-plus-taper-collar local model), but now fills the entire intervening inner disk AND the full exterior annulus to radius 3/2. It is a pointwise proper Borel six-coloring on the ENTIRE closed disk, with the precise rim supports of that alternating composite. Every high-support point in its open-region map is witnessed and every genuine unit-circle interface inside the disk is balanced. It is not whole-plane six-colorability or a claim of optimal disk radius.

The companion `simple-sixfive-rim-disk.md` gives the complete disk for the other simple constant-mask branch. We use its elementary chord-angle derivative lemma and identical outer-width estimates, restating the required inequalities below. The constructions realize both of the finite compiler's surviving types continuously on a disk, rather than only disconnected local disks or a thin collar.

## 1. Pointwise coloring

Use hue labels h∈Z/6, p=0, q_j=(cos(jπ/3),sin(jπ/3)), and R=3/2. Let
                      A(r)=asin(r/2)   (0≤r≤R),
so A(1)=30°. Fixed angular multiples can be read in degrees, with trigonometric functions interpreted consistently in radians. All intervals are HALF-OPEN (lower endpoint included, upper excluded) modulo360°.

For 0<r<1:
- an ODD hue h∈{1,3,5} has its BROAD interval centered at 60h+90°, half-width 60°−A(r);
- an EVEN hue h∈{0,2,4} has its CUSP interval centered at 60h+90°, half-width A(r).

They tile each circle, as alternating adjacent half-widths sum to60° and their centers differ by60°. As r→0, the three broad sectors have limiting opening120° and the three cusp sectors have limiting opening0, with all hues actual at every positive radius. In increasing angular order starting with the broad hue5 these sectors are broad5, cusp0, broad1, cusp2, broad3, cusp4. At r→1− all half-widths tend to30°, and the inner hue on angular interval [60j,60(j+1)) is j−1 modulo6.

For 1<s≤R define
                    w(s)=60°−A(s)=acos(s/2)−30°,
                    g(s)=A(s)−30°,
both positive, with w+g=30°. Color the MAIN interval
                [60j+g(s),60(j+1)−g(s))
by hue j+2. Color the GAP centered on direction 60j,
                [60j−g(s),60j+g(s)),
by hue j when j is even, hue j+3 when j is odd. These six main and six gap intervals partition each outer circle.

For a fixed hue h the main angular center is 60h−90° (opposite its inner-sector center 60h+90°), half-width w(s). Odd hues have no gap intervals. An even hue h has TWO gap centers 60h and 60h+180°, half-width g(s); they are opposite each other and each is 90° away from that hue's main center and inner-sector center.

On r=1 assign the hue j−1 of the corresponding inner angular interval [60j,60(j+1)), EXCEPT j=1, where the inner option is 0 and we assign the corresponding outer main hue 3 instead. The six ring labels in this order are
                      (5,3,1,2,3,4).
At p assign hue0. All pointwise boundaries, including the outer circle r=R, are now labeled. The assignments are Borel and use only closure-supported hues of their adjacent open regions.

## 2. The exact inner alternating disk and chord inequalities

For positive radial coordinates r,s in the nondegenerate triangle range |r−s|<1<r+s, put
          G(r,s)=acos((r²+s²−1)/(2rs)).
The distance between points of these radii is <1,=1,>1 according as their smaller angular separation is <G,=G,>G. If r+s≤1 all distances ≤1 with strictness except possibly opposite directions and r+s=1. If |r−s|≥1 all distances ≥1 with strictness except possibly coincident angular directions and |r−s|=1.

Recall the derivative identity from the simple disk companion:
       ∂_r G = −k/(r sqrt(4r²−k²)),       k=r²+1−s².
In ordinary angular units consistently, A'(r)=1/sqrt(4−r²). Whenever 0<r<2 in the nondegenerate range, comparison of the positive squared denominators shows
       |∂_r G|≤A'(r)  iff  |k|≤r²,               (2.1)
with both inequalities strict together (the formula also holds with > and < appropriately). In particular for fixed 1<s≤R and 1≤r≤R we have |k|<r²: k<r² since s>1, and k>−r² since s²≤9/4<3≤2r²+1. Thus (2.1) is strict in this range. For fixed 1<s≤R and s−1<r≤1, the sum G(r,s)+A(r) is strictly increasing in r: if k≤0 both derivative terms are nonnegative with A'>0, and if k>0 then k<r² yields ∂_rG>−A'(r). These are the earlier companion's two derivative consequences.

**Same inner cusp hue.** Its angular intervals have half-widths A(r),A(s)<30° and a fixed center direction, so angular separation <60°. On r,s∈(0,1) this gives distance²<r²+s²−rs≤1 (separate convexity on [0,1]²). Thus no unit pair.

**Same inner broad hue.** Write r≤s<1. Its angular separation is strictly less than 120°−A(r)−A(s), since both intervals are half-open and have the same center. This is <180°. If r+s≤1 the radial case is strict. Otherwise, with r fixed, consider G(r,s)+A(s) up to s=1. The derivative ∂_s G is negative, because the corresponding k=s²+1−r²>0. Moreover k>s² since r<1, so by the swapped-variable version of (2.1), |∂_sG|>A'(s). Thus G(r,s)+A(s) decreases strictly as s increases to one (remaining in the nondegenerate triangle range). At s=1 its value is
                G(r,1)+A(1)=90°−A(r)+30°
                            =120°−A(r).
Therefore G(r,s)>120°−A(r)−A(s). This proves strict near-near distances for the broad hues across all inner radii. Together these two cases fill the entire inner disk with precisely the alternating cusp phase (not just its local vertex disk).

## 3. Outer-outer and inner-outer same-hue distances

Here the outer radii are in (1,R], and positive inner radii are in (0,1). The two same-type outer width proofs use identical w,g as in the simple disk.

**Main-main.** Same-hue main clusters have a fixed center and angular separation at most w(r)+w(s). For fixed s>1, at r=1,
                 G(1,s)=90°−A(s)=w(1)+w(s).
The derivative of G(r,s)−w(r)=G(r,s)+A(r)−60° is strictly positive by (2.1) for r∈[1,R]. Hence for r>1 we have G(r,s)>w(r)+w(s), giving distance <1.

**Gap-gap in the same component.** Put c=cos(2g(R)); the smaller separation in one such gap cluster over any two radii is at most 2g(R), so distance²≤r²+s²−2c rs. We have
                 sin(g(R))=(3√3−√7)/8<1/3,
because √3<7/4, √7>21/8 give 3 sin(g(R))<63/64<1. Hence c>7/9>R/2=3/4. Separate convexity bounds the expression over [1,R]² by its corner values. At (R,R) it is 4R²sin²(g(R))=9sin²(g(R))<1. At (1,R) or (R,1) it is 1+R²−2cR<1. At (1,1) it is 2−2c<1. Thus all such distances <1.

**Gap-gap in different components of the same hue.** Only even hues have gaps, and their two gap centers are opposite. Smaller angular separation between these components is at least 180°−g(r)−g(s)>120° (g<30°), in particular >90°. Both radii >1, so distance²≥r²+s²>1.

**Main-gap same hue.** For an even hue, either of its gap centers is separated 90° from its main center. Write r for the main radius and s for the gap radius. Their smaller separation is at least
            90°−w(r)−g(s) = 60°+A(r)−A(s).
At r=1 the right side equals 90°−A(s)=G(1,s). Its difference from G(r,s) has derivative A'(r)−∂_rG>0 on [1,R] by the strict (2.1). Thus the separation exceeds G for r>1 and distance >1.

**Inner broad hue vs outer main (there is no same odd-hue outer gap).** Their angular centers are opposite, and the sum of half-widths is (60°−A(r))+(60°−A(s)). Therefore smaller separation is at least 60°+A(r)+A(s)>90° since the outer s>1 has A(s)>30°. Distance²>1.

**Inner cusp hue vs outer main.** Their centers are also opposite; the sum of half-widths is A(r)+60°−A(s), yielding separation at least 120°−A(r)+A(s)>120°. Again distance>1.

**Inner cusp hue vs either same-hue outer gap.** The centers are separated 90°. Smaller separation is at least
             90°−A(r)−g(s)=120°−A(r)−A(s).
It is strictly positive (A(r)<30°, A(s)<90°). If s−r≥1 the distance is strictly >1 by the elementary radial case. Otherwise use (ii) above: G(r,s)+A(r) is strictly increasing for r∈(s−1,1], so at positive r<1
             G(r,s)+A(r) < G(1,s)+A(1)=120°−A(s).
The angular separation is strictly greater than G, proving distance>1. This covers the potentially delicate same-hue inner cusp vs newly inserted exterior gap across the entire radial range.

These exhaust all positive-radius pair types off r=1.

## 4. Ring and origin, all endpoint cases

At p hue0 is assigned and no point of S(p,1) uses 0, hence no origin unit pair. Two rim points are unit-separated exactly when their angular positions differ by ±60°, so their half-open indices j differ by ±1 modulo6. The listed ring array (5,3,1,2,3,4) has distinct adjacent values cyclically, including the wrap 4→5. Hence all ring-ring unit pairs have different hues even when one or both angles are exact endpoints.

A ring point using its INNER option hue h=j−1 lies in the limiting radius-one inner interval centered 60h+90°, half-width30°. If h is odd broad, angular difference to a same-hue inner r<1 point is strictly less than 30°+60°−A(r)=G(r,1). If h is even cusp, the difference is strictly less than 30°+A(r)<60°<G(r,1). In both cases distance<1. With any same-hue outer main point the centers are opposite, so angular separation at least 180°−30°−w(s)>120° and distance>1.

If h is even, its two outer gap centers are 60h and 60h+180°, separated90° from the ring interval center. Minimum angular separation from the ring interval to either gap is at least
              60°−g(s)=90°−A(s)=G(1,s).
It is strictly greater under the HALF-OPEN convention: for the lower-angle gap the nearest gap upper endpoint is excluded whereas the ring lower endpoint is included; for the upper-angle gap the nearest ring upper endpoint is excluded whereas the gap lower endpoint is included. Thus distance>1 in both cases. The ring INNER option never takes hue0 by the special j=1 rule, so it does not match the origin.

A ring point using the OUTER option hue3 (only in j=1) lies in [60°,120°), exactly the limiting radius-one main hue3 cluster centered90° with half-width30°. With its same-hue outer main points its separation is strictly less than 30°+w(s)=G(1,s) by half-open endpoints, giving distance<1. Odd hue3 has no outer gaps. Its inner broad hue3 sector is opposite centered270°, half-width60°−A(r), giving minimum separation at least 90°+A(r)>90°, so distances>1. It also differs from the origin hue0.

Thus all pointwise boundary assignments including r=R, angular endpoints, r=1 and p are rigorously proper.

## 5. Support lists, high points, witnessing and balanced unit arcs

Use the open-region map by taking all indicated strict angular/radial sectors, excluding the interfaces, the rim itself and p from interiors. Their union is dense in the disk interior and proper by the pointwise proof. All interval-width functions are positive on their indicated open radial ranges; the angular centers have fixed cyclic order, so the inner and outer boundaries are disjoint except at their designated endpoints. They are actual unit-circle arc pieces as identified below, hence semialgebraic. The pointwise boundary assignments are in the closure of the corresponding open color, so do not add a new closure support.

At p the three alternating broad sectors (odd hues) of limiting opening120° and three cusp sectors (even hues) of limiting opening0 all approach the center, and exactly these six distinct local sectors occur. At any positive-radius point away from the unit rim, there are at most two open hue closures, corresponding to an interior or a single interface. At an open angular interval of r=1 between q_j and q_(j+1), the inside hue is exactly j−1 and outside main hue exactly j+2; the shrinking gaps cannot approach an interior angular point of that interval. At q_j the five supported hues are:
       inner j−2,j−1;     outer main j+1,j+2;
       outer gap j if j is even, j+3 if j is odd.
All five are distinct modulo6. Thus the omitted hue is j+3 for even j, j itself for odd j. This is exactly the alternating mask in the earlier local model: the even omitted labels are 3,5,1 at q0,q2,q4, and odd omitted labels 1,3,5 at q1,q3,q5. Each gap hue approaches q_j in its positive radial neighborhood as g(s)>0 and tends to0. The inner two and outer two main components also approach their appropriate q_j, giving genuine five support, not just upper bounds. No other hue approaches any q_j from either side. The five local sectors have the same exact circle signs as in the companion's q_j rows; alternatively their labels and actual arc centers here directly give the same geometry. At r=R the only closure hues again are the indicated outer ones, at most two.

The only high points (support at least3) are therefore p and q_j. All are witnessed: each q_j sees full p at distance one for every hue of its list; p sees all six hue labels in the union of its six rim support lists. No full point lies at unit distance from p, because its entire unit ring has just binary arc interiors and the six exact-five vertices.

Every genuine unit-circle interface is balanced. Check explicitly:
* Each inner EVEN cusp hue h={0,2,4}, centered angular direction 60h+90°, has boundaries θ=60h+90°−A(r) and θ=60h+90°+A(r). The lower is the polar unit circle r=2 cos(θ−60h) centered q_h, and the upper is r=2 cos(θ−(60h+180°)) centered q_(h+3). (For a unit center q at direction θ_q the circle through p is r=2 cos(θ−θ_q) for r>0.) The lower separates cusp h from previous broad h−1, the upper from following broad h+1. Both centers omit h+3 (q_h even and q_(h+3) odd), so both adjoining labels are supported at their respective centers. These are exactly the six retained inner unit-circle germs from the earlier alternating local cell table, now continued to the unit rim.
* For any outer gap about heading 60j, its RIGHT boundary is θ=60j+g(s)=60j−30°+A(s), hence circle centered q_(j+1). It separates the gap hue (j for j even, j+3 for j odd) from the next main hue j+2. If j is even the center q_(j+1) is odd and omits j+1; if j is odd the center is even and omits j+4. In both cases it supports both adjoining hues.
* The gap's LEFT boundary is θ=60j−g(s)=60j+30°−A(s), the circle centered q_(j−1). It separates the corresponding gap hue from the previous main hue j+1. If j is even the center is odd and omits j−1; if j is odd the center is even and omits j+2. Again both adjoining labels are supported.
* The rim arcs on S(p,1) separate inside hue j−1 and outside j+2 and are balanced since p is full.

There are no other genuine interfaces inside the domain because the indicated interval tilings partition every radius with fixed order away from the explicit vertices. At each q_j the two rim arcs, one inner arc and two exterior arcs give its five distinct local regions as in the alternating fixture. No artificial outer-domain boundary is counted as an interface.

Hence this is a complete-disk continuous realization of the isolated ALTERNATING six-five rim exception, with the same full p, exact-five q_j, balanced arcs and witnessed high sites as in the earlier partial vertex/collar construction. The full disk proof has verified all interior-vs-collar unit pairs by explicit continuous distance inequalities rather than an assumption that local properness suffices.

## 6. Limits

This construction and the companion simple full disk realize both surviving local rim branches on an entire radius-3/2 disk. Neither is a global six-coloring, nor does this show any specific larger disk cannot be colored. It is stronger locally than the separated alternating collar example, filling the whole intervening area. Any proposed elimination of the isolated full six-five rim must use geometry beyond these compatible local disk models or a genuinely global obstruction. No general full support existence, plane upper bound, or finite seven-color witness is claimed.