# The 245727 list is impossible

**Theorem.** A proper six-label coloring of the real plane or of the real-algebraic plane cannot omit all four unordered unit-equilateral palettes \(135,246,356,456\).

Use [the local reduction](245727-local.md), including its **renaming** of \((1,3,5,2,4,6)\) to \((1,2,3,4,5,6)\). Below the omissions are
\[
                        123,\quad456,\quad236,\quad356 .
\]
Use signs \(123\mid456\). Exchanging the two signs by \((14)(25)(36)\) preserves the list. Robust graph masks are in the order
\[
                  12,\ 13,\ 14,\ 15,\ 23,\ 24,\ 25,\ 26,\ 35,\ 36,\ 45,\ 46,\ 56
\]
starting at the low bit. By the [five-support conclusion](245727-exceptional-five.md), every robust cycle site in this dense-open representative supports at most four labels. All such sites are locally finite by the local reduction. There is no three-label continuum. The argument below only concerns this representative.

## 1. Charges, marks and forbidden chords

Write \(C_i(p)\) for the global component of \(F_i\) through \(p\) when \(i\) is supported. Its diameter is at most one. Between any two components of a single hue either **all** distances are at most one (near), or **all** are at least one (far). Indeed a genuine point cannot have distance one to any point of that hue's closure. Hence a closed point cannot see distances strictly straddling one on a connected set of that hue, by genuine approximation. To justify the component comparison, suppose two nondegenerate components have both a strict near and a strict far pair. In the first component the points with some strict near witness in the second form a nonempty relative open set, and in the second component the points with some strict far witness in the first do likewise. Every cross distance between these two open sets is exactly one by nonstraddling at both ends. Each open set contains infinitely many points, contradicting the two-circle intersection bound. Thus the comparison holds; for a singleton it is just nonstraddling.

Call \(ij\) **charged** at \(p\) if its canonical signed coefficient is nonzero. By [literal charge pairing, §1](two-circle-bypass.md), there is a distinct partner of opposite charge in the same component of the closed robust \(ij\) locus. In particular each of \(C_i(p),C_j(p)\) contains that partner. The signed coefficients at one site form a circulation on its robust graph \(G_p\): use one common small loop and its closed labeled walk. Thus every charged edge is on a simple cycle of charged edges. For any exact slot \(ij\) on the unit circle about \(p\) with \(i,j\in S_p\), call its full pair component on this circle a **seam**. By [pair-local isolation](pair-local-bootstrap.md) and [two-sided literal endpoints](two-sided-literal-endpoints.md), this is a closed arc of angular width at most \(60^\circ\), both ends charged for \(ij\). There are only finitely many such seams on the circle. Interior exact pieces are dense there. The limiting secants of the two hues at the center have strict opposite projection signs on each interior exact bearing.

A **mark** means full alternation of the corresponding membership bit on dense open angular charts under a \(60^\circ\) shift. Two distinct sites sharing a mark are at least one apart by the [alternator gap](one-alternating-hue-unit-gap.md). Two sites one unit apart with a common mark have opposite absolute-bearing bits, by [transverse contact](reciprocal-switch-single-hue.md), and equal support status for the mark. Two sites with the same absolute phase are at least two apart; in case of equality their midpoint supports the hue by [the diameter gap, including §4](same-phase-alternator-diameter.md).

For an edge \(e=ij\) let \(D_e\) be the intersection of all allowed palettes disjoint from it. If \(p,q\) are a unit apart in the same component of each of \(i,j\), then each \(h\in D_e\) is supported at both, **cannot be marked at either**, and occupies a full \(60^\circ\) arc on each of their unit circles. Indeed the crescent avoids \(i,j\) by nonstraddling. As in [the one-role crescent argument, §5](98303-bridge.md), using [the explicit two sectors, §1](241663-crescent.md), the forced role of \(h\) is locally constant on the indicated family of triangles. It cannot be the far vertex whose limit covers a \(120^\circ\) arc. Either remaining role gives an open sector near the center, and a \(60^\circ\) arc on passing to radius one. A sector excludes alternation by [the tangent lemma, §1](reciprocal-switch-single-hue.md). No chord path of the common pair is needed. Here
\[
                  D_{12}=34,\qquad D_{13}=2,\qquad
                  D_{23}=1,\qquad D_{15}=4 .
\]

## 2. Small signed graph table

The [standalone checker](verify-245727-full-exclusion.js) first repeats [the angular tests, §1](245727-no-six.md), restricted to cycle graphs with at most four supported hues. There are 129 surviving graphs. Keep only potentially charged edges as follows. Start with each graph's edges on simple cycles. Require a partner graph containing the edge on a simple cycle. A partner of the same graph type is allowed. If the two sites share a guaranteed mark, they must be exactly one apart. Then require:

* equal support status on all common marks and mutual avoidance of robust edges by the angular families, as in the angular tests;
* no common mark in the edge itself, by [the own-alternator theorem](own-alternator-component.md);
* the support and mark tests for \(D_e\) in §1 at both sites.

After this simultaneous test take the edges on simple cycles of the surviving edge sets. This leaves 109 graphs with possible nonzero charge. Importantly **all 129** remain as possible sites until the next test.

Exclude graphs \(54,108,323\) and their sign exchanges (\(108\) is fixed). We spell out the short transition calculation. For an oriented word retain its active pairs (the slots wholly in the central support), replacing every other slot by zero; call this its signature. A signature is fixed on each of finitely many open intervals up to the nongeneric set, since there are finitely many seams. Link different signatures if a transition between them survives the following tests. Take actual words \(w,v\) on sequences from opposite sides; they need not hold on entire intervals. Write \(q_i\) for the six spoke ends at the limit, \(H_i\) for the intersection of the two **signature** entries, \(Y_i=w_i\cup v_i\), and \(B\) for the union of active pairs on both sides.

* The through labels \(H_i\) are absent at adjacent spoke ends and cannot occur in any generic word at \(q_i\), by transverse contact. At a changed position require a terminal graph with both lists fitting (supported singleton or robust edge) and each active pair there **potentially charged**. In its angular family impose the through exclusions and add \(S_p\cup Y_{i-1}\cup Y_{i+1}\) to the witnessed hues for the singleton tangent test. Recompute the family tests, mutual avoidance and common-mark support agreement at the source and terminal.
* At changed positions apply exactly [the partial-ring mark rules, §2](245727-exceptional-five.md). Same-parity ends cannot share a mark in \(B\cup M_p\), where \(M_p\) consists of hues in every retained word about \(p\); a same-parity triple cannot share any mark. Adjacent ends cannot share a mark in \(M_p\cup\bigcup_iY_i\); any other shared mark has equal support status and, if absent, is not in the witnessed set \(R_p\). The first rule uses true one-sided arcs only for active slots. The adjacent rule uses equal-bearing disjointness, so a sequence of charts suffices. After local tests the only terminal data still queried are marks and support status of marks outside \(M_p\cup\bigcup_iY_i\); the code merges identical entries accordingly.

The actual signatures must lie in a single connected component invariant under cyclic rotation, and the word family on that component must still pass the family tests. In joining components the code normalizes the first signature by rotation, skips links already implied and inserts all rotations of each successful link. Use the initial charged pool for \(54,108\), then delete those types and their exchanges as terminals for \(323\). The counts are
\[
\begin{array}{r|rrrr}
 g&\text{signatures}&\text{ordered trials}&\text{joins before rotation}&
     \text{admissible invariant components}\\ \hline
 54&3&112&0&0\\
 108&4&384&0&0\\
 323&17&3087&3&0
\end{array}
\]
Recompute the partner and cycle test once on the remaining 124 graphs: 100 have a potentially charged edge. For later use the following is the whole needed positive-edge table. The last column lists all graph masks in the row **not** guaranteed the indicated mark.
\[
\begin{array}{c|r|c|l}
 e&\text{graphs with this potential charge}&\text{mark}&\text{exceptions}\\ \hline
 12&14&3&281,643\\
 13&16&2&90,643\\
 23&31&1&90,281
\end{array}
\]
Every possible \(15\)-charge graph except \(90\) guarantees at least one of marks \(2,4\).

## 3. A forced matching

Call the graphs \(90,281,643\) exceptional. All three are squares. The checker gives the following facts, with the word counts taken modulo rotation. In every word \(4\) occurs somewhere, and the only possible pure positive slot is \(I\). The final two columns impose at most one occurrence of \(I\) per word, justified below.
\[
\begin{array}{r|c|c|c|r|r|l}
g&S&I&h&\text{before}&\text{after}&\text{allowed slots after}\\ \hline
90&1235&12&3&40&28&12,35,36,4,45,46\\
281&1235&13&2&23&18&13,25,26,4,45,46\\
643&1236&23&1&22&9&23,15,14,5,56,4,46
\end{array}
\]

There must be an \(I\) seam since a pure positive slot occurs somewhere. At most one unit neighbor of the center can mark \(4\). Indeed at the absolute bearing of any occurrence of \(4\) in a simultaneous generic word, every such neighbor has zero bit by transverse contact (avoid parallel bearings). That one position determines all six bits. Thus two such neighbors have the same absolute phase, forcing their midpoint to support \(4\) by the diameter gap, impossible as \(4\notin S\).

