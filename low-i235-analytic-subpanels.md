# Two analytic subpanels of the low-radius i=2,j=3,k=5 square case

> AI-assisted research manuscript, independently checked internally; not externally peer-reviewed.

Frozen partial geometry, 26 December 2026. Not a full exclusion of this bin. Use the double-audited safe winding bands and sorted bin reduction, plus exact nine-path selector including both-outsider leaves centered at each core root. Here r1<...<r5, i,j,k bins of first three roots, L2=1/√3, L3=(2sin(2π/9))⁻¹, L4=1,L5=(2sin(2π/15))⁻¹,L6=(2sin(π/9))⁻¹, U3=L6,U5=(1/2)cot(2π/15)+√3/2. Thus r1∈[L2,L3), r2∈[U5−1,1), r3∈[L5,L6), r4∈(L6,L3+1), r5∈(U5,2). All actual roots satisfy r4−r1≤1,r5−r2≤1. Outward rational conservative bounds r1≥.577,r2≥.989,r3≥1.229,r4≥1.46,r5≥1.989, r4≤1.778,r5≤2; established by the same rational trig constants checks used in previous radius-band manuscripts. Outsider pair forced (r1,r5), since U5−L3>1. Therefore r2,r3,r4 are cores. There are two opposite orientations of the outsider-cycle selectors.

## 1. One orientation eliminated by common winding 5

The triple r3,r4,r5 is a genuine available rooted path, middle either r3 or r4. If middle r4, it colors immediately by winding n=5, with self and both cross single angular turns in I=[1/3,2/3] modulo1.

Indeed r3,r4∈[L5,U5], so their self and mutual cross edges use the prior safe n5 common-phase band. For r4,r5 both in [1.46,2] and both ≥L5, write φ=2π/15. At angular displacement 2φ the squared chord length is ≥4L5²sin²φ=1. At φ the quadratic squared chord length is separately convex in (r,s), maximum on [1.46,2]^2 at a corner. Equal corners have squared chord length ≤16sin²(π/15)<16(22/105)²<1. At the mixed corner (73/50,2), squared chord length ≤(27/50)²+4(73/50)·2·(22/105)²<1 by exact rational multiplication. Thus every actual unit chord on the pair r4,r5, including their self edges, has unsigned angle in [φ,2φ]. The common proper winding 5 colors the full selected path. This eliminates the cycle orientation with middle r4 even without any finite subdivision. The opposite orientation with middle r3 is separate.

## 2. Both orientations eliminated when r1≤0.63

The path with middle r2 and leaves r1,r5 (both outsiders) is always one of the nine available selectors. It can be colored by winding n=8 for r1≤63/100, with all three self phases in I, r1–r2 cross phase in I, and r2–r5 cross phase within ±1/6 of an integer (so add constant half-phase on that leaf). Let θ(r)=arcsin(1/(2r))/π, the unsigned self angular turn.

- r1∈[L2,.63] implies θ≤1/3 and θ≥7/24. The latter follows since sin²(7π/24)=(4+√6−√2)/8<(4+2.45−1.414)/8=0.6295 < (50/63)². Hence 8θ∈[7/3,8/3].
- r2∈[.989,1] implies θ≥1/6 and θ≤1/5 (since sin(π/5)≥π/5−(π/5)^3/6>0.58>1/(2·.989)). Hence 8θ∈[4/3,8/5]⊂[4/3,5/3].
- r5∈[1.989,2] implies θ∈[1/24,1/12], since sin(π/24)<π/24<1/4 and sin(π/12)=(√6−√2)/4>1/(2·1.989). This gives 8θ∈[1/3,2/3].

For the cross r2,r5, their gap≥.989. If β is any actual unsigned unit angular displacement, sin²(β/2)≤(1−.989²)/(4·.989·1.989)<.0028<(.065)²<sin²(π/48); last bound by Taylor sin≥x−x³/6. Thus β/(2π)<1/48 and its 8-fold phase<1/6. A leaf phase offset 1/2 sends both orientations into I.

For the cross r1,r2, the cosine C=(r1²+r2²−1)/(2r1r2) is increasing in each variable over [.577,.63]×[.989,1] by partial derivative signs. At lower corner (.577,.989), C>0.27>cos(5π/12)=(√6−√2)/4. At upper corner (.63,1), C=.315<1/2=cos(π/3). Therefore actual β∈[π/3,5π/12], so its 8-fold single angular turn lies in [4/3,5/3]. Both central–leaf cross types proper after the chosen leaf phase offsets, and self phases unaffected by offsets. All other selector components extend as before.

Consequently any remaining i2,j3,k5 candidate is in the middle-r3 orientation and r1>.63. This is a rigorous analytical partial restriction, not a complete i235 or square closure. No numerical search used.
