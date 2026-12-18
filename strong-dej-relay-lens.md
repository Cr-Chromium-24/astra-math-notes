# A three-component short relay, or a common continuum joining the high endpoints

In the ordinary-terminal (T3),(R4) one-single \(dej\) chart with \(t=-1\), use \(O=0,\ X=e_0,\ Y=e_{60},\ Z=e_{300}\) and incoming sign \(h\) as in [the ordinary sign calculation](three-shared-single-isolated-site.md). The sites carry \(ijkde,ijkq,dej,dkq\), respectively. A **short relay** consists of three closed points \(a,m,b\) of a single original hue, lying in three different connected components of its closed hue, with
\[
                         |a-m|<1,\qquad |m-b|<1,\qquad |a-b|>1.
\]
If all three points are of that genuine open hue it is a genuine relay. This is stronger than a single short split. Merely forbidding these relays does not identify every pair at distance below one.

**Claims.**

1. For \(h=+1\) there is a short relay of hue \(k\), with its components belonging respectively to \(X,O,Z\); its endpoint and middle points can be taken arbitrarily close to those sites. This uses ordinary terminality alone in the fixed chart.
2. For \(h=-1\) additionally choose the core-clearing terminal sample, with the same (T3),(R4) chart. If there is no closed short relay of one of the original hues \(i,d,e,q\), then the component \(K\) of \(F_j\cap F_k\) through \(O\) contains \(X\). Under this no-relay hypothesis the entire open lens \(D_Y\cap D_Z\) admits only \(j,k\), where \(D_B\) is the open unit disk about \(B\). All of \(K\) lies in the closed lens. Its only robust-cycle successor through the pair \(jk\) different from \(O\) is \(X\). We do **not** assert that all other points in \(K\) have exactly two hues in this stronger theorem: a nonrobust triple on the lens boundary has not been excluded.
3. In both parts strict inequalities give a genuine relay by approximation. If it must use the same three specified closed components, the stronger upgrade may fail only if there are genuine short splits at arbitrarily small distances. All statements concern the chosen sample, not a before/after preservation of the absence of relays or splits.

## The two strict comparisons

The [unit-gap dichotomy](short-split-unit-gap.md) says that connected sets of one closed hue cannot have both a strictly below-one and a strictly above-one cross-distance. Thus any three closed points with the displayed strict distance pattern are automatically in three distinct components: if the middle shares a component with an endpoint, its two distances against the opposite endpoint straddle; if the two endpoints share a component their distance exceeds the diameter bound. We will produce the three points directly.

In the \(h=+\) chart take a point of the true \(k\) arm from \(O\) tangent to \(e_{330}\), sufficiently near \(O\) and strictly within one of both \(X,Z\). The incoming \(ik\) arm at \(X\) contains \(e_\epsilon\) with \(0<\epsilon\) arbitrarily small; its distance from \(Z\) is strictly greater than one. First fix the point near \(O\), then choose \(\epsilon\) small enough to preserve its strict distance to the moving endpoint. The three chosen \(k\) points are the required relay.

For the rest assume \(h=-1\). The actual \(j\) arm at \(O\) has tangent \(e_{30}\), toward both \(X,Y\); the actual \(k\) arm there has tangent \(e_{330}\), toward both \(X,Z\). By the unit-gap dichotomy, the whole component of \(j\) through \(O\) is within distance at most one of \(X,Y\), whether or not those points belong to it. Likewise the whole \(k\)-component through \(O\) is within distance at most one of \(X,Z\). In particular \(K\) is contained in the closed lens \(\overline D_Y\cap\overline D_Z\).

## Relay certificates in the lens

Every point \(p=(x,y)\) of the closed lens satisfies \(x^2+y^2+\sqrt3|y|\le x\). Hence unless \(p=O,X\), both \(|p-O|<1\) and \(|p-X|<1\). For any closed hue at such a \(p\), the following checks give relays:

* **\(i\):** use the two anchors \(O,X\). The true \(i\) arm of tangent \(e_{330}\) on \(\Gamma_Z\) at \(X\) points strictly away from \(O\), by [the tilted-circle sign computation](three-shared-dual-five-tilt.md) with \(t=-1\). Move \(X\) slightly along it, preserving its strict distance to \(p\) while making its distance to \(O\) strictly greater than one.
* **\(d\):** if \(|p-Z|<1\), use \(O,Z\). The true \(d\) arm at \(O\) has tangent \(e_{90}\), strictly away from \(Z\), and can move \(O\) slightly just as above.
* **\(e\):** if \(|p-Y|<1\), use \(O,Y\). The true \(e\) arm at \(O\) has tangent \(e_{270}\), strictly away from \(Y\).
* **\(q\):** use \(X,Z\). Since \(h=-1\), the opposite to the incoming \(ik\) arm of \(\Gamma_O\) near \(X\) carries \(q\) and has tangent \(e_{90}\), strictly away from \(Z\). Thus the relay follows immediately if \(|p-Z|<1\). Otherwise write \(p-Z=e_\phi\) with \(60^\circ<\phi<120^\circ\): these are exactly the open boundary angles, since \(|p-Y|\le1\) and the endpoints are \(X,O\). The actual \(kq\) arm on \(\Gamma_X\) at \(Z\) has tangent \(e_{150}\) for \(t=-1\), projecting strictly toward \(p\). First move \(X\) slightly along its \(q\) arm to get the superunit distance to \(Z\), while staying strictly near \(p\). Then move \(Z\) along its \(q\) arm by an arbitrarily short amount to get strictly within one of \(p\), preserving its strict superunit distance to the moved point near \(X\). No inference from a mere unit comparison is made.

In particular, absent these relays the open lens allows only \(j,k\). At its two open boundary edges the only extra possibility is \(d\) on \(\Gamma_Z\), or \(e\) on \(\Gamma_Y\); the two circular sides meet only at \(O,X\).

## Robust triples on the boundary are impossible

By [the unified five-port theorem](strong-dej-unified-ports.md), \(K\) has a point \(p\ne O\) supporting a robust cycle using \(jk\). In the relay-free branch a candidate \(p\) other than \(O,X\) must be on one of the two boundary edges. It has the exact triple \(jkd\) or \(jke\), respectively; a robust cycle there uses all three edges. Such a robust triple has complementary coverage on its unit circle by the ordinary prepared-triple rule.

* If \(p\in\Gamma_Z\) has \(jkd\), then near \(Z\) on \(\Gamma_p\) the complementary list \(i,e,q\) leaves only \(q\), because \(S(Z)=dkq\). Thus \(q\) passes through \(Z\) on that circle. But \(X\) is a unit \(q\)-witness for \(Z\), transverse to the through-arc: \(X-Z=e_{60}\) is not parallel to \(p-Z=e_\phi\), \(60^\circ<\phi<120^\circ\). Contradiction.
* If \(p\in\Gamma_Y\) has \(jke\), then near \(Y\) on \(\Gamma_p\), the complementary list \(i,d,q\) leaves only \(d\), because \(S(Y)=dej\). The resulting \(d\)-through arm contradicts the transverse unit \(d\)-witness \(O\): on that open boundary \(240^\circ<\arg(p-Y)<300^\circ\), whereas \(O-Y=e_{240}\).

We conclude \(p=X\) and \(X\in K\). This proof also forbids every other candidate robust-cycle successor on \(K\); no path-connectedness is assumed.

Finally, in the absence of arbitrarily small genuine short splits the fixed-sample approximation result of [the unit-gap note](short-split-unit-gap.md) puts arbitrarily near genuine points in the very same three components as any marked closed relay. Preserve all three strict distances in these approximations. In particular no change of representative or intrinsic color assigned arbitrarily from a closed list is used.

*AI-assisted research (GPT-6.2 Astra), independently checked; not peer reviewed. This is a scoped result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508).*
