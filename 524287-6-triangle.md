# 524287, part 6: exclusion of the true low triangle

[Overview](524287-full-exclusion.md) · [Previous](524287-5-opening.md) · [Next](524287-7-simultaneous.md)

At p=0 assume true A=12, B=1H, C=2H with H=456. We assume only the omission of 456. A high guard makes the projected high symbol proper on its guarded edges, as in 262143. In a slot X or Y below, H denotes a nonempty subset of the three highs; it can have size one or two. This bound concerns slots with a low, not arbitrary high-only slots. No continuum carries two lows plus one high since the omitted 456 meets such a triple in exactly one. The only all-low triple continuum 123 is not excluded. Use the true contact conventions, radial signs, moving apexes and finite signs of [part 1](524287-1-activation.md). We use geometric comparisons from [262143, part 5](262143-5-13T.md), [part 6](262143-6-projection.md) and [part 7](262143-7-switches.md), with the projected symbols specified below, never imposing a second omission. Choose limiting rays a,b,c.

## 1. Defect words

Every row missing 3 must be X=1H | Y=2H in some order. B needs 2, C needs 1, these cannot share a slot by A and the triple rule. A then needs H at both. On X, A and B force high and C forces 1; on Y, A and C force high and B forces 2. These are types U (a=b opposite c), V (a=c opposite b), in projection signs. No run of consecutive non-3 slots has length four by opposition of the alternating U,V types to their antipodal repetition. A defect chart thus has, up to exchanges,
           X,Y,D,X,Y,D  or  X,Y,X,D,Z,D,
where D carries 3 and Z does not.

In the repeated word D lacks 1,2 by adjacency. On the B wheel its neighboring X forces high, so D forces 3. The projected rigid order H,2,3 twice extends to a full 60° interval off the b perpendicular modulo 60°, by [the projected strip test, §2](229375-2-switches.md) with genuine high guards along B. The extended D arcs exclude 3 on the other four positions. Thus X,Y occur throughout with the same order, fixed by B's 2 assignment. But a 1H | 2H row requires the far apex to carry 3: use the A-wheel high pair on a true contact, so the other apex must be low, and the 1 and 2 summand arcs exclude those two labels. For this far-apex conclusion even a robust 12 root suffices: take genuine wheels on shrinking common continua and pass to the limit. A 60° arc at radius √3 has diameter >1. This is impossible.

In X,Y,X,D,Z,D the two D slots lack 1 by adjacency and 2 by the opposite U axis. B forces 3 against X, C forces 3 against Z because Z lacks 1 by the opposite V axis and lacks 3 by adjacency. These two arms have opposite signs at D, forcing genuine singleton 3. Thus if any defect occurs p lacks 3. Fill the middle position of the run of three by a virtual 3, a blank. The resulting 3 phase alternates on every chart.

## 2. Ordinary switches

Use the proof of 262143 part 5 §2 with (1,3,2) there renamed (1,2,3), R there replaced by H here. At an unblanked majority order the two blockers exclude 1 and 2, a marked summand excludes 3 and the output is high. At a B cut a high guard requires 2 or 3 at either apex since its high paired with the root high needs a low and 1 is excluded by the other endpoint; at the directed target the central full 3 forbids 3 by the moving-apex comparison, leaving 2. Similarly C demands 1. Thus BC majorities are impossible off the perpendiculars and each U points to V, each V to U, by the exact radial comparison used there. As soon as blank charts approach, the same two-of-one-type, one-of-the-other classification holds from the defect words.

