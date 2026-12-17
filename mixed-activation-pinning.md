# A mixed activation requires exact neighboring pair continua

Working mathematical manuscript. Hand proof, not peer reviewed.

Use six disjoint open hues in the plane, dense in union, each avoiding unit distance. Lists \(S(x)\) use their closed supports \(F_i\). A robust edge ij at X means that each neighborhood contains a nondegenerate compact connected set common to \(F_i,F_j\). A pair is active at X if both labels are in its list and the unit circle \(\Gamma_X\) about X has an open arc with exactly those two labels throughout.

We use the following local hypotheses, available in [a simultaneously prepared sample](nonfull-edge-preparation.md).

* The robust graph on a list is connected; robust edges are incompatible with activation. Each activated letter has robust degree at least two, so at a four-site the active pairs form a matching. Exact triples have their unit circles covered by their complementary triples.
* An activated label i cannot have one target g such that every sufficiently close nonsingleton list containing i also contains g. This is just the one-piece case of [the supported-interface prohibition, §1](dual-four-six-2-local-moves.md), since an exact activation arc gives i nonparallel witnesses.

We recall that a point in the genuine open hue is not unit from any point of its closed support, by translation of the open point in approximating the second. This also holds for singleton lists by density. Distances to a connected set in one hue from a point of the same closed hue cannot strictly straddle one, by genuine approximation. Thus a through-arc in a hue excludes that hue at a transverse unit neighbor of an interior point. A robust pair at p precludes a neighborhood of any point on \(\Gamma_p\) allowing only those two labels: two distinct points of a sufficiently close common continuum have different unit circles crossing the neighborhood, so a point strictly between them excludes both labels.

## 1. Exact continua

If \(S(X)=ijhg\) and ih activates at X, **arbitrarily close to X there is a nondegenerate compact continuum with exact list ij throughout**. The same holds for ig, hj, hg by interchanges.

Indeed, locally allow just the four displayed labels and exclude the robust edge ih, using closedness. By the one-target prohibition there is a nearby nonsingleton carrying i without g. The connected robust graph there must have ij, so we can take a nondegenerate common ij continuum K still avoiding g, within the chosen neighborhood. It cannot be entirely in h, by local nonrobustness of ih. A smaller nondegenerate subcontinuum avoids h as well. For this last standard fact, take a closed ball about a point of K off h, avoiding h and omitting part of K. The component containing that point in the intersection with the ball meets the boundary: otherwise compact components equal quasicomponents and a relatively clopen neighborhood avoiding the boundary would disconnect K. This proves the assertion.

## 2. A transverse cover forces nearby activation

Suppose also \(S(C)=ijcd\), \(|C-X|=1\). If a circle \(\Gamma_Y\) through C transverse to \(\Gamma_X\) there is covered by i,j near C (one of them suffices at each point), then **arbitrarily near C on \(\Gamma_Y\) are four-sites with the same list as C and activated ij**. They need not differ from C.

Take the exact ij continua of §1 tending to X. For each such K project \(v\in K\) to the intersection of \(\Gamma_v\) and \(\Gamma_Y\) close to C. This projection is constant: otherwise a point of \(\Gamma_Y\) strictly between two projected values strictly straddles unit distance to their preimages by transverse local monotonicity, excluding both i,j. Thus K is a nondegenerate arc on \(\Gamma_{C'}\), with \(C'\in\Gamma_Y\) tending to C. Both i and j occur at \(C'\). If just one did, it would be through on \(\Gamma_Y\) there, impossible against the arc K by transversality. Now an exact ij or triple list at \(C'\) is impossible by robustness at an exact pair and complementary coverage at a triple, since K is exact ij. Hence \(S(C')=ijcd\), as claimed.

If C activates a mixed pair (one of i,j and one of c,d), no such transverse cover exists. Indeed this activation persists at all sufficiently close sites with the same list: a short portion of the new circle runs inside an open ball allowing only that pair, and both letters are compulsory against the center. The matching rule then rules out ij.

## 3. Consequences

In particular assume both X and C activate mixed pairs relative to their shared ij.

1. No exact cdh or cdg triple lies on \(\Gamma_C\) off the axis CX. Its complementary coverage would be precisely the prohibited transverse cover near C. Likewise the forbidden triples on \(\Gamma_X\) off the axis are hgc and hgd.
2. All nonzero strict distance comparisons to X from the i and j components through C have the same sign. Indeed exact ij continua tending to X cannot touch \(\Gamma_C\) by the robust ij edge at C (the activated mixed letter of the shared pair must be linked to both remaining labels by active degree). If two strict signs were attained, each nearby exact ij point on one side would strictly straddle against the component containing a comparison of the opposite sign, using C itself. The same holds with the sites interchanged.
3. Suppose \(S(Y)=cdhg\) and C,X,Y are a unit equilateral triangle. Then **Y must activate both cd and hg**. In fact failure of ij coverage on \(\Gamma_Y\) arbitrarily close to C yields an open arc allowing only c,d (the local list at C is contained in ijcd); both are compulsory against Y. Apply the reciprocal argument on \(\Gamma_Y\) near X to get hg. Thus it is impossible that all three sites activate mixed pairs. No restriction on other high edges is needed.

The argument neither assumes nor proves that these are the only kinds of adjacent four-sites.

---

Prepared with GPT-6.3 Astra Persistent. Independently checked hand proof; not peer reviewed.
