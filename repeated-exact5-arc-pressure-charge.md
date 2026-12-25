# Repeated exact-five outgoing arc pressure and reciprocal simple-witness charge

AI-assisted working manuscript, independently cross-checked on 25 December 2026; not peer reviewed. This gives new balanced-edge and vertex-degree inequalities in the jointly normalized regular-map class, including a strict increase of the outgoing arc minimum for every repeated exact-five site and every serving simple exact-five witness. No full-plane non-six-color conclusion from these inequalities alone.

## 1. Setting and results

Use the previous checked locally finite Jordan semialgebraic proper open-hue map, joint degree/normal-witness/adjacent-cusp absorption/balanced-only preparation, and the prior theorems:
- exact4 is simple degree4; full (six support) simple degree6;
- exact5 either simple degree5 or one repeated H with two antipodal zero-opening cusp sectors and four strictly positive singles, degree6;
- at a repeated exact5 source p, four single widths ordered between its cusp rays are a,180°−a,b,180°−b; either both a,b∈[60°,120°], or a=b strictly outside that interval, with 0<a,b<180;
- every repeated exact5 has a SIMPLE five-plus normal witness, of status B/M, M/B or B/B; extreme sources always can choose B/B; M/M is never high. These are the conclusions of 'exact5-all-simple-witness.md' and its dependencies.

Notation: B denotes a genuine balanced unit-circle arc at a source, with two distinct actual inside/outside source hues; M denotes singleton actual missing hue on an exact5 source rim. Each balanced genuine edge has a unique unit-circle center, ends at true vertices, and angular length at most 60° (its adjoining hue closure connected, diameter≤1). At exact5, generic six-angle palettes are pairwise disjoint on cyclic consecutive positions, so M has at most three positions per orbit, hence balanced angular length at least π. At full source, previous checked proof gives at least seven centered genuine balanced edges. At active4 at least one. These are earlier facts.

New results:
1. EVERY repeated exact5 source has balanced angular length STRICTLY greater than π, hence at least FOUR centered balanced edges.
2. If a simple five-plus normal site q serves as witness for repeated exact5 p, there is a reciprocal genuine balanced edge germ centered at q ending at p (two for B/B). All these reciprocal edges have angular length STRICTLY below60°. Consequently a simple EXACT FIVE q serving at least one repeated source has at least FOUR centered balanced edges (instead of the generic lower bound three).
3. Distinct repeated sources served at one simple witness q consume distinct incident balanced edge germs there, at least two for each selected extreme B/B source and one for any middle source. This gives a weighted actual endpoint-germ charge sharper than an unweighted high-neighbor cap. No new unweighted numerical improvement over the earlier witnessed-star lemma is claimed.
4. Every repeated exact5 has at most four five-plus unit neighbors, at most two when a≠b. This directional cap is independent of the weighted charge.
5. The two outgoing lower-bound improvements and sharpened exact4/full degree caps give the finite-window and periodic inequalities of Section6.

## 2. Strict balanced angular length at every repeated exact5

Use the exact generic tangent chart enumeration in 'exact5-repeated-tangent-shapes.md' (44 compositions → eight surviving), and its two side statuses. In each six-angle orbit the number of B positions is at least three by missing singleton disjointness. The angular balanced length is the integral of this B count over one 60° base-phase interval (angles in degrees, π corresponds to 180°). The actual orbit word is piecewise constant away from finitely many actual rim switches and central limiting-sector tangent alignments. Thus equality at length π would force EXACTLY three B positions in EVERY ordinary generic phase (not just almost every phase); any nonempty open phase interval of four B positions gives strictly larger integral. With exactly three B positions, the three M singleton positions form an independent triple on the cyclic orbit, so statuses necessarily alternate B,M,B,M,B,M or the opposite parity.

### 2.1 Unequal splits

If a≠b, the shape theorem requires both a,b in [60°,120°]. Count tangent rays in the first singleton sector (0,a) and the third (180°,180°+b) when their equally spaced base tangent phase is alpha∈(0,60°) relative to the cusp axis. The counts m_0,m_2 are each one or two. Each equals two precisely on the open interval alpha<a−60 or alpha<b−60 respectively, away exact endpoint coincidences (if width=60 that interval empty, if120 it is the full phase interval). Since a≠b, there is a nonempty open phase interval where m_0 and m_2 differ, and m_1=3−m_0, m_3=3−m_2. The chart is either 1221 or 2112. The earlier exact enumeration gives exactly one ordered palette sequence for each, with FOUR B positions. Removing finitely many nongeneric phases leaves positive measure. Thus equality π is impossible when splits unequal, including all endpoint cases a or b=60°,120°.

