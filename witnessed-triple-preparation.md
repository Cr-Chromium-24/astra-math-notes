# Preparing a rank for witnessed triples

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

## 1. Statement

Use the dense-open sample of [binary-component preparation](binary-component-preparation.md) with its notation Hₘ for order at least m, Fᵢ for closed supports, and S(x) for the list at x. A link is a pair of points at distance one with a specified common closed label. A label at x is witnessed if x belongs to such a link of that label. Let
                   
       J = H₄ ∪ {x : at least three distinct labels at x are witnessed}.

This is closed by compactness of unit directions, and H₄⊆J⊆H₃.

**Claim.** The sample can be prepared with no available move of the binary-component preparation (including all [ordinary moves, §2](nonfull-edge-preparation.md)) and no J move as follows. At a point p of order exactly three with three witnessed labels take 0<r<1/4 and an open patch containing the open r-ball about p, with closure in the open 2r-ball. Only the three old center labels may occur on the closed patch, before and after. Outside that closed patch the opens are unchanged. The result must be a sample, create no closed links, and clear J on the open r-ball. No clearance of J is required on the patch boundary.

The simultaneous preparation retains only old links. A prescribed site, configuration or component need not survive, so any such entry must be derived afresh.

## 2. Proof

Insert J in the priority list between H₄ and H₃, preserving the complete previous move menu. We detail the additions to the transfinite argument of [the binary-component proof, §§2–3](binary-component-preparation.md), called the base. As there, iterate choices of moves, using the base ultrafilter convention and normalization at countable limits.

A J move creates no order-four site and weakly decreases J, since it creates no link. Any point of J that survives inside its closed patch has all three old center labels, both before and after. Thus it also weakly decreases every J∩Fᵢ. The old moves of rank three or two preserve these same monotonicities by link decrease and closed-patch clearance. They still need not preserve the survivor labels of arbitrary unmarked triples at higher moves.

Keep the induction of the base, with local rank decrease and labeled-rank decrease also at J on open balls and intervals free of higher moves there. Fixed-size finiteness for the ranks through H₃ now includes J: in the base descending proof, clearance of the whole patch was not needed for that step. Centers of infinitely many patches of one rank with inner radii bounded below in a bounded region would have a convergent subsequence. Before the supremum of its increasing stages, exclude higher ranks successively near the limit point. After one late clearance, the chosen rank cannot recur on a common inner ball there by local monotonicity. Any further patch of that rank reaching the half-ball needs a fixed minimum size since its center is outside the ball. Hence the same descent as in the base passes each higher rank and gives the contradiction. The local descent and density proof likewise uses only the nested closed ranks, their monotonicity, and this finiteness. As in the base it stops at H₂ without requiring fixed-size finiteness there.

Here are the shielding and limit details. At a survivor w in a rank on a neighborhood and tail free of higher moves, suppose a label d is absent there at w at some stage of that tail. Begin with a small connected neighborhood free of d at that stage. Descend as in the base from the survivor rank to H₃, now including J in its position. While descending, exclude all higher closed patches with d at their centers from the shrinking neighborhood. At the current rank its intersection with F_d cannot arise on this neighborhood: same or lower moves preserve absence, higher patches there omit d throughout, and at an intermediate limit the same assertion follows from the prior induction. For J, a point with four labels at such a limit had them on a preceding tail; in the other case the three witnessing links held at every earlier stage by link monotonicity and the extra support membership d on a preceding tail. Thus all needed data would have coincided. As before, a limit point of order at least two cannot be in the alternative of a neighborhood eventually free of H₂.

Consequently no center of the current rank carrying d lies in this neighborhood. By fixed-size finiteness only finitely many patches of that rank with d can reach a smaller concentric ball. They miss w: for ordinary ranks by closed-patch clearance and survival; for J because w would be in J throughout this tail, so such a patch touching w would force d at w by the three-label condition. Shrink past them and proceed. After this descent the nonround H₂ fills cannot introduce d into the remaining ball by the boundary and connectedness argument of the base. Hence the same support assertion holds at the limit.

Now link monotonicity follows by using the common ultrafilter-large set for both support memberships as in the base. The rank and labeled-rank assertions at J at the current limit follow from the same four-label or three-link argument just used for intermediate limits. This closes the induction. The base termination argument applies to this finite list of closed ranks since each move strictly decreases its own rank. This proves the claim.
