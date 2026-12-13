# A five-support cycle site in 245727 has one of 28 graphs

Use the renamed labels of [245727 local finiteness](245727-local.md): omitted palettes \(123,456,236,356\), signs \(123\mid456\). Write \(S_p,G_p,Q_p\) for the supports, robust graph, and edges of this graph lying on simple cycles. All robust cycle loci are locally finite. The [six-support reduction](245727-no-six.md) supplies necessary cyclic word families at all cycle sites and excludes full support everywhere. Its §1 notation \(A_p,M_p,R_p\) denotes guaranteed marks, labels occurring in every retained word, and forced unit witnesses.

**Proposition.** If \(p\) is a cycle site with five supported hues, its graph is one of the **28** exceptional graphs in the [standalone verification](verify-245727-marked-five.js), the ones for which §1 of that reduction does not guarantee a mark on the missing hue. The argument excludes the 676 other graphs; it does not presume that each exceptional graph fails to alternate in the actual sample. No assertion that any exceptional graph is realizable follows.

Indeed there are 704 five-support cycle states among the 1,355 at the previous stage. Color permutation \((14)(25)(36)\) preserves the list. For the 676 with missing hue \(a\in A_p\), we can thus restrict \(a\) to \(1,2,3\). The exceptional 28 and all smaller states remain available as terminals throughout.

## 1. The six terminals and the two words

Use [the marked-absence switch proof, §§1–3](245758-no-five-cycle.md), whose common tests need no special palette list. We describe the application and the changes. Use indices modulo six, \(\kappa=\pi/3\), \(e_i=(\cos i\kappa,\sin i\kappa)\), \(J\) counterclockwise quarter-turn. A slot containing \(a\) is **inactive**; every other slot is an active pair, both labels supported at \(p\). These kinds alternate. By [the literal endpoint theorem](two-sided-literal-endpoints.md), [pair isolation](pair-local-bootstrap.md) and local finiteness there are only finitely many full active seams. On either side of each breakpoint the active positions and pairs are fixed, though inactive lists need not be. The \(a\)-bit has to change somewhere.

Set \(p=0\), rotate to place that switch at zero, and take simultaneously generic offsets approaching it from each side for \(p\) and the six terminals \(q_i=e_i\). Use fixed words \(w,v\) along subsequences before and after, respectively, with \(w\) active at even positions, \(v\) at odd ones. The active pair at \(q_i\) is \(I_i=w_i\) for even \(i\), \(I_i=v_i\) for odd \(i\). Put \(B=\bigcup_i I_i\). For \(a=3\) use all words. For \(a=1,2\) group words with a fixed ordered triple of active pairs, replacing each inactive position by its **intersection** over the group. Rotate the first word to a canonical active triple, and use every distinct odd rotation of the similarly normalized second word. Each retained inactive list still contains \(a\). A singleton in such a position may represent part of an actual pair; the tests below either use it only as a mandatory label or allow the missing partner explicitly.

At each \(q_i\) require \(I_i\in Q_{q_i}\), by the literal endpoint theorem; the other position must fit \(q_i\), meaning a supported singleton or a robust edge. Thus all six hues are witnessed there, five by \(p\) and \(a\) by \(q_{i+1}\). Delete words with singleton bilateral tangent lists at the terminal, repeat the family tests and update its marks and avoided edges. Every robust edge at either of \(p,q_i\) must be avoided in the other's angular family by [the circle-cover test](245758-local.md). Any common mark must have the same support status by [reciprocal switches](reciprocal-switch-single-hue.md).

For each side require a response \(Y_i\) at \(q_i\), indexed from the bearing toward \(p\) plus the same offset. With \(W=w\) or \(v\) on that side,
\[
 W_{i+k}\cap Y_{i,k+3}=\varnothing,\qquad Y_{i,0}\text{ fits }p.
\]
This is equal absolute bearing disjointness and upper semicontinuity, as in the marked-absence switch proof. The two reciprocal slots at index zero at one terminal cannot share a label of \(B\): otherwise at \(p\) the label would have opposite limiting secants \(Je_i,-Je_i\), impossible by its strict projection sign on an active arc.

Use all terminal-mark comparisons from the same proof. In brief, same-parity sites cannot share a mark of \(B\cup M_p\) by the one-sided spoke obstruction and same-phase gap. No parity triple can share any mark by the equilateral alternator gap. Consecutive sites cannot share a mark in either retained word or \(M_p\). Any other shared mark must have the same support status and, if absent at both, must be outside \(R_p\), since \(p\) is their common equilateral apex.

## 2. Endpoint refinements

For \(a=1,2\), use the following further conditions.