### 2.2 Equal splits, including equality endpoints: exact parity transition replay

Let a=b in (0,180). We assume for contradiction that exactly three B at all ordinary phases. In each allowed tangent chart the enumeration gives exactly TWO ordered orbit states with three B, distinguished by their parity: index 0 has M at position0 and B at odd positions; index1 the reverse. (The replay checks these two possibilities in every interval.) Other states with four B cannot occur under the assumed length equality.

For the local transition cuts use the identical strict sign-cell coverage method as in the previous extreme/all-middle witness notes. Details are included here to specify the replay:
- Physical q_i angles alpha+90°+60°i, lower near tangent ray alpha+60°i. The four positive sector intervals in degrees are [0,a],[a,180],[180,180+a],[180+a,360]. Generic left/right palettes formed by whole-sector strict inclusion in near semicircle (alpha+60i, alpha+60i+180) or its antipodal far interval, plus singleton M. Consecutive palettes sets disjoint.
- At an exact transition phase, possible source support at q_i uses CLOSED semicircle inclusion. Every positive single is eligible at most one sign. Repeated H may be supported only when alpha+60i=0 mod180 (the two cusp-normal witnesses), with FAR sign to p by prep. Missing M unconstrained relative p. Actual half-arc B labels require their respective inside/near and outside/far source signs.
- Compare same hue on clockwise-before arc at q_i and counterclockwise-after at q_(i−1): distances strictly<1 by short chord, so NEAR relative that neighbor; reverse half-arcs FAR. For next neighbor reverse signs. Apply connected actual region product and fixed incident-sign rule. Unknown/unobserved signs remain unconstrained (sound necessary overapproximation).
- At q_i the three unit circles about p,q_(i−1),q_(i+1) have six strict sign regions realized by small radial displacements. Their signs relative those centers are (F,F,F),(F,F,N),(N,F,N),(N,N,N),(N,N,F),(F,N,F): set q_i=(1,0), other centers (0,0),(1/2,−sqrt3/2),(1/2,sqrt3/2), take directions 0,60,...,300 and small radii. Each region must be compatible with some possible hue, by density. This is the exact transition coverage test, not a claim of sufficient local realizability.

All categorical phase-event cases for a=b are represented by integer widths a=30,60,90,120,150: the three open intervals separated by the multiples60, and the two equalities 60,120. This suffices because the central sector boundary order relative to an equally spaced tangent lattice changes only at alpha=0 and alpha≡a mod60 (two pairs of opposite boundaries at these phases). Within each open interval between these events all inclusion tests and hence sign-coverage transitions have the same categorical inputs; the order type at an internal event and at the cusp wrap is also the same for any a in the corresponding open width range. Take a representative midpoint phase within each open event interval to test ordinary switches (actual rim half-arc switches can occur there independent of central event). For boundary equality a=60 or120 the two sources of event coincide at alpha=0, and there is just one open phase interval. At the exact cusp wrap the left orbit index must be shifted by one, because q_i(−ε)=q_(i−1)(60−ε). This is a physical indexing identity, not a free permutation of hull labels.

The exact verifier 'verify-exact5-repeated-balanced-length.js' tests each ordinary parity flip, the two-by-two possible internal event transitions when present, and the two-by-two cusp wrap transitions. All integer (representative midpoints are integers), finite palette recursion, no solver. It asserts the following:
- every generic chart has precisely the two B3 states in parity order described above;
- ZERO ordinary parity flips pass, in every open phase interval for all five representatives;
- at an internal event (present for 30,90,150) the only transition index pairs passing are (0,0),(1,1), same parity in the same physical orbit indexing;
- at the wrap (all five representatives), after shifting the LEFT group's indexing by one as required, the passing pairs of UNSHIFTED left-state index and right-state index are exactly (0,1),(1,0).

Thus on the open phase interval (0,60), neither an ordinary actual rim breakpoint nor the internal central boundary event (if present) can change the B3 state parity index. A closed actual phase path must use the same index immediately after 0 as immediately before 60. But the cusp wrap requires opposite indexes of those two actual states. This contradiction eliminates balanced angular length π for every equal split, including60 and120. It does not exclude all transitions with B4 or assert continuity of their actual map geometry.

Together Sections2.1–2.2 show balanced angular length >π at EVERY surviving repeated exact5. Each genuine balanced edge centered p has angular length≤60°, so at least FOUR edges.

## 3. Reciprocal balanced edge germs and strict short arc

Let q the simple five-plus normal witness chosen for repeated exact5 p. It is B/M, M/B or B/B (never M/M if high-five, by the earlier theorem). There is at least one actual positive-length balanced arc on S(p) approaching q; B/B has two distinct half-arcs. Thus q has one or two genuine incident balanced edge half-germs centered p, and the center of each such germ is unique.

