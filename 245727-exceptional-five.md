# Every cycle site in 245727 has at most four supported labels

Continue with the renamed list missing \(123,456,236,356\) and the notation of [the marked-absence reduction](245727-marked-five.md). It remains to exclude 28 five-support cycle graphs, with no guarantee that the missing hue \(a\) alternates. We give a partial-ring test followed by the existing full-ring test. A point **without** a cycle need not satisfy the conclusion.

## 1. A switch with possibly unchanged slots

As before, a generic slot is either an active pair contained in \(S_p\), or an inactive list containing \(a\). Inactive slots cannot be adjacent. The **signature** records all active positions and pairs, putting just \(a\) in every inactive position. Around \(p\) it is constant on the dense generic subset of each of finitely many open intervals, because there are finitely many full active seams by [two-sided literal endpoints](two-sided-literal-endpoints.md) and [local finiteness](245727-local.md). Group the words by signature and retain the intersection at each position within a group. Thus a label retained on one side of a change fills that one-sided arc by closedness, including at its endpoint. Only the inactive lists can lose a label.

There is a phase determined by the signature which flips on rotation by one position.

* If \(A_p\ne\varnothing\), take the first guaranteed mark in label order. Its bit at any one active position determines its phase, including its bit at zero. There are at least three active positions.
* Otherwise use the mixed-edge sign phase of [the full-support proof, §2](245727-no-six.md). Any pure active position determines it. If all active slots are mixed, they alternate with pure inactive ones, whose sign is determined by \(a\).

The verifier also checks directly that the phase computed on each intersection is the same as on all its contributing words. Consequently some change has opposite phases on its two sides. Enumerate all such ordered pairs \(w,v\) of retained lists, normalizing the first signature by cyclic rotation. For the angle of change use the six points \(q_i=p+e_i\) as in the marked-absence proof.

Call a position **changed** if its signature entry changes. At such a position at least one side has an active pair, and every such pair is on a cycle of \(G_{q_i}\) by the literal endpoint theorem. Both side lists must fit \(q_i\), in the terminology of the marked-absence proof. Unchanged positions are not required to be cycle sites. In particular we do not demand six cycle sites at this stage.

## 2. Necessary partial-ring tests

Let \(H_i=w_i\cap v_i,\ D_i=w_i\cup v_i\), and let \(B\) be the union of all active pairs on the two sides. At **any** position the labels \(H_i\) fill a through-arc on the circle of \(p\). Hence they are absent at the two neighboring positions by transverse contact. Also no \(H_i\) label can occur in any generic word about \(q_i\), since it is excluded at all its unit neighbors except in the two normal directions. A generic slot is open in angle.

For a changed position, test the possible terminal graphs under the preceding conditions. In their word families exclude \(H_i\) as just described, and use
\[
                    S_p\cup D_{i-1}\cup D_{i+1}
\]
as additional witnessed labels in the singleton tangent test. Repeat the family tests of [the angular reduction, §1](245727-no-six.md). At this terminal and \(p\), require mutual avoidance of robust edges by the angular families and equal support status on any shared mark.

Among changed positions only, require the following mark rules from [the marked-absence reduction, §1](245727-marked-five.md). Same-parity sites cannot share a mark in \(B\cup M_p\), and three same-parity sites cannot share any mark. Consecutive sites cannot share a mark in \(M_p\cup\bigcup_i D_i\). Any other shared mark of consecutive sites must have equal support status, and if absent at both, cannot belong to \(R_p\). These rules need only the one-sided arcs of the active pairs and the common chart and witness tests, not alternation of \(a\) at \(p\).

In the second and third passes, at each changed position require a response on each side as in the marked-absence reduction. In detail each is an oriented word about \(q_i\), with position zero facing \(p\) plus the same angular offset as at \(p\). Its absolute-bearing lists are disjoint from those of the retained source word on this side, and its zero slot fits \(p\). No label in \(B\) can be common to the two zero slots, since opposite limiting secants at \(p\) violate the strict sign at an active bearing. Also a reciprocal slot active at \(q_i\) but not on a cycle at \(p\) must avoid \(B\) by the through-arc argument of [the marked-absence proof, §2](245727-marked-five.md). For these passes we do not need to check equality of both slots in that last case.

## 3. Counts and last simultaneous test

The [standalone verifier](verify-245727-exceptional-five.js) retains smaller-support cycle states throughout. After each pass remove five-support graphs with no qualifying switch, and their images under the color exchange \((14)(25)(36)\), from the possible terminal pool. In the partial-ring mark search one may merge choices with the same marks and the same support status on marked labels outside \(M_p\cup\bigcup_i D_i\): all other tests so far are individual-position tests.

The counts below are up to color exchange, and before the final line no adjacency of response words is tested.
\[
\begin{array}{c|r|r}
 &\text{source graphs}&\text{ordered pairs}\\\hline
 \text{opposite phases}&14&2117\\
 \text{first pass}&10&405\\
 \text{second pass}&3&63\\
 \text{third pass}&2&62\\
 \text{full response test}&0&0
\end{array}
\]
The 62 cases are 32 at mask \(218\) and 30 at mask \(794\), all missing label \(4\). In **every one of these cases** each position is active on exactly one side, alternating by parity. This is checked, not assumed. In particular all six positions are now cycle sites, all six labels are witnessed at each, and the hypotheses used for the full simultaneous terminal tests hold **at this switch**, without requiring any phase rule at other switches.

Rotate both lists by one slot to make \(w\) active at even positions. Use the full neighboring and opposite response tests of [the marked-absence proof, §§1,2,4,5](245727-marked-five.md), including the translated equilateral triangle test and rejection of identical crossing seams. A compressed inactive singleton allows a possible second partner as there. No twelve-sector refinement is needed: the verifier gives every reciprocal ray the entire slot mask. The last line follows and proves the assertion.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
