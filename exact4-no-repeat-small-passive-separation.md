# Exact-four vertices have no repeated cusp, and nearby passive4 centers cannot share a missing pair

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. A regular-map structural result, not a theorem on arbitrary pointwise six-colorings of the plane.

## 0. Setting, precise conclusions, and dependencies

Use the previously checked locally finite semialgebraic Jordan open-hue map of the plane. Its six disjoint actual open hue sets U_i have dense union and no actual unit pair of the same hue, with F_i=cl U_i and L(x)={i:x∈F_i}. True vertices have at least three support hues. We use the prepared sector profile: a repeated hue occurs exactly twice, both zero-opening sectors with antipodal limiting directions, every singly occurring sector has limiting width at most π, and exact-four true vertices have at most ONE repeated hue. The small-radius angular sector decomposition is in cyclic order, with their limiting widths summing to 2π. In the balanced-only preparation, every nontrivial unit-circle edge has both adjacent hues supported by its circle center. An exact-four site x is passive if there is no nontrivial unit-circle boundary arc centered there, active otherwise. Its missing pair M_x is the two-element complement of L(x).

The conclusions:
1. Every exact-four vertex, passive OR active, has its four supported hues in exactly four single-occurrence sectors. Thus its true degree is exactly four, not merely at most five. In particular **no repeated cusp at an exact-four vertex**. No requirement on the number of five-plus sites elsewhere.
2. Two distinct passive4 sites with the SAME missing pair cannot have center separation strictly between zero and one. This auxiliary theorem does not require a common switch; it uses the actual finite binary circle traces and an orientation-preserving cross-circle relation.

We do not claim a contradiction for the high/active branch, nor for arbitrary maps not admitting the stated preparations. The no-repeat result tightens the exact-four valence from ≤5 to 4. The earlier manuscript already forced a balanced arc with an equilateral-apex passive source; that is NOT claimed here as new.

Dependencies:
- Checked fixed incident near/far sign and synchronization, closure-to-open unit exclusion, radial sector structure, degree normalization and exact-four at most one repeated hue: curvilinear-wedge-degree-preparation.md; dual-angular-valence-pressure.md.
- Joint marked balanced-only preparation: joint-marked-balanced-preparation.md.
- Binary-rim switches, near/far source pair, and adjacent cross-sign exclusion: binary-rim-balanced-escape.md, Sections 1–3 (public binary-rim-balanced-escape.md).
- Credit Sokolov–Voronov, arXiv:2502.01958, DOI 10.1016/j.disc.2026.115321, Proposition 5/Lemma 2 and relevant earlier map-type circle geometry. Their binary-rim geometry and our prior extended binary-rim theorem are dependencies, not newly invented here.

## 1. Exact angular restrictions and passive binary circle facts

For unit-separated x,y with a common supported hue h, every actual incident h region at x has the same strict sign relative to S(y,1), and at y relative to S(x,1) the sign is the same. This is the checked fixed-sign lemma. For any limiting ray e at x of such a region, with n=y−x unit,
                    NEAR ⇒ n·e≥0; FAR ⇒ n·e≤0,
from the exact squared-distance expression. Every limiting sector of hue h at x is constrained by that inequality, including zero-opening limits.

A singly occurring hue with limiting sector width w∈[0,π] and sector center direction c has its permissible NEAR rim normals in a closed interval centered at c of width π−w, FAR normals in the antipodal interval of equal width. A repeated hue with opposite zero-opening directions e,−e has its permissible shared unit normal ONLY in the antipodal pair perpendicular to e, regardless of sign. These are the earlier dual-angle restrictions; positive-length arc occurrences require a positive-measure angular interval of such normals.

At passive4 p, the two missing hues M_p occur as actual interiors on its unit circle except finitely many boundary intersections (local finiteness, semialgebraicity, and no arc centered p). A supported hue cannot be actual at unit distance from p, by closure-to-open exclusion. The actual two-color word on consecutive open arcs swaps the two missing labels under rotation by 60°, and at every genuine switch a full orbit q_0,…,q_5 of six regular-hexagon switch sites occurs. There is at least one such orbit; otherwise the generic binary word would be constant and +60° would not swap labels. All six q_i support M_p and at least two distinct source hues, one appearing strictly NEAR and one strictly FAR relative to p, by the exact both-side wedge lemma of the binary-rim manuscript. When q_i is exact-four, its source pair is precisely {I_i,O_i}, with I_i the unique NEAR source hue and O_i the FAR one. In that exact-four case their synchronized signs at p relative q_i are also NEAR and FAR, respectively.

If q_i,q_(i+1) are adjacent exact-four switches, the checked cross-sign exclusion is
                  I_i≠O_(i+1), O_i≠I_(i+1).