First take type \(90\). At least one end of its \(12\) seam is \(281\) or \(643\), since otherwise both ends mark \(3\) by §2. They would be exactly a unit apart in common components of \(1,2\), impossible by §1. Types \(281,643\) already mark \(4\) in the untrimmed table. Consequently exactly one endpoint is exceptional, and there is only one seam: every such full component needs this same endpoint. The other endpoint marks \(3\), so the width is strictly less than \(60^\circ\) by §1. Thus the final two columns apply to \(90\), which therefore marks \(4\) as well.

Now the identical argument with the \(13,23\) rows applies to \(281,643\), respectively. Each exceptional center has exactly one seam of the stated kind, of width strictly less than \(60^\circ\), with one exceptional endpoint and one endpoint marking \(h\). In all three rows the **only** unit neighbor marking \(4\) is that exceptional endpoint. Consequently the relation is reciprocal: all exceptional sites come in matched pairs of **different** types. At each such site all four edges of its square are charged, since it is an endpoint with one charge and the charges form a circulation.

Two further consequences will be used.

* Restoring \(h\) at \(I\) gives an alternating bit for \(h\) with the one seam as its only possible defect. For \(643\) the same holds for \(5\), and the restored \(5\) bit is the complement of the \(4\) bit. The checker verifies both assertions on every remaining word.
* Such a repaired mark at \(q\) puts every other full mark of that hue at distance at least one by [the one-sector gap](one-sector-alternator-unit-gap.md). A full mark at unit distance has opposite absolute phase: each generic six-slot chart still has at least two actual positive occurrences on the repaired side, and transverse contact at either determines the full mark. Thus **any two distinct** full marks of that hue one unit from \(q\) are at least two apart.

## 4. Comparing components across a match

Suppose \(p,q\) matched. Orient the pair so \(p\) is \(90\) or \(281\), with \(q=643\) when applicable. Normalize \(p=0,\ q=e_0\), where \(e_t=(\cos t,\sin t)\). Write \(I_p,I_q\) for the respective seam pairs. They share one positive hue \(x\), the other positive hues being \(y\in I_p,\ z\in I_q\). The arcs at the match are
\[
          e_t\quad\text{and}\quad q-e_s
\]
for small offsets on specified sides of zero. Say the match is **same** or **opposite** according as the two offset signs agree or disagree. This uses the same angular orientation at both centers.

In the same case \(C_x(p),C_x(q)\) are far; in the opposite case they are near. Indeed these components contain the reciprocal arcs just displayed, and
\[
                 |e_t+e_s-e_0|^2-1
                  =8\sin(t/2)\sin(s/2)\cos((t-s)/2).
\]
The comparisons for \(y\) and \(z\) are both the reverse. For example fix an interior exact bearing on the \(I_p\) arc, a point of \(C_x(q)\) and \(C_y(q)\). The comparison for \(x\) specifies the projection sign there of limiting secants of \(C_x(p)\), strictly by pair-local isolation. The \(y\) projection is opposite, giving the reverse strict distance comparison with approaching points of \(C_y(p)\). Both components at \(p\) are nontrivial by the charges. Interchange \(p,q\) for \(z\).

For the opposite match \(90,281\), the components for \(5\) are near as well. At the contact the non-seam side at \(90\) has to be \(35\), since \(281\) lacks \(4,6\); the non-seam side at \(281\) likewise has to be \(25\). These one-sided arcs follow from §3 by closedness, since no second seam exists. The same formula on the two non-seam sides gives the near comparison.

We now exclude four cases at once:
\[
\begin{array}{c|c|c|c}
 (p,q)&\text{orientation}& e\ \text{near in both labels}&h'\in D_e\\ \hline
 (90,281)&\text{same}&23&1\\
 (90,643)&\text{same}&13&2\\
 (281,643)&\text{same}&12&3\\
 (90,281)&\text{opposite}&15&4
\end{array}
\]
In each row both squares have the edge \(e\), necessarily charged. The two sites cannot themselves share the components of **both** its labels. In the first three rows §1 would force an entire \(60^\circ\) arc of \(h'\) at \(p\), but \(h'\) occurs there only on its one short \(I_p\) seam, by §3. In the last row both sites mark \(4\).

Take respective opposite-charge partners \(v,w\) of \(p,q\) for \(e\). Thus \(v,w,p,q\) are distinct (an identification between sides would make the two sites share both components). All pairwise distances are at most one by the near comparisons. Neither partner can be exceptional: any other mark of \(4\) within one of \(p\) must be \(q\), and reciprocally. In the first three rows the partners both mark \(h'\) by §2. Hence \(|v-w|=1\), while \(|v-p|,|w-q|<1\) by §1. Apply [the crossed crescent lemma](crossed-crescent-sector.md) with \(J=e\), obtaining a sector of \(h'\) at \(v\), impossible.

