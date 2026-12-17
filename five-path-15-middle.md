# Disjoint primary lists: middle sites and ordinary changes

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Component assumption

Keep [Part 14](five-path-14-disjoint.md). In the same high component retain just the edges between different five-lists with neither private passage. Write 𝒟 for the component of the retained graph containing YX. For this part and the ensuing contradiction assume:

> Every edge of 𝒟 has disjoint low primary lists and both ends have spanning active paths.                                                  (D)

Thus one may apply Part 14 after reorienting **any edge proved to lie in this same 𝒟**. No assumption is made on edges which fail the test for retention in the graph. In the terminology below a *retaining site*, as opposed to a retained edge, refers simply to a support-list inclusion.

## 2. Signs, core and middle

As in [the moving-column method](matched-five-11-D-frame.md) use indices 1,4 for the middle columns. For 0<t<60° and η=+1,−1 respectively put

       θ=60°+t,    n=ηe_θ,    W=Y+n,     T=X+n,
                              R=Y+ηe_t,   R′=X+ηe_t.

The latter are the adjacent core slots of indices 0,3. Use the letters P,Q,C,E, the signs r,s and contact parameters A,B from Part 14, and primed capitals and A′,B′ for the exchanged X-centered frame. Recall

             r        P Q C E              s        P′ Q′ C′ E′
             +        a b c d              +         d  c  b  a
             −        b a d c              −         c  d  a  b.

In particular PC and P′C′ are disjoint for r=s and identical otherwise. Let ε=rη. The sign table below gives the stipulated sign **multiplied by ε** in each entry (that is, + stands for ε and − for −ε). A failed inequality means absence of the letter at the indicated site.

| at Y toward | P | Q | C | E | h |
|---|---|---|---|---|---|
| R | + | − | − | absent | absent |
| W | + if t≤A | − if t≤B | − | − if t≥A | + if t≥B |

For P,Q,E,h these signs use the true directions of normalized angles 30°,210°,270°,90° respectively. The extra true common directions 330°+A for PE and 150°+B for Qh give the absences by opposite strict comparisons. For C the entire full arc lies in normalized [210°,270°], giving the strict sign shown. It follows for example that no true arm of C at W can compare strictly to Y in the opposite sign, by [radial comparison, §1](equal-four-1-contacts.md). We need not claim such a restriction for every detached C approach at W. In the exchange use −sη in place of ε.

At R two absent letters give low order. A generic nonsender there is PQ or PC. At W a nonsender is PQ,PC,hC or hE: the possible extra pair QE is barred by its two equal signs. Call a middle column *cross* at a simultaneous generic sample if both slots are nonsenders with h at W and k at T. All other states are *ordinary*. In an ordinary column a nonsender at W must be PQ or PC; likewise at T use P′Q′ or P′C′. Indeed h in a nonsending W forces a nonsending T. If T lacks k, its pair from cd,ac,bd must use the remaining one of c,d, leaving no covering letter h,c,d on U+n. Use exchange for the converse. In particular cross status requires t≥B,B′.

By Part 14 both columns start ordinary near t=0 (use y₁ and x₄) and end cross near t=60° (use y₂,y₅ and their exchanges).

## 3. The high slots

Call W retaining if S(Y)⊆S(W). For any high W in the open parameter interval:

* If retaining, then t=A=B.
* If not, W has order five, YW belongs to 𝒟, the omission from S(Y) is E and t=B≤A. Its two primaries with Y have lists kPC at R and EQh at the other, S=Y+ηe_(120°+t). In particular Y is cyclic.
* In either case W retains Q,h. Its antipode on Γ_Y omits h if ε is negative, Q if ε is positive. At a retaining W the antipode omits also P if ε is negative, E if ε is positive.

Thus there is at most one high W over both middle tracks. Exchange to obtain the statement about T.

For the proof, retention immediately gives t=A=B. Otherwise W misses just one Y letter m and retains k. The low primary R of YW is within kPQC. By [the primary table, §§2–3](neither-five-1-primaries.md), which applies at the low primary of any different-five edge here, it has three labels. If it includes k, the two others form PQ or PC by activation at Y. The first would give the forbidden robust kab of Part 14 §6. Thus R=kPC, and k is active at W.

If instead R=PQC, m has both others as active mates at Y, so m=P. In this case P at Y has a true component by Part 14. A private k passage at W would make this P component a singleton by [the repeated-row theorem](unequal-five-repeated-row.md) and [its paired projection, §2](unequal-five-13-paired-projections.md), applied with the passing site W first. These use the no-four condition in the high component and binary preparation, as stipulated. Hence in both cases k does not pass at W: in the first case its activation gives transverse witnesses. The same activation argument applies to m at Y by the original spanning path. This proves **YW is in 𝒟**.

By (D) the lists at its two primaries are disjoint. If R=PQC, the other has kEh. In the disjoint frame of Part 14 §2, Q,C as shared members of the primary with Y's private letter then have true opposite horizontal comparisons at W toward Y: equivalently, the circle of the other primary is covered near W by Q,C and gives the two transverse arms there. But the true Q sign and full C sign at Y toward W in §2 here both equal −ε. This is impossible.

Consequently R=kPC and the other primary S has QEh. Here m must be E by the activations at Y, since only E can have both others as active mates. In particular PC and QE are both active at Y and it is cyclic. Retaining Q,h gives t=B, and retaining P gives B≤A.

At t=B the common direction of Q,h at Y, of normalized angle 150°+t, is tangent to Γ_W. Only Q,h can occur near Y in that direction by the strict range 0<t<60° and Part 14 §3. Both are compulsory on that arm of Γ_W by the singleton obstruction. Its points off Y are strictly exterior to the disk of the antipode of W about Y. Thus the antipode cannot carry the one of Q,h with a true ray toward it, by nonstraddling. This gives the claimed omission. At a retaining W, use the same argument at 330°+t for P,E. This proves the assertions.

## 4. Ordinary changes and reorientation

On any ordinary interval the W and R statuses (sending or not) are opposite since two adjacent nonsenders would share P. A status change requires W high: otherwise the two adjacent low switches share P among their switched pairs, contrary to [the adjacent low-switch test, §1](unequal-five-1-axial.md). Thus the ordinary statuses are constant on generic samples of any such interval with no high W. Indeed a change would give an intersection of the closures of the two generic statuses by connectedness.

If there is an ordinary change at a nonretaining high W, the new disjoint edge YW has signs

                    r_new=rη,       s_new=+ for nonsending to sending at W,
                                    s_new=− for sending to nonsending at W.

Indeed take YW to bearing zero and reflect so that the primary R carrying k is at +60° rather than −60°. The new Y-private label is E, whose true ray of physical direction r e₂₇₀ projects onto S−Y in sign −rη. This gives r_new by Part 14. The reflection reverses the offsets and the R status is the opposite of W. At R sending corresponds in the new frame to offsets of sign s_new, giving the two cases. This comparison belongs to the original sample with the edge already verified in 𝒟.