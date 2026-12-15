# 11. Four-cycle: isolation and the last common letter

Part of [Five–six edges](five-six-edges.md), with [the diagonal test](five-six-edges-9-square-diagonal.md) and [the diameter exclusion](five-six-edges-10-square-reversal.md). Use the same choices A=13, B=24; in particular A activates at every high neighbor when z has two nonparallel witness axes, and at all high neighbors off the fixed XY axis otherwise.

Write W_i=e_{60i}, u_i=R_t W_i, y_i=u_i, with Y=0. Let K denote a sender; denote by E02 for example the class member with precisely senders 0,2, and use E024 for three. Now there are just two classes, even and odd. Both occur by the 60° shift. A parity boundary is a point of cofinality of both. Every parity boundary has a full position by Part 10 §1. At a full position X=W₀ its two neighbors must be low k+P,k+Q with intersecting cross pairs: if they both had S only the even class could occur. Each of these low positions has cofinal sends and nonsends since k and each central label are barred from passing through against X. They are low switches. Use x_i=X+u_i.

Select a parity boundary with as few full positions as possible. Nearby boundaries have exactly the same set of full positions by closedness and minimality. Thus taking a nearby boundary with a whole generic side of the parity of one full position, and renumbering, we may work with W₀ full and even parity on a whole side.

## 1. Equal flanks and the even words

On every even sample y₁=P,y₅=Q. If P=Q, each of y₂,y₄ must send: otherwise its complementary pair to its adjacent P would oppose the other P. At W₂, a low K-switch must then have pair P′ (the complementary cross pair), since W₁ switches. Use the one-sided slit with y₅=P on the full side to obtain a true z tangent through Y at the lift for index 5 with that side's sign. If W₂ is high it is full, and the same tangent results from W₂+u₅, which avoids k and P and cannot carry the locally nonrobust P′. Similarly W₄ gives the tangent for index 1. These straddle X, impossible. This applies also at any other even full position with equal flanks.

So P and Q are different; write P=hp,Q=hq and let r be the remaining fourth letter, in h's group. E24 is impossible since a nonsender at 0 would need to complement both P,Q. Thus y₀ always sends on the even side. Whenever E02 occurs y₄=Q′ and y₃=Q (adjacent nonsenders). Similarly on E04 we have y₂=P′ and y₃=P. On E024 we have x₂=P,x₄=Q; on E02 we have x₂=P and y₃=Q, and vice versa on E04. Hence **on all even samples**

                         x₃ = zr

by the two exclusions and the two-label minimum. This pair is active at X and its rays at Y on the full side are true.

## 2. If an even flank is also full

Suppose W₂ is full. Its neighbors W₁ and W₃ are low, the latter with k+R. Here y₃=R on even samples. By the return zr, R is a cross pair avoiding r, so P or Q. If R=P this is the equal-flank contradiction at W₂. If R=Q, apply §1 at W₂ to get zr again on the same full side, now returning at the index 5. Thus two true r rays at Y for indices 3 and 5 with the same physical sign straddle W₄. It is indeed an r witness: if an E02 sample is cofinal it has Q′ there. Otherwise y₄ sends cofinally, and W₄ is either full or a low K-switch with pair Q′ by its switched neighbor W₅. The same proof by reflection excludes W₄ full.

We have proved that apart from W₀ and possibly W₃ no full positions occur at this selected boundary.

## 3. Forcing the opposite full position

The following step needs only cofinality, not a full side. Assume W₀ full with the two distinct low flanks and no other possible full index except 3. If y₂ and y₄ each send cofinally, W₂ and W₄ are low switches with pairs P′ and Q′. On every odd sample y₂=P′ and y₄=Q′. Hence y₃ sends, since a central pair between these two different cross pairs is impossible. (Adjacent nonsenders are always complementary exact pairs.) It cannot be a low switch adjacent to both, so W₃ is full.

Suppose instead y₄ never sends near the boundary. All even samples are E02 and the opposite nonsenders P,Q′ share their A letter and differ in B. Thus h is in B. W₂ is a low switch with P′. If y₃ sends cofinally then W₃ must be full: its low switch pair Q would intersect P′. This forces W₄ to be a low switched position as well, impossible since y₄ never sends. Thus the only odd word is O15. There y₂=P′ forces y₃=P and y₄=P′. So W₄ changes between Q′ and P′, whose A letters differ. A low limit is impossible by Part 9 §2 (W₄ is off the X axis). Consequently W₄ has S.

But by Part 9 §5 the mismatched opposition P,Q′ removes the robust pair zq at every neighbor of Y, with q the A member of Q. Since A is active at W₄ (off-axis), q needs both B members as its robust neighbors there. Yet Q is active at W₄: on the E02 samples W₄+u₀ near W₅ has no k by y₀, forcing Q against W₄. This is impossible. Reflect for y₂ never sending. This proves that W₀ and W₃ are both full.

## 4. Isolation

At this boundary the four other slots are low switches with fixed pairs P,P′,Q′,Q at indices 1,2,4,5. The same low neighborhoods persist at nearby boundaries. Each nearby boundary has at least one full index, 0 or 3. Rebase at such a full index. Its flanks are still distinct and §3 applies, forcing both full and all four switches as before.

