# A relay-free six-hue sample has no full closed site

*AI-assisted work on the [Hadwiger–Nelson problem](https://www.erdosproblems.com/508), independently checked and not peer reviewed.*

Let six pairwise disjoint open hues \(O_i\) have dense union in the plane, with no unit-distance pair in any \(O_i\), and write \(F_i=\overline{O_i}\). A [genuine relay](relay-shadow-preparation.md) is an ordered triple of points of one \(O_i\) with both successive distances strictly below one and endpoint distance strictly above one.

**Theorem.** If there is no genuine relay, there is no point of all six closed supports. No preparation, component selection, or boundary regularity is assumed.

## 1. The closed short-distance classes

On \(O_i\) put two points in the same class if their distance is less than one. This relation is transitive: if two successive distances are less than one, propriety excludes equality at one for the endpoints, and relay-freeness excludes a larger endpoint distance. Thus it is an equivalence relation. Each class closure is compact of diameter at most one, and distinct class closures are at distance at least one. Every point of \(F_i\) belongs to exactly one such closure: any sequence of genuine approximants is eventually mutually subunit (all in a ball about the limit of diameter less than one), hence in a common class. Separation gives uniqueness. These closed classes need not be connected.

## 2. A full site forces six actual unit segments

Suppose \(p\) belongs to all six \(F_i\), and let \(K_i\) be the closed class of hue \(i\) through \(p\). If \(|q-p|<1\), choose any supported hue at \(q\); by interclass separation it belongs to the corresponding \(K_i\). Hence the six \(K_i\) cover the open unit disk and, by closedness of their finite union, the closed disk.

On its boundary circle \(\Gamma_p\), each nonempty \(K_i\)-trace is contained in a closed angular interval of length at most \(60^\circ\), whose endpoints belong to the trace. Indeed any two trace points have chord length at most one, so their smaller angular distance is at most \(60^\circ\). Lift angles into the \(120^\circ\) interval about any trace point; since its length is less than \(180^\circ\), ordinary differences are the smaller angular distances. Compactness then gives extreme endpoints at most \(60^\circ\) apart. Empty traces would contribute nothing to the circle cover. Since the six hull intervals cover \(360^\circ\), every one is nonempty of length exactly \(60^\circ\), and their interiors are pairwise disjoint by angular length. Therefore they are a cyclic partition into six consecutive intervals of length \(60^\circ\).

Take the ray from \(p\) in the midpoint direction of the interval of \(K_i\). For each \(j\ne i\), at least one endpoint of the interval for \(K_j\) has smaller angular separation at least \(90^\circ\) from that ray: the two neighboring intervals have their farther endpoint at exactly \(90^\circ\), and the other intervals have an endpoint at a larger separation. That endpoint is in \(K_j\). A point \(p+rv\) on the midpoint ray with \(0<r\le 1\) has squared distance at least \(1+r^2>1\) from it (write the squared distance as \(1+r^2-2r\cos\theta\)). Thus \(p+rv\) cannot belong to \(K_j\). The closed disk cover forces it into \(K_i\).

Consequently the whole unit segment from \(p\) on this ray is in \(F_i\), for each of the six hues. Each is a connected subset through \(p\) reaching \(\Gamma_p\); no connectedness of the full closed class was assumed. This contradicts [the six-radial-components theorem](six-radial-components.md), which permits at most five of the six closed-hue components through \(p\) to meet \(\Gamma_p\). This proves the theorem.