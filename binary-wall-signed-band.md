# A signed distance band with no finiteness hypothesis

Working mathematical manuscript. Hand proof, not peer reviewed.

Let \(F_c,F_d\) be two closed hues of a dense-open unit-distance sample in the Euclidean plane. Distances from a point of a given closed hue to a connected subset of that hue cannot strictly straddle one: approximate the point by an open point of that hue. A double here means any point in \(F_c\cap F_d\), not necessarily a two-label list. Write \(\Gamma_w\) for the unit circle about \(w\).

## 1. Pinning

Suppose \(w\) is a double, and for a given unit vector \(n\) there are connected sets through \(w\), one in each hue, with points strictly inside and strictly outside the unit disk about \(z=w+n\), respectively. Then in a planar neighborhood of \(z\) the first hue is confined to the closed disk about \(w\) and the second to its closed exterior. This is immediate by testing against the indicated connected sets, whose strict comparisons persist. In particular **every** nearby planar double lies on \(\Gamma_w\).

Here is a sufficient hypothesis giving this for **every** \(n\), with the inward label allowed to depend on \(n\). Suppose \(S(w)=abcd\), the pair \(ab\) occurs as the exact list on an open interval of \(\Gamma_w\), and \(cd\) is nonrobust at \(w\). Assume there is at least one unit double neighbor \(z_0\) of \(w\). Use the elementary local contact rules of [§1](three-shared-active-entry.md); in particular a two-label list has a robust edge. Choose an interior activation radius \(r\) not parallel to \(n\) or \(z_0-w\).

Two opposite short open tangent sectors at \(w\), centered on the perpendiculars to \(r\), miss \(a,b\). Indeed for every sufficiently short nonzero displacement in those sectors the distances to two fixed bracketing points on the interval strictly straddle one, by the strict opposite projections on their radii. In each sector there is thus exactly one of \(c,d\) by local nonrobustness and the two-label rule, constant by connectedness. The two sectors use different letters, as otherwise their union with \(w\) would straddle one against \(z_0\) in that letter. The same sectors give the two required strict comparisons toward \(z\), even if \(z\) is not itself a double.

## 2. A crossing supplies both restrictions

Let \(B\) be compact in \(F_c\cup F_d\), and let \(K\subset B\) be compact connected with points at distances strictly below and strictly above one from a double \(w\). Assume that for each double \(z\in K\cap\Gamma_w\) some neighborhood of \(z\) in \(K\) has all its doubles on \(\Gamma_w\), for instance by §1.

**Claim.** There are doubles \(z_-,z_+\) of \(K\) unit from \(w\) such that in a planar neighborhood of \(w\) all doubles \(w'\) satisfy
\[
                   |w'-z_-|\le1,\qquad |w'-z_+|\ge1 .
\]
The two points may be the same. No assumption on how many other doubles lie in \(K\) is needed.

Put \(f(p)=|p-w|-1\). By compactness there is \(\varepsilon>0\) such that every double of \(K\) with \(|f|\le\varepsilon\) has \(f=0\): otherwise take nonzero values tending to zero at doubles and a limit in \(K\). Decrease \(\varepsilon\) so both levels are strictly crossed. In \(K\cap\{|f|\le\varepsilon\}\) a compact connected component \(L\) meets both levels. Otherwise, by separation of components by clopen sets in compact metric spaces and compactness of both level sets, the band could be partitioned into two disjoint compact sets containing the respective levels. Adjoining the lower and upper tails to these sets would disconnect \(K\).

Take \(p_-\in L\) on the lower level; it carries one of the labels, say \(c\). Its component in \(L\cap F_c\) meets \(F_d\). Indeed if not, the component misses some fixed upper-level point \(p_+\) by nonstraddling against \(w\). A relatively clopen neighborhood in the compact \(c\) part avoiding \(F_d\) and \(p_+\) then disconnects \(L\): its complement in \(L\) is the union of the remaining compact \(c\) part and the compact \(d\) part. Thus a \(c\) continuum joins \(p_-\) to a double \(z_-\) in the band, necessarily on \(\Gamma_w\). Every sufficiently near \(w'\) retaining \(c\) has \(|w'-p_-|<1\), hence \(|w'-z_-|\le1\). The upper level, starting with whichever hue occurs there, gives \(z_+\) with the reversed comparison.

In particular if there are two such continua \(K\) on opposite closed sides of a radial line through \(w\), with every intersection with \(\Gamma_w\) off that line, these restrictions are available on **each open side**. This replaces the finiteness step of [private arms, §2](two-shared-wall-arms.md). It asserts neither existence of the crossings nor finiteness of the double set.