* If a reciprocal \(Y_{i,0}\) is active at \(q_i\) but its edge is not in \(Q_p\), then it must be identical on both sides and avoid \(B\). Indeed there are only finitely many seams of this pair at \(q_i\). A seam accumulating at \(p\) cannot end there by [literal endpoints](two-sided-literal-endpoints.md), so it passes through \(p\). It gives opposite secants of both labels, and no other pair can overlap on an interval by absence of triple continua. Thus on either sequence of generic charts the reciprocal pair is the same.
* At consecutive terminals, require \(Y_{i,5}\) to fit \(q_{i+1}\) and \(Y_{i+1,1}\) to fit \(q_i\), on either side. **Any active such slot must be on a cycle of the target graph.** Otherwise as above it gives a through-arc; at least one of its two labels belongs to \(S_p\), and \(p\) gives a transverse unit witness. At either of these positions, if both side responses are active they cannot even share a label: the two one-sided arcs would again give a through-arc. For the possible shared label \(a\), use the target's *other* neighboring terminal as a transverse witness, as every terminal supports \(a\).
* For \(a=1\), also reject an active such slot equal to the designated active pair at the target. Two nondegenerate arcs of that pair would then meet at the target, one centered at \(p\), the other at its neighbor. The common component of the pair containing the first arc lies entirely on its circle by [pair isolation, §2](pair-local-bootstrap.md), impossible for the second arc.

Only active slots get these extra endpoint requirements. In particular the proof does not require a continuous second label on a varying inactive slot.

## 3. Twelve sectors about the source

For \(a=1,2\), choose a fixed sufficiently close generic chart offset on each side (the offsets may differ in magnitude). The directions of the six active pairs are
\[
 u_j=R_{-\epsilon_-}e_j\quad(j\ {\rm even}),\qquad
 u_j=R_{+\epsilon_+}e_j\quad(j\ {\rm odd}),
\]
where \(R_\theta\) is rotation and \(0<\epsilon_\pm<\pi/12\). By pair isolation, for each \(j\) all limiting unit secants of one label of \(I_j\) at \(p\) have strictly positive projection on \(u_j\), and all those of the other label have strictly negative projection. Try all 64 assignments.

The six perpendicular lines divide directions into twelve **closed** sectors. Sector \(2k\) is the narrow one containing \(Je_k\); sector \(2k+1\) is the following broad one containing \(e_{k+2}\). Thus the projections on \(u_j\) at the two respective interior representatives are positive for these values of \(j-k\bmod 6\):
\[
 \{1,2\}\cup
 \begin{cases}\{0\},&j\text{ odd}\\\{3\},&j\text{ even},\end{cases}
 \qquad\text{and}\qquad \{1,2,3\}.
\]
In each sector keep the subset \(D_l\subseteq S_p\) not violating any assigned sign at its representative. This contains every label on all sufficiently small positive-radius arcs of the **whole closed sector**. Indeed each excluded label would otherwise have a limiting secant of wrong or zero projection for an assigned strict sign. Every central edge must have both labels in some \(D_l\) by taking noncentral points from shrinking witnessing continua.

The left boundary of sector \(2k\) is the counterclockwise normal of the \(k\)-th bearing of the first word; that of \(2k+1\) is the corresponding normal of the second. At each such ray use its bilateral tangent list from [the angular tests](245727-no-six.md), taking the union over all original oriented words matching the ordered active triple on that side. Intersect it with the two adjacent \(D_l\)'s. Require a nonempty list, and forbid the same witnessed singleton at antipodal boundaries, using witnesses from \(R_p,M_p,w,v\). The latter deletion is legitimate: the singleton gives a short segment in the closed hue on both sides, and a sufficiently narrow open sector on each side has that same unique hue, by the strict sign exclusions and the bilateral sector test.

In each sector keep only components of the induced graph \(G_p[D_l]\) meeting both boundary lists. Indeed on a sufficiently small circular arc spanning that sector the union of the actual graphs is connected by the finite closed cover and pointwise connectedness, and is a subgraph of \(G_p[D_l]\). This works for every sufficiently small radius, with no need to identify the component across different radii. Repeat the boundary and component tests to stability; every central edge must still fit some sector. The trimmed inclusions hold also on small angular collars, inductively. Initially the wrong or zero projections exclude each discarded label on a slightly enlarged sector by compactness and strict signs. After a component trim, a point in that collar lies on a short circular extension of the tested sector whose graph is in the pre-trim list, hence in the same retained component as the sector. Shrink collars to fit the bilateral tangent lists at their boundaries and take a common small radius after the finitely many trims. This justifies the witnessed-singleton test after each trim as well as initially.

The two reciprocal slots at \(q_i\) on the approaching sequences have their labels in \(D_{2i},D_{2(i+3)}\) respectively, since the corresponding limiting secants at \(p\) are \(Je_i,-Je_i\). This statement uses the **separate** source charts fixed above to give strict signs; they are not moved with these sequences.