Take one of these balanced half-arcs with actual inside/outside source labels A,B respectively (not H, not M at generic p-rim directions). The inside region A near q lies strictly inside S(p). Shared-sign synchronization implies the actual A incident region at p lies strictly INSIDE B(q,1) (NEAR). Since q is one of p's H double-FAR normal witnesses, the repeated H cusp at p is strictly OUTSIDE B(q,1), and H is also supported at q.

The A single sector at p is adjacent to one of the H cusp germs: all four singles (two per semicircle) have one such adjacent cusp as proved in the shape theorem. Along that common genuine A/H boundary germ issuing from p, both actual incident hue regions approach each point with opposite strict signs relative to S(q,1). Thus the germ lies EXACTLY on S(q,1) near p, with source q supporting both A and H. It is a genuine balanced unit arc centered q ending at p. For B/B q, the two inside labels of the two balanced half-arcs at q are distinct, the two singles on the hemisphere toward q (Section2 of all-simple-witness note). They are adjacent to the opposite H cusp occurrences, so give TWO distinct reciprocal balanced half-germs centered q at p, with H on exterior and their respective inside hue labels. This uses actual boundary geometry, not an assumption of mutual labeling symmetry.

Any such reciprocal genuine balanced edge from p has angular length≤60°. If equal60°, the other endpoint y is unit from p and forms an equilateral triangle with q,p, since both endpoints on S(q,1). The edge carries H on one adjacent side everywhere (fixed genuine edge labels), so y∈F_H. But H repeats at p with opposite zero-opening rays, and every unit H support relative p lies only on its perpendicular normal axis pq. The point y of an equilateral triangle is NOT on that axis. Contradiction. Hence every such reciprocal q-centered edge ending at p has STRICT angular length<60°.

If q is simple exact5, its total centered balanced angular length is at least π, as for any exact5. With one genuine centered edge of length<60°, exactly three edges of length at most60° could not reach π. Thus it has at least FOUR outgoing balanced edges (not just three). No condition of angular continuity at the other endpoint is needed beyond its support H from closure of the actual adjoining edge region.

## 4. Weighted charge and degree cap

For each repeated exact5 p choose one simple five-plus normal witness q given by the earlier theorem. If p has a strict extreme split choose a B/B witness (that theorem guarantees one), for middle choose any high simple normal witness (at least B/M or B/B). At q allocate one incoming genuine half-germ of S(p), two if p extreme and its chosen witness B/B. Distinct repeated sources p≠p' cannot allocate the same germ because two distinct unit circles cannot share a nontrivial arc; two opposite outgoing half-germs at q for a B/B witness are distinct occurrences in the local cyclic half-edge list. Simple exact5 vertices have degree5 and full simple degree6, so their available incoming germ capacities are 5,6. These are ACTUAL balanced endpoint incidences, not merely counts of abstract unit-neighbor vertices. The unweighted numerical capacity agrees with the prior witnessed-star neighbor bound in this prepared map; its additional content is the two-germ charge for extreme sources and the reciprocal outgoing-edge construction.

Let C_mid(B_R),C_ext(B_R) count middle and extreme repeated exact5 in a radius-R disk. Let S_w(B_(R+1)) count simple exact5 vertices in the enlarged disk which serve at least one repeated source as normal witness (any such B/M or B/B witness, not necessarily selected), and F_w the analogous full vertices. Each selected unit witness lies in the enlarged disk. Thus
          C_mid(B_R)+2 C_ext(B_R) ≤ 5 S_w(B_(R+1))+6 F_w(B_(R+1)).
One can instead use the actual selected B/B weights for some middle sources too. For all S_w, the four-outgoing lower bound is valid by Section3.

Independently, any five-plus unit neighbor x of repeated exact5 p is either one of its two H normals, OR off these axes. In the latter case H unavailable at x. Since x omits at most one of six hues, it must omit H and share ALL four positive singles of p; its palette is exactly the four singles plus M (not full). The two antipodal tangent rays to the p→x unit direction cannot lie strictly in any of the four positive sectors, because that sector would then have actual points on both strict sides of S(x) near p and its shared hue would violate fixed sign uniqueness. Therefore both tangent rays are among p's four DISTINCT limiting sector boundary directions: the cusp axis rays 0 and180°, and the two extra boundaries a and180+b. Outside the primary cusp normal directions, the tangent rays must thus be the extra two, which are antipodal iff a=b (with all widths in (0,180), no coincident endpoints, including widths60/120). Hence at most two primary directions and two secondary directions total: every repeated exact5 has ≤4 five-plus unit neighbors, ≤2 when a≠b. Off-axis neighbors, when possible, use the specified missing-H palette. In the unequal middle branch all five-plus neighbors lie on the primary axis and at least one is simple, so it has at most ONE repeated five-plus unit neighbor. This last assertion is restricted to each unequal source individually; no claim that a graph containing equal-width sites has no chains.