Normalize the repeated type to U, the axes with a positive at 0,1,2 and the exceptional type V at 0. For negative parameters marked at even positions the simultaneous B hit of that proof would put two high rim neighbors at a high root, impossible. In the reverse orientation the same full-side and directed comparison forces blank 0+ and blank 3− on all nearby charts on the respective sides. Each adjacent outer order from the X and Y summands excludes 1,2. The words are Y,X,3,Z,3,X on positive charts and Z,3,X,Y,X,3 on negative ones. The order at 1 uses a 0+ and a 2− summand. Hold the adjacent outer order's last offset z<0 fixed and solve the exact neighboring comparison with v→0 positive, u=−w positive comparable to |vz|. At position 1 a high outcome would require 2 at the B apex toward position 2, by the full 1− central 3 and the w margin. But A,C project oppositely at 2 and exclude 2 there. Shorten the B cut first for this fixed z. Thus the first order is genuinely 3, so the second is high. Its 1+ summand X=1H then requires the small apex e(60+u)−e(60+z) to be low other than 1, thus 2 since p lacks 3. As in 262143 part 5 use open genuine approximations and translate into the two summand labels separately. Letting v tend to zero for each fixed z gives a full 2 arc from p of limiting ray 150°. Its projection is negative on Y=2H just above 0, contradicting A positive. This excludes ordinary switches. More precisely, take endpoints of maximal full filled-phase intervals, with the other phase arbitrarily close on the opposite side. Such intervals have dense union. All their endpoints are now among the finitely many perpendiculars modulo 60° of a,b,c. Thus the phase is fixed between consecutive exceptional parameters and, since it flips with a 60° shift, an isolated switch with two full sides exists.

## 3. Unblanked isolated switches: signs

At an isolated switch with both sides full and no nearby blank, orient the 3 phase at negative angles even and positive angles odd. The directed majority rule is unchanged from 262143 part 6 §1: at a minus agreement of two arms the inner reflected position is high and B,C respectively demand 2,1 at the neighbor r=j−1 for j even, r=j+1 for j odd. For plus agreement use the outer order and opposite neighbor. The exact radial comparison controls strict common blockers at the target whenever the prescribed arm is nontangent there.

Consequently the three inner edges (5,0),(1,2),(3,4) have one owner each among A,B,C as there. Take the order A,B,C after rotation and reflection. Each row extends to at least one of the two ends just outside its owned edge; the edge opposite its own has finite pluses or pins. A,C cannot both extend onto the B edge, nor A,B onto the C edge.

For B and C use the translated receiving-wheel test of 262143 part 6 §§2–3, replacing the marked 2 there by 3, with proper projections (3,2,H) and (3,1,H) under a genuine high guard. The test is unchanged, including θ=0 choice of useful displacements at successive radii, and tangent-inside θ=±60. Thus the two tested pairs, the negative and the opposite positive-or-pin pair, use the non-3 symbols in opposite order at antipodal positions. In particular no second arm can force H on antipodal positions by a minus on the negative edge and a plus opposite. Select usable B,C sequences, with A arbitrary. This gives a=150 as before, holding B,C fixed when varying A: A extends at 1 or 4 but neither may be accompanied by a strict plus opposite, by B or C respectively. Thus A₁,A₄ are minus or pin, at least one minus. Also b∈[210,270] since a B extension at 3 forces the tangent 270 by C. And c∈[30,90] since a C extension at 2 forces 30 by B. Hold the other usable receiver fixed to make each statement for every sequence. There is **no** rigid projection assumption on A.

## 4. The shifted threshold

If A₁ can be negative, then b=270 for every B ray. We prove this with an arbitrary B ray b=270−β, 0<β≤60. For short B displacements d of length ε tending to it consider
                 yⱼ=d+e(60j+t),     t=Tε,
using radians for small offsets. Set U=(2/√3)sin(60−β), W=(2/√3)sin(60+β), so 0≤U<W. The shifts to the neighboring marked arcs, divided by ε up to o(1), are
             y₁→0: T−U,    y₂→3: T+W,
             y₄→3: T+U,    y₅→0: T−W.
Thus the tested binary pairs work respectively for −W<T<U and −U<T<W, when the corresponding B brackets hold. At y₀ the shift toward 1 is T−U, and its radial position is strictly inner by b<270. Choose U<T<W. Then y₀ avoids 3 by 1+, and A₀ negative leaves only H.

For β<60 the ordinary brackets on all six vertices around t=0 propagate the anti-rigidity test. At y₁ the negative A₁ forces H, so the opposite pair has H at y₅, and this assignment persists on its pair interval up to the chosen T. Together with y₀ this contradicts the genuine high guard.