## 4. Response compatibility

For consecutive terminals on the same side require
\[
              Y_{i,k}\cap Y_{i+1,k-1}=\varnothing
\]
and both fits in §2, as in the marked-absence switch proof. For \(a=1\) strengthen this simultaneous test. For the three corresponding slots
\[
                Y_{i,k},\quad Y_{i+1,k-1},\quad W_{i+k+3}
\]
require that **every choice at two positions has an allowed completion at the third**. Indeed the three points are a common translate of an equilateral triangle. For any ordered pair pick a nearby genuine point of the first chosen hue. Its unit circle still crosses the second arc transversely, taking offsets that avoid the finitely many parallels. Translate the two points slightly to make the second genuinely its chosen hue, keeping the first genuine. Complete the triangle with the indicated orientation; by density a further sufficiently small translation makes the third genuine, and by upper semicontinuity only its slot labels are possible. When the third slot is compressed to \(a\), allow the singleton or any pair in the upper graph containing \(a\) that is disjoint from each adjacent active slot and has different sign from each. The test is on actual candidate slots, not just on the singleton intersection.

## 5. Replay

The [verifier](verify-245727-marked-five.js) works with necessary conditions, not a claim that every combination satisfying them can be realized.

* First check one side at a time, using only the active positions for terminal choices and the available part of the mark tests. Remove a source graph with no possible side, repeating within the current group of sources. For each pair of side words check each terminal separately, imposing the opposite reciprocal exclusion initially only when a given label is forced at both reciprocal slots. Use a cyclic search for all mark tests. Choices with the same marks and the same support status on marked labels outside the compared word unions may be merged at this step; a choice with no mark imposes the weakest requirements.
* For \(a=3\) apply the full response pruning in the next paragraph directly. For \(a=2,1\) use §2's reciprocal exclusion, then require a common viable signature from §3 at all six terminals, fitting both sides, and rerun the cyclic mark tests. A reciprocal active edge outside \(Q_p\) needs the same edge on both sides. At this stage permit different terminals to use any qualifying options for that one signature.
* In full response pruning, keep each terminal graph with its two lists of actual possible responses. Where signatures are used one may take a union of masks at each terminal over signatures admitting both replies there. Repeatedly remove responses with no compatible opposite-side response or no compatible neighboring response on either side of the ring, including adjacent mark tests. Remove a terminal option with an empty response list or no compatible choices on its parity triple. If a position empties, reject. The true simultaneous replies would survive every deletion.
* When a graph fails as a **source**, it and its color mate may be deleted from the possible terminal pool for further tests. Start with \(a=3\), keeping all 676 marked-absence graphs in its pair tests. Next remove the \(3,6\) cases, filter \(1,2\) together on one side, test pairs for \(2\), then for \(1\) using the surviving masks for \(2\). Apply the signatures to both from these two pair-tested pools. Test full responses for \(2\), then retest the signatures for \(1\) with those \(2,5\) masks excluded.

Here are the counts. In the middle columns entries are source graphs / words or ordered pairs, not terminal choices.
\[
\begin{array}{c|r|r|r|r}
 a&\text{initial graphs}&\text{one side}&\text{both sides}&\text{with sectors}\\\hline
 3&119&98/592&20/104&\text{not used}\\
 2&58&46/124&16/99&8/9\\
 1&161&152/788&80/4105&77/1569
\end{array}
\]
Full responses leave no cases for \(3,2\). Retesting the signatures for \(1\) leaves 74 graphs and 1,424 ordered pairs.

For this last response test group by the two compressed words, allowing rotations by an even number of slots and reflection \(i\mapsto l-i\) for odd \(l\) with interchange of the two angular sides. The latter also interchanges the two reciprocal ray masks. Within a group weaken the source conditions: take the union of central edges, cyclic edges, avoided edges and possible signatures; use the intersection of required central edges for testing avoidance at a terminal, and intersect the mark, mandatory-hue and forced-witness sets. This grouping need not correspond to an actual graph. It includes the options of every contributing source.

There are 94 groups. After §4 exactly one survives,
\[
            w=(36,1)^3,\qquad v=(1,36)^3
\]
where slots denote sets of labels. At every terminal only the following two states remain:
\[
\begin{array}{c|c|c|c}
 \text{edge mask}&S&\text{guaranteed marks}&\text{absent mark used}\\\hline
 2566&1346&25&2\\
 4872&1356&4&4
\end{array}
\]
The source has witnesses of both 2 and 4 in every contributing state. Equal consecutive states are impossible by reciprocal switches at their common apex \(p\). The two states would therefore alternate, giving three sites of one parity with the same mark, also impossible. This proves the proposition.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