These local boundaries are isolated. Every one with an even full side gives a true z tangent at Y by §1. For each physical sign, three nearby such distinct parameters would straddle their middle full W₀ by the true tangents at the two extremes. So there are at most two per sign. These full-side boundaries are dense among all changes, proving the assertion. Consequently at the original boundary both parities have a full generic side. This argument makes no initial assumption that the transitions are discrete.

## 5. The isolated reversal

At Y=0 let A=13,B=24 be the diagonal groups of its active four-cycle, and z the fifth label, k absent. We have opposite full witnesses X=W₀ and D=W₃. The four intervening low switches carry k plus

                W₁:P=hp,   W₂:P′=rq,   W₄:Q′=rp,   W₅:Q=hq.

The pairs P,Q are distinct, h and r belonging to one group and p,q to the other. Take the full even-sender side positive and the full odd-sender side negative after reflection. On every even sample y₀ sends and x₃=zr (x_i=X+u_i); each of y₂,y₄ sends cofinally because W₂,W₄ are switches. Thus **hp and hq** are active at X arbitrarily near W₁,W₅ respectively. Also kh,kp activate near W₁, kh,kq near W₅ by the transverse low-primary comparison. On the odd side y₃ sends and D+u₀=zh by the same calculation at D; there the two central activations are rp,rq. In particular at Y there are true rays of r and h **both at 270°**: use respectively x₃ on positive offsets and D+u₀ on negative offsets.

## 6. Saturation rules out a constant p or q

At X, h has active neighbors k,p,q, and hence must have z and r as its two robust neighbors. On negative offsets y₀ is a nonsender. Its generic lists cannot contain hp,hq or zr (each active at X). They are cross pairs rp or rq or triples. The possible visible-only triple r,p,q also has r. A triple containing z cannot include a cross pair by Part 9 §3, nor both A members. If h lies in B this leaves only B+z, containing the barred zr. If h lies in A, there cannot be two nonparallel z witnesses at Y: otherwise A=hr would also activate at X by Part 9 §2, violating the degree-three bound at h. With just one projective z witness, no z-bearing arc is possible. Therefore r occurs on the full negative side.

We show that neither p nor q can likewise be present on the whole negative side. At X the true k ray at 90° forces every full h direction into [210,330] by kh activations tending to 120° and 240° respectively: the projection on e₁₂₀ is nonpositive and on e₂₄₀ nonnegative. The true r ray at X at 270° forces every z direction to have nonpositive projection on e₁₈₀, by the zr activations on positive offsets of x₃.

If p were present throughout the negative side it would give a true p ray at X at 270°. The hp activations near W₁ on positive offsets force all h directions to have nonnegative projection on e₁₂₀, leaving only 210°. But the required robust hz edge needs a common direction, impossible by the z test. If q were present throughout, similarly the hq activations leave only 330°. At each sufficiently close **positive** activation radius e_{240+t} this direction has positive projection, as does the true q ray at 270°, contradicting the strict opposite signs. This excludes both constants. The argument at D is identical after rotation and reflection with h,r exchanged; the roles of p,q can be interchanged.

Consequently both exact choices rp,rq are cofinal at slot 0 on the odd side, and hp,hq cofinal at slot 3 on the even side. This conclusion uses a robust hz edge and an oriented near-tangent test, not an assumption that two strict arms automatically fail at a primary with just one full neighbor.

## 7. When h belongs to A

Then Y has only the one z axis, as noted above. Apply the true h,r rays at Y of bearing 270° to the activations just obtained at t<0 near 0 and t>0 near 180°. The true rays project positively at both families. Thus each of the full supports p,q has only vertical limiting directions: the projection on the horizontal axis is both nonpositive and nonnegative by taking limits.

Pick an interior hp radius near W₁ on the positive side. Its two opposite tangent sectors at Y exclude h, and p,q are absent in shorter sectors there by the vertical restriction. This is binary coverage in r,z. No arc of Γ_Y contains z. By the binary projection comparison of Part 9 §5, rz is therefore nonrobust at D. But r there has three active neighbors k,p,q and needs z and h robust, a contradiction.

## 8. When p,q belong to A

If only one z axis is present, every point on Γ_Y sufficiently near but distinct from X is low. A change of the A choice on the negative side is impossible by Part 9 §2. This contradicts §6.

Otherwise A=pq activates at both X and D. Each of p,q at X has active neighbors k,h and the other member of A. Therefore both zp,zq must be robust there. No mismatched opposition is possible by Part 9 §5. This leaves just the two full triples of senders on the two sides: on the even side E02 and E04 have mismatches P,Q′ or P′,Q; on the odd side use the calculation at D.

There cannot be a high site on Γ_Y sufficiently near X along the negative side. A full one is impossible since the adjacent k slots there are on through-k arcs, transverse to that witness. If a site U has S, then A activates there by the angular paths. Also hp,hq activate there: take U close enough to X so the two translates U+u₂ and U+u₄ on sufficiently small positive samples lie in the fixed low neighborhoods of W₁ and W₅, respectively. Neither translate can have k because y₂,y₄ send, and both need two labels against U. This gives an active triangle on h,p,q at U. Such a triangle is impossible by [Part 2, §3](five-six-edges-2-matching.md) applied at U.

Thus again all sufficiently close points on this side are low. The two cofinal A choices cannot change there by Part 9 §2, contradicting §6. This finishes the four-cycle case.