For β=60 use the tangent-inside test with t negative sufficiently small for the individual d. The two pairs have the required strict exclusions there, so y₅ is assigned H. Increase t to Tε with 0<T<1. The two exclusions for pair 4,5 persist (the initially strict offsets have the right derivatives or first-order margins). If y₅ crosses to the inner side, then for any subsequent T below 1 it is forced high by the fixed A₅ negative, the same contradiction. Otherwise the pair assignment propagates. In detail |y₅| decreases strictly with t in this range. For the B bracket at 5 hold a longer displacement d′ with the same stabilized signs B₅ positive or pinned. In the pin case the first-order change of |y₅−d′|²/2 from |q₅−d′|²/2, divided by ε, tends to −(1−T) d′·e(210)<0; the four nontangent positions are ordinary. Thus the outer bracket at 5 persists while needed. An equality at a single chosen T is avoided by choosing two different fixed T’s inside (0,1). All finite collections of strict margins may be preserved when approximating d by a genuine high for the pair tests.

This proves the assertion. By reflecting j↦5−j and exchanging 1,2, an A₄ minus forces c=30 for every C ray.

## 5. The high-sector contradiction

Choose the coordinates so A₄ is negative on some sequence. Hence c=30. On every sufficiently short C continuum through p, all nonzero displacements d have directions uniformly close to 30, by the countersequence formulation of the preceding tests. At t=0 use the tested inner pair 3,4 on that wheel. Position 4 is H by A₄ minus, hence position 3 is 1. The latter points give a connected inner 1 approach to q₃, including the limit. Consequently every sufficiently near F₁ point at p belongs to the closed unit disk about q₃ by nonstraddling. On a usable C sequence the opposite tested pair has H at 0 (and 1 at 1), throughout each compact subinterval of −1<t/ε<1, by anti-rigidity and binary propagation.

We also have a connected inner 2 approach to q₁ or q₂. On an arbitrary sufficiently short B continuum take each nonzero displacement d of length ε and the offset t=−0.25ε. The tested pair 1,2 has both 3 exclusions uniformly by §4, even for β in the full closed interval [0,60]. Both are inner: at 1 the projection is strictly negative; at 2 in the tangent case b=210 use the finite plus or pin at 5, so |q₂+d|≤1 and the negative t makes this strict. A fixed longer B displacement with finite minuses at 1,2 gives both brackets. Use high guard approximants to infer one slot is 2 and one H. The orientation persists locally on a small t interval and is unique even at the limiting d: two different orientations would put 2 on two adjacent open arcs, impossible. This argument also shows local constancy in d on the punctured continuum (use an overlapping angular interval and compactness). Take a connected component of that punctured continuum accumulating at p. It supplies the needed inner 2 approach. In particular every sufficiently near F₂ point at p is in the closed unit disk about one of q₁,q₂.

Thus a narrow punctured sector about any direction just below 330° has only H: its projections on q₃ and both q₁,q₂ are negative, and the perpendicular just below 240° lies on the full 4− position of hue 3. Use fixed directions first and shrink the radial margin as necessary.

Suppose A₁ is always pinned. Take a C displacement d from the usable sequence and t_C=−(0.5+δ)ε for fixed small positive δ. The point x₀=d+e(t_C) is high on the approximating tested wheel; choose a sufficiently close genuine high guard displacement in this formula so x₀ has an open high margin. Put
                 h=x₀−e(0.5ε),    x₁=h+e(60+0.5ε).
Then h/ε tends to e(330)−δ Jq₀, in the indicated sector. At x₁ the radial position is inner and the distance to a fixed small A₁ pin is >1: at δ=0 the limiting displacement at q₁ divided by ε is −0.5 Jq₁, pointing opposite the pinned tangent, so take δ small after fixing the pin. The two shifts toward positions 0,2 are negative, giving the actual 3 exclusion as in 262143 part 7. Hence x₁ is also high, an impossible high triangle.

