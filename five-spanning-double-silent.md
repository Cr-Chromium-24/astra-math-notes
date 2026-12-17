# A middle label with only two companions cannot be silent on both arms

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Use the six-hue dense-open sample simultaneously terminal as in [witnessed-triple preparation](witnessed-triple-preparation.md), including the [binary-component moves](binary-component-preparation.md). Write S for the closed support list, Fᵢ for a closed hue, Γ_O for the unit circle about O. Use [the contact tools, §1](equal-four-1-contacts.md); a true direction at a point is a limiting secant direction in the closed component through that point, and a full direction is taken in the entire closed hue.

**Lemma.** Let O,P be unit apart and both retain i,j,d. Suppose:

* One open arm from P on Γ_O carries i and j throughout. At each of O and P there are true i and j directions with strictly opposite projections toward the other site.
* Near P all punctured d points have lists contained in i,j,d. At P the two edges di and dj are robust: there are nondegenerate common continua arbitrarily near P in each of the indicated pairs.

Then the **other** arm on Γ_O has d points arbitrarily near P.

## 1. No d on the given arm

Here only the true signs at P are needed. Shorten the indicated arm. There can be no d point on it, even at an isolated nongeneric position.

Indeed apply the argument of [the triple-arm comparison, §1](five-spanning-triple-arm.md) to the two targets i,j, with O its observing center and P its endpoint. We detail why constancy of the third membership is unnecessary. Take O=0, name the positive letter at P as i, the negative as j, and let v be the unit tangent into the arm. By nonstraddling, near O the i support is in the closed disk of P, the j support in the closed exterior. A full tangent direction at O in i can only be v: genuine points approaching in direction −v would be strictly nearer than one to P and farther than one from any fixed sufficiently close point of the arm. The same test in j leaves just −v. Thus at each sufficiently near interior q of the arm the full directions of i,j at O have strictly positive and negative projections respectively onto q, by compactness and the expression of q as a positive combination of P,v.

The only possible witnesses of either target at q are O and 2q by transversality. After shortening, 2q cannot carry j. Indeed if 2P carries j, then the true negative direction toward O at P is positive toward 2P, confining j near 2P to the closed disk of P; but |2q−P|²=1+2|q−P|². If 2P lacks j use closedness.

If q also carries d, its list is exactly i,j,d, all witnessed via O. On a sufficiently small disk about q the open inside of Γ_O has no closed i witnesses and the open outside no closed j witnesses. For if witnesses approach O, the strict signs just obtained give for z near q and nonzero w near O respectively

                 2z·w > |w|² in i,       2z·w < 0 in j.

The witness O itself is harmless off the circle. Near 2q only i need be tested and any such witness has norm at least two, since otherwise its unit circle crosses the i arm transversely. Compactness gives the claimed clearance. On the small disk remove its closure from the opens and fill the two open sides with i inside and j outside. The diameter can be taken below one; every new membership, including on the cut, is on a cleared side since both targets already occur on the arc. This creates no closed links, uses only the old three labels on the closed patch and leaves order at most two in its interior. With a slightly smaller inner disk this is a forbidden J move, proving the assertion.

## 2. Both sides would attach

If the other arm also misses d after shortening, then in a small closed disk about P the only d point on Γ_O is P. The true opposite signs at O confine i and j near P to opposite closed sides of Γ_O. Consequently on each **open** side there are d points arbitrarily near P, by the two robust edges, and at those points d has only one possible companion on that side.

Take the compact d part of the small disk on one closed side. No component of that compactum can miss both P and the outer circle. Otherwise take a relatively clopen neighborhood of the component missing both. It lies strictly on the open side and locally has only d and the one companion. This is exactly the binary island removed in [the binary-sector proof, §1](binary-sector-extremes.md): take a small open neighborhood around this clopen piece, avoiding the rest of the compactum and admitting only those two labels. Its boundary consists of singleton companion points. There is a two-site on the boundary of the clopen piece, since singleton d points are interior there. A unit circle of a closed companion witness meeting the open patch would also meet its singleton boundary by the small diameter. Thus filling the patch by the companion is the forbidden binary move.

As d points approach P on this side they either give a nontrivial component through P or, by taking a Hausdorff limit of components reaching the outer circle, a continuum from P to that circle. This continuum has points strictly on the side because P alone is on Γ_O. Do this on each side: the union of the two connected d sets through P now straddles unit distance from O in d, a contradiction. This proves the lemma.