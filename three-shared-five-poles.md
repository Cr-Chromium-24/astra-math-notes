# Common-neighbor lists at a four–five edge without pair entry

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Assume no high edge has more than three shared labels, and **no entry**: no high site has exact pair intervals of its own labels on its circle arbitrarily close to a high neighbor. A high site has at least four closed supports. A pair appearing as the exact list throughout an open arc on its own center's unit circle is active there if both letters occur at the center. Write \(\Gamma_X\) for the circle about \(X\); a letter passes through a point of a circle if it occurs throughout a relative neighborhood. Lists here and below are of closed supports.

Take
\[
 A=0,\quad B=e_0,\quad U=e_{60},\quad V=e_{300},\qquad
 S(A)=ijkq,\quad S(B)=ijkde ,
\]
in degrees. We use the [local tools](three-shared-active-entry.md), [absence of high triangles](three-shared-five-triangle.md), and the [five-site four-cycle obstruction](five-cusp-projections.md). Thus \(U,V\) are low, and \(A\) has an active pair. Names within \(ijk\) and within \(de\) may be chosen as needed.

**Theorem.** Each common neighbor uses at least one of \(d,e\). Call it single if it uses one, double if both.

1. If \(q\) passes through \(A\) on \(\Gamma_B\), then \(ij\) is the sole active pair at \(A\) after naming. Either \(U,V\) are both \(ijd\), activating \(id,jd\) at \(B\), or each has list \(de\) or \(dek\), activating \(de\) at \(B\). In the second case on \(\Gamma_A\) exact \(ij\) arcs approach both \(e_{120}\) and \(e_{240}\); each of those two slots is bare \(ij\) or a triple \(ij\) plus \(d\) or \(e\). If the corresponding common neighbor (respectively \(U,V\)) has just \(de\), the slot is bare.
2. If \(q\) fails to pass, \(qi\) is the sole active pair at \(A\) after naming. Each single has \(qid\) or \(qie\), activating \(id\) or \(ie\) at \(B\), respectively. Each double activates \(de\) at \(B\) and may retain at most one further label from \(jk\).

The listed activations at \(B\) occur on exact intervals cofinal at the corresponding low common neighbor. The alternatives are necessary conditions, not realization assertions.

## 1. The two center types

If \(q\) passes through at \(A\), it cannot activate by the resulting transverse obstruction; its only witness at \(A\) is \(-B\) by high-label witnessing and the absence of \(q\) at \(B\). The four-site matching gives the first choice \(ij\), and \(U,V\) both lack \(q\).

Otherwise on \(\Gamma_B\) open gaps without \(q\) occur arbitrarily near \(A\). On sufficiently close such gaps the exact list is \(ijk\) throughout by the no-entry condition at \(B\): on a locally constant subinterval the list cannot be a singleton or a central pair. Thus all three pairs of \(ijk\) are robust at \(A\), and the only activation possible there uses \(q\), say \(qi\).

Every common neighbor carries at least one exterior of \(A\). Otherwise near it on \(\Gamma_A\) the unique active pair is through, by dense exact central pairs and closedness. This passes at least one of \(ijk\) through against the transverse witness \(B\). At a single, the one exterior cannot pass through against \(B\) either. Hence there are cofinal central-only gaps on \(\Gamma_A\), giving the full active pair there and exhausting its list of three.

## 2. Activations on the five-site circle

Consider \(U\); reflection applies at \(V\). At a single \(ijd\), neither \(i\) nor \(j\) can be through on \(\Gamma_B\) against \(A\). Thus gaps of each give cofinal exact pairs of the other with \(d\), by absence of central singletons. At a single \(qid\), \(q\) cannot pass through against \(A\), so \(id\) occurs cofinally instead.

At a double the low list is \(de\) with at most one extra. Any such extra lies in \(ijkq\) and cannot pass through against \(A\), giving the exact \(de\) intervals on \(\Gamma_B\). Without an extra the conclusion is immediate.

In the passage case a single \(ijd\) and a double would therefore give three activations touching \(d\), impossible at order five since active letters must have at least two robust neighbors. Two singles with different exteriors would give an active four-cycle, also impossible. This proves the single alternatives and Part 2.

## 3. The opposite slots for any double

Take \(U\) to be a double. Write \(W=e_{120}\) so \(\Gamma_U\) meets \(\Gamma_A\) at \(B,W\). The robust \(de\) contact at \(U\) just proved and the \(de\) cover on \(\Gamma_A\) near \(B\) preclude another \(de\) cover near \(W\), by the two-crossing projection. Hence exact intervals of the sole activation of \(A\) approach \(W\) on \(\Gamma_A\). This makes \(W\) low by no entry.

In the passage case it thus has \(ij\). It cannot have \(q\) by the sole-witness observation. A third letter \(k\) would force \(q\) through at \(A\) on \(\Gamma_W\) by complementary coverage, again impossible against \(-B\). Thus \(W\) has \(ij\) or \(ij\) plus one exterior.

If \(W\) is bare, \(ij\) passes through on \(\Gamma_A\) against \(U\), so \(U\) lacks both letters. If \(W\) is \(ijd\), the circle of \(W\) near \(U\) is covered by \(k,q,e\). Unless \(U\) has \(k\), this forces \(e\) through at \(U\) against \(B\), using absence of \(q\) at \(U\). The same argument works for \(ije\). Consequently \(U\) has \(de\) or \(dek\), and bare \(U\) requires bare \(W\). 
Without passage, \(W\) instead has \(qi\). An additional \(j\) or \(k\) forces the other through at \(A\) on \(\Gamma_W\) against \(B\), impossible. If \(W\) is bare, \(U\) has neither \(q\) nor \(i\) by passage of the exact pair at \(W\). If \(W\) has \(qid\), complementary coverage of \(\Gamma_W\) near \(U\) by \(j,k,e\) requires \(j\) or \(k\) at \(U\), since otherwise \(e\) would pass through against \(B\). Exchange \(d,e\) for the other triple. Thus \(U\) has \(de\) or \(de\) plus one of \(j,k\). Reflect both cases for \(V\) and \(e_{240}\).
