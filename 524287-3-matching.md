# 524287, part 3: the matching of an absent alternating hue

[Overview](524287-full-exclusion.md) · [Previous](524287-2-gates.md) · [Next](524287-4-saturation.md)

In a dense-open proper sample let F be one closed hue. A mark means that membership in F alternates on the unit circle on dense open charts under the 60° shift. Use positive angles in degrees.

**Claim.** A marked center r outside F has at most one unit neighbor which also marks this hue. Thus the unit-edge graph of centers marking an absent common hue is a matching.

Suppose p,q are two such neighbors. By reciprocal equality p,q also lack F; this follows already from the [reciprocal-switch theorem](reciprocal-switch-single-hue.md). By the [one-hue gap](one-alternating-hue-unit-gap.md) and the impossibility of three mutually opposite phases we have 1<d=|p−q|≤2. The case d=2 fails since the mark of r hits one of every generic antipodal pair, and both p,q lack F on neighborhoods. Put p=0,q=(d,0), reflecting so that r=e(β) where 0<β<60, d=2cos β.

## Equal phases and their boundary

The two marks at p and q have identical membership bits on simultaneous generic absolute bearings, since each is opposite to the bit at r. Indeed two unit-separated marked centers cannot both have the hue on the same angular chart by transverse contact away from parallel bearings, and a 60 shift handles both lacking it. Write E for their common phase and K for its boundary: a parameter is outside K if all nearby generic charts have the same bit. The set K is closed, 60-periodic and nonempty by the phase flip. In particular β∉K since r lacks F.

At any transverse unit contact
               |d+e(s)−e(t)|=1
between the two marked circles the generic bits at t and s are opposite. Two ones are impossible by transverse contact, and two zeroes would give two ones on **swapping the two positions and adding 180° to both angles**: this preserves the same absolute chord vector. Thus any continuous branch s(t) on which the target derivative of the distance equation is nonzero takes boundary to boundary, provided the branch is not constant on an interval. To spell this out, both t and s(t) may be taken in generic charts on a dense open set by the local continuity and nonconstancy; a pure neighborhood of s(t₀) forces the opposite pure phase near t₀. The only possible isolated zero of the source derivative can be omitted in taking the dense parameters. No interval can map to a fixed target, since its unit circle would have to equal the source circle, impossible for d>1. Composition with reflecting both bearings and with the 60 shifts gives the analogous boundary rule. In particular for a branch s(t) the map −s(−t) preserves boundary too; do not assume K invariant under reflection alone.

## d≥√2

Define f(t)=s on [0,60] by
                 |d+e(s−120)−e(t−60)|=1,   0<s<60.
For a fixed t the squared distance is strictly increasing in s in this range: the vector d−e(t−60) has argument in [0,45], and the rotating summand runs from −120 to −60. At s=0 the distance is strictly below one: the point d+e(−120) is within one of both ends e(−60),e(0), and the intermediate unit arc faces it. At s=60 the point d+e(−60) has norm √(d²+d+1)>2. Thus f is a continuous self-map, with the boundary rule f(K∩[0,60])⊂K∩[0,60]. Its only fixed point is β, by d=2cos t on the diagonal.

There is no nontrivial two-cycle. If f(t)=s, f(s)=t and s≠t, put m=(s+t)/2, δ=(s−t)/2. The differences e(s−120)−e(t−60) and e(t−120)−e(s−60) have direction e(m) with signed multipliers 2sin(δ−30), −2sin(δ+30). These are distinct roots of X²+2d cos(m) X+d²−1=0. Their product is 1−4sin²δ, forcing d²=2−4sin²δ<2.

But iterate f on the compact nonempty K∩[0,60]. The intersection of its nested forward images is nonempty and mapped onto itself by compactness. It cannot contain β. Its minimum m₀ and maximum M₀ satisfy m₀<β<M₀, since f(t)>t below β and the reverse above. A preimage x of M₀ there lies below β, and a preimage y of m₀ above. Since f([x,β]) contains [β,M₀], some t∈[x,β) maps to y. Thus f²(t)=m₀≤t and f²(m₀)≥m₀, forcing a fixed point of f² below β. This is impossible.

## 1<d≤√2

Now 45≤β<60. For t in I=(60−β,β) put
   D=1+d²−2d cos t,
   s(t)=arg(e(t)−d)+arccos(√D/2),
   g(t)=240−s(t),
using the upper-half argument. Then |d+e(s(t))−e(t)|=1. The boundary rule for this **reflected output** requires two boundary sets: g takes K to −K, and −K back to K by the reflected contact equation and the period. Since E is pure at β and also at −β (the bit at q toward r is pure at 180−β), neither boundary set contains β.

The map g is strictly increasing. In radians for the derivatives,
              s′(t)=(1−d cos t)/D−d sin t/√(D(4−D)).
It is negative near zero and cannot vanish before β: a zero would require the target 2e(t) (the other possibility, the origin, is excluded by d>1), hence cos t=(d²+3)/(4d), at which the first numerator is already negative. The endpoints 60−β and β are fixed by g, by direct substitution. There is no other fixed point in I: the equation implies
              sin(120−t)=(√3 d ± √(4−d²))/4,
where only the larger root is possible and gives just those two angles. Since g′(β)=cos(2β)+sin(2β)/√3<1, every point of I iterates upwards to β.

Finally t_* = arccos((d²−2)/(2d)) is in K. Here D=3, so the two contact branches differ by exactly 60°. Both have nonzero derivatives: a critical point would require cos t_*=(d²+3)/(4d), incompatible in this range. If t_* had a pure neighborhood both image neighborhoods would be pure with the same opposite bit, contradicting the 60° shift. But 60−β<t_*−60<β: the lower inequality follows from t_*≥90 and β≥45; the upper follows from
       cos t_*−cos(60+β)=√(4−d²)(√3−√(4−d²)/d)/4 >0.
Thus t_*−60∈K∩I. Its iterates lie in the closed K∪(−K) and tend to β, impossible.

This proves the claim. No enumeration or numerical search is used.
