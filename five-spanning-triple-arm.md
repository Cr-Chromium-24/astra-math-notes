# A triple arm cannot end at two opposite true signs

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. A local comparison not requiring attachments at the observing center

Use a [witnessed-triple terminal sample](witnessed-triple-preparation.md). Write Fᵢ for the closed supports, S(P) for their list at P, Γ_P for the unit circle about P. A true direction at P is a limit of secants from P within the component through P of the indicated support. Full directions use the whole support.

**Lemma.** Let Y be the endpoint of a one-sided open arc of Γ_X whose exact list is a constant triple T contained in S(X). No two members of T have true directions at **Y** with strictly opposite signs of projection toward X.

Take X=0 and write q₀=Y, v the unit tangent at Y pointing into the arc. Suppose i,j have positive and negative true signs respectively. By [nonstraddling, §1](equal-four-1-contacts.md), near X the closed i support lies in the closed disk of Y, the closed j support in its closed exterior. Their full directions at X therefore have weakly positive and weakly negative projections on q₀ respectively.

At X a full i direction tangent to q₀ must be v, and a full j direction tangent to q₀ must be −v. Indeed, take genuine points of i approaching X in a putative direction −v. They are strictly nearer than one to Y, equality being impossible for genuine points against the closed witness. They are strictly farther than one from any fixed sufficiently near q of the arc for all late points, since q·(−v)<0. This straddles the i arm including its endpoint. The j argument reverses the comparisons. Genuine sequences in a given full direction exist by approximation in the defining open support.

Consequently at every q sufficiently near Y on the open arc all full i directions at X have **strictly positive** projection on q, all full j directions **strictly negative**. Indeed q is a positive combination of q₀ and v; directions close to the allowed tangent already have the correct sign toward v, and the remaining compact set has the strict sign uniformly toward q₀.

For the negative letter j, the other possible witness 2q is absent for all such q after shortening. To see this, if 2Y carries j, the same true j direction at Y is strictly positive toward 2Y. Therefore Fⱼ near 2Y is inside the closed unit disk of Y. But

                        |2q−Y|² = 1 + 2|q−Y|² > 1.

If 2Y does not carry j use closedness instead.

Now apply the two-side fill of [the triple test, §2](two-sided-triple-test.md), which here needs no attachment at X. Explicitly, fix an interior q of this shortened arc. On a sufficiently small disk about q the open side inside Γ_X has no closed i witness and the open side outside Γ_X has no closed j witness. Otherwise by compactness the offending witnesses approach X or 2q, the only possible witnesses at q by transversality. Near X the strict signs just proved give clearance: for z near q and nonzero w near X in Fᵢ one has 2z·w>|w|², and in Fⱼ one has 2z·w<0. The witness X itself is harmless on either open side. Near 2q the letter j is absent; the closed i witnesses have modulus at least two since otherwise their unit circles cross the i arc transversely. This gives the stated clearance.

Take the disk small enough also to permit only T, to meet Γ_X within the given arc and to have diameter below one. Remove its closure from all opens and fill the two open radial sides by i inside and j outside. No new closed link arises, including on the disk cut: every new membership is strictly on its cleared side, since both targets already belong to the arc. The open disk now has order at most two, although q originally had three witnessed labels via X. With an inner disk of slightly smaller radius this is a forbidden J move. This proves the lemma.

## 2. The five-path application

Suppose Y has order five and active path 12,23,34,45 (possibly closed to a cycle) in the same sample. Here active pairs occur as exact lists on open arcs of the unit circle. Take any unit neighbor X. Then **no constant triple arm as in §1 exists at Y on Γ_X**.

Indeed by [the path projections](five-path-1-projection.md), punctured lists near Y are independent in the path, so T would be 135. Its tangent v lies in all three short full direction arcs I₁,I₃,I₅. As in [the common-arm argument, §1](five-path-5-common-arc.md), take r in I₁∩I₄ and s in I₅∩I₂. Neither can be v or −v. They lie on different open semicircles between v and −v: if on the same one, the nearer to v would lie also in the other of I₁,I₅, impossible. On the short interval from v to r the arc I₁ excludes I₂; the disjoint closed sets I₃∪I₅ and I₄ leave a gap admitting only 1. A compact subinterval of its interior gives a genuine 1 sector. Similarly the short interval to s gives a genuine 5 sector. These yield the opposite true signs prohibited in §1.

## 3. A single-private primary makes the other end matched too

Use [the primary table](neither-five-1-primaries.md) in one high component without four–five edges. Suppose Y,X are adjacent different five-lists C+h,C+k with neither private passage, and a common unit neighbor has low list kab with a,b in C. Assume Y has a spanning active path. Then **X has disjoint active edges**.

The primary gives ab active at Y and ka,kb active at X. Arbitrarily near Y on Γ_X are generic lists without h, by nonpassage and closedness. They belong to C and have at least two letters against X. Any exact pair among them is disjoint from ka or kb since it cannot be ab by punctured independence at Y. Here if the active graph is cyclic take a spanning path containing ab. Thus if X is unmatched, every such list is the triple 135 in the chosen path labeling.

Take arbitrarily close such samples on one side. Their limiting tangent belongs to I₁,I₃,I₅, so not to the arc of h, which must be 2 or 4. The whole sufficiently short punctured side therefore misses h. Every generic list there is 135, and by closure and the punctured order bound every list on that arm is 135. This contradicts §2. In particular no condition on the second common unit neighbor is needed. The proof does not assume any of the three letters is attached at X.