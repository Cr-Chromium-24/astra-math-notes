# A radial split without regularity at the five-site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one [ordinary terminal sample](nonfull-edge-preparation.md), (T3) and (R4) as in [the high-triangle theorem](three-shared-five-emitter.md). Thus high sites have order at least four in the closed-support lists; each high edge shares at most three labels; when it shares three, no **four-site** emitter has exact central-pair intervals on its unit circle arbitrarily close to the opposite end.

## 1. Local edge tools under (R4)

We specify the only substitutions needed for [corrected edge classification, §§1–2](two-shared-edge-types-restoration.md).

* There is no high triangle including a five-site by the high-triangle theorem. A triangle in four-sites with one edge \(1234,1235\) would have private 4 and 5 passing through their respective ends on the circle of the other by (R4) and the [four-site central-only test](three-shared-active-entry.md). Its third vertex would have neither 4 nor 5 by transversality, hence list \(1236\). The label 4 at the first vertex would pass there on both other circles, against its required unit witness. Thus all high triangles have only four-sites and all sides share two.
* At an order-four center, any high limit on its circle of exact open intervals of a central pair shares just two labels by (R4) and counting; it too has order four. This is precisely the high-limit assertion needed in [local private translation, §2](three-shared-local-triangles.md), which applies only to two-shared edges, both centers of order four. A change of activation on a translated interval would still force four common labels contrary to (T3). At the selected endpoints both rows are emitted by these same four-sites. Thus [private translation](two-shared-private-pairs.md) holds on those edges.
* The [four-site activation theorem](three-shared-active-entry.md) assumes only (T3) in this sample.

These are exactly the hypotheses of the [mixed-triangle replacement](two-shared-mixed-triangle-replacement.md) and the two numbered inputs to corrected edge classification. Hence its conclusions on **actual two-shared edges** hold, without assuming anything about exact-pair limits at five-site emitters. We use the pure–mixed rule (pure end dual), the pure–pure alternatives (opposite a pure dual, only the shared pair activates), and that no high triangle meets a dual four-site. Here pure and mixed refer to whether the activations respect the groups shared/private or cross them, and dual means two activations.

## 2. The split

Take \(O=0,\ X=e_0\) in degrees, \(S(O)=ijkde,\ S(X)=ijkq\), with \(ij,kq\) active at \(X\). Arrange [the dual sides](three-shared-dual-sides.md) by reflecting and naming as needed. In particular \(ik\) holds on the upward arm from \(X\) on \(\Gamma_O\). Suppose \(de\) is active at \(O\); this holds whenever a common tip of \(O,X\) retains both \(d,e\). Indeed such a tip is low. Any extra belongs to \(X\) and cannot pass against \(X\), giving open gaps arbitrarily near it on \(\Gamma_O\) with exact \(de\) by the central singleton test.

**Claim.** Every sufficiently near point of \(\Gamma_X\) other than \(O\) retains **just one** of \(d,e\), with constant opposite choices on the two sides. Extra letters are not excluded.

By the dual sides, \(d,e\) cover on \(\Gamma_X\) near \(O\) and neither goes through. It suffices to exclude their simultaneous presence at a sufficiently close \(z\ne O\) there. Such a \(z\) is high, with \(de\) active there by persistence and the [prepared triple rule](prepared-triple-rule.md). Admit only \(ijkde\) near \(O\).

At \(X\) fix sectors from [dual sides, §2](three-shared-dual-sides.md): the \(i\) arm points strictly to one radial side relative to \(\Gamma_O\), and the \(j,k\) arms to the other. These same strict comparisons hold against \(z\). But the actual upward \(ik\) arm from \(X\) has one nonzero projection sign against \(z\) since \(z-X\) is not horizontal. Thus \(i,k\) cannot both occur at \(z\), by nonstraddling on one of their connected supports at \(X\). This also excludes order five at \(z\).

If \(S(z)=ijde\), both ends of \(X,z\) are pure since \(de\) activates at \(z\); that private activation is forbidden opposite the dual \(X\) by §1. If \(S(z)=jkde\), then \(X\) is mixed and \(z\) pure, so \(z\) is dual by §1. Its two true opposite tangent sectors from \(de\) activation, choosing a radius nonparallel to \(X-z\), place \(j,k\) near \(X\) on opposite closed sides of \(\Gamma_z\) by [the dual-sector test, §1](two-shared-dual-entry.md). This contradicts the fixed strict sector comparisons of \(j,k\) at \(X\). These exhaust the possible lists, proving the claim by closedness and connectedness.

## 3. Propagation to a double tip

For instance name \(d\) on the upward arm at \(O\), \(e\) on the downward one. At \(U=e_{60}\) or \(V=e_{300}\) with \(de\) present, the corresponding choices on \(\Gamma_X\) are actual as well: \(d\) in direction 210 at \(U\) or 330 at \(V\), \(e\) in direction 30 at \(U\) or 150 at \(V\). Indeed near the low tip at least one of \(d,e\) is compulsory on \(\Gamma_X\), since there is at most one other letter and it is central there. The two arms at \(O\) put \(d,e\) locally on opposite closed sides of \(\Gamma_O\) near the tip. Intersecting transversely gives exactly the choices above. Testing back against \(O\) gives opposite full radial restrictions on \(d,e\) near \(O\) relative to the tip's circle.

In particular no isolation of changes of letter on any circle was assumed. This proof does not rule out a five-site neighbor of a dual site, and does not assert that high limits of exact intervals emitted by five-sites have only two shared letters.

*AI-assisted research (GPT-6.2/6.3 Astra), independently checked; not peer reviewed. This is a local result on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), not a proof of the plane’s chromatic number.*