Indeed those two sites are unit separated, and the both-side wedge witnesses give opposite strict distance signs relative the opposite site if such equality occurs, contradicting synchronization for their common source hue. We use this precise prior result, which does not require all other wheel sites exact-four.

## 2. A four-support repeated cusp forces one broad π sector

Suppose some exact-four x has repeated hue H, necessarily its only repeated hue. The remaining three hues each have one sector, with widths summing to 2π. Each width is at most π, some can be zero. H's two cusp directions e,−e are antipodal and must be limiting boundaries of the positive-width sector intervals: the limiting intervals of the cyclic radial decomposition partition the direction circle into disjoint open interiors and common endpoints, with zero-width sectors sitting at the endpoints, not in the interior of another interval. (The radial order follows by taking sufficiently small centered circles meeting the finitely many incident semialgebraic half-edge germs exactly once.)

If all three singly occurring sectors have positive width, the two antipodal boundary rays divide the direction circle into two semicircles. Each positive sector lies entirely in one semicircle, since these rays are interval endpoints. There are three sectors total, so one semicircle consists of precisely one sector. If some single sector has zero width there are only two positive ones, both necessarily of width π by the width sum, and the cusp directions are their shared opposite endpoints. In all cases choose a singly occurring hue G whose sector fills one semicircle and has endpoints exactly e,−e. Call n the unit normal pointing to its middle, so G's sector contains n and excludes −n. Both H and G can share unit support with x ONLY at x±n by the dual restrictions: H has antipodal rays perpendicular to n; G has widthπ, so its NEAR/FAR normal intervals are two singleton opposite directions. The two other singly occurring hues C,D partition the complementary semicircle into contiguous intervals (allowing one of zero width), whose widths c,d sum to π.

## 3. Passive4 cannot repeat, even if some wheel sites have five-plus support

Let x=p passive and suppose the preceding repeated-H profile. Consider an arbitrary regular six-switch orbit on S(p,1). For each q_i different from p+n,p−n, neither H nor G is supported at q_i. Both missing hues M_p and at least two distinct source hues must occur there, so q_i has precisely the two other source hues C,D and the missing pair M_p. In particular q_i is exact-four, and {I_i,O_i}={C,D}.

If neither axial point occurs in the orbit, all six q_i have this source pair. Across adjacent q_i the prior cross-sign exclusion prevents its ordered I/O pair from reversing, since there are only the two labels. The ordered pair is constant around the wheel. Its NEAR hue at p relative all six neighbors must have limiting direction e' satisfying (q_i−p)·e'≥0 for all i. Since the six directions contain three pairwise nonparallel antipodal pairs, this allows no nonzero ray at all, contradicting the existence of that hue at p.

Otherwise the orbit contains both axial points, antipodal. Renumber so q_0=p+n and q_3=p−n. The two consecutive q_1,q_2 are off the axis, exact-four with source pair {C,D}, and again their ordered I/O pairs coincide. Their directions relative n are respectively 60° and 120° (choose the cyclic orientation), with scalar products with n respectively +1/2 and −1/2. The scalar products with −n reverse signs. Thus neither +n nor −n can be a limiting ray of C or D: each hue must satisfy the same sign of scalar product with BOTH directions, since the I/O pair coincides. The repeated H only has limiting rays e,−e perpendicular to n. And G excludes −n. Therefore −n is not a limiting ray of any of the four actual hues near p, contradicting density of the actual open union. More formally any direction is approached as a limiting direction by actual interior points arbitrarily near p (choose shrinking open angular/radial cones and use density; pass to a subsequence with one of the finitely many hues). All four limiting directional sets are closed, so the explicit missing direction contradiction is exact.

This excludes every passive4 repeated cusp, regardless of high support elsewhere, and without needing to assume the extra double-FAR witness normalization. In particular no assumption that q_0,q_3 have exact-four support was made.

## 4. Active4 cannot repeat either

Suppose x active4 and repeated. In the profile of Section 2, H and G may be supported on S(x,1) only at the isolated antipodal directions ±n. Therefore no positive-length balanced arc can have either H or G as its actual adjacent hue: every interior point of such an arc supports both of its labels. Apart from finitely many true vertices/contacts, every arc centered x is balanced and hence its adjacent actual hues must be among L(x). The only remaining possibility is the pair C,D of the contiguous single sectors partitioning the complementary semicircle.

