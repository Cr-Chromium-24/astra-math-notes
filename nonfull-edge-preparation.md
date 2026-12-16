# Simultaneous preparation for the nonfull-edge theorem

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Take a sample of six disjoint open subsets of the real plane, dense in union and each avoiding unit distance. Write Fᵢ for their closures, S(p) for the list of labels with p∈Fᵢ, Γ_p for the unit circle about p, and Hₘ for the closed locus |S|≥m. A closed link is a triple (p,q,i) with |p−q|=1 and p,q∈Fᵢ. A label at p with such a q is witnessed. A site of order |S|≥4 is high; order six is full. The high graph joins high sites at distance one.

**Theorem.** Starting from any such sample one can obtain a sample satisfying the [fixed hypotheses for a change away from full sites](high-edges-need-different-nonfull-lists.md) simultaneously, and in which **every high label is witnessed**. In the new sample all closed links are old. Every high site was high originally, and at any such site the new list is contained in the original list.

In the new sample one of the following holds:

* the high graph has no edge;
* there is a high edge with different lists and neither endpoint full.

In the second case the same locations were endpoints of a high edge in the original sample. Their old lists can be larger; their inequality or nonfullness is not asserted there. No preservation of an old edge or component, nor existence of an edge, is assumed or proved.

Here are the two parts of the proof. First make a general preparation of the kind used in [active-pair deletion, §5](active-pair-deletion.md), now with all the ranks down through three. Then verify the specific fixed hypotheses at termination. The [boundary cuts](high-link-cuts.md) allow the moves to have the full closed-patch property in the first part.

## 2. The preparation criterion

Use the literal open sets, not enlargements at intermediate stages. At p of order m≥3 allow any replacement meeting these requirements:

1. Choose 0<r<1/4 and an open patch Ω containing B(p,r) with closure inside B(p,2r). Outside the closed patch the opens are unchanged. On the closed patch only old center labels are used in supports, both before and after.
2. The result is another sample of the stated kind, creating no closed link.
3. The entire closed patch loses Hₘ: it is disjoint from the new Hₘ.

Call this a rank m move. We show that there is a sample with no available move, reached with no increase of closed links. At a successor, perform any available move. At a countable limit, keep the literal opens on the locus where they have locally stabilized on a preceding tail, and include nothing elsewhere in the limit opens. An open ball free of changes on a tail thus keeps its literal data also at intermediate limits.

We prove inductively:

* For any fixed ε>0 only finitely many earlier patches with r≥ε meet a bounded window.
* Links decrease globally. On any open ball and interval of stages free of moves of rank above m meeting the ball, Hₘ and all Hₘ∩Fᵢ decrease there.
* At a limit the stabilized locus is dense and any limit support label at any point held there throughout a preceding tail.

At a successor the order and labeled-order assertions follow from closed-patch clearance for that rank and every higher one. At a limit λ, suppose these assertions established for all earlier stages.

**Fixed-size finiteness.** Descend in ranks from six. If infinitely many moves of a rank m with r≥ε meet a bounded window, take an increasing sequence of their stages with centers converging to w and stage supremum μ≤λ. All sufficiently late such moves clear a common ball about w at rank m and higher. Work strictly before μ. Exclude ranks j>m in descending order on a shrinking ball about w, on a tail before μ. Once still higher moves are absent nearby, one sufficiently late indicated move clears Hⱼ on that ball persistently up to μ by prior monotonicity. Any later rank j patch reaching the concentric half-ball needs a positive minimum radius since its center lies outside the first ball. Pass the finitely many such moves before μ, by the already established higher-rank instance of finiteness. After this descent a further move of the sequence clears its own rank on a fixed ball, precluding the later centers there. This proves finiteness.

**Local descent.** At any w, either the opens stabilize locally on a tail or w survives in some Hₖ throughout a tail on a neighborhood free of higher moves. Indeed start at rank six. Once still higher moves are absent there, failure of membership at some stage gives a neighborhood free of that closed rank persistently before λ. Only finitely many further patches of that rank can reach a smaller neighborhood by fixed-size finiteness. Pass them and descend, stopping if w survives at a rank. To see that stabilization is dense, begin instead with any open ball and successively shrink inside it to avoid each current closed rank, nowhere dense since contained in the nonsingletons, then pass the finitely many intrusions. The stabilized opens therefore give another sample: disjointness and properness follow by simultaneous stabilization near any proposed conflicting points.

