# The spare label at a three-shared edge

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Write \(S(x)\) for the list of closed supports and \(\Gamma_x\) for the unit circle at \(x\). High means list size at least four. Let
\[
        S(A)=1234,\qquad S(B)=1235,\qquad |B-A|=1.
\]
The spare label is \(6\); the two poles are the common unit neighbors of \(A,B\). An active pair at a center means two of its labels forming the exact list throughout an open arc on its circle. A four-site is dual if it has two active pairs.

**Theorem.** Any pole \(Y\) missing \(6\) is high. More precisely, either it shares all four labels with at least one endpoint or the following holds after renaming \(1,2,3\):
\[
   S(Y)=2345,\quad A:12,34,\quad B:13,25
\]
where the pairs are active. The shared pair arms at the ends on one another's circles both point away from \(Y\). Thus unless some edge from a pole to an endpoint shares four labels, at least one pole has \(6\), and **both** have \(6\) if either end is not dual. The arm condition in the dual–dual case selects at most one of the two poles.

Only this edge and its two poles are used. No assertion that both poles having \(6\) is impossible is made.

## Proof

Use [the local tools, §1](two-shared-active-entry.md), before any global overlap hypothesis, and [the five-label triangle theorem](three-shared-triangle.md). On \(\Gamma_A\) near \(Y\) the exterior label \(5\) cannot pass through against the transverse witness \(B\), so on cofinal exterior-free open intervals there are exact active pairs of \(A\), retained at \(Y\) by closedness and finiteness. Similarly \(Y\) retains a pair of \(B\).

Suppose \(Y\) is low. If \(5\) is missing there, \(\Gamma_A\) near \(Y\) allows only the at most three labels of \(Y\), all central. Active pairs at \(A\) form a matching, so on that short neighborhood a unique pair is compulsory by dense exact-pair coverage and closedness. At least one member is witnessed transversely by \(B\), impossible. The analogous test applies if \(4\) is missing. This leaves just \(S(Y)=i45\), with \(i\in123\). Then \(i4\) and \(i5\) activate at \(A,B\) respectively. On \(\Gamma_A\) near \(B\), the only possible exterior label \(5\) cannot pass through: at \(B\) it has a whole arc of witnesses by activation, some transverse. Thus the other two shared letters form an active pair at \(A\), on exact arcs cofinal at \(B\). The reversed argument activates the very same pair at \(B\), impossible since it has common continua arbitrarily near \(B\) from the first argument.

Hence \(Y\) is high. Unless its list contains that of \(A\) or \(B\), the absence of \(6\) forces exactly four labels missing one of \(123\). The triangle theorem makes all three vertices dual. There the two shared pairs emitted on the edge \(AB\) intersect in the letter missing at \(Y\), and the two pair arms point away from \(Y\) at the respective ends. Name the missing letter \(1\), the other two shared letters \(2,3\) according as they pair with \(1\) at \(A,B\). The two possible poles lie on opposite sides of \(AB\), so the condition cannot hold at both: on \(\Gamma_A\) the shared pair toward \(B\) is unique and occurs on exactly one punctured side by the triangle theorem (the other side has compulsory \(5\) and punctured-near lists at dual \(B\) have size at most two). This proves the claim.
