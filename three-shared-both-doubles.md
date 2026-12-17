# Both primaries are double at a nonpassing four–five edge

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use one terminal sample under [ordinary preparation, §2](nonfull-edge-preparation.md). Lists \(S\) consist of the supported closed hues and \(\Gamma\) denotes a unit circle. Assume:

* every high edge (both sites have order at least four) has at most three common labels;
* no high site has open intervals of an exact central pair on its unit circle arbitrarily near a high neighbor. Central means present at the center; such a pair is called active.

Let \(O\) have five labels and \(X\) four, a unit apart. Suppose the missing hue \(q\) of \(O\) fails to be through at \(X\) on \(\Gamma_O\): no relative neighborhood there has \(q\) everywhere.

**Theorem.** Both common unit neighbors of \(O,X\) carry the two labels of \(O\) missing at \(X\). More precisely, name the letters by
\[
           S(O)=ijd\ell e,\qquad S(X)=qij\ell,\qquad qi\text{ active at }X.
\]
The two primary lists are among \(de,dej,de\ell\). On a whole central-triple interval of \(\Gamma_O\) near \(X\) with exact list \(ij\ell\), both neighboring slots at angular shifts \(\pm60\) have exact list \(de\). Such intervals occur arbitrarily close to \(X\).

## Proof

The [common-neighbor rule](three-shared-five-poles.md) gives the names and the list menu, including the single options \(qid,qie\), and [the double-primary theorem](three-shared-double-primary.md) excludes two singles. Suppose there is one single and one double. By reflection and relabeling take
\[
 O=0,\qquad X=e_0,\qquad Y=e_{60}=qid,\qquad Z=e_{300}\supset de
\]
where \(e_t\) denotes the unit vector in degrees and slot words abbreviate lists.

We have exact \(id\) arcs on \(\Gamma_O\) cofinal at \(Y\), exact \(de\) arcs cofinal at \(Z\), and exact \(ij\ell\) arcs cofinal at \(X\), by the common-neighbor rule. We use [the sign test](three-shared-double-primary.md): at an interior radius of an exact active pair, a true direction of one member with strict projection forces all full limiting directions of the other member to have the opposite sign. Strictness follows by straddling against bracketing arc points.

Take an interior triple radius \(e_t\) arbitrarily close to \(X\). On small punctured sectors at \(O\) about \(e_{90+t}\) and its opposite all three labels \(i,j,\ell\) are barred by bracketing. Thus only \(d,e\) are possible. They cannot coexist there because of the persistent \(de\) activation. The two sectors have distinct singleton choices by nonstraddling against the \(de\) witness \(Z\). Write their true directions as \(r e_{90+t}\) for \(d\) and \(-r e_{90+t}\) for \(e\), with \(r=\pm1\).

Now choose interior exact \(id,de\) radii \(e_{60+u},e_{300+v}\) respectively, with \(u,v\) arbitrarily small, not necessarily equal or of the same sign. At the former radius the true \(d\) direction projects with sign \(r\), so \(i\) has full sign \(-r\). At the latter the true \(d\) direction projects with sign \(-r\), so \(e\) has full sign \(r\).

At \(O\), examine the following two tangent sectors:

* About \(r e_{150+u}\) the \(id\) interval excludes both its letters; \(e\) is also absent since projection here on \(e_{300+v}\) has sign \(-r\).
* About \(r e_{30+v}\) the \(de\) interval excludes both its letters; \(i\) is absent since projection here on \(e_{60+u}\) has sign \(r\).

These are strict exclusions on sufficiently small sectors by compactness of limiting directions. Both sectors permit only \(j,\ell\), but their projections toward \(X\) have opposite signs. This is forbidden by [the transverse two-sector test](transverse-sector-interface.md): \(qi\) is active at \(X\), and the no-entry assumption at \(O\) supplies the test's local exclusion of exact central pairs near \(X\).

This proves the primary lists. Finally on each sufficiently close open triple interval about \(O\), the two shifted slots admit only the respective primary lists by closedness. The potential extra \(j\) or \(\ell\) is barred by transversality to the triple arc, and neither \(d\) nor \(e\) can be a singleton against \(O\). This proves the interval assertion.