**Support at a survivor.** Suppose w survives in Hₖ as above. If d is absent there at some stage β of this tail, it stays absent at w until λ by prior labeled-rank monotonicity. Begin at β with a neighborhood V of w free of d. Descend through j=k,…,3, shrinking V each time so that all higher-rank closed patches since β and before λ whose centers carry d miss V. This requirement holds initially.

At the step for j, Hⱼ∩F_d cannot acquire a point anywhere in V before λ. Moves of rank at most j preserve its absence. A higher patch meeting V has no d on its entire closure before or after. At an intermediate limit the preceding induction for supports would give all requisite labels simultaneously on a preceding tail. Thus there is no rank j center carrying d within V. Only finitely many changes at that rank centered with d can reach a smaller ball about w. Their closed patches miss w because w survives in Hₖ⊆Hⱼ and they clear Hⱼ on the closed patch. Shrink past these finitely many patches, completing the step.

At the end no move can introduce d into the remaining neighborhood; the literal limit opens cannot introduce it either. Thus d is absent at the limit. This proves the support assertion at survivors, and elsewhere it follows by stabilization.

Every limit link now held on a common preceding tail for its two support memberships and therefore also at every earlier stage. Likewise a limit membership in a rank or labeled rank requires only finitely many labels on a common preceding tail, proving the second assertion by earlier monotonicity. This closes the induction.

If there were a move at every countable ordinal, the decreasing closed H₆ could strictly decrease at only countably many stages by a countable ball base, whereas every rank six move strictly decreases it. Beyond the countable supremum of these stages, apply the same argument to H₅, then H₄, then H₃. This is impossible. Use the terminal sample henceforth.

## 3. Witnesses, interfaces and active pairs

A pair of labels at p is robust if their closed supports have a nondegenerate compact connected common subset in every neighborhood of p. It is active if its exact list occurs on an open arc of Γ_p. The robust graph is connected, robust edge loci are closed and active pairs are nonrobust by the [contact tools, §1](equal-four-1-contacts.md).

Call a label h at p cuttable if some neighborhood has no nondegenerate compact connected set common to all remaining center labels. By [boundary cuts, §§1–2](high-link-cuts.md), every unwitnessed high label is cuttable. At such a failure choose an arbitrarily small patch as in §2 whose boundary misses the common locus of the other center labels. The closed patch can be chosen to have no point with a closed h witness, by compactness of unit radii. Remove the closed patch from every old open set and fill its interior genuinely with h. The boundary is nowhere dense; the new opens are disjoint, dense in union and proper. No link is created, since the diameter is below one and all possible new h points are in the cleared region with no old h witness. The interior loses all multiplicity, and on the boundary at most h is added, so the entire closed patch clears Hₘ. This would be an available move. Thus every high label is witnessed.

At every high site the [supported-interface data, §1](dual-four-six-2-local-moves.md) are impossible for a source i with two nonparallel witnesses. Use exactly the clearance and transfer there, with a small open patch in place of the final disk and boundary avoiding H₄ by the boundary cuts. For clarity, the data consist of finitely many compact pieces covering the old closed i support in a small closed disk, the pieces themselves being subsets of that support, each piece assigned a target different from i, already present at every nonsingleton on that piece; pieces with different targets meet only at nonsingletons. Shrink to keep only pieces through p, so the targets are center labels.

Combine pieces with the same target. The clearance says that sufficiently near p no point of a piece has an open witness of its target. Indeed, otherwise unit circles of such open witnesses, tending to a limiting circle through p, would miss the target support. Their short arcs inside a fixed small disk meeting this piece must lie wholly in it: membership is relatively closed, and open since there every piece point is a singleton i with no other target piece nearby. The limit gives an i through-arc at p, impossible against two nonparallel witnesses.

Inside Ω assign each old open i point to its piece's target, removing the closed patch from the old open i. The assignment is locally constant; keep all other old opens and add the transferred open subsets. Density and properness follow from the boundary, clearance and diameter. Every gain of a closed target is at an old singleton i with locally fixed assignment; this includes the patch boundary. Even a closed target witness would contradict clearance by approximating it by old open points and translating the singleton by the same displacements inside its original larger piece. Thus no new link is made. The source disappears inside and on the cut gains raise only singletons to order two, so Hₘ is cleared there too.

