# Full-square residual radius bound 3 via overlapping safe winding bands (v4)

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen 26 December 2026. This strengthens the prior purely geometric absolute radius bounds v1<32, v2<5 and v3<4. It does not use angular rank, number-field assumptions, or local arithmetic. The proof is analytic with exact elementary trigonometric inequalities and uses the existing exact square selector classification.

## Statement and geometric input

Any finite non-six-colorable marked unit-distance graph in the h=8,d=7 full-square residual has five distinct rooted radii with **minimum <1 and maximum <3**. In fact every core root is <2, since it has an actual cross to the minimum root unless it equals that root, and any actual cross gap is <=1.

Use the exact menu/selector facts established in radial-rank-eight-seven-full-square-five-roots.md and verify-rank-eight-seven-square-nine-paths-triangle.js (PASS). The five roots comprise a core triple and two outsiders; all nine actual cross types other than outsider pair exist. Any three roots except the core triple have an available selected rooted path, and the core triple has a genuine selected triangle. Other selector components extend independently as before. Therefore finding any three rooted radii in a single band in which all self and cross unit distances have a common proper three-coloring suffices.

## 1. Safe equal-shift annular bands

For real x>=4 set c=2*pi/3, φ_x=c/x,
    L_x=1/(2*sin φ_x),
    U_x=(1/2)*cot φ_x+sqrt(3)/2.
Both are strictly increasing and unbounded, and L_4=1. For each integer n>=4, every unit chord between any two radii r,s in [L_n,U_n] (including r=s) has unsigned angular displacement δ in [φ_n,2φ_n]. Hence multiplying angles in turns by n, with colors on the three half-open thirds of the phase circle, gives a common proper three-coloring on all rings in the band. Both signs and endpoints are included.

Proof of the chord bound. Write φ=φ_n, L=L_n, U=U_n. All r,s>=L>=1. For a real unit chord, the exact squared-length formula at angular displacement α is r²+s²−2rs cos α, increasing with α on [0,pi]. At α=2φ,
    r²+s²−2rs cos(2φ)=(r−s)^2+4rs sin²φ >=4L² sin²φ=1.
At α=φ, the same quadratic is convex in each variable separately; its maximum on [L,U]^2 occurs at a corner. The mixed corner (L,U) has value exactly 1 because U=L cosφ+sqrt(1−L²sin²φ)=L cosφ+sqrt(3)/2. The (U,U) corner is at most 1 since U<=1/(2 sin(φ/2)); (L,L) then is also at most 1. To check U's asserted bound for φ<=pi/6,
    1/(2sin(φ/2)) − (1/2)cotφ
      = [2cos(φ/2)−cosφ]/(2sinφ) >=1>sqrt(3)/2.
Here writing b=cos(φ/2) gives numerator 1+2b−2b²>=1 and denominator<=1. Thus the squared-length formula at φ is <=1 for all corners, hence throughout. Monotonicity yields φ<=δ<=2φ. The corresponding n-wound phase difference lies in [1/3,2/3], proper under common coloring.

## 2. Two inequalities between successive bands

For every integer n>=4 we claim
    U_(n+2) > L_(n+1)+1,                    (A)
    U_n > L_(n+3).                          (B)

First, the real derivatives on x>=4 satisfy
    L'_x = c*cos(c/x)/(2 x² sin²(c/x)) <= 1/(2c)=3/(4pi);
    derivative of (1/2)cot(c/x) = c/(2x² sin²(c/x)) >= 1/(2c).
For the first use y=c/x<=pi/6<1 and y² cos y <= sin² y. This elementary estimate follows from sin y>=y−y³/6 and cos y<=1−y²/2+y⁴/24: dividing the squared sine bound by y² gives >=1−y²/3, while the cosine upper bound is <=1−11y²/24. The second derivative bound uses sin y<=y. Thus f(x)=(1/2)cot(c/(x+1))−L_x is nondecreasing on x>=4.

For (A), U_(n+2)−L_(n+1)=f(n+1)+sqrt(3)/2 >= f(5)+sqrt(3)/2. At x=5,
    2 f(5)=cot(pi/9)−csc(2pi/15)>27/100.
For an exact rational verification use pi/9<7/20, 2pi/15>2094/5000 (e.g. 333/106<pi<355/113). Taylor bounds and monotonicity give
    cot(pi/9) >= [1−(7/20)^2/2] / [(7/20)−(7/20)^3/6+(7/20)^5/120],
    csc(2pi/15) <= 1 / [(2094/5000)−(2094/5000)^3/6].
The difference of these explicit rationals exceeds 27/100 by positive denominator cross multiplication. Since sqrt(3)>173/100, f(5)+sqrt(3)/2>1. This proves (A).

For (B), integrating L'_x<=3/(4pi) gives L_(n+3)−L_n<=9/(4pi)<sqrt(3)−1. On the other hand
    U_n−L_n = sqrt(3)/2−(1/2)tan(φ_n/2)
             >= sqrt(3)/2−(1/2)tan(pi/12)=sqrt(3)−1.
Strict comparison proves (B). The elementary numeric inequality above follows already from pi>333/106 and sqrt(3)>173/100.

## 3. Five sorted radii and interval pigeonhole

Write five radii in increasing order r_1<...<r_5. Since only one possible pair type (the outsider pair) is absent, we always have
    r_4−r_1<=1, r_5−r_2<=1.
Indeed if r_4−r_1>1 then also r_5−r_1>1, giving two absent possibilities, contradiction; the other inequality is symmetric. Overall spread r_5−r_1<=2 by any intermediate core root.

Assume all five radii>=1. For each of the first three let i,j,k be respectively the largest integer n>=4 with L_n<=r_1,r_2,r_3; thus i<=j<=k, and r_1<L_(i+1), r_2<L_(j+1), r_3<L_(k+1).

If no band contains three radii, its lower endpoint at or before the first of three consecutive roots forces the third above the band upper endpoint. In particular,
    r_3>U_i, r_4>U_j, r_5>U_k.
If j>=i+2, monotonicity and (A) give U_j>=U_(i+2)>L_(i+1)+1>r_1+1>=r_4, contradiction. Hence j<=i+1. Similarly if k>=j+2 then U_k>r_2+1>=r_5, contradiction. Hence k<=j+1<=i+2. Consequently
    r_3 < L_(k+1) <= L_(i+3) < U_i,
contradicting r_3>U_i. Thus some one safe band contains at least three of the five roots.

Their actual selector colors by Section 1, so the original graph is six-colorable. This contradiction proves min radius<1; global spread<=2 gives all roots<3. Every core radius<2 by an actual edge to the minimum root.

## Scope

This improves earlier bound 4 without numerical search or angular rank. It leaves small-radius configurations with some root below 1 unresolved. In particular the actual rank-one algebraic-unit branch is not yet closed.