In the last row the two partners cannot mark \(4\) by the same uniqueness. Thus by the \(15\) table both mark \(2\) and \(|v-w|=1\). Again \(|v-p|,|w-q|<1\), now because \(p,q\) mark \(4\). Use the crossed lemma with the two unit pairs interchanged, obtaining a sector of \(4\) at \(p\), again impossible.

## 5. The last two matches

It remains to exclude opposite matches \(p\) of type \(90\) or \(281\) with \(q\) of type \(643\). This time put \(q=0,\ p=e_0\) and reflect so the \(23\) seam at \(q\) runs to \(s=e_\beta\) with \(0<\beta<60^\circ\). Write \(I_p=1a\) with \(a=2\) or \(3\), and \(c\) for the other of \(2,3\). The two components of \(a\) are near. The \(1a\) seam about \(p\) runs along \(p-e_t\) for small **negative** \(t\). For small positive \(t\) the generic slots there must be \(c6\), since \(q\) has neither \(4\) nor \(5\). Thus \(C_6(q)\) contains a one-sided arc with tangent direction \(-e_{90^\circ}\) at \(q\). Points sufficiently close to \(q\) along it are strictly farther than one from \(s\), so \(s\notin C_6(q)\).

Take a partner \(v\) on the charged edge \(a6\) at \(q\). Then \(v\ne s\) and \(|v-s|\le1\), since \(s\in C_a(p)\) and \(v\in C_a(q)\). This partner cannot mark \(4\), as \(p\) is the unique such neighbor and lacks \(6\). It cannot mark \(1\): the repaired mark at \(q\) would put \(v\) one unit from \(q\), and then at least two from the full \(1\)-mark \(s\), by §3.

Here are the remaining possibilities in the signed table:
\[
\begin{array}{c|r|l}
 e&\text{graphs with potential charge}&\text{neither mark 1 nor 4 guaranteed}\\ \hline
 26&41&960,\ 2181,\ 2208,\ 2209,\ 2212,\ 2213,\ 2720,\ 6304\\
 36&31&960,\ 2566
\end{array}
\]
All entries in the last column other than \(960\) guarantee mark \(5\).

* At \(960\) the support is \(2356\). This site cannot have a \(23\) seam. Otherwise an end must be \(90\) or \(281\) by the \(23\) table and chord obstruction. At that end, generic slots in a neighborhood of the reciprocal bearing back to \(960\) miss both \(1,4\). By §3 they all contain \(3\) for \(90\), or all contain \(2\) for \(281\). This gives a through-arc at \(960\) of a hue occurring on its own \(23\) seam. Impossible by transverse contact: its unit witnesses could only be in the two normal directions. Deleting words with \(23\) at \(960\) leaves 351 words and guarantees mark \(1\), a contradiction.
* Otherwise \(v\) marks \(5\), so again \(|v-q|=1\) by the repaired mark at \(q\). Since \(q\) lacks \(5\), the reciprocal \(5\) bit at \(v\) is zero throughout a neighborhood of the bearing to \(q\). By opposite absolute phase and antipodal flip, the repaired \(5\) bit at \(q\) toward \(v\) is zero there as well. Its complement \(4\) gives a through-arc at \(v\). Hence no generic slot about \(v\) can contain \(4\). Delete all such words and repeat the family tests. As checked in the replay, this leaves no family or gives mark \(1\), except for \(2566\). In that case each remaining slot contains exactly one of \(2,5\). Since \(q\) lacks \(5\), this forces a through-arc of \(2\) at \(q\), impossible against its \(23\) seam.

There are therefore no exceptional sites.

## 6. Closing the argument

Every positive charged edge now has the indicated guaranteed mark at both ends of its pairing by §2. This forces distance one, impossible by §1 since the mark belongs to \(D_e\). By sign exchange the same holds for every negative charged edge.

Finally choose a genuine guard of hue \(3\), if one exists. The link is properly projected to \(12\mid56\mid4\); here only robust transitions \(45,46\) can cross the last two classes. By the [projected guard argument, §§1–2](projected-guard-paired-transition.md), a generic nearby genuine guard has a rim of nonzero projected degree avoiding the locally finite cycle sites. The degree is the sum of its signed literal counts across these two classes. These counts are precisely the loop counts in §1: choose sufficiently small literal charts off the cycle sites, where paths between the same endpoint labels have invariant counts. Since every \(45,46\) charge vanishes, both loop counts must vanish by [the punctured-disk argument](two-circle-bypass.md), a contradiction. If there is a genuine \(6\) use the sign exchange.

If neither occurs, hue closures \(3,6\) are empty. Choose any occurring genuine guard from \(1245\). Project the other three labels of this reduced list individually to the three symbols; an unused symbol is allowed. The same winding argument forces a nonzero count between the two labels of sign opposite the guard, again impossible. This exhausts the cases and proves the theorem.

*Research draft prepared with GPT-6.3 Astra; checked independently within the project, not peer reviewed.*