The same argument works at exact triples with a nonrobust pair: locally H₃ is then in the intersection of that pair, which on a small compact disk is totally disconnected, so the boundary can miss H₃. In particular at every order at least three a robust leaf with two nonparallel witnesses is impossible. Indeed throughout a small neighborhood, every nonsingleton with that leaf already carries its sole neighbor, by robust connectedness and closedness of edge loci. This is the one-target interface, and at order three a leaf also guarantees a nonrobust pair. Each active label has two nonparallel witnesses from its arc. Hence all active labels at high sites have robust degree at least two. At exact triples an active pair is impossible since the pair itself is nonrobust.

Finally, the [two-sector rule for deletion of an active pair](active-pair-deletion.md) holds at every high site. Its §§2–4 supply precisely a move of §2 here whenever the rule fails, including the closed cut and the check for gains at old interior lists of the deleted group. No separate preparation of that rule is made.

## 4. Wedges and direct transfer

At a high site p all cuttable targets h satisfy the following further restrictions.

* A different source i cannot have **every** nearby punctured closed i point free of closed h witnesses.
* The nearby closed support of a source i cannot be confined to one or two short closed wedges, with a cuttable target different from i present on both bounding arms of each wedge. Use the exact geometry of [the wedge test, §3](dual-four-six-2-local-moves.md): straight or circular arms, tangent aperture strictly between 0° and 180°, interiors disjoint, two wedges either separated in angle or sharing an arm with both targets.

For either failure choose a boundary missing the bad sets for the indicated targets as in the boundary cuts. In the first case transfer the old open i inside the patch to h and remove the closed patch from open i. A new h point lies in the old i support and cannot be p, where h was already present. Hence no new link occurs; the source disappears inside.

For the wedge case transfer by wedge, with the same closed removal. No old open i point lies on a bounding arm. In a sufficiently small wedge neighborhood no point of the wedge has a genuine witness of the target. Otherwise take a sequence tending to p and limiting witness circle through p. One short step on that circle goes strictly outside the wedge since its tangent directions are antipodal. The approximating circles must cross a target arm, impossible against the genuine witnesses; take the steps well inside the original radial cutoff. Every actual gain of a target is strictly interior in angle, even at the smaller patch cut, since the arms already carry their targets. A closed target witness would give the same contradiction by genuine approximation and simultaneous translation of the gained point inside the larger clearance wedge. The diameter condition excludes two new endpoints of a link.

In each case the opens stay proper and disjoint with dense union. At most one target can be gained on the boundary, so the bad-set avoidance and loss of i inside clear Hₘ on the closed patch. These too would be moves of §2. At full sites **all** targets are cuttable, so these conclusions include the one- and two-wedge rule at full sites adjacent to dual four-sites as well as the single-target restrictions in the through-double theorem.

## 5. What follows and what is retained

Sections 3–4 verify in this one sample the fixed assumptions of [the nonfull-edge theorem](high-edges-need-different-nonfull-lists.md). That theorem gives the stated alternative. Since each final high label has a witness, every such label belongs to an old closed link by §2. This proves the claimed inclusion for high sites and their labels. It uses witness saturation **at the end**, not monotonicity of H₄ at each higher-rank change.

The proof does not require a triangle-palette law. In the six-color setting all twenty palettes occur on genuine triangles at every stage, including limits, by the following separate argument. Indeed for a sample of this kind there is an ordinary proper coloring choosing from its closed lists whose every finite restriction is realized by arbitrarily small common translations into the sample's genuine opens. For each finite set of points and each translation tolerance, the allowable color words form a nonempty finite set by intersecting finitely many dense open sets of translations. The corresponding closed cylinder constraints have the finite intersection property by taking the union of point sets and the smallest tolerance. Compactness of the product of finite color sets gives the coloring. Apply the [radius theorem](reciprocal-squares-radius.md) in any open disk of radius 7.04 and translate the finite triangle back into genuine opens within the same disk. This rederives occurrence in each sample; it does not track individual triangles or imply preservation of arbitrary restrictions by a move.

For the ordinary plane question, the [dense-open normal form](universal-profile-preserving-dense-open.md) supplies an initial sample from a hypothetical proper six-coloring. The inclusion of high sites above refers to that initial dense-open sample, not to a prescribed original coloring. To conclude that a differing nonfull edge must occur would still require excluding the edgeless alternative for the prepared sample. Even such an edge would not itself be a contradiction.