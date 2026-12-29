# Twenty-five arbitrary unit directions are GOOD; actual relation rank fourteen is six-colourable

Research manuscript, 29 December 2026. Developed with GPT-6.2 Astra Ultra; not peer-reviewed. Independent proof reviews: [first](signed-wave-25-and-rank14-cold1.md), [second](signed-wave-25-and-rank14-cold2.md). The pure 25-direction construction is independent of the earlier six-direction flatness input; the rank-fourteen inference uses the prior [rank-thirteen theorem](six-colors-relation-rank-thirteen.md) with its explicitly inherited Wang–Xue [arXiv:2612.28987v1](https://arxiv.org/html/2612.28987v1) dependency. The exact geometric construction is in the accompanying manuscript signed-variable-height-wave-palette.md. The accompanying standalone exact checker is verify-signed-wave-five-heights-25.js. This is an improved universal bound, not a solution of the whole-plane Hadwiger–Nelson question.

## 1. Continuous rotation averaging, with exact constants

Let an arbitrary finite set of N<=25 distinct unoriented unit directions be given. Choose rotated orthonormal axes, orientation angle uniform modulo pi. Orient each listed unit vector to have nonnegative horizontal coordinate, and denote its absolute vertical magnitude by s in [0,1]. The probability that one direction has s in the open interval (1/4,117/200) is exactly
    (2/pi)(arcsin(117/200)-arcsin(1/4)).
This follows by counting the arcs of the absolute sine on a period of length pi. Put Bmax=117/200.

The difference delta=arcsin(117/200)-arcsin(1/4) is strictly below 3pi/25. Here is a completely rational verification of the numerical inequality. Let G(t)=sqrt(1-t^2). Because (969/1000)^2>15/16 and (81/100)^2<1-(117/200)^2, we have
    sin(delta)=(117/200)G(1/4)-(1/4)G(117/200)
       < (117/200)(969/1000)-(1/4)(81/100)
       =72873/200000 <73/200.
On the other hand pi>3.14, so 3pi/25>471/1250 and this angle is in (0,pi/2). The ordinary Taylor lower bound sin x>=x-x^3/6 at x=471/1250, and 471/1250<2/5, give
    sin(3pi/25)>sin(471/1250)
      >471/1250-4/375
      =5492/15000 >5475/15000=73/200.
Both delta and 3pi/25 lie in (0,pi/2), where sine increases strictly; the desired bound follows. No floating arithmetic or numerical library estimates enter this averaging step.

Thus the expected number of interior heights is strictly below (2*25/pi)(3pi/25)=6. Some actual rotation has at most five listed directions with heights in (1/4,Bmax). It may have directions exactly on either endpoint: those duplicate the default endpoints in the following scalar test and need no further count. Repeated heights are permitted and signs may agree or differ, including opposite-slope reflected directions.

## 2. Exact universal five-height scalar lemma

**Lemma.** For every five real numbers in the closed interval [1/4,Bmax], augment their nondecreasing sorted list with the two default endpoints 1/4 and Bmax, making seven ordered values t_0,...,t_6. There exists b in [1/2,Bmax] and W satisfying all sign-independent sufficient lower and upper bounds of Section 5 in the geometry manuscript. In particular, no restriction on the signs of the middle-height directions is needed.

An actual list of fewer than five interior heights can be padded by copies of 1/4; these merely duplicate its default endpoint constraints. Even arbitrary extra middle heights would strengthen the sufficient test, so proving five is enough. Lower actual heights outside the counted window are irrelevant because b/2>=1/4 and A is capped by the default 1/4; upper heights outside are irrelevant because b<=Bmax and B is bounded below by the default Bmax. The geometry manuscript explicitly treats the possible equalities s=b/2, s=b with LOW/HIGH rather than middle cases, and removes the horizontal seams at profile jumps.

### Proof of the lemma by finite exact continuous-box exhaustion

For fixed sorted heights, the geometry manuscript proves incompatibility of the lower and upper W bounds precisely when at least one nested pattern
    k<i<=j<l
satisfies
    G(t_i)+G(t_j)>G(t_k)+G(t_l)
and b lies in its OPEN interval
    ( max(t_l, 2(t_k+t_l)/3), min(2t_i, 2(t_i+t_j)/3) ).
There are exactly 70 index patterns on seven ordered values (35 with i=j, 35 with i<j). This includes all possibilities, even for duplicate heights: a genuine conflict must have strict value nesting, hence strict indices at the outer ends. Keeping redundant patterns when values coincide is harmless. A b is feasible if outside every such interval. The lower/upper bounds are nonempty because of the defaults, and the inequalities needed on W are non-strict. All strict comparisons appear only in whether a bound becomes active.

It remains to certify that no such actual seven-value list can cover the entire CLOSED b-range [1/2,Bmax] by these bad OPEN intervals. We cover the entire sorted five-dimensional closed domain by interval boxes using a count-preserving subdivision. Exact arithmetic is used throughout the proof below. Here a box is encoded as an ordered list of triples (L,H,c), giving c consecutive sorted actual values in the common interval [L,H]. The number of represented values is always exactly five and groups remain ordered by their disjoint-interior intervals. We use common denominator D=200*2^64. The initial box consists of all five values in [50*2^64,117*2^64] in units 1/D.

To certify a box, expand every ordered index into a lower/upper pair (L_i,H_i) in these integer units, inserting the two fixed defaults as singleton intervals. For every endpoint q we calculate exact lower and upper integer bounds on D*G(q/D)=sqrt(D^2-q^2) using integer floor square root; the upper bound is the same integer if exact, otherwise one more. The routine checks the defining square-root inequalities. Monotonicity of G gives
    D*G(t_i) <= upperSqrt(L_i),
    D*G(t_i) >= lowerSqrt(H_i).
Therefore an index pattern can be discarded if
    upperSqrt(L_i)+upperSqrt(L_j)
      <= lowerSqrt(H_k)+lowerSqrt(H_l).
This comparison suffices for impossibility of the STRICT actual radical inequality. When it fails we make no inference that the pattern is real; we conservatively keep it as a potential conflict.

For every retained pattern form the OPEN interval (lo,hi) in b-units scaled by 3D:
    lo = max(3L_l, 2(L_k+L_l)),
    hi = min(6H_i, 2(H_i+H_j)).
Any actual bad interval for any list anywhere in this box is contained in this enlarged interval, by the monotonicity of every affine endpoint in its appropriate variables and because both intervals have strict endpoints. Empty intervals, intervals ending at or below the lower b-bound, and intervals starting at or above the upper b-bound can be discarded. The retained conservative union covers all actual possible bad values of b across the whole box.

Test this union by sorting its intervals by lower endpoint. Start e=3D/2. If the next interval starts at or beyond e, then e is an uncovered point (both endpoints are open), so certify the box. Otherwise replace e by the larger of e and the interval's upper endpoint. A connected chain covers the closed target interval only when e becomes strictly greater than 3D*Bmax; equality leaves the endpoint uncovered unless a later interval overlaps it strictly. At end of the list, if e did not exceed this upper endpoint, the box is certified. This sweep is exact for the finite union of open intervals in a closed target. The use of OPEN enlarged intervals is essential: if consecutive endpoints coincide their common point remains admissible, which agrees with the exact geometry and the non-strict W inequalities.

If the box is not certified by this conservative union, subdivide rather than drawing a negative conclusion. Choose a group maximizing c*(H-L)^2, with ties resolved by first occurrence. Split its interval at the exact integer midpoint M=(L+H)/2. For each h from 0 through c, make a child with h sorted values in [L,M] and c-h sorted values in [M,H], deleting the empty groups. All parent lists lie in the union of these finitely many children because the values are sorted. Lists with equality at M may belong to multiple children, which is harmless for coverage certification. Since all other groups are unchanged, this preserves the complete box domain. The program rejects any unresolved, indivisible or odd-sum midpoint instead of silently accepting it.

The provided standalone BigInt checker starts from the full domain; it uses no preselected certificates, sampled angles, tolerances, approximate trigonometric values, or floating inference. Every leaf is certified by the above conservative-union argument, and every internal node is covered by its generated children. The author ran the exact checker from its frozen persistent source. Exact output:
    nodes 25732
    certified leaves 13164
    maximum depth 39
    nested patterns 70
    radical-bound pattern tests 1801240
    retained conservative intervals 239461
    distinct integer square-root endpoints 160
    unresolved frontier 0

The checker asserts the counts and an empty frontier at termination. No depth cutoff or assumed termination is used to accept a box. The finite closed domain has thus been fully certified, proving the lemma for all real ordered heights, not just grid values. The subdivisions are simply a rigorous covering certificate whose boxes contain every real input list, and each leaf's enlarged intervals miss an explicit (integer-scaled) b-value. Actual W can then be chosen anywhere between the maximal active lower and minimal active upper bound for that list.

## 3. Universal twenty-five-direction theorem

For the original arbitrary N<=25 menu choose the rotated frame from Section 1. The five-height lemma chooses b and W for the sign-independent version of the scalar test. It implies the signed sufficient test because the latter asks for only same-sign middle pairs. Apply the exact wave construction: both independently constructed monotone profile halves produce actual off-seam proper colours for all listed directions, and the colour torus has two safe continuous loops with linearly independent winding vectors. Hence the menu is GOOD in exactly the earlier stable safe-loop palette sense. Generic common translation avoids seams for all countably many points of the subgroup generated by the directions, and separate cosets may use that same colouring with translated origins.

In particular a finite plane unit-distance graph requiring seven colours must have at least 26 distinct unoriented actual unit-edge directions. This improves the independently double-reviewed preceding 23-direction universal result by two. It does not claim that a 26-direction obstruction exists, nor that a menu failing this particular wave test requires seven colours.

## 4. Universal relation-rank-fourteen theorem

Use the earlier dual-reviewed hereditary density / minimal non-GOOD theorem in six-colors-relation-rank-thirteen.md. Let any finite actual direction menu S have integer relation rank
    s=|S|-dim_Q span_Q(S) <=14.
Orienting vectors once does not change this rank or colourability.

If S were not GOOD, choose an inclusion-minimal non-GOOD sub-menu F. Its actual relation rank s_F is no larger than s: the relation lattice supported on that subset embeds into the full actual relation lattice by extension with zeros. The previously reviewed minimality theorem gives
    |F| <= 2s_F-3.
Specifically every proper sub-menu of such an F is GOOD; the two-rational-basis absorption theorem with arbitrary targets forces the strict projected-rank budget from every proper core, yielding hereditary density of proper sub-menus if total |F|-2r_F<=2; that case would give a six-band character and its verified product palette, contradiction. Thus |F|-2r_F=s_F-r_F>=3 and the displayed count follows. The previous proof applies to the class of all palettes having the same defining two-dimensional torus, null seam, and independent safe-loop properties, so the newly verified wave palette qualifies without any change to its induction or closure argument.

By the new universal twenty-five-direction theorem a non-GOOD F has at least 26 directions. Consequently
    26 <= |F| <= 2s_F-3 <= 25,
a contradiction. Thus every actual finite direction menu of relation rank at most fourteen is GOOD and in particular ordinarily six-colourable, with no bound on direction count.

A finite genuine plane unit-distance graph requiring seven colours must therefore have actual integer direction-relation rank at least fifteen. The density condition and count argument concerned only inclusion-minimal non-GOOD menus, not arbitrary non-six-colourable graphs: they may contain unrelated extra directions. GOOD is a sufficient construction property and not claimed equivalent to ordinary six-colourability. This theorem gives neither a six-colouring of the entire plane nor a seven-chromatic witness.