Let their widths c,d sum to π. Their sector-center directions have minor separation π/2, also when one sector has width zero and lies at the endpoint of the other. The center of the NEAR interval for C and the FAR interval for D then also have angular minor separation π/2. Their respective halfwidths (π−c)/2 and (π−d)/2 have sum π/2. These two closed intervals cannot overlap in a positive-length angular interval: their interiors are disjoint, since a direction strictly inside both would by circular angular triangle inequality place their centers at distance strictly less than π/2. At most isolated endpoint directions occur. The same is true for NEAR D and FAR C. But at every generic point of a balanced arc labeled C,D, the inside adjoining hue must have NEAR sign at the center relative the arc point and the outside hue must have FAR sign, by synchronization. The positive-length arc would therefore give a positive-length set of angular directions lying in one such intersection (or the union of the two intersections), impossible.

Thus active4 vertices also cannot repeat. Since each of their four supported hues occurs, they have four single-occurrence sectors and true degree four. Together with Section 3 this proves the first conclusion.

## 5. Two same-missing passive4 centers cannot be distance <1

This theorem does not depend on any tangent-cone assertion or no-repeat result. Let p,p' distinct passive4 centers with the same missing pair, and suppose 0<d=|p−p'|<1. Normalize p=0,p'=(d,0). Parametrize S(p,1) by q(θ)=(cosθ,sinθ). Each of the two circles has a finite binary missing-color actual word apart from finitely many exceptional boundary points. Let b(φ) denote the binary word on S(p',1), as a locally constant arc-label function away from its finitely many genuine switches (assign the same arc label at isolated nonswitch exceptions if desired for the word, not as an actual plane hue). Its genuine switch set is nonempty finite and contains regular six-orbits; +60° flips labels and +120° preserves them away from the finite switch/exception set.

Put v(θ)=q(θ)−p', t=|v|, α=arg v with a continuous degree-one angular lift. Since 0<d<1, t∈[1−d,1+d]⊂(0,2). The two distinct intersections of S(q,1) with S(p',1) have angles
            φ_±(θ)=α(θ)±γ(θ),    γ=arccos(t/2).
Both maps φ_± on the angle circle are orientation-preserving diffeomorphisms. Indeed, with c=cosθ,
            t²=1+d²−2dc,
            α'=(1−dc)/t²>0,
            γ'=−d sinθ/(t sqrt(4−t²)).
The sign of α'^2−γ'^2 is that of the numerator
   (1−dc)^2(4−t²)−d²(1−c²)t²
   =4(1−dc)^2−t⁴
   =[2(1−dc)−t²][2(1−dc)+t²]
   =(1−d²)[2(1−dc)+t²]>0.
Thus α'>|γ'| and each derivative positive. They have degree one as α does and γ periodic, so are bijective smooth circle maps with smooth inverses.

Outside a finite set of θ, all three points q(θ) and the two cross neighbors at angles φ_±(θ) are actual binary missing-hue points. The exceptions for the two cross neighbors have finite inverse images because φ_± are diffeomorphisms. Both neighbors are unit from q, so by actual properness both must bear its OPPOSITE binary hue. Hence
                       b(φ_+(θ))=b(φ_−(θ))
outside a finite set. Using the +120° invariance of the word b, form the orientation-preserving circle diffeomorphism
                       T(u)=φ_−(φ_+^{-1}(u))+2π/3.
For all u outside a finite set b(T(u))=b(u). It permutes the genuine finite switch set: if s is a switch and T(s) a nonswitch, arbitrarily short intervals immediately left/right of s have different actual word labels, whereas their T-images sufficiently near T(s) would lie in a single same-label word interval, contradicting the equality off a finite set. Thus T sends switches to switches, and injectivity on a finite set makes it a permutation. Every switch is periodic under T.

The fixed points of T correspond exactly to 2γ=2π/3 modulo 2π. Because 2γ∈(0,π), this is just t=1. Equivalently cosθ=d/2, which has exactly two solutions modulo 2π. In particular T has a fixed point. An orientation-preserving circle homeomorphism with a fixed point has no periodic points other than fixed points: cut at one fixed point to obtain an increasing interval homeomorphism fixing the endpoints; if its value at an interior point is larger or smaller than that point, the iterates are strictly monotone and cannot return. Applying this to each switch, all switches are fixed, so there are at most two. But the passive binary word has at least six genuine switches. This contradiction proves the small-separation theorem.

The exceptional finite boundary points were never assigned true plane labels. This argument is robust to their presence, because the orientation-preserving cross maps carry finite exceptional sets to finite sets and a genuine switch is determined by its two actual one-sided arc labels.

## 6. Scope at freeze

The new proven conclusions are the absence of a repeated hue at any exact-four true vertex in the prepared balanced-only map (true degree exactly four), and the same-missing-pair passive4 center separation bound 0<d<1. The earlier checked binary-rim balanced-edge escape with equilateral apex remains available unchanged. No switch-capacity or six-active-rim conclusion is asserted. No full six-color exclusion is asserted.
