# Five-centered private passage allowing two-shared entry

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof, not peer reviewed.

Use the ordinary terminal sample satisfying (T3),(R3) of [the local triangle reduction](three-shared-local-triangles.md): no high edge shares more than three labels, and edges that share three have no approaching exact central-pair intervals in either direction. A high edge joins unit neighbors of closed support order at least four. Entry on an edge sharing only two letters is allowed.

**Claim.** On every three-shared edge, at each four-end \(X\) its one letter \(q\) missing at the other end \(O\) passes through \(X\) on \(\Gamma_O\) (holds throughout a relative neighborhood). Its sole unit witness at \(X\) is \(2X-O\). In particular the radial identity of [reflection, §1](three-shared-radial-reflection.md) still holds: if this private letter is witnessed on the unit circle about \(P\), then
\[
                        |O-P|^2=2|X-P|^2+1 .
\]

For \(O\) of order four the passage is immediate from (R3) and the [central-only arc test](three-shared-active-entry.md), since only \(q\) among the exteriors is present. We specify the substitutions for a five-site \(O\). A high neighbor of a five-site always shares three labels with it, is a four-site, and has two **low** common neighbors with it by the local triangle reduction. In particular all no-entry uses on edges incident to a five-site survive verbatim.

## 1. The one changed opposite slot

We need only the **nonpassing** case of [the four–five common-neighbor argument](three-shared-five-poles.md). Its notation here is \(X=A=0,\ O=B=e_0\) in degrees, \(S(A)=ijkq,\ S(B)=ijkde\), with \(q\) not through. The low common slots are \(U=e_{60},V=e_{300}\). Sections 1–2 there use only the low order of \(U,V\), no entry on \(A,B\), and the local tools. Thus \(qi\) is the unique activation at \(A\) after naming. Each single (one of \(d,e\) retained) is \(qid\) or \(qie\) with \(qi\) cofinal on \(\Gamma_A\) and \(id\) or \(ie\) cofinal on \(\Gamma_B\). Each double has cofinal \(de\) on \(\Gamma_B\). Here cofinal means via exact pair intervals.

For a double \(U\), the two-crossing projection at the start of §3 gives cofinal \(qi\) at \(W=e_{120}\) on \(\Gamma_A\), as before: the \(de\) cover near \(B\) follows from (R3). **\(W\) need not be assumed low.** If it is low, the argument in that section gives \(S(U)\) among \(de,dej,dek\). If high, the entry on \(A,W\) forces \(S(W)=qide\) by (T3),(R3). The low \(U\) cannot be \(deq\) or \(dei\): complementary coverage on \(\Gamma_U\) near \(W\) would respectively force \(i\) or \(q\) through there against the transverse witness \(A\). Thus the identical menu for **\(U\)** holds. Reflect for \(V\). No low-order assertion for this opposite slot is transferred.

## 2. Passage

Apply the following proofs with that menu:

* [Five-site path, §§1–6](three-shared-five-path.md). In §1 adjacent high slots are excluded because the center has order five. In §2 the high slots \(X,A,B\), when present, are on that five-centered circle (using the path proof's own notation). Their exact central triples on the exterior-free arms and translated tests follow from (R3), as do the exterior covers on their own circles near the five-site in §§3–6. At adjacent low slots the argument uses only the single and double lists and cofinal pairs in §1 above. No opposite-slot order from the earlier common-neighbor proof is required. Thus the path conclusion and the generic and low-slot comparisons remain available.
* [Equal singles](three-shared-equal-singles.md) and [at least one double](three-shared-double-primary.md). These tests start at two single primaries. Their phase and translated exclusions use no entry from the five-site to its high neighbors, and the robust pin and arm arguments use exterior covers in reverse, also from (R3). For each other high slot on the five-site circle, the adjacent single/double menu is exactly the one in §1. The cofinal \(qi\) arcs at a single did not use \(W\).
* [Both doubles](three-shared-both-doubles.md) uses just those primary lists, their cofinal exact pairs, and the [transverse sector test](transverse-sector-interface.md) at the original edge. In particular the two adjacent lists on the open central triple intervals are exactly \(de\) since the possible extras at the doubles are in the triple, not \(q\). The [isolated vertex test](three-shared-isolated-activation.md) has local hypotheses: precisely these intervals, the path and the two arc restrictions at \(O,X\).
* Now use [private passage, §§1–3](three-shared-private-passage.md): the independent central triple, parity-meeting and final two disjoint edge tests use the path proof's local comparisons and the just-established nonpassing conclusions at **any** high slot of this five-site. In particular such a slot cannot have \(q\) on either adjacent slot if \(q\) does not pass. This proves passage.

The sole witness and the identity follow as in radial reflection §1 from passage, absence at the other end, high-label witnessing and the midpoint calculation. No assumption of a global absence of entry was made.