For comparison, at any simple five-plus q (distinct sectors width≤π), a generic normal whose two opposite tangent rays miss all limiting boundaries would split two DISTINCT positive sectors into both strict distance signs. Neither shared hue could be present at a five-plus neighbor, which omits at most one hue. Thus all five-plus unit neighbors occur on at most 2t(q) candidate normals (at most t distinct boundary rays, each gives two opposite normals). The actual witnessed-star bound is stronger for unweighted degree in the jointly prepared class; the weighted germ and off-axis palette conclusions above are genuinely additional.

## 5. Counting conventions

For a disk B_R of radius R, let V3 count trichromatic true vertices (degree≤4); A4,P4 active/passive exact4 (both degree4); S5 simple exact5 (degree5); C5 repeated exact5 (degree6); F6 all full (simple, degree6). S_w⊆S5 and F_w⊆F6 count simple serving witnesses as in Section4, and C5=C_mid+C_ext. Let E_b(B_R) count distinct genuine balanced edges whose unique source centers are in B_R, regardless of whether their endpoints lie there. Both endpoints lie in the unit-expanded disk because each is unit from the source. A single edge contributes two endpoint-germs even if both endpoints lie at the same location (the argument here has no need for such loops, and the angular length cap rules out a full-circle loop balanced edge). Counting actual endpoint incidences is bounded by total genuine true-vertex degree in the buffer.

## 6. New finite-window and stationary inequalities

The previous minimum centered edge counts, sharpened by Sections2–3, give
     E_b(B_R) ≥ A4(B_R)+3 S5(B_R)+S_w(B_R)+4 C5(B_R)+7 F6(B_R).
Here S_w uses any serving simple exact5 source q within the disk even if its witness p lies outside: the reciprocal short edge at q is a source-count property, not a requirement to count both sites in the disk. All center types disjoint apart from the intentional one-extra S_w. The outgoing-edge bound is independent of the weighted incoming germ charge.

Combining with actual endpoint degree bounds yields the finite buffered inequality
     2 A4(B_R)+6 S5(B_R)+2 S_w(B_R)+8 C5(B_R)+14 F6(B_R)
       ≤ 4 V3(B_(R+1))+4 P4(B_(R+1))+4 A4(B_(R+1))
             +5 S5(B_(R+1))+6 C5(B_(R+1))+6 F6(B_(R+1)).
This is exact for any finite observation radius, no density limit assumption. It uses the tightened exact4/full degree caps (4 and6), and the +1 outgoing arc minimum of ALL repeats and of serving simple exact5, which are not merely improvements to an unweighted neighbor count.

For periodic maps with finite true-vertex counts per fundamental period, divide by area and the fixed unit-buffer difference tends to zero. Denote lower-case letters by the corresponding intensities. The result simplifies to
                8 f6 + s5 + 2 c5 + 2 s_w
                    ≤ 4 v3 + 4 p4 + 2 a4,
together with
                c_mid + 2 c_ext ≤ 5 s_w + 6 f_w.
The ordinary bounds s_w≤s5 and f_w≤f6 hold. For example one can eliminate s_w to obtain the weaker combined pressure
    8 f6 + s5 + 2 c5
      + (2/5) max(0, c_mid+2 c_ext−6 f6)
                 ≤ 4 v3 + 4 p4 + 2 a4.
These are necessary linear/piecewise-linear inequalities, not contradictions by themselves. All density simplifications here are restricted to the stated periodic finite-intensity scope; the finite buffered formulas need no such hypothesis.

## 7. Conclusion

The repeated exact5 branch has a stronger outgoing minimum AND forces actual incoming simple-fiveplus balanced germs, with reciprocals short enough to strengthen the simple exact5 witnesses' own outgoing requirements. These are geometrically coupled degree/endpoint charges. They do not settle the remaining high branch because sufficiently many low vertices may still satisfy the inequalities and the geometry of those low supports remains to be controlled. No unconditional full-plane six-coloring statement.


**Related work.** The map-contact and unit-rim techniques build on Georgy Sokolov and Vsevolod Voronov, *On the chromatic number of the plane for map-type colorings*, [arXiv:2502.01958](https://arxiv.org/abs/2502.01958), DOI 10.1016/j.disc.2026.115321. The present conclusions have only their stated regular-map scope.
