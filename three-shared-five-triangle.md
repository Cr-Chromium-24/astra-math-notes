# Entry on a triangle with a five-site

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one sample terminal for [simultaneous preparation, §2](nonfull-edge-preparation.md). Lists refer to closed supports and \(\Gamma_V\) is the unit circle centered at \(V\). High sites have at least four labels. An **entry** from one high site to a unit high neighbor means that arbitrarily near the neighbor on the emitter circle there are nonempty open arcs whose exact list is a pair of labels from the emitter's list. In particular that pair activates at the emitter. We allow emitters of order five as well as four. Assume

* (T3) No high edge has more than three common labels.

**Theorem.** Suppose \(O,A,C\) form a unit equilateral triangle with \(O\) a five-site and \(A,C\) four-sites. Either some four-site has entry to a high neighbor in the same sample, or \(O\) has entry to \(A\) or \(C\).

Together with [the all-four case](three-shared-triangle-entry.md), every high triangle forces entry somewhere under (T3). Indeed a six-site cannot occur on a high edge here, nor two five-sites on the same edge. No existence of a high triangle is claimed.

## 1. The lists and the fourth corner

Assume neither conclusion. Use [the elementary tools, §1](three-shared-active-entry.md). In particular on a four-site circle near a high neighbor the two exterior labels cover: a gap would give exact central pair intervals. The four-site activations form a matching, and no active pair is robust at its center.

Write \(O=0,\ A=e_0,\ C=e_{60}\), in degrees. Both four-sites contain the missing label \(q\) of \(O\) by (T3). They cannot share three letters. Indeed the private letter at \(A\) would be through at \(A\) on \(\Gamma_C\) by exterior coverage, impossible against the transverse witness \(O\). So with six distinct letters
\[
                    S(O)=abchr,\quad S(A)=qabc,\quad S(C)=qahr .
\]
Write \(A_s=e_s,\ C_s=e_{60+s}\) and \(D=A+C\).

On \(\Gamma_O\) near \(A\), the letter \(q\) cannot be through against \(C\), and similarly at \(C\). On open gaps of \(q\) sufficiently near \(A\), the exact list is \(abc\): a dense open set has locally constant lists, no central singleton can occur, and central pair intervals are excluded near \(A\) by the no-entry assumption at \(O\). Use closedness. Similarly \(ahr\) holds on open gaps near \(C\). Thus both exact triple types have intervals approaching the indicated sites, and all pairs within their respective triples are robust at \(A,C\).

For an interior \(A_s\) of such an \(abc\) interval, \(C+A_s\) lacks \(a,b,c\) by transversality at \(A_s\). It lies on \(\Gamma_C\) and can only use \(q,h,r\), all central. On a dense open subset therefore exact active pairs of \(C\) occur. The pair \(hr\) is robust there at the center, so after naming \(h,r\) the unique possibility is \(qh\) by matching. The same argument translating the \(ahr\) intervals by \(A\) gives \(qb\) on \(\Gamma_A\), after naming \(b,c\). These exact pair intervals approach \(D\), which must therefore be low by the no-entry assumption for four-site emitters. Hence
\[
                               S(D)=qbh .
\]

## 2. Why the triple arms are actual

We show that \(A\) is isolated among high sites on \(\Gamma_O\). If another four-site \(A'\) were sufficiently close on that circle, it too would have list \(qabc\) by closedness. Both \(\Gamma_A,\Gamma_{A'}\) would be covered by \(h,r\) near \(O\), by the no-entry condition at four-sites. On the other hand \(C\) activates \(qh\). By [mixed activation pinning, §1](mixed-activation-pinning.md), there are nondegenerate compact continua arbitrarily close to \(C\) with the **exact** pair \(hr\) throughout. Here \(h\) is the activated letter and \(r\) one of the other two letters not in its active pair.

Fix \(A'\). Project each sufficiently near such continuum to the crossings of its points' unit circles with \(\Gamma_A\) near \(O\). The projection is constant by the transverse \(hr\) cover: a strict intermediate value would exclude both labels by nonstraddling. Likewise for \(\Gamma_{A'}\), still transverse to \(\Gamma_C\) there. The two projected values agree, since the continuum would otherwise lie on two distinct unit circles. They must equal \(O\), the only nearby intersection of \(\Gamma_A,\Gamma_{A'}\) (the other is \(A+A'\)). This gives exact \(hr\) arcs on \(\Gamma_O\) arbitrarily near \(C\), forbidden. The proof for \(C\) exchanges the roles and uses \(qb\) at \(A\).

Consequently each punctured side at \(A\) on \(\Gamma_O\) has either \(q\) throughout or the exact triple \(abc\) throughout. Indeed the relative boundary of the \(q\) locus would retain all four letters. One side has the triple, the other \(q\), by the cofinal gaps and because \(a\) cannot pass through against \(C\). The same holds at \(C\), and the triple sides have opposite angular signs since two neighboring exact triples both contain \(a\).

## 3. Two incompatible arms

Let \(\sigma\) be the sign of the angular offset at which \(A_s\) carries \(abc\); the \(ahr\) offsets at \(C\) have sign \(-\sigma\). At \(A\), \(b\) has a true arm in direction \(\sigma e_{90}\), \(q\) the opposite arm. On \(\Gamma_A\) take an interior activation radius of \(qb\) arbitrarily near \(e_{60}\) from §1. The two arms project with opposite signs, that of \(b\) being \(\sigma\). Every strictly projecting approach of \(b\) must have that same sign. Indeed a small ball at the chosen arc point admits only \(q,b\), confined to opposite closed radial sides by the arms at \(A\); a wrong-sign displacement translated by the radius would land on its own singleton side.

On \(\Gamma_C\) near \(A\) the cover is \(b,c\). At \(A\) its two tangents have bearings 30 and 210. Thus if \(\sigma=+1\), \(b\) is barred on the 210 side, forcing \(c\); if \(\sigma=-1\), it is barred on the 30 side, forcing \(c\) there.

At \(C\) the \(a\) arm has direction \(-\sigma e_{150}\). Its projection toward \(A\), of bearing 300, has sign \(\sigma\). Hence near \(A\), the support of \(a\) is confined to the closed interior of \(\Gamma_C\) if \(\sigma=+1\), and the closed exterior if \(\sigma=-1\). On \(\Gamma_D\) near \(A\), complementary coverage for the exact triple \(qbh\) forces \(a,c\) coverage. The two tangents here have bearings 150 and 330. The 330 side points out of \(\Gamma_C\), the 150 side into it. Thus \(c\) is compulsory on the 330 side if \(\sigma=+1\), or the 150 side if \(\sigma=-1\).

In the first case \(c\) at \(A\) has true directions 210 and 330; in the second, 30 and 150. Both pairs strictly straddle against \(O\), a unit witness in direction 180. This proves the theorem.
