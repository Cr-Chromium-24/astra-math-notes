# The inner sixty-degree interval in the E/E row

Working mathematical manuscript. Hand proof; not peer reviewed. Assume all matched vertices of 𝒟 cyclic and take the positive E/E row obtained in [Parts 27–29](matched-five-29-outer.md). We retain the notation of [Part 28](matched-five-28-high.md). In particular Y=0, X=e₀, U=e₆₀, V=e₃₀₀. The lists of Y,X,U,V are abcdh, abcdk, ahk, chk, respectively; the last two are robust triples. At Y the chosen true contact bearings are

               hb: α=150°+p,     ba: β=90°,     ac: γ=330°+r,
               cd: δ=270°,       dh: ω=150°+q,

where 0≤p<q≤60°, 0≤r≤60°. Use t in (0,60°), uⱼ=e_(60j+t) as before. Write yⱼ for the slot on Γ_Y, also for its list. A sender there contains k; no exact singleton is asserted. Except for limiting statements we use the simultaneous generic convention of [the primary table, §1](neither-five-1-primaries.md), avoiding the three thresholds p,q,r.

## 1. Outer and middle slots

At **all** interior t the outer slots y₀,y₃ have lists within adhk, and y₂,y₅ within bchk. Indeed the tangent directions at Y for the first axis are 90°+t and 270°+t, inside the b and c gaps respectively. For the second they are 210°+t and 30°+t, inside the d and a gaps. Use [the fan, §2](neither-five-3-contact-fan.md). In particular all four outer slots are low, since there are no four-neighbors of Y. A generic outer nonsender contains ad or ah on the first axis, bc or ch on the second: use the active pairs and the opposite-role test of [Part 20 §1](matched-five-20-double.md).

For the middle slots y₁,y₄, with tangent bearings 150°+t and 330°+t, use signs toward y₁ (reverse for y₄). When present, a,b compare positively by β and c,d negatively by δ. Reading the gaps, b is absent for t<p, h absent for p<t<q, d absent for t>q. When present, h compares negatively before p and positively after q. Similarly c is absent for t<r and a for t>r.

It follows that a generic nonsender on a middle slot is in exactly one of these three classes:

* A: contains a and a pair ad or ah; then t<r.
* C: contains c and a pair bc or ch; then t>r.
* B: exact bd, possible only for p<t<q.

Indeed the opposite-role test gives a mate for each letter; without a,c the only active pair available is bd, and h cannot then occur. In class A an ah pair is possible only for t<p: after q all available letters without c would have the same sign. Likewise ch in C needs t>q. We do not require A and C to be exact pairs.

## 2. No low change involving A or C in a middle slot

A change between two classes means both are cofinal on generic samples at that parameter; no adjacency of constant intervals is assumed. Include sending as a fourth class.

First, no middle site can be a robust bcd triple. If such a site were D, Γ_D would be covered in a,h,k. But at U the actual ha and ka arms from [Part 29](matched-five-29-outer.md), namely y₁(−) and x₂(+) at zero offset, have directions 330° and 210°. These compare strictly with the same sign toward U+D: both negative for D on the upper middle arc, both positive for D on the lower. Thus near U+D all three supports a,h,k lie on the same closed side of Γ_U by nonstraddling. The circle Γ_D crosses Γ_U there, impossible. Likewise no middle site is a robust abd triple, using V and its hc and kc arms of directions 30° and 150°.

At a low limit B and C cannot both be cofinal, since then the low list must be bcd and the cofinal nonsenders give either two different exact pairs bd,bc or a cofinal central triple. Both imply robustness by [the short shift, §1](equal-five-edges-1-rules.md), which uses just the low order and those central letters. Similarly for B and A. A low limit of A and C would require ah and ch cofinal there, impossible by p<q.

Finally at a low change involving sending, the cofinal nonsender is an exact pair P. At each of the two adjacent outer slots there must be a cofinal nonsender pair disjoint from P. Indeed on the sending samples both neighbors are nonsenders. If the neighbor has a nonsender cofinally on P samples, use ordinary disjointness there, selecting any contained active pair. Otherwise it is itself a low switch, and use [the adjacent low-switch comparison, §1](unequal-five-1-axial.md), which needs neither an axial label nor a global neighbor-list restriction. By §1 at one neighbor each such pair contains a, at the other each contains c. Thus P avoids a,c.

Consequently every change involving A or C on either middle slot is **high**.
