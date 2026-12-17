# A transverse two-sector test for a four-site activation

Working mathematical manuscript. Prepared with GPT-6.3 Astra Persistent. Hand proof; not peer reviewed.

Work in one six-hue sample terminal under [ordinary preparation, §2](nonfull-edge-preparation.md), with lists \(S\) of closed supports \(F_a\), and unit circles \(\Gamma\). Let \(X\) have exactly \(q,i,j,\ell\), with \(qi\) active: some nondegenerate open arc of \(\Gamma_X\) has that exact two-letter list. Let \(O\) be a unit neighbor with \(i,j,\ell\in S(O)\). Assume no pair of these three occurs as an exact list on open intervals of \(\Gamma_O\) arbitrarily close to \(X\).

**Theorem.** There cannot be two open punctured sectors at \(O\), one pointing strictly toward \(X\) and one strictly away, both covered by \(j,\ell\). Coverage here means that at least one of \(j,\ell\) occurs at each point; other labels need not be absent. The two directions need not be opposite.

We use the [contact comparisons, §1](equal-four-1-contacts.md) and the [ordinary interface prohibition, §3](nonfull-edge-preparation.md). Recall that a robust edge means a nondegenerate compact common continuum of its two labels in every neighborhood, without any attachment assumption. Active pairs persist locally at sites retaining them and cannot be retained there at order two or three by [the prepared triple rule](prepared-triple-rule.md).

## 1. The bent line pin

Suppose the sectors exist. Choose a short ray in each with the indicated strict projection. Together with their common endpoint \(O\) they form a broken segment. For \(z\) close to \(X\), distance to \(z\) is strictly monotone along the segment traversed from the away ray toward \(O\) and out along the toward ray: the derivatives have the same strict sign on both halves, uniformly for short enough rays. There is a unique crossing with \(\Gamma_z\), varying continuously with \(z\).

On any sufficiently near common \(j\ell\) continuum this crossing is constant. Otherwise some intermediate point on the segment strictly straddles distance one to the continuum, impossible in either label by nonstraddling. Take two such broken segments meeting only at \(O\). Their constant crossings must agree, since a nondegenerate continuum cannot lie on two distinct unit circles. Thus every such continuum lies on \(\Gamma_O\), and every nearby site of robust \(j\ell\) also lies there.

## 2. Radial sides

Take an interior radius of an exact \(qi\) interval at \(X\), not parallel to \(X-O\). Small opposite tangent sectors at \(X\) miss \(q,i\) by straddling against bracketing points. They avoid \(\Gamma_O\) off \(X\), so cannot have both \(j,\ell\) by the pin and robust connectedness at an exact pair. Each has a constant single label, and they differ by nonstraddling against \(O\).

Consequently near \(O\) the two supports \(j,\ell\) are confined to opposite closed radial sides of \(\Gamma_X\): a genuine sector pointing toward \(O\) forces the corresponding label there into the disk about \(X\), the opposite sector forces its label outside. In the sectors of the hypothesis, shortened and narrowed if necessary, one letter is therefore compulsory in the toward sector and the other in the away sector. Applying the same comparison back at \(X\), the two supports there are confined to opposite closed sides of \(\Gamma_O\). Say \(j\) on the inside and \(\ell\) on the outside.

## 3. A forbidden interface

On \(\Gamma_O\) sufficiently near \(X\), every point retaining \(i\) has **both** \(j,\ell\). Indeed, if \(q\) is present, the persistent activation \(qi\) requires order four. In any open gap of \(q\) the list must be exactly \(ij\ell\): there is no central singleton, and an exact two-letter list would persist on an interval by the same singleton test, contrary to the hypothesis.

In a small closed disk about \(X\) cut the closed \(i\) support by the two closed sides of \(\Gamma_O\). Assign the inner piece to \(j\) and the outer to \(\ell\). Their intersection already carries both targets by the preceding paragraph. At any other nonsingleton on either piece the assigned target must be present: the other target is barred, and an exact \(qi\) list is impossible by persistence. These are precisely the forbidden supported-interface data at the high site \(X\); \(i\) has two nonparallel witnesses from its activation. This proves the theorem.

Neither a five-site assumption on \(O\) nor a global bound on shared labels of high edges was used.
