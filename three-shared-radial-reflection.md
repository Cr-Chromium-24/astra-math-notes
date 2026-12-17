# A reflected witness at a doubly labelled site

Working mathematical manuscript. Hand proof, not peer reviewed.

Use one ordinary terminal sample in the sense of [simultaneous preparation, §2](nonfull-edge-preparation.md), with six closed supports \(F_i\), lists \(S(X)\) of their memberships, and \(\Gamma_X\) the unit circle about \(X\). Call a site high if \(|S(X)|\ge4\); a pair at \(X\) is active there if it appears as an exact list on a nonempty open interval of \(\Gamma_X\). Suppose:

* (T3) Every unit edge of high sites has at most three shared labels.
* (R) No high center has such exact active-pair intervals arbitrarily near a high neighbor.

## 1. The radial identity

Let \(X\) have order four and \(Y\) be a high neighbor sharing three labels with it. Write \(m\) for the unique label at \(X\) missing at \(Y\). Then \(m\) passes through \(X\) on \(\Gamma_Y\). Indeed this is [private passage](three-shared-private-passage.md) for \(Y\) of order five. For order four use (R): the two exterior labels of \(Y\) cover its circle near \(X\) by the [four-site central-only test, §1](three-shared-active-entry.md), and only \(m\) of these is present there. Order six would violate (T3).

Thus \(m\) has the **sole** unit witness \(s=2X-Y\) at \(X\), by transverse exclusion, absence at \(Y\), and witnessing of every high label. In particular neither endpoint of an active pair at \(X\) can be \(m\). If for any fixed origin \(O\) the label \(m\) at \(X\) has a unit witness on \(\Gamma_O\), then
\[
              |Y-O|^2=2|X-O|^2+1.
\]
Indeed \(s\) must be that witness and \(X\) is the midpoint of \(Y,s\) with \(|Y-s|=2\); use the sum of squares at the opposite ends.

## 2. A family of double sites

Fix \(O\) and two labels \(c,d\). Let \(D\) be any nonempty subset of \(F_c\cap F_d\) with the following properties:

1. All elements are high, at radii in \([1,2]\) about \(O\), with \(cd\) nonrobust there. That is, there are not arbitrarily near nondegenerate continua of common \(c,d\) points.
2. Each point of \(D\) has a unit neighbor in \(D\) in each open half-plane bounded by its radial line through \(O\).
3. At each **four-site** \(X\in D\), each member of \(S(X)\setminus\{c,d\}\) has a unit witness on \(\Gamma_O\). The witnesses may coincide.

There is no assumption on cardinality, and we do not here assert existence of \(D\). Say a four-site in \(D\) is *shared* if it activates \(cd\) and *private* if it activates its other pair.

**Claim.** Every four-site in \(D\) is exactly one of these two types. There is at least one private site. Every neighbor in \(D\) of a private site is a shared four-site with complementary extra pair among the four non-wall letters. Each shared site in \(D\) has at most one five-neighbor there. Such a shared site, if it has a five-neighbor, has radius at most \(\sqrt{3/2}\). Every shared site has at least one private neighbor.

By [single activation](three-shared-no-dual.md), there is exactly one active pair at any four-site. At a four-site of \(D\) it cannot use just one of \(c,d\), since that member would lose two robust edges and have robust degree at most one, against [the degree rule](three-shared-active-entry.md). This proves the type assertion.

For any four-site \(X\) of \(D\), a high neighbor \(Y\) sharing three labels and retaining \(cd\), even outside \(D\), satisfies the identity of §1 by property 3. This excludes \(Y\in\Gamma_O\), and applies to **both** ends of any three-shared four–four edge in \(D\), which is therefore impossible. If \(Y\in D\) is a five-site, the four-end \(X\) must be shared since its private label relative to \(Y\) cannot activate. The upper radial bound follows from the identity. Two distinct five-neighbors \(Y,Y'\) of \(X\) in \(D\) are impossible: if they are not antipodal about \(X\), the label \(m\) passing through \(X\) on \(\Gamma_Y\) is absent at \(Y'\) by transversality. Then uniqueness gives \(2X-Y'=2X-Y\). For antipodal neighbors the sum of their squared radii would be \(2|X-O|^2+2\), inconsistent with the identity at both.

There are no six-sites on these edges or five–five edges by (T3). Thus a four-site occurs, and each four-site has a four-neighbor by property 2. Such an edge shares exactly \(cd\) and has complementary extra pairs. By [absence of high triangles](three-shared-five-triangle.md) its two common unit neighbors are low, and (R) ensures that closures of exact active-pair intervals at the two centers are low. The [local pure-edge test](three-shared-local-pure.md) therefore puts a shared site at one end and a private site at the other, proving the claim.
