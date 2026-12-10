# Every true 90111 guard circle sees an open outsider window

Research note. Assume the permitted weak triangle profile 90111: all triples containing hue 1, and residual triples \(234,235,236,246,345\). Work in a [same-profile dense-open sample](five-pair-90111-countable-four-hue-contact.md), writing \(O_i\) for genuine pure opens and \(F_i=\overline{O_i}\). Put \(M=F_2\cap F_3\), \(U_1=O_1+S^1\), and
\[
             W=\mathbb R^2\setminus(F_1\cup F_2\cup F_3).
\]
The open region \(W\) has only genuinely open hues from \(T=\{4,5,6\}\), not necessarily only those three old measurable phases almost everywhere.

**Theorem.** In a full such sample, every \(x\in O_1\) has a whole nondegenerate open unit arc in \(W\). In particular \(O_1\subset W+S^1\). For an open dense subset of \(O_1\), an actual \(O_h\) point of some \(h\in T\) lies at unit distance from the guard center. The angular width of a \(W\) arc is bounded below by a positive number on any fixed compact subset of \(O_1\) (depending on the sample and compact set).

This is a same-profile structural conclusion, not a contradiction to 90111.

## 1. A putative covered guard circle gives finitely many exact switches

There is no exact unit pair between \(O_i\) and \(F_i\): approximate the closure endpoint by true-open points and shift the other endpoint inside its open margin. Hence \(S(x,1)\subset U_1\) is disjoint from \(F_1\). If it avoids \(W\), then it is covered by \(F_2\cup F_3\).

Use the [radial secant bound without pin exceptions](five-pair-90111-unique-pins-signed-components.md): at every \(y\in M\cap S(x,1)\) there is a ball about \(y\) and \(c>0\) such that
\[
             |(p-q)\cdot(x-y)|\ge c|p-q|
\]
for all \(p,q\in M\) in that ball. In particular \(y\) is isolated in \(M\cap S(x,1)\), since any other point \(p\) on this exact circle satisfies
\[
             |(p-y)\cdot(x-y)|=\tfrac12|p-y|^2 .
\]
The common support on the circle is compact, so it is finite. On each open circle arc between these finitely many contacts, the closed sets \(F_2,F_3\) are disjoint and cover it, so one of them carries the whole arc. Merge neighboring arcs of the same label through their shared endpoints. If no switches remain, the whole circle lies in one \(F_i\), impossible as a connected subset of any \(F_i\) has diameter at most 1. Indeed, if two of its points are farther than 1, any sufficiently nearby actual open point of the same hue near the first point strictly straddles that connected set. An exact unit pair then follows by continuity. The same reasoning bounds the angular length of every resulting monochromatic arc by \(60^\circ\), since a longer connected arc has diameter \(>1\). Thus the number \(s\) of genuine changes between 2 and 3 is at least six. This argument uses closed supports at the switch; it does not presume a true-open angular trace.

## 2. Loading each switch into the finite corner budget

Fix one switch \(y\). Take points \(r_n,s_n\) on the two adjacent arcs approaching \(y\) at equal positive angular distance from it. By choosing the correct labels, \(r_n\in F_2\), \(s_n\in F_3\). Approximate them by \(a_n\in O_2,b_n\in O_3\) with discrepancies \(o(|r_n-s_n|)\). Their nonzero secant directions tend to a tangent direction of \(S(x,1)\) at \(y\). The two exact common unit centers are their midpoint plus or minus
\(\sqrt{1-|a_n-b_n|^2/4}\) times a unit perpendicular to their secant. Choose the branch tending to \(x\). For late \(n\) the center lies in a fixed pure-open hue-1 ball around \(x\), hence in the same \(F_1\) component \(C\).

By [the short-arc and finite pinning theorem](five-pair-90111-short-arc-alternation-veto.md), these shrinking opposite genuine gaps require two distinct four-way contacts \(p,q\in B_C\) with \(|p-y|=|q-y|=1\), where
\[
                    B_C=C\cap F_2\cap F_3\cap(F_4\cup F_5\cup F_6).
\]
By the [global cone theorem](guard-global-cone-six-contacts.md), \(|B_C|\le6\). For a fixed \(p\in B_C\) there are at most two contributing switches, because these switches lie in \(S(x,1)\cap S(p,1)\), and \(p\ne x\) (a genuine hue-1 open point cannot belong to either exception closure). Counting incidences between the switches and their cusp contacts gives
\[
                               2s\le 2|B_C|\le12 .
\]
Since \(s\ge6\), equality holds; there are six switches, all six intervening arcs have length exactly \(60^\circ\), and every \(p\in B_C\) serves two switches. These switch directions are a regular hexad.

For such a cusp \(p\), put \(r=|p-x|\). Because \(C\) is connected containing \(x\in O_1\), the open-to-closure unit noncontact and continuity of norms give \(0<r<1\). The two intersections of \(S(x,1)\) and \(S(p,1)\) have shorter angular separation \(2\arccos(r/2)\) about \(x\), strictly between \(120^\circ\) and \(180^\circ\). No two positions of the regular hexad have such a separation. This contradiction proves that the shell meets \(W\) and, since \(W\) is open, contains a nondegenerate open arc there.

If \(x_n\to x\in O_1\), a fixed compact subarc of a \(W\) arc centered at \(x\) remains in \(W\) when centered at \(x_n\) for all sufficiently late \(n\), by its strict spatial margin. A finite subcover proves the compact-local width claim. Finally choose any \(z=x+u\in W\) and approximate it by genuine pure-open points \(z'\in W\), using dense-open purity. They have hues in \(T\). Then \(x'=x+(z'-z)\) remains in \(O_1\) for close choices and is exactly unit from \(z'\). This proves density of guards with actual open outsider neighbors; the property is open by translating both open endpoints by the same small vector.

## 3. Uniform angular spread: no continuously covered arc wider than 240 degrees

In fact every open arc of width \(>240^\circ\) on \(S(x,1)\) meets \(W\), for every \(x\in O_1\). Otherwise take a compact angular subarc of width \(>240^\circ\) in the covered arc. Finitely many common-support points occur, as in §1. Each closed monochromatic part between genuine switches is at most \(60^\circ\) long, so there must be at least four internal switches. Take four consecutive ones in increasing lifted angle. Each has two distinct cusp incidences by the switch argument of §2, which applies equally to switches in an arc. The spans of any one or two successive switch gaps are at most \(60^\circ\) or \(120^\circ\), respectively, because no intervening single-hue arc exceeds \(60^\circ\). A cusp cannot be shared across such a pair of switches: its two unit intersections on the guard circle have shorter angular separation strictly between \(120^\circ\) and \(180^\circ\).

Among the four chosen switches only the first and fourth could share a cusp. They can share at most one, because the unit circles about those switches already intersect at \(x\), and two distinct circles meet in at most two points. Every cusp in this incidence count is different from \(x\). Consequently the eight incidences use at least seven distinct cusps, contradicting \(|B_C|\le6\). This proves the spread bound. It does not give a universal width for any one component of the open intersection of \(W\) with a guard circle; many short windows may be spread across it.

By the same observation, three consecutive switches in a covered arc use six distinct cusps (all their pairwise angular separations are \(\le120^\circ\)). In this case the global equality clause forces a regular hexagon as the convex hull of \(C\). No assumption of a polygonal or locally connected actual frontier follows.

---

AI-assisted research note developed with GPT-6.2 Astra. The arguments were cross-checked independently but have not been peer reviewed. No conclusion about six-colorability of the entire plane is claimed.