Otherwise A₁ is negative on some sequence, so b=270 and every sufficiently short B displacement gives H at 1 on its first tested pair by A₁. Take a usable C displacement of length ε and a B displacement of length Mε for small fixed M>0 (choose C sufficiently short relative to a shrinking B continuum reaching the required radius). Use offsets t_C=−0.5 Mε, t_B=0.5 Mε+o(ε) at 0 of C and 1 of B to make an exact unit pair x₀,x₁ of high positions. The unit equation has first-order term (√3/2)(−Mε+t_B−t_C) in half the squared distance excess, with nonzero t_B derivative. Take guard approximations first within all strict margins. The near apex h has
                 q₀·h=(√3/2)ε+o(ε),
                 q₁·h=−(√3/2)Mε+o(ε).
Thus h/ε tends to ((√3/2),−1/2−M), again in the high sector for fixed sufficiently small M. Contradiction. This handles every unblanked isolated switch.

## 6. A crossed-guard test

Let two neighboring slots j,j+1 both carry actual 3 on opposite angular sides right up to the switch. Suppose A has finite minus at both. For a point h in the closed high block near p, write yᵢ=h+e(60i+t). On an interval of t=O(|h|) with yⱼ,yⱼ₊₁ strictly inner, both lack 1,2 by the fixed A brackets. Approximate h arbitrarily closely by a genuine high preserving these margins on a compact subinterval. The adjacent pair can then use only H,3 and is proper in these symbols even under all small perturbations keeping the near equilateral apex in that genuine high open. [Binary constancy](229375-2-switches.md), §2, fixes the assignment throughout the interval.

For h/ε tending to e(g), ε=|h|, t=Tε, the incidence offsets from yⱼ to qⱼ₊₁ and from yⱼ₊₁ to qⱼ, divided by ε, are both
              T + (2/√3)sin(g−60j−30)+o(1).
Thus if strict inner margins hold through a compact interval about
              T* = −(2/√3)sin(g−60j−30),
each slot in turn avoids 3 by transverse incidence with the opposite actual arc on one of the two sides. Both are forced H at different offsets, impossible. This argument uses no proper projection at a low guard and does not require simultaneous incidences at a single t.

## 7. Isolated switches admitting blanks

Reflect if needed to have blanks on negative charts arbitrarily near the switch; along a subsequence normalize the chart as
                      Y, X, 3, Z, 3, X
by rotation and exchanging lows 1,2 if needed. The signs of a,b,c at axes 0,1,2 on those charts are, respectively,
                   s,u,u ; −s,u,u ; s,−u,−u.
Use exactly the four cones in 262143 part 7 §2 with E=B, F=C, α=1, β=2, the actual mark 3 here replacing 2 there. In particular the only possible negative blank is at 0. A positive blank at 3 would require the same three sign types on both sides, hence no chosen limiting ray tangent anywhere, contrary to §2. Thus 3+ is a full actual 3 arc (the first 3 here denotes the position).

If u is negative, A₂ and B₂ are negative by the nonnegative finite signs at the antipode carrying 1. The inner order at 2 with the actual 3 at 3+ is high. Prescribe the B hit toward 1, using the central 2− actual 3. It demands 2 at 1 on the inner side, impossible by A₁ negative. As there, reflection j↦5−j then also bars a positive blank at 5 when u is positive. Thus 2−,4−,3+,5+ are full actual 3 arcs. If s is negative and u positive the B receiving-wheel test with pairs 3,4 and 0,1 (using 5+,2−) forces H at 4 and 1 by A, impossible by §3. For b=30 the tangent-outside detail is unchanged.

It remains to treat s=u positive. Here
              a∈[30,90), b∈[90,150), c∈[270,330).
A₄ is negative. If A₅ is negative use §6 at 4,5 taking h along B. Both projections are strictly negative, a contradiction. But A₅ cannot be positive by the 1 at the 5− slots on the negative blank charts and the negative B sign there (nonstraddling, then passage to the endpoint). Thus A₅ is pinned and A₂ is negative. Also A₃ is negative.

Apply §6 to 2,3, taking h along C. Position 2 is strictly inner, and so is 3 for c>270. For c=270 the threshold is T*=−1. Every such h satisfies |q₃+h|≤1, since C₀ is nonnegative by the 2 at 0− and the positive A sign there. The derivative of |e(180+t)+h|² in t is strictly positive near zero, so position 3 is strictly inner throughout a compact interval about T=−1 as well. This is the final contradiction.

Thus no site has simultaneous true 12,1H,2H.
