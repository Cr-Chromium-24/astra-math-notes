# Private pairs cannot travel together across a two-shared high edge

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one dense-open six-hue sample in the plane: the open hues are disjoint, dense in union, and each avoids distance one. Lists \(S(z)\) refer to closed supports. Write \(\Gamma_p\) for the unit circle about p. A high site has at least four labels, and a high edge joins two high sites at unit distance. A pair of labels in the list of p is active there if \(\Gamma_p\) has an open arc with that constant exact list.

**Assumptions.** Every high edge shares exactly two labels. We use only three local rules:
1. At a four-site the active pairs form a matching.
2. On each open interval of its circle locally covered by the central labels alone (no exterior label in any list), exact central pairs occur on a dense open subset.
3. At any exact triple the unit circle is covered by the complementary three hues.

These rules hold in a sample terminal for [nonfull edge preparation](nonfull-edge-preparation.md): activated labels have robust degree at least two and active edges are nonrobust, giving rule 1. Rules 2–3 follow from the high-label witnesses and [prepared triple rule](prepared-triple-rule.md) as in the local tools for the active-entry lemma. A through-arc in a hue excludes that hue at a transverse unit neighbor of an interior point: distances to the arc strictly straddle one even from sufficiently close genuine points.

Put \(C=0,\ X=e_0,\ e_\theta=(\cos\theta,\sin\theta)\) in degrees and
\[
             S(C)=ijcd,\qquad S(X)=ijhg .
\]
The pairs cd and hg are private to the respective ends of this high edge. Define \(s=C+u,\ t=X+u\) for a unit radius u.

**Claim.** No nonempty open interval of radii has \(cd\subset S(s)\) and \(hg\subset S(t)\) throughout. In particular, on each open interval carrying cd at s there is a fixed active pair at X meeting ij, occurring at t throughout and exact there on a dense open subset. The reciprocal assertion holds for hg at t.

## 1. The simultaneous endpoint

Assume such an interval exists. Let F be the closed subset of the parameter circle specified by both inclusions. Any connected component of its interior has length at most 60 degrees, since a longer arc would have unit-separated interior points, forbidden by transverse exclusion. Choose a component and an endpoint \(u_0\) not parallel to \(X-C\), possible since its two endpoints are distinct and nonantipodal.

On the component, away from the two parallel radii, cd at s bars cd at t, and hg at t bars hg at s. Hence s and t have only central labels of their respective centers. By rule 2 their exact pairs on a dense open subset are cd and hg. These pairs are thus active.

We show that \(s_0=C+u_0\) has h or g. Otherwise the lists near this parameter at s are entirely central. Only cd can occur as an exact pair arbitrarily close: any other pair is ij by rule 1; by closedness this would give all four central labels at \(s_0\), violating the high-edge assumption on \(C,s_0\). Thus cd persists throughout a neighborhood by rule 2 and closedness. By transversality at all parameters in this smaller neighborhood t has neither c nor d, so rule 2 applies there too. Again no different pair could approach \(t_0=X+u_0\) by the high-edge assumption on \(X,t_0\). Thus hg persists, contradicting the choice of endpoint. Likewise \(t_0\) has c or d.

## 2. The pole contradiction

At \(s_0\) only cdh, cdg or cdhg is possible: any extra central letter in addition to the required exterior letter would give a high edge sharing three central letters. Likewise only hgc, hgd or hgcd can occur at \(t_0\).

If \(S(s_0)=cdh\), the complementary coverage of \(\Gamma_{s_0}\) by ijg forces g through at \(t_0\), since i,j are absent there. This is impossible against X which carries g and is transverse because \(u_0\) is nonparallel to \(X-C\). The same argument applies with h,g exchanged, and reciprocally to an exact triple at \(t_0\). If neither is a triple, the two sites share all four labels at distance one. This proves the first assertion.

Finally on any open cd interval at s, t has neither c nor d except possibly at the two parallel radii. Away from them apply rule 2. The active pair at X so obtained cannot be hg on any interval. By rule 1 two different active pairs occurring arbitrarily near a common parameter would force all four labels of X at t, impossible even at a parallel radius. The closures relative to the interval of the sets of constant exact pairs therefore give a disjoint finite closed cover; just one occurs. It persists by closedness. This proves the claim.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
